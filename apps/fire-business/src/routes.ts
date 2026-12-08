import { createRoute, z } from '@hono/zod-openapi'

const CurrencySchema = z
  .object({
    code: z
      .string()
      .exactOptional()
      .openapi({ description: 'The three letter code for the currency.', example: 'EUR' }),
    description: z
      .string()
      .exactOptional()
      .openapi({ description: 'The name of the currency', example: 'Euro' }),
  })
  .openapi({ title: 'currency', description: 'The currency.', required: [] })
  .openapi('Currency')

const AccountSchema = z
  .object({
    ican: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'identifier for the fire.com account (assigned by fire.com)',
        example: 42,
      }),
    name: z
      .string()
      .exactOptional()
      .openapi({
        description: 'the name the user gives to the account to help them identify it.',
        example: 'Main Account',
      }),
    colour: z
      .string()
      .exactOptional()
      .openapi({ description: 'Internal Use', deprecated: true, example: 'ORANGE' }),
    currency: CurrencySchema.exactOptional(),
    balance: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description:
          'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
        example: 23950,
      }),
    status: z
      .enum(['LIVE', 'BREXIT_MIGRATED'])
      .exactOptional()
      .openapi({
        description:
          'Live accounts can be used as normal. Migrated accounts were used before Brexit and are read-only.',
      }),
    cbic: z
      .string()
      .exactOptional()
      .openapi({
        example: 'CPAYIE2D',
        description: 'the BIC of the account (provided if currency is EUR).',
      }),
    ciban: z
      .string()
      .exactOptional()
      .openapi({
        example: 'IE54CPAY99119911111111',
        description: 'the IBAN of the account (provided if currency is EUR).',
      }),
    cnsc: z
      .string()
      .exactOptional()
      .openapi({ example: '232221', description: 'the Sort Code of the account.' }),
    ccan: z
      .string()
      .exactOptional()
      .openapi({ example: '11111111', description: 'the Account Number of the account.' }),
    defaultAccount: z
      .boolean()
      .exactOptional()
      .openapi({
        example: true,
        description:
          'true if this is the default account for this currency. This will be the account that general fees are taken from (as opposed to per-transaction fees).',
      }),
    directDebitsAllowed: z
      .boolean()
      .exactOptional()
      .openapi({
        example: false,
        description: 'Whether or not direct debits can be set up on this account.',
      }),
    fopOnly: z
      .boolean()
      .exactOptional()
      .openapi({
        example: false,
        description:
          'Indicates that this account is for collecting Fire Open Payments only. All other payments to this account will be returned.',
      }),
  })
  .openapi({ title: 'account', required: [] })
  .openapi('Account')

const NewAccountSchema = z
  .object({
    accountName: z
      .string()
      .max(50)
      .exactOptional()
      .openapi({ example: 'Operating Account', description: 'Name to give the new account' }),
    currency: z
      .enum(['EUR', 'GBP'])
      .exactOptional()
      .openapi({ description: 'The currency of the new account' }),
    acceptFeesAndCharges: z
      .boolean()
      .exactOptional()
      .openapi({ description: 'a field to indicate you accept the fee for a new account' }),
  })
  .openapi({ title: 'newAccount', required: [] })
  .openapi('NewAccount')

const RelatedCardSchema = z
  .object({
    cardId: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({ type: 'integer', format: 'int64' }),
    provider: z.string().exactOptional(),
    alias: z.string().exactOptional(),
    maskedPan: z.string().exactOptional(),
    embossCardName: z.string().exactOptional(),
    embossBusinessName: z.string().exactOptional(),
    expiryDate: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .openapi({
    title: 'relatedCard',
    description: 'Details of the card used (if applicable)',
    required: [],
  })
  .openapi('RelatedCard')

const FxTradeSchema = z
  .object({
    buyCurrency: z
      .string()
      .exactOptional()
      .openapi({ description: 'currency which is being bought', example: 'GBP' }),
    sellCurrency: z
      .string()
      .exactOptional()
      .openapi({ example: 'EUR', description: 'currency which is being sold' }),
    fixedSide: z
      .string()
      .exactOptional()
      .openapi({ description: 'type of trade - BUY or SELL', example: 'SELL' }),
    buyAmount: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'amount of buyCurrency being bought',
        example: 359,
      }),
    sellAmount: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'amount of sellCurrency being sold',
        example: 500,
      }),
    rate4d: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({ type: 'integer', format: 'int64', description: 'exchange rate', example: 7180 }),
    provider: z
      .string()
      .exactOptional()
      .openapi({ example: 'TCC', description: 'The FX provider used to make the trade.' }),
  })
  .openapi({
    title: 'fxTrade',
    description: 'Details of the FX trade (if applicable)',
    required: [],
  })
  .openapi('FxTrade')

const BatchItemDetailsSchema = z
  .object({
    batchPublicUuid: z
      .string()
      .exactOptional()
      .openapi({
        example: 'F2AF3F2B-4406-4199-B249-B354F2CC6019',
        description: 'The UUID for this batch.',
      }),
    batchItemPublicUuid: z
      .string()
      .exactOptional()
      .openapi({
        example: 'F2AF3F2B-4406-4199-B249-B354F2CC6019',
        description: 'The UUID for this item in the batch.',
      }),
    batchName: z
      .string()
      .exactOptional()
      .openapi({
        example: 'Payroll 2022-11',
        description: 'The optional name given to the batch at creation time.',
      }),
    jobNumber: z
      .string()
      .exactOptional()
      .openapi({
        example: '2018-01-PR',
        description: 'The optional job number given to the batch to link it to your own system.',
      }),
  })
  .openapi({
    title: 'batchItemDetails',
    description: 'Details of the batch run if this transaction was part of a batch.',
    required: [],
  })
  .openapi('BatchItemDetails')

const DirectDebitDetailsSchema = z
  .object({
    directDebitUuid: z
      .string()
      .exactOptional()
      .openapi({
        description: 'The UUID for the direct debit payment',
        example: '42de0705-e3f1-44fa-8c41-79973eb80eb2',
      }),
    mandateUUid: z
      .string()
      .exactOptional()
      .openapi({
        description: 'The UUID for the mandate',
        example: 'f171b143-e3eb-47de-85a6-1c1f1108c701',
      }),
    originatorReference: z
      .string()
      .exactOptional()
      .openapi({
        description: 'Set by party who sets up the direct debit.',
        example: 'VODA-123456',
      }),
    originatorName: z
      .string()
      .exactOptional()
      .openapi({
        description: 'The creator of the party who sets up the direct debit.',
        example: 'Vodafone PLC',
      }),
    originatorAlias: z
      .string()
      .exactOptional()
      .openapi({
        description: 'The Alias of the party who sets up the direct debit.',
        example: 'Three',
      }),
    directDebitReference: z
      .string()
      .exactOptional()
      .openapi({ description: 'The direct debit reference.', example: 'VODA-ABC453-1' }),
    originatorLogoUrlSmall: z
      .string()
      .exactOptional()
      .openapi({
        description: 'URL pointing to a small version of the Originator Logo (if available)',
        example:
          'https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png',
      }),
    originatorLogoUrlLarge: z
      .string()
      .exactOptional()
      .openapi({
        description: 'URL pointing to a large version of the Originator Logo (if available)',
        example:
          'https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png',
      }),
    mandateReference: z
      .string()
      .exactOptional()
      .openapi({ example: 'CRZ-102190123', description: 'the reference of the mandate' }),
    mandateUuid: z
      .string()
      .exactOptional()
      .openapi({
        description: 'The UUID for the mandate',
        example: '28d627c3-1889-44c8-ae59-6f6b20239260',
      }),
  })
  .openapi({
    title: 'directDebitDetails',
    description: 'Details of the direct debit (if applicable)',
    required: [],
  })
  .openapi('DirectDebitDetails')

const ProprietarySchemeDetailsSchema = z
  .array(
    z
      .object({
        type: z
          .string()
          .exactOptional()
          .openapi({
            description:
              'the type of proprietary scheme - SCT for SEPA, FPS for Faster Payments etc.',
            example: 'SCT',
          }),
        data: z
          .string()
          .exactOptional()
          .openapi({
            example: 'remittanceInfoUnstructured^FIRE440286865OD1|instructionId^O223151336499079',
            description:
              'the scheme proprietary data - key pairs separated by | and key/values separated by ^',
          }),
      })
      .openapi({ required: [] }),
  )
  .openapi({
    title: 'proprietarySchemeDetails',
    description:
      'Extra details about the transaction based on the scheme used to make the payment.',
  })
  .openapi('ProprietarySchemeDetails')

const RelatedPartyFireAccountSchema = z
  .object({
    type: z.literal('FIRE_ACCOUNT').exactOptional(),
    account: z
      .object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'number' && Number.isSafeInteger(val)
                ? BigInt(val)
                : typeof val === 'string' && /^-?\d+$/.test(val)
                  ? BigInt(val)
                  : val,
            z.int64(),
          )
          .exactOptional()
          .openapi({
            type: 'integer',
            format: 'int64',
            description: 'identifier for the fire.com account (assigned by fire.com)',
            example: 42,
          }),
        alias: z
          .string()
          .exactOptional()
          .openapi({
            description: 'the name the user gives to the account to help them identify it.',
            example: 'Main Account',
          }),
        bic: z
          .string()
          .exactOptional()
          .openapi({
            example: 'CPAYIE2D',
            description: 'the BIC of the account (provided if currency is EUR).',
          }),
        iban: z
          .string()
          .exactOptional()
          .openapi({
            example: 'IE54CPAY99119911111111',
            description: 'the IBAN of the account (provided if currency is EUR).',
          }),
        nsc: z
          .string()
          .exactOptional()
          .openapi({ example: '232221', description: 'the Sort Code of the account.' }),
        accountNumber: z
          .string()
          .exactOptional()
          .openapi({ example: '11111111', description: 'the Account Number of the account.' }),
      })
      .exactOptional()
      .openapi({ required: [] }),
  })
  .openapi({ title: 'relatedPartyFireAccount', required: [] })
  .openapi('RelatedPartyFireAccount')

const RelatedPartyExternalAccountSchema = z
  .object({
    type: z.literal('EXTERNAL_ACCOUNT').exactOptional(),
    account: z
      .object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'number' && Number.isSafeInteger(val)
                ? BigInt(val)
                : typeof val === 'string' && /^-?\d+$/.test(val)
                  ? BigInt(val)
                  : val,
            z.int64(),
          )
          .exactOptional()
          .openapi({ type: 'integer', format: 'int64' }),
        alias: z
          .string()
          .exactOptional()
          .openapi({
            description: 'the name the user gives to the account to help them identify it.',
            example: 'Main Account',
          }),
        nsc: z
          .string()
          .exactOptional()
          .openapi({ example: '232221', description: 'the Sort Code of the account.' }),
        accountNumber: z
          .string()
          .exactOptional()
          .openapi({ example: '11111111', description: 'the Account Number of the account.' }),
        bic: z
          .string()
          .exactOptional()
          .openapi({
            example: 'CPAYIE2D',
            description: 'the BIC of the account (provided if currency is EUR).',
          }),
        iban: z
          .string()
          .exactOptional()
          .openapi({
            example: 'IE54CPAY99119911111111',
            description: 'the IBAN of the account (provided if currency is EUR).',
          }),
      })
      .exactOptional()
      .openapi({ required: [] }),
  })
  .openapi({ title: 'relatedPartyExternalAccount', required: [] })
  .openapi('RelatedPartyExternalAccount')

const RelatedPartyPayeeSchema = z
  .object({
    type: z.literal('WITHDRAWAL_ACCOUNT').exactOptional(),
    account: z
      .object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'number' && Number.isSafeInteger(val)
                ? BigInt(val)
                : typeof val === 'string' && /^-?\d+$/.test(val)
                  ? BigInt(val)
                  : val,
            z.int64(),
          )
          .exactOptional()
          .openapi({
            type: 'integer',
            format: 'int64',
            example: 123,
            description: 'The ID of the payee.',
          }),
        alias: z
          .string()
          .exactOptional()
          .openapi({ example: 'Smyth and Co.', description: 'The name of the payee.' }),
        nsc: z
          .string()
          .exactOptional()
          .openapi({
            example: '991199',
            description: 'The sort code of the payee (for GBP payments)',
          }),
        accountNumber: z
          .string()
          .exactOptional()
          .openapi({
            example: '00000000',
            description: 'The account number of the payee (for GBP payments)',
          }),
        bic: z
          .string()
          .exactOptional()
          .openapi({ example: 'CPAYIE2D', description: 'The BIC of the payee (for EUR payments)' }),
        iban: z
          .string()
          .exactOptional()
          .openapi({
            example: 'IE76CPAY99119900000000',
            description: 'The IBAN of the payee (for EUR payments)',
          }),
      })
      .exactOptional()
      .openapi({ required: [] }),
  })
  .openapi({ title: 'relatedPartyPayee', required: [] })
  .openapi('RelatedPartyPayee')

const RelatedPartyCardPaymentSchema = z
  .object({
    type: z.enum(['CARD_MERCHANT', 'CARD_ATM']).exactOptional(),
    cardMerchant: z
      .object({
        acquirerIdDe32: z.string().exactOptional().openapi({ example: 6011329 }),
        additionalAmtDe54: z.string().exactOptional(),
        authCodeDe38: z.string().exactOptional().openapi({ example: '177449' }),
        billAmt: z
          .preprocess(
            (val) =>
              typeof val === 'number' && Number.isSafeInteger(val)
                ? BigInt(val)
                : typeof val === 'string' && /^-?\d+$/.test(val)
                  ? BigInt(val)
                  : val,
            z.int64(),
          )
          .exactOptional()
          .openapi({ type: 'integer', format: 'int64', example: -1000 }),
        billCcy: z.string().exactOptional().openapi({ example: '978' }),
        expiryDate: z.string().exactOptional(),
        mccCode: z.string().exactOptional().openapi({ example: '5521' }),
        merchIdDe42: z.string().exactOptional().openapi({ example: 13152429 }),
        merchNameDe43: z.string().exactOptional().openapi({ example: 'ABC Coffee Shop' }),
        posDataDe61: z.string().exactOptional().openapi({ example: 1000030037299999 }),
        posTermnlDe41: z.string().exactOptional().openapi({ example: '80266721' }),
        posDataDe22: z.string().exactOptional().openapi({ example: '051' }),
        procCode: z.string().exactOptional().openapi({ example: '000000' }),
        respCodeDe39: z.string().exactOptional().openapi({ example: '00' }),
        retRefNoDe37: z.string().exactOptional().openapi({ example: 10900006720 }),
        statusCode: z.string().exactOptional().openapi({ example: '00' }),
        token: z.string().exactOptional().openapi({ example: '976307363' }),
        txnAmt4d: z
          .preprocess(
            (val) =>
              typeof val === 'number' && Number.isSafeInteger(val)
                ? BigInt(val)
                : typeof val === 'string' && /^-?\d+$/.test(val)
                  ? BigInt(val)
                  : val,
            z.int64(),
          )
          .exactOptional()
          .openapi({ type: 'integer', format: 'int64', example: 1000 }),
        txnCcy: z.string().exactOptional().openapi({ example: '978' }),
        txnCtry: z.string().exactOptional().openapi({ example: 'IRL' }),
        txnDesc: z.string().exactOptional().openapi({ example: 'ABC Coffee Shop' }),
        txnStatCode: z.string().exactOptional().openapi({ example: 'A' }),
        txnType: z.string().exactOptional().openapi({ example: 'A' }),
        additionalDataDe48: z.string().exactOptional().openapi({ example: '010X610500000' }),
        authorisedByGps: z.string().exactOptional().openapi({ example: 'N' }),
        avsResult: z.string().exactOptional().openapi({ example: 'N' }),
        mtId: z.string().exactOptional().openapi({ example: '0100' }),
        recordDataDe120: z.string().exactOptional(),
        additionalDataDe124: z.string().exactOptional(),
      })
      .exactOptional()
      .openapi({ required: [] }),
  })
  .openapi({ title: 'relatedPartyCardPayment', required: [] })
  .openapi('RelatedPartyCardPayment')

const RelatedPartySchema = z
  .xor([
    RelatedPartyFireAccountSchema,
    RelatedPartyExternalAccountSchema,
    RelatedPartyPayeeSchema,
    RelatedPartyCardPaymentSchema,
  ])
  .openapi({
    title: 'relatedParty',
    description: 'Details of the related third party involved in the transaction.',
  })
  .openapi('RelatedParty')

const TransactionSchema = z
  .object({
    txnId: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description:
          'The id of this side of the transaction (each transaction has two sides - a to and a from). This is used to get the details of the transaction.',
        example: 30157,
      }),
    refId: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'The id of the transaction.',
        example: 26774,
      }),
    ican: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description:
          'identifier for the fire.com account (assigned by fire.com) This field is only used in the condensed version.',
        example: 1951,
      }),
    currency: CurrencySchema.exactOptional(),
    amountBeforeCharges: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'Amount of the transaction before the fees and taxes were applied.',
        example: 5000,
      }),
    feeAmount: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'The amount of the fee, if any.',
        example: 0,
      }),
    taxAmount: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'The amount of the tax, if any (e.g. Stamp duty for ATM transactions)',
        example: 0,
      }),
    amountAfterCharges: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description:
          'Net amount lodged or taken from the account after fees and charges were applied.',
        example: 5000,
      }),
    balance: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description:
          'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
        example: 8500,
      }),
    myRef: z
      .string()
      .exactOptional()
      .openapi({
        description: 'The comment/reference on the transaction',
        example: 'Transfer to main account',
      }),
    yourRef: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'The comment/reference on the transaction that appears on the recipients statement. Only for withdrawals',
        example: 'From John Smith',
      }),
    date: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({ description: 'Date of the transaction', example: '2021-04-13T11:06:32.437Z' }),
    paymentRequestPublicCode: z
      .string()
      .exactOptional()
      .openapi({
        description: '(FOP payments only) The FOP Payment Code that was used to make this payment.',
        example: '1abcdefg',
      }),
    card: RelatedCardSchema.exactOptional(),
    type: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'The type of the transaction:\n* `LODGEMENT` - Bank Transfer received\n* `PIS_LODGEMENT` - Fire Open Payments Lodgement received\n* `MANUAL_TRANSFER` - Manual Transfer to\n* `WITHDRAWAL` - Bank Transfer sent\n* `REVERSAL` - Credit Reversal\n* `DIRECT_DEBIT` - A direct debit.\n* `DIRECT_DEBIT_REPRESENTED` - A Direct Debit that was requested again after initially failing.\n* `DIRECT_DEBIT_REFUND` - A refund of a Direct debit.\n* `INTERNAL_TRANSFER_TO` - Internal Transfer sent (between two of my accounts of the same currency)\n* `INTERNAL_TRANSFER_FROM` - Internal Transfer received (between two of my accounts of the same currency)\n* `WITHDRAWAL_RETURNED` - Bank Transfer sent returned\n* `LODGEMENT_REVERSED` - Bank Transfer received returned\n* `FX_INTERNAL_TRANSFER_FROM` - FX Internal Transfer received (between two of my accounts of different currency)\n* `FX_INTERNAL_TRANSFER_TO` - FX Internal Transfer sent (between two of my accounts of different currency)\n* `CREATE_CARD` - The fee taken when a debit card is issued.\n* `ADD_ACCOUNT` - The fee taken when an account is created.\n* `CREATE_ADDITIONAL_USER` - The fee taken when an additional user is created.       \n* `CARD_POS_CONTACT_DEBIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACT_CREDIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACTLESS_DEBIT` - Card used in store; read by NFC\n* `CARD_POS_CONTACTLESS_CREDIT` - Card used in store; read by NFC\n* `CARD_ECOMMERCE_DEBIT` - Card used on the internet\n* `CARD_ECOMMERCE_CREDIT` - Card used on the internet\n* `CARD_ATM_DEBIT` - Card used in an ATM\n* `CARD_ATM_CREDIT` - Card used in an ATM\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT\t` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ATM_DEBIT` - Card used in an ATM in non-processing currency\n* `CARD_INTERNATIONAL_ATM_CREDIT` - Card used in an ATM in non-processing currency\n* `CARD_POS_CONTACT_DEBIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACT_CREDIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_POS_CONTACTLESS_CREDIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_ECOMMERCE_DEBIT_REVERSAL\t` - Card used on the internet - reversed\n* `CARD_ECOMMERCE_CREDIT_REVERSAL` - Card used on the internet - reversed\n* `CARD_ATM_DEBIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_ATM_CREDIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT_REVERSAL` - One or more of the transaction types above. This field can be repeated multiple times to allow for multiple transaction types.\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ATM_DEBIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n* `CARD_INTERNATIONAL_ATM_CREDIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n',
        example: 'WITHDRAWAL',
      }),
    dateAcknowledged: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({ example: '2021-04-13T11:06:32.437Z' }),
    fxTradeDetails: FxTradeSchema.exactOptional(),
    batchItemDetails: BatchItemDetailsSchema.exactOptional(),
    directDebitDetails: DirectDebitDetailsSchema.exactOptional(),
    proprietarySchemeDetails: ProprietarySchemeDetailsSchema.exactOptional(),
    relatedParty: RelatedPartySchema.exactOptional(),
    eventUuid: z
      .string()
      .exactOptional()
      .openapi({
        description: 'An internal Fire reference for the transaction (UUID)',
        example: '42de0705-e3f1-44fa-8c41-79973eb80eb2',
      }),
  })
  .openapi({ title: 'transaction', required: [] })
  .openapi('Transaction')

const AccessTokenSchema = z
  .object({
    businessId: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'The business ID for the business.',
        example: 248,
      }),
    apiApplicationId: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'The ID of the application you are using.',
        example: 433,
      }),
    expiry: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        description: 'The expiry date and time for this token (ISO-8601).',
        example: '2020-10-22T07:48:56.460Z',
      }),
    permissions: z
      .array(z.string())
      .exactOptional()
      .openapi({
        description:
          'The permissions assigned to the Access Token as an array of strings. This provides information on what API access it is allowed. See the section on Scope below.',
        example: ['PERM_BUSINESSES_GET_ACCOUNTS', 'PERM_BUSINESSES_GET_ACCOUNT_TRANSACTIONS'],
      }),
    accessToken: z
      .string()
      .exactOptional()
      .openapi({
        description: 'The App Bearer Access Token you can use in further API calls.',
        example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      }),
  })
  .openapi({ title: 'accessToken', required: [] })
  .openapi('AccessToken')

const ApplicationSchema = z
  .object({
    applicationId: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'This is the ID number of the API application',
        example: 2404,
      }),
    name: z
      .string()
      .exactOptional()
      .openapi({
        description: 'This is the name given to the API application by the fire.com user',
        example: 'Account Information Test',
      }),
    clientId: z
      .string()
      .exactOptional()
      .openapi({
        description: 'This is the ID of client associated with the application',
        example: 'G0919C06D23D-362A-H5D3-E76D8687D6AE',
      }),
    refreshToken: z
      .string()
      .exactOptional()
      .openapi({
        description: 'This is the refresh token associated with the application',
        example: '9C332CF3-1687-4548-8E0E-55E4F0599800',
      }),
    enabled: z
      .boolean()
      .exactOptional()
      .openapi({ description: 'This is whether or not the application is enabled for usage' }),
    numberOfApprovalsRequired: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description:
          'This is the number of approvals required for any application actions. Only for applications with batch payment permissions enabled.',
        example: 1,
      }),
    numberOfPaymentApprovalsRequired: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description:
          'This is number of approvals required for any payment batches. Only for applications with batch payment permissions enabled.',
        example: 1,
      }),
    numberOfPayeeApprovalsRequired: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description:
          'This is the number of approvals required for Payees. Only for applications with batch payment permissions enabled.',
        example: 1,
      }),
    isPayeeCheckEnabled: z
      .boolean()
      .exactOptional()
      .openapi({
        description:
          'This is whether or not Verfication of Payee checks are required for SEPA payments before a batch can be submitted.',
      }),
  })
  .openapi({ title: 'apiApplication', required: [] })
  .openapi('Application')

const AspspSchema = z
  .object({
    aspspUuid: z
      .string()
      .exactOptional()
      .openapi({
        description: 'The UUID associated with the ASPSP / bank.',
        example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      }),
    alias: z
      .string()
      .exactOptional()
      .openapi({ example: 'Demo Bank', description: 'The name of the ASPSP / bank.' }),
    logoUrl: z
      .string()
      .exactOptional()
      .openapi({
        example: 'https://assets.fire.com/pisp/demo.svg',
        description: "A link to the ASPSP / bank's logo in SVG format.",
      }),
    country: z
      .object({
        code: z
          .string()
          .exactOptional()
          .openapi({
            description: 'The 2-letter code for the country - e.g. `IE`, `GP`...',
            example: 'GB',
          }),
        description: z
          .string()
          .exactOptional()
          .openapi({ description: 'The name of the country', example: 'United Kingdom' }),
      })
      .exactOptional()
      .openapi({ title: 'country', required: [] }),
    currency: z
      .object({
        code: z
          .string()
          .exactOptional()
          .openapi({ description: 'The three letter code for the currency.', example: 'EUR' }),
        description: z
          .string()
          .exactOptional()
          .openapi({ description: 'The name of the currency', example: 'Euro' }),
      })
      .exactOptional()
      .openapi({ title: 'currency', description: 'The currency.', required: [] }),
    dateCreated: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        example: '2019-08-22T07:48:56.460Z',
        description: 'The date the ASPSP / bank was created.',
      }),
    lastUpdated: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        example: '2019-08-22T07:48:56.460Z',
        description: 'The date the ASPSP / bank was last updated.',
      }),
  })
  .openapi({ title: 'aspsp', required: [] })
  .openapi('Aspsp')

const NewBatchItemResponseSchema = z
  .object({
    batchItemUuid: z
      .string()
      .exactOptional()
      .openapi({
        example: 'fba4a76a-ce51-4fc1-b562-98ec01299e4d',
        description:
          'A Batch Item UUID for this item. Note* Do not confuse this for BatchUuid when submitting a batch.',
      }),
  })
  .openapi({ title: 'newBatchItemResponse', required: [] })
  .openapi('NewBatchItemResponse')

const ApiErrorSchema = z
  .object({
    code: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({ type: 'integer', format: 'int64', description: 'Error Code', example: 50051 }),
    message: z
      .string()
      .exactOptional()
      .openapi({
        description: 'The error message',
        example: 'Sorry, we are unable to proceed with your request.',
      }),
  })
  .openapi({ title: 'apiError', required: [] })
  .openapi('ApiError')

const BatchApproverSchema = z
  .object({
    approvals: z
      .array(
        z
          .object({
            userId: z
              .preprocess(
                (val) =>
                  typeof val === 'number' && Number.isSafeInteger(val)
                    ? BigInt(val)
                    : typeof val === 'string' && /^-?\d+$/.test(val)
                      ? BigInt(val)
                      : val,
                z.int64(),
              )
              .exactOptional()
              .openapi({
                type: 'integer',
                format: 'int64',
                example: 3138,
                description: 'User id assigned by fire.com',
              }),
            emailAddress: z
              .string()
              .exactOptional()
              .openapi({ example: 'jane.doe@example.com', description: 'User email address' }),
            firstName: z.string().exactOptional().openapi({ example: 'Jane' }),
            lastName: z.string().exactOptional().openapi({ example: 'Doe' }),
            mobileNumber: z.string().exactOptional().openapi({ example: 353871234567 }),
            status: z.string().exactOptional().openapi({ example: 'PENDING_APPROVAL' }),
            lastUpdated: z.iso
              .datetime({ offset: true })
              .exactOptional()
              .openapi({
                example: '2021-04-04T10:48:53.540Z',
                description:
                  'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
              }),
          })
          .openapi({ required: [] }),
      )
      .exactOptional(),
  })
  .openapi({ title: 'batchApprovers', required: [] })
  .openapi('BatchApprover')

const AuthenticationDataSchema = z
  .object({
    clientId: z
      .string()
      .exactOptional()
      .openapi({
        description: 'The Client ID for this API Application',
        example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      }),
    refreshToken: z
      .string()
      .exactOptional()
      .openapi({
        description: 'The Refresh Token for this API Application',
        example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      }),
    nonce: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description:
          'A random non-repeating number used as a salt for the `clientSecret` below. The simplest nonce is a unix time.',
        example: 728345638475,
      }),
    grantType: z
      .literal('AccessToken')
      .exactOptional()
      .openapi({
        description:
          'Always `AccessToken`. (This will change to `refresh_token` in a future release.)',
      }),
    clientSecret: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'The SHA256 hash of the nonce above and the app’s Client Key. The Client Key will only be shown to you when you create the app, so don’t forget to save it somewhere safe. SECRET=( `/bin/echo -n $NONCE$CLIENT_KEY | sha256sum` ).',
        example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      }),
  })
  .openapi({ title: 'authentication', required: [] })
  .openapi('AuthenticationData')

const BatchItemBankTransferSchema = z
  .object({
    batchItemUuid: z
      .string()
      .exactOptional()
      .openapi({
        example: 'F2AF3F2B-4406-4199-B249-B354F2CC6019',
        description: 'A UUID for this item.',
      }),
    status: z.enum(['Submitted', 'Removed', 'Suceeded', 'Failed']).exactOptional(),
    result: z
      .object({
        code: z
          .preprocess(
            (val) =>
              typeof val === 'number' && Number.isSafeInteger(val)
                ? BigInt(val)
                : typeof val === 'string' && /^-?\d+$/.test(val)
                  ? BigInt(val)
                  : val,
            z.int64(),
          )
          .exactOptional()
          .openapi({ type: 'integer', format: 'int64', example: 500001 }),
        message: z.string().exactOptional().openapi({ example: 'SUCCESS' }),
      })
      .exactOptional()
      .openapi({ description: 'The outcome of the attempted transaction.', required: [] }),
    dateCreated: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        example: '2021-04-04T10:48:53.540Z',
        description:
          'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
      }),
    lastUpdated: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        example: '2021-04-04T10:48:53.540Z',
        description:
          'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
      }),
    icanFrom: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 2150,
        description: 'The Fire account ID of the source account.',
      }),
    amount: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 10000,
        description: 'The amount of funds to send. In cent or pence',
      }),
    myRef: z
      .string()
      .exactOptional()
      .openapi({
        example: 'Testing a transfer via batch',
        description: 'The reference on the transaction.',
      }),
    yourRef: z
      .string()
      .exactOptional()
      .openapi({
        example: 'Testing a transfer via batch',
        description: 'The reference on the transaction.',
      }),
    refId: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 123782,
        description:
          'The ID of the resulting payment in your account. Can be used to retrieve the transaction using the https://api.fire.com/business/v1/accounts/{accountId}/transactions/{refId} endpoint.',
      }),
    payeeType: z
      .enum(['ACCOUNT_DETAILS', 'PAYEE_ID'])
      .exactOptional()
      .openapi({ description: 'The type of payee information' }),
    payeeId: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 1234567,
        description: 'The ID for the named payee',
      }),
    destIban: z
      .string()
      .exactOptional()
      .openapi({
        example: 'IE63CPAYXXXXXXX792562',
        description: "The IBAN for the payee's account",
      }),
    destAccountHolderName: z
      .string()
      .exactOptional()
      .openapi({ example: 'John Doe', description: "The payee's name" }),
    payeeCheckStatus: z
      .enum(['FULL_MATCH', 'PARTIAL_MATCH', 'NO_MATCH', 'UNABLE_TO_MATCH'])
      .exactOptional()
      .openapi({ description: 'The status of the VoP check for this payee' }),
    payeeCheckPartialMatchName: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'The result of the VoP check for the payee. Displayed if the VoP result is PARTIAL_MATCH',
        example: 'John do',
      }),
  })
  .openapi({ title: 'batchItem', required: [] })
  .openapi('BatchItemBankTransfer')

const PayeeCheckSchema = z
  .object({
    countFullMatch: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({ type: 'integer', format: 'int64', example: 1 }),
    countPartialMatch: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({ type: 'integer', format: 'int64', example: 1 }),
    countNoMatch: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({ type: 'integer', format: 'int64', example: 1 }),
    countUnableToMatch: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 1,
        description: 'The number of payees on which a VoP check was not completed',
      }),
    countPending: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 1,
        description: 'The number of payees awaiting a VoP check result',
      }),
  })
  .openapi({ title: 'payeeChecks', required: [] })
  .openapi('PayeeCheck')

const BatchSchema = z
  .object({
    batchUuid: z
      .string()
      .exactOptional()
      .openapi({
        example: 'F2AF3F2B-4406-4199-B249-B354F2CC6019',
        description: 'A UUID for this item.',
      }),
    type: z
      .enum(['INTERNAL_TRANSFER', 'BANK_TRANSFER', 'INTERNATIONAL_TRANSFER', 'NEW_PAYEE'])
      .exactOptional()
      .openapi({ description: 'The type of the batch - can be one of the listed enums' }),
    status: z
      .enum([
        'PENDING_APPROVAL',
        'REJECTED',
        'COMPLETE',
        'OPEN',
        'CANCELLED',
        'PENDING_PARENT_BATCH_APPROVAL',
        'READY_FOR_PROCESSING',
        'PROCESSING',
      ])
      .exactOptional()
      .openapi({ example: 'COMPLETE', description: 'status of the batch object' }),
    sourceName: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'A string describing where the batch originated - for instance the name of the API token that was used, or showing that the batch was automatically created by fire.com (in the case of a new payee batch).',
        example: 'Payment API',
      }),
    batchName: z
      .string()
      .exactOptional()
      .openapi({
        example: 'January 2018 Payroll',
        description: 'An optional name you give to the batch at creation time',
      }),
    jobNumber: z
      .string()
      .exactOptional()
      .openapi({
        example: '2018-01-PR',
        description:
          'An optional job number you can give to the batch to help link it to your own system.',
      }),
    callbackUrl: z
      .string()
      .exactOptional()
      .openapi({
        example: 'https://my.webserver.com/cb/payroll',
        description: 'An optional POST URL that all events for this batch will be sent to.',
      }),
    currency: z
      .string()
      .exactOptional()
      .openapi({
        description: 'All payments in the batch must be the same currency.',
        example: 'EUR, GBP, USD',
      }),
    numberOfItemsSubmitted: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'A count of the number of items in the batch',
        example: 1,
      }),
    valueOfItemsSubmitted: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'A sum of the value of items in the batch. Specified in pence or cent.',
        example: 10000,
      }),
    numberOfItemsFailed: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description:
          'Once processed, a count of the number of items that didn’t process successfully.',
        example: 0,
      }),
    valueOfItemsFailed: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description:
          'Once processed, a sum of the value of items that didn’t process successfully. Specified in pence or cent.',
        example: 0,
      }),
    numberOfItemsSucceeded: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'Once processed, a count of the number of items that processed successfully.',
        example: 1,
      }),
    valueOfItemsSucceeded: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description:
          'Once processed, a sum of the value of items that processed successfully. Specified in pence or cent.',
        example: 10000,
      }),
    lastUpdated: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        example: '2021-04-04T10:48:53.540Z',
        description:
          'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
      }),
    dateCreated: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        example: '2021-04-04T10:48:53.540Z',
        description:
          'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
      }),
    payeeChecks: PayeeCheckSchema.exactOptional(),
  })
  .openapi({ title: 'batch', required: [] })
  .openapi('Batch')

const NewCardResponseSchema = z
  .object({
    cardId: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({ type: 'integer', format: 'int64', example: 51 }),
    maskedPan: z.string().exactOptional().openapi({ example: '537455******1111' }),
    expiryDate: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({ example: '2019-01-31T00:00:00.000Z' }),
    status: z
      .enum(['CREATED_ACTIVE', 'CREATED_INACTIVE'])
      .exactOptional()
      .openapi({ example: 'CREATED_ACTIVE' }),
  })
  .openapi({ title: 'newCardResponse', required: [] })
  .openapi('NewCardResponse')

const NewCardSchema = z
  .object({
    userId: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({ type: 'integer', format: 'int64', example: 3245 }),
    cardPin: z.string().exactOptional().openapi({ example: 5345 }),
    eurIcan: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({ type: 'integer', format: 'int64', example: 2150 }),
    gbpIcan: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({ type: 'integer', format: 'int64', example: 2152 }),
    addressType: z.enum(['HOME', 'BUSINESS']).exactOptional().openapi({ example: 'BUSINESS' }),
    acceptFeesAndCharges: z.boolean().exactOptional().openapi({ example: true }),
  })
  .openapi({ title: 'newCard', required: [] })
  .openapi('NewCard')

const CardSchema = z
  .object({
    blocked: z
      .boolean()
      .exactOptional()
      .openapi({ description: 'Whether the card is blocked or not', example: false }),
    cardId: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'card id assigned by fire.com',
        example: 51,
      }),
    dateCreated: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        description: 'The date-time the card was created',
        example: '2017-01-19T16:38:15.803Z',
      }),
    emailAddress: z
      .string()
      .exactOptional()
      .openapi({ description: 'card user email address', example: 'user@example.com' }),
    expiryDate: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({ description: 'card expiry date', example: '2019-01-31T00:00:00.000Z' }),
    firstName: z
      .string()
      .exactOptional()
      .openapi({ description: 'card user first name', example: 'John' }),
    lastName: z
      .string()
      .exactOptional()
      .openapi({ description: 'card user last name', example: 'Doe' }),
    eurIcan: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'identifier for the eur fire.com account (assigned by fire.com)',
        example: 2150,
      }),
    gbpIcan: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'identifier for the gbp fire.com account (assigned by fire.com)',
        example: 2152,
      }),
    maskedPan: z
      .string()
      .exactOptional()
      .openapi({ description: 'card number (masked)', example: '537455******1111' }),
    provider: z
      .literal('MASTERCARD')
      .exactOptional()
      .openapi({ description: 'card provider', example: 'MASTERCARD' }),
    status: z
      .enum(['LIVE', 'CREATED_ACTIVE', 'CREATED_INACTIVE', 'DEACTIVATED'])
      .exactOptional()
      .openapi({ description: 'card status', example: 'LIVE' }),
    statusReason: z
      .enum(['LOST_CARD', 'STOLEN_CARD', 'CARD_DESTROYED'])
      .exactOptional()
      .openapi({ description: 'reason for card status', example: 'LOST_CARD' }),
    userId: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'card user id assigned by fire.com',
        example: 3138,
      }),
  })
  .openapi({ title: 'card', required: [] })
  .openapi('Card')

const CountrySchema = z
  .object({
    code: z
      .string()
      .exactOptional()
      .openapi({
        description: 'The 2-letter code for the country - e.g. `IE`, `GP`...',
        example: 'GB',
      }),
    description: z
      .string()
      .exactOptional()
      .openapi({ description: 'The name of the country', example: 'United Kingdom' }),
  })
  .openapi({ title: 'country', required: [] })
  .openapi('Country')

const DirectDebitSchema = z
  .object({
    directDebitUuid: z
      .string()
      .exactOptional()
      .openapi({
        description: 'The UUID for the direct debit payment',
        example: '42de0705-e3f1-44fa-8c41-79973eb80eb2',
      }),
    currency: CurrencySchema.exactOptional(),
    status: z
      .enum([
        'RECEIVED',
        'REJECT_REQUESTED',
        'REJECT_READY_FOR_PROCESSING',
        'REJECT_RECORD_IN_PROGRESS',
        'REJECT_RECORDED',
        'REJECT_FILE_CREATED',
        'REJECT_FILE_SENT',
        'COLLECTED',
        'REFUND_REQUESTED',
        'REFUND_RECORD_IN_PROGRESS',
        'REFUND_RECORDED',
        'REFUND_FILE_CREATED',
        'REFUND_FILE_SENT',
      ])
      .exactOptional()
      .openapi({
        description:
          "The statuses of the direct debit payments associated with the mandate.\n* 'RECEIVED' - Direct Debit has been received\n* 'REJECT_REQUESTED' - The direct debit has a rejected request associated with it\n* 'REJECT_READY_FOR_PROCESSING' \n* 'REJECT_RECORD_IN_PROGRESS'\n* 'REJECT_RECORDED'\n* 'REJECT_FILE_CREATED'\n* 'REJECT_FILE_SENT'\n* 'COLLECTED' - Direct debit collected\n* 'REFUND_REQUESTED' - Refund requested on direct debit\n* 'REFUND_RECORD_IN_PROGRESS' - Refund in progress on direct debit\n* 'REFUND_RECORDED'\n* 'REFUND_FILE_CREATED'\n* 'REFUND_FILE_SENT' \n",
        example: 'RECEIVED',
      }),
    type: z
      .enum([
        'FIRST_COLLECTION',
        'ONGOING_COLLECTION',
        'REPRESENTED_COLLECTION',
        'FINAL_COLLECTION',
      ])
      .exactOptional()
      .openapi({ description: 'The type of the direct debit.', example: 'FIRST_COLLECTION' }),
    mandateUUid: z
      .string()
      .exactOptional()
      .openapi({
        description: 'The UUID for the mandate',
        example: 'f171b143-e3eb-47de-85a6-1c1f1108c701',
      }),
    originatorReference: z
      .string()
      .exactOptional()
      .openapi({
        description: 'Set by party who sets up the direct debit.',
        example: 'VODA-123456',
      }),
    originatorName: z
      .string()
      .exactOptional()
      .openapi({
        description: 'The creator of the party who sets up the direct debit.',
        example: 'Vodafone PLC',
      }),
    originatorAlias: z
      .string()
      .exactOptional()
      .openapi({
        description: 'The Alias of the party who sets up the direct debit.',
        example: 'Three',
      }),
    directDebitReference: z
      .string()
      .exactOptional()
      .openapi({ description: 'The direct debit reference.', example: 'VODA-ABC453-1' }),
    targetIcan: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'The ican of your fire account that the money was taken from',
        example: 42,
      }),
    targetPayeeId: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'The payee that was created when the DD was processed',
        example: 12,
      }),
    isDDIC: z
      .boolean()
      .exactOptional()
      .openapi({
        description:
          'DDIC is a Direct Debit Indemnity Claim (i.e.a refund). If if the DD is requested to be refunded it is marked isDDIC true.',
        example: false,
      }),
    amount: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'Value of the payment',
        example: 100,
      }),
    schemeRejectReason: z
      .string()
      .exactOptional()
      .openapi({
        description: 'Reason why rejected',
        example: 'eg. Instruction cancelled by payer',
      }),
    schemeRejectReasonCode: z
      .enum(['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'A', 'B'])
      .exactOptional()
      .openapi({
        example: 'for BACS (ARUDD) 0|1|2|3|5|6|7|8|9|A|B',
        description:
          'The reject code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
      }),
    lastUpdated: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        description: 'Date the direct debit was last updated. Milliseconds since the epoch (1970).',
        example: '2016-12-15T22:56:05.937Z',
      }),
    dateCreated: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        example: '2016-12-15T22:56:05.937Z',
        description: 'Date the direct debit was created. Milliseconds since the epoch (1970).',
      }),
  })
  .openapi({ title: 'directDebit', required: [] })
  .openapi('DirectDebit')

const DirectDebitByMandateUUIDSchema = z
  .object({
    mandateUuid: z
      .string()
      .exactOptional()
      .openapi({
        description: 'The UUID for the mandate',
        example: '28d627c3-1889-44c8-ae59-6f6b20239260',
      }),
    currency: CurrencySchema.exactOptional(),
    status: z
      .enum([
        'RECEIVED',
        'REJECT_REQUESTED',
        'REJECT_READY_FOR_PROCESSING',
        'REJECT_RECORD_IN_PROGRESS',
        'REJECT_RECORDED',
        'REJECT_FILE_CREATED',
        'REJECT_FILE_SENT',
        'COLLECTED',
        'REFUND_REQUESTED',
        'REFUND_RECORD_IN_PROGRESS',
        'REFUND_RECORDED',
        'REFUND_FILE_CREATED',
        'REFUND_FILE_SENT',
      ])
      .exactOptional()
      .openapi({
        description:
          "The statuses of the direct debit payments associated with the mandate.\n* 'RECEIVED'\n* 'REJECT_REQUESTED'\n* 'REJECT_READY_FOR_PROCESSING'\n* 'REJECT_RECORD_IN_PROGRESS'\n* 'REJECT_RECORDED'\n* 'REJECT_FILE_CREATED'\n* 'REJECT_FILE_SENT'\n* 'COLLECTED'\n* 'REFUND_REQUESTED'\n* 'REFUND_RECORD_IN_PROGRESS'\n* 'REFUND_RECORDED'\n* 'REFUND_RECORD_IN_PROGRESS'\n* 'REFUND_RECORDED'\n* 'REFUND_FILE_CREATED'\n* 'REFUND_FILE_SENT'\n",
        example: 'RECEIVED',
      }),
    originatorReference: z
      .string()
      .exactOptional()
      .openapi({
        description: 'Set by party who sets up the direct debit.',
        example: 'VODA-123456',
      }),
    originatorName: z
      .string()
      .exactOptional()
      .openapi({
        description: 'The creator of the party who sets up the direct debit.',
        example: 'Vodafone PLC',
      }),
    originatorAlias: z
      .string()
      .exactOptional()
      .openapi({
        description: 'The alias of the party who sets up the direct debit.',
        example: 'Vodafone PLC Alias',
      }),
    originatorLogoUrlSmall: z
      .string()
      .exactOptional()
      .openapi({
        description: 'Logo url from party who sets up the direct debit.',
        example: 'originatorLogoSmall',
      }),
    originatorLogoUrlLarge: z
      .string()
      .exactOptional()
      .openapi({
        description: 'Logo url from party who sets up the direct debit.',
        example: 'originatorLogoLarge',
      }),
    mandateReference: z
      .string()
      .exactOptional()
      .openapi({ example: 'CRZ-102190123', description: 'the reference of the mandate' }),
    alias: z
      .string()
      .exactOptional()
      .openapi({ example: 'Vodaphone', description: 'The name of the alias' }),
    targetIcan: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 1,
        description: 'Identifier for the fire.com account (assigned by fire.com)',
      }),
    numberOfDirectDebitCollected: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 2,
        description: 'The number of direct debits collected',
      }),
    valueOfDirectDebitCollected: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 2,
        description: 'The value of direct debits collected',
      }),
    latestDirectDebitAmount: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 2,
        description: 'The value of largest direct debit collected',
      }),
    latestDirectDebitDate: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        example: '2016-12-15T22:56:05.937Z',
        description: 'The date of latest direct debit collected',
      }),
    fireRejectionReason: z
      .enum([
        'ACCOUNT_DOES_NOT_ACCEPT_DIRECT_DEBITS',
        'DDIC',
        'ACCOUNT_NOT_FOUND',
        'ACCOUNT_NOT_LIVE',
        'CUSTOMER_NOT_FOUND',
        'BUSINESS_NOT_LIVE',
        'BUSINESS_NOT_FULL',
        'PERSONAL_USER_NOT_LIVE',
        'PERSONAL_USER_NOT_FULL',
        'MANDATE_ALREADY_EXISTS',
        'MANDATE_WITH_DIFERENT_ACCOUNT',
        'NULL_MANDATE_REFERENCE',
        'INVALID_ACCOUNT_CURRENCY',
        'INVALID_MANDATE_REFERENCE',
        'REQUESTED_BY_CUSTOMER_VIA_SUPPORT',
        'CUSTOMER_ACCOUNT_CLOSED',
        'CUSTOMER_DECEASED',
        'ACCOUNT_TRANSFERRED',
        'MANDATE_NOT_FOUND',
        'ACCOUNT_TRANSFERRED_TO_DIFFERENT_ACCOUNT',
        'INVALID_ACCOUNT_TYPE',
        'MANDATE_EXPIRED',
        'MANDATE_CANCELLED',
        'REQUESTED_BY_CUSTOMER',
      ])
      .exactOptional()
      .openapi({
        description: 'Rejection reason if transaction is rejected',
        example: 'ACCOUNT_DOES_NOT_ACCEPT_DIRECT_DEBITS',
      }),
    schemeRejectReason: z
      .string()
      .exactOptional()
      .openapi({
        description: 'Reason why rejected',
        example: 'eg. Instruction cancelled by payer',
      }),
    schemeRejectReasonCode: z
      .union([
        z.literal(0),
        z.literal(1),
        z.literal(2),
        z.literal(3),
        z.literal(4),
        z.literal(5),
        z.literal(6),
        z.literal('B'),
        z.literal('C'),
        z.literal('F'),
        z.literal('G'),
        z.literal('H'),
        z.literal('O'),
        z.literal('K'),
      ])
      .exactOptional()
      .openapi({
        example: 'for BACS (ARUDD) 0|1|2|3|5|6|B|C|F|G|H|O|K',
        description:
          'The reject code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
      }),
    fireCancelReason: z
      .enum([
        'REFRER_TO_CUSTOMER',
        'REQUESTED_BY_CUSTOMER_VIA_SUPPORT',
        'CUSTOMER_DECEASED',
        'CUSTOMER_ACCOUNT_CLOSED',
        'ADVANCE_NOTICE_DISPUTED_VIA_SUPPORT',
        'ACCOUNT_TRANSFERRED',
        'ACCOUNT_TRANSFERRED_TO_DIFFERENT_ACCOUNT',
        'MANDATE_AMENDED',
        'MANDATE_REINSTATED',
        'REQUESTED_BY_CUSTOMER',
      ])
      .exactOptional()
      .openapi({ description: 'Reason why canceled', example: 'REFRER_TO_CUSTOMER' }),
    schemeCancelReason: z
      .string()
      .exactOptional()
      .openapi({
        description: 'Reason for cancelation',
        example: 'e.g. Instruction cancelled by payer',
      }),
    schemeCancelReasonCode: z
      .string()
      .exactOptional()
      .openapi({
        example: 'For BACS (ADDACS) - 0|1|2|3|B|C|D|E|R',
        description:
          'The cancelation code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
      }),
    lastUpdated: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        description: 'Date the direct debit was last updated. Milliseconds since the epoch (1970).',
        example: '2016-12-15T22:56:05.937Z',
      }),
    dateCreated: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        example: '2016-12-15T22:56:05.937Z',
        description: 'Date the direct debit was created. Milliseconds since the epoch (1970).',
      }),
    dateRejected: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        description: 'Date the direct debit was rejected. Milliseconds since the epoch (1970).',
        example: '2016-12-15T22:56:05.937Z',
      }),
    dateCompleted: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        example: '2016-12-15T22:56:05.937Z',
        description: 'Date the direct debit was completed. Milliseconds since the epoch (1970).',
      }),
    dateCancelled: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        example: '2016-12-15T22:56:05.937Z',
        description: 'Date the direct debit was canceled. Milliseconds since the epoch (1970).',
      }),
  })
  .openapi({ title: 'directDebitByMandateUUID', required: [] })
  .openapi('DirectDebitByMandateUUID')

const InternalTransferBatchItemSchema = z
  .object({
    icanFrom: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 2001,
        description: 'The account ID for the fire.com account the funds are taken from',
      }),
    icanTo: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 3221,
        description: 'The account ID for the fire.com account the funds are directed to',
      }),
    amount: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 10000,
        description:
          'The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
      }),
    ref: z
      .string()
      .exactOptional()
      .openapi({
        example: 'Moving funds to Operating Account',
        description: 'The reference on the transaction',
      }),
  })
  .openapi({ title: 'batchItemInternalTransfer', required: [] })
  .openapi('InternalTransferBatchItem')

const InternationalTransferBatchItemSchema = z
  .object({
    icanFrom: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 2001,
        description: 'The Fire account ID for the fire.com account the funds are taken from.',
      }),
    payeeId: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 15002,
        description: 'The ID of the existing payee',
      }),
    amount: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 500,
        description:
          'The value of the payment in the beneficiary currency. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
      }),
    myRef: z
      .string()
      .exactOptional()
      .openapi({
        example: 'Payment to John Smith for Consultancy in device.',
        description:
          'The reference on the transaction for your records - not shown to the beneficiary.',
      }),
    yourRef: z
      .string()
      .exactOptional()
      .openapi({
        example: 'ACME LTD - INV 23434',
        description:
          'The reference on the transaction - displayed on the beneficiary bank statement.',
      }),
    paymentReason: z
      .string()
      .exactOptional()
      .openapi({
        example: 'Invoice Payment, Salary/Dividend Payment',
        description:
          'The reason for the payment, used for transaction monitoring purposes. Must be one of Invoice Payment|Salary/Dividend Payment|Expenses|Savings|Other',
      }),
  })
  .openapi({ title: 'batchItemInternationalTransferMode1', required: [] })
  .openapi('InternationalTransferBatchItem')

const MandateSchema = z
  .object({
    mandateUuid: z
      .string()
      .exactOptional()
      .openapi({
        description: 'The UUID for the mandate',
        example: '28d627c3-1889-44c8-ae59-6f6b20239260',
      }),
    currency: CurrencySchema.exactOptional(),
    status: z
      .enum([
        'CREATED',
        'LIVE',
        'REJECT_REQUESTED',
        'REJECT_RECORD_IN_PROGRESS',
        'REJECT_RECORDED',
        'REJECT_FILE_CREATED',
        'REJECT_FILE_SENT',
        'CANCEL_REQUESTED',
        'CANCEL_RECORD_IN_PROGRESS',
        'CANCEL_RECORDED',
        'CANCEL_FILE_CREATED',
        'CANCEL_FILE_SENT',
        'COMPLETE',
        'DORMANT',
      ])
      .exactOptional()
      .openapi({
        description:
          "The status of the mandate.\n* 'CREATED'\n* 'LIVE'\n* 'REJECT_REQUESTED'\n* 'REJECT_RECORD_IN_PROGRESS'\n* 'REJECT_RECORDED'\n* 'REJECT_FILE_CREATED'\n* 'REJECT_FILE_SENT'\n* 'CANCEL_REQUESTED'\n* 'CANCEL_RECORD_IN_PROGRESS'\n* 'CANCEL_RECORDED'\n* 'CANCEL_FILE_CREATED'\n* 'CANCEL_FILE_SENT'\n* 'COMPLETE'\n* 'DORMANT'\n",
        example: 'RECIEVED',
      }),
    originatorReference: z
      .string()
      .exactOptional()
      .openapi({
        description: 'Set by party who sets up the direct debit.',
        example: 'VODA-123456',
      }),
    originatorName: z
      .string()
      .exactOptional()
      .openapi({
        description: 'The creator of the party who sets up the direct debit.',
        example: 'Vodafone PLC',
      }),
    originatorAlias: z
      .string()
      .exactOptional()
      .openapi({ example: 'Vodaphone PLC', description: 'The name of the alias' }),
    originatorLogoUrlSmall: z
      .string()
      .exactOptional()
      .openapi({
        description: 'Logo url from party who sets up the direct debit.',
        example: 'originatorLogoSmall',
      }),
    originatorLogoUrlLarge: z
      .string()
      .exactOptional()
      .openapi({
        description: 'Logo url from party who sets up the direct debit.',
        example: 'originatorLogoLarge',
      }),
    mandateReference: z
      .string()
      .exactOptional()
      .openapi({ example: 'CRZ-102190123', description: 'the reference of the mandate' }),
    alias: z
      .string()
      .exactOptional()
      .openapi({ example: 'Vodaphone', description: 'The name of the alias' }),
    targetIcan: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 1,
        description: 'Identifier for the fire.com account (assigned by fire.com)',
      }),
    numberOfDirectDebitCollected: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 2,
        description: 'The number of direct debits collected',
      }),
    valueOfDirectDebitCollected: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 2,
        description: 'The value of direct debits collected',
      }),
    latestDirectDebitAmount: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 2,
        description: 'The value of largest direct debit collected',
      }),
    latestDirectDebitDate: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        example: '2016-12-15T22:56:05.937Z',
        description: 'The date of latest direct debit collected',
      }),
    fireRejectionReason: z
      .enum([
        'ACCOUNT_DOES_NOT_ACCEPT_DIRECT_DEBITS',
        'DDIC',
        'ACCOUNT_NOT_FOUND',
        'ACCOUNT_NOT_LIVE',
        'CUSTOMER_NOT_FOUND',
        'BUSINESS_NOT_LIVE',
        'BUSINESS_NOT_FULL',
        'PERSONAL_USER_NOT_LIVE',
        'PERSONAL_USER_NOT_FULL',
        'MANDATE_ALREADY_EXISTS',
        'MANDATE_WITH_DIFERENT_ACCOUNT',
        'NULL_MANDATE_REFERENCE',
        'INVALID_ACCOUNT_CURRENCY',
        'INVALID_MANDATE_REFERENCE',
        'REQUESTED_BY_CUSTOMER_VIA_SUPPORT',
        'CUSTOMER_ACCOUNT_CLOSED',
        'CUSTOMER_DECEASED',
        'ACCOUNT_TRANSFERRED',
        'MANDATE_NOT_FOUND',
        'ACCOUNT_TRANSFERRED_TO_DIFFERENT_ACCOUNT',
        'INVALID_ACCOUNT_TYPE',
        'MANDATE_EXPIRED',
        'MANDATE_CANCELLED',
        'REQUESTED_BY_CUSTOMER',
      ])
      .exactOptional()
      .openapi({
        description: 'Rejection reason if transaction is rejected',
        example: 'ACCOUNT_DOES_NOT_ACCEPT_DIRECT_DEBITS',
      }),
    schemeCancelReason: z
      .string()
      .exactOptional()
      .openapi({
        description: 'Reason for cancelation',
        example: 'e.g. Instruction cancelled by payer',
      }),
    schemeCancelReasonCode: z
      .string()
      .exactOptional()
      .openapi({
        example: 'For BACS (ADDACS) - 0|1|2|3|B|C|D|E|R',
        description:
          'The cancelation code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
      }),
    lastUpdated: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        description: 'Date the direct debit was last updated. Milliseconds since the epoch (1970).',
        example: '2016-12-15T22:56:05.937Z',
      }),
    dateCreated: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        example: '2016-12-15T22:56:05.937Z',
        description: 'Date the direct debit was created. Milliseconds since the epoch (1970).',
      }),
    dateCompleted: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        example: '2016-12-15T22:56:05.937Z',
        description: 'Date the direct debit was completed. Milliseconds since the epoch (1970).',
      }),
    dateCancelled: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        example: '2016-12-15T22:56:05.937Z',
        description: 'Date the direct debit was canceled. Milliseconds since the epoch (1970).',
      }),
  })
  .openapi({ title: 'mandate', required: [] })
  .openapi('Mandate')

const MobileApplicationSchema = z
  .object({
    businessUserId: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'Business user ID',
        example: '14059',
      }),
    mobileApplicationId: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'Mobile application id for user.',
        example: '18967',
      }),
    clientID: z
      .string()
      .exactOptional()
      .openapi({
        description: 'Client ID of user.',
        example: 'EBB10F29-A653-4DBA-9C8C-BA79F72F78B0',
      }),
    status: z
      .enum(['LIVE', 'CLOSED', 'LOCKED', 'SMS_SENT'])
      .exactOptional()
      .openapi({ description: 'Status of user' }),
    deviceName: z
      .enum(['iPhone', 'Android', 'Other'])
      .exactOptional()
      .openapi({ description: 'type of device.' }),
    OS: z
      .enum(['Android', 'IOS', 'OTHER'])
      .exactOptional()
      .openapi({ description: 'Operating system of device.' }),
    deviceOSVersion: z
      .string()
      .exactOptional()
      .openapi({ description: 'OS version for device.', example: '14.4' }),
  })
  .openapi({ title: 'mobileApplication', required: [] })
  .openapi('MobileApplication')

const NewApiApplicationSchema = z
  .object({
    applicationName: z
      .string()
      .exactOptional()
      .openapi({
        description: 'A name for the API Application to help you identify it',
        example: 'Batch Processing API',
      }),
    numberOfPaymentApprovalsRequired: z
      .int()
      .exactOptional()
      .openapi({
        description: 'Number of approvals required to process a payment in a batch',
        example: 1,
      }),
    numberOfPayeeApprovalsRequired: z
      .int()
      .exactOptional()
      .openapi({
        description: 'Number of approvals required to create a payee in a batch',
        example: 1,
      }),
    isPayeeCheckEnabled: z
      .boolean()
      .exactOptional()
      .openapi({
        description:
          'This is whether or not Verfication of Payee checks are required for SEPA payments before a batch can be submitted.',
      }),
    permissions: z
      .array(z.string())
      .exactOptional()
      .openapi({
        description: 'The list of permissions required',
        example: ['PERM_BUSINESS_POST_PAYMENT_REQUEST', 'PERM_BUSINESS_GET_ASPSPS'],
      }),
  })
  .openapi({ title: 'newApiApplication', required: [] })
  .openapi('NewApiApplication')

const NewBatchResponseSchema = z
  .object({
    batchUuid: z
      .string()
      .exactOptional()
      .openapi({
        example: 'F2AF3F2B-4406-4199-B249-B354F2CC6019',
        description: 'A UUID for this item.',
      }),
  })
  .openapi({ title: 'newBatchResponse', required: [] })
  .openapi('NewBatchResponse')

const NewBatchSchema = z
  .object({
    type: z
      .enum(['BANK_TRANSFER', 'INTERNAL_TRANSFER', 'INTERNATIONAL_TRANSFER'])
      .exactOptional()
      .openapi({ description: 'The type of the batch - can be one of the listed 3' }),
    currency: z
      .string()
      .exactOptional()
      .openapi({
        example: 'EUR',
        description:
          '3 digit ISO code for the currency you wish to send - GBP, EUR, USD, CAD, etc...',
      }),
    batchName: z
      .string()
      .exactOptional()
      .openapi({
        example: 'January 2018 Payroll',
        description: 'An optional name you give to the batch at creation time.',
      }),
    jobNumber: z
      .string()
      .exactOptional()
      .openapi({
        example: '2022-01-PR',
        description:
          'An optional job number you can give to the batch to help link it to your own system.',
      }),
    callbackUrl: z
      .string()
      .exactOptional()
      .openapi({
        example: 'https://my.webserver.com/cb/payroll',
        description: 'An optional POST URL that all events for this batch will be sent to.',
      }),
    isInstant: z
      .boolean()
      .exactOptional()
      .openapi({
        example: true,
        description:
          'An optional field that allows you to choose if you want the batch items containined in the batch to be sent as SEPA INST payments. This is only available for EUR bank transfer batches.',
      }),
  })
  .openapi({ title: 'newBatch', required: [] })
  .openapi('NewBatch')

const OrderDetailsSchema = z
  .object({
    merchantNumber: z
      .string()
      .exactOptional()
      .openapi({ example: '1234567', description: 'Your Merchant Number (if applicable).' }),
    orderId: z
      .string()
      .exactOptional()
      .openapi({
        example: '6c28a47d-4502-4111',
        description:
          'Use this field to store the order id for the transaction. The Order Id cannot be set unless the `maxNumberPayments` is 1.',
      }),
    productId: z
      .string()
      .exactOptional()
      .openapi({
        example: 'ZFDAA-1221',
        description: 'Use this field to store a product id for the transaction (for example).',
      }),
    customerNumber: z
      .string()
      .exactOptional()
      .openapi({
        example: '123645',
        description: 'Use this field to store a customer number for the transaction (for example).',
      }),
    variableReference: z
      .string()
      .exactOptional()
      .openapi({
        example: 'John Doe',
        description:
          'Use this field to store any other reference for the transaction (for example, a phone number).',
      }),
    comment1: z
      .string()
      .exactOptional()
      .openapi({
        example: 'Additional comments about the transaction',
        description: 'This is your own comment for the transaction.',
      }),
    comment2: z
      .string()
      .exactOptional()
      .openapi({
        example: 'Additional comments about the transaction',
        description: 'This is your own comment for the transaction.',
      }),
    merchantCustomerIdentification: z
      .string()
      .exactOptional()
      .openapi({
        example: 'CustNum-303863544',
        description: 'This is a reference you use to uniquely identify each of your customers.',
      }),
    deliveryAddressLine1: z
      .string()
      .exactOptional()
      .openapi({
        example: '12 The Street',
        description: 'The first line of the delivery address.',
      }),
    deliveryAddressLine2: z
      .string()
      .exactOptional()
      .openapi({ example: 'The Way', description: 'The second line of the delivery address.' }),
    deliveryCity: z
      .string()
      .exactOptional()
      .openapi({ example: 'London', description: 'Delivery address city' }),
    deliveryPostCode: z
      .string()
      .exactOptional()
      .openapi({ example: 'EC15155', description: 'Delivery address post code' }),
    deliveryCountry: z
      .string()
      .exactOptional()
      .openapi({ example: 'GB', description: '2-digit code for the country' }),
  })
  .openapi({ title: 'orderDetails', required: [] })
  .openapi('OrderDetails')

const NewPaymentRequestSchema = z
  .object({
    currency: z
      .enum(['EUR', 'GBP'])
      .openapi({
        description:
          'Either `EUR` or `GBP`, and must correspond to the currency of the account the funds are being lodged into in the `icanTo`.',
      }),
    type: z
      .literal('OTHER')
      .openapi({ description: 'The type of Fire Open Payment that was created' }),
    icanTo: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 42,
        description:
          'The ican of the account to collect the funds into. Must be one of your fire.com Accounts.',
      }),
    amount: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 1000,
        description:
          'The requested amount to pay. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
      }),
    myRef: z
      .string()
      .openapi({ example: 'Fees', description: 'An internal description of the request.' }),
    description: z
      .string()
      .openapi({
        example: 'Gym Fees Oct 2020',
        description:
          'A public facing description of the request. This will be shown to the user when they tap or scan the request. Fire will truncate to 18 characters to ensure it is accepted by all banks. It is safest to use only numbers, letters, spaces and a fullstop (.) Special characters are not accepted by most banks and errors will only occur after the customer has approved the payment.',
      }),
    maxNumberPayments: z
      .int()
      .exactOptional()
      .openapi({
        example: 1,
        description:
          'The max number of people who can pay this request. Must be set to 1 for the ECOMMERCE_GOODS and ECOMMERCE_SERVICES types.',
      }),
    expiry: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        example: '2020-10-22T07:48:56.460Z',
        description:
          'This is the expiry of the payment request. After this time, the payment cannot be paid.',
      }),
    returnUrl: z
      .string()
      .exactOptional()
      .openapi({
        example: 'https://example.com/callback',
        description:
          'The merchant return URL where the customer will be re-directed to with the result of the transaction. The returnUrl variable should handle two scenarios. If the user cancels the payment before reaching their banking app, URLs are identified with a /return?status=cancelled. If the user proceeds to their banking app, URLs are identified with /paymentUUID={paymentUUID}',
      }),
    orderDetails: OrderDetailsSchema.exactOptional(),
    collectFields: z
      .string()
      .exactOptional()
      .openapi({
        example: 'ADDRESS|REFERENCE|COMMENT1',
        description:
          "For the hosted option, the payer will be asked to fill in these fields but they will not be mandatory. You can choose to collect any of the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or 'comment1’ fields respectively.",
      }),
    mandatoryFields: z
      .string()
      .exactOptional()
      .openapi({
        example: 'ADDRESS|REFERENCE|COMMENT1',
        description:
          "For the hosted option, these fields will be mandatory for the payer to fill in on the hosted payment page. You can choose to collect any the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or 'comment1’ fields respectively.",
      }),
    additionalFields: z
      .string()
      .exactOptional()
      .openapi({
        example: 'ORDER_ID|PRODUCT_ID|CUSTOMER_ID|CUSTOMER_NUMBER|COMMENT2',
        description:
          'These fields will be displayed to the payer when using the hosted option. You can choose to display any of `ORDER_ID`, `PRODUCT_ID`, `CUSTOMER_ID`, `CUSTOMER_NUMBER` and `COMMENT2` to the payer.',
      }),
  })
  .openapi({
    title: 'newPaymentRequest',
    required: ['type', 'icanTo', 'currency', 'myRef', 'description'],
  })
  .openapi('NewPaymentRequest')

const PayeeSchema = z
  .object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'Identifier for the fire.com payee bank account (assigned by fire.com).',
        example: 742,
      }),
    currency: CurrencySchema.exactOptional(),
    status: z
      .enum(['CREATED', 'LIVE', 'CLOSED', 'ARCHIVED'])
      .exactOptional()
      .openapi({
        description:
          "The status of the payee. Only payees in LIVE status can be selected as a destination account for an outgoing payment.\n  * 'CREATED' - The payee has been set-up via Bank Transfer Received, Direct Debit, or Open Banking. This payee must be converted to LIVE status to select as a destination account for an outgoing payment.\n  * 'LIVE' - The payee can be selected as a destination account for an outgoing payment.\n  * 'CLOSED'\n  * 'ARCHIVED' - The payee has been deleted and must be added again to be selected as a destination account for an outgoing payment.\n",
        example: 'LIVE',
      }),
    accountName: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'The alias attributed to the payee, usually set by the user when creating the payee.',
        example: 'Joe',
      }),
    accountHolderName: z
      .string()
      .exactOptional()
      .openapi({ description: 'The name on the payee bank account.', example: 'Joe Bloggs' }),
    bic: z
      .string()
      .exactOptional()
      .openapi({
        description: 'The BIC of the account if currency is EUR.',
        example: 'BOFIIE2DXXX',
      }),
    iban: z
      .string()
      .exactOptional()
      .openapi({
        description: 'The IBAN of the account if currency is EUR.',
        example: 'IE86BOFI90535211111111',
      }),
    nsc: z
      .string()
      .exactOptional()
      .openapi({
        description: 'The Sort Code of the account if currency is GBP.',
        example: '998822',
      }),
    accountNumber: z
      .string()
      .exactOptional()
      .openapi({
        description: 'The Account Number of the account if currency is GBP.',
        example: '12345678',
      }),
    combinedAccountNumbers: z
      .string()
      .exactOptional()
      .openapi({
        description: 'BIC and IBAN for domestic payees. Account numbers for international payees',
      }),
    createdBy: z
      .enum([
        'CUSTOMER',
        'LODGEMENT',
        'DIRECT_DEBIT',
        'OPEN_BANKING',
        'FIRE_OPEN_PAYMENT',
        'FIRE_DIRECT',
        'PAYMENT_ORIGINATING_OVERSEAS',
      ])
      .exactOptional()
      .openapi({ description: 'The creation source of the payee.', example: 'CUSTOMER' }),
    dateCreated: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        example: '2019-08-22T07:48:56.460Z',
        description: 'The date the payee was created. ISO Date Time.',
      }),
    sepaInstReachable: z
      .boolean()
      .exactOptional()
      .openapi({
        description:
          "This is whether or not the euro payee's bank or payment service provider is reachable via SEPA instant payment.",
      }),
  })
  .openapi({ title: 'payee', required: [] })
  .openapi('Payee')

const ToSchema = z
  .object({
    type: z
      .enum(['FIRE_ACCOUNT', 'WITHDRAWAL_ACCOUNT'])
      .exactOptional()
      .openapi({ example: 'FIRE_ACCOUNT', description: 'the type of destination account.' }),
    account: RelatedPartyFireAccountSchema.exactOptional(),
  })
  .openapi({ title: 'to', required: [] })
  .openapi('To')

const PaymentRequestPaymentSchema = z
  .object({
    type: z
      .literal('OTHER')
      .exactOptional()
      .openapi({ description: 'The type of Fire Open Payment that was created' }),
    paymentRequestCode: z
      .string()
      .length(8)
      .exactOptional()
      .openapi({
        description: 'The code that was returned when you created the payment request.',
        example: '1234abcd',
      }),
    transactionType: z
      .enum(['REFUND_REQUEST', 'PAYMENT'])
      .exactOptional()
      .openapi({ description: 'The type of payment request payment' }),
    endToEndId: z
      .string()
      .exactOptional()
      .openapi({
        example: 'FIRE1234567890',
        description: 'The unique Open Banking payment ID assigned to this payment.',
      }),
    paymentUuid: z
      .string()
      .exactOptional()
      .openapi({
        description: 'A unique id for the transaction.',
        example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      }),
    relatedPaymentUuid: z
      .string()
      .exactOptional()
      .openapi({
        description: 'The original payment that this payment is linked to',
        example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      }),
    status: z
      .enum([
        'AWAITING_AUTHORISATION',
        'AUTHORISED',
        'AWAITING_MULTI_AUTHORISATION',
        'NOT_AUTHORISED',
        'SETTLED',
        'REJECTED',
        'ACCEPTED',
        'RECEIVED',
        'FUNDS_CONFIRMED',
      ])
      .exactOptional()
      .openapi({ description: 'The status of the transaction' }),
    reason: z
      .string()
      .exactOptional()
      .openapi({ example: 'Gym Closed for repairs.', description: 'The reason for the refund.' }),
    amountBeforeCharges: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 1000,
        description:
          'The requested amount (before Fire fees and taxes). Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
      }),
    feeAmount: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 1000,
        description: 'The fee for the payment',
      }),
    amountAfterCharges: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 1000,
        description:
          'The amount after Fire fees and taxes. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
      }),
    currency: CurrencySchema.exactOptional(),
    myRef: z
      .string()
      .exactOptional()
      .openapi({ example: 'Fees', description: 'An internal description of the request.' }),
    description: z
      .string()
      .exactOptional()
      .openapi({
        example: 'Gym Fees Oct 2020',
        description:
          'A public facing description of the request. This will be shown to the user when they tap or scan the request. Fire will truncate to 18 characters to ensure it is accepted by all banks. It is safest to use only numbers, letters, spaces and a fullstop (.) Special characters are not accepted by most banks and errors will only occur after the customer has approved the payment.',
      }),
    returnUrl: z
      .string()
      .exactOptional()
      .openapi({
        example: 'https://example.com/callback',
        description:
          'The merchant return URL where the customer will be re-directed to with the result of the transaction.',
      }),
    webhookUrl: z
      .string()
      .exactOptional()
      .openapi({
        example: 'https://example.com/webhook',
        description:
          'A URL to be called in the background with the details of the payment after the payment is complete',
      }),
    relatedAccountTxnId: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 41234,
        description: 'The ID of the related transaction in your fire account.',
      }),
    relatedPayeeId: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 41234,
        description: 'The ID of the payee making the payment.',
      }),
    dateFundsReceived: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        example: '2020-10-22T07:48:56.460Z',
        description: 'The date the funds were received into your fire account.',
      }),
    dateCreated: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        example: '2020-10-22T07:48:56.460Z',
        description: 'This is the date the payment was initiated.',
      }),
    lastUpdated: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        example: '2019-08-22T07:48:56.460Z',
        description: 'The date payment was last updated.',
      }),
    orderDetails: OrderDetailsSchema.exactOptional(),
    to: ToSchema.exactOptional(),
    bank: AspspSchema.exactOptional(),
    domesticPaymentId: z
      .string()
      .exactOptional()
      .openapi({
        description: 'The ID assigned by the ASPSP to this payment.',
        example: 'sdp-1-66ebd30c-c0e1-4a54-9865-f2a7bfedabcf',
      }),
    allowFopReceipt: z
      .boolean()
      .exactOptional()
      .openapi({
        example: true,
        description: 'whether or not a receipt option was offered to the payer.',
      }),
  })
  .openapi({ title: 'paymentRequestPayment', required: [] })
  .openapi('PaymentRequestPayment')

const PaymentRequestResponseSchema = z
  .object({
    code: z
      .string()
      .length(8)
      .exactOptional()
      .openapi({
        example: '1234abcd',
        description:
          'The code for this request. Create a URL in this format: `https://payments.fire.com/{code}` and share to your customers.\n',
      }),
    type: z
      .literal('OTHER')
      .exactOptional()
      .openapi({ description: 'The type of Fire Open Payment that was created.' }),
  })
  .openapi({ title: 'newPaymentRequestResponse', required: [] })
  .openapi('PaymentRequestResponse')

const PaymentRequestSchema = z
  .object({
    code: z
      .string()
      .exactOptional()
      .openapi({ example: '1234abcd', description: 'The code of the payment request called' }),
    type: z
      .string()
      .exactOptional()
      .openapi({ example: 'OTHER', description: 'The type of Payment Request' }),
    direction: z
      .string()
      .exactOptional()
      .openapi({ example: 'SENT', description: 'The direction of the payment request' }),
    status: z
      .string()
      .exactOptional()
      .openapi({ example: 'ACTIVE', description: 'The status of the payment request' }),
    currency: z
      .string()
      .exactOptional()
      .openapi({ example: 'GBP', description: 'The currency the payment request was sent in' }),
    accountName: z
      .string()
      .exactOptional()
      .openapi({
        example: 'Sterling Account',
        description: 'The account associated with the payment request',
      }),
    amount: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'The amount of funds associated with the payment request',
        example: 1000,
      }),
    description: z
      .string()
      .exactOptional()
      .openapi({ example: 'test', description: 'The description added to the payment request' }),
    myRef: z
      .string()
      .exactOptional()
      .openapi({ example: 'test', description: 'The reference added to the payment request' }),
    dateCreated: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        example: '2019-08-22T07:48:56.460Z',
        description: 'The date that the payment request was created',
      }),
    icanTo: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'The ican associated with the payment request',
        example: 1234,
      }),
    orderDetails: OrderDetailsSchema.exactOptional(),
    countTimesViewedPaymentDetailsPage: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'The count of the times the Payment Details page was viewed',
      }),
    countTimesViewedSelectBankPage: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'The count of the times the Select Bank page was viewed',
      }),
    countTimesViewedConsentPage: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'The count of the times the Consent page was viewed',
      }),
    countTimesViewedResponsePage: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'The count of the times the Response page was viewed',
      }),
    countTimesConsented: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'The count of the times the payment request was consented to',
      }),
    countTimesAuthorised: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'The count of the times the payment request was authorised',
      }),
    totalAmountAuthorised: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'The amount the payment request was authorised for',
      }),
    countTimesPaid: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'The count of the times the payment request was paid',
      }),
    totalAmountPaid: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'The total amount paid via the payment request',
      }),
  })
  .openapi({ title: 'paymentRequest', required: [] })
  .openapi('PaymentRequest')

const PermissionSchema = z
  .object({
    name: z
      .enum([
        'PERM_BUSINESS_GET_ACCOUNT',
        'PERM_BUSINESS_GET_ACCOUNT_TRANSACTIONS',
        'PERM_BUSINESS_GET_ACCOUNT_TRANSACTIONS_FILTERED',
        'PERM_BUSINESS_GET_ACCOUNTS',
        'PERM_BUSINESS_GET_ACTIVITIES',
        'PERM_BUSINESS_GET_APP_PERMISSIONS',
        'PERM_BUSINESS_GET_APPS',
        'PERM_BUSINESS_GET_CARDS',
        'PERM_BUSINESS_GET_CONNECTION',
        'PERM_BUSINESS_GET_CONNECTIONS',
        'PERM_BUSINESS_GET_FUNDING_SOURCE',
        'PERM_BUSINESS_GET_FUNDING_SOURCE_TRANSACTIONS',
        'PERM_BUSINESS_GET_FUNDING_SOURCES',
        'PERM_BUSINESS_GET_FX_RATE',
        'PERM_BUSINESS_GET_IDENTITY_DOCUMENTS',
        'PERM_BUSINESS_GET_LIMITS',
        'PERM_BUSINESS_GET_ME',
        'PERM_BUSINESS_GET_MY_AUTHENTICATORSECRET',
        'PERM_BUSINESS_GET_MY_CARD_PIN',
        'PERM_BUSINESS_GET_MY_CARD_TRANSACTIONS',
        'PERM_BUSINESS_GET_MY_CARD_TRANSACTIONS_FILTERED',
        'PERM_BUSINESS_GET_MY_PINGRID',
        'PERM_BUSINESS_GET_OPERATING_COUNTRIES',
        'PERM_BUSINESS_GET_MY_CARDS',
        'PERM_BUSINESS_GET_PAYMENT_REQUEST_REPORTS',
        'PERM_BUSINESS_GET_PAYMENT_REQUEST_TRANSACTIONS',
        'PERM_BUSINESS_GET_PAYMENT_REQUESTS',
        'PERM_BUSINESS_GET_PAYMENT_REQUEST_PAYMENTS',
        'PERM_BUSINESS_GET_PUBLIC_PAYMENT_REQUEST',
        'PERM_BUSINESS_GET_PAYMENT_REQUEST',
        'PERM_BUSINESS_GET_RATES',
        'PERM_BUSINESS_GET_SERVICES',
        'PERM_BUSINESS_GET_USER',
        'PERM_BUSINESS_GET_USER_ADDRESS',
        'PERM_BUSINESS_GET_USERS',
        'PERM_BUSINESS_GET_WEBHOOK_EVENT_TEST',
        'PERM_BUSINESS_GET_WEBHOOK_TOKENS',
        'PERM_BUSINESS_GET_WEBHOOKS',
        'PERM_BUSINESS_GET_MY_NOTIFICATIONS_PUSH',
        'PERM_BUSINESS_GET_MY_SCAAA',
        'PERM_BUSINESS_GET_MY_SCAAAS',
        'PERM_BUSINESS_GET_BATCHES',
        'PERM_BUSINESS_GET_BATCH',
        'PERM_BUSINESS_GET_BATCH_INTERNALTRANSFERS',
        'PERM_BUSINESS_GET_BATCH_BANKTRANSFERS',
        'PERM_BUSINESS_GET_BATCH_NEWPAYEES',
        'PERM_BUSINESS_GET_BATCH_APPROVALS',
        'PERM_BUSINESS_GET_MANDATE',
        'PERM_BUSINESS_GET_MANDATES',
        'PERM_BUSINESS_GET_DIRECT_DEBIT',
        'PERM_BUSINESS_GET_DIRECT_DEBITS',
        'PERM_BUSINESS_POST_ACCOUNT_WITHDRAWAL',
        'PERM_BUSINESS_POST_ACCOUNTS',
        'PERM_BUSINESS_POST_ACCOUNTS_TRANSFER',
        'PERM_BUSINESS_POST_APPS',
        'PERM_BUSINESS_POST_CARDS',
        'PERM_BUSINESS_POST_CONNECTION_EXTERNAL_ACCOUNT_PAY',
        'PERM_BUSINESS_POST_CONNECTION_PAY',
        'PERM_BUSINESS_POST_CONNECTION_PAYMENT_REQUESTS',
        'PERM_BUSINESS_POST_CONNECTIONS',
        'PERM_BUSINESS_POST_FUNDING_SOURCES',
        'PERM_BUSINESS_POST_FX_TRANSFER',
        'PERM_BUSINESS_POST_IDENTITY_DOCUMENTS_POLICY',
        'PERM_BUSINESS_POST_MY_CARD_ACTIVATE',
        'PERM_BUSINESS_POST_MY_CARD_BLOCK',
        'PERM_BUSINESS_POST_MY_CARD_UNBLOCK',
        'PERM_BUSINESS_POST_MY_PIN_RESET',
        'PERM_BUSINESS_POST_MY_PIN_RESET_INITIATE',
        'PERM_BUSINESS_POST_PAYMENT_REQUEST',
        'PERM_BUSINESS_POST_PIN',
        'PERM_BUSINESS_POST_USERS',
        'PERM_BUSINESS_POST_WEBHOOKS',
        'PERM_BUSINESS_POST_BATCHES',
        'PERM_BUSINESS_POST_BATCH_INTERNALTRANSFERS',
        'PERM_BUSINESS_POST_BATCH_BANKTRANSFERS',
        'PERM_BUSINESS_PUT_ACCOUNT',
        'PERM_BUSINESS_PUT_APP',
        'PERM_BUSINESS_PUT_CONNECTION',
        'PERM_BUSINESS_PUT_FUNDING_SOURCE_ARCHIVE',
        'PERM_BUSINESS_PUT_IDENTITY',
        'PERM_BUSINESS_PUT_MY_AUTHENTICATORSECRET',
        'PERM_BUSINESS_PUT_PAYMENT_REQUEST_STATUS',
        'PERM_BUSINESS_PUT_REGISTRATION_DETAILS',
        'PERM_BUSINESS_PUT_USER_DISABLE',
        'PERM_BUSINESS_PUT_USER_RESEND_EMAIL',
        'PERM_BUSINESS_PUT_MY_NOTIFICATION_PUSH',
        'PERM_BUSINESS_PUT_OTHERS_NOTIFICATION_PUSH',
        'PERM_BUSINESS_PUT_MY_SCAAA',
        'PERM_BUSINESS_PUT_BATCH',
        'PERM_BUSINESS_DELETE_CONNECTION',
        'PERM_BUSINESS_DELETE_IDENTITY_DOCUMENT',
        'PERM_BUSINESS_DELETE_WEBHOOK',
        'PERM_BUSINESS_DELETE_BATCH',
        'PERM_BUSINESS_DELETE_BATCH_INTERNALTRANSFERS',
        'PERM_BUSINESS_DELETE_BATCH_BANKTRANSFERS',
        'PERM_BUSINESS_GET_TERMINAL_PAYMENT_REQUEST',
        'PERM_BUSINESS_GET_TERMINAL_PAYMENT_REQUEST_PAYMENTS',
        'PERM_BUSINESS_GET_TERMINAL_ACCOUNTS',
      ])
      .exactOptional()
      .openapi({ description: 'Name of Permission allowed' }),
    requiresElevatedPrivilege: z.boolean().exactOptional(),
  })
  .openapi({ title: 'apiAppPermission', required: [] })
  .openapi('Permission')

const UserSchema = z
  .object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'The User ID for this User',
        example: 14059,
      }),
    emailAddress: z
      .string()
      .exactOptional()
      .openapi({ description: 'email address for user', example: 'user@example.com' }),
    firstName: z
      .string()
      .exactOptional()
      .openapi({ description: 'User first name', example: 'Colm' }),
    lastName: z
      .string()
      .exactOptional()
      .openapi({ description: 'User second name', example: 'User' }),
    mobileNumber: z
      .string()
      .exactOptional()
      .openapi({ description: 'User mobile number', example: '+353871234567' }),
    role: z
      .enum([
        'ADMIN',
        'FULL_USER',
        'PAYMENT_ONLY_USER',
        'PAYEE_MANAGEMENT',
        'READ_ONLY',
        'CARD_ONLY',
      ])
      .exactOptional()
      .openapi({ description: 'User role' }),
    status: z
      .enum(['LIVE', 'CLOSED', 'FROZEN', 'INVITE_SENT', 'SMS_CODE_SENT'])
      .exactOptional()
      .openapi({ description: 'Status of user' }),
    lastlogin: z
      .string()
      .exactOptional()
      .openapi({
        description: 'Timestamp on when user last logged in.',
        example: '2012-01-20T11:21:35.000Z',
      }),
    userCvl: z
      .string()
      .exactOptional()
      .openapi({
        description: 'Users Cvl type ID (shows up when status is LIVE)',
        example: 'FULL',
      }),
    mobileApplicationDetails: MobileApplicationSchema.exactOptional(),
  })
  .openapi({ title: 'user', required: [] })
  .openapi('User')

const NewWebhookSchema = z
  .object({
    webhookUrl: z.url().exactOptional().openapi({ example: 'https://example.com/callback' }),
    webhookEvents: z
      .array(
        z
          .enum([
            'ACCOUNT_CREATED',
            'CARD_CREATED',
            'CARD_ATM_CREDIT',
            'CARD_ATM_CREDIT_REVERSAL',
            'CARD_ATM_DEBIT',
            'CARD_ATM_DEBIT_REVERSAL',
            'CARD_ECOMMERCE_CREDIT',
            'CARD_ECOMMERCE_CREDIT_REVERSAL',
            'CARD_ECOMMERCE_DEBIT',
            'CARD_ECOMMERCE_DEBIT_REVERSAL',
            'CARD_INTERNATIONAL_ATM_CREDIT',
            'CARD_INTERNATIONAL_ATM_CREDIT_REVERSAL',
            'CARD_INTERNATIONAL_ATM_DEBIT',
            'CARD_INTERNATIONAL_ATM_DEBIT_REVERSAL',
            'CARD_INTERNATIONAL_ECOMMERCE_CREDIT',
            'CARD_INTERNATIONAL_ECOMMERCE_CREDIT_REVERSAL',
            'CARD_INTERNATIONAL_ECOMMERCE_DEBIT',
            'CARD_INTERNATIONAL_ECOMMERCE_DEBIT_REVERSAL',
            'CARD_INTERNATIONAL_POS_CONTACT_CREDIT',
            'CARD_INTERNATIONAL_POS_CONTACT_CREDIT_REVERSAL',
            'CARD_INTERNATIONAL_POS_CONTACT_DEBIT',
            'CARD_INTERNATIONAL_POS_CONTACT_DEBIT_REVERSAL',
            'CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT',
            'CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT_REVERSAL',
            'CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT',
            'CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT_REVERSAL',
            'CARD_POS_CONTACT_CREDIT',
            'CARD_POS_CONTACT_CREDIT_REVERSAL',
            'CARD_POS_CONTACT_DEBIT',
            'CARD_POS_CONTACT_DEBIT_REVERSAL',
            'CARD_POS_CONTACTLESS_CREDIT',
            'CARD_POS_CONTACTLESS_CREDIT_REVERSAL',
            'CARD_POS_CONTACTLESS_DEBIT',
            'CARD_POS_CONTACTLESS_DEBIT_REVERSAL',
            'LODGEMENT',
            'INSTANT_LODGEMENT',
            'PAYMENT_RECEIVED',
            'PAYMENT_REQUEST_PAYMENT_AUTHORISED',
            'PAYMENT_REQUEST_PAYMENT_RECEIVED',
            'PIS_LODGEMENT_RECEIVED',
          ])
          .openapi({ example: 'LODGEMENT' }),
      )
      .exactOptional(),
  })
  .openapi({ title: 'newWebhook', required: [] })
  .openapi('NewWebhook')

const AccountConfigurationSchema = z
  .object({
    accountName: z
      .string()
      .exactOptional()
      .openapi({
        description: 'This is the name the account will be updated to.',
        example: 'John Doe',
      }),
  })
  .openapi({ title: 'accountConfiguration', required: [] })
  .openapi('AccountConfiguration')

const ActivitySchema = z
  .object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'Identifier for the fire.com account (assigned by fire.com)',
        example: 7448413,
      }),
    userId: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'User id assigned by fire.com',
        example: 3138,
      }),
    type: z
      .enum([
        'PAYMENT_MADE',
        'PAYMENT_RECEIVED',
        'MANUAL_WITHDRAWAL',
        'EDIT_CARAPIN',
        'EDIT_PASSWORD',
        'USER_CREATED',
        'FUNDING_SOURCE_ADDED',
        'FUNDING_SOURCE_VALIDATED',
        'LODGEMENT_RECEIVED',
        'RESET_PASSWORD',
        'RESET_CARAPIN',
        'LOGIN_FAILED',
        'LOGIN_SUCCESS',
        'ACCOUNT_CREATED',
        'INTERNAL_TRANSFER_MADE',
        'PAYMENT_REQUEST_SENT',
        'PAYMENT_REQUEST_RECEIVED',
        'EDIT_ACCOUNT_NAME',
        'SETTING_ENABLED',
        'SETTING_DISABLED',
        'PASSWORD_LOCKED',
        'CARAPIN_LOCKED',
        'NATIVE_APPLICATION_REGISTRATION_LOCKED',
        'NATIVE_APPLICATION_USER_STATUS_CHANGED',
        'PAYMENT_ACKNOWLEDGED',
        'WITHDRAWAL_RETURNED',
        'LODGEMENT_REVERSED',
        'LODGEMENT_SUSPENDED_INCF_MAX_CPL',
        'VERIFICATION_EVIDENCE_SUBMITTED',
        'ANONYMOUS_PAYMENT_RECEIVED',
        'INCREASE_CVL',
        'PENDING_PAYMENT_RETURNED',
        'PAYMENT_FAILED_BASIC_USER_CP_LIMIT_EXCEEDED',
        'ANONYMOUS_PAYMENT_FAILED_BASIC_USER_CP_LIMIT_EXCEEDED',
        'UPLOAD_PROFILE_PICTURE',
        'EDIT_USER_EMAIL_ADDRESS',
        'TOTP_AUTHENTICATOR_TOKEN_LOCKED',
        'FX_INTERNAL_TRANSFER_MADE',
        'PAYMENT_REQUEST_SAVED',
        'CARD_TOP_UP',
        'ACCOUNT_CREATED_BY_PAYMENT',
        'PAYMENT_REQUEST_PAYMENT_RECEIVED',
        'LODGEMENT_SUSPENDED_BASIC_EXPIRY_REACHED',
        'LODGEMENT_SUSPENDED_USER_SANCTIONED',
        'PERSONAL_EMAIL_VERIFIED',
        'ACCOUNT_CREATED_BY_CARD',
        'CARD_PAYMENT_POS_CONTACT_DEBIT',
        'CARD_PAYMENT_POS_CONTACTLESS_DEBIT',
        'CARD_PAYMENT_ECOMMERCE_DEBIT',
        'CARD_PAYMENT_ATM_DEBIT',
        'CARD_PAYMENT_DECLINED',
        'CARD_PAYMENT_CARD_BLOCKED',
        'CARD_PAYMENT_CARD_NOT_ACTIVATED',
        'CARD_PAYMENT_REFUND',
        'CARD_PAYMENT_AUTH_REVERSAL',
        'CARD_PAYMENT_FINANCIAL_REVERSAL',
        'CARD_PAYMENT_FINANCIAL_DIFFERENT_AMOUNT',
        'CARD_MESSAGE_CHANGE_PIN',
        'CARD_CREATED',
        'CARD_ACTIVATED',
        'CARD_BLOCKED',
        'CARD_UNBLOCKED',
        'ARCHIVE_FUNDING_SOURCE',
        'INTERACTION_MESSAGE_RECEIVED',
        'BUSINESS_API_APPLICATION_CREATED',
        'BUSINESS_API_APPLICATION_DELETED',
        'BUSINESS_MOBILE_APPLICATION_CREATED',
        'BUSINESS_USER_DISABLED',
        'BUSINESS_MOBILE_APPLICATION_DELETED',
        'ANONYMOUS_PAYMENT_REQUEST_PAYMENT_RECEIVED',
        'SCAAA_PING',
        'BUSINESS_ADDITIONAL_USER_CREATED',
        'BUSINESS_BATCH_REQUEST_CANCELLED',
        'BUSINESS_BATCH_REQUEST_SUBMITTED',
        'BUSINESS_BATCH_REQUEST_COMPLETED',
        'BUSINESS_BATCH_REQUEST_SCAAA_SENT',
        'BUSINESS_BATCH_REQUEST_APPROVED',
        'BUSINESS_BATCH_REQUEST_REJECTED',
        'CARD_LINKED_ACCOUNTS_UPDATED',
        'DIRECT_DEBIT_MANDATE_CREATED',
        'DIRECT_DEBIT_MANDATE_COMPLETE',
        'DIRECT_DEBIT_MANDATE_DISALLOWED_BY_ACCOUNT',
        'DIRECT_DEBIT_CREATED',
        'DIRECT_DEBIT_CREATED_INSUFFICIENT_FUNDS_AT_PRESENT',
        'DIRECT_DEBIT_COLLECTED',
        'DIRECT_DEBIT_UNPAID_INSUFFICIENT_FUNDS',
        'STAFF_DIRECT_DEBIT_MANDATE_CANCELLED',
        'STAFF_DIRECT_DEBIT_MANDATE_REJECTED',
        'STAFF_DIRECT_DEBIT_REJECTED',
        'BUSINESS_CREATED',
        'ACCOUNT_DIRECT_DEBITS_ENABLED',
        'ACCOUNT_DIRECT_DEBITS_DISABLED',
        'DIRECT_DEBIT_MANDATE_CANCELLED',
        'DIRECT_DEBIT_MANDATE_UPDATED',
        'DIRECT_DEBIT_REJECTED',
        'DIRECT_DEBIT_REFUND',
        'LOGIN_APPROVAL_REQUESTED',
        'NEW_PAYEE_APPROVAL_REQUESTED',
        'APPROVAL_REQUEST_REJECTED',
        'NEW_USER_APPROVAL_REQUESTED',
        'PAYMENT_REQUEST_PAYMENT_AUTHORISED',
        'PAYMENT_REQUEST_PAYMENT_PAID',
        'BUSINESS_API_APPLICATION_UPDATED',
        'CARD_PAYMENT_OOB_3DS2_AUTHORISATION_REQUEST',
        'CARD_PAYMENT_OOB_3DS2_DECLINED',
        'EDIT_USER_ROLE_APPROVAL_REQUESTED',
        'BUSINESS_USER_ROLE_CHANGED',
        'EXCHANGE_RATE_MONTHLY_REPORT_AVAILABLE',
        'DIRECT_DEBIT_CANCELLED',
        'DIRECT_DEBIT_REVERSED',
        'DIRECT_DEBIT_DISALLOWED_BY_ACCOUNT',
        'CARD_REISSUED',
        'FX_INTERNATIONAL_WITHDRAWAL_CREATED',
        'FX_INTERNATIONAL_WITHDRAWAL_FAILED',
        'FUNDING_SOURCE_FAILED',
        'STAFF_FUNDING_SOURCE_REJECTED',
        'STAFF_BUSINESS_USER_LIVE',
        'NEW_BANK_TRANSFER_APPROVAL_REQUESTED',
        'EDIT_AUTHORISATION_RULE_APPROVAL_REQUESTED',
        'CREATE_AUTHORISATION_RULE_APPROVAL_REQUESTED',
        'BUSINESS_SERVICE_FEE',
        'BUSINESS_UNCOLLECTED_SERVICE_FEE',
      ])
      .exactOptional()
      .openapi({ description: 'Type of the activity' }),
    description: z
      .string()
      .exactOptional()
      .openapi({ description: 'String describing activity', example: 'You paid John Doe' }),
    relatedIp: z
      .string()
      .exactOptional()
      .openapi({ description: 'IP address related to acivity', example: '“89.101.154.45”' }),
    dateCreated: z
      .string()
      .exactOptional()
      .openapi({ description: 'Date activity was created', example: '“2024-09-10T09:40:54.190Z”' }),
  })
  .openapi({ title: 'activity', required: [] })
  .openapi('Activity')

const AddressSchema = z
  .object({
    type: z
      .enum(['HOME', 'BUSINESS'])
      .exactOptional()
      .openapi({ description: 'The type of address this is for the user' }),
    address1: z
      .string()
      .exactOptional()
      .openapi({ description: 'This is the 1st line of the address', example: '1, Road 1' }),
    city: z
      .string()
      .exactOptional()
      .openapi({ description: 'This is the city listed for the address', example: 'Dublin' }),
    country: CountrySchema.exactOptional(),
    postcode: z
      .string()
      .exactOptional()
      .openapi({ description: 'This is the postcode listed for the address', example: 'D01 E100' }),
  })
  .openapi({ title: 'userAddress', required: [] })
  .openapi('Address')

const BusinessAddressSchema = z
  .object({
    type: z
      .string()
      .exactOptional()
      .openapi({
        description: 'This is the type of account the sender holds',
        example: 'BUSINESS',
      }),
    address1: z
      .string()
      .exactOptional()
      .openapi({
        description: 'This is the address of the sender',
        example: '1, 1 street, Dublin',
      }),
    city: z
      .string()
      .exactOptional()
      .openapi({ description: 'This is the city the sender lives in', example: 'Dublin 1' }),
    country: CountrySchema.exactOptional(),
  })
  .openapi({ title: 'businessAddress', required: [] })
  .openapi('BusinessAddress')

const FeeRuleFixedAmountSchema = z
  .object({
    feeRuleId: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'The ID of the rule',
        example: 25816,
      }),
    fixedAmount: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'This is the fixed amount for the fee for each event',
        example: 29,
      }),
  })
  .openapi({ title: 'feeRuleFixedAmount', required: [] })
  .openapi('FeeRuleFixedAmount')

const FeeRuleMaxMinSchema = z
  .object({
    feeRuleId: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'The ID of the rule',
        example: 25816,
      }),
    minimumAmount: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'This is the minimum fee amount that can be charged for an event',
        example: 10,
      }),
    maximumAmount: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'This is the maximum fee amount that can be charged for an event',
        example: 29,
      }),
    fixedPercentage4d: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'This is the fixed % amount of a transaction the fee can be',
        example: 1000,
      }),
  })
  .openapi({ title: 'feeRuleMaxMin', required: [] })
  .openapi('FeeRuleMaxMin')

const FeeRuleSchema = z
  .xor([FeeRuleFixedAmountSchema, FeeRuleMaxMinSchema])
  .openapi({ title: 'feeRule', description: 'The rules around the fee being applied' })
  .openapi('FeeRule')

const BusinessServiceSchema = z
  .object({
    service: z
      .enum([
        'PAYMENT',
        'WITHDRAWAL',
        'LODGEMENT',
        'ADD_ACCOUNT',
        'INTERNAL_TRANSFER',
        'PAYMENT_REQUEST',
        'FX_INT_TRANS_FROM',
        'FX_INT_TRANS_TO',
        'CARD_TOP_UP',
        'CREATE_CARD',
        'NB2P_TO',
        'NP2B_FROM',
        'NP2P_TO',
        'NP2P_FROM',
        'CARAPAY_TRANSFER_FROM',
        'CARAPAY_TRANSFER_TO',
        'CARD_POS_CONTACT_DEBIT',
        'CARD_POS_CONTACT_CREDIT',
        'CARD_POS_CONTACTLESS_DEBIT',
        'CARD_POS_CONTACTLESS_CREDIT',
        'CARD_ECOMMERCE_DEBIT',
        'CARD_ECOMMERCE_CREDIT',
        'CARD_ATM_DEBIT',
        'CARD_ATM_CREDIT',
        'CARD_INTERNATIONAL_POS_CONTACT_DEBIT',
        'CARD_INTERNATIONAL_POS_CONTACT_CREDIT',
        'CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT',
        'CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT',
        'CARD_INTERNATIONAL_ECOMMERCE_DEBIT',
        'CARD_INTERNATIONAL_ECOMMERCE_CREDIT',
        'CARD_INTERNATIONAL_ATM_DEBIT',
        'CARD_INTERNATIONAL_ATM_CREDIT',
        'CARD_POS_CONTACT_DEBIT_REVERSAL',
        'CARD_POS_CONTACT_CREDIT_REVERSAL',
        'CARD_POS_CONTACTLESS_DEBIT_REVERSAL',
        'CARD_POS_CONTACTLESS_CREDIT_REVERSAL',
        'CARD_ECOMMERCE_DEBIT_REVERSAL',
        'CARD_ECOMMERCE_CREDIT_REVERSAL',
        'CARD_ATM_DEBIT_REVERSAL',
        'CARD_ATM_CREDIT_REVERSAL',
        'CARD_INTERNATIONAL_POS_CONTACT_DEBIT_REVERSAL',
        'CARD_INTERNATIONAL_POS_CONTACT_CREDIT_REVERSAL',
        'CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT_REVERSAL',
        'CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT_REVERSAL',
        'CARD_INTERNATIONAL_ECOMMERCE_DEBIT_REVERSAL',
        'CARD_INTERNATIONAL_ECOMMERCE_CREDIT_REVERSAL',
        'CARD_INTERNATIONAL_ATM_DEBIT_REVERSAL',
        'CARD_INTERNATIONAL_ATM_CREDIT_REVERSAL',
        'INSTANT_LODGEMENT',
        'INSTANT_WITHDRAWAL',
        'INSTANT_WITHDRAWAL_REVERSAL',
        'INSTANT_WITHDRAWAL_RETURNED',
        'INSTANT_LODGEMENT_REVERSAL',
        'INSTANT_LODGEMENT_RETURNED',
      ])
      .exactOptional()
      .openapi({ description: 'The service type of the action' }),
    currency: CurrencySchema.exactOptional(),
    feeRule: FeeRuleSchema.exactOptional(),
  })
  .openapi({ title: 'businessService', required: [] })
  .openapi('BusinessService')

const FxRateSchema = z
  .object({
    provider: z
      .string()
      .exactOptional()
      .openapi({ description: 'The FX transfer provider', example: 'TCC' }),
    buyCurrency: z
      .string()
      .exactOptional()
      .openapi({ description: 'The currency the funds will be exchanged to', example: 'GBP' }),
    sellCurrency: z
      .string()
      .exactOptional()
      .openapi({ description: 'The currency the funds are currently in', example: 'EUR' }),
    fixedSide: z
      .string()
      .exactOptional()
      .openapi({ description: 'The fixed side of the FX transfer', example: 'SELL' }),
    buyAmount: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'Amount to buy (in buy currency)',
      }),
    sellAmount: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'Amount to sell (in sell currency)',
      }),
    rate4d: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({ type: 'integer', format: 'int64', example: 8381 }),
  })
  .openapi({ title: 'getFXRates', required: [] })
  .openapi('FxRate')

const ItemSchema = z
  .object({
    batchItemUuid: z
      .string()
      .exactOptional()
      .openapi({
        description: 'A UUID for this item',
        example: 'F2AF3F2B-4406-4199-B249-B354F2CC6019',
      }),
    status: z
      .enum(['SUBMITTED', 'REMOVED', 'SUCCEEDED', 'FAILED'])
      .exactOptional()
      .openapi({ example: 'SUCCEEDED', description: 'status of the batch' }),
    result: z
      .object({
        code: z
          .preprocess(
            (val) =>
              typeof val === 'number' && Number.isSafeInteger(val)
                ? BigInt(val)
                : typeof val === 'string' && /^-?\d+$/.test(val)
                  ? BigInt(val)
                  : val,
            z.int64(),
          )
          .exactOptional()
          .openapi({
            type: 'integer',
            format: 'int64',
            description: 'This is the code returned indicating response type',
            example: 510001,
          }),
        message: z
          .string()
          .exactOptional()
          .openapi({
            description: 'This is the message indicating whether the call was a success',
            example: 'SUCCESS',
          }),
      })
      .exactOptional()
      .openapi({ title: 'result', required: [] }),
    dateCreated: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        example: '2021-04-04T10:48:53.540Z',
        description:
          'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
      }),
    lastUpdated: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        example: '2021-04-04T10:48:53.540Z',
        description:
          'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
      }),
    iban: z
      .string()
      .exactOptional()
      .openapi({
        description: 'International Banking Account number belonging to the new Payees',
        example: 'IE81AIBK96735642764123',
      }),
    accountName: z
      .string()
      .exactOptional()
      .openapi({ description: 'The name on the account of the new payee', example: 'John Doe' }),
    accountHolderName: z
      .string()
      .exactOptional()
      .openapi({ description: 'The name of the new payee', example: 'John Doe' }),
  })
  .openapi({ title: 'item', required: [] })
  .openapi('Item')

const ServiceSchema = z
  .object({
    type: z
      .string()
      .exactOptional()
      .openapi({ description: 'Level Type (always "SERVICE")', example: 'SERVICE' }),
    service: z
      .string()
      .exactOptional()
      .openapi({ description: 'The service type for the limit', example: 'CREATE_CARD' }),
  })
  .openapi({ title: 'service', description: 'Utilisation Level Type', required: [] })
  .openapi('Service')

const ServiceGroupSchema = z
  .object({
    type: z
      .string()
      .exactOptional()
      .openapi({
        description: 'This is the service group type',
        example: 'BUSINESS_WITHDRAWAL_FULL_DAILY_MONETARY_IE',
      }),
    description: z
      .string()
      .exactOptional()
      .openapi({
        description: 'This is a description of the service group type',
        example: 'BUSINESS_WITHDRAWAL',
      }),
  })
  .openapi({ title: 'serviceGroup', required: [] })
  .openapi('ServiceGroup')

const LevelSchema = z
  .xor([ServiceSchema, ServiceGroupSchema])
  .openapi({ title: 'level', description: 'Details of the level used for the limit' })
  .openapi('Level')

const LimitSchema = z
  .object({
    limitType: z
      .enum([
        'STATIC_MONETARY',
        'STATIC_COUNT',
        'DAILY_MONETARY',
        'DAILY_COUNT',
        'TOTAL_MONETARY',
        'TOTAL_COUNT',
      ])
      .exactOptional()
      .openapi({ description: 'This is type of the limit itself' }),
    level: LevelSchema.exactOptional(),
    country: CountrySchema.exactOptional(),
    currency: CurrencySchema.exactOptional(),
    value: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'This the total availability based on the limit type defined',
      }),
    remainingValue: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'This is the remaining availability based on the limit type defined',
      }),
  })
  .openapi({ title: 'limit', required: [] })
  .openapi('Limit')

const NewPayeesBatchSchema = z
  .object({
    total: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'The total number of new Payees',
        example: 1,
      }),
    items: z.array(ItemSchema).exactOptional().openapi({ title: 'items' }),
  })
  .openapi({ title: 'newPayeeBatch', required: [] })
  .openapi('NewPayeesBatch')

const PaymentRequestReportSchema = z
  .object({
    currency: z
      .string()
      .exactOptional()
      .openapi({ description: 'Currency payment request was sent in', example: 'EUR' }),
    amount: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({ type: 'integer', format: 'int64', description: 'Amount in payment request' }),
    numberOfTimes: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'Payments made for this amount and currency',
      }),
  })
  .openapi({ title: 'paymentRequestReport', required: [] })
  .openapi('PaymentRequestReport')

const PaymentRequestSummarySchema = z
  .object({
    accountName: z
      .string()
      .exactOptional()
      .openapi({ description: 'Name on the Account', example: 'Euro Account' }),
    amount: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({ type: 'integer', format: 'int64', description: 'Amount of the transaction' }),
    code: z
      .string()
      .length(8)
      .exactOptional()
      .openapi({
        description: 'The code that was returned when you created the payment request',
        example: '1234abcd',
      }),
    currency: z
      .string()
      .exactOptional()
      .openapi({ description: 'Currency transaction was completed in', example: 'EUR' }),
    dateCreated: z
      .string()
      .exactOptional()
      .openapi({
        description: 'This is the date the payment was initiated.',
        example: '2024-09-12T14:55:03.857Z',
      }),
    description: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'A public facing description of the request. This will be shown to the user when they tap or scan the request. Fire will truncate to 18 characters to ensure it is accepted by all banks. It is safest to use only numbers, letters, spaces and a fullstop (.) Special characters are not accepted by most banks and errors will only occur after the customer has approved the payment.',
        example: 'FIRE/John Doe',
      }),
    direction: z
      .string()
      .exactOptional()
      .openapi({ description: 'Payment direction', example: 'SENT' }),
    icanTo: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description:
          'The ican of the account to collect the funds into. Must be one of your fire.com Accounts.',
        example: 66204,
      }),
    maxNumberPayments: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description:
          'The max number of people who can pay this request. Must be set to 1 for the ECOMMERCE_GOODS and ECOMMERCE_SERVICES types.',
        example: 1,
      }),
    myRef: z
      .string()
      .exactOptional()
      .openapi({ description: 'An internal description of the request.', example: 'Terminal' }),
    orderDetails: OrderDetailsSchema.exactOptional(),
    status: z
      .enum([
        'AWAITING_AUTHORISATION',
        'AUTHORISED',
        'AWAITING_MULTI_AUTHORISATION',
        'NOT_AUTHORISED',
        'SETTLED',
        'REJECTED',
        'ACCEPTED',
        'RECEIVED',
        'FUNDS_CONFIRMED',
      ])
      .exactOptional()
      .openapi({ description: 'The status of the transaction' }),
    type: z
      .enum([
        'OTHER',
        'DIRECT',
        'SHAREABLE',
        'PARTY_TO_PARTY',
        'BILL_PAYMENT',
        'ECOMMERCE_GOODS',
        'ECOMMERCE_SERVICES',
      ])
      .exactOptional()
      .openapi({ description: 'The type of Fire Open Payment that was created' }),
  })
  .openapi({ title: 'paymentRequestSummary', required: [] })
  .openapi('PaymentRequestSummary')

const PaymentRequestsSentSchema = z
  .object({
    total: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'The total number of payment request payments in the list.',
        example: 3,
      }),
    dateRangeTo: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'Date Range',
        example: 1726571260003,
      }),
    paymentRequests: z.array(PaymentRequestSummarySchema).exactOptional(),
  })
  .openapi({ title: 'paymentRequestsSent', required: [] })
  .openapi('PaymentRequestsSent')

const SenderSchema = z
  .object({
    type: z
      .string()
      .exactOptional()
      .openapi({
        description: 'This is the type of account the sender holds',
        example: 'BUSINESS',
      }),
    name: z
      .string()
      .exactOptional()
      .openapi({ description: 'This is the name of the sender', example: 'johndoe' }),
    businessAddress: BusinessAddressSchema.exactOptional(),
  })
  .openapi({ title: 'sender', required: [] })
  .openapi('Sender')

const PublicPaymentRequestSchema = z
  .object({
    code: z
      .string()
      .exactOptional()
      .openapi({ description: 'This is the payment request code', example: 'abcdefgh' }),
    pisp: z
      .string()
      .exactOptional()
      .openapi({ description: 'Payment Initiation Service Provider', example: 'FIRE' }),
    status: z
      .string()
      .exactOptional()
      .openapi({ description: 'This is the status of the payment request', example: 'ACTIVE' }),
    currency: CurrencySchema.exactOptional(),
    amount: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'The amount sent in the payment request',
      }),
    description: z
      .string()
      .exactOptional()
      .openapi({
        description: 'This is the reference description that was added to the payment request',
        example: 'test',
      }),
    dateCreated: z
      .string()
      .exactOptional()
      .openapi({
        description: 'This is the date the payment was initiated.',
        example: '2024-09-12T14:55:03.857Z',
      }),
    mandatoryFields: z
      .string()
      .exactOptional()
      .openapi({
        description:
          "For the hosted option, these fields will be mandatory for the payer to fill in on the hosted payment page. You can choose to collect any the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or  'comment1’ fields respectively.",
        example: 'REFERNCE',
      }),
    sender: SenderSchema.exactOptional(),
  })
  .openapi({ title: 'publicPaymentRequest', required: [] })
  .openapi('PublicPaymentRequest')

const ResultSchema = z
  .object({
    code: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'This is the code returned indicating response type',
        example: 510001,
      }),
    message: z
      .string()
      .exactOptional()
      .openapi({
        description: 'This is the message indicating whether the call was a success',
        example: 'SUCCESS',
      }),
  })
  .openapi({ title: 'result', required: [] })
  .openapi('Result')

const WebhookTokenSchema = z
  .object({
    tokenId: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'This is the token ID',
        example: 271,
      }),
    publicToken: z
      .string()
      .exactOptional()
      .openapi({
        description: 'This is the public token (key) shared with the client',
        example: '1287bbbd-e8a8-4ffe-94e3-911896cafd61',
      }),
    privateToken: z
      .string()
      .exactOptional()
      .openapi({
        description: 'This is the private token that Fire keeps',
        example: 'd48c6590-dea2-46bf-b8e1-f715de144aca',
      }),
    active: z
      .boolean()
      .exactOptional()
      .openapi({ description: 'This is whether or not the webhook token is active' }),
    dateCreated: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({ example: '2017-11-09T15:57:15.710Z' }),
  })
  .openapi({ title: 'webhookToken', required: [] })
  .openapi('WebhookToken')

const WebhookSchema = z
  .object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'This is the ID for the webhook created',
        example: 411,
      }),
    businessId: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'This is the associated ID for the business using the webhook',
        example: 543,
      }),
    webhookUrl: z
      .string()
      .exactOptional()
      .openapi({
        description: 'This is the URL where the webhook is embedded',
        example: 'https://webhook.site/756b7f6b-8c05-4067-93cd-d1cbca824e99',
      }),
    failedSendingCounter: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description:
          'This is the counter of the number of times the webhook has failed, for any reason',
        example: 24,
      }),
  })
  .openapi({ title: 'webhook', required: [] })
  .openapi('Webhook')

const EventsSchema = z
  .array(
    z
      .enum([
        'LODGEMENT_RECEIVED',
        'PAYMENT_RECEIVED',
        'PAYMENT_REQUEST_PAYMENT_RECEIVED',
        'ACCOUNT_CREATED',
        'CARD_CREATED',
        'CARD_AUTHORISATION',
        'CARD_SETTLEMENT',
        'PAYMENT_REQUEST_PAYMENT_AUTHORISED',
        'PIS_LODGEMENT_RECEIVE',
      ])
      .openapi({ example: 'CARD_AUTHORISATION' }),
  )
  .openapi({ title: 'events' })
  .openapi('Events')

const WebhookEventSchema = z
  .object({ webhook: WebhookSchema.exactOptional(), events: EventsSchema.exactOptional() })
  .openapi({ title: 'webhookEvent', required: [] })
  .openapi('WebhookEvent')

const BatchItemBankTransferMode1Schema = z
  .object({
    icanFrom: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 2001,
        description: 'The Fire account ID for the fire.com account the funds are taken from.',
      }),
    payeeId: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 15002,
        description: 'The ID of the existing or automatically created payee',
      }),
    payeeType: z
      .literal('PAYEE_ID')
      .exactOptional()
      .openapi({
        example: 'PAYEE_ID',
        description: 'Use PAYEE_ID if you are paying existing approved payees (Mode 1).',
      }),
    amount: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 500,
        description:
          'The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
      }),
    myRef: z
      .string()
      .max(50)
      .exactOptional()
      .openapi({
        example: 'Payment to John Smith for Consultancy in device.',
        description:
          'The reference on the transaction for your records - not shown to the beneficiary.',
      }),
    yourRef: z
      .string()
      .max(50)
      .exactOptional()
      .openapi({
        example: 'ACME LTD - INV 23434',
        description:
          'The reference on the transaction - displayed on the beneficiary bank statement.',
      }),
  })
  .openapi({ title: 'batchItemBankTransferMode1', required: [] })
  .openapi('BatchItemBankTransferMode1')

const BatchItemBankTransferMode2Schema = z
  .object({
    icanFrom: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 2001,
        description: 'The Fire account ID for the fire.com account the funds are taken from.',
      }),
    payeeType: z
      .literal('ACCOUNT_DETAILS')
      .exactOptional()
      .openapi({
        example: 'ACCOUNT_DETAILS',
        description:
          'Use ACCOUNT_DETAILS if you are providing account numbers/sort codes/IBANs (Mode 2). Specify the account details in the destIban, destAccountHolderName, destNsc or destAccountNumber fields as appropriate.',
      }),
    destIban: z
      .string()
      .max(34)
      .exactOptional()
      .openapi({
        example: 'IE00AIBK93123412341234',
        description: 'The destination IBAN if a Euro Bank transfer',
      }),
    destNsc: z
      .string()
      .max(6)
      .exactOptional()
      .openapi({ example: '123456', description: 'The destination Nsc if a GBP bank transfer' }),
    destAccountNumber: z
      .string()
      .max(8)
      .exactOptional()
      .openapi({
        example: '12345678',
        description: 'The destination Account Number if a GBP bank transfer',
      }),
    destAccountHolderName: z
      .string()
      .max(70)
      .exactOptional()
      .openapi({ example: 'John Smith', description: 'The destination account holder name' }),
    amount: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 500,
        description:
          'The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
      }),
    myRef: z
      .string()
      .max(50)
      .exactOptional()
      .openapi({
        example: 'Payment to John Smith for Consultancy in device.',
        description:
          'The reference on the transaction for your records - not shown to the beneficiary.',
      }),
    yourRef: z
      .string()
      .max(50)
      .exactOptional()
      .openapi({
        example: 'ACME LTD - INV 23434',
        description:
          'The reference on the transaction - displayed on the beneficiary bank statement.',
      }),
  })
  .openapi({ title: 'batchItemBankTransferMode2', required: [] })
  .openapi('BatchItemBankTransferMode2')

const BankPayRefundRequestSchema = z
  .object({
    currency: z
      .enum(['EUR', 'GBP'])
      .exactOptional()
      .openapi({ description: 'Must correspond to the currency of the original payment' }),
    amount: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 1000,
        description:
          'The amount to refund. Must be within a certain percentage of the original payment.',
      }),
    myRef: z
      .string()
      .exactOptional()
      .openapi({
        example: 'Fees Refunded',
        description: 'An internal description of the refund request.',
      }),
    description: z
      .string()
      .exactOptional()
      .openapi({
        example: 'Gym Fees Refunded Oct 2020',
        description: 'A public facing description of the refund request.',
      }),
    orderDetails: z
      .object({
        merchantNumber: z
          .string()
          .exactOptional()
          .openapi({ example: '1234567', description: 'Your Merchant Number (if applicable).' }),
      })
      .exactOptional()
      .openapi({ title: 'BankPayMerchantNumber', required: [] }),
    reason: z
      .string()
      .exactOptional()
      .openapi({ example: 'Gym Closed for repairs.', description: 'A reason for the refund.' }),
  })
  .openapi({ title: 'bankPayRefund', required: [] })
  .openapi('BankPayRefundRequest')

const BankPayRefundResponseSchema = z
  .object({
    status: z
      .enum(['REQUEST_ACCEPTED', 'REQUEST_REJECTED', 'REJECTED', 'RECEIVED'])
      .exactOptional()
      .openapi({ description: 'Status of the refund request.' }),
    refundRequestUuid: z
      .string()
      .exactOptional()
      .openapi({
        example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
        description: 'The unique id for the refund request',
      }),
    paymentUuid: z
      .string()
      .exactOptional()
      .openapi({
        example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
        description: 'The unique id for the original payment.',
      }),
  })
  .openapi({ title: 'bankPayRefundResponse', required: [] })
  .openapi('BankPayRefundResponse')

const AppCreatedSchema = z
  .object({
    clientId: z
      .string()
      .exactOptional()
      .openapi({
        description: 'This is the ID of client associated with the application',
        example: 'G0919C06D23D-362A-H5D3-E76D8687D6AE',
      }),
    refreshToken: z
      .string()
      .exactOptional()
      .openapi({
        description: 'This is the refresh token associated with the application',
        example: '9C332CF3-1687-4548-8E0E-55E4F0599800',
      }),
    clientKey: z
      .string()
      .exactOptional()
      .openapi({
        description: 'The Client Key of the new API Application',
        example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      }),
  })
  .openapi({ title: 'apiApplicationCreated', required: [] })
  .openapi('AppCreated')

const ApiErrorV2Schema = z
  .object({
    code: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({ type: 'integer', format: 'int64', description: 'Error Code', example: 50051 }),
    message: z
      .string()
      .exactOptional()
      .openapi({
        description: 'The error message',
        example: 'Sorry, we are unable to proceed with your request.',
      }),
  })
  .openapi({ title: 'apiError', required: [] })
  .openapi('ApiErrorV2')

const ApiErrorV3Schema = z
  .object({
    code: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({ type: 'integer', format: 'int64', description: 'Error Code', example: 50051 }),
    message: z
      .string()
      .exactOptional()
      .openapi({
        description: 'The error message',
        example: 'Sorry, we are unable to proceed with your request.',
      }),
  })
  .openapi({ title: 'apiError', required: [] })
  .openapi('ApiErrorV3')

const WebhookEventsSchema = z
  .unknown()
  .superRefine((val, ctx) => {
    if (Array.isArray(val)) {
      {
        const Schema = WebhookEventSchema
        for (let i = 0; i < val.length; i++) {
          if (!Schema.safeParse(val[i]).success) {
            ctx.addIssue({ code: 'custom' })
          }
        }
      }
    }
  })
  .openapi('WebhookEvents')

const BatchRequestSchema = z
  .object({
    batchItemUuid: z
      .string()
      .exactOptional()
      .openapi({
        example: 'F2AF3F2B-4406-4199-B249-B354F2CC6019',
        description: 'A UUID for this item.',
      }),
    type: z
      .enum([
        'INTERNAL_TRANSFER',
        'BANK_TRANSFER',
        'NEW_PAYEE',
        'DEPRECATED_LOGIN',
        'DEPRECATED_MANUALLY_ADDED_NEW_PAYEE',
        'DEPRECATED_NEW_USER',
        'INTERNATIONAL_TRANSFER',
      ])
      .exactOptional()
      .openapi({ description: 'The type of batch' }),
    status: z
      .enum([
        'PENDING_APPROVAL',
        'REJECTED',
        'COMPLETE',
        'OPEN',
        'CANCELLED',
        'PENDING_PARENT_BATCH_APPROVAL',
        'READY_FOR_PROCESSING',
      ])
      .exactOptional()
      .openapi({ description: 'Status of the batch' }),
    sourceName: z
      .string()
      .exactOptional()
      .openapi({ example: 'Account Information Test', description: 'Source name' }),
    batchName: z
      .string()
      .exactOptional()
      .openapi({ example: 'Test Batch', description: 'The name assigned to the batch' }),
    jobNumber: z
      .string()
      .exactOptional()
      .openapi({
        example: '1234optional',
        description: 'A name assigned to identiy the batch job executed',
      }),
    currency: z
      .string()
      .exactOptional()
      .openapi({ example: 'EUR', description: 'The currency the batch job is executed in' }),
    numberOfItemsSubmitted: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 1,
        description: 'Number of payments in the batch',
      }),
    valueOfItemsSubmitted: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 100,
        description: 'Total value of the payments in the batch',
      }),
    numberOfItemsFailed: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 1,
        description: 'Number of payments in the batch that failed',
      }),
    valueOfItemsFailed: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 100,
        description: 'Total value of failed payments in the batch',
      }),
    numberOfItemsSucceeded: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 0,
        description: 'Number of payments in the batch that succeeded',
      }),
    valueOfItemsSucceeded: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 0,
        description: 'Total value of successful payments in the batch',
      }),
    lastUpdated: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        example: '2021-04-04T10:48:53.540Z',
        description:
          'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
      }),
    dateCreated: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        example: '2021-04-04T10:48:53.540Z',
        description:
          'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
      }),
  })
  .openapi({ title: 'batchItem', required: [] })
  .openapi('BatchRequest')

const BatchItemInternalTransferSchema = z
  .object({
    batchItemUuid: z
      .string()
      .exactOptional()
      .openapi({
        example: 'F2AF3F2B-4406-4199-B249-B354F2CC6019',
        description: 'A UUID for this item.',
      }),
    status: z
      .enum(['SUBMITTED', 'REMOVED', 'SUCCEEDED', 'FAILED'])
      .exactOptional()
      .openapi({ example: 'SUCCEEDED', description: 'status of the batch if internal trasnfer' }),
    result: z
      .object({
        code: z
          .preprocess(
            (val) =>
              typeof val === 'number' && Number.isSafeInteger(val)
                ? BigInt(val)
                : typeof val === 'string' && /^-?\d+$/.test(val)
                  ? BigInt(val)
                  : val,
            z.int64(),
          )
          .exactOptional()
          .openapi({ type: 'integer', format: 'int64', example: 500001 }),
        message: z.string().exactOptional().openapi({ example: 'SUCCESS' }),
      })
      .exactOptional()
      .openapi({ description: 'The outcome of the attempted transaction.', required: [] }),
    dateCreated: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        example: '2021-04-04T10:48:53.540Z',
        description:
          'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
      }),
    lastUpdated: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        example: '2021-04-04T10:48:53.540Z',
        description:
          'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
      }),
    feeAmount: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 0,
        description: 'The fee charged by fire.com for the payment. In pence or cent.',
      }),
    taxAmount: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 0,
        description:
          'Any taxes/duty collected by fire.com for this payments (e.g. stamp duty etc). In pence or cent.',
      }),
    amountAfterCharges: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 10000,
        description: 'The amount of the transfer after fees and taxes. in pence or cent.',
      }),
    icanFrom: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 2150,
        description: 'The Fire account ID of the source account.',
      }),
    icanTo: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 1002,
        description: 'The Fire account ID for the fire.com account the funds are sent to.',
      }),
    amount: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 10000,
        description: 'The amount of funds to send. In cent or pence',
      }),
    ref: z
      .string()
      .exactOptional()
      .openapi({
        example: 'Testing a transfer via batch',
        description: 'The reference on the transaction.',
      }),
    refId: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 123782,
        description:
          'The ID of the resulting payment in your account. Can be used to retrieve the transaction using the https://api.fire.com/business/v1/accounts/{accountId}/transactions/{refId} endpoint.',
      }),
  })
  .openapi({
    title: 'batchItem-internaltransfer',
    description: 'The items contained in an internal transfer batch',
    required: [],
  })
  .openapi('BatchItemInternalTransfer')

const BatchItemInternationalTransferSchema = z
  .object({
    batchItemUuid: z
      .string()
      .exactOptional()
      .openapi({
        example: 'F2AF3F2B-4406-4199-B249-B354F2CC6019',
        description: 'A UUID for this item.',
      }),
    status: z
      .enum(['SUBMITTED', 'REMOVED', 'SUCCEEDED', 'FAILED'])
      .exactOptional()
      .openapi({ example: 'SUCCEEDED', description: 'status of the batch if internal trasnfer' }),
    result: z
      .object({
        code: z
          .preprocess(
            (val) =>
              typeof val === 'number' && Number.isSafeInteger(val)
                ? BigInt(val)
                : typeof val === 'string' && /^-?\d+$/.test(val)
                  ? BigInt(val)
                  : val,
            z.int64(),
          )
          .exactOptional()
          .openapi({ type: 'integer', format: 'int64', example: 500001 }),
        message: z.string().exactOptional().openapi({ example: 'SUCCESS' }),
      })
      .exactOptional()
      .openapi({ description: 'The outcome of the attempted transaction.', required: [] }),
    dateCreated: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        example: '2021-04-04T10:48:53.540Z',
        description:
          'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
      }),
    lastUpdated: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        example: '2021-04-04T10:48:53.540Z',
        description:
          'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
      }),
    feeAmount: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 0,
        description: 'The fee charged by fire.com for the payment. In pence or cent.',
      }),
    taxAmount: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 0,
        description:
          'Any taxes/duty collected by fire.com for this payments (e.g. stamp duty etc). In pence or cent.',
      }),
    amountAfterCharges: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 10000,
        description: 'The amount of the transfer after fees and taxes. in pence or cent.',
      }),
    icanFrom: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 2150,
        description: 'The Fire account ID of the source account.',
      }),
    payeeId: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 1234,
        description: 'The ID of the payee',
      }),
    amount: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        example: 10000,
        description: 'The amount of funds to send. In cent or pence',
      }),
    paymentReason: z
      .string()
      .exactOptional()
      .openapi({ example: 'Other', description: 'Reason for sending' }),
    myRef: z
      .string()
      .exactOptional()
      .openapi({
        example: 'Testing a transfer via batch',
        description: 'The reference on the transaction.',
      }),
    yourRef: z
      .string()
      .exactOptional()
      .openapi({ example: 'Testing payee ref', description: 'Reference on payee account' }),
  })
  .openapi({
    title: 'batchItem-internaltransfer',
    description: 'The items contained in an internal transfer batch',
    required: [],
  })
  .openapi('BatchItemInternationalTransfer')

const AliasSchema = z
  .object({
    alias: z
      .string()
      .exactOptional()
      .openapi({ description: 'The alias of the mandate', example: 'Mandate1' }),
  })
  .openapi({ title: 'Alias', required: [] })
  .openapi('Alias')

const LocalDetailsSchema = z
  .object({
    nsc: z
      .string()
      .exactOptional()
      .openapi({ description: 'the Sort Code of the account', example: '232221' }),
    accountNumber: z
      .string()
      .exactOptional()
      .openapi({ description: 'the account number of the account', example: '86449007' }),
    bic: z
      .string()
      .exactOptional()
      .openapi({ description: 'the BIC of the account', example: 'CPAYIE2D' }),
    iban: z
      .string()
      .exactOptional()
      .openapi({ description: 'the IBAN of the account', example: 'IE93CPAY99119986449007' }),
  })
  .openapi({ title: 'localDetails', required: [] })
  .openapi('LocalDetails')

const InternationalDetailsSchema = z
  .object({
    status: z
      .enum(['NONE', 'REQUESTED', 'LIVE'])
      .exactOptional()
      .openapi({
        description: 'The status associated with the request for international account details.',
      }),
    swiftCode: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'The SWIFT reachable BIC on the account (if it has international account details)',
        example: 'TCCLGB2BXXX',
      }),
    iban: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'The SWIFT reachable IBAN on the account (if it has international account details)',
        example: 'GB12TCCL1234567887654321',
      }),
  })
  .openapi({ title: 'internationalDetails', required: [] })
  .openapi('InternationalDetails')

const AccountDetailsSchema = z
  .object({
    localDetails: LocalDetailsSchema.exactOptional(),
    internationalDetails: InternationalDetailsSchema.exactOptional(),
  })
  .openapi({ title: 'accountDetails', required: [] })
  .openapi('AccountDetails')

const AccountV2Schema = z
  .object({
    ican: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'identifier for the fire.com account (assigned by fire.com)',
        example: 42,
      }),
    name: z
      .string()
      .exactOptional()
      .openapi({
        description: 'the name the user gives to the account to help them identify it.',
        example: 'Main Account',
      }),
    currency: z
      .string()
      .exactOptional()
      .openapi({ description: 'The currency of the account', example: 'EUR' }),
    balance: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({
        type: 'integer',
        format: 'int64',
        description:
          'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
        example: 23950,
      }),
    status: z
      .enum(['LIVE', 'BREXIT_MIGRATED'])
      .exactOptional()
      .openapi({
        description:
          'Live accounts can be used as normal. Migrated accounts were used before Brexit and are read-only.',
      }),
    accountDetails: AccountDetailsSchema.exactOptional(),
    defaultAccount: z
      .boolean()
      .exactOptional()
      .openapi({
        example: true,
        description:
          'true if this is the default account for this currency. This will be the account that general fees are taken from (as opposed to per-transaction fees).',
      }),
    directDebitsAllowed: z
      .boolean()
      .exactOptional()
      .openapi({
        example: false,
        description: 'Whether or not direct debits can be set up on this account.',
      }),
    fopOnly: z
      .boolean()
      .exactOptional()
      .openapi({
        example: false,
        description:
          'Indicates that this account is for collecting Fire Open Payments only. All other payments to this account will be returned.',
      }),
  })
  .openapi({ title: 'accountV2', required: [] })
  .openapi('AccountV2')

const StatusSchema = z
  .object({
    status: z
      .string()
      .exactOptional()
      .openapi({ description: 'The status to update the payment request to', example: 'ACTIVE' }),
  })
  .openapi({ title: 'paymentRequestReport', required: [] })
  .openapi('Status')

const UnauthorisedErrorResponse = { description: 'An error has occurred' }

const OrderParamParamsSchema = z
  .enum(['ASC', 'DESC'])
  .exactOptional()
  .openapi({
    param: {
      name: 'order',
      in: 'query',
      required: false,
      description: 'Either `ASC` or `DESC`',
      schema: { enum: ['ASC', 'DESC'] },
    },
  })

const OrderByParamParamsSchema = z
  .literal('DATE')
  .exactOptional()
  .openapi({
    param: {
      name: 'orderBy',
      in: 'query',
      required: false,
      description: 'Currently defaults to `DATE` No other options at this time.',
      schema: { enum: ['DATE'] },
    },
  })

const LimitParamParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' &&
      /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
      (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
        ? Number(val)
        : val,
    z.int().max(200),
  )
  .default(10)
  .exactOptional()
  .openapi({
    param: {
      name: 'limit',
      in: 'query',
      required: false,
      description: 'The number of records to return. Defaults to 10 - max is 200.',
      schema: { type: 'integer', default: 10, maximum: 200 },
    },
  })

const OffsetParamParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' &&
      /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
      (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
        ? Number(val)
        : val,
    z.int(),
  )
  .default(0)
  .exactOptional()
  .openapi({
    param: {
      name: 'offset',
      in: 'query',
      required: false,
      description:
        'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. `offset = 40` and `limit = 20` will return records 40 to 59.',
      schema: { type: 'integer', default: 0 },
    },
  })

const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'API Access Token',
}

export const postV1AppsAccesstokensRoute = createRoute({
  method: 'post',
  path: '/v1/apps/accesstokens',
  tags: ['Authentication'],
  summary: 'Authenticate with the API',
  description:
    'This endpoint is needed to generate your access token. Access to the API is by Bearer Access Tokens. These are valid for 15 minutes. You can have multiple Access Tokens active at the same time if needed. See the [Guide to Authentication](/docs/authentication) for full details.',
  operationId: 'authenticate',
  request: {
    body: {
      description: 'Authentication data',
      content: { 'application/json': { schema: AuthenticationDataSchema } },
      required: true,
    },
  },
  responses: {
    201: {
      description: 'Access token created',
      content: { 'application/json': { schema: AccessTokenSchema } },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
  security: [],
})

export const getV1AccountsRoute = createRoute({
  method: 'get',
  path: '/v1/accounts',
  tags: ['Accounts'],
  summary: 'List accounts',
  description:
    'This endpoint returns all the accounts on your Fire profile. Ordered by Alias ascending. Can be paginated. You will need to enable PERM_BUSINESS_GET_ACCOUNTS to use this endpoint.',
  operationId: 'getAccounts',
  responses: {
    200: {
      description: 'An array of account objects.',
      content: {
        'application/json': {
          schema: z
            .object({ accounts: z.array(AccountSchema).exactOptional() })
            .openapi({ title: 'accounts', required: [] }),
        },
      },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const postV1AccountsRoute = createRoute({
  method: 'post',
  path: '/v1/accounts',
  tags: ['Accounts'],
  summary: 'Create a new Fire Account.',
  description:
    'This endpoint will create a new Fire account on your profile. You will need to enable PERM_BUSINESS_POST_ACCOUNTS to use this endpoint.\n\n**Please note there is a charge associated with creating a new account.**\n',
  operationId: 'addAccount',
  request: {
    body: {
      description: 'Details of the new account',
      content: { 'application/json': { schema: NewAccountSchema } },
      required: true,
    },
  },
  responses: {
    201: {
      description: 'The details of the new account',
      content: { 'application/json': { schema: AccountSchema } },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV2AccountsRoute = createRoute({
  method: 'get',
  path: '/v2/accounts',
  tags: ['Accounts'],
  summary: 'List accounts (V2)',
  description:
    'This endpoint returns all the accounts on your Fire profile. Ordered by Alias ascending. Can be paginated. You will need to enable PERM_BUSINESS_GET_ACCOUNTS to use this endpoint.',
  operationId: 'getAccountsV2',
  responses: {
    200: {
      description: 'An array of account objects.',
      content: {
        'application/json': {
          schema: z
            .object({ activities: z.array(AccountV2Schema).exactOptional() })
            .openapi({ title: 'accountsV2', required: [] }),
        },
      },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV2AccountsIcanRoute = createRoute({
  method: 'get',
  path: '/v2/accounts/{ican}',
  tags: ['Accounts'],
  summary: 'Get details of an account (V2)',
  description:
    'This endpoint will return an array of information about the account. You can retrieve the details of a Fire Account by its `ican`. You will need to enable PERM_BUSINESS_GET_ACCOUNT to use this endpoint.',
  operationId: 'getAccountByIdV2',
  request: {
    params: z.object({
      ican: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .openapi({
          param: {
            in: 'path',
            name: 'ican',
            schema: {
              type: 'integer',
              format: 'int64',
              description: 'The ican of the account to retrieve',
            },
            required: true,
          },
          description: 'The ican of the account to retrieve',
        }),
    }),
  },
  responses: {
    200: {
      description: 'An account information object.',
      content: { 'application/json': { schema: AccountV2Schema } },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const putV2AccountsIcanRoute = createRoute({
  method: 'put',
  path: '/v2/accounts/{ican}',
  tags: ['Accounts'],
  summary: 'Update account configuration',
  description:
    'This endpoint changes the name associated with an account. You will need to enable PERM_BUSINESS_PUT_ACCOUNT to use this endpoint.',
  operationId: 'updateAccountConfig',
  request: {
    params: z.object({
      ican: z
        .string()
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'ican',
            schema: {
              type: 'string',
              description: 'The unique id for the account',
              example: '12345',
            },
          },
          description: 'The unique id for the account',
          example: '12345',
        }),
    }),
    body: {
      description: 'The name the account name should be changed to',
      content: { 'application/json': { schema: AccountConfigurationSchema } },
      required: true,
    },
  },
  responses: {
    204: { description: 'The account was updated.' },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const putV2AccountsIcanInternationaldetailsRoute = createRoute({
  method: 'put',
  path: '/v2/accounts/{ican}/internationaldetails',
  tags: ['Accounts'],
  summary: 'Request international account details',
  description:
    'This endpoint will request international account details to be added to your Fire account. You will need to enable PERM_BUSINESS_PUT_ACCOUNT_INTERNATIONALDETAILS to use this endpoint. Please note this feature is currently in pilot testing, and therefore only available to certain customers.',
  operationId: 'requestInternationalDetails',
  request: {
    params: z.object({
      ican: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .openapi({
          param: {
            in: 'path',
            name: 'ican',
            schema: {
              type: 'integer',
              format: 'int64',
              description: 'The ican of the account to retrieve',
            },
            required: true,
          },
          description: 'The ican of the account to retrieve',
        }),
    }),
  },
  responses: {
    204: {
      description:
        "No body is returned - “Status 204 No Content” signifies the call was successful. You will need to call 'Get details of an account' to view your international account details.",
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV2ActivitiesRoute = createRoute({
  method: 'get',
  path: '/v2/activities',
  tags: ['Accounts'],
  summary: 'Get activity',
  description:
    'This endpoint will retrieve the details of all activity on your Fire Accounts. You will need to enable PERM_BUSINESS_GET_ACTIVITIES to use this endpoint.',
  operationId: 'getActivities',
  responses: {
    200: {
      description: 'An array of activity objects.',
      content: {
        'application/json': {
          schema: z
            .object({ activities: z.array(ActivitySchema).exactOptional() })
            .openapi({ title: 'activities', required: [] }),
        },
      },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV1AccountsIcanRoute = createRoute({
  method: 'get',
  path: '/v1/accounts/{ican}',
  tags: ['Accounts'],
  summary: 'Get details of an account',
  description:
    'This endpoint will return an array of information about the account. You can retrieve the details of a Fire Account by its `ican`. You will need to enable PERM_BUSINESS_GET_ACCOUNT to use this endpoint.',
  operationId: 'getAccountById',
  request: {
    params: z.object({
      ican: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .openapi({
          param: {
            in: 'path',
            name: 'ican',
            schema: {
              type: 'integer',
              format: 'int64',
              description: 'The ican of the account to retrieve',
            },
            required: true,
          },
          description: 'The ican of the account to retrieve',
        }),
    }),
  },
  responses: {
    200: {
      description: 'An account object.',
      content: { 'application/json': { schema: AccountSchema } },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV3AccountsIcanTransactionsRoute = createRoute({
  method: 'get',
  path: '/v3/accounts/{ican}/transactions',
  tags: ['Transactions'],
  summary: 'List transactions for an account',
  description:
    'This endpoint will retrieve a list of transactions against an account. Initially, use the optional `limit`, `dateRangeFrom` and `dateRangeTo` query params to limit your query, then use the embedded `next` or `prev` links in the response to get newer or older pages. You will need to enable PERM_BUSINESS_GET_ACCOUNT_TRANSACTIONS to use this endpoint.\n',
  operationId: 'getTransactionsByAccountIdv3',
  request: {
    params: z.object({
      ican: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .openapi({
          param: {
            in: 'path',
            name: 'ican',
            schema: {
              type: 'integer',
              format: 'int64',
              description: 'The ican of the account to retrieve',
            },
            required: true,
          },
          description: 'The ican of the account to retrieve',
        }),
    }),
    query: z.object({
      limit: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'limit',
            schema: {
              type: 'integer',
              format: 'int64',
              description: 'The number of records to return. Defaults to 10 - max is 200.',
            },
            required: false,
          },
          description: 'The number of records to return. Defaults to 10 - max is 200.',
        }),
      dateRangeFrom: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'dateRangeFrom',
            schema: {
              type: 'integer',
              format: 'int64',
              description: 'A millisecond epoch time specifying the date range start date.',
            },
            required: false,
          },
          description: 'A millisecond epoch time specifying the date range start date.',
        }),
      dateRangeTo: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'dateRangeTo',
            schema: {
              type: 'integer',
              format: 'int64',
              description: 'A millisecond epoch time specifying the date range end date.',
            },
            required: false,
          },
          description: 'A millisecond epoch time specifying the date range end date.',
        }),
      startAfter: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'startAfter',
            schema: {
              type: 'string',
              description:
                'A pointer to the position in the resultset to start from. Used when paging through results using the linked pages.',
            },
            required: false,
          },
          description:
            'A pointer to the position in the resultset to start from. Used when paging through results using the linked pages.',
        }),
    }),
  },
  responses: {
    200: {
      description: 'An array of transaction objects for the account with a count (`total`).',
      content: {
        'application/json': {
          schema: z
            .object({
              links: z
                .array(
                  z
                    .object({
                      rel: z
                        .string()
                        .exactOptional()
                        .openapi({
                          example: 'self',
                          description:
                            'The relationship of this link to the current object - self, next, prev page.',
                        }),
                      href: z
                        .string()
                        .exactOptional()
                        .openapi({
                          example:
                            'https://api.fire.com/business/v3/accounts/1/transactions?startAfter=eyJpY2F',
                          description: 'The URL of the linked page',
                        }),
                    })
                    .openapi({ required: [] }),
                )
                .exactOptional(),
              content: z.array(TransactionSchema).exactOptional(),
            })
            .openapi({ title: 'transactions', required: [] }),
        },
      },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV3Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV3Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV3Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV1CardsRoute = createRoute({
  method: 'get',
  path: '/v1/cards',
  tags: ['Debit Cards'],
  summary: 'List debit cards',
  description:
    'This endpoint returns a list of cards related to your Fire account. You will need to enable PERM_BUSINESS_GET_CARDS to use this endpoint.',
  operationId: 'getListofCards',
  responses: {
    200: {
      description: 'Successful response',
      content: {
        'application/json': {
          schema: z
            .object({ cards: z.array(CardSchema).exactOptional() })
            .openapi({ title: 'cards', required: [] }),
        },
      },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const postV1CardsRoute = createRoute({
  method: 'post',
  path: '/v1/cards',
  tags: ['Debit Cards'],
  summary: 'Create a new Fire debit card',
  description:
    'This endpoint allows you to create a debit card to be linked to your Fire account. You can create multiple debit cards which can be linked to your Fire accounts. You will need to enable PERM_BUSINESS_POST_CARDS to use this endpoint.',
  operationId: 'createNewCard',
  request: {
    body: {
      description: 'Details of the new card',
      content: { 'application/json': { schema: NewCardSchema } },
      required: true,
    },
  },
  responses: {
    200: {
      description: 'Card created successfully',
      content: { 'application/json': { schema: NewCardResponseSchema } },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV1MeCardsCardIdTransactionsRoute = createRoute({
  method: 'get',
  path: '/v1/me/cards/{cardId}/transactions',
  tags: ['Debit Cards'],
  summary: 'Get a list of debit card transactions',
  description:
    'This endpoint returns a list of cards transactions related to your Fire card. You will need to enable PERM_BUSINESS_GET_MY_CARD_TRANSACTIONS to use this endpoint.',
  operationId: 'getListofCardTransactions',
  request: {
    params: z.object({
      cardId: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .openapi({
          param: {
            in: 'path',
            name: 'cardId',
            schema: {
              type: 'integer',
              format: 'int64',
              description: 'The cardid of the card to retrieve the associated transactions',
            },
            required: true,
          },
          description: 'The cardid of the card to retrieve the associated transactions',
        }),
    }),
    query: z.object({
      limit: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'limit',
            schema: {
              type: 'integer',
              format: 'int64',
              description: 'The number of records to return',
            },
            required: false,
          },
          description: 'The number of records to return',
        }),
      offset: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'offset',
            schema: {
              type: 'integer',
              format: 'int64',
              description: 'The page of records to return',
            },
            required: false,
          },
          description: 'The page of records to return',
        }),
    }),
  },
  responses: {
    200: {
      description: 'Successful response',
      content: {
        'application/json': {
          schema: z.array(
            z
              .object({
                total: z
                  .preprocess(
                    (val) =>
                      typeof val === 'number' && Number.isSafeInteger(val)
                        ? BigInt(val)
                        : typeof val === 'string' && /^-?\d+$/.test(val)
                          ? BigInt(val)
                          : val,
                    z.int64(),
                  )
                  .exactOptional()
                  .openapi({
                    type: 'integer',
                    format: 'int64',
                    example: 1,
                    description: 'The total number of card transactions in the list.',
                  }),
                dateRangeTo: z
                  .preprocess(
                    (val) =>
                      typeof val === 'number' && Number.isSafeInteger(val)
                        ? BigInt(val)
                        : typeof val === 'string' && /^-?\d+$/.test(val)
                          ? BigInt(val)
                          : val,
                    z.int64(),
                  )
                  .exactOptional()
                  .openapi({
                    type: 'integer',
                    format: 'int64',
                    example: 1547744156603,
                    description: 'milisecond timestamp of date range to value.',
                  }),
                transactions: z.array(TransactionSchema).exactOptional(),
              })
              .openapi({ title: 'transactionsv1', required: [] }),
          ),
        },
      },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const postV1MeCardsCardIdBlockRoute = createRoute({
  method: 'post',
  path: '/v1/me/cards/{cardId}/block',
  tags: ['Debit Cards'],
  summary: 'Block a Fire debit card',
  description:
    'This endpoint allows you to block a card on your Fire account. This updates the status of an existing card to block which prevents any transactions being carried out with that card. You will need to enable PERM_BUSINESS_POST_MY_CARD_BLOCK to use this endpoint.',
  operationId: 'blockCard',
  request: {
    params: z.object({
      cardId: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .openapi({
          param: {
            in: 'path',
            name: 'cardId',
            schema: {
              type: 'integer',
              format: 'int64',
              description: 'The cardid of the card to block',
            },
            required: true,
          },
          description: 'The cardid of the card to block',
        }),
    }),
  },
  responses: {
    204: {
      description:
        'No body is returned - “Status 204 No Content” signifies the call was successful.',
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const postV1MeCardsCardIdUnblockRoute = createRoute({
  method: 'post',
  path: '/v1/me/cards/{cardId}/unblock',
  tags: ['Debit Cards'],
  summary: 'Unblock a Fire debit card',
  description:
    'This endpoint updates status of an existing card to unblock which means that transactions can be carried out with that card. You will need to enable PERM_BUSINESS_POST_MY_CARD_UNBLOCK to use this endpoint.',
  operationId: 'unblockCard',
  request: {
    params: z.object({
      cardId: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .openapi({
          param: {
            in: 'path',
            name: 'cardId',
            schema: {
              type: 'integer',
              format: 'int64',
              description: 'The cardid of the card to unblock',
            },
            required: true,
          },
          description: 'The cardid of the card to unblock',
        }),
    }),
  },
  responses: {
    204: {
      description:
        'No body is returned - “Status 204 No Content” signifies the call was successful.',
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const postV1PaymentrequestsRoute = createRoute({
  method: 'post',
  path: '/v1/paymentrequests',
  tags: ['Open Banking'],
  summary: 'Create a payment request',
  description:
    'This endpoint creates a new Open Banking Payment request. A code is returned that can be shared to your customers as a URL by any channel you wish. See our [Guide to Fire Open Payments](/docs/fire-open-payments) for more details. You will need to enable PERM_BUSINESS_POST_PAYMENT_REQUEST to use this endpoint. \n',
  operationId: 'newPaymentRequest',
  request: {
    body: {
      description: 'Details of the new payment request',
      content: { 'application/json': { schema: NewPaymentRequestSchema } },
      required: true,
    },
  },
  responses: {
    201: {
      description: 'Payment Request created successfully',
      content: { 'application/json': { schema: PaymentRequestResponseSchema } },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV1PaymentrequestsPaymentRequestCodeRoute = createRoute({
  method: 'get',
  path: '/v1/paymentrequests/{paymentRequestCode}',
  tags: ['Open Banking'],
  summary: 'Get payment request details',
  description:
    'This endpoint will retrieve the details of an Open Banking Payment request. You will need to enable PERM_BUSINESS_GET_PAYMENT_REQUEST to use this endpoint.\n',
  operationId: 'getPaymentRequestDetails',
  request: {
    params: z.object({
      paymentRequestCode: z
        .string()
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'paymentRequestCode',
            schema: {
              type: 'string',
              description: 'The unique 8-character code identifying the payment request.',
              example: '1234abcd',
            },
          },
          description: 'The unique 8-character code identifying the payment request.',
          example: '1234abcd',
        }),
    }),
  },
  responses: {
    200: {
      description: 'The Payment Request details object',
      content: { 'application/json': { schema: PaymentRequestSchema } },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV2PaymentrequestsPaymentRequestCodePaymentsRoute = createRoute({
  method: 'get',
  path: '/v2/paymentrequests/{paymentRequestCode}/payments',
  tags: ['Open Banking'],
  summary: 'Get list of all payment attempts related to a payment request',
  description:
    'This endpoint will retrieve the list of payments attempted against an Open Banking Payment request. You will need to enable PERM_BUSINESS_GET_PAYMENT_REQUEST_PAYMENTS to use this endpoint.\n',
  operationId: 'getPaymentRequestPaymentsv2',
  request: {
    params: z.object({
      paymentRequestCode: z
        .string()
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'paymentRequestCode',
            schema: {
              type: 'string',
              description: 'The unique 8-character code identifying the payment request.',
              example: '1234abcd',
            },
          },
          description: 'The unique 8-character code identifying the payment request.',
          example: '1234abcd',
        }),
    }),
  },
  responses: {
    200: {
      description: 'The Payment Request Payments',
      content: { 'application/json': { schema: PaymentRequestPaymentSchema } },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV2PaymentrequestsPaymentRequestCodeReportsRoute = createRoute({
  method: 'get',
  path: '/v2/paymentrequests/{paymentRequestCode}/reports',
  tags: ['Open Banking'],
  summary: 'Get a report from a payment request',
  description:
    'This endpoint will retrieve a report for an Open Banking Payment request. You will need to enable PERM_BUSINESS_GET_PAYMENT_REQUEST_REPORTS to use this endpoint.\n',
  operationId: 'getPaymentRequestReportV2',
  request: {
    params: z.object({
      paymentRequestCode: z
        .string()
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'paymentRequestCode',
            schema: {
              type: 'string',
              description: 'The unique 8-character code identifying the payment request.',
              example: '1234abcd',
            },
          },
          description: 'The unique 8-character code identifying the payment request.',
          example: '1234abcd',
        }),
    }),
  },
  responses: {
    200: {
      description: 'The Payment Request Report',
      content: { 'application/json': { schema: PaymentRequestReportSchema } },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV2PaymentrequestsSentRoute = createRoute({
  method: 'get',
  path: '/v2/paymentrequests/sent',
  tags: ['Open Banking'],
  summary: 'Get a list of payment request transactions',
  description:
    'This endpoint will retrieve the list of open banking payment requests made on your account. You will need to enable PERM_BUSINESS_GET_PAYMENT_REQUEST_TRANSACTIONS to use this endpoint.\n',
  operationId: 'getPaymentRequestsSentV2',
  responses: {
    200: {
      description: 'The list of payment requests sent',
      content: { 'application/json': { schema: PaymentRequestsSentSchema } },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV2PaymentrequestsPaymentRequestCodePublicRoute = createRoute({
  method: 'get',
  path: '/v2/paymentrequests/{paymentRequestCode}/public',
  tags: ['Open Banking'],
  summary: 'List details of a public payment request',
  description:
    'This endpoint returns an object of payment request information. You will need to enable PERM_BUSINESS_GET_PUBLIC_PAYMENT_REQUEST to use this endpoint.',
  operationId: 'getPublicPaymentRequest',
  request: {
    params: z.object({
      paymentRequestCode: z
        .string()
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'paymentRequestCode',
            schema: {
              type: 'string',
              description: 'The unique 8-character code identifying the payment request.',
              example: '1234abcd',
            },
          },
          description: 'The unique 8-character code identifying the payment request.',
          example: '1234abcd',
        }),
    }),
  },
  responses: {
    200: {
      description: 'The Payment Request Information',
      content: { 'application/json': { schema: PublicPaymentRequestSchema } },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV2FxRateRoute = createRoute({
  method: 'get',
  path: '/v2/fx/rate',
  tags: ['FX'],
  summary: 'Get FX rates',
  description:
    'This endpoint returns the exchange rate between two currencies. You will need to enable PERM_BUSINESS_GET_FX_RATE to use this endpoint.',
  operationId: 'getFXRates',
  request: {
    query: z.object({
      sellCurrency: z
        .string()
        .openapi({
          param: {
            in: 'query',
            required: true,
            name: 'sellCurrency',
            schema: { type: 'string', description: 'The currency the money is currently in' },
          },
          description: 'The currency the money is currently in',
        }),
      buyCurrency: z
        .string()
        .openapi({
          param: {
            in: 'query',
            required: true,
            name: 'buyCurrency',
            schema: { type: 'string', description: 'The currency the money is being converted to' },
          },
          description: 'The currency the money is being converted to',
        }),
    }),
  },
  responses: {
    200: {
      description: 'An object of FX information',
      content: { 'application/json': { schema: FxRateSchema } },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV2LimitsRoute = createRoute({
  method: 'get',
  path: '/v2/limits',
  tags: ['Profile Management'],
  summary: 'List all limits',
  description:
    'This endpoint returns an array of limit information. You will need to enable PERM_BUSINESS_GET_LIMITS to use this endpoint.',
  operationId: 'getLimits',
  responses: {
    200: {
      description: 'An object of limit information',
      content: { 'application/json': { schema: LimitSchema } },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV2WebhooksWebhookIdEventsEventTestRoute = createRoute({
  method: 'get',
  path: '/v2/webhooks/{webhookId}/events/{event}/test',
  tags: ['API and Webhooks'],
  summary: 'Send test webhooks',
  description:
    'This endpoint sends a test webhook response for a selected event to the chosen URL. You will need to enable PERM_BUSINESS_GET_WEBHOOK_EVENT_TEST to use this endpoint.',
  operationId: 'sendTestWebhook',
  request: {
    params: z.object({
      webhookId: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'webhookId',
            schema: {
              type: 'integer',
              format: 'int64',
              description: 'The ID of the webhook to test',
              example: 32,
            },
          },
          description: 'The ID of the webhook to test',
          example: 32,
        }),
      event: z
        .enum([
          'LODGEMENT_RECEIVED',
          'PAYMENT_RECEIVED',
          'PAYMENT_REQUEST_PAYMENT_RECEIVED',
          'ACCOUNT_CREATED',
          'CARD_CREATED',
          'CARD_AUTHORISATION',
          'CARD_SETTLEMENT',
          'PAYMENT_REQUEST_PAYMENT_AUTHORISED',
          'PIS_LODGEMENT_RECEIVED',
        ])
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'event',
            schema: {
              type: 'string',
              enum: [
                'LODGEMENT_RECEIVED',
                'PAYMENT_RECEIVED',
                'PAYMENT_REQUEST_PAYMENT_RECEIVED',
                'ACCOUNT_CREATED',
                'CARD_CREATED',
                'CARD_AUTHORISATION',
                'CARD_SETTLEMENT',
                'PAYMENT_REQUEST_PAYMENT_AUTHORISED',
                'PIS_LODGEMENT_RECEIVED',
              ],
              description:
                'The type of event to send. Currently only one event type is associated with each webhook, however this may change in future.',
              example: 'CARD_AUTHORISATION',
            },
          },
          description:
            'The type of event to send. Currently only one event type is associated with each webhook, however this may change in future.',
          example: 'CARD_AUTHORISATION',
        }),
    }),
  },
  responses: {
    200: { description: 'Webhook test sent.' },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV2WebhooksRoute = createRoute({
  method: 'get',
  path: '/v2/webhooks',
  tags: ['API and Webhooks'],
  summary: 'List all webhooks',
  description:
    'This endpoint lists all webhooks on your Fire account. You will need to enable PERM_BUSINESS_GET_WEBHOOKS to use this endpoint.',
  operationId: 'getWebhookEvents',
  responses: {
    200: {
      description: 'An object of information about your webhooks',
      content: {
        'application/json': {
          schema: z.unknown().superRefine((val, ctx) => {
            if (Array.isArray(val)) {
              {
                const Schema = WebhookEventSchema
                for (let i = 0; i < val.length; i++) {
                  if (!Schema.safeParse(val[i]).success) {
                    ctx.addIssue({ code: 'custom' })
                  }
                }
              }
            }
          }),
        },
      },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV2BatchesBatchUuidNewpayeesRoute = createRoute({
  method: 'get',
  path: '/v2/batches/{batchUuid}/newpayees',
  tags: ['Batch Payments'],
  summary: 'List new payees in a batch',
  description:
    'This endpoint will retrieve a list of details of batch items with new payees. You will need to enable PERM_BUSINESS_GET_BATCH_NEWPAYEES to use this endpoint.\n',
  operationId: 'getNewPayeeBatch',
  request: {
    params: z.object({
      batchUuid: z
        .string()
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'batchUuid',
            schema: {
              type: 'string',
              description: 'The UUID for the batch',
              example: '2DF456A-1234-5ABC-BAC0-C0CED23544F1',
            },
          },
          description: 'The UUID for the batch',
          example: '2DF456A-1234-5ABC-BAC0-C0CED23544F1',
        }),
    }),
  },
  responses: {
    200: {
      description: 'New Payee Object',
      content: { 'application/json': { schema: NewPayeesBatchSchema } },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV2PaymentsPaymentUuidRoute = createRoute({
  method: 'get',
  path: '/v2/payments/{paymentUuid}',
  tags: ['Open Banking'],
  summary: 'Get payment details',
  description:
    "This endpoint will return the details of a specific open banking payment. You will need to enable PERM_BUSINESS_GET_PAYMENT to use this endpoint.\n\nAs your customer goes through the payment submission journey, the payment status will change. The endpoint will return one of the following statuses:\n\n* `AWAITING_AUTHORISATION` - This is the initial status of all payments, indicating that the user has consented to be directed to their ASPSP/Bank's application. Payments remaining at this status may be considered abandoned.\n* `AWAITING_MULTI_AUTHORISATION` - Some business accounts require dual authorisation for payments.\n* `NOT_AUTHORISED` - This is a final status, and indicates that the payment initiation was cancelled by the customer, rejected by the ASPSP/Bank, an error response returned by the ASPSP/Bank, eg. low balance in the customers account.\n* `PENDING` - The customer has authorised the payment in their app, but their ASPSP/bank may want to carry out an internal check before funding the transaction.\n* `AUTHORISED` - The payment is successfully initiated, having been authorised by your customer and their ASPSP/Bank.\n\nOnce the payment is successfully initiated, ie. `AUTHORISED`, the ASPSP/Bank should settle the funds, which are then applied to your Fire account.\n\n* `FUNDS_CONFIRMED` - This status is currently available for GBP payments only. The payment has been received by Fire and will be applied to your account in the next file run.\n* `SETTLED` - This is a final status, indicating that funds have been applied to your Fire GBP or EUR account.\n",
  operationId: 'getPaymentDetailsv2',
  request: {
    params: z.object({
      paymentUuid: z
        .string()
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'paymentUuid',
            schema: {
              type: 'string',
              description: 'The unique id for the transaction.',
              example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
            },
          },
          description: 'The unique id for the transaction.',
          example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
        }),
    }),
  },
  responses: {
    200: {
      description: 'The Payment Request details object',
      content: { 'application/json': { schema: PaymentRequestPaymentSchema } },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV1AspspsRoute = createRoute({
  method: 'get',
  path: '/v1/aspsps',
  tags: ['Open Banking'],
  summary: 'Get list of ASPSPs / Banks',
  description:
    'This endpoint will return all ASPSPs (Account Servicing Payment Service Provider) / banks available to you for open banking payments. The list can be filtered by currency. You will need to enable PERM_BUSINESS_GET_ASPSPS to use this endpoint.\n***This endpoint is only required if you intend to host the “Select ASPSP / bank” page yourself.***\n',
  operationId: 'getListOfAspsps',
  request: {
    query: z.object({
      currency: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'currency',
            schema: { type: 'string' },
            required: false,
            description:
              'The three letter code for the currency - either `EUR` or `GBP`. Use this to filter the list for banks that can be used to pay in a certain currency.',
            example: 'EUR',
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'A list of ASPSPs the customers can use to pay a payment.\n',
      content: {
        'application/json': {
          schema: z
            .object({
              total: z
                .int()
                .exactOptional()
                .openapi({ example: 10, description: 'The total number of ASPSPs in the list.' }),
              aspsps: z.array(AspspSchema).exactOptional(),
            })
            .openapi({ title: 'aspsps', required: [] }),
        },
      },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV1UsersRoute = createRoute({
  method: 'get',
  path: '/v1/users',
  tags: ['Profile Management'],
  summary: 'List all users',
  description:
    'This endpoint will retrieve the details of all Fire users on your account. You will need to enable PERM_BUSINESS_GET_USERS to use this endpoint.',
  operationId: 'getUsers',
  responses: {
    200: {
      description: 'List of all Users.',
      content: { 'application/json': { schema: z.array(UserSchema) } },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV1UsersUserIdRoute = createRoute({
  method: 'get',
  path: '/v1/users/{userId}',
  tags: ['Profile Management'],
  summary: 'Get the details of a user',
  description:
    'This endpoint will retrieve the details of a specific Fire user. You will need to enable PERM_BUSINESS_GET_USER to use this endpoint.',
  operationId: 'getUser',
  request: {
    params: z.object({
      userId: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'userId',
            schema: {
              type: 'integer',
              format: 'int64',
              description: 'Lists a specific User',
              example: 14059,
            },
          },
          description: 'Lists a specific User',
          example: 14059,
        }),
    }),
  },
  responses: {
    200: {
      description: 'Unique information about a User.',
      content: { 'application/json': { schema: UserSchema } },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV1AppsRoute = createRoute({
  method: 'get',
  path: '/v1/apps',
  tags: ['API and Webhooks'],
  summary: 'List all API applications',
  description:
    'This endpoint returns a list of API applications created under your Fire account. You will need to enable PERM_BUSINESS_GET_APPS to use this endpoint.',
  operationId: 'getApiApplications',
  responses: {
    200: {
      description: 'Successful response',
      content: {
        'application/json': {
          schema: z
            .object({ applications: z.array(ApplicationSchema).exactOptional() })
            .openapi({ title: 'apiApplications', required: [] }),
        },
      },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const postV1AppsRoute = createRoute({
  method: 'post',
  path: '/v1/apps',
  tags: ['API and Webhooks'],
  summary: 'Create an API Application',
  description:
    'This endpoint will create a new API Application on your Fire account with your chosen specified permissions. Please note that if there is no batch approval permissions included, the approval fields must be set to null. You will need to enable PERM_BUSINESS_POST_APPS to use this endpoint.',
  operationId: 'createApiApplication',
  request: {
    body: {
      description: 'Details of the new API Application',
      content: { 'application/json': { schema: NewApiApplicationSchema } },
      required: true,
    },
  },
  responses: {
    201: {
      description: 'API Application created successfully',
      content: { 'application/json': { schema: AppCreatedSchema } },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV1AppsApplicationIdPermissionsRoute = createRoute({
  method: 'get',
  path: '/v1/apps/{applicationId}/permissions',
  tags: ['API and Webhooks'],
  summary: 'List all permissions for an API application',
  description:
    'This endpoint will return all permissions you selected for a specific API application on your Fire account. You will need to enable PERM_BUSINESS_GET_APP_PERMISSIONS to use this endpoint.',
  operationId: 'getPermissions',
  request: {
    params: z.object({
      applicationId: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'applicationId',
            schema: {
              type: 'integer',
              format: 'int64',
              description:
                'The number associated with the app to retrieve the associated permissions',
            },
          },
          description: 'The number associated with the app to retrieve the associated permissions',
        }),
    }),
  },
  responses: {
    200: {
      description: 'An array of permission objects.',
      content: {
        'application/json': {
          schema: z
            .object({ permissions: z.array(PermissionSchema).exactOptional() })
            .openapi({ title: 'apiAppPermissions', required: [] }),
        },
      },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV1AppsPermissionsRoute = createRoute({
  method: 'get',
  path: '/v1/apps/permissions',
  tags: ['API and Webhooks'],
  summary: 'List all permissions for API applications',
  description:
    'This endpoint will list all permissions available for any API application you have created on your Fire account. You will need to enable PERM_BUSINESS_GET_APPS_PERMISSIONS to use this endpoint.',
  operationId: 'getAllPermissions',
  responses: {
    200: {
      description: 'An array of permission objects.',
      content: {
        'application/json': {
          schema: z
            .object({ permissions: z.array(PermissionSchema).exactOptional() })
            .openapi({ title: 'apiAppPermissions', required: [] }),
        },
      },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV1PayeesRoute = createRoute({
  method: 'get',
  path: '/v1/payees',
  tags: ['Payees'],
  summary: 'List payees',
  description:
    'This endpoint will return all payees on your account. You will need to enable PERM_BUSINESS_GET_FUNDING_SOURCES to use this endpoint.\n',
  operationId: 'getPayees',
  request: {
    query: z.object({
      limit: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'limit',
            schema: {
              type: 'integer',
              format: 'int64',
              description: 'The number of records to return. Defaults to 10 - max is 200.',
            },
            required: false,
          },
          description: 'The number of records to return. Defaults to 10 - max is 200.',
        }),
      offset: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'offset',
            schema: {
              type: 'integer',
              format: 'int64',
              description:
                'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
            },
            required: false,
          },
          description:
            'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
        }),
    }),
  },
  responses: {
    200: {
      description: 'An array of Payees',
      content: {
        'application/json': {
          schema: z
            .object({
              total: z
                .int()
                .exactOptional()
                .openapi({ example: 1, description: 'The total number of payees in the list.' }),
              fundingSources: z.array(PayeeSchema).exactOptional(),
            })
            .openapi({ title: 'payees', required: [] }),
        },
      },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV1PayeesPayeeIdRoute = createRoute({
  method: 'get',
  path: '/v1/payees/{payeeId}',
  tags: ['Payees'],
  summary: 'Get details of a payee',
  description:
    'This endpoint will retrieve the details of a specific payee. You will need to enable PERM_BUSINESS_GET_FUNDING_SOURCE to use this endpoint.\n',
  operationId: 'getPayeeDetails',
  request: {
    params: z.object({
      payeeId: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'payeeId',
            schema: {
              type: 'integer',
              format: 'int64',
              description: 'The unique ID of the payee.',
              example: 346748,
            },
          },
          description: 'The unique ID of the payee.',
          example: 346748,
        }),
    }),
  },
  responses: {
    200: {
      description: 'An array of payee information',
      content: { 'application/json': { schema: PayeeSchema } },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV1PayeesPayeeIdTransactionsRoute = createRoute({
  method: 'get',
  path: '/v1/payees/{payeeId}/transactions',
  tags: ['Payees'],
  summary: 'List transaction for a payee account',
  description:
    'This endpoint retrieves the list of transactions and transaction information associated with a payee. You will need to enable PERM_BUSINESS_GET_FUNDING_SOURCE_TRANSACTIONS to use this endpoint.\n',
  operationId: 'getPayeeTransactions',
  request: {
    params: z.object({
      payeeId: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'payeeId',
            schema: {
              type: 'integer',
              format: 'int64',
              description: 'The unique ID of the payee.',
              example: 346748,
            },
          },
          description: 'The unique ID of the payee.',
          example: 346748,
        }),
    }),
  },
  responses: {
    200: {
      description: 'An array of payee transaction information',
      content: {
        'application/json': {
          schema: z
            .object({
              total: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  example: 1,
                  description: 'The total number of card transactions in the list.',
                }),
              dateRangeTo: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  example: 1547744156603,
                  description: 'milisecond timestamp of date range to value.',
                }),
              transactions: z.array(TransactionSchema).exactOptional(),
            })
            .openapi({ title: 'transactionsv1', required: [] }),
        },
      },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV1DirectdebitsRoute = createRoute({
  method: 'get',
  path: '/v1/directdebits',
  tags: ['Direct Debits'],
  summary: 'List all direct debits',
  description:
    'This endpoint will retrieve all direct debit payments associated with a direct debit mandate. You will need to enable PERM_BUSINESS_GET_DIRECT_DEBITS to use this endpoint.\n',
  operationId: 'getDirectDebitsForMandateUuid',
  request: {
    query: z.object({
      mandateUuid: z
        .string()
        .openapi({
          param: {
            in: 'query',
            name: 'mandateUuid',
            schema: { type: 'string' },
            required: true,
            description: 'The mandate UUID to retrieve',
            example: '1A07774B-1461-4595-BC4B-423B739712AF',
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'Retrieve all direct debit payments associated with a direct debit mandate.',
      content: {
        'application/json': {
          schema: z
            .object({
              total: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  description: 'Number of direct debits found',
                  example: 1,
                }),
              directdebits: z.array(DirectDebitSchema).exactOptional(),
            })
            .openapi({ title: 'directDebits', required: [] }),
        },
      },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV1DirectdebitsDirectDebitUuidRoute = createRoute({
  method: 'get',
  path: '/v1/directdebits/{directDebitUuid}',
  tags: ['Direct Debits'],
  summary: 'Get the details of a direct debit',
  description:
    'This endpoint will retrieve all details of a single direct debit collection/payment, whether successful or not. You will need to enable PERM_BUSINESS_GET_DIRECT_DEBIT to use this endpoint.\n',
  operationId: 'getDirectDebitByUuid',
  request: {
    params: z.object({
      directDebitUuid: z
        .string()
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'directDebitUuid',
            schema: {
              type: 'string',
              description: 'The uuid of the direct debit to retrieve.',
              example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
            },
          },
          description: 'The uuid of the direct debit to retrieve.',
          example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
        }),
    }),
  },
  responses: {
    200: {
      description: 'Retrieve all details of a single direct debit collection/payment',
      content: { 'application/json': { schema: DirectDebitSchema } },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const postV1DirectdebitsDirectDebitUuidRejectRoute = createRoute({
  method: 'post',
  path: '/v1/directdebits/{directDebitUuid}/reject',
  tags: ['Direct Debits'],
  summary: 'Reject a direct debit',
  description:
    'This endpoint allows you to reject a direct debit payment where the status is still set to RECEIVED. You will need to enable PERM_BUSINESS_POST_DIRECT_DEBIT_REJECT to use this endpoint.\n',
  operationId: 'rejectDirectDebit',
  request: {
    params: z.object({
      directDebitUuid: z
        .string()
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'directDebitUuid',
            schema: {
              type: 'string',
              description: 'The uuid of the direct debit to retrieve.',
              example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
            },
          },
          description: 'The uuid of the direct debit to retrieve.',
          example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
        }),
    }),
  },
  responses: {
    204: { description: '204 no content' },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV1MandatesRoute = createRoute({
  method: 'get',
  path: '/v1/mandates',
  tags: ['Direct Debits'],
  summary: 'List all direct debit mandates',
  description:
    'This endpoint will list all mandates on your Fire account. You will need to enable PERM_BUSINESS_GET_MANDATES to use this endpoint.\n',
  operationId: 'getDirectDebitMandates',
  responses: {
    200: {
      description: 'List all direct debit mandates.',
      content: {
        'application/json': {
          schema: z
            .object({
              total: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  description: 'Number of direct debits found',
                  example: 1,
                }),
              mandates: z.array(MandateSchema).exactOptional(),
            })
            .openapi({ title: 'mandates', required: [] }),
        },
      },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV1MandatesMandateUuidRoute = createRoute({
  method: 'get',
  path: '/v1/mandates/{mandateUuid}',
  tags: ['Direct Debits'],
  summary: 'Get the details of a direct debit mandate',
  description:
    'This endpoint will allow you to retrieve all details for a direct debit mandate. You will need to enable PERM_BUSINESS_GET_MANDATE to use this endpoint.\n',
  operationId: 'getMandate',
  request: {
    params: z.object({
      mandateUuid: z
        .string()
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'mandateUuid',
            schema: {
              type: 'string',
              description: 'The uuid of the mandate to retrieve.',
              example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
            },
          },
          description: 'The uuid of the mandate to retrieve.',
          example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
        }),
    }),
  },
  responses: {
    200: {
      description: 'Retrieve all details for a direct debit mandate.',
      content: { 'application/json': { schema: MandateSchema } },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const putV1MandatesMandateUuidRoute = createRoute({
  method: 'put',
  path: '/v1/mandates/{mandateUuid}',
  tags: ['Direct Debits'],
  summary: 'Update direct debit mandate alias',
  description:
    'This endpoint allows you to update Direct Debit Mandate Alias. You will need to enable PERM_BUSINESS_PUT_MANDATE to use this endpoint.\n',
  operationId: 'updateMandateAlias',
  request: {
    params: z.object({
      mandateUuid: z
        .string()
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'mandateUuid',
            schema: {
              type: 'string',
              description: 'The uuid of the mandate to update.',
              example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
            },
          },
          description: 'The uuid of the mandate to update.',
          example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
        }),
    }),
    body: {
      description: 'Alias to update the mandate to',
      content: { 'application/json': { schema: AliasSchema } },
      required: true,
    },
  },
  responses: {
    204: { description: '204 no content' },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const postV1MandatesMandateUuidCancelRoute = createRoute({
  method: 'post',
  path: '/v1/mandates/{mandateUuid}/cancel',
  tags: ['Direct Debits'],
  summary: 'Cancel a direct debit mandate',
  description:
    'This endpoint allows you to cancel a direct debit mandate. You will need to enable PERM_BUSINESS_POST_MANDATE_CANCEL to use this endpoint.\n',
  operationId: 'cancelMandateByUuid',
  request: {
    params: z.object({
      mandateUuid: z
        .string()
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'mandateUuid',
            schema: {
              type: 'string',
              description: 'The uuid of the mandate to cancel.',
              example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
            },
          },
          description: 'The uuid of the mandate to cancel.',
          example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
        }),
    }),
  },
  responses: {
    204: { description: '204 no content' },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const postV1MandatesMandateUuidActivateRoute = createRoute({
  method: 'post',
  path: '/v1/mandates/{mandateUuid}/activate',
  tags: ['Direct Debits'],
  summary: 'Activate a direct debit mandate',
  description:
    'This endpoint can only be used to activate a direct debit mandate when it is in the status REJECT_REQUESTED (even if the account has direct debits disabled). This action will also enable the account for direct debits if it was previously set to be disabled. You will need to enable PERM_BUSINESS_POST_MANDATE_ACTIVATE to use this endpoint.\n',
  operationId: 'activateMandate',
  request: {
    params: z.object({
      mandateUuid: z
        .string()
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'mandateUuid',
            schema: {
              type: 'string',
              description: 'The uuid of the mandate to activate.',
              example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
            },
          },
          description: 'The uuid of the mandate to activate.',
          example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
        }),
    }),
  },
  responses: {
    204: { description: '204 no content' },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV1BatchesRoute = createRoute({
  method: 'get',
  path: '/v1/batches',
  tags: ['Batch Payments'],
  summary: 'List all batches',
  description:
    'This endpoint will return a list of batches with the specified types and statuses. You will need to enable PERM_BUSINESS_GET_BATCHES to use this endpoint.\n',
  operationId: 'getBatches',
  request: {
    query: z.object({
      batchTypes: z
        .enum(['INTERNAL_TRANSFER', 'BANK_TRANSFER', 'INTERNATIONAL_TRANSFER', 'NEW_PAYEE'])
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'batchTypes',
            schema: {
              type: 'string',
              enum: ['INTERNAL_TRANSFER', 'BANK_TRANSFER', 'INTERNATIONAL_TRANSFER', 'NEW_PAYEE'],
              description: 'The type of the batch. Can be one of the listed enums.',
              example: 'INTERNAL_TRANSFER',
            },
            required: false,
          },
          description: 'The type of the batch. Can be one of the listed enums.',
          example: 'INTERNAL_TRANSFER',
        }),
      orderBy: z
        .literal('DATE')
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'orderBy',
            schema: {
              type: 'string',
              enum: ['DATE'],
              description: 'You can order the batches by date. No other options at this time',
              example: 'DATE',
            },
            required: false,
          },
          description: 'You can order the batches by date. No other options at this time',
          example: 'DATE',
        }),
      order: z
        .enum(['DESC', 'ASC'])
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'order',
            schema: {
              type: 'string',
              enum: ['DESC', 'ASC'],
              description: 'You can order the batches by ascending or descending order.',
              example: 'DESC',
            },
            required: false,
          },
          description: 'You can order the batches by ascending or descending order.',
          example: 'DESC',
        }),
      offset: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'offset',
            schema: {
              type: 'integer',
              format: 'int64',
              description:
                'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
              example: '0',
            },
            required: false,
          },
          description:
            'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
          example: '0',
        }),
      limit: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'limit',
            schema: {
              type: 'integer',
              format: 'int64',
              description: 'The number of records to return. Defaults to 10 - max is 200.',
              example: '10',
            },
            required: false,
          },
          description: 'The number of records to return. Defaults to 10 - max is 200.',
          example: '10',
        }),
    }),
  },
  responses: {
    200: {
      description: 'List all batches.',
      content: {
        'application/json': {
          schema: z
            .object({
              total: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  example: 1,
                  description: 'total number of batches returned',
                }),
              batchRequests: z.array(BatchRequestSchema).exactOptional(),
            })
            .openapi({ title: 'batchItems', required: [] }),
        },
      },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const postV1BatchesRoute = createRoute({
  method: 'post',
  path: '/v1/batches',
  tags: ['Batch Payments'],
  summary: 'Create a new batch',
  description:
    'This endpoint will create a new batch. This opens a new batch container to hold specific transaction types in a certain currency. You will need to enable PERM_BUSINESS_POST_BATCHES to use this endpoint.\n',
  operationId: 'createBatchPayment',
  request: {
    body: {
      description: 'Details of the batch payment',
      content: { 'application/json': { schema: NewBatchSchema } },
      required: true,
    },
  },
  responses: {
    200: {
      description: 'Batch created successfully',
      content: { 'application/json': { schema: NewBatchResponseSchema } },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV1BatchesBatchUuidInternaltransfersRoute = createRoute({
  method: 'get',
  path: '/v1/batches/{batchUuid}/internaltransfers',
  tags: ['Batch Payments'],
  summary: 'List items for an internal transfer batch',
  description:
    'This endpoint returns a paginated list of items in the specified batch. You will need to enable PERM_BUSINESS_GET_BATCH_INTERNALTRANSFERS to use this endpoint.',
  operationId: 'getItemsBatchInternalTrasnfer',
  request: {
    params: z.object({
      batchUuid: z
        .string()
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'batchUuid',
            schema: {
              type: 'string',
              description: 'The uuid of the batch.',
              example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
            },
          },
          description: 'The uuid of the batch.',
          example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
        }),
    }),
    query: z.object({
      offset: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'offset',
            schema: {
              type: 'integer',
              format: 'int64',
              description:
                'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
              example: '0',
            },
            required: false,
          },
          description:
            'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
          example: '0',
        }),
      limit: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'limit',
            schema: {
              type: 'integer',
              format: 'int64',
              description: 'The number of records to return. Defaults to 10 - max is 200.',
              example: '10',
            },
            required: false,
          },
          description: 'The number of records to return. Defaults to 10 - max is 200.',
          example: '10',
        }),
    }),
  },
  responses: {
    200: {
      description: 'A fire.com list object of Batch Items (Internal transfers or Bank transfers).',
      content: {
        'application/json': {
          schema: z
            .object({
              total: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  example: 1,
                  description: 'total number of batches returned',
                }),
              items: z.array(BatchItemInternalTransferSchema).exactOptional(),
            })
            .openapi({ title: 'batchItemsInternationalTransfer', required: [] }),
        },
      },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const postV1BatchesBatchUuidInternaltransfersRoute = createRoute({
  method: 'post',
  path: '/v1/batches/{batchUuid}/internaltransfers',
  tags: ['Batch Payments'],
  summary: 'Add an internal transfer to a Batch',
  description:
    'This endpoint will add an internal transfer payment to an existing batch. Simply specify the source account, destination account, amount and a reference. You will need to enable PERM_BUSINESS_POST_BATCH_INTERNALTRANSFERS to use this endpoint.',
  operationId: 'addInternalTransferBatchPayment',
  request: {
    params: z.object({
      batchUuid: z
        .string()
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'batchUuid',
            schema: {
              type: 'string',
              description: 'The uuid of the batch.',
              example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
            },
          },
          description: 'The uuid of the batch.',
          example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
        }),
    }),
    body: {
      description: 'Details of the source account, destination account, amount and a reference.',
      content: {
        'application/json': {
          schema: z
            .object({
              icanFrom: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  example: 2001,
                  description: 'The account ID for the fire.com account the funds are taken from',
                }),
              icanTo: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  example: 3221,
                  description: 'The account ID for the fire.com account the funds are directed to',
                }),
              amount: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  example: 10000,
                  description:
                    'The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
                }),
              ref: z
                .string()
                .exactOptional()
                .openapi({
                  example: 'Moving funds to Operating Account',
                  description: 'The reference on the transaction',
                }),
            })
            .openapi({ title: 'batchItemInternalTransfer', required: [] }),
        },
      },
      required: true,
    },
  },
  responses: {
    200: {
      description:
        'Batch payment added successfully. Note* Please use batchUuid when submitting a batch, not batchItemUuid.',
      content: { 'application/json': { schema: NewBatchItemResponseSchema } },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV1BatchesBatchUuidBanktransfersRoute = createRoute({
  method: 'get',
  path: '/v1/batches/{batchUuid}/banktransfers',
  tags: ['Batch Payments'],
  summary: 'List items for a bank transfer batch',
  description:
    'This endpoint returns a paginated list of items in the specified batch. You will need to enable PERM_BUSINESS_GET_BATCH_BANKTRANSFERS to use this endpoint.',
  operationId: 'getItemsBatchBankTransfer',
  request: {
    params: z.object({
      batchUuid: z
        .string()
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'batchUuid',
            schema: {
              type: 'string',
              description: 'The uuid of the batch.',
              example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
            },
          },
          description: 'The uuid of the batch.',
          example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
        }),
    }),
    query: z.object({
      offset: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'offset',
            schema: {
              type: 'integer',
              format: 'int64',
              description:
                'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
              example: '0',
            },
            required: false,
          },
          description:
            'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
          example: '0',
        }),
      limit: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'limit',
            schema: {
              type: 'integer',
              format: 'int64',
              description: 'The number of records to return. Defaults to 10 - max is 200.',
              example: '10',
            },
            required: false,
          },
          description: 'The number of records to return. Defaults to 10 - max is 200.',
          example: '10',
        }),
    }),
  },
  responses: {
    200: {
      description: 'A fire.com list object of Batch Items (Internal transfers or Bank transfers).',
      content: {
        'application/json': {
          schema: z
            .object({
              total: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  example: 1,
                  description: 'total number of batches returned',
                }),
              items: z.array(BatchItemBankTransferSchema).exactOptional(),
            })
            .openapi({ title: 'batchItemsBankTRansfer', required: [] }),
        },
      },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const postV1BatchesBatchUuidBanktransfersRoute = createRoute({
  method: 'post',
  path: '/v1/batches/{batchUuid}/banktransfers',
  tags: ['Batch Payments'],
  summary: 'Add a bank transfer to a batch',
  description:
    'This endpoint will add a new bank transfer payment to a batch. There are two ways to process bank transfers - by Payee ID (**Mode 1**) or by Payee Account Details (**Mode 2**).\n\n**Mode 1:** Use the payee IDs of existing approved payees set up against your account. These batches can be approved in the normal manner.\n\n**Mode 2:** Use the account details of the payee. In the event that these details correspond to an existing approved payee, the batch can be approved as normal. If the account details are new, a batch of New Payees will automatically be created. This batch will need to be approved before the Payment batch can be approved. These payees will then exist as approved payees for future batches.\nYou will need to enable PERM_BUSINESS_POST_BATCH_BANKTRANSFERS to use this endpoint.\n',
  operationId: 'addBankTransferBatchPayment',
  request: {
    params: z.object({
      batchUuid: z
        .string()
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'batchUuid',
            schema: {
              type: 'string',
              description: 'The uuid of the batch.',
              example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
            },
          },
          description: 'The uuid of the batch.',
          example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
        }),
    }),
    body: {
      description: 'Details of **Mode 1** & **Mode 2**.',
      content: {
        'application/json': {
          schema: z.xor([BatchItemBankTransferMode1Schema, BatchItemBankTransferMode2Schema]),
        },
      },
      required: true,
    },
  },
  responses: {
    200: {
      description:
        'Batch payment added successfully. **Note*** Please use batchUuid when submitting a batch, not batchItemUuid.',
      content: { 'application/json': { schema: NewBatchItemResponseSchema } },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV2BatchesBatchUuidInternationaltransfersRoute = createRoute({
  method: 'get',
  path: '/v2/batches/{batchUuid}/internationaltransfers',
  tags: ['Batch Payments'],
  summary: 'List items for an international transfer batch',
  description:
    'Returns a paginated list of items in the specified batch. You will need to enable PERM_BUSINESS_GET_BATCH_INTERNATIONALTRANSFERS to use this endpoint.',
  operationId: 'getItemsBatchInternationalTransfer',
  request: {
    params: z.object({
      batchUuid: z
        .string()
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'batchUuid',
            schema: {
              type: 'string',
              description: 'The uuid of the batch.',
              example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
            },
          },
          description: 'The uuid of the batch.',
          example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
        }),
    }),
    query: z.object({
      offset: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'offset',
            schema: {
              type: 'integer',
              format: 'int64',
              description:
                'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
              example: '0',
            },
            required: false,
          },
          description:
            'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
          example: '0',
        }),
      limit: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'limit',
            schema: {
              type: 'integer',
              format: 'int64',
              description: 'The number of records to return. Defaults to 10 - max is 200.',
              example: '10',
            },
            required: false,
          },
          description: 'The number of records to return. Defaults to 10 - max is 200.',
          example: '10',
        }),
    }),
  },
  responses: {
    200: {
      description:
        'A fire.com list object of Batch Items (Internal transfers, Bank transfers or International transfers).',
      content: {
        'application/json': {
          schema: z
            .object({
              total: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  example: 1,
                  description: 'total number of batches returned',
                }),
              items: z.array(BatchItemInternationalTransferSchema).exactOptional(),
            })
            .openapi({ title: 'batchItemsInternationalTransfer', required: [] }),
        },
      },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const postV2BatchesBatchUuidInternationaltransfersRoute = createRoute({
  method: 'post',
  path: '/v2/batches/{batchUuid}/internationaltransfers',
  tags: ['Batch Payments'],
  summary: 'Add an international transfer to a Batch',
  description:
    'This endpoint allows you to add an international transfer to a batch. International transfers must be added to a batch using the Payee ID (**Mode 1**). Payees must be set up using the web application.\n\n**Mode 1:** Use the payee IDs of existing approved payees set up against your account. These batches can be approved in the normal manner.\n',
  operationId: 'addInternationalTransferBatchPayment',
  request: {
    params: z.object({
      batchUuid: z
        .string()
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'batchUuid',
            schema: {
              type: 'string',
              description: 'The uuid of the batch.',
              example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
            },
          },
          description: 'The uuid of the batch.',
          example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
        }),
    }),
    body: {
      description: 'Details of **Mode 1**',
      content: {
        'application/json': {
          schema: z
            .object({
              icanFrom: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  example: 2001,
                  description:
                    'The Fire account ID for the fire.com account the funds are taken from.',
                }),
              payeeId: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  example: 15002,
                  description: 'The ID of the existing payee',
                }),
              amount: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  example: 500,
                  description:
                    'The value of the payment in the beneficiary currency. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
                }),
              myRef: z
                .string()
                .exactOptional()
                .openapi({
                  example: 'Payment to John Smith for Consultancy in device.',
                  description:
                    'The reference on the transaction for your records - not shown to the beneficiary.',
                }),
              yourRef: z
                .string()
                .exactOptional()
                .openapi({
                  example: 'ACME LTD - INV 23434',
                  description:
                    'The reference on the transaction - displayed on the beneficiary bank statement.',
                }),
              paymentReason: z
                .string()
                .exactOptional()
                .openapi({
                  example: 'Invoice Payment, Salary/Dividend Payment',
                  description:
                    'The reason for the payment, used for transaction monitoring purposes. Must be one of Invoice Payment|Salary/Dividend Payment|Expenses|Savings|Other',
                }),
            })
            .openapi({ title: 'batchItemInternationalTransferMode1', required: [] }),
        },
      },
      required: true,
    },
  },
  responses: {
    200: {
      description:
        'Batch payment added successfully. **Note*** Please use batchUuid when submitting a batch, not batchItemUuid.',
      content: { 'application/json': { schema: NewBatchItemResponseSchema } },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const deleteV1BatchesBatchUuidInternaltransfersItemUuidRoute = createRoute({
  method: 'delete',
  path: '/v1/batches/{batchUuid}/internaltransfers/{itemUuid}',
  tags: ['Batch Payments'],
  summary: 'Remove an internal transfer from a batch',
  description:
    'This endpoint will remove a Payment from the Batch (Internal Transfer). You can only remove payments before the batch is submitted for approval (while it is in the OPEN state). You will need to enable PERM_BUSINESS_DELETE_BATCH_INTERNALTRANSFERS to use this endpoint.',
  operationId: 'deleteInternalTransferBatchPayment',
  request: {
    params: z.object({
      batchUuid: z
        .string()
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'batchUuid',
            schema: {
              type: 'string',
              description: 'The uuid of the batch.',
              example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
            },
          },
          description: 'The uuid of the batch.',
          example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
        }),
      itemUuid: z
        .string()
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'itemUuid',
            schema: {
              type: 'string',
              description: 'The uuid of the item to remove.',
              example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
            },
          },
          description: 'The uuid of the item to remove.',
          example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
        }),
    }),
  },
  responses: {
    200: { description: 'Batch payment deleted successfully.' },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const deleteV1BatchesBatchUuidBanktransfersItemUuidRoute = createRoute({
  method: 'delete',
  path: '/v1/batches/{batchUuid}/banktransfers/{itemUuid}',
  tags: ['Batch Payments'],
  summary: 'Remove a bank transfer from a batch',
  description:
    'This endpoint will remove a payment from the Batch (Bank Transfers). You can only remove payments before the batch is submitted for approval (while it is in the OPEN state). You will need to enable PERM_BUSINESS_DELETE_BATCH_BANKTRANSFERS to use this endpoint.',
  operationId: 'deleteBankTransferBatchPayment',
  request: {
    params: z.object({
      batchUuid: z
        .string()
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'batchUuid',
            schema: {
              type: 'string',
              description: 'The uuid of the batch.',
              example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
            },
          },
          description: 'The uuid of the batch.',
          example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
        }),
      itemUuid: z
        .string()
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'itemUuid',
            schema: { type: 'string', description: 'The uuid of the item to remove.' },
          },
          description: 'The uuid of the item to remove.',
        }),
    }),
  },
  responses: {
    200: { description: 'Batch payment deleted successfully.' },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const deleteV2BatchesBatchUuidInternationaltransfersItemUuidRoute = createRoute({
  method: 'delete',
  path: '/v2/batches/{batchUuid}/internationaltransfers/{itemUuid}',
  tags: ['Batch Payments'],
  summary: 'Remove an international transfer from a batch',
  description:
    'This endpoint will remove a payment from an existing Batch (International Transfers). You can only remove payments before the batch is submitted for approval (while it is in the OPEN state). You will need to enable PERM_BUSINESS_DELETE_BATCH_INTERNATIONALTRANSFERS to use this endpoint.',
  operationId: 'deleteInternationalTransferBatchPayment',
  request: {
    params: z.object({
      batchUuid: z
        .string()
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'batchUuid',
            schema: {
              type: 'string',
              description: 'The uuid of the batch.',
              example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
            },
          },
          description: 'The uuid of the batch.',
          example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
        }),
      itemUuid: z
        .string()
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'itemUuid',
            schema: { type: 'string', description: 'The uuid of the item to remove.' },
          },
          description: 'The uuid of the item to remove.',
        }),
    }),
  },
  responses: {
    200: { description: 'Batch payment deleted successfully.' },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV1BatchesBatchUuidRoute = createRoute({
  method: 'get',
  path: '/v1/batches/{batchUuid}',
  tags: ['Batch Payments'],
  summary: 'Get the details of a batch',
  description:
    'This endpoint will return the details of the batch specified in the API endpoint - {batchUuid}. You will need to enable PERM_BUSINESS_GET_BATCH to use this endpoint.',
  operationId: 'getDetailsSingleBatch',
  request: {
    params: z.object({
      batchUuid: z
        .string()
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'batchUuid',
            schema: {
              type: 'string',
              description: 'The uuid of the batch.',
              example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
            },
          },
          description: 'The uuid of the batch.',
          example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
        }),
    }),
  },
  responses: {
    200: {
      description: 'Returns the details of the batch specified in the API endpoint - {batchUuid}.',
      content: { 'application/json': { schema: BatchSchema } },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const putV1BatchesBatchUuidRoute = createRoute({
  method: 'put',
  path: '/v1/batches/{batchUuid}',
  tags: ['Batch Payments'],
  summary: 'Submit a batch',
  description:
    'This endpoint allows you to submit a batch (for approval in the case of a **BANK_TRANSFER** or **INTERNATIONAL_TRANSFER**). If this is an **INTERNAL_TRANSFER** batch, the transfers are immediately queued for processing. If this is a **BANK_TRANSFER** or **INTERNATIONAL_TRANSFER** batch, this will trigger requests for approval to the firework mobile apps of authorised users. Once those users approve the batch, it is queued for processing.\n\nYou can only submit a batch while it is in the OPEN state. You will need to enable PERM_BUSINESS_PUT_BATCH to use this endpoint.\n',
  operationId: 'submitBatch',
  request: {
    params: z.object({
      batchUuid: z
        .string()
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'batchUuid',
            schema: {
              type: 'string',
              description: 'The uuid of the batch.',
              example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
            },
          },
          description: 'The uuid of the batch.',
          example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
        }),
    }),
  },
  responses: {
    204: {
      description:
        'No body is returned - a HTTP 204 No Content response signifies the call was successful.',
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const deleteV1BatchesBatchUuidRoute = createRoute({
  method: 'delete',
  path: '/v1/batches/{batchUuid}',
  tags: ['Batch Payments'],
  summary: 'Cancel a batch',
  description:
    'This endpoint will cancel a batch from being processed. You can only cancel a batch before it is submitted for approval (while it is in the OPEN state). You will need to enable PERM_BUSINESS_DELETE_BATCH to use this endpoint.',
  operationId: 'cancelBatchPayment',
  request: {
    params: z.object({
      batchUuid: z
        .string()
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'batchUuid',
            schema: {
              type: 'string',
              description: 'The uuid of the batch.',
              example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
            },
          },
          description: 'The uuid of the batch.',
          example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
        }),
    }),
  },
  responses: {
    200: { description: 'Batch payment deleted successfully.' },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV1BatchesBatchUuidApprovalsRoute = createRoute({
  method: 'get',
  path: '/v1/batches/{batchUuid}/approvals',
  tags: ['Batch Payments'],
  summary: 'List approvals for a batch',
  description:
    'This endpoint will return a list of the approvers for the selected batch. You will need to enable PERM_BUSINESS_GET_BATCH_APPROVALS to use this endpoint.',
  operationId: 'getListofApproversForBatch',
  request: {
    params: z.object({
      batchUuid: z
        .string()
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'batchUuid',
            schema: {
              type: 'string',
              description: 'The uuid of the batch.',
              example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
            },
          },
          description: 'The uuid of the batch.',
          example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
        }),
    }),
  },
  responses: {
    200: {
      description: 'A list of approvers for this batch.',
      content: { 'application/json': { schema: BatchApproverSchema } },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorSchema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV2UsersUserIdAddressRoute = createRoute({
  method: 'get',
  path: '/v2/users/{userId}/address',
  tags: ['Profile Management'],
  summary: 'Get the address of a user',
  description:
    'This endpoint will return the address of a specific Fire user. You will need to enable PERM_BUSINESS_GET_USER_ADDRESS to use this endpoint.',
  operationId: 'getUserAddress',
  request: {
    params: z.object({
      userId: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'userId',
            schema: {
              type: 'integer',
              format: 'int64',
              description: 'Lists a specific User',
              example: 14059,
            },
          },
          description: 'Lists a specific User',
          example: 14059,
        }),
    }),
  },
  responses: {
    200: {
      description: "A user's address",
      content: { 'application/json': { schema: AddressSchema } },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const getV2ServicesRoute = createRoute({
  method: 'get',
  path: '/v2/services',
  tags: ['Profile Management'],
  summary: 'Get service Fees and info',
  description:
    'This endpoint returns an array of the services and fees associated with them. You will need to enable PERM_BUSINESS_GET_SERVICES to use this endpoint.',
  operationId: 'getServiceFees',
  responses: {
    200: {
      description: 'An object of services information',
      content: {
        'application/json': {
          schema: z.array(BusinessServiceSchema).openapi({ title: 'businessServices' }),
        },
      },
    },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const putV2PaymentrequestsPaymentRequestCodeStatusRoute = createRoute({
  method: 'put',
  path: '/v2/paymentrequests/{paymentRequestCode}/status',
  tags: ['Open Banking'],
  summary: 'Update the status of a payment request',
  description:
    'This endpoint will update the status of a payment request. The payment request should be active or removed. You will need to enable PERM_BUSINESS_PUT_PAYMENT_REQUEST_STATUS to use this endpoint.\n',
  operationId: 'updatePaymentRequest',
  request: {
    params: z.object({
      paymentRequestCode: z
        .string()
        .openapi({
          param: {
            in: 'path',
            required: true,
            name: 'paymentRequestCode',
            schema: {
              type: 'string',
              description: 'The code of the payment request to update',
              example: 'xyzabcde',
            },
          },
          description: 'The code of the payment request to update',
          example: 'xyzabcde',
        }),
    }),
    body: {
      description: 'The status the payment request should be changed to',
      content: { 'application/json': { schema: StatusSchema } },
      required: true,
    },
  },
  responses: {
    204: { description: '204 no content' },
    400: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    401: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
    403: {
      description:
        'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
      content: {
        'application/json': {
          schema: z
            .object({ errors: z.array(ApiErrorV2Schema).exactOptional() })
            .openapi({ title: 'apiErrors', required: [] }),
        },
      },
    },
  },
})

export const webhookPostWebhook = {
  method: 'post',
  path: '/webhook',
  tags: ['Webhooks'],
  summary: 'Event Webhook',
  description:
    "Webhooks allow you to be notified of events as they happen on your Fire accounts. The below sample response shows how a webhook from Fire will arrive at your server. See our 'Webhooks' guide for more detailed information.",
  request: {
    body: {
      content: {
        'application/jwt': {
          schema: z
            .string()
            .openapi({
              example:
                'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWV9.TJVA95OrM7E2cBab30RMHrHDcEfxjoYZgeFONFh7HgQ',
            }),
        },
      },
      required: true,
    },
  },
  responses: {
    200: {
      description:
        'A 200 response is required from your server. Returns a 200 response to indicate that the data was received successfully.',
    },
  },
}
