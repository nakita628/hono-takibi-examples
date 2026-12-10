type AutocompleteAccount = {
  id: string
  name: string
  name_with_balance: string
  active: boolean
  type: string
  currency_id: string
  currency_name: string
  currency_code: string
  currency_symbol: string
  currency_decimal_places: number
  account_currency_id: string
  account_currency_name: string
  account_currency_code: string
  account_currency_symbol: string
  account_currency_decimal_places: number
}
type AutocompleteAccountArray = AutocompleteAccount[]
type BadRequestResponse = { message?: string; exception?: string }
type UnauthenticatedResponse = { message?: string; exception?: string }
type NotFoundResponse = { message?: string; exception?: string }
type ValidationErrorResponse = {
  message?: string
  errors?: {
    email?: string[]
    force?: string[]
    blocked?: string[]
    field?: string[]
    role?: string[]
    blocked_code?: string[]
    name?: string[]
    type?: string[]
    iban?: string[]
    start?: string[]
    end?: string[]
    date?: string[]
  }
}
type InternalExceptionResponse = { message?: string; exception?: string }
type AutocompleteBill = { id: string; name: string; active: boolean }
type AutocompleteBillArray = AutocompleteBill[]
type AutocompleteBudget = { id: string; name: string; active: boolean }
type AutocompleteBudgetArray = AutocompleteBudget[]
type AutocompleteCategory = { id: string; name: string }
type AutocompleteCategoryArray = AutocompleteCategory[]
type AutocompleteCurrency = {
  id: string
  name: string
  code: string
  symbol: string
  decimal_places: number
}
type AutocompleteCurrencyArray = AutocompleteCurrency[]
type AutocompleteObjectGroup = { id: string; name: string; title: string }
type AutocompleteObjectGroupArray = AutocompleteObjectGroup[]
type AutocompletePiggyBalance = {
  id: string
  name: string
  name_with_balance?: string
  currency_id?: string
  currency_code?: string
  currency_symbol?: string
  currency_decimal_places?: number
  object_group_id?: string | null
  object_group_title?: string | null
}
type AutocompletePiggyBalanceArray = AutocompletePiggyBalance[]
type AutocompleteRecurrence = { id: string; name: string; description?: string; active?: boolean }
type AutocompleteRecurrenceArray = AutocompleteRecurrence[]
type AutocompleteRuleGroup = { id: string; name: string; description?: string; active?: boolean }
type AutocompleteRuleGroupArray = AutocompleteRuleGroup[]
type AutocompleteRule = { id: string; name: string; description?: string; active?: boolean }
type AutocompleteRuleArray = AutocompleteRule[]
type AutocompleteTag = { id: string; name: string; tag: string }
type AutocompleteTagArray = AutocompleteTag[]
type AutocompleteTransactionType = { id: string; name: string; type: string }
type AutocompleteTransactionTypeArray = AutocompleteTransactionType[]
type AutocompleteTransaction = {
  id: string
  transaction_group_id?: string
  name: string
  description: string
}
type AutocompleteTransactionArray = AutocompleteTransaction[]
type AutocompleteTransactionWithMeta = {
  id: string
  transaction_group_id?: string
  name: string
  description: string
  date?: string
  currency_code?: string
  amount?: string
}
type AutocompleteTransactionWithMetaArray = AutocompleteTransactionWithMeta[]
type ChartDatasetPeriodProperty = '1D' | '1W' | '1M' | '3M' | '1Y' | 'custom'
type ChartDataSet = {
  label?: string
  currency_id?: string
  currency_name?: string
  currency_code?: string
  currency_symbol?: string
  currency_decimal_places?: number
  primary_currency_id?: string
  primary_currency_name?: string
  primary_currency_code?: string
  primary_currency_symbol?: string
  primary_currency_decimal_places?: number
  date?: string
  start_date?: string
  end_date?: string
  type?: string
  period?: ChartDatasetPeriodProperty
  yAxisID?: number
  entries?: { [key: string]: unknown }
  pc_entries?: { [key: string]: unknown }
}
type ChartLine = ChartDataSet[]
type DataDestroyObject =
  | 'not_assets_liabilities'
  | 'budgets'
  | 'bills'
  | 'piggy_banks'
  | 'rules'
  | 'recurring'
  | 'categories'
  | 'tags'
  | 'object_groups'
  | 'accounts'
  | 'asset_accounts'
  | 'expense_accounts'
  | 'revenue_accounts'
  | 'liabilities'
  | 'transactions'
  | 'withdrawals'
  | 'deposits'
  | 'transfers'
type ExportFileFilter = 'csv'
type InsightGroupEntry = {
  id?: string
  name?: string
  difference?: string
  difference_float?: number
  currency_id?: string
  currency_code?: string
}
type InsightGroup = InsightGroupEntry[]
type InsightTransferEntry = {
  id?: string
  name?: string
  difference?: string
  difference_float?: number
  in?: string
  in_float?: number
  out?: string
  out_float?: number
  currency_id?: string
  currency_code?: string
}
type InsightTransfer = InsightTransferEntry[]
type InsightTotalEntry = {
  difference?: string
  difference_float?: number
  currency_id?: string
  currency_code?: string
}
type InsightTotal = InsightTotalEntry[]
type TransactionTypeFilter =
  | 'all'
  | 'withdrawal'
  | 'withdrawals'
  | 'expense'
  | 'deposit'
  | 'deposits'
  | 'income'
  | 'transfer'
  | 'transfers'
  | 'opening_balance'
  | 'reconciliation'
  | 'special'
  | 'specials'
  | 'default'
type TransactionTypeProperty =
  | 'withdrawal'
  | 'deposit'
  | 'transfer'
  | 'reconciliation'
  | 'opening balance'
type AccountTypeProperty =
  | 'Default account'
  | 'Cash account'
  | 'Asset account'
  | 'Expense account'
  | 'Revenue account'
  | 'Initial balance account'
  | 'Beneficiary account'
  | 'Import account'
  | 'Reconciliation account'
  | 'Loan'
  | 'Debt'
  | 'Mortgage'
type TransactionSplit = {
  user?: string
  transaction_journal_id?: string
  type: TransactionTypeProperty
  date: string
  order?: number | null
  object_has_currency_setting?: boolean
  currency_id?: string
  currency_code?: string
  currency_symbol?: string
  currency_name?: string
  currency_decimal_places?: number
  foreign_currency_id?: string | null
  foreign_currency_code?: string | null
  foreign_currency_symbol?: string | null
  foreign_currency_decimal_places?: number | null
  primary_currency_id?: string | null
  primary_currency_code?: string | null
  primary_currency_symbol?: string | null
  primary_currency_decimal_places?: number | null
  amount: string
  pc_amount?: string
  foreign_amount?: string | null
  pc_foreign_amount?: string
  source_balance_after?: string | null
  pc_source_balance_after?: string | null
  destination_balance_after?: string | null
  pc_destination_balance_after?: string | null
  description: string
  source_id: string | null
  source_name?: string | null
  source_iban?: string | null
  source_type?: AccountTypeProperty
  destination_id: string | null
  destination_name?: string | null
  destination_iban?: string | null
  destination_type?: AccountTypeProperty
  budget_id?: string | null
  budget_name?: string | null
  category_id?: string | null
  category_name?: string | null
  bill_id?: string | null
  bill_name?: string | null
  subscription_id?: string | null
  subscription_name?: string | null
  reconciled?: boolean
  notes?: string | null
  tags?: string[] | null
  internal_reference?: string | null
  external_id?: string | null
  external_url?: string | null
  original_source?: string | null
  recurrence_id?: string | null
  recurrence_total?: number | null
  recurrence_count?: number | null
  import_hash_v2?: string | null
  sepa_cc?: string | null
  sepa_ct_op?: string | null
  sepa_ct_id?: string | null
  sepa_db?: string | null
  sepa_country?: string | null
  sepa_ep?: string | null
  sepa_ci?: string | null
  sepa_batch_id?: string | null
  interest_date?: string | null
  book_date?: string | null
  process_date?: string | null
  due_date?: string | null
  payment_date?: string | null
  invoice_date?: string | null
  latitude?: number | null
  longitude?: number | null
  zoom_level?: number | null
  has_attachments?: boolean
}
type Transaction = {
  created_at?: string
  updated_at?: string
  user?: string
  group_title?: string | null
  transactions: TransactionSplit[]
}
type ObjectLink = { '0'?: { rel?: string; uri?: string }; self?: string }
type TransactionRead = { type: string; id: string; attributes: Transaction; links: ObjectLink }
type Meta = {
  pagination?: {
    total?: number
    count?: number
    per_page?: number
    current_page?: number
    total_pages?: number
  }
}
type PageLink = {
  self?: string
  first?: string
  next?: string | null
  prev?: string | null
  last?: string
}
type TransactionArray = { data: TransactionRead[]; meta: Meta; links: PageLink }
type AttachableType = 'Account' | 'Budget' | 'Bill' | 'TransactionJournal' | 'PiggyBank' | 'Tag'
type AttachmentProperties = {
  created_at?: string
  updated_at?: string
  attachable_type?: AttachableType
  attachable_id?: string
  hash?: string
  filename?: string
  download_url?: string
  upload_url?: string
  title?: string | null
  notes?: string | null
  mime?: string
  size?: number
}
type AttachmentRead = {
  type: string
  id: string
  attributes: AttachmentProperties
  links: ObjectLink
}
type AttachmentArray = { data: AttachmentRead[]; meta: Meta }
type PiggyBankAccountRead = {
  account_id?: string
  name?: string
  current_amount?: string
  pc_current_amount?: string
}
type PiggyBankProperties = {
  created_at?: string
  updated_at?: string
  name: string
  percentage?: number | null
  start_date?: string
  target_date?: string | null
  order?: number
  active?: boolean
  notes?: string | null
  object_group_id?: string | null
  object_group_order?: number | null
  object_group_title?: string | null
  accounts?: PiggyBankAccountRead[]
  object_has_currency_setting?: boolean
  currency_id?: string
  currency_name?: string
  currency_code?: string
  currency_symbol?: string
  currency_decimal_places?: number
  primary_currency_id?: string
  primary_currency_name?: string
  primary_currency_code?: string
  primary_currency_symbol?: string
  primary_currency_decimal_places?: number
  target_amount: string | null
  pc_target_amount?: string | null
  current_amount?: string
  pc_current_amount?: string
  left_to_save?: string | null
  pc_left_to_save?: string | null
  save_per_month?: string | null
  pc_save_per_month?: string | null
}
type PiggyBankRead = {
  type: string
  id: string
  attributes: PiggyBankProperties
  links: ObjectLink
}
type PiggyBankArray = { data: PiggyBankRead[]; meta: Meta; links: PageLink }
type AccountTypeFilter =
  | 'all'
  | 'asset'
  | 'cash'
  | 'expense'
  | 'revenue'
  | 'special'
  | 'hidden'
  | 'liability'
  | 'liabilities'
  | 'Default account'
  | 'Cash account'
  | 'Asset account'
  | 'Expense account'
  | 'Revenue account'
  | 'Initial balance account'
  | 'Beneficiary account'
  | 'Import account'
  | 'Reconciliation account'
  | 'Loan'
  | 'Debt'
  | 'Mortgage'
type ShortAccountTypeProperty =
  | 'asset'
  | 'expense'
  | 'import'
  | 'revenue'
  | 'cash'
  | 'liability'
  | 'liabilities'
  | 'initial-balance'
  | 'reconciliation'
type AccountRoleProperty =
  | 'defaultAsset'
  | 'sharedAsset'
  | 'savingAsset'
  | 'ccAsset'
  | 'cashWalletAsset'
  | null
type CreditCardTypeProperty = 'monthlyFull' | null
type LiabilityTypeProperty = 'loan' | 'debt' | 'mortgage' | null
type LiabilityDirectionProperty = 'credit' | 'debit' | null
type InterestPeriodProperty =
  | 'daily'
  | 'weekly'
  | 'monthly'
  | 'quarterly'
  | 'half-year'
  | 'yearly'
  | null
type AccountProperties = {
  created_at?: string
  updated_at?: string
  active?: boolean
  order?: number | null
  name: string
  type: ShortAccountTypeProperty
  account_role?: AccountRoleProperty
  object_group_id?: string | null
  object_group_order?: number | null
  object_group_title?: string | null
  object_has_currency_setting?: boolean
  currency_id?: string
  currency_name?: string
  currency_code?: string
  currency_symbol?: string
  currency_decimal_places?: number
  primary_currency_id?: string
  primary_currency_name?: string
  primary_currency_code?: string
  primary_currency_symbol?: string
  primary_currency_decimal_places?: number
  current_balance?: string
  pc_current_balance?: string | null
  balance_difference?: string
  pc_balance_difference?: string | null
  opening_balance?: string
  pc_opening_balance?: string
  virtual_balance?: string
  pc_virtual_balance?: string
  debt_amount?: string | null
  pc_debt_amount?: string | null
  current_balance_date?: string
  notes?: string | null
  monthly_payment_date?: string | null
  credit_card_type?: CreditCardTypeProperty
  account_number?: string | null
  iban?: string | null
  bic?: string | null
  opening_balance_date?: string | null
  liability_type?: LiabilityTypeProperty
  liability_direction?: LiabilityDirectionProperty
  interest?: string | null
  interest_period?: InterestPeriodProperty
  include_net_worth?: boolean
  longitude?: number | null
  latitude?: number | null
  zoom_level?: number | null
  last_activity?: string | null
}
type AccountRead = { type: string; id: string; attributes: AccountProperties }
type AccountArray = { data: AccountRead[]; meta: Meta }
type AccountStore = {
  name: string
  type: ShortAccountTypeProperty
  iban?: string | null
  bic?: string | null
  account_number?: string | null
  opening_balance?: string
  opening_balance_date?: string | null
  virtual_balance?: string
  currency_id?: string
  currency_code?: string
  active?: boolean
  order?: number
  include_net_worth?: boolean
  account_role?: AccountRoleProperty
  credit_card_type?: CreditCardTypeProperty
  monthly_payment_date?: string | null
  liability_type?: LiabilityTypeProperty
  liability_direction?: LiabilityDirectionProperty
  interest?: string | null
  interest_period?: InterestPeriodProperty
  notes?: string | null
  latitude?: number | null
  longitude?: number | null
  zoom_level?: number | null
}
type AccountSingle = { data: AccountRead }
type AccountUpdate = {
  name: string
  iban?: string | null
  bic?: string | null
  account_number?: string | null
  opening_balance?: string
  opening_balance_date?: string | null
  virtual_balance?: string
  currency_id?: string
  currency_code?: string
  active?: boolean
  order?: number
  include_net_worth?: boolean
  account_role?: AccountRoleProperty
  credit_card_type?: CreditCardTypeProperty
  monthly_payment_date?: string | null
  liability_type?: LiabilityTypeProperty
  interest?: string | null
  interest_period?: InterestPeriodProperty
  notes?: string | null
  latitude?: number | null
  longitude?: number | null
  zoom_level?: number | null
}
type AttachmentStore = {
  filename: string
  attachable_type: AttachableType
  attachable_id: string
  title?: string
  notes?: string | null
}
type AttachmentSingle = { data: AttachmentRead }
type AttachmentUpdate = { filename?: string; title?: string; notes?: string | null }
type ArrayEntryWithCurrencyAndSum = {
  currency_id?: string
  currency_code?: string
  currency_symbol?: string
  currency_decimal_places?: number
  sum?: string
}
type AvailableBudgetProperties = {
  created_at?: string
  updated_at?: string
  object_has_currency_setting?: boolean
  currency_id?: string
  currency_name?: string
  currency_code?: string
  currency_symbol?: string
  currency_decimal_places?: number
  primary_currency_id?: string
  primary_currency_name?: string
  primary_currency_code?: string
  primary_currency_symbol?: string
  primary_currency_decimal_places?: number
  amount?: string
  pc_amount?: string
  start?: string
  end?: string
  spent_in_budgets?: ArrayEntryWithCurrencyAndSum[]
  pc_spent_in_budgets?: ArrayEntryWithCurrencyAndSum[]
  spent_outside_budgets?: ArrayEntryWithCurrencyAndSum[]
  pc_spent_outside_budgets?: ArrayEntryWithCurrencyAndSum[]
}
type AvailableBudgetRead = { type: string; id: string; attributes: AvailableBudgetProperties }
type AvailableBudgetArray = { data: AvailableBudgetRead[]; meta: Meta }
type AvailableBudgetSingle = { data: AvailableBudgetRead }
type RuleTriggerType = 'store-journal' | 'update-journal' | 'manual-activation'
type RuleTriggerKeyword =
  | 'from_account_starts'
  | 'from_account_ends'
  | 'from_account_is'
  | 'from_account_contains'
  | 'to_account_starts'
  | 'to_account_ends'
  | 'to_account_is'
  | 'to_account_contains'
  | 'amount_less'
  | 'amount_exactly'
  | 'amount_more'
  | 'description_starts'
  | 'description_ends'
  | 'description_contains'
  | 'description_is'
  | 'transaction_type'
  | 'category_is'
  | 'budget_is'
  | 'tag_is'
  | 'currency_is'
  | 'has_attachments'
  | 'has_no_category'
  | 'has_any_category'
  | 'has_no_budget'
  | 'has_any_budget'
  | 'has_no_tag'
  | 'has_any_tag'
  | 'notes_contains'
  | 'notes_starts'
  | 'notes_end'
  | 'notes_are'
  | 'no_notes'
  | 'any_notes'
  | 'source_account_is'
  | 'destination_account_is'
  | 'source_account_starts'
type RuleTrigger = {
  id?: string
  created_at?: string
  updated_at?: string
  type: RuleTriggerKeyword
  value: string
  prohibited?: boolean
  order?: number
  active?: boolean
  stop_processing?: boolean
}
type RuleActionKeyword =
  | 'user_action'
  | 'set_category'
  | 'clear_category'
  | 'set_budget'
  | 'clear_budget'
  | 'add_tag'
  | 'remove_tag'
  | 'remove_all_tags'
  | 'set_description'
  | 'append_description'
  | 'prepend_description'
  | 'set_source_account'
  | 'set_destination_account'
  | 'set_notes'
  | 'append_notes'
  | 'prepend_notes'
  | 'clear_notes'
  | 'link_to_bill'
  | 'convert_withdrawal'
  | 'convert_deposit'
  | 'convert_transfer'
  | 'delete_transaction'
type RuleAction = {
  id?: string
  created_at?: string
  updated_at?: string
  type: RuleActionKeyword
  value: string | null
  order?: number
  active?: boolean
  stop_processing?: boolean
}
type Rule = {
  created_at?: string
  updated_at?: string
  title: string
  description?: string
  rule_group_id: string
  rule_group_title?: string
  order?: number
  trigger: RuleTriggerType
  active?: boolean
  strict?: boolean
  stop_processing?: boolean
  triggers: RuleTrigger[]
  actions: RuleAction[]
}
type RuleRead = { type: string; id: string; attributes: Rule; links: ObjectLink }
type RuleArray = { data: RuleRead[]; meta: Meta; links: PageLink }
type BillRepeatFrequency = 'weekly' | 'monthly' | 'quarterly' | 'half-year' | 'yearly'
type BillProperties = {
  created_at?: string
  updated_at?: string
  name?: string
  object_has_currency_setting?: boolean
  currency_id?: string
  currency_name?: string
  currency_code?: string
  currency_symbol?: string
  currency_decimal_places?: number
  primary_currency_id?: string
  primary_currency_name?: string
  primary_currency_code?: string
  primary_currency_symbol?: string
  primary_currency_decimal_places?: number
  amount_min?: string
  pc_amount_min?: string
  amount_max?: string
  pc_amount_max?: string
  amount_avg?: string
  pc_amount_avg?: string
  date?: string
  end_date?: string | null
  extension_date?: string | null
  repeat_freq?: BillRepeatFrequency
  skip?: number
  active?: boolean
  order?: number
  notes?: string | null
  object_group_id?: string | null
  object_group_order?: number | null
  object_group_title?: string | null
  paid_dates?: {
    transaction_group_id?: string
    transaction_journal_id?: string
    date?: string
    subscription_id?: string
    currency_id?: string
    currency_name?: string
    currency_code?: string
    currency_symbol?: string
    currency_decimal_places?: number
    primary_currency_id?: string
    primary_currency_name?: string
    primary_currency_code?: string
    primary_currency_symbol?: string
    primary_currency_decimal_places?: number
    amount?: string
    pc_amount?: string
    foreign_amount?: string
    pc_foreign_amount?: string
  }[]
  pay_dates?: string[]
  next_expected_match?: string | null
  next_expected_match_diff?: string | null
}
type BillRead = { type: string; id: string; attributes: BillProperties }
type BillArray = { data: BillRead[]; meta: Meta }
type BillStore = {
  currency_id?: string
  currency_code?: string
  name: string
  amount_min: string
  amount_max: string
  date: string
  end_date?: string
  extension_date?: string
  repeat_freq: BillRepeatFrequency
  skip?: number
  active?: boolean
  notes?: string | null
  object_group_id?: string | null
  object_group_title?: string | null
}
type BillSingle = { data: BillRead }
type BillUpdate = {
  currency_id?: string
  currency_code?: string
  name: string
  amount_min?: string
  amount_max?: string
  date?: string
  end_date?: string
  extension_date?: string
  repeat_freq?: BillRepeatFrequency
  skip?: number
  active?: boolean
  notes?: string | null
  object_group_id?: string | null
  object_group_title?: string | null
}
type BudgetLimitProperties = {
  created_at?: string
  updated_at?: string
  start?: string
  end?: string
  budget_id?: string
  object_has_currency_setting?: boolean
  currency_id?: string
  currency_name?: string
  currency_code?: string
  currency_symbol?: string
  currency_decimal_places?: number
  primary_currency_id?: string
  primary_currency_name?: string
  primary_currency_code?: string
  primary_currency_symbol?: string
  primary_currency_decimal_places?: number
  amount?: string
  pc_amount?: string | null
  period?: string | null
  spent?: ArrayEntryWithCurrencyAndSum[]
  pc_spent?: ArrayEntryWithCurrencyAndSum[]
  notes?: string | null
}
type BudgetLimitRead = { type: string; id: string; attributes: BudgetLimitProperties }
type BudgetLimitArray = { data: BudgetLimitRead[]; meta: Meta }
type BudgetLimitStore = {
  currency_id?: string
  currency_code?: string
  budget_id: string
  start: string
  period?: string | null
  end: string
  amount: string
  notes?: string | null
  fire_webhooks?: boolean
}
type BudgetLimitSingle = { data: BudgetLimitRead }
type BudgetLimitUpdate = {
  created_at?: string
  updated_at?: string
  start?: string
  end?: string
  budget_id?: string
  object_has_currency_setting?: boolean
  currency_id?: string
  currency_name?: string
  currency_code?: string
  currency_symbol?: string
  currency_decimal_places?: number
  primary_currency_id?: string
  primary_currency_name?: string
  primary_currency_code?: string
  primary_currency_symbol?: string
  primary_currency_decimal_places?: number
  period?: string | null
  amount?: string
  pc_amount?: string | null
  spent?: string | null
  notes?: string | null
  fire_webhooks?: boolean
}
type AutoBudgetType = 'reset' | 'rollover' | 'none' | null
type AutoBudgetPeriod = 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'half-year' | 'yearly' | null
type BudgetProperties = {
  created_at?: string
  updated_at?: string
  active?: boolean
  name: string
  order?: number
  notes?: string | null
  auto_budget_type?: AutoBudgetType
  auto_budget_period?: AutoBudgetPeriod
  object_group_id?: string | null
  object_group_order?: number | null
  object_group_title?: string | null
  object_has_currency_setting?: boolean
  currency_id?: string
  currency_name?: string
  currency_code?: string
  currency_symbol?: string
  currency_decimal_places?: number
  primary_currency_id?: string
  primary_currency_name?: string
  primary_currency_code?: string
  primary_currency_symbol?: string
  primary_currency_decimal_places?: number
  auto_budget_amount?: string | null
  pc_auto_budget_amount?: string | null
  spent?: ArrayEntryWithCurrencyAndSum[]
  pc_spent?: ArrayEntryWithCurrencyAndSum[]
}
type BudgetRead = { type: string; id: string; attributes: BudgetProperties }
type BudgetArray = { data: BudgetRead[]; meta: Meta }
type BudgetStore = {
  name: string
  active?: boolean
  order?: number
  notes?: string | null
  fire_webhooks?: boolean
  auto_budget_type?: AutoBudgetType
  auto_budget_currency_id?: string | null
  auto_budget_currency_code?: string | null
  auto_budget_amount?: string | null
  auto_budget_period?: AutoBudgetPeriod
}
type BudgetSingle = { data: BudgetRead }
type BudgetUpdate = {
  name: string
  active?: boolean
  order?: number
  notes?: string | null
  fire_webhooks?: boolean
  auto_budget_type?: AutoBudgetType
  auto_budget_currency_id?: string | null
  auto_budget_currency_code?: string | null
  auto_budget_amount?: string | null
  auto_budget_period?: AutoBudgetPeriod
}
type CategoryProperties = {
  created_at?: string
  updated_at?: string
  name: string
  color?: string
  last_activity?: string | null
  notes?: string | null
  object_has_currency_setting?: boolean
  primary_currency_id?: string
  primary_currency_name?: string
  primary_currency_code?: string
  primary_currency_symbol?: string
  primary_currency_decimal_places?: number
  spent?: ArrayEntryWithCurrencyAndSum[]
  pc_spent?: ArrayEntryWithCurrencyAndSum[]
  earned?: ArrayEntryWithCurrencyAndSum[]
  pc_earned?: ArrayEntryWithCurrencyAndSum[]
  transferred?: ArrayEntryWithCurrencyAndSum[]
  pc_transferred?: ArrayEntryWithCurrencyAndSum[]
}
type CategoryRead = { type: string; id: string; attributes: CategoryProperties }
type CategoryArray = { data: CategoryRead[]; meta: Meta }
type CategoryStore = { name: string; notes?: string | null; color?: string | null }
type CategorySingle = { data: CategoryRead }
type CategoryUpdate = { name: string; notes?: string | null; color?: string | null }
type CurrencyExchangeProperties = {
  created_at?: string
  updated_at?: string
  from_currency_id?: string
  from_currency_name?: string
  from_currency_code?: string
  from_currency_symbol?: string
  from_currency_decimal_places?: number
  to_currency_id?: string
  to_currency_name?: string
  to_currency_code?: string
  to_currency_symbol?: string
  to_currency_decimal_places?: number
  rate?: string
  date?: string
}
type CurrencyExchangeRateRead = {
  type?: string
  id?: string
  attributes?: CurrencyExchangeProperties
  links?: ObjectLink
}
type CurrencyExchangeRateArray = { data: CurrencyExchangeRateRead[]; meta: Meta; links: PageLink }
type CurrencyExchangeRateStore = { date: string; from: string; to: string; rate?: string }
type CurrencyExchangeRateSingle = { data: CurrencyExchangeRateRead }
type CurrencyExchangeRateUpdate = {
  date: string
  rate: string
  from?: string | null
  to?: string | null
}
type CurrencyExchangeRateUpdateNoDate = { rate: string }
type CurrencyExchangeRateStoreByDate = { from: string; rates: { [key: string]: string } }
type CurrencyExchangeRateStoreByPair = { [key: string]: string }
type LinkType = { name: string; inward: string; outward: string; editable?: boolean }
type LinkTypeRead = { type: string; id: string; attributes: LinkType; links: ObjectLink }
type LinkTypeArray = { data: LinkTypeRead[]; meta: Meta; links: PageLink }
type LinkTypeSingle = { data: LinkTypeRead }
type LinkTypeUpdate = { name?: string; inward?: string; outward?: string }
type TransactionLink = {
  created_at?: string
  updated_at?: string
  link_type_id: string
  link_type_name?: string
  inward_id: string
  outward_id: string
  notes?: string | null
}
type TransactionLinkRead = {
  type: string
  id: string
  attributes: TransactionLink
  links: ObjectLink
}
type TransactionLinkArray = { data: TransactionLinkRead[]; meta: Meta; links: PageLink }
type TransactionLinkStore = {
  link_type_id: string
  link_type_name?: string
  inward_id: string
  outward_id: string
  notes?: string | null
}
type TransactionLinkSingle = { data: TransactionLinkRead }
type TransactionLinkUpdate = {
  link_type_id?: string
  link_type_name?: string
  inward_id?: string
  outward_id?: string
  notes?: string | null
}
type ObjectGroup = { created_at?: string; updated_at?: string; title: string; order: number }
type ObjectGroupRead = { type: string; id: string; attributes: ObjectGroup }
type ObjectGroupArray = { data: ObjectGroupRead[]; meta: Meta }
type ObjectGroupSingle = { data: ObjectGroupRead }
type ObjectGroupUpdate = { title: string; order?: number }
type PiggyBankEventProperties = {
  created_at?: string
  updated_at?: string
  amount?: string
  pc_amount?: string
  object_has_currency_setting?: boolean
  currency_id?: string
  currency_name?: string
  currency_code?: string
  currency_symbol?: string
  currency_decimal_places?: number
  primary_currency_id?: string
  primary_currency_name?: string
  primary_currency_code?: string
  primary_currency_symbol?: string
  primary_currency_decimal_places?: number
  transaction_journal_id?: string | null
  transaction_group_id?: string | null
}
type PiggyBankEventRead = {
  type: string
  id: string
  attributes: PiggyBankEventProperties
  links: ObjectLink
}
type PiggyBankEventArray = { data: PiggyBankEventRead[]; meta: Meta; links: PageLink }
type PiggyBankAccountStore = { id: string | null; name?: string | null; current_amount?: string }
type PiggyBankStore = {
  name: string
  accounts?: PiggyBankAccountStore[]
  target_amount: string | null
  current_amount?: string
  start_date: string
  target_date?: string | null
  order?: number
  active?: boolean
  notes?: string | null
  object_group_id?: string | null
  object_group_title?: string | null
}
type PiggyBankSingle = { data: PiggyBankRead }
type PiggyBankAccountUpdate = {
  account_id?: string | null
  name?: string | null
  current_amount?: string | null
}
type PiggyBankUpdate = {
  name?: string
  accounts?: PiggyBankAccountUpdate[]
  currency_id?: string
  currency_code?: string
  target_amount?: string | null
  start_date?: string
  target_date?: string | null
  order?: number
  active?: boolean
  notes?: string | null
  object_group_id?: string | null
  object_group_title?: string | null
}
type RecurrenceTransactionType = 'withdrawal' | 'transfer' | 'deposit'
type RecurrenceRepetitionType = 'daily' | 'weekly' | 'ndom' | 'monthly' | 'yearly'
type RecurrenceRepetition = {
  id?: string
  created_at?: string
  updated_at?: string
  type: RecurrenceRepetitionType
  moment: string
  skip?: number
  weekend?: number
  description?: string
  occurrences?: string[]
}
type RecurrenceTransaction = {
  id?: string
  description: string
  object_has_currency_setting?: boolean
  currency_id?: string
  currency_name?: string
  currency_code?: string
  currency_symbol?: string
  currency_decimal_places?: number
  primary_currency_id?: string
  primary_currency_name?: string
  primary_currency_code?: string
  primary_currency_symbol?: string
  primary_currency_decimal_places?: number
  amount: string
  pc_amount?: string
  foreign_amount?: string | null
  pc_foreign_amount?: string | null
  foreign_currency_id?: string | null
  foreign_currency_name?: string | null
  foreign_currency_code?: string | null
  foreign_currency_symbol?: string | null
  foreign_currency_decimal_places?: number | null
  budget_id?: string
  budget_name?: string | null
  category_id?: string
  category_name?: string
  source_id?: string
  source_name?: string
  source_iban?: string | null
  source_type?: AccountTypeProperty
  destination_id?: string
  destination_name?: string
  destination_iban?: string | null
  destination_type?: AccountTypeProperty
  tags?: string[] | null
  piggy_bank_id?: string | null
  piggy_bank_name?: string | null
  subscription_id?: string | null
  subscription_name?: string | null
}
type RecurrenceProperties = {
  created_at?: string
  updated_at?: string
  type?: RecurrenceTransactionType
  title?: string
  description?: string
  first_date?: string
  latest_date?: string | null
  repeat_until?: string | null
  apply_rules?: boolean
  active?: boolean
  nr_of_repetitions?: number | null
  notes?: string | null
  repetitions?: RecurrenceRepetition[]
  transactions?: RecurrenceTransaction[]
}
type RecurrenceRead = {
  type: string
  id: string
  attributes: RecurrenceProperties
  links: ObjectLink
}
type RecurrenceArray = { data: RecurrenceRead[]; meta: Meta; links: PageLink }
type RecurrenceRepetitionStore = {
  type: RecurrenceRepetitionType
  moment: string
  skip?: number
  weekend?: number
}
type RecurrenceTransactionStore = {
  description: string
  amount: string
  foreign_amount?: string | null
  currency_id?: string
  currency_code?: string
  foreign_currency_id?: string | null
  foreign_currency_code?: string | null
  budget_id?: string
  category_id?: string
  source_id: string
  destination_id: string
  tags?: string[] | null
  piggy_bank_id?: string | null
  bill_id?: string | null
}
type RecurrenceStore = {
  type: RecurrenceTransactionType
  title: string
  description?: string
  first_date: string
  repeat_until: string | null
  nr_of_repetitions?: number | null
  apply_rules?: boolean
  active?: boolean
  notes?: string | null
  repetitions: RecurrenceRepetitionStore[]
  transactions: RecurrenceTransactionStore[]
}
type RecurrenceSingle = { data: RecurrenceRead }
type RecurrenceRepetitionUpdate = {
  type?: RecurrenceRepetitionType
  moment?: string
  skip?: number
  weekend?: number
}
type RecurrenceTransactionUpdate = {
  id: string
  description?: string
  amount?: string
  foreign_amount?: string | null
  currency_id?: string
  currency_code?: string
  foreign_currency_id?: string | null
  budget_id?: string
  category_id?: string
  source_id?: string
  destination_id?: string
  tags?: string[] | null
  piggy_bank_id?: string | null
  bill_id?: string | null
}
type RecurrenceUpdate = {
  title?: string
  description?: string
  first_date?: string
  repeat_until?: string | null
  nr_of_repetitions?: number | null
  apply_rules?: boolean
  active?: boolean
  notes?: string | null
  repetitions?: RecurrenceRepetitionUpdate[]
  transactions?: RecurrenceTransactionUpdate[]
}
type RuleGroup = {
  created_at?: string
  updated_at?: string
  title: string
  description?: string | null
  order?: number
  active?: boolean
}
type RuleGroupRead = { type: string; id: string; attributes: RuleGroup; links: ObjectLink }
type RuleGroupArray = { data: RuleGroupRead[]; meta: Meta; links: PageLink }
type RuleGroupStore = {
  title: string
  description?: string | null
  order?: number
  active?: boolean
}
type RuleGroupSingle = { data: RuleGroupRead }
type RuleGroupUpdate = {
  title?: string
  description?: string | null
  order?: number
  active?: boolean
}
type RuleTriggerStore = {
  type: RuleTriggerKeyword
  value: string
  order?: number
  active?: boolean
  prohibited?: boolean
  stop_processing?: boolean
}
type RuleActionStore = {
  type: RuleActionKeyword
  value: string | null
  order?: number
  active?: boolean
  stop_processing?: boolean
}
type RuleStore = {
  title: string
  description?: string
  rule_group_id: string
  rule_group_title?: string
  order?: number
  trigger: RuleTriggerType
  active?: boolean
  strict?: boolean
  stop_processing?: boolean
  triggers: RuleTriggerStore[]
  actions: RuleActionStore[]
}
type RuleSingle = { data: RuleRead }
type RuleTriggerUpdate = {
  type?: RuleTriggerKeyword
  value?: string
  order?: number
  active?: boolean
  stop_processing?: boolean
}
type RuleActionUpdate = {
  type?: RuleActionKeyword
  value?: string | null
  order?: number
  active?: boolean
  stop_processing?: boolean
}
type RuleUpdate = {
  title?: string
  description?: string
  rule_group_id?: string
  order?: number
  trigger?: RuleTriggerType
  active?: boolean
  strict?: boolean
  stop_processing?: boolean
  triggers?: RuleTriggerUpdate[]
  actions?: RuleActionUpdate[]
}
type TagModel = {
  created_at?: string
  updated_at?: string
  tag: string
  date?: string | null
  description?: string | null
  latitude?: number | null
  longitude?: number | null
  zoom_level?: number | null
}
type TagRead = { type: string; id: string; attributes: TagModel; links: ObjectLink }
type TagArray = { data: TagRead[]; meta: Meta; links: PageLink }
type TagModelStore = {
  tag: string
  date?: string | null
  description?: string | null
  latitude?: number | null
  longitude?: number | null
  zoom_level?: number | null
}
type TagSingle = { data: TagRead }
type TagModelUpdate = {
  tag?: string
  date?: string | null
  description?: string | null
  latitude?: number | null
  longitude?: number | null
  zoom_level?: number | null
}
type CurrencyProperties = {
  created_at?: string
  updated_at?: string
  enabled?: boolean
  primary?: boolean
  code: string
  name: string
  symbol: string
  decimal_places?: number
}
type CurrencyRead = { type: string; id: string; attributes: CurrencyProperties }
type CurrencyArray = { data: CurrencyRead[]; meta: Meta; links: PageLink }
type CurrencyStore = {
  enabled?: boolean
  primary?: boolean
  code: string
  name: string
  symbol: string
  decimal_places?: number
}
type CurrencySingle = { data: CurrencyRead }
type CurrencyUpdate = {
  enabled?: boolean
  primary?: true
  code?: string
  name?: string
  symbol?: string
  decimal_places?: number
}
type TransactionSingle = { data: TransactionRead }
type TransactionSplitStore = {
  type: TransactionTypeProperty
  date: string
  amount: string
  description: string
  order?: number | null
  currency_id?: string | null
  currency_code?: string | null
  foreign_amount?: string | null
  foreign_currency_id?: string | null
  foreign_currency_code?: string | null
  budget_id?: string | null
  budget_name?: string | null
  category_id?: string | null
  category_name?: string | null
  source_id?: string | null
  source_name?: string | null
  destination_id?: string | null
  destination_name?: string | null
  reconciled?: boolean
  piggy_bank_id?: number | null
  piggy_bank_name?: string | null
  bill_id?: string | null
  bill_name?: string | null
  tags?: string[] | null
  notes?: string | null
  internal_reference?: string | null
  external_id?: string | null
  external_url?: string | null
  sepa_cc?: string | null
  sepa_ct_op?: string | null
  sepa_ct_id?: string | null
  sepa_db?: string | null
  sepa_country?: string | null
  sepa_ep?: string | null
  sepa_ci?: string | null
  sepa_batch_id?: string | null
  interest_date?: string | null
  book_date?: string | null
  process_date?: string | null
  due_date?: string | null
  payment_date?: string | null
  invoice_date?: string | null
}
type TransactionStore = {
  error_if_duplicate_hash?: boolean
  apply_rules?: boolean
  fire_webhooks?: boolean
  group_title?: string | null
  transactions: TransactionSplitStore[]
}
type TransactionSplitUpdate = {
  transaction_journal_id?: string
  type?: TransactionTypeProperty
  date?: string
  amount?: string
  description?: string
  order?: number | null
  currency_id?: string | null
  currency_code?: string | null
  currency_symbol?: string
  currency_name?: string
  currency_decimal_places?: number
  foreign_amount?: string | null
  foreign_currency_id?: string | null
  foreign_currency_code?: string | null
  foreign_currency_symbol?: string | null
  foreign_currency_decimal_places?: number | null
  budget_id?: string | null
  budget_name?: string | null
  category_id?: string | null
  category_name?: string | null
  source_id?: string | null
  source_name?: string | null
  source_iban?: string | null
  destination_id?: string | null
  destination_name?: string | null
  destination_iban?: string | null
  reconciled?: boolean
  bill_id?: string | null
  bill_name?: string | null
  tags?: string[] | null
  notes?: string | null
  internal_reference?: string | null
  external_id?: string | null
  external_url?: string | null
  sepa_cc?: string | null
  sepa_ct_op?: string | null
  sepa_ct_id?: string | null
  sepa_db?: string | null
  sepa_country?: string | null
  sepa_ep?: string | null
  sepa_ci?: string | null
  sepa_batch_id?: string | null
  interest_date?: string | null
  book_date?: string | null
  process_date?: string | null
  due_date?: string | null
  payment_date?: string | null
  invoice_date?: string | null
}
type TransactionUpdate = {
  apply_rules?: boolean
  fire_webhooks?: boolean
  group_title?: string | null
  transactions?: TransactionSplitUpdate[]
}
type UserGroupReadRole =
  | 'ro'
  | 'mng_trx'
  | 'mng_meta'
  | 'read_budgets'
  | 'read_piggies'
  | 'read_subscriptions'
  | 'read_rules'
  | 'read_recurring'
  | 'read_webhooks'
  | 'read_currencies'
  | 'mng_budgets'
  | 'mng_piggies'
  | 'mng_subscriptions'
  | 'mng_rules'
  | 'mng_recurring'
  | 'mng_webhooks'
  | 'mng_currencies'
  | 'view_reports'
  | 'view_memberships'
  | 'full'
  | 'owner'
type UserGroupReadMembers = {
  user_id?: string
  user_email?: string
  you?: boolean
  roles?: UserGroupReadRole[]
}
type UserGroupReadAttributes = {
  created_at?: string
  updated_at?: string
  in_use?: boolean
  can_see_members?: boolean
  title?: string
  primary_currency_id?: string
  primary_currency_code?: string
  primary_currency_symbol?: string
  primary_currency_decimal_places?: number
  members?: UserGroupReadMembers[]
}
type UserGroupRead = {
  type: string
  id: string
  attributes: UserGroupReadAttributes
  links: ObjectLink
}
type UserGroupArray = { data: UserGroupRead[]; meta: Meta; links: PageLink }
type UserGroupSingle = { data: UserGroupRead }
type UserGroupUpdate = {
  title: string
  primary_currency_id?: string
  primary_currency_code?: string
}
type AccountSearchFieldFilter = 'all' | 'iban' | 'name' | 'number' | 'id'
type BasicSummaryEntry = {
  key?: string
  title?: string
  monetary_value?: number
  currency_id?: string
  currency_code?: string
  currency_symbol?: string
  currency_decimal_places?: number
  no_available_budgets?: boolean
  value_parsed?: string
  sub_title?: string
}
type BasicSummary = { [key: string]: BasicSummaryEntry }
type SystemInfo = {
  data?: {
    version?: string
    api_version?: string
    php_version?: string
    os?: string
    driver?: string
  }
}
type UserBlockedCodeProperty = 'email_changed' | null
type UserRoleProperty = 'owner' | 'demo' | null
type User = {
  created_at?: string
  updated_at?: string
  email: string
  blocked?: boolean
  blocked_code?: UserBlockedCodeProperty
  role?: UserRoleProperty
}
type UserRead = { type: string; id: string; attributes: User; links: ObjectLink }
type UserSingle = { data: UserRead }
type ReleaseNotes = {
  version?: string
  release_notes?: string | null
  release_notes_markdown?: string | null
}
type ConfigValueFilter =
  | 'configuration.is_demo_site'
  | 'configuration.permission_update_check'
  | 'configuration.last_update_check'
  | 'configuration.single_user_mode'
  | 'firefly.version'
  | 'firefly.default_location'
  | 'firefly.account_to_transaction'
  | 'firefly.allowed_opposing_types'
  | 'firefly.accountRoles'
  | 'firefly.valid_liabilities'
  | 'firefly.interest_periods'
  | 'firefly.enable_external_map'
  | 'firefly.expected_source_types'
  | 'app.timezone'
  | 'firefly.bill_periods'
  | 'firefly.credit_card_types'
  | 'firefly.languages'
  | 'firefly.valid_view_ranges'
  | 'cer.enabled'
  | 'firefly.preselected_accounts'
  | 'firefly.rule-actions'
  | 'firefly.context-rule-actions'
  | 'search.operators'
  | 'webhook.triggers'
  | 'webhook.responses'
  | 'webhook.deliveries'
type StringArrayItem = string
type PolymorphicProperty = boolean | string | { [key: string]: unknown } | StringArrayItem[]
type Configuration = { title: ConfigValueFilter; value: PolymorphicProperty; editable: boolean }
type ConfigurationArray = Configuration[]
type ConfigurationSingle = { data: Configuration }
type ConfigValueUpdateFilter =
  | 'configuration.is_demo_site'
  | 'configuration.permission_update_check'
  | 'configuration.last_update_check'
  | 'configuration.single_user_mode'
  | 'configuration.enable_exchange_rates'
  | 'configuration.use_running_balance'
  | 'configuration.enable_external_map'
  | 'configuration.enable_external_rates'
  | 'configuration.allow_webhooks'
  | 'configuration.valid_url_protocols'
type ConfigurationUpdate = { value: PolymorphicProperty }
type CronResultRow = {
  job_fired?: boolean | null
  job_succeeded?: boolean | null
  job_errored?: boolean | null
  message?: string | null
  user?: string
}
type CronResult = {
  recurring_transactions?: CronResultRow[]
  auto_budgets?: CronResultRow[]
  exchange_rates?: CronResultRow[]
  bill_notifications?: CronResultRow[]
  webhooks?: CronResultRow[]
}
type UserArray = { data: UserRead[]; meta: Meta; links: PageLink }
type Preference = {
  created_at?: string
  updated_at?: string
  name: string
  data: PolymorphicProperty
}
type PreferenceRead = { type: string; id: string; attributes: Preference }
type PreferenceArray = { data: PreferenceRead[]; meta: Meta; links: PageLink }
type PreferenceSingle = { data: PreferenceRead }
type PreferenceUpdate = { data: PolymorphicProperty }
type WebhookMessage = {
  created_at?: string
  updated_at?: string
  sent?: boolean
  errored?: boolean
  webhook_id?: string
  uuid?: string
  message?: string | null
}
type WebhookMessageRead = { type: string; id: string; attributes: WebhookMessage }
type WebhookMessageArray = { data: WebhookMessageRead[]; meta: Meta }
type WebhookMessageSingle = { data: WebhookMessageRead }
type WebhookAttempt = {
  created_at?: string
  updated_at?: string
  webhook_message_id?: string
  status_code?: number | null
  logs?: string | null
  response?: string | null
}
type WebhookAttemptRead = { type: string; id: string; attributes: WebhookAttempt }
type WebhookAttemptArray = { data: WebhookAttemptRead[]; meta: Meta }
type WebhookAttemptSingle = { data: WebhookAttemptRead }
type WebhookTrigger =
  | 'ANY'
  | 'STORE_TRANSACTION'
  | 'UPDATE_TRANSACTION'
  | 'DESTROY_TRANSACTION'
  | 'STORE_BUDGET'
  | 'UPDATE_BUDGET'
  | 'DESTROY_BUDGET'
  | 'STORE_UPDATE_BUDGET_LIMIT'
type WebhookTriggerArray = WebhookTrigger[]
type WebhookResponse = 'TRANSACTIONS' | 'ACCOUNTS' | 'BUDGET' | 'RELEVANT' | 'NONE'
type WebhookResponseArray = WebhookResponse[]
type WebhookDelivery = 'JSON'
type WebhookDeliveryArray = WebhookDelivery[]
type WebhookProperties = {
  created_at?: string
  updated_at?: string
  active?: boolean
  title: string
  secret?: string
  triggers?: WebhookTriggerArray
  responses?: WebhookResponseArray
  deliveries?: WebhookDeliveryArray
  url: string
}
type WebhookRead = { type: string; id: string; attributes: WebhookProperties; links: ObjectLink }
type WebhookArray = { data: WebhookRead[]; meta: Meta; links: PageLink }
type WebhookStore = {
  active?: boolean
  title: string
  triggers?: WebhookTriggerArray
  responses?: WebhookResponseArray
  deliveries?: WebhookDeliveryArray
  url: string
}
type WebhookSingle = { data: WebhookRead }
type WebhookUpdate = {
  active?: boolean
  title?: string
  secret?: string
  triggers?: WebhookTriggerArray
  responses?: WebhookResponseArray
  deliveries?: WebhookDeliveryArray
  url?: string
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/v1/autocomplete/accounts': {
      $get:
        | {
            input: {
              query: { query?: string; limit?: unknown; date?: string; types?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: AutocompleteAccountArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { query?: string; limit?: unknown; date?: string; types?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: { query?: string; limit?: unknown; date?: string; types?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: { query?: string; limit?: unknown; date?: string; types?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: { query?: string; limit?: unknown; date?: string; types?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: {
              query: { query?: string; limit?: unknown; date?: string; types?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/autocomplete/bills': {
      $get:
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: AutocompleteBillArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/autocomplete/budgets': {
      $get:
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: AutocompleteBudgetArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/autocomplete/categories': {
      $get:
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: AutocompleteCategoryArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/autocomplete/currencies': {
      $get:
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: AutocompleteCurrencyArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/autocomplete/object-groups': {
      $get:
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: AutocompleteObjectGroupArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/autocomplete/piggy-banks': {
      $get:
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: AutocompletePiggyBalanceArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/autocomplete/recurring': {
      $get:
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: AutocompleteRecurrenceArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/autocomplete/rule-groups': {
      $get:
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: AutocompleteRuleGroupArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/autocomplete/rules': {
      $get:
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: AutocompleteRuleArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/autocomplete/subscriptions': {
      $get:
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: AutocompleteBillArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/autocomplete/tags': {
      $get:
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: AutocompleteTagArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/autocomplete/transaction-types': {
      $get:
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: AutocompleteTransactionTypeArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/autocomplete/transactions': {
      $get:
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: AutocompleteTransactionArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/autocomplete/transactions-with-meta': {
      $get:
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: AutocompleteTransactionWithMetaArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { query?: string; limit?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/chart/account/overview': {
      $get:
        | {
            input: {
              query: {
                start: string
                end: string
                period?: '1D' | '1W' | '1M' | '3M' | '6M' | '1Y'
                preselected?: 'empty' | 'all' | 'assets' | 'liabilities'
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: ChartLine
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                start: string
                end: string
                period?: '1D' | '1W' | '1M' | '3M' | '6M' | '1Y'
                preselected?: 'empty' | 'all' | 'assets' | 'liabilities'
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                start: string
                end: string
                period?: '1D' | '1W' | '1M' | '3M' | '6M' | '1Y'
                preselected?: 'empty' | 'all' | 'assets' | 'liabilities'
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                start: string
                end: string
                period?: '1D' | '1W' | '1M' | '3M' | '6M' | '1Y'
                preselected?: 'empty' | 'all' | 'assets' | 'liabilities'
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                start: string
                end: string
                period?: '1D' | '1W' | '1M' | '3M' | '6M' | '1Y'
                preselected?: 'empty' | 'all' | 'assets' | 'liabilities'
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: {
              query: {
                start: string
                end: string
                period?: '1D' | '1W' | '1M' | '3M' | '6M' | '1Y'
                preselected?: 'empty' | 'all' | 'assets' | 'liabilities'
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/chart/balance/balance': {
      $get:
        | {
            input: {
              query: {
                start: string
                end: string
                period?: '1D' | '1W' | '1M' | '3M' | '6M' | '1Y'
                preselected?: 'empty' | 'all' | 'assets' | 'liabilities'
                'accounts[]'?: unknown
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: ChartLine
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                start: string
                end: string
                period?: '1D' | '1W' | '1M' | '3M' | '6M' | '1Y'
                preselected?: 'empty' | 'all' | 'assets' | 'liabilities'
                'accounts[]'?: unknown
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                start: string
                end: string
                period?: '1D' | '1W' | '1M' | '3M' | '6M' | '1Y'
                preselected?: 'empty' | 'all' | 'assets' | 'liabilities'
                'accounts[]'?: unknown
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                start: string
                end: string
                period?: '1D' | '1W' | '1M' | '3M' | '6M' | '1Y'
                preselected?: 'empty' | 'all' | 'assets' | 'liabilities'
                'accounts[]'?: unknown
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                start: string
                end: string
                period?: '1D' | '1W' | '1M' | '3M' | '6M' | '1Y'
                preselected?: 'empty' | 'all' | 'assets' | 'liabilities'
                'accounts[]'?: unknown
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: {
              query: {
                start: string
                end: string
                period?: '1D' | '1W' | '1M' | '3M' | '6M' | '1Y'
                preselected?: 'empty' | 'all' | 'assets' | 'liabilities'
                'accounts[]'?: unknown
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/chart/budget/overview': {
      $get:
        | {
            input: { query: { start: string; end: string } } & { header: { 'X-Trace-Id'?: string } }
            output: ChartLine
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { start: string; end: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { start: string; end: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { start: string; end: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { start: string; end: string } } & { header: { 'X-Trace-Id'?: string } }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { start: string; end: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/chart/budget/overview-with-limits': {
      $get:
        | {
            input: { query: { start: string; end: string } } & { header: { 'X-Trace-Id'?: string } }
            output: ChartLine
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { start: string; end: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { start: string; end: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { start: string; end: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { start: string; end: string } } & { header: { 'X-Trace-Id'?: string } }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { start: string; end: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/chart/category/overview': {
      $get:
        | {
            input: { query: { start: string; end: string } } & { header: { 'X-Trace-Id'?: string } }
            output: ChartLine
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { start: string; end: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { start: string; end: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { start: string; end: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { start: string; end: string } } & { header: { 'X-Trace-Id'?: string } }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { start: string; end: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/data/bulk/transactions': {
      $post:
        | {
            input: { query: { query: string } } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { query: { query: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { query: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { query: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { query: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/data/destroy': {
      $delete:
        | {
            input: { query: { objects: DataDestroyObject; unused?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { query: { objects: DataDestroyObject; unused?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { objects: DataDestroyObject; unused?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { objects: DataDestroyObject; unused?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { objects: DataDestroyObject; unused?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/data/export/accounts': {
      $get:
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/data/export/bills': {
      $get:
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/data/export/subscriptions': {
      $get:
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/data/export/budgets': {
      $get:
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/data/export/categories': {
      $get:
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/data/export/piggy-banks': {
      $get:
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/data/export/recurring': {
      $get:
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/data/export/rules': {
      $get:
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/data/export/tags': {
      $get:
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { type?: ExportFileFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/data/export/transactions': {
      $get:
        | {
            input: {
              query: { start: string; end: string; accounts?: string; type?: ExportFileFilter }
            } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              query: { start: string; end: string; accounts?: string; type?: ExportFileFilter }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: { start: string; end: string; accounts?: string; type?: ExportFileFilter }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: { start: string; end: string; accounts?: string; type?: ExportFileFilter }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: { start: string; end: string; accounts?: string; type?: ExportFileFilter }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/data/purge': {
      $delete:
        | {
            input: { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/insight/expense/expense': {
      $get:
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InsightGroup
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/insight/expense/asset': {
      $get:
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InsightGroup
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/insight/income/revenue': {
      $get:
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InsightGroup
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/insight/income/asset': {
      $get:
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InsightGroup
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/insight/transfer/asset': {
      $get:
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InsightTransfer
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/insight/expense/bill': {
      $get:
        | {
            input: {
              query: { start: string; end: string; 'bills[]'?: unknown; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InsightGroup
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { start: string; end: string; 'bills[]'?: unknown; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: { start: string; end: string; 'bills[]'?: unknown; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: { start: string; end: string; 'bills[]'?: unknown; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: { start: string; end: string; 'bills[]'?: unknown; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: {
              query: { start: string; end: string; 'bills[]'?: unknown; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/insight/expense/no-bill': {
      $get:
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InsightTotal
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/insight/expense/budget': {
      $get:
        | {
            input: {
              query: { start: string; end: string; 'budgets[]'?: unknown; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InsightGroup
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { start: string; end: string; 'budgets[]'?: unknown; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: { start: string; end: string; 'budgets[]'?: unknown; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: { start: string; end: string; 'budgets[]'?: unknown; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: { start: string; end: string; 'budgets[]'?: unknown; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: {
              query: { start: string; end: string; 'budgets[]'?: unknown; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/insight/expense/no-budget': {
      $get:
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InsightTotal
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/insight/expense/category': {
      $get:
        | {
            input: {
              query: {
                start: string
                end: string
                'categories[]'?: unknown
                'accounts[]'?: unknown
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InsightGroup
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                start: string
                end: string
                'categories[]'?: unknown
                'accounts[]'?: unknown
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                start: string
                end: string
                'categories[]'?: unknown
                'accounts[]'?: unknown
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                start: string
                end: string
                'categories[]'?: unknown
                'accounts[]'?: unknown
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                start: string
                end: string
                'categories[]'?: unknown
                'accounts[]'?: unknown
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: {
              query: {
                start: string
                end: string
                'categories[]'?: unknown
                'accounts[]'?: unknown
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/insight/expense/no-category': {
      $get:
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InsightTotal
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/insight/income/category': {
      $get:
        | {
            input: {
              query: {
                start: string
                end: string
                'categories[]'?: unknown
                'accounts[]'?: unknown
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InsightGroup
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                start: string
                end: string
                'categories[]'?: unknown
                'accounts[]'?: unknown
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                start: string
                end: string
                'categories[]'?: unknown
                'accounts[]'?: unknown
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                start: string
                end: string
                'categories[]'?: unknown
                'accounts[]'?: unknown
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                start: string
                end: string
                'categories[]'?: unknown
                'accounts[]'?: unknown
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: {
              query: {
                start: string
                end: string
                'categories[]'?: unknown
                'accounts[]'?: unknown
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/insight/income/no-category': {
      $get:
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InsightTotal
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/insight/transfer/category': {
      $get:
        | {
            input: {
              query: {
                start: string
                end: string
                'categories[]'?: unknown
                'accounts[]'?: unknown
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InsightGroup
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                start: string
                end: string
                'categories[]'?: unknown
                'accounts[]'?: unknown
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                start: string
                end: string
                'categories[]'?: unknown
                'accounts[]'?: unknown
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                start: string
                end: string
                'categories[]'?: unknown
                'accounts[]'?: unknown
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                start: string
                end: string
                'categories[]'?: unknown
                'accounts[]'?: unknown
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: {
              query: {
                start: string
                end: string
                'categories[]'?: unknown
                'accounts[]'?: unknown
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/insight/transfer/no-category': {
      $get:
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InsightTotal
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/insight/expense/tag': {
      $get:
        | {
            input: {
              query: { start: string; end: string; 'tags[]'?: unknown; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InsightGroup
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { start: string; end: string; 'tags[]'?: unknown; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: { start: string; end: string; 'tags[]'?: unknown; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: { start: string; end: string; 'tags[]'?: unknown; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: { start: string; end: string; 'tags[]'?: unknown; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: {
              query: { start: string; end: string; 'tags[]'?: unknown; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/insight/expense/no-tag': {
      $get:
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InsightTotal
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/insight/income/tag': {
      $get:
        | {
            input: {
              query: { start: string; end: string; 'tags[]'?: unknown; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InsightGroup
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { start: string; end: string; 'tags[]'?: unknown; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: { start: string; end: string; 'tags[]'?: unknown; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: { start: string; end: string; 'tags[]'?: unknown; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: { start: string; end: string; 'tags[]'?: unknown; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: {
              query: { start: string; end: string; 'tags[]'?: unknown; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/insight/income/no-tag': {
      $get:
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InsightTotal
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/insight/transfer/tag': {
      $get:
        | {
            input: {
              query: { start: string; end: string; 'tags[]'?: unknown; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InsightGroup
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { start: string; end: string; 'tags[]'?: unknown; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: { start: string; end: string; 'tags[]'?: unknown; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: { start: string; end: string; 'tags[]'?: unknown; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: { start: string; end: string; 'tags[]'?: unknown; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: {
              query: { start: string; end: string; 'tags[]'?: unknown; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/insight/transfer/no-tag': {
      $get:
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InsightTotal
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/insight/expense/total': {
      $get:
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InsightTotal
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/insight/income/total': {
      $get:
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InsightTotal
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/insight/transfer/total': {
      $get:
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InsightTotal
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { start: string; end: string; 'accounts[]'?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/accounts/:id/transactions': {
      $get:
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: TransactionArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/accounts/:id/attachments': {
      $get:
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: AttachmentArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/accounts/:id/piggy-banks': {
      $get:
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: PiggyBankArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/accounts': {
      $get:
        | {
            input: {
              query: {
                limit?: unknown
                page?: unknown
                active?: string
                start?: string
                end?: string
                date?: string
                type?: AccountTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: AccountArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                limit?: unknown
                page?: unknown
                active?: string
                start?: string
                end?: string
                date?: string
                type?: AccountTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                limit?: unknown
                page?: unknown
                active?: string
                start?: string
                end?: string
                date?: string
                type?: AccountTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                limit?: unknown
                page?: unknown
                active?: string
                start?: string
                end?: string
                date?: string
                type?: AccountTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                limit?: unknown
                page?: unknown
                active?: string
                start?: string
                end?: string
                date?: string
                type?: AccountTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: AccountStore } & {
              form: AccountStore
            }
            output: AccountSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: AccountStore } & {
              form: AccountStore
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: AccountStore } & {
              form: AccountStore
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: AccountStore } & {
              form: AccountStore
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: AccountStore } & {
              form: AccountStore
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: AccountStore } & {
              form: AccountStore
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/accounts/:id': {
      $get:
        | {
            input: { param: { id: string } } & {
              query: { start?: string; end?: string; date?: string }
            } & { header: { 'X-Trace-Id'?: string } }
            output: AccountSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & {
              query: { start?: string; end?: string; date?: string }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & {
              query: { start?: string; end?: string; date?: string }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & {
              query: { start?: string; end?: string; date?: string }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & {
              query: { start?: string; end?: string; date?: string }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: AccountUpdate
            } & { form: AccountUpdate }
            output: AccountSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: AccountUpdate
            } & { form: AccountUpdate }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: AccountUpdate
            } & { form: AccountUpdate }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: AccountUpdate
            } & { form: AccountUpdate }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: AccountUpdate
            } & { form: AccountUpdate }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: AccountUpdate
            } & { form: AccountUpdate }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/attachments': {
      $get:
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: AttachmentArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: AttachmentStore } & {
              form: AttachmentStore
            }
            output: AttachmentSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: AttachmentStore } & {
              form: AttachmentStore
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: AttachmentStore } & {
              form: AttachmentStore
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: AttachmentStore } & {
              form: AttachmentStore
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: AttachmentStore } & {
              form: AttachmentStore
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: AttachmentStore } & {
              form: AttachmentStore
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/attachments/:id': {
      $get:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: AttachmentSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: AttachmentUpdate
            } & { form: AttachmentUpdate }
            output: AttachmentSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: AttachmentUpdate
            } & { form: AttachmentUpdate }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: AttachmentUpdate
            } & { form: AttachmentUpdate }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: AttachmentUpdate
            } & { form: AttachmentUpdate }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: AttachmentUpdate
            } & { form: AttachmentUpdate }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: AttachmentUpdate
            } & { form: AttachmentUpdate }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/attachments/:id/download': {
      $get:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/attachments/:id/upload': {
      $post:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/available-budgets': {
      $get:
        | {
            input: { query: { limit?: unknown; page?: unknown; start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: AvailableBudgetArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; page?: unknown; start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { limit?: unknown; page?: unknown; start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { limit?: unknown; page?: unknown; start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { limit?: unknown; page?: unknown; start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/available-budgets/:id': {
      $get:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: AvailableBudgetSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/bills/:id/attachments': {
      $get:
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: AttachmentArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/bills/:id/rules': {
      $get:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: RuleArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/bills/:id/transactions': {
      $get:
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: TransactionArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/bills': {
      $get:
        | {
            input: { query: { limit?: unknown; page?: unknown; start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BillArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; page?: unknown; start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { limit?: unknown; page?: unknown; start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { limit?: unknown; page?: unknown; start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { limit?: unknown; page?: unknown; start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: BillStore } & { form: BillStore }
            output: BillSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: BillStore } & { form: BillStore }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: BillStore } & { form: BillStore }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: BillStore } & { form: BillStore }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: BillStore } & { form: BillStore }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: BillStore } & { form: BillStore }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/bills/:id': {
      $get:
        | {
            input: { param: { id: string } } & { query: { start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BillSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { query: { start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: BillUpdate
            } & { form: BillUpdate }
            output: BillSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: BillUpdate
            } & { form: BillUpdate }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: BillUpdate
            } & { form: BillUpdate }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: BillUpdate
            } & { form: BillUpdate }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: BillUpdate
            } & { form: BillUpdate }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: BillUpdate
            } & { form: BillUpdate }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/budgets/:id/limits/:limitId/transactions': {
      $get:
        | {
            input: { param: { id: string; limitId: string } } & {
              query: { limit?: unknown; page?: unknown; type?: TransactionTypeFilter }
            } & { header: { 'X-Trace-Id'?: string } }
            output: TransactionArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string; limitId: string } } & {
              query: { limit?: unknown; page?: unknown; type?: TransactionTypeFilter }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string; limitId: string } } & {
              query: { limit?: unknown; page?: unknown; type?: TransactionTypeFilter }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string; limitId: string } } & {
              query: { limit?: unknown; page?: unknown; type?: TransactionTypeFilter }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string; limitId: string } } & {
              query: { limit?: unknown; page?: unknown; type?: TransactionTypeFilter }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/budgets/:id/limits': {
      $get:
        | {
            input: { param: { id: string } } & { query: { start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BudgetLimitArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { query: { start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: BudgetLimitStore
            } & { form: BudgetLimitStore }
            output: BudgetLimitSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: BudgetLimitStore
            } & { form: BudgetLimitStore }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: BudgetLimitStore
            } & { form: BudgetLimitStore }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: BudgetLimitStore
            } & { form: BudgetLimitStore }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: BudgetLimitStore
            } & { form: BudgetLimitStore }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: BudgetLimitStore
            } & { form: BudgetLimitStore }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/budgets/:id/limits/:limitId': {
      $get:
        | {
            input: { param: { id: string; limitId: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BudgetLimitSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string; limitId: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string; limitId: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string; limitId: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string; limitId: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { id: string; limitId: string } } & {
              header: { 'X-Trace-Id'?: string }
            } & { json: BudgetLimitUpdate } & { form: BudgetLimitUpdate }
            output: BudgetLimitSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string; limitId: string } } & {
              header: { 'X-Trace-Id'?: string }
            } & { json: BudgetLimitUpdate } & { form: BudgetLimitUpdate }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string; limitId: string } } & {
              header: { 'X-Trace-Id'?: string }
            } & { json: BudgetLimitUpdate } & { form: BudgetLimitUpdate }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string; limitId: string } } & {
              header: { 'X-Trace-Id'?: string }
            } & { json: BudgetLimitUpdate } & { form: BudgetLimitUpdate }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string; limitId: string } } & {
              header: { 'X-Trace-Id'?: string }
            } & { json: BudgetLimitUpdate } & { form: BudgetLimitUpdate }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string; limitId: string } } & {
              header: { 'X-Trace-Id'?: string }
            } & { json: BudgetLimitUpdate } & { form: BudgetLimitUpdate }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { id: string; limitId: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string; limitId: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string; limitId: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string; limitId: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string; limitId: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/budget-limits': {
      $get:
        | {
            input: { query: { start: string; end: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BudgetLimitArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { start: string; end: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { start: string; end: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { start: string; end: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { start: string; end: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/budgets/:id/transactions': {
      $get:
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: TransactionArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/budgets/:id/attachments': {
      $get:
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: AttachmentArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/budgets/transactions-without-budget': {
      $get:
        | {
            input: { query: { limit?: unknown; page?: unknown; start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: TransactionArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; page?: unknown; start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { limit?: unknown; page?: unknown; start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { limit?: unknown; page?: unknown; start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { limit?: unknown; page?: unknown; start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { limit?: unknown; page?: unknown; start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/budgets': {
      $get:
        | {
            input: { query: { limit?: unknown; page?: unknown; start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BudgetArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; page?: unknown; start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { limit?: unknown; page?: unknown; start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { limit?: unknown; page?: unknown; start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { limit?: unknown; page?: unknown; start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: BudgetStore } & {
              form: BudgetStore
            }
            output: BudgetSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: BudgetStore } & {
              form: BudgetStore
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: BudgetStore } & {
              form: BudgetStore
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: BudgetStore } & {
              form: BudgetStore
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: BudgetStore } & {
              form: BudgetStore
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: BudgetStore } & {
              form: BudgetStore
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/budgets/:id': {
      $get:
        | {
            input: { param: { id: string } } & { query: { start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BudgetSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { query: { start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: BudgetUpdate
            } & { form: BudgetUpdate }
            output: BudgetSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: BudgetUpdate
            } & { form: BudgetUpdate }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: BudgetUpdate
            } & { form: BudgetUpdate }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: BudgetUpdate
            } & { form: BudgetUpdate }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: BudgetUpdate
            } & { form: BudgetUpdate }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: BudgetUpdate
            } & { form: BudgetUpdate }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/categories/:id/transactions': {
      $get:
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: TransactionArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/categories/:id/attachments': {
      $get:
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: AttachmentArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/categories': {
      $get:
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: CategoryArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: CategoryStore } & {
              form: CategoryStore
            }
            output: CategorySingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: CategoryStore } & {
              form: CategoryStore
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: CategoryStore } & {
              form: CategoryStore
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: CategoryStore } & {
              form: CategoryStore
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: CategoryStore } & {
              form: CategoryStore
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: CategoryStore } & {
              form: CategoryStore
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/categories/:id': {
      $get:
        | {
            input: { param: { id: string } } & { query: { start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: CategorySingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { query: { start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: CategoryUpdate
            } & { form: CategoryUpdate }
            output: CategorySingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: CategoryUpdate
            } & { form: CategoryUpdate }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: CategoryUpdate
            } & { form: CategoryUpdate }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: CategoryUpdate
            } & { form: CategoryUpdate }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: CategoryUpdate
            } & { form: CategoryUpdate }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: CategoryUpdate
            } & { form: CategoryUpdate }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/exchange-rates': {
      $get:
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: CurrencyExchangeRateArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: CurrencyExchangeRateStore } & {
              form: CurrencyExchangeRateStore
            }
            output: CurrencyExchangeRateSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: CurrencyExchangeRateStore } & {
              form: CurrencyExchangeRateStore
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: CurrencyExchangeRateStore } & {
              form: CurrencyExchangeRateStore
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: CurrencyExchangeRateStore } & {
              form: CurrencyExchangeRateStore
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: CurrencyExchangeRateStore } & {
              form: CurrencyExchangeRateStore
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: CurrencyExchangeRateStore } & {
              form: CurrencyExchangeRateStore
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/exchange-rates/:id': {
      $get:
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: CurrencyExchangeRateSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: CurrencyExchangeRateUpdate
            } & { form: CurrencyExchangeRateUpdate }
            output: CurrencyExchangeRateSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: CurrencyExchangeRateUpdate
            } & { form: CurrencyExchangeRateUpdate }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: CurrencyExchangeRateUpdate
            } & { form: CurrencyExchangeRateUpdate }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: CurrencyExchangeRateUpdate
            } & { form: CurrencyExchangeRateUpdate }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: CurrencyExchangeRateUpdate
            } & { form: CurrencyExchangeRateUpdate }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/exchange-rates/:from/:to': {
      $get:
        | {
            input: { param: { from: string; to: string } } & {
              query: { limit?: unknown; page?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: CurrencyExchangeRateArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { from: string; to: string } } & {
              query: { limit?: unknown; page?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { from: string; to: string } } & {
              query: { limit?: unknown; page?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { from: string; to: string } } & {
              query: { limit?: unknown; page?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { from: string; to: string } } & {
              query: { limit?: unknown; page?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { from: string; to: string } } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { from: string; to: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { from: string; to: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { from: string; to: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { from: string; to: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/exchange-rates/:from/:to/:date': {
      $get:
        | {
            input: { param: { from: string; to: string; date: string } } & {
              query: { limit?: unknown; page?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: CurrencyExchangeRateArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { from: string; to: string; date: string } } & {
              query: { limit?: unknown; page?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { from: string; to: string; date: string } } & {
              query: { limit?: unknown; page?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { from: string; to: string; date: string } } & {
              query: { limit?: unknown; page?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { from: string; to: string; date: string } } & {
              query: { limit?: unknown; page?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { from: string; to: string; date: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { from: string; to: string; date: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { from: string; to: string; date: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { from: string; to: string; date: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { from: string; to: string; date: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { from: string; to: string; date: string } } & {
              header: { 'X-Trace-Id'?: string }
            } & { json: CurrencyExchangeRateUpdateNoDate } & { form: CurrencyExchangeRateUpdate }
            output: CurrencyExchangeRateSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { from: string; to: string; date: string } } & {
              header: { 'X-Trace-Id'?: string }
            } & { json: CurrencyExchangeRateUpdateNoDate } & { form: CurrencyExchangeRateUpdate }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { from: string; to: string; date: string } } & {
              header: { 'X-Trace-Id'?: string }
            } & { json: CurrencyExchangeRateUpdateNoDate } & { form: CurrencyExchangeRateUpdate }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { from: string; to: string; date: string } } & {
              header: { 'X-Trace-Id'?: string }
            } & { json: CurrencyExchangeRateUpdateNoDate } & { form: CurrencyExchangeRateUpdate }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { from: string; to: string; date: string } } & {
              header: { 'X-Trace-Id'?: string }
            } & { json: CurrencyExchangeRateUpdateNoDate } & { form: CurrencyExchangeRateUpdate }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/exchange-rates/by-date/:date': {
      $post:
        | {
            input: { param: { date: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: CurrencyExchangeRateStoreByDate
            }
            output: CurrencyExchangeRateArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { date: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: CurrencyExchangeRateStoreByDate
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { date: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: CurrencyExchangeRateStoreByDate
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { date: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: CurrencyExchangeRateStoreByDate
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { date: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: CurrencyExchangeRateStoreByDate
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { date: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: CurrencyExchangeRateStoreByDate
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/exchange-rates/by-currencies/:from/:to': {
      $post:
        | {
            input: { param: { from: string; to: string } } & {
              header: { 'X-Trace-Id'?: string }
            } & { json: CurrencyExchangeRateStoreByPair }
            output: CurrencyExchangeRateArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { from: string; to: string } } & {
              header: { 'X-Trace-Id'?: string }
            } & { json: CurrencyExchangeRateStoreByPair }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { from: string; to: string } } & {
              header: { 'X-Trace-Id'?: string }
            } & { json: CurrencyExchangeRateStoreByPair }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { from: string; to: string } } & {
              header: { 'X-Trace-Id'?: string }
            } & { json: CurrencyExchangeRateStoreByPair }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { from: string; to: string } } & {
              header: { 'X-Trace-Id'?: string }
            } & { json: CurrencyExchangeRateStoreByPair }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { from: string; to: string } } & {
              header: { 'X-Trace-Id'?: string }
            } & { json: CurrencyExchangeRateStoreByPair }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/link-types/:id/transactions': {
      $get:
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: TransactionArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/link-types': {
      $get:
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: LinkTypeArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: LinkType } & { form: LinkType }
            output: LinkTypeSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: LinkType } & { form: LinkType }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: LinkType } & { form: LinkType }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: LinkType } & { form: LinkType }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: LinkType } & { form: LinkType }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: LinkType } & { form: LinkType }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/link-types/:id': {
      $get:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: LinkTypeSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: LinkTypeUpdate
            } & { form: LinkTypeUpdate }
            output: LinkTypeSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: LinkTypeUpdate
            } & { form: LinkTypeUpdate }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: LinkTypeUpdate
            } & { form: LinkTypeUpdate }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: LinkTypeUpdate
            } & { form: LinkTypeUpdate }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: LinkTypeUpdate
            } & { form: LinkTypeUpdate }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: LinkTypeUpdate
            } & { form: LinkTypeUpdate }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/transaction-links': {
      $get:
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: TransactionLinkArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: TransactionLinkStore } & {
              form: TransactionLinkStore
            }
            output: TransactionLinkSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: TransactionLinkStore } & {
              form: TransactionLinkStore
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: TransactionLinkStore } & {
              form: TransactionLinkStore
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: TransactionLinkStore } & {
              form: TransactionLinkStore
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: TransactionLinkStore } & {
              form: TransactionLinkStore
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: TransactionLinkStore } & {
              form: TransactionLinkStore
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/transaction-links/:id': {
      $get:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: TransactionLinkSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: TransactionLinkUpdate
            } & { form: TransactionLinkUpdate }
            output: TransactionLinkSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: TransactionLinkUpdate
            } & { form: TransactionLinkUpdate }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: TransactionLinkUpdate
            } & { form: TransactionLinkUpdate }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: TransactionLinkUpdate
            } & { form: TransactionLinkUpdate }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: TransactionLinkUpdate
            } & { form: TransactionLinkUpdate }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: TransactionLinkUpdate
            } & { form: TransactionLinkUpdate }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/object-groups/:id/piggy-banks': {
      $get:
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: PiggyBankArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/object-groups/:id/bills': {
      $get:
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BillArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/object-groups': {
      $get:
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: ObjectGroupArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/object-groups/:id': {
      $get:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: ObjectGroupSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: ObjectGroupUpdate
            } & { form: ObjectGroupUpdate }
            output: ObjectGroupSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: ObjectGroupUpdate
            } & { form: ObjectGroupUpdate }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: ObjectGroupUpdate
            } & { form: ObjectGroupUpdate }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: ObjectGroupUpdate
            } & { form: ObjectGroupUpdate }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: ObjectGroupUpdate
            } & { form: ObjectGroupUpdate }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: ObjectGroupUpdate
            } & { form: ObjectGroupUpdate }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/piggy-banks/:id/events': {
      $get:
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: PiggyBankEventArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/piggy-banks/:id/attachments': {
      $get:
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: AttachmentArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/piggy-banks/:id/accounts': {
      $get:
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: AccountArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/piggy-banks': {
      $get:
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: PiggyBankArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: PiggyBankStore } & {
              form: PiggyBankStore
            }
            output: PiggyBankSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: PiggyBankStore } & {
              form: PiggyBankStore
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: PiggyBankStore } & {
              form: PiggyBankStore
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: PiggyBankStore } & {
              form: PiggyBankStore
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: PiggyBankStore } & {
              form: PiggyBankStore
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: PiggyBankStore } & {
              form: PiggyBankStore
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/piggy-banks/:id': {
      $get:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: PiggyBankSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: PiggyBankUpdate
            } & { form: PiggyBankUpdate }
            output: PiggyBankSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: PiggyBankUpdate
            } & { form: PiggyBankUpdate }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: PiggyBankUpdate
            } & { form: PiggyBankUpdate }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: PiggyBankUpdate
            } & { form: PiggyBankUpdate }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: PiggyBankUpdate
            } & { form: PiggyBankUpdate }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: PiggyBankUpdate
            } & { form: PiggyBankUpdate }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/recurrences/:id/transactions': {
      $get:
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: TransactionArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/recurrences': {
      $get:
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: RecurrenceArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: RecurrenceStore } & {
              form: RecurrenceStore
            }
            output: RecurrenceSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: RecurrenceStore } & {
              form: RecurrenceStore
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: RecurrenceStore } & {
              form: RecurrenceStore
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: RecurrenceStore } & {
              form: RecurrenceStore
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: RecurrenceStore } & {
              form: RecurrenceStore
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: RecurrenceStore } & {
              form: RecurrenceStore
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/recurrences/:id': {
      $get:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: RecurrenceSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: RecurrenceUpdate
            } & { form: RecurrenceUpdate }
            output: RecurrenceSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: RecurrenceUpdate
            } & { form: RecurrenceUpdate }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: RecurrenceUpdate
            } & { form: RecurrenceUpdate }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: RecurrenceUpdate
            } & { form: RecurrenceUpdate }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: RecurrenceUpdate
            } & { form: RecurrenceUpdate }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: RecurrenceUpdate
            } & { form: RecurrenceUpdate }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/recurrences/:id/trigger': {
      $post:
        | {
            input: { param: { id: string } } & { query: { date: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: TransactionArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { date: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { date: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { date: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { query: { date: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/rule-groups/:id/rules': {
      $get:
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: RuleArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/rule-groups/:id/test': {
      $get:
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                search_limit?: unknown
                triggered_limit?: unknown
                'accounts[]'?: unknown
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: TransactionArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                search_limit?: unknown
                triggered_limit?: unknown
                'accounts[]'?: unknown
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                search_limit?: unknown
                triggered_limit?: unknown
                'accounts[]'?: unknown
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                search_limit?: unknown
                triggered_limit?: unknown
                'accounts[]'?: unknown
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                search_limit?: unknown
                triggered_limit?: unknown
                'accounts[]'?: unknown
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/rule-groups/:id/trigger': {
      $post:
        | {
            input: { param: { id: string } } & {
              query: { start?: string; end?: string; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string } } & {
              query: { start?: string; end?: string; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & {
              query: { start?: string; end?: string; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & {
              query: { start?: string; end?: string; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & {
              query: { start?: string; end?: string; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/rule-groups': {
      $get:
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: RuleGroupArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: RuleGroupStore } & {
              form: RuleGroupStore
            }
            output: RuleGroupSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: RuleGroupStore } & {
              form: RuleGroupStore
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: RuleGroupStore } & {
              form: RuleGroupStore
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: RuleGroupStore } & {
              form: RuleGroupStore
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: RuleGroupStore } & {
              form: RuleGroupStore
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: RuleGroupStore } & {
              form: RuleGroupStore
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/rule-groups/:id': {
      $get:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: RuleGroupSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: RuleGroupUpdate
            } & { form: RuleGroupUpdate }
            output: RuleGroupSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: RuleGroupUpdate
            } & { form: RuleGroupUpdate }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: RuleGroupUpdate
            } & { form: RuleGroupUpdate }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: RuleGroupUpdate
            } & { form: RuleGroupUpdate }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: RuleGroupUpdate
            } & { form: RuleGroupUpdate }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: RuleGroupUpdate
            } & { form: RuleGroupUpdate }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/rules/:id/test': {
      $get:
        | {
            input: { param: { id: string } } & {
              query: { start?: string; end?: string; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: TransactionArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & {
              query: { start?: string; end?: string; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & {
              query: { start?: string; end?: string; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & {
              query: { start?: string; end?: string; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & {
              query: { start?: string; end?: string; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/rules/:id/trigger': {
      $post:
        | {
            input: { param: { id: string } } & {
              query: { start?: string; end?: string; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string } } & {
              query: { start?: string; end?: string; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & {
              query: { start?: string; end?: string; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & {
              query: { start?: string; end?: string; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & {
              query: { start?: string; end?: string; 'accounts[]'?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/rules': {
      $get:
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: RuleArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: RuleStore } & { form: RuleStore }
            output: RuleSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: RuleStore } & { form: RuleStore }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: RuleStore } & { form: RuleStore }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: RuleStore } & { form: RuleStore }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: RuleStore } & { form: RuleStore }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: RuleStore } & { form: RuleStore }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/rules/:id': {
      $get:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: RuleSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: RuleUpdate
            } & { form: RuleUpdate }
            output: RuleSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: RuleUpdate
            } & { form: RuleUpdate }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: RuleUpdate
            } & { form: RuleUpdate }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: RuleUpdate
            } & { form: RuleUpdate }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: RuleUpdate
            } & { form: RuleUpdate }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: RuleUpdate
            } & { form: RuleUpdate }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/rules/validate-expression': {
      $get:
        | {
            input: { query: { expression: string } } & { header: { 'X-Trace-Id'?: string } }
            output: { valid?: boolean }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { expression: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { expression: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { expression: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { expression: string } } & { header: { 'X-Trace-Id'?: string } }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { expression: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/subscriptions/:id/attachments': {
      $get:
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: AttachmentArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/subscriptions/:id/rules': {
      $get:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: RuleArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/subscriptions/:id/transactions': {
      $get:
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: TransactionArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/subscriptions': {
      $get:
        | {
            input: { query: { limit?: unknown; page?: unknown; start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BillArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; page?: unknown; start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { limit?: unknown; page?: unknown; start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { limit?: unknown; page?: unknown; start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { limit?: unknown; page?: unknown; start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: BillStore } & { form: BillStore }
            output: BillSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: BillStore } & { form: BillStore }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: BillStore } & { form: BillStore }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: BillStore } & { form: BillStore }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: BillStore } & { form: BillStore }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: BillStore } & { form: BillStore }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/subscriptions/:id': {
      $get:
        | {
            input: { param: { id: string } } & { query: { start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BillSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { query: { start?: string; end?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: BillUpdate
            } & { form: BillUpdate }
            output: BillSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: BillUpdate
            } & { form: BillUpdate }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: BillUpdate
            } & { form: BillUpdate }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: BillUpdate
            } & { form: BillUpdate }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: BillUpdate
            } & { form: BillUpdate }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: BillUpdate
            } & { form: BillUpdate }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/tags/:tag/attachments': {
      $get:
        | {
            input: { param: { tag: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: AttachmentArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tag: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tag: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { tag: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tag: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/tags/:tag/transactions': {
      $get:
        | {
            input: { param: { tag: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: TransactionArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tag: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tag: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { tag: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tag: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/tags': {
      $get:
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: TagArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: TagModelStore } & {
              form: TagModelStore
            }
            output: TagSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: TagModelStore } & {
              form: TagModelStore
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: TagModelStore } & {
              form: TagModelStore
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: TagModelStore } & {
              form: TagModelStore
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: TagModelStore } & {
              form: TagModelStore
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: TagModelStore } & {
              form: TagModelStore
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/tags/:tag': {
      $get:
        | {
            input: { param: { tag: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: TagSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tag: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tag: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { tag: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tag: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { tag: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: TagModelUpdate
            } & { form: TagModelUpdate }
            output: TagSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tag: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: TagModelUpdate
            } & { form: TagModelUpdate }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tag: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: TagModelUpdate
            } & { form: TagModelUpdate }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { tag: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: TagModelUpdate
            } & { form: TagModelUpdate }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tag: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: TagModelUpdate
            } & { form: TagModelUpdate }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { tag: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: TagModelUpdate
            } & { form: TagModelUpdate }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { tag: string } } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { tag: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tag: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { tag: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tag: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/currencies/:code/accounts': {
      $get:
        | {
            input: { param: { code: string } } & {
              query: { limit?: unknown; page?: unknown; date?: string; type?: AccountTypeFilter }
            } & { header: { 'X-Trace-Id'?: string } }
            output: AccountArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { code: string } } & {
              query: { limit?: unknown; page?: unknown; date?: string; type?: AccountTypeFilter }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { code: string } } & {
              query: { limit?: unknown; page?: unknown; date?: string; type?: AccountTypeFilter }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { code: string } } & {
              query: { limit?: unknown; page?: unknown; date?: string; type?: AccountTypeFilter }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { code: string } } & {
              query: { limit?: unknown; page?: unknown; date?: string; type?: AccountTypeFilter }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/currencies/:code/available-budgets': {
      $get:
        | {
            input: { param: { code: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: AvailableBudgetArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { code: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { code: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { code: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { code: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/currencies/:code/bills': {
      $get:
        | {
            input: { param: { code: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BillArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { code: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { code: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { code: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { code: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/currencies/:code/budget-limits': {
      $get:
        | {
            input: { param: { code: string } } & {
              query: { limit?: unknown; page?: unknown; start?: string; end?: string }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BudgetLimitArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { code: string } } & {
              query: { limit?: unknown; page?: unknown; start?: string; end?: string }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { code: string } } & {
              query: { limit?: unknown; page?: unknown; start?: string; end?: string }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { code: string } } & {
              query: { limit?: unknown; page?: unknown; start?: string; end?: string }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { code: string } } & {
              query: { limit?: unknown; page?: unknown; start?: string; end?: string }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/currencies/:code/recurrences': {
      $get:
        | {
            input: { param: { code: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: RecurrenceArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { code: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { code: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { code: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { code: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/currencies/:code/rules': {
      $get:
        | {
            input: { param: { code: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: RuleArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { code: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { code: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { code: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { code: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/currencies/:code/transactions': {
      $get:
        | {
            input: { param: { code: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: TransactionArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { code: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { code: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { code: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { code: string } } & {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/currencies/:code/cer': {
      $get:
        | {
            input: { param: { code: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: CurrencyExchangeRateArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { code: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { code: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { code: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { code: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/currencies': {
      $get:
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: CurrencyArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: CurrencyStore } & {
              form: CurrencyStore
            }
            output: CurrencySingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: CurrencyStore } & {
              form: CurrencyStore
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: CurrencyStore } & {
              form: CurrencyStore
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: CurrencyStore } & {
              form: CurrencyStore
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: CurrencyStore } & {
              form: CurrencyStore
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: CurrencyStore } & {
              form: CurrencyStore
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/currencies/:code/enable': {
      $post:
        | {
            input: { param: { code: string } } & { header: { 'X-Trace-Id'?: string } }
            output: CurrencySingle
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { code: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { code: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { code: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { code: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/currencies/:code/disable': {
      $post:
        | {
            input: { param: { code: string } } & { header: { 'X-Trace-Id'?: string } }
            output: CurrencySingle
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { code: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { code: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { code: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { code: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { code: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/currencies/:code/primary': {
      $post:
        | {
            input: { param: { code: string } } & { header: { 'X-Trace-Id'?: string } }
            output: CurrencySingle
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { code: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { code: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { code: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { code: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/currencies/:code': {
      $get:
        | {
            input: { param: { code: string } } & { header: { 'X-Trace-Id'?: string } }
            output: CurrencySingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { code: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { code: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { code: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { code: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { code: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: CurrencyUpdate
            } & { form: CurrencyUpdate }
            output: CurrencySingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { code: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: CurrencyUpdate
            } & { form: CurrencyUpdate }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { code: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: CurrencyUpdate
            } & { form: CurrencyUpdate }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { code: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: CurrencyUpdate
            } & { form: CurrencyUpdate }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { code: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: CurrencyUpdate
            } & { form: CurrencyUpdate }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { code: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: CurrencyUpdate
            } & { form: CurrencyUpdate }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { code: string } } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { code: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { code: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { code: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { code: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/currencies/primary': {
      $get:
        | {
            input: { header: { 'X-Trace-Id'?: string } }
            output: CurrencySingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/currencies/default': {
      $get:
        | {
            input: { header: { 'X-Trace-Id'?: string } }
            output: CurrencySingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/transaction-journals/:id/links': {
      $get:
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: TransactionLinkArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/transaction-journals/:id': {
      $get:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: TransactionSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/transactions/:id/attachments': {
      $get:
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: AttachmentArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/transactions/:id/piggy-bank-events': {
      $get:
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: PiggyBankEventArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/transactions': {
      $get:
        | {
            input: {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: TransactionArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                limit?: unknown
                page?: unknown
                start?: string
                end?: string
                type?: TransactionTypeFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: TransactionStore } & {
              form: TransactionStore
            }
            output: TransactionSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: TransactionStore } & {
              form: TransactionStore
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: TransactionStore } & {
              form: TransactionStore
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: TransactionStore } & {
              form: TransactionStore
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: TransactionStore } & {
              form: TransactionStore
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: TransactionStore } & {
              form: TransactionStore
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/transactions/:id': {
      $get:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: TransactionSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: TransactionUpdate
            } & { form: TransactionUpdate }
            output: TransactionSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: TransactionUpdate
            } & { form: TransactionUpdate }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: TransactionUpdate
            } & { form: TransactionUpdate }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: TransactionUpdate
            } & { form: TransactionUpdate }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: TransactionUpdate
            } & { form: TransactionUpdate }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: TransactionUpdate
            } & { form: TransactionUpdate }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/user-groups': {
      $get:
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UserGroupArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/user-groups/:id': {
      $get:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UserGroupSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: UserGroupUpdate
            } & { form: UserGroupUpdate }
            output: UserGroupSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: UserGroupUpdate
            } & { form: UserGroupUpdate }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: UserGroupUpdate
            } & { form: UserGroupUpdate }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: UserGroupUpdate
            } & { form: UserGroupUpdate }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: UserGroupUpdate
            } & { form: UserGroupUpdate }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: UserGroupUpdate
            } & { form: UserGroupUpdate }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/search/accounts': {
      $get:
        | {
            input: {
              query: {
                limit?: unknown
                page?: unknown
                query: string
                type?: AccountTypeFilter
                field: AccountSearchFieldFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: AccountArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                limit?: unknown
                page?: unknown
                query: string
                type?: AccountTypeFilter
                field: AccountSearchFieldFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                limit?: unknown
                page?: unknown
                query: string
                type?: AccountTypeFilter
                field: AccountSearchFieldFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                limit?: unknown
                page?: unknown
                query: string
                type?: AccountTypeFilter
                field: AccountSearchFieldFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                limit?: unknown
                page?: unknown
                query: string
                type?: AccountTypeFilter
                field: AccountSearchFieldFilter
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/search/transactions': {
      $get:
        | {
            input: { query: { limit?: unknown; page?: unknown; query: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: TransactionArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; page?: unknown; query: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { limit?: unknown; page?: unknown; query: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { limit?: unknown; page?: unknown; query: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { limit?: unknown; page?: unknown; query: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/search/transactions/count': {
      $get:
        | {
            input: {
              query: {
                external_identifier?: string
                internal_reference?: string
                notes?: string
                description?: string
                include_deleted?: string
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: { count?: number }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                external_identifier?: string
                internal_reference?: string
                notes?: string
                description?: string
                include_deleted?: string
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                external_identifier?: string
                internal_reference?: string
                notes?: string
                description?: string
                include_deleted?: string
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                external_identifier?: string
                internal_reference?: string
                notes?: string
                description?: string
                include_deleted?: string
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                external_identifier?: string
                internal_reference?: string
                notes?: string
                description?: string
                include_deleted?: string
              }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/summary/basic': {
      $get:
        | {
            input: { query: { start: string; end: string; currency_code?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BasicSummary
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { start: string; end: string; currency_code?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { start: string; end: string; currency_code?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { start: string; end: string; currency_code?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { start: string; end: string; currency_code?: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/about': {
      $get:
        | {
            input: { header: { 'X-Trace-Id'?: string } }
            output: SystemInfo
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/about/user': {
      $get:
        | {
            input: { header: { 'X-Trace-Id'?: string } }
            output: UserSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/release-notes/:version': {
      $get:
        | {
            input: { param: { version: string } } & { header: { 'X-Trace-Id'?: string } }
            output: ReleaseNotes
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { version: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { version: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { version: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { version: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/batch/finish': {
      $post:
        | {
            input: { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/configuration': {
      $get:
        | {
            input: { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } }
            output: ConfigurationArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/configuration/:name': {
      $get:
        | {
            input: { param: { name: ConfigValueFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: ConfigurationSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: ConfigValueFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: ConfigValueFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { name: ConfigValueFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: ConfigValueFilter } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { name: ConfigValueUpdateFilter } } & {
              header: { 'X-Trace-Id'?: string }
            } & { json: ConfigurationUpdate } & { form: ConfigurationUpdate }
            output: ConfigurationSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: ConfigValueUpdateFilter } } & {
              header: { 'X-Trace-Id'?: string }
            } & { json: ConfigurationUpdate } & { form: ConfigurationUpdate }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: ConfigValueUpdateFilter } } & {
              header: { 'X-Trace-Id'?: string }
            } & { json: ConfigurationUpdate } & { form: ConfigurationUpdate }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { name: ConfigValueUpdateFilter } } & {
              header: { 'X-Trace-Id'?: string }
            } & { json: ConfigurationUpdate } & { form: ConfigurationUpdate }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: ConfigValueUpdateFilter } } & {
              header: { 'X-Trace-Id'?: string }
            } & { json: ConfigurationUpdate } & { form: ConfigurationUpdate }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { name: ConfigValueUpdateFilter } } & {
              header: { 'X-Trace-Id'?: string }
            } & { json: ConfigurationUpdate } & { form: ConfigurationUpdate }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/cron/:cliToken': {
      $get:
        | {
            input: { param: { cliToken: string } } & {
              query: { date?: string; force?: string }
            } & { header: { 'X-Trace-Id'?: string } }
            output: CronResult
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { cliToken: string } } & {
              query: { date?: string; force?: string }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { cliToken: string } } & {
              query: { date?: string; force?: string }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { cliToken: string } } & {
              query: { date?: string; force?: string }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { cliToken: string } } & {
              query: { date?: string; force?: string }
            } & { header: { 'X-Trace-Id'?: string } }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { cliToken: string } } & {
              query: { date?: string; force?: string }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/users': {
      $get:
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UserArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: User } & { form: User }
            output: UserSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: User } & { form: User }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: User } & { form: User }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: User } & { form: User }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: User } & { form: User }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: User } & { form: User }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/users/:id': {
      $get:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UserSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: User
            } & { form: User }
            output: UserSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: User
            } & { form: User }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: User
            } & { form: User }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: User
            } & { form: User }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: User
            } & { form: User }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: User
            } & { form: User }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/preferences': {
      $get:
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: PreferenceArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: Preference } & {
              form: Preference
            }
            output: PreferenceSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: Preference } & {
              form: Preference
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: Preference } & {
              form: Preference
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: Preference } & {
              form: Preference
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: Preference } & {
              form: Preference
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: Preference } & {
              form: Preference
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/preferences/:name': {
      $get:
        | {
            input: { param: { name: string } } & { header: { 'X-Trace-Id'?: string } }
            output: PreferenceSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { name: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { name: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: PreferenceUpdate
            } & { form: PreferenceUpdate }
            output: PreferenceSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: PreferenceUpdate
            } & { form: PreferenceUpdate }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: PreferenceUpdate
            } & { form: PreferenceUpdate }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { name: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: PreferenceUpdate
            } & { form: PreferenceUpdate }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: PreferenceUpdate
            } & { form: PreferenceUpdate }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { name: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: PreferenceUpdate
            } & { form: PreferenceUpdate }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/webhooks/:id/messages': {
      $get:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: WebhookMessageArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/webhooks/:id/messages/:messageId': {
      $get:
        | {
            input: { param: { id: string; messageId: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: WebhookMessageSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string; messageId: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string; messageId: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string; messageId: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string; messageId: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { id: string; messageId: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string; messageId: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string; messageId: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string; messageId: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string; messageId: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/webhooks/:id/messages/:messageId/attempts': {
      $get:
        | {
            input: { param: { id: string; messageId: unknown } } & {
              query: { limit?: unknown; page?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: WebhookAttemptArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string; messageId: unknown } } & {
              query: { limit?: unknown; page?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string; messageId: unknown } } & {
              query: { limit?: unknown; page?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string; messageId: unknown } } & {
              query: { limit?: unknown; page?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string; messageId: unknown } } & {
              query: { limit?: unknown; page?: unknown }
            } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/webhooks/:id/messages/:messageId/attempts/:attemptId': {
      $get:
        | {
            input: { param: { id: string; messageId: unknown; attemptId: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: WebhookAttemptSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string; messageId: unknown; attemptId: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string; messageId: unknown; attemptId: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string; messageId: unknown; attemptId: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string; messageId: unknown; attemptId: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { id: string; messageId: unknown; attemptId: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string; messageId: unknown; attemptId: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string; messageId: unknown; attemptId: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string; messageId: unknown; attemptId: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string; messageId: unknown; attemptId: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/webhooks/:id/submit': {
      $post:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/webhooks/:id/trigger-transaction/:transactionId': {
      $post:
        | {
            input: { param: { id: string; transactionId: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string; transactionId: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string; transactionId: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string; transactionId: string } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/webhooks': {
      $get:
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: WebhookArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { limit?: unknown; page?: unknown } } & {
              header: { 'X-Trace-Id'?: string }
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: WebhookStore } & {
              form: WebhookStore
            }
            output: WebhookSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: WebhookStore } & {
              form: WebhookStore
            }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: WebhookStore } & {
              form: WebhookStore
            }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: WebhookStore } & {
              form: WebhookStore
            }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: WebhookStore } & {
              form: WebhookStore
            }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Trace-Id'?: string } } & { json: WebhookStore } & {
              form: WebhookStore
            }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/webhooks/:id': {
      $get:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: WebhookSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: WebhookUpdate
            } & { form: WebhookUpdate }
            output: WebhookSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: WebhookUpdate
            } & { form: WebhookUpdate }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: WebhookUpdate
            } & { form: WebhookUpdate }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: WebhookUpdate
            } & { form: WebhookUpdate }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: WebhookUpdate
            } & { form: WebhookUpdate }
            output: ValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } } & {
              json: WebhookUpdate
            } & { form: WebhookUpdate }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: BadRequestResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: UnauthenticatedResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: NotFoundResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Trace-Id'?: string } }
            output: InternalExceptionResponse
            outputFormat: 'json'
            status: 500
          }
    }
  },
  '/'
>
export default routes
