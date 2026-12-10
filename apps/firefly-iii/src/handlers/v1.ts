import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getV1AutocompleteAccountsRoute,
  getV1AutocompleteBillsRoute,
  getV1AutocompleteBudgetsRoute,
  getV1AutocompleteCategoriesRoute,
  getV1AutocompleteCurrenciesRoute,
  getV1AutocompleteObjectGroupsRoute,
  getV1AutocompletePiggyBanksRoute,
  getV1AutocompleteRecurringRoute,
  getV1AutocompleteRuleGroupsRoute,
  getV1AutocompleteRulesRoute,
  getV1AutocompleteSubscriptionsRoute,
  getV1AutocompleteTagsRoute,
  getV1AutocompleteTransactionTypesRoute,
  getV1AutocompleteTransactionsRoute,
  getV1AutocompleteTransactionsWithMetaRoute,
  getV1ChartAccountOverviewRoute,
  getV1ChartBalanceBalanceRoute,
  getV1ChartBudgetOverviewRoute,
  getV1ChartBudgetOverviewWithLimitsRoute,
  getV1ChartCategoryOverviewRoute,
  postV1DataBulkTransactionsRoute,
  deleteV1DataDestroyRoute,
  getV1DataExportAccountsRoute,
  getV1DataExportBillsRoute,
  getV1DataExportSubscriptionsRoute,
  getV1DataExportBudgetsRoute,
  getV1DataExportCategoriesRoute,
  getV1DataExportPiggyBanksRoute,
  getV1DataExportRecurringRoute,
  getV1DataExportRulesRoute,
  getV1DataExportTagsRoute,
  getV1DataExportTransactionsRoute,
  deleteV1DataPurgeRoute,
  getV1InsightExpenseExpenseRoute,
  getV1InsightExpenseAssetRoute,
  getV1InsightIncomeRevenueRoute,
  getV1InsightIncomeAssetRoute,
  getV1InsightTransferAssetRoute,
  getV1InsightExpenseBillRoute,
  getV1InsightExpenseNoBillRoute,
  getV1InsightExpenseBudgetRoute,
  getV1InsightExpenseNoBudgetRoute,
  getV1InsightExpenseCategoryRoute,
  getV1InsightExpenseNoCategoryRoute,
  getV1InsightIncomeCategoryRoute,
  getV1InsightIncomeNoCategoryRoute,
  getV1InsightTransferCategoryRoute,
  getV1InsightTransferNoCategoryRoute,
  getV1InsightExpenseTagRoute,
  getV1InsightExpenseNoTagRoute,
  getV1InsightIncomeTagRoute,
  getV1InsightIncomeNoTagRoute,
  getV1InsightTransferTagRoute,
  getV1InsightTransferNoTagRoute,
  getV1InsightExpenseTotalRoute,
  getV1InsightIncomeTotalRoute,
  getV1InsightTransferTotalRoute,
  getV1AccountsIdTransactionsRoute,
  getV1AccountsIdAttachmentsRoute,
  getV1AccountsIdPiggyBanksRoute,
  getV1AccountsRoute,
  postV1AccountsRoute,
  getV1AccountsIdRoute,
  putV1AccountsIdRoute,
  deleteV1AccountsIdRoute,
  getV1AttachmentsRoute,
  postV1AttachmentsRoute,
  getV1AttachmentsIdRoute,
  putV1AttachmentsIdRoute,
  deleteV1AttachmentsIdRoute,
  getV1AttachmentsIdDownloadRoute,
  postV1AttachmentsIdUploadRoute,
  getV1AvailableBudgetsRoute,
  getV1AvailableBudgetsIdRoute,
  getV1BillsIdAttachmentsRoute,
  getV1BillsIdRulesRoute,
  getV1BillsIdTransactionsRoute,
  getV1BillsRoute,
  postV1BillsRoute,
  getV1BillsIdRoute,
  putV1BillsIdRoute,
  deleteV1BillsIdRoute,
  getV1BudgetsIdLimitsLimitIdTransactionsRoute,
  getV1BudgetsIdLimitsRoute,
  postV1BudgetsIdLimitsRoute,
  getV1BudgetsIdLimitsLimitIdRoute,
  putV1BudgetsIdLimitsLimitIdRoute,
  deleteV1BudgetsIdLimitsLimitIdRoute,
  getV1BudgetLimitsRoute,
  getV1BudgetsIdTransactionsRoute,
  getV1BudgetsIdAttachmentsRoute,
  getV1BudgetsTransactionsWithoutBudgetRoute,
  getV1BudgetsRoute,
  postV1BudgetsRoute,
  getV1BudgetsIdRoute,
  putV1BudgetsIdRoute,
  deleteV1BudgetsIdRoute,
  getV1CategoriesIdTransactionsRoute,
  getV1CategoriesIdAttachmentsRoute,
  getV1CategoriesRoute,
  postV1CategoriesRoute,
  getV1CategoriesIdRoute,
  putV1CategoriesIdRoute,
  deleteV1CategoriesIdRoute,
  getV1ExchangeRatesRoute,
  postV1ExchangeRatesRoute,
  getV1ExchangeRatesIdRoute,
  deleteV1ExchangeRatesIdRoute,
  putV1ExchangeRatesIdRoute,
  getV1ExchangeRatesFromToRoute,
  deleteV1ExchangeRatesFromToRoute,
  getV1ExchangeRatesFromToDateRoute,
  deleteV1ExchangeRatesFromToDateRoute,
  putV1ExchangeRatesFromToDateRoute,
  postV1ExchangeRatesByDateDateRoute,
  postV1ExchangeRatesByCurrenciesFromToRoute,
  getV1LinkTypesIdTransactionsRoute,
  getV1LinkTypesRoute,
  postV1LinkTypesRoute,
  getV1LinkTypesIdRoute,
  putV1LinkTypesIdRoute,
  deleteV1LinkTypesIdRoute,
  getV1TransactionLinksRoute,
  postV1TransactionLinksRoute,
  getV1TransactionLinksIdRoute,
  deleteV1TransactionLinksIdRoute,
  putV1TransactionLinksIdRoute,
  getV1ObjectGroupsIdPiggyBanksRoute,
  getV1ObjectGroupsIdBillsRoute,
  getV1ObjectGroupsRoute,
  getV1ObjectGroupsIdRoute,
  putV1ObjectGroupsIdRoute,
  deleteV1ObjectGroupsIdRoute,
  getV1PiggyBanksIdEventsRoute,
  getV1PiggyBanksIdAttachmentsRoute,
  getV1PiggyBanksIdAccountsRoute,
  getV1PiggyBanksRoute,
  postV1PiggyBanksRoute,
  getV1PiggyBanksIdRoute,
  putV1PiggyBanksIdRoute,
  deleteV1PiggyBanksIdRoute,
  getV1RecurrencesIdTransactionsRoute,
  getV1RecurrencesRoute,
  postV1RecurrencesRoute,
  getV1RecurrencesIdRoute,
  putV1RecurrencesIdRoute,
  deleteV1RecurrencesIdRoute,
  postV1RecurrencesIdTriggerRoute,
  getV1RuleGroupsIdRulesRoute,
  getV1RuleGroupsIdTestRoute,
  postV1RuleGroupsIdTriggerRoute,
  getV1RuleGroupsRoute,
  postV1RuleGroupsRoute,
  getV1RuleGroupsIdRoute,
  putV1RuleGroupsIdRoute,
  deleteV1RuleGroupsIdRoute,
  getV1RulesIdTestRoute,
  postV1RulesIdTriggerRoute,
  getV1RulesRoute,
  postV1RulesRoute,
  getV1RulesIdRoute,
  putV1RulesIdRoute,
  deleteV1RulesIdRoute,
  getV1RulesValidateExpressionRoute,
  getV1SubscriptionsIdAttachmentsRoute,
  getV1SubscriptionsIdRulesRoute,
  getV1SubscriptionsIdTransactionsRoute,
  getV1SubscriptionsRoute,
  postV1SubscriptionsRoute,
  getV1SubscriptionsIdRoute,
  putV1SubscriptionsIdRoute,
  deleteV1SubscriptionsIdRoute,
  getV1TagsTagAttachmentsRoute,
  getV1TagsTagTransactionsRoute,
  getV1TagsRoute,
  postV1TagsRoute,
  getV1TagsTagRoute,
  putV1TagsTagRoute,
  deleteV1TagsTagRoute,
  getV1CurrenciesCodeAccountsRoute,
  getV1CurrenciesCodeAvailableBudgetsRoute,
  getV1CurrenciesCodeBillsRoute,
  getV1CurrenciesCodeBudgetLimitsRoute,
  getV1CurrenciesCodeRecurrencesRoute,
  getV1CurrenciesCodeRulesRoute,
  getV1CurrenciesCodeTransactionsRoute,
  getV1CurrenciesCodeCerRoute,
  getV1CurrenciesRoute,
  postV1CurrenciesRoute,
  postV1CurrenciesCodeEnableRoute,
  postV1CurrenciesCodeDisableRoute,
  postV1CurrenciesCodePrimaryRoute,
  getV1CurrenciesCodeRoute,
  putV1CurrenciesCodeRoute,
  deleteV1CurrenciesCodeRoute,
  getV1CurrenciesPrimaryRoute,
  getV1CurrenciesDefaultRoute,
  getV1TransactionJournalsIdLinksRoute,
  getV1TransactionJournalsIdRoute,
  deleteV1TransactionJournalsIdRoute,
  getV1TransactionsIdAttachmentsRoute,
  getV1TransactionsIdPiggyBankEventsRoute,
  getV1TransactionsRoute,
  postV1TransactionsRoute,
  getV1TransactionsIdRoute,
  putV1TransactionsIdRoute,
  deleteV1TransactionsIdRoute,
  getV1UserGroupsRoute,
  getV1UserGroupsIdRoute,
  putV1UserGroupsIdRoute,
  getV1SearchAccountsRoute,
  getV1SearchTransactionsRoute,
  getV1SearchTransactionsCountRoute,
  getV1SummaryBasicRoute,
  getV1AboutRoute,
  getV1AboutUserRoute,
  getV1ReleaseNotesVersionRoute,
  postV1BatchFinishRoute,
  getV1ConfigurationRoute,
  getV1ConfigurationNameRoute,
  putV1ConfigurationNameRoute,
  getV1CronCliTokenRoute,
  getV1UsersRoute,
  postV1UsersRoute,
  getV1UsersIdRoute,
  putV1UsersIdRoute,
  deleteV1UsersIdRoute,
  getV1PreferencesRoute,
  postV1PreferencesRoute,
  getV1PreferencesNameRoute,
  putV1PreferencesNameRoute,
  getV1WebhooksIdMessagesRoute,
  getV1WebhooksIdMessagesMessageIdRoute,
  deleteV1WebhooksIdMessagesMessageIdRoute,
  getV1WebhooksIdMessagesMessageIdAttemptsRoute,
  getV1WebhooksIdMessagesMessageIdAttemptsAttemptIdRoute,
  deleteV1WebhooksIdMessagesMessageIdAttemptsAttemptIdRoute,
  postV1WebhooksIdSubmitRoute,
  postV1WebhooksIdTriggerTransactionTransactionIdRoute,
  getV1WebhooksRoute,
  postV1WebhooksRoute,
  getV1WebhooksIdRoute,
  putV1WebhooksIdRoute,
  deleteV1WebhooksIdRoute,
} from '../routes'

export const getV1AutocompleteAccountsRouteHandler: RouteHandler<
  typeof getV1AutocompleteAccountsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1AutocompleteBillsRouteHandler: RouteHandler<
  typeof getV1AutocompleteBillsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1AutocompleteBudgetsRouteHandler: RouteHandler<
  typeof getV1AutocompleteBudgetsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1AutocompleteCategoriesRouteHandler: RouteHandler<
  typeof getV1AutocompleteCategoriesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1AutocompleteCurrenciesRouteHandler: RouteHandler<
  typeof getV1AutocompleteCurrenciesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1AutocompleteObjectGroupsRouteHandler: RouteHandler<
  typeof getV1AutocompleteObjectGroupsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1AutocompletePiggyBanksRouteHandler: RouteHandler<
  typeof getV1AutocompletePiggyBanksRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1AutocompleteRecurringRouteHandler: RouteHandler<
  typeof getV1AutocompleteRecurringRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1AutocompleteRuleGroupsRouteHandler: RouteHandler<
  typeof getV1AutocompleteRuleGroupsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1AutocompleteRulesRouteHandler: RouteHandler<
  typeof getV1AutocompleteRulesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1AutocompleteSubscriptionsRouteHandler: RouteHandler<
  typeof getV1AutocompleteSubscriptionsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1AutocompleteTagsRouteHandler: RouteHandler<
  typeof getV1AutocompleteTagsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1AutocompleteTransactionTypesRouteHandler: RouteHandler<
  typeof getV1AutocompleteTransactionTypesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1AutocompleteTransactionsRouteHandler: RouteHandler<
  typeof getV1AutocompleteTransactionsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1AutocompleteTransactionsWithMetaRouteHandler: RouteHandler<
  typeof getV1AutocompleteTransactionsWithMetaRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ChartAccountOverviewRouteHandler: RouteHandler<
  typeof getV1ChartAccountOverviewRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ChartBalanceBalanceRouteHandler: RouteHandler<
  typeof getV1ChartBalanceBalanceRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ChartBudgetOverviewRouteHandler: RouteHandler<
  typeof getV1ChartBudgetOverviewRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ChartBudgetOverviewWithLimitsRouteHandler: RouteHandler<
  typeof getV1ChartBudgetOverviewWithLimitsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ChartCategoryOverviewRouteHandler: RouteHandler<
  typeof getV1ChartCategoryOverviewRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1DataBulkTransactionsRouteHandler: RouteHandler<
  typeof postV1DataBulkTransactionsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1DataDestroyRouteHandler: RouteHandler<
  typeof deleteV1DataDestroyRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1DataExportAccountsRouteHandler: RouteHandler<
  typeof getV1DataExportAccountsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1DataExportBillsRouteHandler: RouteHandler<
  typeof getV1DataExportBillsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1DataExportSubscriptionsRouteHandler: RouteHandler<
  typeof getV1DataExportSubscriptionsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1DataExportBudgetsRouteHandler: RouteHandler<
  typeof getV1DataExportBudgetsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1DataExportCategoriesRouteHandler: RouteHandler<
  typeof getV1DataExportCategoriesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1DataExportPiggyBanksRouteHandler: RouteHandler<
  typeof getV1DataExportPiggyBanksRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1DataExportRecurringRouteHandler: RouteHandler<
  typeof getV1DataExportRecurringRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1DataExportRulesRouteHandler: RouteHandler<
  typeof getV1DataExportRulesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1DataExportTagsRouteHandler: RouteHandler<
  typeof getV1DataExportTagsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1DataExportTransactionsRouteHandler: RouteHandler<
  typeof getV1DataExportTransactionsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1DataPurgeRouteHandler: RouteHandler<typeof deleteV1DataPurgeRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1InsightExpenseExpenseRouteHandler: RouteHandler<
  typeof getV1InsightExpenseExpenseRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1InsightExpenseAssetRouteHandler: RouteHandler<
  typeof getV1InsightExpenseAssetRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1InsightIncomeRevenueRouteHandler: RouteHandler<
  typeof getV1InsightIncomeRevenueRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1InsightIncomeAssetRouteHandler: RouteHandler<
  typeof getV1InsightIncomeAssetRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1InsightTransferAssetRouteHandler: RouteHandler<
  typeof getV1InsightTransferAssetRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1InsightExpenseBillRouteHandler: RouteHandler<
  typeof getV1InsightExpenseBillRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1InsightExpenseNoBillRouteHandler: RouteHandler<
  typeof getV1InsightExpenseNoBillRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1InsightExpenseBudgetRouteHandler: RouteHandler<
  typeof getV1InsightExpenseBudgetRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1InsightExpenseNoBudgetRouteHandler: RouteHandler<
  typeof getV1InsightExpenseNoBudgetRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1InsightExpenseCategoryRouteHandler: RouteHandler<
  typeof getV1InsightExpenseCategoryRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1InsightExpenseNoCategoryRouteHandler: RouteHandler<
  typeof getV1InsightExpenseNoCategoryRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1InsightIncomeCategoryRouteHandler: RouteHandler<
  typeof getV1InsightIncomeCategoryRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1InsightIncomeNoCategoryRouteHandler: RouteHandler<
  typeof getV1InsightIncomeNoCategoryRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1InsightTransferCategoryRouteHandler: RouteHandler<
  typeof getV1InsightTransferCategoryRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1InsightTransferNoCategoryRouteHandler: RouteHandler<
  typeof getV1InsightTransferNoCategoryRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1InsightExpenseTagRouteHandler: RouteHandler<
  typeof getV1InsightExpenseTagRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1InsightExpenseNoTagRouteHandler: RouteHandler<
  typeof getV1InsightExpenseNoTagRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1InsightIncomeTagRouteHandler: RouteHandler<
  typeof getV1InsightIncomeTagRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1InsightIncomeNoTagRouteHandler: RouteHandler<
  typeof getV1InsightIncomeNoTagRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1InsightTransferTagRouteHandler: RouteHandler<
  typeof getV1InsightTransferTagRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1InsightTransferNoTagRouteHandler: RouteHandler<
  typeof getV1InsightTransferNoTagRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1InsightExpenseTotalRouteHandler: RouteHandler<
  typeof getV1InsightExpenseTotalRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1InsightIncomeTotalRouteHandler: RouteHandler<
  typeof getV1InsightIncomeTotalRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1InsightTransferTotalRouteHandler: RouteHandler<
  typeof getV1InsightTransferTotalRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1AccountsIdTransactionsRouteHandler: RouteHandler<
  typeof getV1AccountsIdTransactionsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1AccountsIdAttachmentsRouteHandler: RouteHandler<
  typeof getV1AccountsIdAttachmentsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1AccountsIdPiggyBanksRouteHandler: RouteHandler<
  typeof getV1AccountsIdPiggyBanksRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1AccountsRouteHandler: RouteHandler<typeof getV1AccountsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1AccountsRouteHandler: RouteHandler<typeof postV1AccountsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1AccountsIdRouteHandler: RouteHandler<typeof getV1AccountsIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1AccountsIdRouteHandler: RouteHandler<typeof putV1AccountsIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1AccountsIdRouteHandler: RouteHandler<typeof deleteV1AccountsIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1AttachmentsRouteHandler: RouteHandler<typeof getV1AttachmentsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postV1AttachmentsRouteHandler: RouteHandler<typeof postV1AttachmentsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1AttachmentsIdRouteHandler: RouteHandler<typeof getV1AttachmentsIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const putV1AttachmentsIdRouteHandler: RouteHandler<typeof putV1AttachmentsIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteV1AttachmentsIdRouteHandler: RouteHandler<
  typeof deleteV1AttachmentsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1AttachmentsIdDownloadRouteHandler: RouteHandler<
  typeof getV1AttachmentsIdDownloadRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1AttachmentsIdUploadRouteHandler: RouteHandler<
  typeof postV1AttachmentsIdUploadRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1AvailableBudgetsRouteHandler: RouteHandler<
  typeof getV1AvailableBudgetsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1AvailableBudgetsIdRouteHandler: RouteHandler<
  typeof getV1AvailableBudgetsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1BillsIdAttachmentsRouteHandler: RouteHandler<
  typeof getV1BillsIdAttachmentsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1BillsIdRulesRouteHandler: RouteHandler<typeof getV1BillsIdRulesRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1BillsIdTransactionsRouteHandler: RouteHandler<
  typeof getV1BillsIdTransactionsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1BillsRouteHandler: RouteHandler<typeof getV1BillsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1BillsRouteHandler: RouteHandler<typeof postV1BillsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1BillsIdRouteHandler: RouteHandler<typeof getV1BillsIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1BillsIdRouteHandler: RouteHandler<typeof putV1BillsIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1BillsIdRouteHandler: RouteHandler<typeof deleteV1BillsIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1BudgetsIdLimitsLimitIdTransactionsRouteHandler: RouteHandler<
  typeof getV1BudgetsIdLimitsLimitIdTransactionsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1BudgetsIdLimitsRouteHandler: RouteHandler<
  typeof getV1BudgetsIdLimitsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1BudgetsIdLimitsRouteHandler: RouteHandler<
  typeof postV1BudgetsIdLimitsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1BudgetsIdLimitsLimitIdRouteHandler: RouteHandler<
  typeof getV1BudgetsIdLimitsLimitIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1BudgetsIdLimitsLimitIdRouteHandler: RouteHandler<
  typeof putV1BudgetsIdLimitsLimitIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1BudgetsIdLimitsLimitIdRouteHandler: RouteHandler<
  typeof deleteV1BudgetsIdLimitsLimitIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1BudgetLimitsRouteHandler: RouteHandler<typeof getV1BudgetLimitsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1BudgetsIdTransactionsRouteHandler: RouteHandler<
  typeof getV1BudgetsIdTransactionsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1BudgetsIdAttachmentsRouteHandler: RouteHandler<
  typeof getV1BudgetsIdAttachmentsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1BudgetsTransactionsWithoutBudgetRouteHandler: RouteHandler<
  typeof getV1BudgetsTransactionsWithoutBudgetRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1BudgetsRouteHandler: RouteHandler<typeof getV1BudgetsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1BudgetsRouteHandler: RouteHandler<typeof postV1BudgetsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1BudgetsIdRouteHandler: RouteHandler<typeof getV1BudgetsIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1BudgetsIdRouteHandler: RouteHandler<typeof putV1BudgetsIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1BudgetsIdRouteHandler: RouteHandler<typeof deleteV1BudgetsIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1CategoriesIdTransactionsRouteHandler: RouteHandler<
  typeof getV1CategoriesIdTransactionsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1CategoriesIdAttachmentsRouteHandler: RouteHandler<
  typeof getV1CategoriesIdAttachmentsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1CategoriesRouteHandler: RouteHandler<typeof getV1CategoriesRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1CategoriesRouteHandler: RouteHandler<typeof postV1CategoriesRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1CategoriesIdRouteHandler: RouteHandler<typeof getV1CategoriesIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const putV1CategoriesIdRouteHandler: RouteHandler<typeof putV1CategoriesIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteV1CategoriesIdRouteHandler: RouteHandler<
  typeof deleteV1CategoriesIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ExchangeRatesRouteHandler: RouteHandler<typeof getV1ExchangeRatesRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postV1ExchangeRatesRouteHandler: RouteHandler<
  typeof postV1ExchangeRatesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ExchangeRatesIdRouteHandler: RouteHandler<
  typeof getV1ExchangeRatesIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1ExchangeRatesIdRouteHandler: RouteHandler<
  typeof deleteV1ExchangeRatesIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1ExchangeRatesIdRouteHandler: RouteHandler<
  typeof putV1ExchangeRatesIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ExchangeRatesFromToRouteHandler: RouteHandler<
  typeof getV1ExchangeRatesFromToRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1ExchangeRatesFromToRouteHandler: RouteHandler<
  typeof deleteV1ExchangeRatesFromToRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ExchangeRatesFromToDateRouteHandler: RouteHandler<
  typeof getV1ExchangeRatesFromToDateRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1ExchangeRatesFromToDateRouteHandler: RouteHandler<
  typeof deleteV1ExchangeRatesFromToDateRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1ExchangeRatesFromToDateRouteHandler: RouteHandler<
  typeof putV1ExchangeRatesFromToDateRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ExchangeRatesByDateDateRouteHandler: RouteHandler<
  typeof postV1ExchangeRatesByDateDateRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ExchangeRatesByCurrenciesFromToRouteHandler: RouteHandler<
  typeof postV1ExchangeRatesByCurrenciesFromToRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1LinkTypesIdTransactionsRouteHandler: RouteHandler<
  typeof getV1LinkTypesIdTransactionsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1LinkTypesRouteHandler: RouteHandler<typeof getV1LinkTypesRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1LinkTypesRouteHandler: RouteHandler<typeof postV1LinkTypesRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1LinkTypesIdRouteHandler: RouteHandler<typeof getV1LinkTypesIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const putV1LinkTypesIdRouteHandler: RouteHandler<typeof putV1LinkTypesIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteV1LinkTypesIdRouteHandler: RouteHandler<
  typeof deleteV1LinkTypesIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1TransactionLinksRouteHandler: RouteHandler<
  typeof getV1TransactionLinksRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1TransactionLinksRouteHandler: RouteHandler<
  typeof postV1TransactionLinksRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1TransactionLinksIdRouteHandler: RouteHandler<
  typeof getV1TransactionLinksIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1TransactionLinksIdRouteHandler: RouteHandler<
  typeof deleteV1TransactionLinksIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1TransactionLinksIdRouteHandler: RouteHandler<
  typeof putV1TransactionLinksIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ObjectGroupsIdPiggyBanksRouteHandler: RouteHandler<
  typeof getV1ObjectGroupsIdPiggyBanksRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ObjectGroupsIdBillsRouteHandler: RouteHandler<
  typeof getV1ObjectGroupsIdBillsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ObjectGroupsRouteHandler: RouteHandler<typeof getV1ObjectGroupsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1ObjectGroupsIdRouteHandler: RouteHandler<
  typeof getV1ObjectGroupsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1ObjectGroupsIdRouteHandler: RouteHandler<
  typeof putV1ObjectGroupsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1ObjectGroupsIdRouteHandler: RouteHandler<
  typeof deleteV1ObjectGroupsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1PiggyBanksIdEventsRouteHandler: RouteHandler<
  typeof getV1PiggyBanksIdEventsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1PiggyBanksIdAttachmentsRouteHandler: RouteHandler<
  typeof getV1PiggyBanksIdAttachmentsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1PiggyBanksIdAccountsRouteHandler: RouteHandler<
  typeof getV1PiggyBanksIdAccountsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1PiggyBanksRouteHandler: RouteHandler<typeof getV1PiggyBanksRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1PiggyBanksRouteHandler: RouteHandler<typeof postV1PiggyBanksRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1PiggyBanksIdRouteHandler: RouteHandler<typeof getV1PiggyBanksIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const putV1PiggyBanksIdRouteHandler: RouteHandler<typeof putV1PiggyBanksIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteV1PiggyBanksIdRouteHandler: RouteHandler<
  typeof deleteV1PiggyBanksIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1RecurrencesIdTransactionsRouteHandler: RouteHandler<
  typeof getV1RecurrencesIdTransactionsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1RecurrencesRouteHandler: RouteHandler<typeof getV1RecurrencesRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postV1RecurrencesRouteHandler: RouteHandler<typeof postV1RecurrencesRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1RecurrencesIdRouteHandler: RouteHandler<typeof getV1RecurrencesIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const putV1RecurrencesIdRouteHandler: RouteHandler<typeof putV1RecurrencesIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteV1RecurrencesIdRouteHandler: RouteHandler<
  typeof deleteV1RecurrencesIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1RecurrencesIdTriggerRouteHandler: RouteHandler<
  typeof postV1RecurrencesIdTriggerRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1RuleGroupsIdRulesRouteHandler: RouteHandler<
  typeof getV1RuleGroupsIdRulesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1RuleGroupsIdTestRouteHandler: RouteHandler<
  typeof getV1RuleGroupsIdTestRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1RuleGroupsIdTriggerRouteHandler: RouteHandler<
  typeof postV1RuleGroupsIdTriggerRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1RuleGroupsRouteHandler: RouteHandler<typeof getV1RuleGroupsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1RuleGroupsRouteHandler: RouteHandler<typeof postV1RuleGroupsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1RuleGroupsIdRouteHandler: RouteHandler<typeof getV1RuleGroupsIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const putV1RuleGroupsIdRouteHandler: RouteHandler<typeof putV1RuleGroupsIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteV1RuleGroupsIdRouteHandler: RouteHandler<
  typeof deleteV1RuleGroupsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1RulesIdTestRouteHandler: RouteHandler<typeof getV1RulesIdTestRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postV1RulesIdTriggerRouteHandler: RouteHandler<
  typeof postV1RulesIdTriggerRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1RulesRouteHandler: RouteHandler<typeof getV1RulesRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1RulesRouteHandler: RouteHandler<typeof postV1RulesRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1RulesIdRouteHandler: RouteHandler<typeof getV1RulesIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1RulesIdRouteHandler: RouteHandler<typeof putV1RulesIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1RulesIdRouteHandler: RouteHandler<typeof deleteV1RulesIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1RulesValidateExpressionRouteHandler: RouteHandler<
  typeof getV1RulesValidateExpressionRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1SubscriptionsIdAttachmentsRouteHandler: RouteHandler<
  typeof getV1SubscriptionsIdAttachmentsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1SubscriptionsIdRulesRouteHandler: RouteHandler<
  typeof getV1SubscriptionsIdRulesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1SubscriptionsIdTransactionsRouteHandler: RouteHandler<
  typeof getV1SubscriptionsIdTransactionsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1SubscriptionsRouteHandler: RouteHandler<typeof getV1SubscriptionsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postV1SubscriptionsRouteHandler: RouteHandler<
  typeof postV1SubscriptionsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1SubscriptionsIdRouteHandler: RouteHandler<
  typeof getV1SubscriptionsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1SubscriptionsIdRouteHandler: RouteHandler<
  typeof putV1SubscriptionsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1SubscriptionsIdRouteHandler: RouteHandler<
  typeof deleteV1SubscriptionsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1TagsTagAttachmentsRouteHandler: RouteHandler<
  typeof getV1TagsTagAttachmentsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1TagsTagTransactionsRouteHandler: RouteHandler<
  typeof getV1TagsTagTransactionsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1TagsRouteHandler: RouteHandler<typeof getV1TagsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1TagsRouteHandler: RouteHandler<typeof postV1TagsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1TagsTagRouteHandler: RouteHandler<typeof getV1TagsTagRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1TagsTagRouteHandler: RouteHandler<typeof putV1TagsTagRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1TagsTagRouteHandler: RouteHandler<typeof deleteV1TagsTagRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1CurrenciesCodeAccountsRouteHandler: RouteHandler<
  typeof getV1CurrenciesCodeAccountsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1CurrenciesCodeAvailableBudgetsRouteHandler: RouteHandler<
  typeof getV1CurrenciesCodeAvailableBudgetsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1CurrenciesCodeBillsRouteHandler: RouteHandler<
  typeof getV1CurrenciesCodeBillsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1CurrenciesCodeBudgetLimitsRouteHandler: RouteHandler<
  typeof getV1CurrenciesCodeBudgetLimitsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1CurrenciesCodeRecurrencesRouteHandler: RouteHandler<
  typeof getV1CurrenciesCodeRecurrencesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1CurrenciesCodeRulesRouteHandler: RouteHandler<
  typeof getV1CurrenciesCodeRulesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1CurrenciesCodeTransactionsRouteHandler: RouteHandler<
  typeof getV1CurrenciesCodeTransactionsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1CurrenciesCodeCerRouteHandler: RouteHandler<
  typeof getV1CurrenciesCodeCerRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1CurrenciesRouteHandler: RouteHandler<typeof getV1CurrenciesRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1CurrenciesRouteHandler: RouteHandler<typeof postV1CurrenciesRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postV1CurrenciesCodeEnableRouteHandler: RouteHandler<
  typeof postV1CurrenciesCodeEnableRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1CurrenciesCodeDisableRouteHandler: RouteHandler<
  typeof postV1CurrenciesCodeDisableRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1CurrenciesCodePrimaryRouteHandler: RouteHandler<
  typeof postV1CurrenciesCodePrimaryRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1CurrenciesCodeRouteHandler: RouteHandler<
  typeof getV1CurrenciesCodeRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1CurrenciesCodeRouteHandler: RouteHandler<
  typeof putV1CurrenciesCodeRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1CurrenciesCodeRouteHandler: RouteHandler<
  typeof deleteV1CurrenciesCodeRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1CurrenciesPrimaryRouteHandler: RouteHandler<
  typeof getV1CurrenciesPrimaryRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1CurrenciesDefaultRouteHandler: RouteHandler<
  typeof getV1CurrenciesDefaultRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1TransactionJournalsIdLinksRouteHandler: RouteHandler<
  typeof getV1TransactionJournalsIdLinksRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1TransactionJournalsIdRouteHandler: RouteHandler<
  typeof getV1TransactionJournalsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1TransactionJournalsIdRouteHandler: RouteHandler<
  typeof deleteV1TransactionJournalsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1TransactionsIdAttachmentsRouteHandler: RouteHandler<
  typeof getV1TransactionsIdAttachmentsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1TransactionsIdPiggyBankEventsRouteHandler: RouteHandler<
  typeof getV1TransactionsIdPiggyBankEventsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1TransactionsRouteHandler: RouteHandler<typeof getV1TransactionsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postV1TransactionsRouteHandler: RouteHandler<typeof postV1TransactionsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1TransactionsIdRouteHandler: RouteHandler<
  typeof getV1TransactionsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1TransactionsIdRouteHandler: RouteHandler<
  typeof putV1TransactionsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1TransactionsIdRouteHandler: RouteHandler<
  typeof deleteV1TransactionsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1UserGroupsRouteHandler: RouteHandler<typeof getV1UserGroupsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1UserGroupsIdRouteHandler: RouteHandler<typeof getV1UserGroupsIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const putV1UserGroupsIdRouteHandler: RouteHandler<typeof putV1UserGroupsIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1SearchAccountsRouteHandler: RouteHandler<
  typeof getV1SearchAccountsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1SearchTransactionsRouteHandler: RouteHandler<
  typeof getV1SearchTransactionsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1SearchTransactionsCountRouteHandler: RouteHandler<
  typeof getV1SearchTransactionsCountRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1SummaryBasicRouteHandler: RouteHandler<typeof getV1SummaryBasicRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1AboutRouteHandler: RouteHandler<typeof getV1AboutRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1AboutUserRouteHandler: RouteHandler<typeof getV1AboutUserRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ReleaseNotesVersionRouteHandler: RouteHandler<
  typeof getV1ReleaseNotesVersionRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1BatchFinishRouteHandler: RouteHandler<typeof postV1BatchFinishRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1ConfigurationRouteHandler: RouteHandler<typeof getV1ConfigurationRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1ConfigurationNameRouteHandler: RouteHandler<
  typeof getV1ConfigurationNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1ConfigurationNameRouteHandler: RouteHandler<
  typeof putV1ConfigurationNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1CronCliTokenRouteHandler: RouteHandler<typeof getV1CronCliTokenRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1UsersRouteHandler: RouteHandler<typeof getV1UsersRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1UsersRouteHandler: RouteHandler<typeof postV1UsersRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1UsersIdRouteHandler: RouteHandler<typeof getV1UsersIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1UsersIdRouteHandler: RouteHandler<typeof putV1UsersIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1UsersIdRouteHandler: RouteHandler<typeof deleteV1UsersIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1PreferencesRouteHandler: RouteHandler<typeof getV1PreferencesRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postV1PreferencesRouteHandler: RouteHandler<typeof postV1PreferencesRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1PreferencesNameRouteHandler: RouteHandler<
  typeof getV1PreferencesNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1PreferencesNameRouteHandler: RouteHandler<
  typeof putV1PreferencesNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1WebhooksIdMessagesRouteHandler: RouteHandler<
  typeof getV1WebhooksIdMessagesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1WebhooksIdMessagesMessageIdRouteHandler: RouteHandler<
  typeof getV1WebhooksIdMessagesMessageIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1WebhooksIdMessagesMessageIdRouteHandler: RouteHandler<
  typeof deleteV1WebhooksIdMessagesMessageIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1WebhooksIdMessagesMessageIdAttemptsRouteHandler: RouteHandler<
  typeof getV1WebhooksIdMessagesMessageIdAttemptsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1WebhooksIdMessagesMessageIdAttemptsAttemptIdRouteHandler: RouteHandler<
  typeof getV1WebhooksIdMessagesMessageIdAttemptsAttemptIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1WebhooksIdMessagesMessageIdAttemptsAttemptIdRouteHandler: RouteHandler<
  typeof deleteV1WebhooksIdMessagesMessageIdAttemptsAttemptIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1WebhooksIdSubmitRouteHandler: RouteHandler<
  typeof postV1WebhooksIdSubmitRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1WebhooksIdTriggerTransactionTransactionIdRouteHandler: RouteHandler<
  typeof postV1WebhooksIdTriggerTransactionTransactionIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1WebhooksRouteHandler: RouteHandler<typeof getV1WebhooksRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1WebhooksRouteHandler: RouteHandler<typeof postV1WebhooksRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1WebhooksIdRouteHandler: RouteHandler<typeof getV1WebhooksIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1WebhooksIdRouteHandler: RouteHandler<typeof putV1WebhooksIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1WebhooksIdRouteHandler: RouteHandler<typeof deleteV1WebhooksIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}
