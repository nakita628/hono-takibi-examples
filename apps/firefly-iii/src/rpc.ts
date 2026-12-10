import type { InferRequestType, ClientRequestOptions } from 'hono/client'
import { parseResponse } from 'hono/client'
import { client } from './client'

export async function getV1AutocompleteAccounts(
  args: InferRequestType<typeof client.v1.autocomplete.accounts.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.autocomplete.accounts.$get(args, options))
}

export async function getV1AutocompleteBills(
  args: InferRequestType<typeof client.v1.autocomplete.bills.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.autocomplete.bills.$get(args, options))
}

export async function getV1AutocompleteBudgets(
  args: InferRequestType<typeof client.v1.autocomplete.budgets.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.autocomplete.budgets.$get(args, options))
}

export async function getV1AutocompleteCategories(
  args: InferRequestType<typeof client.v1.autocomplete.categories.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.autocomplete.categories.$get(args, options))
}

export async function getV1AutocompleteCurrencies(
  args: InferRequestType<typeof client.v1.autocomplete.currencies.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.autocomplete.currencies.$get(args, options))
}

export async function getV1AutocompleteObjectGroups(
  args: InferRequestType<(typeof client.v1.autocomplete)['object-groups']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.autocomplete['object-groups'].$get(args, options))
}

export async function getV1AutocompletePiggyBanks(
  args: InferRequestType<(typeof client.v1.autocomplete)['piggy-banks']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.autocomplete['piggy-banks'].$get(args, options))
}

export async function getV1AutocompleteRecurring(
  args: InferRequestType<typeof client.v1.autocomplete.recurring.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.autocomplete.recurring.$get(args, options))
}

export async function getV1AutocompleteRuleGroups(
  args: InferRequestType<(typeof client.v1.autocomplete)['rule-groups']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.autocomplete['rule-groups'].$get(args, options))
}

export async function getV1AutocompleteRules(
  args: InferRequestType<typeof client.v1.autocomplete.rules.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.autocomplete.rules.$get(args, options))
}

export async function getV1AutocompleteSubscriptions(
  args: InferRequestType<typeof client.v1.autocomplete.subscriptions.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.autocomplete.subscriptions.$get(args, options))
}

export async function getV1AutocompleteTags(
  args: InferRequestType<typeof client.v1.autocomplete.tags.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.autocomplete.tags.$get(args, options))
}

export async function getV1AutocompleteTransactionTypes(
  args: InferRequestType<(typeof client.v1.autocomplete)['transaction-types']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.autocomplete['transaction-types'].$get(args, options))
}

export async function getV1AutocompleteTransactions(
  args: InferRequestType<typeof client.v1.autocomplete.transactions.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.autocomplete.transactions.$get(args, options))
}

export async function getV1AutocompleteTransactionsWithMeta(
  args: InferRequestType<(typeof client.v1.autocomplete)['transactions-with-meta']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.autocomplete['transactions-with-meta'].$get(args, options))
}

export async function getV1ChartAccountOverview(
  args: InferRequestType<typeof client.v1.chart.account.overview.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.chart.account.overview.$get(args, options))
}

export async function getV1ChartBalanceBalance(
  args: InferRequestType<typeof client.v1.chart.balance.balance.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.chart.balance.balance.$get(args, options))
}

export async function getV1ChartBudgetOverview(
  args: InferRequestType<typeof client.v1.chart.budget.overview.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.chart.budget.overview.$get(args, options))
}

export async function getV1ChartBudgetOverviewWithLimits(
  args: InferRequestType<(typeof client.v1.chart.budget)['overview-with-limits']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.chart.budget['overview-with-limits'].$get(args, options))
}

export async function getV1ChartCategoryOverview(
  args: InferRequestType<typeof client.v1.chart.category.overview.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.chart.category.overview.$get(args, options))
}

export async function postV1DataBulkTransactions(
  args: InferRequestType<typeof client.v1.data.bulk.transactions.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.data.bulk.transactions.$post(args, options))
}

export async function deleteV1DataDestroy(
  args: InferRequestType<typeof client.v1.data.destroy.$delete>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.data.destroy.$delete(args, options))
}

export async function getV1DataExportAccounts(
  args: InferRequestType<typeof client.v1.data.export.accounts.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.data.export.accounts.$get(args, options))
}

export async function getV1DataExportBills(
  args: InferRequestType<typeof client.v1.data.export.bills.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.data.export.bills.$get(args, options))
}

export async function getV1DataExportSubscriptions(
  args: InferRequestType<typeof client.v1.data.export.subscriptions.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.data.export.subscriptions.$get(args, options))
}

export async function getV1DataExportBudgets(
  args: InferRequestType<typeof client.v1.data.export.budgets.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.data.export.budgets.$get(args, options))
}

export async function getV1DataExportCategories(
  args: InferRequestType<typeof client.v1.data.export.categories.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.data.export.categories.$get(args, options))
}

export async function getV1DataExportPiggyBanks(
  args: InferRequestType<(typeof client.v1.data.export)['piggy-banks']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.data.export['piggy-banks'].$get(args, options))
}

export async function getV1DataExportRecurring(
  args: InferRequestType<typeof client.v1.data.export.recurring.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.data.export.recurring.$get(args, options))
}

export async function getV1DataExportRules(
  args: InferRequestType<typeof client.v1.data.export.rules.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.data.export.rules.$get(args, options))
}

export async function getV1DataExportTags(
  args: InferRequestType<typeof client.v1.data.export.tags.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.data.export.tags.$get(args, options))
}

export async function getV1DataExportTransactions(
  args: InferRequestType<typeof client.v1.data.export.transactions.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.data.export.transactions.$get(args, options))
}

export async function deleteV1DataPurge(
  args: InferRequestType<typeof client.v1.data.purge.$delete>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.data.purge.$delete(args, options))
}

export async function getV1InsightExpenseExpense(
  args: InferRequestType<typeof client.v1.insight.expense.expense.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.insight.expense.expense.$get(args, options))
}

export async function getV1InsightExpenseAsset(
  args: InferRequestType<typeof client.v1.insight.expense.asset.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.insight.expense.asset.$get(args, options))
}

export async function getV1InsightIncomeRevenue(
  args: InferRequestType<typeof client.v1.insight.income.revenue.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.insight.income.revenue.$get(args, options))
}

export async function getV1InsightIncomeAsset(
  args: InferRequestType<typeof client.v1.insight.income.asset.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.insight.income.asset.$get(args, options))
}

export async function getV1InsightTransferAsset(
  args: InferRequestType<typeof client.v1.insight.transfer.asset.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.insight.transfer.asset.$get(args, options))
}

export async function getV1InsightExpenseBill(
  args: InferRequestType<typeof client.v1.insight.expense.bill.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.insight.expense.bill.$get(args, options))
}

export async function getV1InsightExpenseNoBill(
  args: InferRequestType<(typeof client.v1.insight.expense)['no-bill']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.insight.expense['no-bill'].$get(args, options))
}

export async function getV1InsightExpenseBudget(
  args: InferRequestType<typeof client.v1.insight.expense.budget.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.insight.expense.budget.$get(args, options))
}

export async function getV1InsightExpenseNoBudget(
  args: InferRequestType<(typeof client.v1.insight.expense)['no-budget']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.insight.expense['no-budget'].$get(args, options))
}

export async function getV1InsightExpenseCategory(
  args: InferRequestType<typeof client.v1.insight.expense.category.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.insight.expense.category.$get(args, options))
}

export async function getV1InsightExpenseNoCategory(
  args: InferRequestType<(typeof client.v1.insight.expense)['no-category']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.insight.expense['no-category'].$get(args, options))
}

export async function getV1InsightIncomeCategory(
  args: InferRequestType<typeof client.v1.insight.income.category.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.insight.income.category.$get(args, options))
}

export async function getV1InsightIncomeNoCategory(
  args: InferRequestType<(typeof client.v1.insight.income)['no-category']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.insight.income['no-category'].$get(args, options))
}

export async function getV1InsightTransferCategory(
  args: InferRequestType<typeof client.v1.insight.transfer.category.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.insight.transfer.category.$get(args, options))
}

export async function getV1InsightTransferNoCategory(
  args: InferRequestType<(typeof client.v1.insight.transfer)['no-category']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.insight.transfer['no-category'].$get(args, options))
}

export async function getV1InsightExpenseTag(
  args: InferRequestType<typeof client.v1.insight.expense.tag.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.insight.expense.tag.$get(args, options))
}

export async function getV1InsightExpenseNoTag(
  args: InferRequestType<(typeof client.v1.insight.expense)['no-tag']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.insight.expense['no-tag'].$get(args, options))
}

export async function getV1InsightIncomeTag(
  args: InferRequestType<typeof client.v1.insight.income.tag.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.insight.income.tag.$get(args, options))
}

export async function getV1InsightIncomeNoTag(
  args: InferRequestType<(typeof client.v1.insight.income)['no-tag']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.insight.income['no-tag'].$get(args, options))
}

export async function getV1InsightTransferTag(
  args: InferRequestType<typeof client.v1.insight.transfer.tag.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.insight.transfer.tag.$get(args, options))
}

export async function getV1InsightTransferNoTag(
  args: InferRequestType<(typeof client.v1.insight.transfer)['no-tag']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.insight.transfer['no-tag'].$get(args, options))
}

export async function getV1InsightExpenseTotal(
  args: InferRequestType<typeof client.v1.insight.expense.total.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.insight.expense.total.$get(args, options))
}

export async function getV1InsightIncomeTotal(
  args: InferRequestType<typeof client.v1.insight.income.total.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.insight.income.total.$get(args, options))
}

export async function getV1InsightTransferTotal(
  args: InferRequestType<typeof client.v1.insight.transfer.total.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.insight.transfer.total.$get(args, options))
}

export async function getV1AccountsIdTransactions(
  args: InferRequestType<(typeof client.v1.accounts)[':id']['transactions']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.accounts[':id'].transactions.$get(args, options))
}

export async function getV1AccountsIdAttachments(
  args: InferRequestType<(typeof client.v1.accounts)[':id']['attachments']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.accounts[':id'].attachments.$get(args, options))
}

export async function getV1AccountsIdPiggyBanks(
  args: InferRequestType<(typeof client.v1.accounts)[':id']['piggy-banks']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.accounts[':id']['piggy-banks'].$get(args, options))
}

export async function getV1Accounts(
  args: InferRequestType<typeof client.v1.accounts.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.accounts.$get(args, options))
}

export async function postV1Accounts(
  args: InferRequestType<typeof client.v1.accounts.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.accounts.$post(args, options))
}

export async function getV1AccountsId(
  args: InferRequestType<(typeof client.v1.accounts)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.accounts[':id'].$get(args, options))
}

export async function putV1AccountsId(
  args: InferRequestType<(typeof client.v1.accounts)[':id']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.accounts[':id'].$put(args, options))
}

export async function deleteV1AccountsId(
  args: InferRequestType<(typeof client.v1.accounts)[':id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.accounts[':id'].$delete(args, options))
}

export async function getV1Attachments(
  args: InferRequestType<typeof client.v1.attachments.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.attachments.$get(args, options))
}

export async function postV1Attachments(
  args: InferRequestType<typeof client.v1.attachments.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.attachments.$post(args, options))
}

export async function getV1AttachmentsId(
  args: InferRequestType<(typeof client.v1.attachments)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.attachments[':id'].$get(args, options))
}

export async function putV1AttachmentsId(
  args: InferRequestType<(typeof client.v1.attachments)[':id']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.attachments[':id'].$put(args, options))
}

export async function deleteV1AttachmentsId(
  args: InferRequestType<(typeof client.v1.attachments)[':id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.attachments[':id'].$delete(args, options))
}

export async function getV1AttachmentsIdDownload(
  args: InferRequestType<(typeof client.v1.attachments)[':id']['download']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.attachments[':id'].download.$get(args, options))
}

export async function postV1AttachmentsIdUpload(
  args: InferRequestType<(typeof client.v1.attachments)[':id']['upload']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.attachments[':id'].upload.$post(args, options))
}

export async function getV1AvailableBudgets(
  args: InferRequestType<(typeof client.v1)['available-budgets']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['available-budgets'].$get(args, options))
}

export async function getV1AvailableBudgetsId(
  args: InferRequestType<(typeof client.v1)['available-budgets'][':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['available-budgets'][':id'].$get(args, options))
}

export async function getV1BillsIdAttachments(
  args: InferRequestType<(typeof client.v1.bills)[':id']['attachments']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.bills[':id'].attachments.$get(args, options))
}

export async function getV1BillsIdRules(
  args: InferRequestType<(typeof client.v1.bills)[':id']['rules']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.bills[':id'].rules.$get(args, options))
}

export async function getV1BillsIdTransactions(
  args: InferRequestType<(typeof client.v1.bills)[':id']['transactions']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.bills[':id'].transactions.$get(args, options))
}

export async function getV1Bills(
  args: InferRequestType<typeof client.v1.bills.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.bills.$get(args, options))
}

export async function postV1Bills(
  args: InferRequestType<typeof client.v1.bills.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.bills.$post(args, options))
}

export async function getV1BillsId(
  args: InferRequestType<(typeof client.v1.bills)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.bills[':id'].$get(args, options))
}

export async function putV1BillsId(
  args: InferRequestType<(typeof client.v1.bills)[':id']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.bills[':id'].$put(args, options))
}

export async function deleteV1BillsId(
  args: InferRequestType<(typeof client.v1.bills)[':id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.bills[':id'].$delete(args, options))
}

export async function getV1BudgetsIdLimitsLimitIdTransactions(
  args: InferRequestType<
    (typeof client.v1.budgets)[':id']['limits'][':limitId']['transactions']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.v1.budgets[':id'].limits[':limitId'].transactions.$get(args, options),
  )
}

export async function getV1BudgetsIdLimits(
  args: InferRequestType<(typeof client.v1.budgets)[':id']['limits']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.budgets[':id'].limits.$get(args, options))
}

export async function postV1BudgetsIdLimits(
  args: InferRequestType<(typeof client.v1.budgets)[':id']['limits']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.budgets[':id'].limits.$post(args, options))
}

export async function getV1BudgetsIdLimitsLimitId(
  args: InferRequestType<(typeof client.v1.budgets)[':id']['limits'][':limitId']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.budgets[':id'].limits[':limitId'].$get(args, options))
}

export async function putV1BudgetsIdLimitsLimitId(
  args: InferRequestType<(typeof client.v1.budgets)[':id']['limits'][':limitId']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.budgets[':id'].limits[':limitId'].$put(args, options))
}

export async function deleteV1BudgetsIdLimitsLimitId(
  args: InferRequestType<(typeof client.v1.budgets)[':id']['limits'][':limitId']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.budgets[':id'].limits[':limitId'].$delete(args, options))
}

export async function getV1BudgetLimits(
  args: InferRequestType<(typeof client.v1)['budget-limits']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['budget-limits'].$get(args, options))
}

export async function getV1BudgetsIdTransactions(
  args: InferRequestType<(typeof client.v1.budgets)[':id']['transactions']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.budgets[':id'].transactions.$get(args, options))
}

export async function getV1BudgetsIdAttachments(
  args: InferRequestType<(typeof client.v1.budgets)[':id']['attachments']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.budgets[':id'].attachments.$get(args, options))
}

export async function getV1BudgetsTransactionsWithoutBudget(
  args: InferRequestType<(typeof client.v1.budgets)['transactions-without-budget']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.budgets['transactions-without-budget'].$get(args, options))
}

export async function getV1Budgets(
  args: InferRequestType<typeof client.v1.budgets.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.budgets.$get(args, options))
}

export async function postV1Budgets(
  args: InferRequestType<typeof client.v1.budgets.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.budgets.$post(args, options))
}

export async function getV1BudgetsId(
  args: InferRequestType<(typeof client.v1.budgets)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.budgets[':id'].$get(args, options))
}

export async function putV1BudgetsId(
  args: InferRequestType<(typeof client.v1.budgets)[':id']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.budgets[':id'].$put(args, options))
}

export async function deleteV1BudgetsId(
  args: InferRequestType<(typeof client.v1.budgets)[':id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.budgets[':id'].$delete(args, options))
}

export async function getV1CategoriesIdTransactions(
  args: InferRequestType<(typeof client.v1.categories)[':id']['transactions']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.categories[':id'].transactions.$get(args, options))
}

export async function getV1CategoriesIdAttachments(
  args: InferRequestType<(typeof client.v1.categories)[':id']['attachments']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.categories[':id'].attachments.$get(args, options))
}

export async function getV1Categories(
  args: InferRequestType<typeof client.v1.categories.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.categories.$get(args, options))
}

export async function postV1Categories(
  args: InferRequestType<typeof client.v1.categories.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.categories.$post(args, options))
}

export async function getV1CategoriesId(
  args: InferRequestType<(typeof client.v1.categories)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.categories[':id'].$get(args, options))
}

export async function putV1CategoriesId(
  args: InferRequestType<(typeof client.v1.categories)[':id']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.categories[':id'].$put(args, options))
}

export async function deleteV1CategoriesId(
  args: InferRequestType<(typeof client.v1.categories)[':id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.categories[':id'].$delete(args, options))
}

export async function getV1ExchangeRates(
  args: InferRequestType<(typeof client.v1)['exchange-rates']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['exchange-rates'].$get(args, options))
}

export async function postV1ExchangeRates(
  args: InferRequestType<(typeof client.v1)['exchange-rates']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['exchange-rates'].$post(args, options))
}

export async function getV1ExchangeRatesId(
  args: InferRequestType<(typeof client.v1)['exchange-rates'][':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['exchange-rates'][':id'].$get(args, options))
}

export async function putV1ExchangeRatesId(
  args: InferRequestType<(typeof client.v1)['exchange-rates'][':id']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['exchange-rates'][':id'].$put(args, options))
}

export async function deleteV1ExchangeRatesId(
  args: InferRequestType<(typeof client.v1)['exchange-rates'][':id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['exchange-rates'][':id'].$delete(args, options))
}

export async function getV1ExchangeRatesFromTo(
  args: InferRequestType<(typeof client.v1)['exchange-rates'][':from'][':to']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['exchange-rates'][':from'][':to'].$get(args, options))
}

export async function deleteV1ExchangeRatesFromTo(
  args: InferRequestType<(typeof client.v1)['exchange-rates'][':from'][':to']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['exchange-rates'][':from'][':to'].$delete(args, options))
}

export async function getV1ExchangeRatesFromToDate(
  args: InferRequestType<(typeof client.v1)['exchange-rates'][':from'][':to'][':date']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.v1['exchange-rates'][':from'][':to'][':date'].$get(args, options),
  )
}

export async function putV1ExchangeRatesFromToDate(
  args: InferRequestType<(typeof client.v1)['exchange-rates'][':from'][':to'][':date']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.v1['exchange-rates'][':from'][':to'][':date'].$put(args, options),
  )
}

export async function deleteV1ExchangeRatesFromToDate(
  args: InferRequestType<(typeof client.v1)['exchange-rates'][':from'][':to'][':date']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.v1['exchange-rates'][':from'][':to'][':date'].$delete(args, options),
  )
}

export async function postV1ExchangeRatesByDateDate(
  args: InferRequestType<(typeof client.v1)['exchange-rates']['by-date'][':date']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['exchange-rates']['by-date'][':date'].$post(args, options))
}

export async function postV1ExchangeRatesByCurrenciesFromTo(
  args: InferRequestType<
    (typeof client.v1)['exchange-rates']['by-currencies'][':from'][':to']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.v1['exchange-rates']['by-currencies'][':from'][':to'].$post(args, options),
  )
}

export async function getV1LinkTypesIdTransactions(
  args: InferRequestType<(typeof client.v1)['link-types'][':id']['transactions']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['link-types'][':id'].transactions.$get(args, options))
}

export async function getV1LinkTypes(
  args: InferRequestType<(typeof client.v1)['link-types']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['link-types'].$get(args, options))
}

export async function postV1LinkTypes(
  args: InferRequestType<(typeof client.v1)['link-types']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['link-types'].$post(args, options))
}

export async function getV1LinkTypesId(
  args: InferRequestType<(typeof client.v1)['link-types'][':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['link-types'][':id'].$get(args, options))
}

export async function putV1LinkTypesId(
  args: InferRequestType<(typeof client.v1)['link-types'][':id']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['link-types'][':id'].$put(args, options))
}

export async function deleteV1LinkTypesId(
  args: InferRequestType<(typeof client.v1)['link-types'][':id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['link-types'][':id'].$delete(args, options))
}

export async function getV1TransactionLinks(
  args: InferRequestType<(typeof client.v1)['transaction-links']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['transaction-links'].$get(args, options))
}

export async function postV1TransactionLinks(
  args: InferRequestType<(typeof client.v1)['transaction-links']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['transaction-links'].$post(args, options))
}

export async function getV1TransactionLinksId(
  args: InferRequestType<(typeof client.v1)['transaction-links'][':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['transaction-links'][':id'].$get(args, options))
}

export async function putV1TransactionLinksId(
  args: InferRequestType<(typeof client.v1)['transaction-links'][':id']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['transaction-links'][':id'].$put(args, options))
}

export async function deleteV1TransactionLinksId(
  args: InferRequestType<(typeof client.v1)['transaction-links'][':id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['transaction-links'][':id'].$delete(args, options))
}

export async function getV1ObjectGroupsIdPiggyBanks(
  args: InferRequestType<(typeof client.v1)['object-groups'][':id']['piggy-banks']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['object-groups'][':id']['piggy-banks'].$get(args, options))
}

export async function getV1ObjectGroupsIdBills(
  args: InferRequestType<(typeof client.v1)['object-groups'][':id']['bills']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['object-groups'][':id'].bills.$get(args, options))
}

export async function getV1ObjectGroups(
  args: InferRequestType<(typeof client.v1)['object-groups']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['object-groups'].$get(args, options))
}

export async function getV1ObjectGroupsId(
  args: InferRequestType<(typeof client.v1)['object-groups'][':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['object-groups'][':id'].$get(args, options))
}

export async function putV1ObjectGroupsId(
  args: InferRequestType<(typeof client.v1)['object-groups'][':id']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['object-groups'][':id'].$put(args, options))
}

export async function deleteV1ObjectGroupsId(
  args: InferRequestType<(typeof client.v1)['object-groups'][':id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['object-groups'][':id'].$delete(args, options))
}

export async function getV1PiggyBanksIdEvents(
  args: InferRequestType<(typeof client.v1)['piggy-banks'][':id']['events']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['piggy-banks'][':id'].events.$get(args, options))
}

export async function getV1PiggyBanksIdAttachments(
  args: InferRequestType<(typeof client.v1)['piggy-banks'][':id']['attachments']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['piggy-banks'][':id'].attachments.$get(args, options))
}

export async function getV1PiggyBanksIdAccounts(
  args: InferRequestType<(typeof client.v1)['piggy-banks'][':id']['accounts']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['piggy-banks'][':id'].accounts.$get(args, options))
}

export async function getV1PiggyBanks(
  args: InferRequestType<(typeof client.v1)['piggy-banks']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['piggy-banks'].$get(args, options))
}

export async function postV1PiggyBanks(
  args: InferRequestType<(typeof client.v1)['piggy-banks']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['piggy-banks'].$post(args, options))
}

export async function getV1PiggyBanksId(
  args: InferRequestType<(typeof client.v1)['piggy-banks'][':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['piggy-banks'][':id'].$get(args, options))
}

export async function putV1PiggyBanksId(
  args: InferRequestType<(typeof client.v1)['piggy-banks'][':id']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['piggy-banks'][':id'].$put(args, options))
}

export async function deleteV1PiggyBanksId(
  args: InferRequestType<(typeof client.v1)['piggy-banks'][':id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['piggy-banks'][':id'].$delete(args, options))
}

export async function getV1RecurrencesIdTransactions(
  args: InferRequestType<(typeof client.v1.recurrences)[':id']['transactions']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.recurrences[':id'].transactions.$get(args, options))
}

export async function getV1Recurrences(
  args: InferRequestType<typeof client.v1.recurrences.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.recurrences.$get(args, options))
}

export async function postV1Recurrences(
  args: InferRequestType<typeof client.v1.recurrences.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.recurrences.$post(args, options))
}

export async function getV1RecurrencesId(
  args: InferRequestType<(typeof client.v1.recurrences)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.recurrences[':id'].$get(args, options))
}

export async function putV1RecurrencesId(
  args: InferRequestType<(typeof client.v1.recurrences)[':id']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.recurrences[':id'].$put(args, options))
}

export async function deleteV1RecurrencesId(
  args: InferRequestType<(typeof client.v1.recurrences)[':id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.recurrences[':id'].$delete(args, options))
}

export async function postV1RecurrencesIdTrigger(
  args: InferRequestType<(typeof client.v1.recurrences)[':id']['trigger']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.recurrences[':id'].trigger.$post(args, options))
}

export async function getV1RuleGroupsIdRules(
  args: InferRequestType<(typeof client.v1)['rule-groups'][':id']['rules']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['rule-groups'][':id'].rules.$get(args, options))
}

export async function getV1RuleGroupsIdTest(
  args: InferRequestType<(typeof client.v1)['rule-groups'][':id']['test']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['rule-groups'][':id'].test.$get(args, options))
}

export async function postV1RuleGroupsIdTrigger(
  args: InferRequestType<(typeof client.v1)['rule-groups'][':id']['trigger']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['rule-groups'][':id'].trigger.$post(args, options))
}

export async function getV1RuleGroups(
  args: InferRequestType<(typeof client.v1)['rule-groups']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['rule-groups'].$get(args, options))
}

export async function postV1RuleGroups(
  args: InferRequestType<(typeof client.v1)['rule-groups']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['rule-groups'].$post(args, options))
}

export async function getV1RuleGroupsId(
  args: InferRequestType<(typeof client.v1)['rule-groups'][':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['rule-groups'][':id'].$get(args, options))
}

export async function putV1RuleGroupsId(
  args: InferRequestType<(typeof client.v1)['rule-groups'][':id']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['rule-groups'][':id'].$put(args, options))
}

export async function deleteV1RuleGroupsId(
  args: InferRequestType<(typeof client.v1)['rule-groups'][':id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['rule-groups'][':id'].$delete(args, options))
}

export async function getV1RulesIdTest(
  args: InferRequestType<(typeof client.v1.rules)[':id']['test']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.rules[':id'].test.$get(args, options))
}

export async function postV1RulesIdTrigger(
  args: InferRequestType<(typeof client.v1.rules)[':id']['trigger']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.rules[':id'].trigger.$post(args, options))
}

export async function getV1Rules(
  args: InferRequestType<typeof client.v1.rules.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.rules.$get(args, options))
}

export async function postV1Rules(
  args: InferRequestType<typeof client.v1.rules.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.rules.$post(args, options))
}

export async function getV1RulesId(
  args: InferRequestType<(typeof client.v1.rules)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.rules[':id'].$get(args, options))
}

export async function putV1RulesId(
  args: InferRequestType<(typeof client.v1.rules)[':id']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.rules[':id'].$put(args, options))
}

export async function deleteV1RulesId(
  args: InferRequestType<(typeof client.v1.rules)[':id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.rules[':id'].$delete(args, options))
}

export async function getV1RulesValidateExpression(
  args: InferRequestType<(typeof client.v1.rules)['validate-expression']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.rules['validate-expression'].$get(args, options))
}

export async function getV1SubscriptionsIdAttachments(
  args: InferRequestType<(typeof client.v1.subscriptions)[':id']['attachments']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.subscriptions[':id'].attachments.$get(args, options))
}

export async function getV1SubscriptionsIdRules(
  args: InferRequestType<(typeof client.v1.subscriptions)[':id']['rules']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.subscriptions[':id'].rules.$get(args, options))
}

export async function getV1SubscriptionsIdTransactions(
  args: InferRequestType<(typeof client.v1.subscriptions)[':id']['transactions']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.subscriptions[':id'].transactions.$get(args, options))
}

export async function getV1Subscriptions(
  args: InferRequestType<typeof client.v1.subscriptions.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.subscriptions.$get(args, options))
}

export async function postV1Subscriptions(
  args: InferRequestType<typeof client.v1.subscriptions.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.subscriptions.$post(args, options))
}

export async function getV1SubscriptionsId(
  args: InferRequestType<(typeof client.v1.subscriptions)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.subscriptions[':id'].$get(args, options))
}

export async function putV1SubscriptionsId(
  args: InferRequestType<(typeof client.v1.subscriptions)[':id']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.subscriptions[':id'].$put(args, options))
}

export async function deleteV1SubscriptionsId(
  args: InferRequestType<(typeof client.v1.subscriptions)[':id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.subscriptions[':id'].$delete(args, options))
}

export async function getV1TagsTagAttachments(
  args: InferRequestType<(typeof client.v1.tags)[':tag']['attachments']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.tags[':tag'].attachments.$get(args, options))
}

export async function getV1TagsTagTransactions(
  args: InferRequestType<(typeof client.v1.tags)[':tag']['transactions']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.tags[':tag'].transactions.$get(args, options))
}

export async function getV1Tags(
  args: InferRequestType<typeof client.v1.tags.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.tags.$get(args, options))
}

export async function postV1Tags(
  args: InferRequestType<typeof client.v1.tags.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.tags.$post(args, options))
}

export async function getV1TagsTag(
  args: InferRequestType<(typeof client.v1.tags)[':tag']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.tags[':tag'].$get(args, options))
}

export async function putV1TagsTag(
  args: InferRequestType<(typeof client.v1.tags)[':tag']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.tags[':tag'].$put(args, options))
}

export async function deleteV1TagsTag(
  args: InferRequestType<(typeof client.v1.tags)[':tag']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.tags[':tag'].$delete(args, options))
}

export async function getV1CurrenciesCodeAccounts(
  args: InferRequestType<(typeof client.v1.currencies)[':code']['accounts']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.currencies[':code'].accounts.$get(args, options))
}

export async function getV1CurrenciesCodeAvailableBudgets(
  args: InferRequestType<(typeof client.v1.currencies)[':code']['available-budgets']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.currencies[':code']['available-budgets'].$get(args, options))
}

export async function getV1CurrenciesCodeBills(
  args: InferRequestType<(typeof client.v1.currencies)[':code']['bills']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.currencies[':code'].bills.$get(args, options))
}

export async function getV1CurrenciesCodeBudgetLimits(
  args: InferRequestType<(typeof client.v1.currencies)[':code']['budget-limits']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.currencies[':code']['budget-limits'].$get(args, options))
}

export async function getV1CurrenciesCodeRecurrences(
  args: InferRequestType<(typeof client.v1.currencies)[':code']['recurrences']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.currencies[':code'].recurrences.$get(args, options))
}

export async function getV1CurrenciesCodeRules(
  args: InferRequestType<(typeof client.v1.currencies)[':code']['rules']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.currencies[':code'].rules.$get(args, options))
}

export async function getV1CurrenciesCodeTransactions(
  args: InferRequestType<(typeof client.v1.currencies)[':code']['transactions']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.currencies[':code'].transactions.$get(args, options))
}

export async function getV1CurrenciesCodeCer(
  args: InferRequestType<(typeof client.v1.currencies)[':code']['cer']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.currencies[':code'].cer.$get(args, options))
}

export async function getV1Currencies(
  args: InferRequestType<typeof client.v1.currencies.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.currencies.$get(args, options))
}

export async function postV1Currencies(
  args: InferRequestType<typeof client.v1.currencies.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.currencies.$post(args, options))
}

export async function postV1CurrenciesCodeEnable(
  args: InferRequestType<(typeof client.v1.currencies)[':code']['enable']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.currencies[':code'].enable.$post(args, options))
}

export async function postV1CurrenciesCodeDisable(
  args: InferRequestType<(typeof client.v1.currencies)[':code']['disable']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.currencies[':code'].disable.$post(args, options))
}

export async function postV1CurrenciesCodePrimary(
  args: InferRequestType<(typeof client.v1.currencies)[':code']['primary']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.currencies[':code'].primary.$post(args, options))
}

export async function getV1CurrenciesCode(
  args: InferRequestType<(typeof client.v1.currencies)[':code']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.currencies[':code'].$get(args, options))
}

export async function putV1CurrenciesCode(
  args: InferRequestType<(typeof client.v1.currencies)[':code']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.currencies[':code'].$put(args, options))
}

export async function deleteV1CurrenciesCode(
  args: InferRequestType<(typeof client.v1.currencies)[':code']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.currencies[':code'].$delete(args, options))
}

export async function getV1CurrenciesPrimary(
  args: InferRequestType<typeof client.v1.currencies.primary.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.currencies.primary.$get(args, options))
}

export async function getV1CurrenciesDefault(
  args: InferRequestType<typeof client.v1.currencies.default.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.currencies.default.$get(args, options))
}

export async function getV1TransactionJournalsIdLinks(
  args: InferRequestType<(typeof client.v1)['transaction-journals'][':id']['links']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['transaction-journals'][':id'].links.$get(args, options))
}

export async function getV1TransactionJournalsId(
  args: InferRequestType<(typeof client.v1)['transaction-journals'][':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['transaction-journals'][':id'].$get(args, options))
}

export async function deleteV1TransactionJournalsId(
  args: InferRequestType<(typeof client.v1)['transaction-journals'][':id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['transaction-journals'][':id'].$delete(args, options))
}

export async function getV1TransactionsIdAttachments(
  args: InferRequestType<(typeof client.v1.transactions)[':id']['attachments']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.transactions[':id'].attachments.$get(args, options))
}

export async function getV1TransactionsIdPiggyBankEvents(
  args: InferRequestType<(typeof client.v1.transactions)[':id']['piggy-bank-events']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.transactions[':id']['piggy-bank-events'].$get(args, options))
}

export async function getV1Transactions(
  args: InferRequestType<typeof client.v1.transactions.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.transactions.$get(args, options))
}

export async function postV1Transactions(
  args: InferRequestType<typeof client.v1.transactions.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.transactions.$post(args, options))
}

export async function getV1TransactionsId(
  args: InferRequestType<(typeof client.v1.transactions)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.transactions[':id'].$get(args, options))
}

export async function putV1TransactionsId(
  args: InferRequestType<(typeof client.v1.transactions)[':id']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.transactions[':id'].$put(args, options))
}

export async function deleteV1TransactionsId(
  args: InferRequestType<(typeof client.v1.transactions)[':id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.transactions[':id'].$delete(args, options))
}

export async function getV1UserGroups(
  args: InferRequestType<(typeof client.v1)['user-groups']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['user-groups'].$get(args, options))
}

export async function getV1UserGroupsId(
  args: InferRequestType<(typeof client.v1)['user-groups'][':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['user-groups'][':id'].$get(args, options))
}

export async function putV1UserGroupsId(
  args: InferRequestType<(typeof client.v1)['user-groups'][':id']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['user-groups'][':id'].$put(args, options))
}

export async function getV1SearchAccounts(
  args: InferRequestType<typeof client.v1.search.accounts.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.search.accounts.$get(args, options))
}

export async function getV1SearchTransactions(
  args: InferRequestType<typeof client.v1.search.transactions.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.search.transactions.$get(args, options))
}

export async function getV1SearchTransactionsCount(
  args: InferRequestType<typeof client.v1.search.transactions.count.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.search.transactions.count.$get(args, options))
}

export async function getV1SummaryBasic(
  args: InferRequestType<typeof client.v1.summary.basic.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.summary.basic.$get(args, options))
}

export async function getV1About(
  args: InferRequestType<typeof client.v1.about.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.about.$get(args, options))
}

export async function getV1AboutUser(
  args: InferRequestType<typeof client.v1.about.user.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.about.user.$get(args, options))
}

export async function getV1ReleaseNotesVersion(
  args: InferRequestType<(typeof client.v1)['release-notes'][':version']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['release-notes'][':version'].$get(args, options))
}

export async function postV1BatchFinish(
  args: InferRequestType<typeof client.v1.batch.finish.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.batch.finish.$post(args, options))
}

export async function getV1Configuration(
  args: InferRequestType<typeof client.v1.configuration.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.configuration.$get(args, options))
}

export async function getV1ConfigurationName(
  args: InferRequestType<(typeof client.v1.configuration)[':name']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.configuration[':name'].$get(args, options))
}

export async function putV1ConfigurationName(
  args: InferRequestType<(typeof client.v1.configuration)[':name']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.configuration[':name'].$put(args, options))
}

export async function getV1CronCliToken(
  args: InferRequestType<(typeof client.v1.cron)[':cliToken']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.cron[':cliToken'].$get(args, options))
}

export async function getV1Users(
  args: InferRequestType<typeof client.v1.users.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.users.$get(args, options))
}

export async function postV1Users(
  args: InferRequestType<typeof client.v1.users.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.users.$post(args, options))
}

export async function getV1UsersId(
  args: InferRequestType<(typeof client.v1.users)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.users[':id'].$get(args, options))
}

export async function putV1UsersId(
  args: InferRequestType<(typeof client.v1.users)[':id']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.users[':id'].$put(args, options))
}

export async function deleteV1UsersId(
  args: InferRequestType<(typeof client.v1.users)[':id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.users[':id'].$delete(args, options))
}

export async function getV1Preferences(
  args: InferRequestType<typeof client.v1.preferences.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.preferences.$get(args, options))
}

export async function postV1Preferences(
  args: InferRequestType<typeof client.v1.preferences.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.preferences.$post(args, options))
}

export async function getV1PreferencesName(
  args: InferRequestType<(typeof client.v1.preferences)[':name']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.preferences[':name'].$get(args, options))
}

export async function putV1PreferencesName(
  args: InferRequestType<(typeof client.v1.preferences)[':name']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.preferences[':name'].$put(args, options))
}

export async function getV1WebhooksIdMessages(
  args: InferRequestType<(typeof client.v1.webhooks)[':id']['messages']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.webhooks[':id'].messages.$get(args, options))
}

export async function getV1WebhooksIdMessagesMessageId(
  args: InferRequestType<(typeof client.v1.webhooks)[':id']['messages'][':messageId']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.webhooks[':id'].messages[':messageId'].$get(args, options))
}

export async function deleteV1WebhooksIdMessagesMessageId(
  args: InferRequestType<(typeof client.v1.webhooks)[':id']['messages'][':messageId']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.v1.webhooks[':id'].messages[':messageId'].$delete(args, options),
  )
}

export async function getV1WebhooksIdMessagesMessageIdAttempts(
  args: InferRequestType<
    (typeof client.v1.webhooks)[':id']['messages'][':messageId']['attempts']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.v1.webhooks[':id'].messages[':messageId'].attempts.$get(args, options),
  )
}

export async function getV1WebhooksIdMessagesMessageIdAttemptsAttemptId(
  args: InferRequestType<
    (typeof client.v1.webhooks)[':id']['messages'][':messageId']['attempts'][':attemptId']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.v1.webhooks[':id'].messages[':messageId'].attempts[':attemptId'].$get(args, options),
  )
}

export async function deleteV1WebhooksIdMessagesMessageIdAttemptsAttemptId(
  args: InferRequestType<
    (typeof client.v1.webhooks)[':id']['messages'][':messageId']['attempts'][':attemptId']['$delete']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.v1.webhooks[':id'].messages[':messageId'].attempts[':attemptId'].$delete(args, options),
  )
}

export async function postV1WebhooksIdSubmit(
  args: InferRequestType<(typeof client.v1.webhooks)[':id']['submit']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.webhooks[':id'].submit.$post(args, options))
}

export async function postV1WebhooksIdTriggerTransactionTransactionId(
  args: InferRequestType<
    (typeof client.v1.webhooks)[':id']['trigger-transaction'][':transactionId']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.v1.webhooks[':id']['trigger-transaction'][':transactionId'].$post(args, options),
  )
}

export async function getV1Webhooks(
  args: InferRequestType<typeof client.v1.webhooks.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.webhooks.$get(args, options))
}

export async function postV1Webhooks(
  args: InferRequestType<typeof client.v1.webhooks.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.webhooks.$post(args, options))
}

export async function getV1WebhooksId(
  args: InferRequestType<(typeof client.v1.webhooks)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.webhooks[':id'].$get(args, options))
}

export async function putV1WebhooksId(
  args: InferRequestType<(typeof client.v1.webhooks)[':id']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.webhooks[':id'].$put(args, options))
}

export async function deleteV1WebhooksId(
  args: InferRequestType<(typeof client.v1.webhooks)[':id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.webhooks[':id'].$delete(args, options))
}
