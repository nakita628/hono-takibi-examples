import { OpenAPIHono } from '@hono/zod-openapi'
import {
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
} from './routes'
import {
  getV1AutocompleteAccountsRouteHandler,
  getV1AutocompleteBillsRouteHandler,
  getV1AutocompleteBudgetsRouteHandler,
  getV1AutocompleteCategoriesRouteHandler,
  getV1AutocompleteCurrenciesRouteHandler,
  getV1AutocompleteObjectGroupsRouteHandler,
  getV1AutocompletePiggyBanksRouteHandler,
  getV1AutocompleteRecurringRouteHandler,
  getV1AutocompleteRuleGroupsRouteHandler,
  getV1AutocompleteRulesRouteHandler,
  getV1AutocompleteSubscriptionsRouteHandler,
  getV1AutocompleteTagsRouteHandler,
  getV1AutocompleteTransactionTypesRouteHandler,
  getV1AutocompleteTransactionsRouteHandler,
  getV1AutocompleteTransactionsWithMetaRouteHandler,
  getV1ChartAccountOverviewRouteHandler,
  getV1ChartBalanceBalanceRouteHandler,
  getV1ChartBudgetOverviewRouteHandler,
  getV1ChartBudgetOverviewWithLimitsRouteHandler,
  getV1ChartCategoryOverviewRouteHandler,
  postV1DataBulkTransactionsRouteHandler,
  deleteV1DataDestroyRouteHandler,
  getV1DataExportAccountsRouteHandler,
  getV1DataExportBillsRouteHandler,
  getV1DataExportSubscriptionsRouteHandler,
  getV1DataExportBudgetsRouteHandler,
  getV1DataExportCategoriesRouteHandler,
  getV1DataExportPiggyBanksRouteHandler,
  getV1DataExportRecurringRouteHandler,
  getV1DataExportRulesRouteHandler,
  getV1DataExportTagsRouteHandler,
  getV1DataExportTransactionsRouteHandler,
  deleteV1DataPurgeRouteHandler,
  getV1InsightExpenseExpenseRouteHandler,
  getV1InsightExpenseAssetRouteHandler,
  getV1InsightIncomeRevenueRouteHandler,
  getV1InsightIncomeAssetRouteHandler,
  getV1InsightTransferAssetRouteHandler,
  getV1InsightExpenseBillRouteHandler,
  getV1InsightExpenseNoBillRouteHandler,
  getV1InsightExpenseBudgetRouteHandler,
  getV1InsightExpenseNoBudgetRouteHandler,
  getV1InsightExpenseCategoryRouteHandler,
  getV1InsightExpenseNoCategoryRouteHandler,
  getV1InsightIncomeCategoryRouteHandler,
  getV1InsightIncomeNoCategoryRouteHandler,
  getV1InsightTransferCategoryRouteHandler,
  getV1InsightTransferNoCategoryRouteHandler,
  getV1InsightExpenseTagRouteHandler,
  getV1InsightExpenseNoTagRouteHandler,
  getV1InsightIncomeTagRouteHandler,
  getV1InsightIncomeNoTagRouteHandler,
  getV1InsightTransferTagRouteHandler,
  getV1InsightTransferNoTagRouteHandler,
  getV1InsightExpenseTotalRouteHandler,
  getV1InsightIncomeTotalRouteHandler,
  getV1InsightTransferTotalRouteHandler,
  getV1AccountsIdTransactionsRouteHandler,
  getV1AccountsIdAttachmentsRouteHandler,
  getV1AccountsIdPiggyBanksRouteHandler,
  getV1AccountsRouteHandler,
  postV1AccountsRouteHandler,
  getV1AccountsIdRouteHandler,
  putV1AccountsIdRouteHandler,
  deleteV1AccountsIdRouteHandler,
  getV1AttachmentsRouteHandler,
  postV1AttachmentsRouteHandler,
  getV1AttachmentsIdRouteHandler,
  putV1AttachmentsIdRouteHandler,
  deleteV1AttachmentsIdRouteHandler,
  getV1AttachmentsIdDownloadRouteHandler,
  postV1AttachmentsIdUploadRouteHandler,
  getV1AvailableBudgetsRouteHandler,
  getV1AvailableBudgetsIdRouteHandler,
  getV1BillsIdAttachmentsRouteHandler,
  getV1BillsIdRulesRouteHandler,
  getV1BillsIdTransactionsRouteHandler,
  getV1BillsRouteHandler,
  postV1BillsRouteHandler,
  getV1BillsIdRouteHandler,
  putV1BillsIdRouteHandler,
  deleteV1BillsIdRouteHandler,
  getV1BudgetsIdLimitsLimitIdTransactionsRouteHandler,
  getV1BudgetsIdLimitsRouteHandler,
  postV1BudgetsIdLimitsRouteHandler,
  getV1BudgetsIdLimitsLimitIdRouteHandler,
  putV1BudgetsIdLimitsLimitIdRouteHandler,
  deleteV1BudgetsIdLimitsLimitIdRouteHandler,
  getV1BudgetLimitsRouteHandler,
  getV1BudgetsIdTransactionsRouteHandler,
  getV1BudgetsIdAttachmentsRouteHandler,
  getV1BudgetsTransactionsWithoutBudgetRouteHandler,
  getV1BudgetsRouteHandler,
  postV1BudgetsRouteHandler,
  getV1BudgetsIdRouteHandler,
  putV1BudgetsIdRouteHandler,
  deleteV1BudgetsIdRouteHandler,
  getV1CategoriesIdTransactionsRouteHandler,
  getV1CategoriesIdAttachmentsRouteHandler,
  getV1CategoriesRouteHandler,
  postV1CategoriesRouteHandler,
  getV1CategoriesIdRouteHandler,
  putV1CategoriesIdRouteHandler,
  deleteV1CategoriesIdRouteHandler,
  getV1ExchangeRatesRouteHandler,
  postV1ExchangeRatesRouteHandler,
  getV1ExchangeRatesIdRouteHandler,
  deleteV1ExchangeRatesIdRouteHandler,
  putV1ExchangeRatesIdRouteHandler,
  getV1ExchangeRatesFromToRouteHandler,
  deleteV1ExchangeRatesFromToRouteHandler,
  getV1ExchangeRatesFromToDateRouteHandler,
  deleteV1ExchangeRatesFromToDateRouteHandler,
  putV1ExchangeRatesFromToDateRouteHandler,
  postV1ExchangeRatesByDateDateRouteHandler,
  postV1ExchangeRatesByCurrenciesFromToRouteHandler,
  getV1LinkTypesIdTransactionsRouteHandler,
  getV1LinkTypesRouteHandler,
  postV1LinkTypesRouteHandler,
  getV1LinkTypesIdRouteHandler,
  putV1LinkTypesIdRouteHandler,
  deleteV1LinkTypesIdRouteHandler,
  getV1TransactionLinksRouteHandler,
  postV1TransactionLinksRouteHandler,
  getV1TransactionLinksIdRouteHandler,
  deleteV1TransactionLinksIdRouteHandler,
  putV1TransactionLinksIdRouteHandler,
  getV1ObjectGroupsIdPiggyBanksRouteHandler,
  getV1ObjectGroupsIdBillsRouteHandler,
  getV1ObjectGroupsRouteHandler,
  getV1ObjectGroupsIdRouteHandler,
  putV1ObjectGroupsIdRouteHandler,
  deleteV1ObjectGroupsIdRouteHandler,
  getV1PiggyBanksIdEventsRouteHandler,
  getV1PiggyBanksIdAttachmentsRouteHandler,
  getV1PiggyBanksIdAccountsRouteHandler,
  getV1PiggyBanksRouteHandler,
  postV1PiggyBanksRouteHandler,
  getV1PiggyBanksIdRouteHandler,
  putV1PiggyBanksIdRouteHandler,
  deleteV1PiggyBanksIdRouteHandler,
  getV1RecurrencesIdTransactionsRouteHandler,
  getV1RecurrencesRouteHandler,
  postV1RecurrencesRouteHandler,
  getV1RecurrencesIdRouteHandler,
  putV1RecurrencesIdRouteHandler,
  deleteV1RecurrencesIdRouteHandler,
  postV1RecurrencesIdTriggerRouteHandler,
  getV1RuleGroupsIdRulesRouteHandler,
  getV1RuleGroupsIdTestRouteHandler,
  postV1RuleGroupsIdTriggerRouteHandler,
  getV1RuleGroupsRouteHandler,
  postV1RuleGroupsRouteHandler,
  getV1RuleGroupsIdRouteHandler,
  putV1RuleGroupsIdRouteHandler,
  deleteV1RuleGroupsIdRouteHandler,
  getV1RulesIdTestRouteHandler,
  postV1RulesIdTriggerRouteHandler,
  getV1RulesRouteHandler,
  postV1RulesRouteHandler,
  getV1RulesIdRouteHandler,
  putV1RulesIdRouteHandler,
  deleteV1RulesIdRouteHandler,
  getV1RulesValidateExpressionRouteHandler,
  getV1SubscriptionsIdAttachmentsRouteHandler,
  getV1SubscriptionsIdRulesRouteHandler,
  getV1SubscriptionsIdTransactionsRouteHandler,
  getV1SubscriptionsRouteHandler,
  postV1SubscriptionsRouteHandler,
  getV1SubscriptionsIdRouteHandler,
  putV1SubscriptionsIdRouteHandler,
  deleteV1SubscriptionsIdRouteHandler,
  getV1TagsTagAttachmentsRouteHandler,
  getV1TagsTagTransactionsRouteHandler,
  getV1TagsRouteHandler,
  postV1TagsRouteHandler,
  getV1TagsTagRouteHandler,
  putV1TagsTagRouteHandler,
  deleteV1TagsTagRouteHandler,
  getV1CurrenciesCodeAccountsRouteHandler,
  getV1CurrenciesCodeAvailableBudgetsRouteHandler,
  getV1CurrenciesCodeBillsRouteHandler,
  getV1CurrenciesCodeBudgetLimitsRouteHandler,
  getV1CurrenciesCodeRecurrencesRouteHandler,
  getV1CurrenciesCodeRulesRouteHandler,
  getV1CurrenciesCodeTransactionsRouteHandler,
  getV1CurrenciesCodeCerRouteHandler,
  getV1CurrenciesRouteHandler,
  postV1CurrenciesRouteHandler,
  postV1CurrenciesCodeEnableRouteHandler,
  postV1CurrenciesCodeDisableRouteHandler,
  postV1CurrenciesCodePrimaryRouteHandler,
  getV1CurrenciesCodeRouteHandler,
  putV1CurrenciesCodeRouteHandler,
  deleteV1CurrenciesCodeRouteHandler,
  getV1CurrenciesPrimaryRouteHandler,
  getV1CurrenciesDefaultRouteHandler,
  getV1TransactionJournalsIdLinksRouteHandler,
  getV1TransactionJournalsIdRouteHandler,
  deleteV1TransactionJournalsIdRouteHandler,
  getV1TransactionsIdAttachmentsRouteHandler,
  getV1TransactionsIdPiggyBankEventsRouteHandler,
  getV1TransactionsRouteHandler,
  postV1TransactionsRouteHandler,
  getV1TransactionsIdRouteHandler,
  putV1TransactionsIdRouteHandler,
  deleteV1TransactionsIdRouteHandler,
  getV1UserGroupsRouteHandler,
  getV1UserGroupsIdRouteHandler,
  putV1UserGroupsIdRouteHandler,
  getV1SearchAccountsRouteHandler,
  getV1SearchTransactionsRouteHandler,
  getV1SearchTransactionsCountRouteHandler,
  getV1SummaryBasicRouteHandler,
  getV1AboutRouteHandler,
  getV1AboutUserRouteHandler,
  getV1ReleaseNotesVersionRouteHandler,
  postV1BatchFinishRouteHandler,
  getV1ConfigurationRouteHandler,
  getV1ConfigurationNameRouteHandler,
  putV1ConfigurationNameRouteHandler,
  getV1CronCliTokenRouteHandler,
  getV1UsersRouteHandler,
  postV1UsersRouteHandler,
  getV1UsersIdRouteHandler,
  putV1UsersIdRouteHandler,
  deleteV1UsersIdRouteHandler,
  getV1PreferencesRouteHandler,
  postV1PreferencesRouteHandler,
  getV1PreferencesNameRouteHandler,
  putV1PreferencesNameRouteHandler,
  getV1WebhooksIdMessagesRouteHandler,
  getV1WebhooksIdMessagesMessageIdRouteHandler,
  deleteV1WebhooksIdMessagesMessageIdRouteHandler,
  getV1WebhooksIdMessagesMessageIdAttemptsRouteHandler,
  getV1WebhooksIdMessagesMessageIdAttemptsAttemptIdRouteHandler,
  deleteV1WebhooksIdMessagesMessageIdAttemptsAttemptIdRouteHandler,
  postV1WebhooksIdSubmitRouteHandler,
  postV1WebhooksIdTriggerTransactionTransactionIdRouteHandler,
  getV1WebhooksRouteHandler,
  postV1WebhooksRouteHandler,
  getV1WebhooksIdRouteHandler,
  putV1WebhooksIdRouteHandler,
  deleteV1WebhooksIdRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getV1AutocompleteAccountsRoute, getV1AutocompleteAccountsRouteHandler)
  .openapi(getV1AutocompleteBillsRoute, getV1AutocompleteBillsRouteHandler)
  .openapi(getV1AutocompleteBudgetsRoute, getV1AutocompleteBudgetsRouteHandler)
  .openapi(getV1AutocompleteCategoriesRoute, getV1AutocompleteCategoriesRouteHandler)
  .openapi(getV1AutocompleteCurrenciesRoute, getV1AutocompleteCurrenciesRouteHandler)
  .openapi(getV1AutocompleteObjectGroupsRoute, getV1AutocompleteObjectGroupsRouteHandler)
  .openapi(getV1AutocompletePiggyBanksRoute, getV1AutocompletePiggyBanksRouteHandler)
  .openapi(getV1AutocompleteRecurringRoute, getV1AutocompleteRecurringRouteHandler)
  .openapi(getV1AutocompleteRuleGroupsRoute, getV1AutocompleteRuleGroupsRouteHandler)
  .openapi(getV1AutocompleteRulesRoute, getV1AutocompleteRulesRouteHandler)
  .openapi(getV1AutocompleteSubscriptionsRoute, getV1AutocompleteSubscriptionsRouteHandler)
  .openapi(getV1AutocompleteTagsRoute, getV1AutocompleteTagsRouteHandler)
  .openapi(getV1AutocompleteTransactionTypesRoute, getV1AutocompleteTransactionTypesRouteHandler)
  .openapi(getV1AutocompleteTransactionsRoute, getV1AutocompleteTransactionsRouteHandler)
  .openapi(
    getV1AutocompleteTransactionsWithMetaRoute,
    getV1AutocompleteTransactionsWithMetaRouteHandler,
  )
  .openapi(getV1ChartAccountOverviewRoute, getV1ChartAccountOverviewRouteHandler)
  .openapi(getV1ChartBalanceBalanceRoute, getV1ChartBalanceBalanceRouteHandler)
  .openapi(getV1ChartBudgetOverviewRoute, getV1ChartBudgetOverviewRouteHandler)
  .openapi(getV1ChartBudgetOverviewWithLimitsRoute, getV1ChartBudgetOverviewWithLimitsRouteHandler)
  .openapi(getV1ChartCategoryOverviewRoute, getV1ChartCategoryOverviewRouteHandler)
  .openapi(postV1DataBulkTransactionsRoute, postV1DataBulkTransactionsRouteHandler)
  .openapi(deleteV1DataDestroyRoute, deleteV1DataDestroyRouteHandler)
  .openapi(getV1DataExportAccountsRoute, getV1DataExportAccountsRouteHandler)
  .openapi(getV1DataExportBillsRoute, getV1DataExportBillsRouteHandler)
  .openapi(getV1DataExportSubscriptionsRoute, getV1DataExportSubscriptionsRouteHandler)
  .openapi(getV1DataExportBudgetsRoute, getV1DataExportBudgetsRouteHandler)
  .openapi(getV1DataExportCategoriesRoute, getV1DataExportCategoriesRouteHandler)
  .openapi(getV1DataExportPiggyBanksRoute, getV1DataExportPiggyBanksRouteHandler)
  .openapi(getV1DataExportRecurringRoute, getV1DataExportRecurringRouteHandler)
  .openapi(getV1DataExportRulesRoute, getV1DataExportRulesRouteHandler)
  .openapi(getV1DataExportTagsRoute, getV1DataExportTagsRouteHandler)
  .openapi(getV1DataExportTransactionsRoute, getV1DataExportTransactionsRouteHandler)
  .openapi(deleteV1DataPurgeRoute, deleteV1DataPurgeRouteHandler)
  .openapi(getV1InsightExpenseExpenseRoute, getV1InsightExpenseExpenseRouteHandler)
  .openapi(getV1InsightExpenseAssetRoute, getV1InsightExpenseAssetRouteHandler)
  .openapi(getV1InsightIncomeRevenueRoute, getV1InsightIncomeRevenueRouteHandler)
  .openapi(getV1InsightIncomeAssetRoute, getV1InsightIncomeAssetRouteHandler)
  .openapi(getV1InsightTransferAssetRoute, getV1InsightTransferAssetRouteHandler)
  .openapi(getV1InsightExpenseBillRoute, getV1InsightExpenseBillRouteHandler)
  .openapi(getV1InsightExpenseNoBillRoute, getV1InsightExpenseNoBillRouteHandler)
  .openapi(getV1InsightExpenseBudgetRoute, getV1InsightExpenseBudgetRouteHandler)
  .openapi(getV1InsightExpenseNoBudgetRoute, getV1InsightExpenseNoBudgetRouteHandler)
  .openapi(getV1InsightExpenseCategoryRoute, getV1InsightExpenseCategoryRouteHandler)
  .openapi(getV1InsightExpenseNoCategoryRoute, getV1InsightExpenseNoCategoryRouteHandler)
  .openapi(getV1InsightIncomeCategoryRoute, getV1InsightIncomeCategoryRouteHandler)
  .openapi(getV1InsightIncomeNoCategoryRoute, getV1InsightIncomeNoCategoryRouteHandler)
  .openapi(getV1InsightTransferCategoryRoute, getV1InsightTransferCategoryRouteHandler)
  .openapi(getV1InsightTransferNoCategoryRoute, getV1InsightTransferNoCategoryRouteHandler)
  .openapi(getV1InsightExpenseTagRoute, getV1InsightExpenseTagRouteHandler)
  .openapi(getV1InsightExpenseNoTagRoute, getV1InsightExpenseNoTagRouteHandler)
  .openapi(getV1InsightIncomeTagRoute, getV1InsightIncomeTagRouteHandler)
  .openapi(getV1InsightIncomeNoTagRoute, getV1InsightIncomeNoTagRouteHandler)
  .openapi(getV1InsightTransferTagRoute, getV1InsightTransferTagRouteHandler)
  .openapi(getV1InsightTransferNoTagRoute, getV1InsightTransferNoTagRouteHandler)
  .openapi(getV1InsightExpenseTotalRoute, getV1InsightExpenseTotalRouteHandler)
  .openapi(getV1InsightIncomeTotalRoute, getV1InsightIncomeTotalRouteHandler)
  .openapi(getV1InsightTransferTotalRoute, getV1InsightTransferTotalRouteHandler)
  .openapi(getV1AccountsIdTransactionsRoute, getV1AccountsIdTransactionsRouteHandler)
  .openapi(getV1AccountsIdAttachmentsRoute, getV1AccountsIdAttachmentsRouteHandler)
  .openapi(getV1AccountsIdPiggyBanksRoute, getV1AccountsIdPiggyBanksRouteHandler)
  .openapi(getV1AccountsRoute, getV1AccountsRouteHandler)
  .openapi(postV1AccountsRoute, postV1AccountsRouteHandler)
  .openapi(getV1AccountsIdRoute, getV1AccountsIdRouteHandler)
  .openapi(putV1AccountsIdRoute, putV1AccountsIdRouteHandler)
  .openapi(deleteV1AccountsIdRoute, deleteV1AccountsIdRouteHandler)
  .openapi(getV1AttachmentsRoute, getV1AttachmentsRouteHandler)
  .openapi(postV1AttachmentsRoute, postV1AttachmentsRouteHandler)
  .openapi(getV1AttachmentsIdRoute, getV1AttachmentsIdRouteHandler)
  .openapi(putV1AttachmentsIdRoute, putV1AttachmentsIdRouteHandler)
  .openapi(deleteV1AttachmentsIdRoute, deleteV1AttachmentsIdRouteHandler)
  .openapi(getV1AttachmentsIdDownloadRoute, getV1AttachmentsIdDownloadRouteHandler)
  .openapi(postV1AttachmentsIdUploadRoute, postV1AttachmentsIdUploadRouteHandler)
  .openapi(getV1AvailableBudgetsRoute, getV1AvailableBudgetsRouteHandler)
  .openapi(getV1AvailableBudgetsIdRoute, getV1AvailableBudgetsIdRouteHandler)
  .openapi(getV1BillsIdAttachmentsRoute, getV1BillsIdAttachmentsRouteHandler)
  .openapi(getV1BillsIdRulesRoute, getV1BillsIdRulesRouteHandler)
  .openapi(getV1BillsIdTransactionsRoute, getV1BillsIdTransactionsRouteHandler)
  .openapi(getV1BillsRoute, getV1BillsRouteHandler)
  .openapi(postV1BillsRoute, postV1BillsRouteHandler)
  .openapi(getV1BillsIdRoute, getV1BillsIdRouteHandler)
  .openapi(putV1BillsIdRoute, putV1BillsIdRouteHandler)
  .openapi(deleteV1BillsIdRoute, deleteV1BillsIdRouteHandler)
  .openapi(
    getV1BudgetsIdLimitsLimitIdTransactionsRoute,
    getV1BudgetsIdLimitsLimitIdTransactionsRouteHandler,
  )
  .openapi(getV1BudgetsIdLimitsRoute, getV1BudgetsIdLimitsRouteHandler)
  .openapi(postV1BudgetsIdLimitsRoute, postV1BudgetsIdLimitsRouteHandler)
  .openapi(getV1BudgetsIdLimitsLimitIdRoute, getV1BudgetsIdLimitsLimitIdRouteHandler)
  .openapi(putV1BudgetsIdLimitsLimitIdRoute, putV1BudgetsIdLimitsLimitIdRouteHandler)
  .openapi(deleteV1BudgetsIdLimitsLimitIdRoute, deleteV1BudgetsIdLimitsLimitIdRouteHandler)
  .openapi(getV1BudgetLimitsRoute, getV1BudgetLimitsRouteHandler)
  .openapi(getV1BudgetsIdTransactionsRoute, getV1BudgetsIdTransactionsRouteHandler)
  .openapi(getV1BudgetsIdAttachmentsRoute, getV1BudgetsIdAttachmentsRouteHandler)
  .openapi(
    getV1BudgetsTransactionsWithoutBudgetRoute,
    getV1BudgetsTransactionsWithoutBudgetRouteHandler,
  )
  .openapi(getV1BudgetsRoute, getV1BudgetsRouteHandler)
  .openapi(postV1BudgetsRoute, postV1BudgetsRouteHandler)
  .openapi(getV1BudgetsIdRoute, getV1BudgetsIdRouteHandler)
  .openapi(putV1BudgetsIdRoute, putV1BudgetsIdRouteHandler)
  .openapi(deleteV1BudgetsIdRoute, deleteV1BudgetsIdRouteHandler)
  .openapi(getV1CategoriesIdTransactionsRoute, getV1CategoriesIdTransactionsRouteHandler)
  .openapi(getV1CategoriesIdAttachmentsRoute, getV1CategoriesIdAttachmentsRouteHandler)
  .openapi(getV1CategoriesRoute, getV1CategoriesRouteHandler)
  .openapi(postV1CategoriesRoute, postV1CategoriesRouteHandler)
  .openapi(getV1CategoriesIdRoute, getV1CategoriesIdRouteHandler)
  .openapi(putV1CategoriesIdRoute, putV1CategoriesIdRouteHandler)
  .openapi(deleteV1CategoriesIdRoute, deleteV1CategoriesIdRouteHandler)
  .openapi(getV1ExchangeRatesRoute, getV1ExchangeRatesRouteHandler)
  .openapi(postV1ExchangeRatesRoute, postV1ExchangeRatesRouteHandler)
  .openapi(getV1ExchangeRatesIdRoute, getV1ExchangeRatesIdRouteHandler)
  .openapi(deleteV1ExchangeRatesIdRoute, deleteV1ExchangeRatesIdRouteHandler)
  .openapi(putV1ExchangeRatesIdRoute, putV1ExchangeRatesIdRouteHandler)
  .openapi(getV1ExchangeRatesFromToRoute, getV1ExchangeRatesFromToRouteHandler)
  .openapi(deleteV1ExchangeRatesFromToRoute, deleteV1ExchangeRatesFromToRouteHandler)
  .openapi(getV1ExchangeRatesFromToDateRoute, getV1ExchangeRatesFromToDateRouteHandler)
  .openapi(deleteV1ExchangeRatesFromToDateRoute, deleteV1ExchangeRatesFromToDateRouteHandler)
  .openapi(putV1ExchangeRatesFromToDateRoute, putV1ExchangeRatesFromToDateRouteHandler)
  .openapi(postV1ExchangeRatesByDateDateRoute, postV1ExchangeRatesByDateDateRouteHandler)
  .openapi(
    postV1ExchangeRatesByCurrenciesFromToRoute,
    postV1ExchangeRatesByCurrenciesFromToRouteHandler,
  )
  .openapi(getV1LinkTypesIdTransactionsRoute, getV1LinkTypesIdTransactionsRouteHandler)
  .openapi(getV1LinkTypesRoute, getV1LinkTypesRouteHandler)
  .openapi(postV1LinkTypesRoute, postV1LinkTypesRouteHandler)
  .openapi(getV1LinkTypesIdRoute, getV1LinkTypesIdRouteHandler)
  .openapi(putV1LinkTypesIdRoute, putV1LinkTypesIdRouteHandler)
  .openapi(deleteV1LinkTypesIdRoute, deleteV1LinkTypesIdRouteHandler)
  .openapi(getV1TransactionLinksRoute, getV1TransactionLinksRouteHandler)
  .openapi(postV1TransactionLinksRoute, postV1TransactionLinksRouteHandler)
  .openapi(getV1TransactionLinksIdRoute, getV1TransactionLinksIdRouteHandler)
  .openapi(deleteV1TransactionLinksIdRoute, deleteV1TransactionLinksIdRouteHandler)
  .openapi(putV1TransactionLinksIdRoute, putV1TransactionLinksIdRouteHandler)
  .openapi(getV1ObjectGroupsIdPiggyBanksRoute, getV1ObjectGroupsIdPiggyBanksRouteHandler)
  .openapi(getV1ObjectGroupsIdBillsRoute, getV1ObjectGroupsIdBillsRouteHandler)
  .openapi(getV1ObjectGroupsRoute, getV1ObjectGroupsRouteHandler)
  .openapi(getV1ObjectGroupsIdRoute, getV1ObjectGroupsIdRouteHandler)
  .openapi(putV1ObjectGroupsIdRoute, putV1ObjectGroupsIdRouteHandler)
  .openapi(deleteV1ObjectGroupsIdRoute, deleteV1ObjectGroupsIdRouteHandler)
  .openapi(getV1PiggyBanksIdEventsRoute, getV1PiggyBanksIdEventsRouteHandler)
  .openapi(getV1PiggyBanksIdAttachmentsRoute, getV1PiggyBanksIdAttachmentsRouteHandler)
  .openapi(getV1PiggyBanksIdAccountsRoute, getV1PiggyBanksIdAccountsRouteHandler)
  .openapi(getV1PiggyBanksRoute, getV1PiggyBanksRouteHandler)
  .openapi(postV1PiggyBanksRoute, postV1PiggyBanksRouteHandler)
  .openapi(getV1PiggyBanksIdRoute, getV1PiggyBanksIdRouteHandler)
  .openapi(putV1PiggyBanksIdRoute, putV1PiggyBanksIdRouteHandler)
  .openapi(deleteV1PiggyBanksIdRoute, deleteV1PiggyBanksIdRouteHandler)
  .openapi(getV1RecurrencesIdTransactionsRoute, getV1RecurrencesIdTransactionsRouteHandler)
  .openapi(getV1RecurrencesRoute, getV1RecurrencesRouteHandler)
  .openapi(postV1RecurrencesRoute, postV1RecurrencesRouteHandler)
  .openapi(getV1RecurrencesIdRoute, getV1RecurrencesIdRouteHandler)
  .openapi(putV1RecurrencesIdRoute, putV1RecurrencesIdRouteHandler)
  .openapi(deleteV1RecurrencesIdRoute, deleteV1RecurrencesIdRouteHandler)
  .openapi(postV1RecurrencesIdTriggerRoute, postV1RecurrencesIdTriggerRouteHandler)
  .openapi(getV1RuleGroupsIdRulesRoute, getV1RuleGroupsIdRulesRouteHandler)
  .openapi(getV1RuleGroupsIdTestRoute, getV1RuleGroupsIdTestRouteHandler)
  .openapi(postV1RuleGroupsIdTriggerRoute, postV1RuleGroupsIdTriggerRouteHandler)
  .openapi(getV1RuleGroupsRoute, getV1RuleGroupsRouteHandler)
  .openapi(postV1RuleGroupsRoute, postV1RuleGroupsRouteHandler)
  .openapi(getV1RuleGroupsIdRoute, getV1RuleGroupsIdRouteHandler)
  .openapi(putV1RuleGroupsIdRoute, putV1RuleGroupsIdRouteHandler)
  .openapi(deleteV1RuleGroupsIdRoute, deleteV1RuleGroupsIdRouteHandler)
  .openapi(getV1RulesIdTestRoute, getV1RulesIdTestRouteHandler)
  .openapi(postV1RulesIdTriggerRoute, postV1RulesIdTriggerRouteHandler)
  .openapi(getV1RulesRoute, getV1RulesRouteHandler)
  .openapi(postV1RulesRoute, postV1RulesRouteHandler)
  .openapi(getV1RulesIdRoute, getV1RulesIdRouteHandler)
  .openapi(putV1RulesIdRoute, putV1RulesIdRouteHandler)
  .openapi(deleteV1RulesIdRoute, deleteV1RulesIdRouteHandler)
  .openapi(getV1RulesValidateExpressionRoute, getV1RulesValidateExpressionRouteHandler)
  .openapi(getV1SubscriptionsIdAttachmentsRoute, getV1SubscriptionsIdAttachmentsRouteHandler)
  .openapi(getV1SubscriptionsIdRulesRoute, getV1SubscriptionsIdRulesRouteHandler)
  .openapi(getV1SubscriptionsIdTransactionsRoute, getV1SubscriptionsIdTransactionsRouteHandler)
  .openapi(getV1SubscriptionsRoute, getV1SubscriptionsRouteHandler)
  .openapi(postV1SubscriptionsRoute, postV1SubscriptionsRouteHandler)
  .openapi(getV1SubscriptionsIdRoute, getV1SubscriptionsIdRouteHandler)
  .openapi(putV1SubscriptionsIdRoute, putV1SubscriptionsIdRouteHandler)
  .openapi(deleteV1SubscriptionsIdRoute, deleteV1SubscriptionsIdRouteHandler)
  .openapi(getV1TagsTagAttachmentsRoute, getV1TagsTagAttachmentsRouteHandler)
  .openapi(getV1TagsTagTransactionsRoute, getV1TagsTagTransactionsRouteHandler)
  .openapi(getV1TagsRoute, getV1TagsRouteHandler)
  .openapi(postV1TagsRoute, postV1TagsRouteHandler)
  .openapi(getV1TagsTagRoute, getV1TagsTagRouteHandler)
  .openapi(putV1TagsTagRoute, putV1TagsTagRouteHandler)
  .openapi(deleteV1TagsTagRoute, deleteV1TagsTagRouteHandler)
  .openapi(getV1CurrenciesCodeAccountsRoute, getV1CurrenciesCodeAccountsRouteHandler)
  .openapi(
    getV1CurrenciesCodeAvailableBudgetsRoute,
    getV1CurrenciesCodeAvailableBudgetsRouteHandler,
  )
  .openapi(getV1CurrenciesCodeBillsRoute, getV1CurrenciesCodeBillsRouteHandler)
  .openapi(getV1CurrenciesCodeBudgetLimitsRoute, getV1CurrenciesCodeBudgetLimitsRouteHandler)
  .openapi(getV1CurrenciesCodeRecurrencesRoute, getV1CurrenciesCodeRecurrencesRouteHandler)
  .openapi(getV1CurrenciesCodeRulesRoute, getV1CurrenciesCodeRulesRouteHandler)
  .openapi(getV1CurrenciesCodeTransactionsRoute, getV1CurrenciesCodeTransactionsRouteHandler)
  .openapi(getV1CurrenciesCodeCerRoute, getV1CurrenciesCodeCerRouteHandler)
  .openapi(getV1CurrenciesRoute, getV1CurrenciesRouteHandler)
  .openapi(postV1CurrenciesRoute, postV1CurrenciesRouteHandler)
  .openapi(postV1CurrenciesCodeEnableRoute, postV1CurrenciesCodeEnableRouteHandler)
  .openapi(postV1CurrenciesCodeDisableRoute, postV1CurrenciesCodeDisableRouteHandler)
  .openapi(postV1CurrenciesCodePrimaryRoute, postV1CurrenciesCodePrimaryRouteHandler)
  .openapi(getV1CurrenciesCodeRoute, getV1CurrenciesCodeRouteHandler)
  .openapi(putV1CurrenciesCodeRoute, putV1CurrenciesCodeRouteHandler)
  .openapi(deleteV1CurrenciesCodeRoute, deleteV1CurrenciesCodeRouteHandler)
  .openapi(getV1CurrenciesPrimaryRoute, getV1CurrenciesPrimaryRouteHandler)
  .openapi(getV1CurrenciesDefaultRoute, getV1CurrenciesDefaultRouteHandler)
  .openapi(getV1TransactionJournalsIdLinksRoute, getV1TransactionJournalsIdLinksRouteHandler)
  .openapi(getV1TransactionJournalsIdRoute, getV1TransactionJournalsIdRouteHandler)
  .openapi(deleteV1TransactionJournalsIdRoute, deleteV1TransactionJournalsIdRouteHandler)
  .openapi(getV1TransactionsIdAttachmentsRoute, getV1TransactionsIdAttachmentsRouteHandler)
  .openapi(getV1TransactionsIdPiggyBankEventsRoute, getV1TransactionsIdPiggyBankEventsRouteHandler)
  .openapi(getV1TransactionsRoute, getV1TransactionsRouteHandler)
  .openapi(postV1TransactionsRoute, postV1TransactionsRouteHandler)
  .openapi(getV1TransactionsIdRoute, getV1TransactionsIdRouteHandler)
  .openapi(putV1TransactionsIdRoute, putV1TransactionsIdRouteHandler)
  .openapi(deleteV1TransactionsIdRoute, deleteV1TransactionsIdRouteHandler)
  .openapi(getV1UserGroupsRoute, getV1UserGroupsRouteHandler)
  .openapi(getV1UserGroupsIdRoute, getV1UserGroupsIdRouteHandler)
  .openapi(putV1UserGroupsIdRoute, putV1UserGroupsIdRouteHandler)
  .openapi(getV1SearchAccountsRoute, getV1SearchAccountsRouteHandler)
  .openapi(getV1SearchTransactionsRoute, getV1SearchTransactionsRouteHandler)
  .openapi(getV1SearchTransactionsCountRoute, getV1SearchTransactionsCountRouteHandler)
  .openapi(getV1SummaryBasicRoute, getV1SummaryBasicRouteHandler)
  .openapi(getV1AboutRoute, getV1AboutRouteHandler)
  .openapi(getV1AboutUserRoute, getV1AboutUserRouteHandler)
  .openapi(getV1ReleaseNotesVersionRoute, getV1ReleaseNotesVersionRouteHandler)
  .openapi(postV1BatchFinishRoute, postV1BatchFinishRouteHandler)
  .openapi(getV1ConfigurationRoute, getV1ConfigurationRouteHandler)
  .openapi(getV1ConfigurationNameRoute, getV1ConfigurationNameRouteHandler)
  .openapi(putV1ConfigurationNameRoute, putV1ConfigurationNameRouteHandler)
  .openapi(getV1CronCliTokenRoute, getV1CronCliTokenRouteHandler)
  .openapi(getV1UsersRoute, getV1UsersRouteHandler)
  .openapi(postV1UsersRoute, postV1UsersRouteHandler)
  .openapi(getV1UsersIdRoute, getV1UsersIdRouteHandler)
  .openapi(putV1UsersIdRoute, putV1UsersIdRouteHandler)
  .openapi(deleteV1UsersIdRoute, deleteV1UsersIdRouteHandler)
  .openapi(getV1PreferencesRoute, getV1PreferencesRouteHandler)
  .openapi(postV1PreferencesRoute, postV1PreferencesRouteHandler)
  .openapi(getV1PreferencesNameRoute, getV1PreferencesNameRouteHandler)
  .openapi(putV1PreferencesNameRoute, putV1PreferencesNameRouteHandler)
  .openapi(getV1WebhooksIdMessagesRoute, getV1WebhooksIdMessagesRouteHandler)
  .openapi(getV1WebhooksIdMessagesMessageIdRoute, getV1WebhooksIdMessagesMessageIdRouteHandler)
  .openapi(
    deleteV1WebhooksIdMessagesMessageIdRoute,
    deleteV1WebhooksIdMessagesMessageIdRouteHandler,
  )
  .openapi(
    getV1WebhooksIdMessagesMessageIdAttemptsRoute,
    getV1WebhooksIdMessagesMessageIdAttemptsRouteHandler,
  )
  .openapi(
    getV1WebhooksIdMessagesMessageIdAttemptsAttemptIdRoute,
    getV1WebhooksIdMessagesMessageIdAttemptsAttemptIdRouteHandler,
  )
  .openapi(
    deleteV1WebhooksIdMessagesMessageIdAttemptsAttemptIdRoute,
    deleteV1WebhooksIdMessagesMessageIdAttemptsAttemptIdRouteHandler,
  )
  .openapi(postV1WebhooksIdSubmitRoute, postV1WebhooksIdSubmitRouteHandler)
  .openapi(
    postV1WebhooksIdTriggerTransactionTransactionIdRoute,
    postV1WebhooksIdTriggerTransactionTransactionIdRouteHandler,
  )
  .openapi(getV1WebhooksRoute, getV1WebhooksRouteHandler)
  .openapi(postV1WebhooksRoute, postV1WebhooksRouteHandler)
  .openapi(getV1WebhooksIdRoute, getV1WebhooksIdRouteHandler)
  .openapi(putV1WebhooksIdRoute, putV1WebhooksIdRouteHandler)
  .openapi(deleteV1WebhooksIdRoute, deleteV1WebhooksIdRouteHandler)

export default app
