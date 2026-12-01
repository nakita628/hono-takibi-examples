import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getApi1PartnersRoute,
  postApi1PartnersRoute,
  getApi1PartnersIdRoute,
  putApi1PartnersIdRoute,
  deleteApi1PartnersIdRoute,
  putApi1PartnersCodeCodeRoute,
  putApi1PartnersUpsertByCodeRoute,
  getApi1FormsSelectablesRoute,
  getApi1AccountItemsIdRoute,
  putApi1AccountItemsIdRoute,
  deleteApi1AccountItemsIdRoute,
  getApi1AccountItemsRoute,
  postApi1AccountItemsRoute,
  putApi1AccountItemsCodeUpsertRoute,
  getApi1TagsRoute,
  postApi1TagsRoute,
  getApi1TagsIdRoute,
  putApi1TagsIdRoute,
  deleteApi1TagsIdRoute,
  getApi1SectionsRoute,
  postApi1SectionsRoute,
  getApi1SectionsIdRoute,
  putApi1SectionsIdRoute,
  deleteApi1SectionsIdRoute,
  putApi1SectionsCodeUpsertRoute,
  getApi1InvoicesRoute,
  getApi1InvoicesIdRoute,
  getApi1QuotationsRoute,
  getApi1QuotationsIdRoute,
  getApi1DealsRoute,
  postApi1DealsRoute,
  getApi1DealsIdRoute,
  putApi1DealsIdRoute,
  deleteApi1DealsIdRoute,
  postApi1DealsIdRenewsRoute,
  putApi1DealsIdRenewsRenewIdRoute,
  deleteApi1DealsIdRenewsRenewIdRoute,
  postApi1DealsIdPaymentsRoute,
  putApi1DealsIdPaymentsPaymentIdRoute,
  deleteApi1DealsIdPaymentsPaymentIdRoute,
  getApi1ManualJournalsRoute,
  postApi1ManualJournalsRoute,
  getApi1ManualJournalsIdRoute,
  putApi1ManualJournalsIdRoute,
  deleteApi1ManualJournalsIdRoute,
  getApi1UsersRoute,
  getApi1UsersMeRoute,
  putApi1UsersMeRoute,
  getApi1UsersCapabilitiesRoute,
  getApi1CompaniesRoute,
  getApi1CompaniesIdRoute,
  getApi1ItemsRoute,
  postApi1ItemsRoute,
  getApi1ItemsIdRoute,
  putApi1ItemsIdRoute,
  deleteApi1ItemsIdRoute,
  putApi1ItemsCodeUpsertRoute,
  getApi1TaxesCodesRoute,
  getApi1TaxesCodesCodeRoute,
  getApi1TaxesCompaniesCompanyIdRoute,
  getApi1WalletablesRoute,
  postApi1WalletablesRoute,
  getApi1WalletablesTypeIdRoute,
  putApi1WalletablesTypeIdRoute,
  deleteApi1WalletablesTypeIdRoute,
  getApi1BanksRoute,
  getApi1BanksIdRoute,
  getApi1TransfersRoute,
  postApi1TransfersRoute,
  getApi1TransfersIdRoute,
  putApi1TransfersIdRoute,
  deleteApi1TransfersIdRoute,
  getApi1WalletTxnsRoute,
  postApi1WalletTxnsRoute,
  getApi1WalletTxnsIdRoute,
  deleteApi1WalletTxnsIdRoute,
  postApi1WalletTxnsIdReconcileRoute,
  postApi1WalletTxnsIdCreateDealRoute,
  postApi1WalletTxnsIdCreateTransferRoute,
  postApi1WalletTxnsIdCreatePrivateDealRoute,
  postApi1WalletTxnsIdIgnoreRoute,
  postApi1WalletTxnsIdResetRoute,
  getApi1JournalsRoute,
  getApi1JournalsReportsIdStatusRoute,
  getApi1JournalsReportsIdDownloadRoute,
  postApi1JournalsSearchRoute,
  getApi1ReportsTrialBsRoute,
  getApi1ReportsTrialBsTwoYearsRoute,
  getApi1ReportsTrialBsThreeYearsRoute,
  getApi1ReportsTrialPlRoute,
  getApi1ReportsTrialPlTwoYearsRoute,
  getApi1ReportsTrialPlThreeYearsRoute,
  getApi1ReportsTrialPlSectionsRoute,
  getApi1ReportsTrialPlSegment1TagsRoute,
  getApi1ReportsTrialPlSegment2TagsRoute,
  getApi1ReportsTrialPlSegment3TagsRoute,
  getApi1ReportsTrialCrRoute,
  getApi1ReportsTrialCrTwoYearsRoute,
  getApi1ReportsTrialCrThreeYearsRoute,
  getApi1ReportsTrialCrSectionsRoute,
  getApi1ReportsTrialCrSegment1TagsRoute,
  getApi1ReportsTrialCrSegment2TagsRoute,
  getApi1ReportsTrialCrSegment3TagsRoute,
  getApi1ReportsGeneralLedgersRoute,
  getApi1ReceiptsRoute,
  postApi1ReceiptsRoute,
  getApi1ReceiptsIdRoute,
  putApi1ReceiptsIdRoute,
  deleteApi1ReceiptsIdRoute,
  getApi1ReceiptsIdDownloadRoute,
  getApi1ExpenseApplicationsRoute,
  postApi1ExpenseApplicationsRoute,
  getApi1ExpenseApplicationsIdRoute,
  putApi1ExpenseApplicationsIdRoute,
  deleteApi1ExpenseApplicationsIdRoute,
  postApi1ExpenseApplicationsIdActionsRoute,
  putApi1ExpenseApplicationsIdParentApprovableRequestsRoute,
  getApi1ExpenseApplicationsCurrenciesRoute,
  postApi1ExpenseApplicationsCurrenciesRoute,
  getApi1ExpenseApplicationsCurrenciesIdRoute,
  putApi1ExpenseApplicationsCurrenciesIdRoute,
  deleteApi1ExpenseApplicationsCurrenciesIdRoute,
  getApi1ExpenseApplicationsFormRoute,
  putApi1ExpenseApplicationsFormRoute,
  postApi1ExpenseApplicationsAmountCalculationsRoute,
  getApi1ExpenseApplicationLineTemplatesRoute,
  postApi1ExpenseApplicationLineTemplatesRoute,
  getApi1ExpenseApplicationLineTemplatesIdRoute,
  putApi1ExpenseApplicationLineTemplatesIdRoute,
  deleteApi1ExpenseApplicationLineTemplatesIdRoute,
  getApi1PaymentRequestsRoute,
  postApi1PaymentRequestsRoute,
  getApi1PaymentRequestsIdRoute,
  putApi1PaymentRequestsIdRoute,
  deleteApi1PaymentRequestsIdRoute,
  postApi1PaymentRequestsIdActionsRoute,
  getApi1ApprovalRequestsRoute,
  postApi1ApprovalRequestsRoute,
  getApi1ApprovalRequestsIdRoute,
  putApi1ApprovalRequestsIdRoute,
  deleteApi1ApprovalRequestsIdRoute,
  postApi1ApprovalRequestsIdActionsRoute,
  getApi1ApprovalRequestsFormsRoute,
  getApi1ApprovalRequestsFormsIdRoute,
  getApi1PurchaseRequestsRoute,
  postApi1PurchaseRequestsRoute,
  getApi1PurchaseRequestsIdRoute,
  putApi1PurchaseRequestsIdRoute,
  deleteApi1PurchaseRequestsIdRoute,
  getApi1PurchaseRequestsFormsRoute,
  getApi1PurchaseRequestsFormsIdRoute,
  postApi1PurchaseRequestsIdActionsRoute,
  getApi1PurchaseRequestsPurchaseRequestIdPurchaseBudgetRoute,
  getApi1ApprovalFlowRoutesRoute,
  getApi1ApprovalFlowRoutesIdRoute,
  getApi1SegmentsSegmentIdTagsRoute,
  postApi1SegmentsSegmentIdTagsRoute,
  putApi1SegmentsSegmentIdTagsIdRoute,
  deleteApi1SegmentsSegmentIdTagsIdRoute,
  putApi1SegmentsSegmentIdTagsCodeUpsertRoute,
  getApi1FixedAssetsRoute,
  postApi1AccountGroupsRoute,
  getApi1UserMatchersRoute,
  postApi1UserMatchersRoute,
  getApi1UserMatchersIdRoute,
  putApi1UserMatchersIdRoute,
  deleteApi1UserMatchersIdRoute,
  postApi1UserMatchersApplyRoute,
} from './routes'
import {
  getApi1PartnersRouteHandler,
  postApi1PartnersRouteHandler,
  getApi1PartnersIdRouteHandler,
  putApi1PartnersIdRouteHandler,
  deleteApi1PartnersIdRouteHandler,
  putApi1PartnersCodeCodeRouteHandler,
  putApi1PartnersUpsertByCodeRouteHandler,
  getApi1FormsSelectablesRouteHandler,
  getApi1AccountItemsIdRouteHandler,
  putApi1AccountItemsIdRouteHandler,
  deleteApi1AccountItemsIdRouteHandler,
  getApi1AccountItemsRouteHandler,
  postApi1AccountItemsRouteHandler,
  putApi1AccountItemsCodeUpsertRouteHandler,
  getApi1TagsRouteHandler,
  postApi1TagsRouteHandler,
  getApi1TagsIdRouteHandler,
  putApi1TagsIdRouteHandler,
  deleteApi1TagsIdRouteHandler,
  getApi1SectionsRouteHandler,
  postApi1SectionsRouteHandler,
  getApi1SectionsIdRouteHandler,
  putApi1SectionsIdRouteHandler,
  deleteApi1SectionsIdRouteHandler,
  putApi1SectionsCodeUpsertRouteHandler,
  getApi1InvoicesRouteHandler,
  getApi1InvoicesIdRouteHandler,
  getApi1QuotationsRouteHandler,
  getApi1QuotationsIdRouteHandler,
  getApi1DealsRouteHandler,
  postApi1DealsRouteHandler,
  getApi1DealsIdRouteHandler,
  putApi1DealsIdRouteHandler,
  deleteApi1DealsIdRouteHandler,
  postApi1DealsIdRenewsRouteHandler,
  putApi1DealsIdRenewsRenewIdRouteHandler,
  deleteApi1DealsIdRenewsRenewIdRouteHandler,
  postApi1DealsIdPaymentsRouteHandler,
  putApi1DealsIdPaymentsPaymentIdRouteHandler,
  deleteApi1DealsIdPaymentsPaymentIdRouteHandler,
  getApi1ManualJournalsRouteHandler,
  postApi1ManualJournalsRouteHandler,
  getApi1ManualJournalsIdRouteHandler,
  putApi1ManualJournalsIdRouteHandler,
  deleteApi1ManualJournalsIdRouteHandler,
  getApi1UsersRouteHandler,
  getApi1UsersMeRouteHandler,
  putApi1UsersMeRouteHandler,
  getApi1UsersCapabilitiesRouteHandler,
  getApi1CompaniesRouteHandler,
  getApi1CompaniesIdRouteHandler,
  getApi1ItemsRouteHandler,
  postApi1ItemsRouteHandler,
  getApi1ItemsIdRouteHandler,
  putApi1ItemsIdRouteHandler,
  deleteApi1ItemsIdRouteHandler,
  putApi1ItemsCodeUpsertRouteHandler,
  getApi1TaxesCodesRouteHandler,
  getApi1TaxesCodesCodeRouteHandler,
  getApi1TaxesCompaniesCompanyIdRouteHandler,
  getApi1WalletablesRouteHandler,
  postApi1WalletablesRouteHandler,
  getApi1WalletablesTypeIdRouteHandler,
  putApi1WalletablesTypeIdRouteHandler,
  deleteApi1WalletablesTypeIdRouteHandler,
  getApi1BanksRouteHandler,
  getApi1BanksIdRouteHandler,
  getApi1TransfersRouteHandler,
  postApi1TransfersRouteHandler,
  getApi1TransfersIdRouteHandler,
  putApi1TransfersIdRouteHandler,
  deleteApi1TransfersIdRouteHandler,
  getApi1WalletTxnsRouteHandler,
  postApi1WalletTxnsRouteHandler,
  getApi1WalletTxnsIdRouteHandler,
  deleteApi1WalletTxnsIdRouteHandler,
  postApi1WalletTxnsIdReconcileRouteHandler,
  postApi1WalletTxnsIdCreateDealRouteHandler,
  postApi1WalletTxnsIdCreateTransferRouteHandler,
  postApi1WalletTxnsIdCreatePrivateDealRouteHandler,
  postApi1WalletTxnsIdIgnoreRouteHandler,
  postApi1WalletTxnsIdResetRouteHandler,
  getApi1JournalsRouteHandler,
  getApi1JournalsReportsIdStatusRouteHandler,
  getApi1JournalsReportsIdDownloadRouteHandler,
  postApi1JournalsSearchRouteHandler,
  getApi1ReportsTrialBsRouteHandler,
  getApi1ReportsTrialBsTwoYearsRouteHandler,
  getApi1ReportsTrialBsThreeYearsRouteHandler,
  getApi1ReportsTrialPlRouteHandler,
  getApi1ReportsTrialPlTwoYearsRouteHandler,
  getApi1ReportsTrialPlThreeYearsRouteHandler,
  getApi1ReportsTrialPlSectionsRouteHandler,
  getApi1ReportsTrialPlSegment1TagsRouteHandler,
  getApi1ReportsTrialPlSegment2TagsRouteHandler,
  getApi1ReportsTrialPlSegment3TagsRouteHandler,
  getApi1ReportsTrialCrRouteHandler,
  getApi1ReportsTrialCrTwoYearsRouteHandler,
  getApi1ReportsTrialCrThreeYearsRouteHandler,
  getApi1ReportsTrialCrSectionsRouteHandler,
  getApi1ReportsTrialCrSegment1TagsRouteHandler,
  getApi1ReportsTrialCrSegment2TagsRouteHandler,
  getApi1ReportsTrialCrSegment3TagsRouteHandler,
  getApi1ReportsGeneralLedgersRouteHandler,
  getApi1ReceiptsRouteHandler,
  postApi1ReceiptsRouteHandler,
  getApi1ReceiptsIdRouteHandler,
  putApi1ReceiptsIdRouteHandler,
  deleteApi1ReceiptsIdRouteHandler,
  getApi1ReceiptsIdDownloadRouteHandler,
  getApi1ExpenseApplicationsRouteHandler,
  postApi1ExpenseApplicationsRouteHandler,
  getApi1ExpenseApplicationsIdRouteHandler,
  putApi1ExpenseApplicationsIdRouteHandler,
  deleteApi1ExpenseApplicationsIdRouteHandler,
  postApi1ExpenseApplicationsIdActionsRouteHandler,
  putApi1ExpenseApplicationsIdParentApprovableRequestsRouteHandler,
  getApi1ExpenseApplicationsCurrenciesRouteHandler,
  postApi1ExpenseApplicationsCurrenciesRouteHandler,
  getApi1ExpenseApplicationsCurrenciesIdRouteHandler,
  putApi1ExpenseApplicationsCurrenciesIdRouteHandler,
  deleteApi1ExpenseApplicationsCurrenciesIdRouteHandler,
  getApi1ExpenseApplicationsFormRouteHandler,
  putApi1ExpenseApplicationsFormRouteHandler,
  postApi1ExpenseApplicationsAmountCalculationsRouteHandler,
  getApi1ExpenseApplicationLineTemplatesRouteHandler,
  postApi1ExpenseApplicationLineTemplatesRouteHandler,
  getApi1ExpenseApplicationLineTemplatesIdRouteHandler,
  putApi1ExpenseApplicationLineTemplatesIdRouteHandler,
  deleteApi1ExpenseApplicationLineTemplatesIdRouteHandler,
  getApi1PaymentRequestsRouteHandler,
  postApi1PaymentRequestsRouteHandler,
  getApi1PaymentRequestsIdRouteHandler,
  putApi1PaymentRequestsIdRouteHandler,
  deleteApi1PaymentRequestsIdRouteHandler,
  postApi1PaymentRequestsIdActionsRouteHandler,
  getApi1ApprovalRequestsRouteHandler,
  postApi1ApprovalRequestsRouteHandler,
  getApi1ApprovalRequestsIdRouteHandler,
  putApi1ApprovalRequestsIdRouteHandler,
  deleteApi1ApprovalRequestsIdRouteHandler,
  postApi1ApprovalRequestsIdActionsRouteHandler,
  getApi1ApprovalRequestsFormsRouteHandler,
  getApi1ApprovalRequestsFormsIdRouteHandler,
  getApi1PurchaseRequestsRouteHandler,
  postApi1PurchaseRequestsRouteHandler,
  getApi1PurchaseRequestsIdRouteHandler,
  putApi1PurchaseRequestsIdRouteHandler,
  deleteApi1PurchaseRequestsIdRouteHandler,
  getApi1PurchaseRequestsFormsRouteHandler,
  getApi1PurchaseRequestsFormsIdRouteHandler,
  postApi1PurchaseRequestsIdActionsRouteHandler,
  getApi1PurchaseRequestsPurchaseRequestIdPurchaseBudgetRouteHandler,
  getApi1ApprovalFlowRoutesRouteHandler,
  getApi1ApprovalFlowRoutesIdRouteHandler,
  getApi1SegmentsSegmentIdTagsRouteHandler,
  postApi1SegmentsSegmentIdTagsRouteHandler,
  putApi1SegmentsSegmentIdTagsIdRouteHandler,
  deleteApi1SegmentsSegmentIdTagsIdRouteHandler,
  putApi1SegmentsSegmentIdTagsCodeUpsertRouteHandler,
  getApi1FixedAssetsRouteHandler,
  postApi1AccountGroupsRouteHandler,
  getApi1UserMatchersRouteHandler,
  postApi1UserMatchersRouteHandler,
  getApi1UserMatchersIdRouteHandler,
  putApi1UserMatchersIdRouteHandler,
  deleteApi1UserMatchersIdRouteHandler,
  postApi1UserMatchersApplyRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getApi1PartnersRoute, getApi1PartnersRouteHandler)
  .openapi(postApi1PartnersRoute, postApi1PartnersRouteHandler)
  .openapi(getApi1PartnersIdRoute, getApi1PartnersIdRouteHandler)
  .openapi(putApi1PartnersIdRoute, putApi1PartnersIdRouteHandler)
  .openapi(deleteApi1PartnersIdRoute, deleteApi1PartnersIdRouteHandler)
  .openapi(putApi1PartnersCodeCodeRoute, putApi1PartnersCodeCodeRouteHandler)
  .openapi(putApi1PartnersUpsertByCodeRoute, putApi1PartnersUpsertByCodeRouteHandler)
  .openapi(getApi1FormsSelectablesRoute, getApi1FormsSelectablesRouteHandler)
  .openapi(getApi1AccountItemsIdRoute, getApi1AccountItemsIdRouteHandler)
  .openapi(putApi1AccountItemsIdRoute, putApi1AccountItemsIdRouteHandler)
  .openapi(deleteApi1AccountItemsIdRoute, deleteApi1AccountItemsIdRouteHandler)
  .openapi(getApi1AccountItemsRoute, getApi1AccountItemsRouteHandler)
  .openapi(postApi1AccountItemsRoute, postApi1AccountItemsRouteHandler)
  .openapi(putApi1AccountItemsCodeUpsertRoute, putApi1AccountItemsCodeUpsertRouteHandler)
  .openapi(getApi1TagsRoute, getApi1TagsRouteHandler)
  .openapi(postApi1TagsRoute, postApi1TagsRouteHandler)
  .openapi(getApi1TagsIdRoute, getApi1TagsIdRouteHandler)
  .openapi(putApi1TagsIdRoute, putApi1TagsIdRouteHandler)
  .openapi(deleteApi1TagsIdRoute, deleteApi1TagsIdRouteHandler)
  .openapi(getApi1SectionsRoute, getApi1SectionsRouteHandler)
  .openapi(postApi1SectionsRoute, postApi1SectionsRouteHandler)
  .openapi(getApi1SectionsIdRoute, getApi1SectionsIdRouteHandler)
  .openapi(putApi1SectionsIdRoute, putApi1SectionsIdRouteHandler)
  .openapi(deleteApi1SectionsIdRoute, deleteApi1SectionsIdRouteHandler)
  .openapi(putApi1SectionsCodeUpsertRoute, putApi1SectionsCodeUpsertRouteHandler)
  .openapi(getApi1InvoicesRoute, getApi1InvoicesRouteHandler)
  .openapi(getApi1InvoicesIdRoute, getApi1InvoicesIdRouteHandler)
  .openapi(getApi1QuotationsRoute, getApi1QuotationsRouteHandler)
  .openapi(getApi1QuotationsIdRoute, getApi1QuotationsIdRouteHandler)
  .openapi(getApi1DealsRoute, getApi1DealsRouteHandler)
  .openapi(postApi1DealsRoute, postApi1DealsRouteHandler)
  .openapi(getApi1DealsIdRoute, getApi1DealsIdRouteHandler)
  .openapi(putApi1DealsIdRoute, putApi1DealsIdRouteHandler)
  .openapi(deleteApi1DealsIdRoute, deleteApi1DealsIdRouteHandler)
  .openapi(postApi1DealsIdRenewsRoute, postApi1DealsIdRenewsRouteHandler)
  .openapi(putApi1DealsIdRenewsRenewIdRoute, putApi1DealsIdRenewsRenewIdRouteHandler)
  .openapi(deleteApi1DealsIdRenewsRenewIdRoute, deleteApi1DealsIdRenewsRenewIdRouteHandler)
  .openapi(postApi1DealsIdPaymentsRoute, postApi1DealsIdPaymentsRouteHandler)
  .openapi(putApi1DealsIdPaymentsPaymentIdRoute, putApi1DealsIdPaymentsPaymentIdRouteHandler)
  .openapi(deleteApi1DealsIdPaymentsPaymentIdRoute, deleteApi1DealsIdPaymentsPaymentIdRouteHandler)
  .openapi(getApi1ManualJournalsRoute, getApi1ManualJournalsRouteHandler)
  .openapi(postApi1ManualJournalsRoute, postApi1ManualJournalsRouteHandler)
  .openapi(getApi1ManualJournalsIdRoute, getApi1ManualJournalsIdRouteHandler)
  .openapi(putApi1ManualJournalsIdRoute, putApi1ManualJournalsIdRouteHandler)
  .openapi(deleteApi1ManualJournalsIdRoute, deleteApi1ManualJournalsIdRouteHandler)
  .openapi(getApi1UsersRoute, getApi1UsersRouteHandler)
  .openapi(getApi1UsersMeRoute, getApi1UsersMeRouteHandler)
  .openapi(putApi1UsersMeRoute, putApi1UsersMeRouteHandler)
  .openapi(getApi1UsersCapabilitiesRoute, getApi1UsersCapabilitiesRouteHandler)
  .openapi(getApi1CompaniesRoute, getApi1CompaniesRouteHandler)
  .openapi(getApi1CompaniesIdRoute, getApi1CompaniesIdRouteHandler)
  .openapi(getApi1ItemsRoute, getApi1ItemsRouteHandler)
  .openapi(postApi1ItemsRoute, postApi1ItemsRouteHandler)
  .openapi(getApi1ItemsIdRoute, getApi1ItemsIdRouteHandler)
  .openapi(putApi1ItemsIdRoute, putApi1ItemsIdRouteHandler)
  .openapi(deleteApi1ItemsIdRoute, deleteApi1ItemsIdRouteHandler)
  .openapi(putApi1ItemsCodeUpsertRoute, putApi1ItemsCodeUpsertRouteHandler)
  .openapi(getApi1TaxesCodesRoute, getApi1TaxesCodesRouteHandler)
  .openapi(getApi1TaxesCodesCodeRoute, getApi1TaxesCodesCodeRouteHandler)
  .openapi(getApi1TaxesCompaniesCompanyIdRoute, getApi1TaxesCompaniesCompanyIdRouteHandler)
  .openapi(getApi1WalletablesRoute, getApi1WalletablesRouteHandler)
  .openapi(postApi1WalletablesRoute, postApi1WalletablesRouteHandler)
  .openapi(getApi1WalletablesTypeIdRoute, getApi1WalletablesTypeIdRouteHandler)
  .openapi(putApi1WalletablesTypeIdRoute, putApi1WalletablesTypeIdRouteHandler)
  .openapi(deleteApi1WalletablesTypeIdRoute, deleteApi1WalletablesTypeIdRouteHandler)
  .openapi(getApi1BanksRoute, getApi1BanksRouteHandler)
  .openapi(getApi1BanksIdRoute, getApi1BanksIdRouteHandler)
  .openapi(getApi1TransfersRoute, getApi1TransfersRouteHandler)
  .openapi(postApi1TransfersRoute, postApi1TransfersRouteHandler)
  .openapi(getApi1TransfersIdRoute, getApi1TransfersIdRouteHandler)
  .openapi(putApi1TransfersIdRoute, putApi1TransfersIdRouteHandler)
  .openapi(deleteApi1TransfersIdRoute, deleteApi1TransfersIdRouteHandler)
  .openapi(getApi1WalletTxnsRoute, getApi1WalletTxnsRouteHandler)
  .openapi(postApi1WalletTxnsRoute, postApi1WalletTxnsRouteHandler)
  .openapi(getApi1WalletTxnsIdRoute, getApi1WalletTxnsIdRouteHandler)
  .openapi(deleteApi1WalletTxnsIdRoute, deleteApi1WalletTxnsIdRouteHandler)
  .openapi(postApi1WalletTxnsIdReconcileRoute, postApi1WalletTxnsIdReconcileRouteHandler)
  .openapi(postApi1WalletTxnsIdCreateDealRoute, postApi1WalletTxnsIdCreateDealRouteHandler)
  .openapi(postApi1WalletTxnsIdCreateTransferRoute, postApi1WalletTxnsIdCreateTransferRouteHandler)
  .openapi(
    postApi1WalletTxnsIdCreatePrivateDealRoute,
    postApi1WalletTxnsIdCreatePrivateDealRouteHandler,
  )
  .openapi(postApi1WalletTxnsIdIgnoreRoute, postApi1WalletTxnsIdIgnoreRouteHandler)
  .openapi(postApi1WalletTxnsIdResetRoute, postApi1WalletTxnsIdResetRouteHandler)
  .openapi(getApi1JournalsRoute, getApi1JournalsRouteHandler)
  .openapi(getApi1JournalsReportsIdStatusRoute, getApi1JournalsReportsIdStatusRouteHandler)
  .openapi(getApi1JournalsReportsIdDownloadRoute, getApi1JournalsReportsIdDownloadRouteHandler)
  .openapi(postApi1JournalsSearchRoute, postApi1JournalsSearchRouteHandler)
  .openapi(getApi1ReportsTrialBsRoute, getApi1ReportsTrialBsRouteHandler)
  .openapi(getApi1ReportsTrialBsTwoYearsRoute, getApi1ReportsTrialBsTwoYearsRouteHandler)
  .openapi(getApi1ReportsTrialBsThreeYearsRoute, getApi1ReportsTrialBsThreeYearsRouteHandler)
  .openapi(getApi1ReportsTrialPlRoute, getApi1ReportsTrialPlRouteHandler)
  .openapi(getApi1ReportsTrialPlTwoYearsRoute, getApi1ReportsTrialPlTwoYearsRouteHandler)
  .openapi(getApi1ReportsTrialPlThreeYearsRoute, getApi1ReportsTrialPlThreeYearsRouteHandler)
  .openapi(getApi1ReportsTrialPlSectionsRoute, getApi1ReportsTrialPlSectionsRouteHandler)
  .openapi(getApi1ReportsTrialPlSegment1TagsRoute, getApi1ReportsTrialPlSegment1TagsRouteHandler)
  .openapi(getApi1ReportsTrialPlSegment2TagsRoute, getApi1ReportsTrialPlSegment2TagsRouteHandler)
  .openapi(getApi1ReportsTrialPlSegment3TagsRoute, getApi1ReportsTrialPlSegment3TagsRouteHandler)
  .openapi(getApi1ReportsTrialCrRoute, getApi1ReportsTrialCrRouteHandler)
  .openapi(getApi1ReportsTrialCrTwoYearsRoute, getApi1ReportsTrialCrTwoYearsRouteHandler)
  .openapi(getApi1ReportsTrialCrThreeYearsRoute, getApi1ReportsTrialCrThreeYearsRouteHandler)
  .openapi(getApi1ReportsTrialCrSectionsRoute, getApi1ReportsTrialCrSectionsRouteHandler)
  .openapi(getApi1ReportsTrialCrSegment1TagsRoute, getApi1ReportsTrialCrSegment1TagsRouteHandler)
  .openapi(getApi1ReportsTrialCrSegment2TagsRoute, getApi1ReportsTrialCrSegment2TagsRouteHandler)
  .openapi(getApi1ReportsTrialCrSegment3TagsRoute, getApi1ReportsTrialCrSegment3TagsRouteHandler)
  .openapi(getApi1ReportsGeneralLedgersRoute, getApi1ReportsGeneralLedgersRouteHandler)
  .openapi(getApi1ReceiptsRoute, getApi1ReceiptsRouteHandler)
  .openapi(postApi1ReceiptsRoute, postApi1ReceiptsRouteHandler)
  .openapi(getApi1ReceiptsIdRoute, getApi1ReceiptsIdRouteHandler)
  .openapi(putApi1ReceiptsIdRoute, putApi1ReceiptsIdRouteHandler)
  .openapi(deleteApi1ReceiptsIdRoute, deleteApi1ReceiptsIdRouteHandler)
  .openapi(getApi1ReceiptsIdDownloadRoute, getApi1ReceiptsIdDownloadRouteHandler)
  .openapi(getApi1ExpenseApplicationsRoute, getApi1ExpenseApplicationsRouteHandler)
  .openapi(postApi1ExpenseApplicationsRoute, postApi1ExpenseApplicationsRouteHandler)
  .openapi(getApi1ExpenseApplicationsIdRoute, getApi1ExpenseApplicationsIdRouteHandler)
  .openapi(putApi1ExpenseApplicationsIdRoute, putApi1ExpenseApplicationsIdRouteHandler)
  .openapi(deleteApi1ExpenseApplicationsIdRoute, deleteApi1ExpenseApplicationsIdRouteHandler)
  .openapi(
    postApi1ExpenseApplicationsIdActionsRoute,
    postApi1ExpenseApplicationsIdActionsRouteHandler,
  )
  .openapi(
    putApi1ExpenseApplicationsIdParentApprovableRequestsRoute,
    putApi1ExpenseApplicationsIdParentApprovableRequestsRouteHandler,
  )
  .openapi(
    getApi1ExpenseApplicationsCurrenciesRoute,
    getApi1ExpenseApplicationsCurrenciesRouteHandler,
  )
  .openapi(
    postApi1ExpenseApplicationsCurrenciesRoute,
    postApi1ExpenseApplicationsCurrenciesRouteHandler,
  )
  .openapi(
    getApi1ExpenseApplicationsCurrenciesIdRoute,
    getApi1ExpenseApplicationsCurrenciesIdRouteHandler,
  )
  .openapi(
    putApi1ExpenseApplicationsCurrenciesIdRoute,
    putApi1ExpenseApplicationsCurrenciesIdRouteHandler,
  )
  .openapi(
    deleteApi1ExpenseApplicationsCurrenciesIdRoute,
    deleteApi1ExpenseApplicationsCurrenciesIdRouteHandler,
  )
  .openapi(getApi1ExpenseApplicationsFormRoute, getApi1ExpenseApplicationsFormRouteHandler)
  .openapi(putApi1ExpenseApplicationsFormRoute, putApi1ExpenseApplicationsFormRouteHandler)
  .openapi(
    postApi1ExpenseApplicationsAmountCalculationsRoute,
    postApi1ExpenseApplicationsAmountCalculationsRouteHandler,
  )
  .openapi(
    getApi1ExpenseApplicationLineTemplatesRoute,
    getApi1ExpenseApplicationLineTemplatesRouteHandler,
  )
  .openapi(
    postApi1ExpenseApplicationLineTemplatesRoute,
    postApi1ExpenseApplicationLineTemplatesRouteHandler,
  )
  .openapi(
    getApi1ExpenseApplicationLineTemplatesIdRoute,
    getApi1ExpenseApplicationLineTemplatesIdRouteHandler,
  )
  .openapi(
    putApi1ExpenseApplicationLineTemplatesIdRoute,
    putApi1ExpenseApplicationLineTemplatesIdRouteHandler,
  )
  .openapi(
    deleteApi1ExpenseApplicationLineTemplatesIdRoute,
    deleteApi1ExpenseApplicationLineTemplatesIdRouteHandler,
  )
  .openapi(getApi1PaymentRequestsRoute, getApi1PaymentRequestsRouteHandler)
  .openapi(postApi1PaymentRequestsRoute, postApi1PaymentRequestsRouteHandler)
  .openapi(getApi1PaymentRequestsIdRoute, getApi1PaymentRequestsIdRouteHandler)
  .openapi(putApi1PaymentRequestsIdRoute, putApi1PaymentRequestsIdRouteHandler)
  .openapi(deleteApi1PaymentRequestsIdRoute, deleteApi1PaymentRequestsIdRouteHandler)
  .openapi(postApi1PaymentRequestsIdActionsRoute, postApi1PaymentRequestsIdActionsRouteHandler)
  .openapi(getApi1ApprovalRequestsRoute, getApi1ApprovalRequestsRouteHandler)
  .openapi(postApi1ApprovalRequestsRoute, postApi1ApprovalRequestsRouteHandler)
  .openapi(getApi1ApprovalRequestsIdRoute, getApi1ApprovalRequestsIdRouteHandler)
  .openapi(putApi1ApprovalRequestsIdRoute, putApi1ApprovalRequestsIdRouteHandler)
  .openapi(deleteApi1ApprovalRequestsIdRoute, deleteApi1ApprovalRequestsIdRouteHandler)
  .openapi(postApi1ApprovalRequestsIdActionsRoute, postApi1ApprovalRequestsIdActionsRouteHandler)
  .openapi(getApi1ApprovalRequestsFormsRoute, getApi1ApprovalRequestsFormsRouteHandler)
  .openapi(getApi1ApprovalRequestsFormsIdRoute, getApi1ApprovalRequestsFormsIdRouteHandler)
  .openapi(getApi1PurchaseRequestsRoute, getApi1PurchaseRequestsRouteHandler)
  .openapi(postApi1PurchaseRequestsRoute, postApi1PurchaseRequestsRouteHandler)
  .openapi(getApi1PurchaseRequestsIdRoute, getApi1PurchaseRequestsIdRouteHandler)
  .openapi(putApi1PurchaseRequestsIdRoute, putApi1PurchaseRequestsIdRouteHandler)
  .openapi(deleteApi1PurchaseRequestsIdRoute, deleteApi1PurchaseRequestsIdRouteHandler)
  .openapi(getApi1PurchaseRequestsFormsRoute, getApi1PurchaseRequestsFormsRouteHandler)
  .openapi(getApi1PurchaseRequestsFormsIdRoute, getApi1PurchaseRequestsFormsIdRouteHandler)
  .openapi(postApi1PurchaseRequestsIdActionsRoute, postApi1PurchaseRequestsIdActionsRouteHandler)
  .openapi(
    getApi1PurchaseRequestsPurchaseRequestIdPurchaseBudgetRoute,
    getApi1PurchaseRequestsPurchaseRequestIdPurchaseBudgetRouteHandler,
  )
  .openapi(getApi1ApprovalFlowRoutesRoute, getApi1ApprovalFlowRoutesRouteHandler)
  .openapi(getApi1ApprovalFlowRoutesIdRoute, getApi1ApprovalFlowRoutesIdRouteHandler)
  .openapi(getApi1SegmentsSegmentIdTagsRoute, getApi1SegmentsSegmentIdTagsRouteHandler)
  .openapi(postApi1SegmentsSegmentIdTagsRoute, postApi1SegmentsSegmentIdTagsRouteHandler)
  .openapi(putApi1SegmentsSegmentIdTagsIdRoute, putApi1SegmentsSegmentIdTagsIdRouteHandler)
  .openapi(deleteApi1SegmentsSegmentIdTagsIdRoute, deleteApi1SegmentsSegmentIdTagsIdRouteHandler)
  .openapi(
    putApi1SegmentsSegmentIdTagsCodeUpsertRoute,
    putApi1SegmentsSegmentIdTagsCodeUpsertRouteHandler,
  )
  .openapi(getApi1FixedAssetsRoute, getApi1FixedAssetsRouteHandler)
  .openapi(postApi1AccountGroupsRoute, postApi1AccountGroupsRouteHandler)
  .openapi(getApi1UserMatchersRoute, getApi1UserMatchersRouteHandler)
  .openapi(postApi1UserMatchersRoute, postApi1UserMatchersRouteHandler)
  .openapi(getApi1UserMatchersIdRoute, getApi1UserMatchersIdRouteHandler)
  .openapi(putApi1UserMatchersIdRoute, putApi1UserMatchersIdRouteHandler)
  .openapi(deleteApi1UserMatchersIdRoute, deleteApi1UserMatchersIdRouteHandler)
  .openapi(postApi1UserMatchersApplyRoute, postApi1UserMatchersApplyRouteHandler)

export default app
