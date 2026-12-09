import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getBillRoute,
  getBillCongressRoute,
  getBillCongressBillTypeRoute,
  getBillCongressBillTypeBillNumberRoute,
  getBillCongressBillTypeBillNumberActionsRoute,
  getBillCongressBillTypeBillNumberAmendmentsRoute,
  getBillCongressBillTypeBillNumberCommitteesRoute,
  getBillCongressBillTypeBillNumberCosponsorsRoute,
  getBillCongressBillTypeBillNumberRelatedbillsRoute,
  getBillCongressBillTypeBillNumberSubjectsRoute,
  getBillCongressBillTypeBillNumberSummariesRoute,
  getBillCongressBillTypeBillNumberTextRoute,
  getBillCongressBillTypeBillNumberTitlesRoute,
  getLawCongressRoute,
  getLawCongressLawTypeRoute,
  getLawCongressLawTypeLawNumberRoute,
  getAmendmentRoute,
  getAmendmentCongressRoute,
  getAmendmentCongressAmendmentTypeRoute,
  getAmendmentCongressAmendmentTypeAmendmentNumberRoute,
  getAmendmentCongressAmendmentTypeAmendmentNumberActionsRoute,
  getAmendmentCongressAmendmentTypeAmendmentNumberCosponsorsRoute,
  getAmendmentCongressAmendmentTypeAmendmentNumberAmendmentsRoute,
  getAmendmentCongressAmendmentTypeAmendmentNumberTextRoute,
  getSummariesRoute,
  getSummariesCongressRoute,
  getSummariesCongressBillTypeRoute,
  getCongressRoute,
  getCongressCongressRoute,
  getCongressCurrentRoute,
  getMemberRoute,
  getMemberBioguideIdRoute,
  getMemberBioguideIdSponsoredLegislationRoute,
  getMemberBioguideIdCosponsoredLegislationRoute,
  getMemberCongressCongressRoute,
  getMemberStateCodeRoute,
  getMemberStateCodeDistrictRoute,
  getMemberCongressCongressStateCodeDistrictRoute,
  getHouseVoteRoute,
  getHouseVoteCongressRoute,
  getHouseVoteCongressSessionRoute,
  getHouseVoteCongressSessionVoteNumberRoute,
  getHouseVoteCongressSessionVoteNumberMembersRoute,
  getCommitteeRoute,
  getCommitteeChamberRoute,
  getCommitteeCongressRoute,
  getCommitteeCongressChamberRoute,
  getCommitteeChamberCommitteeCodeRoute,
  getCommitteeCongressChamberCommitteeCodeRoute,
  getCommitteeChamberCommitteeCodeBillsRoute,
  getCommitteeChamberCommitteeCodeReportsRoute,
  getCommitteeChamberCommitteeCodeNominationsRoute,
  getCommitteeChamberCommitteeCodeHouseCommunicationRoute,
  getCommitteeChamberCommitteeCodeSenateCommunicationRoute,
  getCommitteeReportRoute,
  getCommitteeReportCongressRoute,
  getCommitteeReportCongressReportTypeRoute,
  getCommitteeReportCongressReportTypeReportNumberRoute,
  getCommitteeReportCongressReportTypeReportNumberTextRoute,
  getCommitteePrintRoute,
  getCommitteePrintCongressRoute,
  getCommitteePrintCongressChamberRoute,
  getCommitteePrintCongressChamberJacketNumberRoute,
  getCommitteePrintCongressChamberJacketNumberTextRoute,
  getCommitteeMeetingRoute,
  getCommitteeMeetingCongressRoute,
  getCommitteeMeetingCongressChamberRoute,
  getCommitteeMeetingCongressChamberEventIdRoute,
  getHearingRoute,
  getHearingCongressRoute,
  getHearingCongressChamberRoute,
  getHearingCongressChamberJacketNumberRoute,
  getCongressionalRecordRoute,
  getDailyCongressionalRecordRoute,
  getDailyCongressionalRecordVolumeNumberRoute,
  getDailyCongressionalRecordVolumeNumberIssueNumberRoute,
  getDailyCongressionalRecordVolumeNumberIssueNumberArticlesRoute,
  getBoundCongressionalRecordRoute,
  getBoundCongressionalRecordYearRoute,
  getBoundCongressionalRecordYearMonthRoute,
  getBoundCongressionalRecordYearMonthDayRoute,
  getHouseCommunicationRoute,
  getHouseCommunicationCongressRoute,
  getHouseCommunicationCongressCommunicationTypeRoute,
  getHouseCommunicationCongressCommunicationTypeCommunicationNumberRoute,
  getHouseRequirementRoute,
  getHouseRequirementRequirementNumberRoute,
  getHouseRequirementRequirementNumberMatchingCommunicationsRoute,
  getSenateCommunicationRoute,
  getSenateCommunicationCongressRoute,
  getSenateCommunicationCongressCommunicationTypeRoute,
  getSenateCommunicationCongressCommunicationTypeCommunicationNumberRoute,
  getNominationRoute,
  getNominationCongressRoute,
  getNominationCongressNominationNumberRoute,
  getNominationCongressNominationNumberOrdinalRoute,
  getNominationCongressNominationNumberActionsRoute,
  getNominationCongressNominationNumberCommitteesRoute,
  getNominationCongressNominationNumberHearingsRoute,
  getCrsreportRoute,
  getCrsreportReportNumberRoute,
  getTreatyRoute,
  getTreatyCongressRoute,
  getTreatyCongressTreatyNumberRoute,
  getTreatyCongressTreatyNumberTreatySuffixRoute,
  getTreatyCongressTreatyNumberActionsRoute,
  getTreatyCongressTreatyNumberTreatySuffixActionsRoute,
  getTreatyCongressTreatyNumberCommitteesRoute,
} from './routes'
import {
  getBillRouteHandler,
  getBillCongressRouteHandler,
  getBillCongressBillTypeRouteHandler,
  getBillCongressBillTypeBillNumberRouteHandler,
  getBillCongressBillTypeBillNumberActionsRouteHandler,
  getBillCongressBillTypeBillNumberAmendmentsRouteHandler,
  getBillCongressBillTypeBillNumberCommitteesRouteHandler,
  getBillCongressBillTypeBillNumberCosponsorsRouteHandler,
  getBillCongressBillTypeBillNumberRelatedbillsRouteHandler,
  getBillCongressBillTypeBillNumberSubjectsRouteHandler,
  getBillCongressBillTypeBillNumberSummariesRouteHandler,
  getBillCongressBillTypeBillNumberTextRouteHandler,
  getBillCongressBillTypeBillNumberTitlesRouteHandler,
  getLawCongressRouteHandler,
  getLawCongressLawTypeRouteHandler,
  getLawCongressLawTypeLawNumberRouteHandler,
  getAmendmentRouteHandler,
  getAmendmentCongressRouteHandler,
  getAmendmentCongressAmendmentTypeRouteHandler,
  getAmendmentCongressAmendmentTypeAmendmentNumberRouteHandler,
  getAmendmentCongressAmendmentTypeAmendmentNumberActionsRouteHandler,
  getAmendmentCongressAmendmentTypeAmendmentNumberCosponsorsRouteHandler,
  getAmendmentCongressAmendmentTypeAmendmentNumberAmendmentsRouteHandler,
  getAmendmentCongressAmendmentTypeAmendmentNumberTextRouteHandler,
  getSummariesRouteHandler,
  getSummariesCongressRouteHandler,
  getSummariesCongressBillTypeRouteHandler,
  getCongressRouteHandler,
  getCongressCongressRouteHandler,
  getCongressCurrentRouteHandler,
  getMemberRouteHandler,
  getMemberBioguideIdRouteHandler,
  getMemberBioguideIdSponsoredLegislationRouteHandler,
  getMemberBioguideIdCosponsoredLegislationRouteHandler,
  getMemberCongressCongressRouteHandler,
  getMemberStateCodeRouteHandler,
  getMemberStateCodeDistrictRouteHandler,
  getMemberCongressCongressStateCodeDistrictRouteHandler,
  getHouseVoteRouteHandler,
  getHouseVoteCongressRouteHandler,
  getHouseVoteCongressSessionRouteHandler,
  getHouseVoteCongressSessionVoteNumberRouteHandler,
  getHouseVoteCongressSessionVoteNumberMembersRouteHandler,
  getCommitteeRouteHandler,
  getCommitteeChamberRouteHandler,
  getCommitteeCongressRouteHandler,
  getCommitteeCongressChamberRouteHandler,
  getCommitteeChamberCommitteeCodeRouteHandler,
  getCommitteeCongressChamberCommitteeCodeRouteHandler,
  getCommitteeChamberCommitteeCodeBillsRouteHandler,
  getCommitteeChamberCommitteeCodeReportsRouteHandler,
  getCommitteeChamberCommitteeCodeNominationsRouteHandler,
  getCommitteeChamberCommitteeCodeHouseCommunicationRouteHandler,
  getCommitteeChamberCommitteeCodeSenateCommunicationRouteHandler,
  getCommitteeReportRouteHandler,
  getCommitteeReportCongressRouteHandler,
  getCommitteeReportCongressReportTypeRouteHandler,
  getCommitteeReportCongressReportTypeReportNumberRouteHandler,
  getCommitteeReportCongressReportTypeReportNumberTextRouteHandler,
  getCommitteePrintRouteHandler,
  getCommitteePrintCongressRouteHandler,
  getCommitteePrintCongressChamberRouteHandler,
  getCommitteePrintCongressChamberJacketNumberRouteHandler,
  getCommitteePrintCongressChamberJacketNumberTextRouteHandler,
  getCommitteeMeetingRouteHandler,
  getCommitteeMeetingCongressRouteHandler,
  getCommitteeMeetingCongressChamberRouteHandler,
  getCommitteeMeetingCongressChamberEventIdRouteHandler,
  getHearingRouteHandler,
  getHearingCongressRouteHandler,
  getHearingCongressChamberRouteHandler,
  getHearingCongressChamberJacketNumberRouteHandler,
  getCongressionalRecordRouteHandler,
  getDailyCongressionalRecordRouteHandler,
  getDailyCongressionalRecordVolumeNumberRouteHandler,
  getDailyCongressionalRecordVolumeNumberIssueNumberRouteHandler,
  getDailyCongressionalRecordVolumeNumberIssueNumberArticlesRouteHandler,
  getBoundCongressionalRecordRouteHandler,
  getBoundCongressionalRecordYearRouteHandler,
  getBoundCongressionalRecordYearMonthRouteHandler,
  getBoundCongressionalRecordYearMonthDayRouteHandler,
  getHouseCommunicationRouteHandler,
  getHouseCommunicationCongressRouteHandler,
  getHouseCommunicationCongressCommunicationTypeRouteHandler,
  getHouseCommunicationCongressCommunicationTypeCommunicationNumberRouteHandler,
  getHouseRequirementRouteHandler,
  getHouseRequirementRequirementNumberRouteHandler,
  getHouseRequirementRequirementNumberMatchingCommunicationsRouteHandler,
  getSenateCommunicationRouteHandler,
  getSenateCommunicationCongressRouteHandler,
  getSenateCommunicationCongressCommunicationTypeRouteHandler,
  getSenateCommunicationCongressCommunicationTypeCommunicationNumberRouteHandler,
  getNominationRouteHandler,
  getNominationCongressRouteHandler,
  getNominationCongressNominationNumberRouteHandler,
  getNominationCongressNominationNumberOrdinalRouteHandler,
  getNominationCongressNominationNumberActionsRouteHandler,
  getNominationCongressNominationNumberCommitteesRouteHandler,
  getNominationCongressNominationNumberHearingsRouteHandler,
  getCrsreportRouteHandler,
  getCrsreportReportNumberRouteHandler,
  getTreatyRouteHandler,
  getTreatyCongressRouteHandler,
  getTreatyCongressTreatyNumberRouteHandler,
  getTreatyCongressTreatyNumberTreatySuffixRouteHandler,
  getTreatyCongressTreatyNumberActionsRouteHandler,
  getTreatyCongressTreatyNumberTreatySuffixActionsRouteHandler,
  getTreatyCongressTreatyNumberCommitteesRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getBillRoute, getBillRouteHandler)
  .openapi(getBillCongressRoute, getBillCongressRouteHandler)
  .openapi(getBillCongressBillTypeRoute, getBillCongressBillTypeRouteHandler)
  .openapi(getBillCongressBillTypeBillNumberRoute, getBillCongressBillTypeBillNumberRouteHandler)
  .openapi(
    getBillCongressBillTypeBillNumberActionsRoute,
    getBillCongressBillTypeBillNumberActionsRouteHandler,
  )
  .openapi(
    getBillCongressBillTypeBillNumberAmendmentsRoute,
    getBillCongressBillTypeBillNumberAmendmentsRouteHandler,
  )
  .openapi(
    getBillCongressBillTypeBillNumberCommitteesRoute,
    getBillCongressBillTypeBillNumberCommitteesRouteHandler,
  )
  .openapi(
    getBillCongressBillTypeBillNumberCosponsorsRoute,
    getBillCongressBillTypeBillNumberCosponsorsRouteHandler,
  )
  .openapi(
    getBillCongressBillTypeBillNumberRelatedbillsRoute,
    getBillCongressBillTypeBillNumberRelatedbillsRouteHandler,
  )
  .openapi(
    getBillCongressBillTypeBillNumberSubjectsRoute,
    getBillCongressBillTypeBillNumberSubjectsRouteHandler,
  )
  .openapi(
    getBillCongressBillTypeBillNumberSummariesRoute,
    getBillCongressBillTypeBillNumberSummariesRouteHandler,
  )
  .openapi(
    getBillCongressBillTypeBillNumberTextRoute,
    getBillCongressBillTypeBillNumberTextRouteHandler,
  )
  .openapi(
    getBillCongressBillTypeBillNumberTitlesRoute,
    getBillCongressBillTypeBillNumberTitlesRouteHandler,
  )
  .openapi(getLawCongressRoute, getLawCongressRouteHandler)
  .openapi(getLawCongressLawTypeRoute, getLawCongressLawTypeRouteHandler)
  .openapi(getLawCongressLawTypeLawNumberRoute, getLawCongressLawTypeLawNumberRouteHandler)
  .openapi(getAmendmentRoute, getAmendmentRouteHandler)
  .openapi(getAmendmentCongressRoute, getAmendmentCongressRouteHandler)
  .openapi(getAmendmentCongressAmendmentTypeRoute, getAmendmentCongressAmendmentTypeRouteHandler)
  .openapi(
    getAmendmentCongressAmendmentTypeAmendmentNumberRoute,
    getAmendmentCongressAmendmentTypeAmendmentNumberRouteHandler,
  )
  .openapi(
    getAmendmentCongressAmendmentTypeAmendmentNumberActionsRoute,
    getAmendmentCongressAmendmentTypeAmendmentNumberActionsRouteHandler,
  )
  .openapi(
    getAmendmentCongressAmendmentTypeAmendmentNumberCosponsorsRoute,
    getAmendmentCongressAmendmentTypeAmendmentNumberCosponsorsRouteHandler,
  )
  .openapi(
    getAmendmentCongressAmendmentTypeAmendmentNumberAmendmentsRoute,
    getAmendmentCongressAmendmentTypeAmendmentNumberAmendmentsRouteHandler,
  )
  .openapi(
    getAmendmentCongressAmendmentTypeAmendmentNumberTextRoute,
    getAmendmentCongressAmendmentTypeAmendmentNumberTextRouteHandler,
  )
  .openapi(getSummariesRoute, getSummariesRouteHandler)
  .openapi(getSummariesCongressRoute, getSummariesCongressRouteHandler)
  .openapi(getSummariesCongressBillTypeRoute, getSummariesCongressBillTypeRouteHandler)
  .openapi(getCongressRoute, getCongressRouteHandler)
  .openapi(getCongressCongressRoute, getCongressCongressRouteHandler)
  .openapi(getCongressCurrentRoute, getCongressCurrentRouteHandler)
  .openapi(getMemberRoute, getMemberRouteHandler)
  .openapi(getMemberBioguideIdRoute, getMemberBioguideIdRouteHandler)
  .openapi(
    getMemberBioguideIdSponsoredLegislationRoute,
    getMemberBioguideIdSponsoredLegislationRouteHandler,
  )
  .openapi(
    getMemberBioguideIdCosponsoredLegislationRoute,
    getMemberBioguideIdCosponsoredLegislationRouteHandler,
  )
  .openapi(getMemberCongressCongressRoute, getMemberCongressCongressRouteHandler)
  .openapi(getMemberStateCodeRoute, getMemberStateCodeRouteHandler)
  .openapi(getMemberStateCodeDistrictRoute, getMemberStateCodeDistrictRouteHandler)
  .openapi(
    getMemberCongressCongressStateCodeDistrictRoute,
    getMemberCongressCongressStateCodeDistrictRouteHandler,
  )
  .openapi(getHouseVoteRoute, getHouseVoteRouteHandler)
  .openapi(getHouseVoteCongressRoute, getHouseVoteCongressRouteHandler)
  .openapi(getHouseVoteCongressSessionRoute, getHouseVoteCongressSessionRouteHandler)
  .openapi(
    getHouseVoteCongressSessionVoteNumberRoute,
    getHouseVoteCongressSessionVoteNumberRouteHandler,
  )
  .openapi(
    getHouseVoteCongressSessionVoteNumberMembersRoute,
    getHouseVoteCongressSessionVoteNumberMembersRouteHandler,
  )
  .openapi(getCommitteeRoute, getCommitteeRouteHandler)
  .openapi(getCommitteeChamberRoute, getCommitteeChamberRouteHandler)
  .openapi(getCommitteeCongressRoute, getCommitteeCongressRouteHandler)
  .openapi(getCommitteeCongressChamberRoute, getCommitteeCongressChamberRouteHandler)
  .openapi(getCommitteeChamberCommitteeCodeRoute, getCommitteeChamberCommitteeCodeRouteHandler)
  .openapi(
    getCommitteeCongressChamberCommitteeCodeRoute,
    getCommitteeCongressChamberCommitteeCodeRouteHandler,
  )
  .openapi(
    getCommitteeChamberCommitteeCodeBillsRoute,
    getCommitteeChamberCommitteeCodeBillsRouteHandler,
  )
  .openapi(
    getCommitteeChamberCommitteeCodeReportsRoute,
    getCommitteeChamberCommitteeCodeReportsRouteHandler,
  )
  .openapi(
    getCommitteeChamberCommitteeCodeNominationsRoute,
    getCommitteeChamberCommitteeCodeNominationsRouteHandler,
  )
  .openapi(
    getCommitteeChamberCommitteeCodeHouseCommunicationRoute,
    getCommitteeChamberCommitteeCodeHouseCommunicationRouteHandler,
  )
  .openapi(
    getCommitteeChamberCommitteeCodeSenateCommunicationRoute,
    getCommitteeChamberCommitteeCodeSenateCommunicationRouteHandler,
  )
  .openapi(getCommitteeReportRoute, getCommitteeReportRouteHandler)
  .openapi(getCommitteeReportCongressRoute, getCommitteeReportCongressRouteHandler)
  .openapi(
    getCommitteeReportCongressReportTypeRoute,
    getCommitteeReportCongressReportTypeRouteHandler,
  )
  .openapi(
    getCommitteeReportCongressReportTypeReportNumberRoute,
    getCommitteeReportCongressReportTypeReportNumberRouteHandler,
  )
  .openapi(
    getCommitteeReportCongressReportTypeReportNumberTextRoute,
    getCommitteeReportCongressReportTypeReportNumberTextRouteHandler,
  )
  .openapi(getCommitteePrintRoute, getCommitteePrintRouteHandler)
  .openapi(getCommitteePrintCongressRoute, getCommitteePrintCongressRouteHandler)
  .openapi(getCommitteePrintCongressChamberRoute, getCommitteePrintCongressChamberRouteHandler)
  .openapi(
    getCommitteePrintCongressChamberJacketNumberRoute,
    getCommitteePrintCongressChamberJacketNumberRouteHandler,
  )
  .openapi(
    getCommitteePrintCongressChamberJacketNumberTextRoute,
    getCommitteePrintCongressChamberJacketNumberTextRouteHandler,
  )
  .openapi(getCommitteeMeetingRoute, getCommitteeMeetingRouteHandler)
  .openapi(getCommitteeMeetingCongressRoute, getCommitteeMeetingCongressRouteHandler)
  .openapi(getCommitteeMeetingCongressChamberRoute, getCommitteeMeetingCongressChamberRouteHandler)
  .openapi(
    getCommitteeMeetingCongressChamberEventIdRoute,
    getCommitteeMeetingCongressChamberEventIdRouteHandler,
  )
  .openapi(getHearingRoute, getHearingRouteHandler)
  .openapi(getHearingCongressRoute, getHearingCongressRouteHandler)
  .openapi(getHearingCongressChamberRoute, getHearingCongressChamberRouteHandler)
  .openapi(
    getHearingCongressChamberJacketNumberRoute,
    getHearingCongressChamberJacketNumberRouteHandler,
  )
  .openapi(getCongressionalRecordRoute, getCongressionalRecordRouteHandler)
  .openapi(getDailyCongressionalRecordRoute, getDailyCongressionalRecordRouteHandler)
  .openapi(
    getDailyCongressionalRecordVolumeNumberRoute,
    getDailyCongressionalRecordVolumeNumberRouteHandler,
  )
  .openapi(
    getDailyCongressionalRecordVolumeNumberIssueNumberRoute,
    getDailyCongressionalRecordVolumeNumberIssueNumberRouteHandler,
  )
  .openapi(
    getDailyCongressionalRecordVolumeNumberIssueNumberArticlesRoute,
    getDailyCongressionalRecordVolumeNumberIssueNumberArticlesRouteHandler,
  )
  .openapi(getBoundCongressionalRecordRoute, getBoundCongressionalRecordRouteHandler)
  .openapi(getBoundCongressionalRecordYearRoute, getBoundCongressionalRecordYearRouteHandler)
  .openapi(
    getBoundCongressionalRecordYearMonthRoute,
    getBoundCongressionalRecordYearMonthRouteHandler,
  )
  .openapi(
    getBoundCongressionalRecordYearMonthDayRoute,
    getBoundCongressionalRecordYearMonthDayRouteHandler,
  )
  .openapi(getHouseCommunicationRoute, getHouseCommunicationRouteHandler)
  .openapi(getHouseCommunicationCongressRoute, getHouseCommunicationCongressRouteHandler)
  .openapi(
    getHouseCommunicationCongressCommunicationTypeRoute,
    getHouseCommunicationCongressCommunicationTypeRouteHandler,
  )
  .openapi(
    getHouseCommunicationCongressCommunicationTypeCommunicationNumberRoute,
    getHouseCommunicationCongressCommunicationTypeCommunicationNumberRouteHandler,
  )
  .openapi(getHouseRequirementRoute, getHouseRequirementRouteHandler)
  .openapi(
    getHouseRequirementRequirementNumberRoute,
    getHouseRequirementRequirementNumberRouteHandler,
  )
  .openapi(
    getHouseRequirementRequirementNumberMatchingCommunicationsRoute,
    getHouseRequirementRequirementNumberMatchingCommunicationsRouteHandler,
  )
  .openapi(getSenateCommunicationRoute, getSenateCommunicationRouteHandler)
  .openapi(getSenateCommunicationCongressRoute, getSenateCommunicationCongressRouteHandler)
  .openapi(
    getSenateCommunicationCongressCommunicationTypeRoute,
    getSenateCommunicationCongressCommunicationTypeRouteHandler,
  )
  .openapi(
    getSenateCommunicationCongressCommunicationTypeCommunicationNumberRoute,
    getSenateCommunicationCongressCommunicationTypeCommunicationNumberRouteHandler,
  )
  .openapi(getNominationRoute, getNominationRouteHandler)
  .openapi(getNominationCongressRoute, getNominationCongressRouteHandler)
  .openapi(
    getNominationCongressNominationNumberRoute,
    getNominationCongressNominationNumberRouteHandler,
  )
  .openapi(
    getNominationCongressNominationNumberOrdinalRoute,
    getNominationCongressNominationNumberOrdinalRouteHandler,
  )
  .openapi(
    getNominationCongressNominationNumberActionsRoute,
    getNominationCongressNominationNumberActionsRouteHandler,
  )
  .openapi(
    getNominationCongressNominationNumberCommitteesRoute,
    getNominationCongressNominationNumberCommitteesRouteHandler,
  )
  .openapi(
    getNominationCongressNominationNumberHearingsRoute,
    getNominationCongressNominationNumberHearingsRouteHandler,
  )
  .openapi(getCrsreportRoute, getCrsreportRouteHandler)
  .openapi(getCrsreportReportNumberRoute, getCrsreportReportNumberRouteHandler)
  .openapi(getTreatyRoute, getTreatyRouteHandler)
  .openapi(getTreatyCongressRoute, getTreatyCongressRouteHandler)
  .openapi(getTreatyCongressTreatyNumberRoute, getTreatyCongressTreatyNumberRouteHandler)
  .openapi(
    getTreatyCongressTreatyNumberTreatySuffixRoute,
    getTreatyCongressTreatyNumberTreatySuffixRouteHandler,
  )
  .openapi(
    getTreatyCongressTreatyNumberActionsRoute,
    getTreatyCongressTreatyNumberActionsRouteHandler,
  )
  .openapi(
    getTreatyCongressTreatyNumberTreatySuffixActionsRoute,
    getTreatyCongressTreatyNumberTreatySuffixActionsRouteHandler,
  )
  .openapi(
    getTreatyCongressTreatyNumberCommitteesRoute,
    getTreatyCongressTreatyNumberCommitteesRouteHandler,
  )

export default app
