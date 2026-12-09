type Bill = {
  congress?: number
  latestAction?: { actionDate?: string; text?: string }
  number?: string
  originChamber?: string
  originChamberCode?: string
  title?: string
  type?: string
  updateDate?: string
  updateDateIncludingText?: string
  url?: string
}
type Sponsor = {
  bioguideId?: string
  firstName?: string
  lastName?: string
  fullName?: string
  isByRequest?: string
  middleName?: string
  party?: string
  state?: string
  url?: string
}
type BillDetail = {
  actions?: { count?: number; url?: string }
  committees?: { count?: number; url?: string }
  congress?: number
  introducedDate?: string
  latestAction?: { actionDate?: string; text?: string }
  legislationUrl?: string
  number?: string
  originChamber?: string
  originChamberCode?: string
  policyArea?: { name?: string }
  relatedBills?: string
  sponsors?: Sponsor[]
}
type Actions = {
  actionCode?: string
  actionDate?: string
  sourceSystem?: { code?: number; name?: string }
  text?: string
  type?: string
}
type Amendments = {
  congress?: number
  description?: string
  latestAction?: { actionDate?: string; text?: string }
  number?: string
  type?: string
  updateDate?: string
  url?: string
}
type Activity = { date?: string; name?: string }
type Committee = {
  activities?: Activity[]
  chamber?: string
  name?: string
  systemCode?: string
  type?: string
  url?: string
}
type CoSponsor = {
  bioguidId?: string
  district?: number
  firstName?: string
  fullName?: string
  isOriginalCosponsor?: boolean
  lastName?: string
  party?: string
  sponsorshipDate?: string
  state?: string
  url?: string
}
type RelationshipDetails = { identifiedBy?: string; type?: string }
type RelatedBills = {
  congress?: number
  lastestAction?: { actionDate?: string; text?: string }
  number?: number
  relationshipDetails?: RelationshipDetails[]
}
type LegislativeSubjects = { name?: string; updateDate?: string }
type PolicyArea = { name?: string }
type Subjects = { legislativeSubjects?: LegislativeSubjects[]; policyArea?: PolicyArea }
type BillSummariesArray = {
  actionDate?: string
  actionDesc?: string
  text?: string
  updateDate?: string
  versionCode?: string
}
type BillSummaries = BillSummariesArray[]
type Formats = { type?: string; url?: string }
type TextVersions = { date?: string; formats?: Formats[]; type?: string }
type Text = TextVersions[]
type TitlesArray = {
  title?: string
  updateDate?: string
  titleType?: string
  titleTypeCode?: number
  billTextVersionCode?: string
  billTextVersionName?: string
}
type Titles = TitlesArray[]
type Laws = { number?: string; type?: string }
type Law = {
  congress?: number
  latestAction?: { actionDate?: string; text?: string }
  laws?: Laws[]
  number?: string
  originChamber?: string
  originChamberCode?: string
  title?: string
  type?: string
  updateDate?: string
  updateDateIncludingText?: string
  url?: string
}
type CboCost = { description?: string; pubDate?: string; title?: string; url?: string }
type CommitteeReport = { citation?: string; url?: string }
type LawNumber = {
  actions?: { count?: number; url?: string }
  cboCostEstimates?: CboCost[]
  committeeReports?: CommitteeReport[]
  committees?: { count?: number; url?: string }
  congress?: number
  constitutionalAuthorityStatementText?: string
  cosponsors?: { count?: number; url?: string }
  introducedDate?: string
  latestAction?: { actionDate?: string; text?: string }
  laws?: Laws[]
  number?: string
  originChamber?: string
  originChamberCode?: string
  policyArea?: { name?: string }
  sponsors?: Sponsor[]
  subjects?: { count?: number; url?: string }
  summaries?: { count?: number; url?: string }
  textVersions?: { count?: number; url?: string }
  title?: string
  titles?: { count?: number; url?: string }
  type?: string
  updateDate?: string
  updateDateIncludingText?: string
}
type Amendment = {
  congress?: number
  description?: string
  latestAction?: { actionDate?: string; actionTime?: string; text?: string }
  number?: string
  purpose?: string
  type?: string
  updateDate?: string
  url?: string
}
type AmendedBill = {
  congress?: number
  number?: string
  originChamber?: string
  originChamberCode?: string
  title?: string
  type?: string
  updateDateIncludingText?: string
  url?: string
}
type TextVersion = { count?: number; url?: string }
type AmendmentNumber = {
  actions?: { count?: number; url?: string }
  amendedBill?: AmendedBill
  chamber?: string
  congress?: number
  number?: string
  sponsors?: Sponsor[]
  submittedDate?: string
  textVersions?: TextVersion
  type?: string
  updateDate?: string
}
type RecordedVote = {
  chamber?: string
  congress?: number
  date?: string
  rollNumber?: number
  sessionNumber?: number
  url?: string
}
type SourceSystem = { code?: number; name?: string }
type AmendmentActions2 = {
  actionDate?: string
  recordedVotes?: RecordedVote[]
  sourceSystem?: SourceSystem
  text?: string
  type?: string
}
type AmendmentActions = AmendmentActions2[]
type AmendmentCosponsors = CoSponsor[]
type AmendmentAmendments = Amendment[]
type AmendmentText = TextVersions[]
type SummaryBill = {
  congress?: number
  number?: string
  originChamber?: string
  originChamberCode?: string
  title?: string
  type?: string
  updateDateIncludingText?: string
  url?: string
}
type SummariesArray = {
  actionDate?: string
  actionDesc?: string
  bill?: SummaryBill
  currentChamber?: string
  currentChamberCode?: string
  lastSummaryUpdateDate?: string
  text?: string
  updateDate?: string
  versionCode?: string
}
type Summaries = SummariesArray[]
type Sessions = { chamber?: string; number?: number; startDate?: string; endDate?: string }
type Congress = { endYear?: string; name?: string; sessions?: Sessions[]; startYear?: string }
type Congresses = Congress[]
type MemberTerms = { chamber?: string; startYear?: number }
type Members = {
  bioguideId?: string
  depiction?: { attribution?: string; imageUrl?: string }
  name?: string
  partyName?: string
  state?: string
  terms?: { item?: MemberTerms[] }
  updateDate?: string
  url?: string
}
type Leadership = { congress?: number; type?: string }
type PartyHistory = { partyAbbreviation?: string; partyName?: string; startYear?: number }
type MemberDetailTerms = {
  chamber?: string
  congress?: number
  endYear?: number
  memberType?: string
  startYear?: number
  stateCode?: string
  stateName?: string
}
type Member = {
  bioguideId?: string
  birthYear?: string
  cosponsoredLegislation?: { count?: number; url?: string }
  depiction?: { attribution?: string; imageUrl?: string }
  directOrderName?: string
  firstName?: string
  honorificName?: string
  invertedOrderName?: string
  lastname?: string
  leadership?: Leadership[]
  partyHistory?: PartyHistory[]
  sponsoredLegislation?: { count?: number; url?: string }
  state?: string
  terms?: MemberDetailTerms[]
  updateDate?: string
}
type LatestAction = { actionDate?: string; text?: string }
type SponsoredLegislation = {
  congress?: number
  introducedDate?: string
  latestAction?: LatestAction
  number?: string
  policyArea?: PolicyArea
  title?: string
  type?: string
  url?: string
}
type MemberSponsoredLegislation = SponsoredLegislation[]
type HouseVote = {
  congress?: number
  identifier?: number
  legislationNumber?: string
  legislationType?: string
  legislationUrl?: string
  result?: string
  rollCallNumber?: number
  sessionNumber?: number
  sourceDataURL?: string
  startDate?: string
  updateDate?: string
  url?: string
  voteType?: string
}
type HouseVoteNumberBase = {
  congress?: number
  identifier?: number
  legislationNumber?: string
  legislationType?: string
  legislationUrl?: string
  result?: string
  rollCallNumber?: number
  sessionNumber?: number
  sourceDataURL?: string
  startDate?: string
  updateDate?: string
  voteType?: string
}
type Party = { name?: string; type?: string }
type VoteParty = {
  nayTotal?: number
  notVotingTotal?: number
  presentTotal?: number
  voteParty?: string
  yeaTotal?: number
  party?: Party
}
type HouseVoteNumber = HouseVoteNumberBase & { votePartyTotal?: VoteParty[]; voteQuestion?: string }
type HouseVoteResults = {
  bioguideID?: string
  firstName?: string
  lastName?: string
  voteCast?: string
  voteParty?: string
  voteState?: string
}
type HouseVoteMembers = HouseVoteNumberBase & {
  results?: HouseVoteResults[]
  voteQuestion?: string
}
type Parentcommittee = { name?: string; systemCode?: string; url?: string }
type Subcommittees = { name?: string; systemCode?: string; url?: string }
type Committees = {
  chamber?: string
  committeeTypeCode?: string
  updateDate?: string
  name?: string
  parent?: Parentcommittee
  subcommittees?: Subcommittees[]
  systemCode?: string
  url?: string
}
type CommitteeHistory = {
  libraryOfCongressName?: string
  officialName?: string
  startDate?: string
  updateDate?: string
  endDate?: string
}
type CommitteeDetail = {
  bills?: { count?: number; url?: string }
  communications?: { count?: number; url?: string }
  history?: CommitteeHistory[]
  isCurrent?: boolean
  reports?: { count?: number; url?: string }
  subcommittees?: Subcommittees[]
  systemCode?: string
  type?: string
  updateDate?: string
}
type CommitteeBill = {
  actionDate?: string
  congress?: number
  number?: string
  relationshipType?: string
  type?: string
  updateDate?: string
  url?: string
}
type CommitteeBills = { bills?: CommitteeBill[]; count?: number; url?: string }
type CommitteeReports2 = {
  chamber?: string
  citation?: string
  congress?: number
  number?: number
  part?: number
  type?: string
  updateDate?: string
  url?: string
}
type CommitteeReports = CommitteeReports2[]
type NominationType = { isCivilian?: boolean; isMilitary?: boolean }
type CommitteeNominations2 = {
  citation?: string
  congress?: number
  description?: string
  latestAction?: LatestAction
  nominationType?: NominationType
  number?: number
  partNumber?: string
  receivedDate?: string
  updateDate?: string
  url?: string
}
type CommitteeNominations = CommitteeNominations2[]
type CommitteeCommunication = {
  communicationType?: { code?: string; name?: string }
  congress?: number
  number?: number
  referralDate?: string
  updateDate?: string
}
type CommitteeHouseCommunication = CommitteeCommunication & { chamber?: string; url?: string }
type CommitteeSenateCommunication = CommitteeCommunication & { chamber?: string; url?: string }
type AssociatedBill = { congress?: number; number?: string; type?: string; url?: string }
type CommitteeReportsNumber = (CommitteeReports2 & {
  associatedBill?: AssociatedBill[]
  isConferenceReport?: boolean
  issueDate?: string
  reportType?: string
  sessionNumber?: number
  text?: { count?: number; url?: string }
  title?: string
})[]
type Committeereportsformats = { isErrata?: string; type?: string; url?: string }
type CommitteeReportsText = Committeereportsformats[]
type CommitteePrints = {
  chamber?: string
  congress?: number
  jacketNumber?: number
  updateDate?: string
  url?: string
}
type CommitteePrint = CommitteePrints[]
type CommitteePrintCommittees = { name?: string; systemCode?: string; url?: string }
type CommitteePrintDetail = {
  associatedBills?: AssociatedBill[]
  chamber?: string
  citation?: string
  committees?: CommitteePrintCommittees[]
  congress?: number
  jacketNumber?: number
  text?: { count?: number; url?: string }
  number?: string
  title?: string
  updateDate?: string
}
type CommitteePrintText = { type?: string; url?: string }
type CommitteePrintDetailText = CommitteePrintText[]
type CommitteeMeetings = {
  chamber?: string
  congress?: number
  eventid?: string
  updateDate?: string
  url?: string
}
type CommitteeMeeting = CommitteeMeetings[]
type AssociatedHearingTranscript = { jacketNumber?: number; url?: string }
type Meetingdocument = {
  description?: string
  documentType?: string
  format?: string
  name?: string
  url?: string
}
type AssociatedNomination = { congress?: number; number?: number; part?: string; url?: string }
type AssociatedTreaty = { congress?: number; number?: number; url?: string }
type RelatedItem = {
  bills?: AssociatedBill[]
  nominations?: AssociatedNomination[]
  treaties?: AssociatedTreaty[]
}
type Video = { name?: string; url?: string }
type WitnessDocument = { documentType?: string; format?: string; url?: string }
type Witness = { name?: string; organization?: string; position?: string }
type CommitteeMeetingDetail = {
  chamber?: string
  committees?: Subcommittees[]
  congress?: number
  date?: string
  eventid?: string
  hearingTranscript?: AssociatedHearingTranscript[]
  location?: { building?: string; room?: string }
  meetingDocuments?: Meetingdocument[]
  meetingStatus?: 'Canceled' | 'Draft' | 'Postponed' | 'Rescheduled' | 'Scheduled'
  relatedItems?: RelatedItem[]
  title?: string
  type?: string
  updateDate?: string
  videos?: Video[]
  witnessDocuments?: WitnessDocument[]
  witnesses?: Witness[]
}
type Hearing = {
  chamber?: string
  congress?: number
  jacketNumber?: number
  updateDate?: string
  url?: string
}
type Hearings = Hearing[]
type AssociatedMeeting = { eventId?: string; url?: string }
type HearingDetail = {
  associatedMeeting?: AssociatedMeeting
  chamber?: string
  citation?: string
  committees?: Subcommittees[]
  congress?: number
  dates?: string[]
  formats?: Formats[]
  jacketNumber?: number
  libraryOfCongressidentifier?: string
  title?: string
  updateDate?: string
}
type Issues = {
  Congress?: string
  Id?: number
  Issue?: string
  Links?: {
    Digest?: { Label?: string; Ordinal?: number; PDF?: { Part?: string; Url?: string }[] }
    FullRecord?: { Label?: string; Ordinal?: number; PDF?: { Part?: string; Url?: string }[] }
    House?: { Label?: string; Ordinal?: number; PDF?: { Part?: string; Url?: string }[] }
    Remarks?: { Label?: string; Ordinal?: number; PDF?: { Part?: string; Url?: string }[] }
    Senate?: { Label?: string; Ordinal?: number; PDF?: { Part?: string; Url?: string }[] }
  }
  PublishDate?: string
  Session?: string
  Volume?: string
}
type CongressionalRecord = { IndexStart?: number; Issues?: Issues[] }
type DailyCongressionalRecord2 = {
  congress?: string
  issueDate?: string
  issueNumber?: string
  sessionNumber?: string
  updateDate?: string
  url?: string
  volumeNumber?: string
}
type DailyCongressionalRecord = DailyCongressionalRecord2[]
type FullIssue = {
  articles?: { count?: number; url?: string }
  entireIssue?: { part?: string; type?: string; url?: string }[]
  sections?: {
    endPage?: string
    name?: string
    startPage?: string
    text?: { type?: string; url?: string }[]
  }[]
}
type DailyCongressionalRecordIssue = {
  issue?: {
    congress?: number
    fullIssue?: FullIssue
    issueDate?: string
    issueNumber?: string
    sessionNumber?: number
    updateDate?: string
    url?: string
    volumeNumber?: number
  }
}
type SectionArticle = {
  endPage?: string
  startPage?: string
  text?: { type?: string; url?: string }[]
  title?: string
}
type Article = { name?: string; sectionArticles?: SectionArticle[] }
type DailyCongressionalRecordArticles = { articles?: Article[] }
type BoundCongressionalRecord2 = {
  congress?: number
  date?: string
  sessionNumber?: number
  updateDate?: string
  url?: string
  volumeNumber?: number
}
type BoundCongressionalRecord = { boundCongressionalRecord?: BoundCongressionalRecord2[] }
type CommunicationType = { code?: string; name?: string }
type HouseCommunication = {
  chamber?: string
  communicationType?: CommunicationType
  congressNumber?: number
  number?: string
  updateDate?: string
  url?: string
}
type HouseCommunications = { houseCommunications?: HouseCommunication[] }
type HouseCommunicationTypeNumber = {
  abstract?: string
  chamber?: string
  committees?: (Subcommittees & { referralDate?: string })[]
  communicationType?: CommunicationType
  congress?: number
  congressionalRecordDate?: string
  isRulemaking?: string
  legalAuthority?: string
  matchingRequirements?: { number?: number; url?: string }[]
  number?: number
  reportNature?: string
  sessionNumber?: number
  submittingAgency?: string
  submittingOfficial?: string
  updateDate?: string
}
type HouseRequirement = { number?: number; updateDate?: string; url?: string }
type HouseRequirements = { houseRequirements?: HouseRequirement[] }
type MatchCommunication = { count?: number; url?: string }
type HouseRequirement2 = {
  houseRequirement?: {
    activeRecord?: boolean
    frequency?: string
    legalAuthority?: string
    matchingCommunications?: MatchCommunication
    nature?: string
    number?: number
    parentAgency?: string
    submittingAgency?: string
    updateDate?: string
  }
}
type MatchCommunications2 = {
  chamber?: string
  communicationType?: CommunicationType
  congress?: number
  number?: number
  url?: string
}
type MatchCommunications = { matchCommunications?: MatchCommunications2[] }
type SenateCommunication = {
  chamber?: string
  communicationType?: CommunicationType
  congress?: number
  number?: string
  updateDate?: string
  url?: string
}
type SenateCommunications = { senateCommunications?: SenateCommunication[] }
type SenateCommunicationTypeNumber = {
  abstract?: string
  chamber?: string
  committees?: (Subcommittees & { referralDate?: string })[]
  congress?: number
  congressionalRecordDate?: string
  number?: number
  sessionNumber?: number
  updateDate?: string
}
type LatestNominationAction = { actionDate?: string; text?: string }
type Nomination = {
  citation?: string
  congress?: number
  description?: string
  latestAction?: LatestNominationAction
  nominationType?: NominationType
  number?: number
  organization?: string
  partNumber?: string
  receivedDate?: string
  updateDate?: string
  url?: string
}
type Nominations = { nominations?: Nomination[] }
type Nominee = {
  nomineeCount?: number
  ordinal?: number
  organization?: string
  positionTitle?: string
  url?: string
}
type Nomination2 = {
  nomination?: {
    actions?: { count?: number; url?: string }
    authorityDate?: string
    citation?: string
    committees?: { count?: number; url?: string }
    congress?: number
    description?: string
    hearings?: { count?: number; url?: string }
    latestAction?: { actionDate?: string; text?: string }
    nominationType?: NominationType
    nominees?: Nominee[]
    number?: number
    partNumber?: string
    receivedDate?: string
    updateDate?: string
  }
}
type NominationNominee = { nominees?: Nominee[] }
type Senatecommittee = { name?: string; systemCode?: string; url?: string }
type NomineeAction = {
  actionCode?: string
  actionDate?: string
  committees?: Senatecommittee[]
  text?: string
  type?: string
}
type NominationActions = { actions?: NomineeAction[] }
type NominationCommittee = {
  activities?: Activity[]
  chamber?: string
  name?: string
  systemCode?: string
  type?: string
  url?: string
}
type NominationCommittees = { committees?: NominationCommittee[] }
type NominationHearing2 = {
  chamber?: string
  citation?: string
  date?: string
  jacketNumber?: number
  number?: number
}
type NominationHearing = { hearings?: NominationHearing2[] }
type Crsreport = {
  contentType?: string
  id?: string
  publishDate?: string
  status?: string
  title?: string
  updateDate?: string
  url?: string
  version?: number
}
type CrsReport = { CRSReports?: Crsreport[] }
type Author = { author?: string }
type Format = { format?: string; url?: string }
type RelatedMaterial = {
  URL?: string
  congress?: number
  number?: string
  title?: string
  type?: string
}
type Topic = { topic?: string }
type CrsReportDetail = {
  authors?: Author[]
  contentType?: string
  formats?: Format[]
  id?: string
  publishDate?: string
  relatedMaterials?: RelatedMaterial[]
  status?: string
  summary?: string
  title?: string
  topics?: Topic[]
  updateDate?: string
  url?: string
  version?: number
}
type Treaty2 = {
  congressReceived?: number
  congressConsidered?: number
  number?: number
  parts?: { [key: string]: unknown }
  suffix?: string
  topic?: string
  transmittedDate?: string
  updateDate?: string
  url?: string
}
type Treaty = { treaties?: Treaty2[] }
type TreatyDetail = {
  treaty?: {
    actions?: { count?: number; url?: string }
    congressConsidered?: number
    congressReceived?: number
    countriesParties?: { name?: string }[]
    inForceDate?: string
    indexTerms?: { name?: string }[]
    number?: number
    oldNumber?: string
    oldNumberDisplayName?: string
    parts?: { [key: string]: unknown }
    relatedDocs?: { [key: string]: unknown }[]
    resolutionText?: string
    suffix?: string
    titles?: { title?: string; titleType?: string }[]
    topic?: string
    transmitted?: string
    updateDate?: string
  }
}
type TreatyAction = {
  actionCode?: string
  actionDate?: string
  committee?: Senatecommittee
  text?: string
  type?: string
}
type TreatyActions = { actions?: TreatyAction[] }
type TreatySubcommittee = {
  activities?: { date?: string; name?: string }[]
  name?: string
  systemCode?: string
  url?: string
}
type TreatyCommittee = {
  activities?: { date?: string; name?: string }[]
  chamber?: string
  name?: string
  subcommittees?: TreatySubcommittee[]
  systemCode?: string
  type?: string
  url?: string
}
type TreatyCommittees = { treatyCommittees?: TreatyCommittee[] }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/bill': {
      $get:
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
                fromIntroducedDate?: string
                toIntroducedDate?: string
                introducedDate?: string
                policyArea?: string
              }
            }
            output: Bill
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
                fromIntroducedDate?: string
                toIntroducedDate?: string
                introducedDate?: string
                policyArea?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
                fromIntroducedDate?: string
                toIntroducedDate?: string
                introducedDate?: string
                policyArea?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
                fromIntroducedDate?: string
                toIntroducedDate?: string
                introducedDate?: string
                policyArea?: string
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/bill/:congress': {
      $get:
        | {
            input: { param: { congress: unknown } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
                fromIntroducedDate?: string
                toIntroducedDate?: string
                introducedDate?: string
                policyArea?: string
              }
            }
            output: Bill
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
                fromIntroducedDate?: string
                toIntroducedDate?: string
                introducedDate?: string
                policyArea?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
                fromIntroducedDate?: string
                toIntroducedDate?: string
                introducedDate?: string
                policyArea?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/bill/:congress/:billType': {
      $get:
        | {
            input: {
              param: {
                congress: unknown
                billType: 'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'
              }
            } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
                fromIntroducedDate?: string
                toIntroducedDate?: string
                introducedDate?: string
                policyArea?: string
              }
            }
            output: Bill
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                billType: 'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'
              }
            } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
                fromIntroducedDate?: string
                toIntroducedDate?: string
                introducedDate?: string
                policyArea?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                billType: 'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'
              }
            } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
                fromIntroducedDate?: string
                toIntroducedDate?: string
                introducedDate?: string
                policyArea?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/bill/:congress/:billType/:billNumber': {
      $get:
        | {
            input: {
              param: {
                congress: unknown
                billType: 'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'
                billNumber: unknown
              }
            } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: BillDetail
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                billType: 'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'
                billNumber: unknown
              }
            } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                billType: 'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'
                billNumber: unknown
              }
            } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/bill/:congress/:billType/:billNumber/actions': {
      $get:
        | {
            input: {
              param: {
                congress: unknown
                billType: 'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'
                billNumber: unknown
              }
            } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: Actions
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                billType: 'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'
                billNumber: unknown
              }
            } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                billType: 'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'
                billNumber: unknown
              }
            } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/bill/:congress/:billType/:billNumber/amendments': {
      $get:
        | {
            input: {
              param: {
                congress: unknown
                billType: 'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'
                billNumber: unknown
              }
            } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: Amendments
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                billType: 'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'
                billNumber: unknown
              }
            } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                billType: 'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'
                billNumber: unknown
              }
            } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/bill/:congress/:billType/:billNumber/committees': {
      $get:
        | {
            input: {
              param: {
                congress: unknown
                billType: 'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'
                billNumber: unknown
              }
            } & { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: Committee
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                billType: 'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'
                billNumber: unknown
              }
            } & { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                billType: 'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'
                billNumber: unknown
              }
            } & { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/bill/:congress/:billType/:billNumber/cosponsors': {
      $get:
        | {
            input: {
              param: {
                congress: unknown
                billType: 'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'
                billNumber: unknown
              }
            } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
                sort?: string
              }
            }
            output: CoSponsor
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                billType: 'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'
                billNumber: unknown
              }
            } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
                sort?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                billType: 'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'
                billNumber: unknown
              }
            } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
                sort?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/bill/:congress/:billType/:billNumber/relatedbills': {
      $get:
        | {
            input: {
              param: {
                congress: unknown
                billType: 'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'
                billNumber: unknown
              }
            } & { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: RelatedBills
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                billType: 'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'
                billNumber: unknown
              }
            } & { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                billType: 'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'
                billNumber: unknown
              }
            } & { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/bill/:congress/:billType/:billNumber/subjects': {
      $get:
        | {
            input: {
              param: {
                congress: unknown
                billType: 'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'
                billNumber: unknown
              }
            } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: Subjects
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                billType: 'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'
                billNumber: unknown
              }
            } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                billType: 'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'
                billNumber: unknown
              }
            } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/bill/:congress/:billType/:billNumber/summaries': {
      $get:
        | {
            input: {
              param: {
                congress: unknown
                billType: 'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'
                billNumber: unknown
              }
            } & { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: BillSummaries
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                billType: 'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'
                billNumber: unknown
              }
            } & { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                billType: 'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'
                billNumber: unknown
              }
            } & { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/bill/:congress/:billType/:billNumber/text': {
      $get:
        | {
            input: {
              param: {
                congress: unknown
                billType: 'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'
                billNumber: unknown
              }
            } & { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: Text
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                billType: 'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'
                billNumber: unknown
              }
            } & { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                billType: 'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'
                billNumber: unknown
              }
            } & { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/bill/:congress/:billType/:billNumber/titles': {
      $get:
        | {
            input: {
              param: {
                congress: unknown
                billType: 'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'
                billNumber: unknown
              }
            } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: Titles
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                billType: 'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'
                billNumber: unknown
              }
            } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                billType: 'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'
                billNumber: unknown
              }
            } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/law/:congress': {
      $get:
        | {
            input: { param: { congress: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: Law
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/law/:congress/:lawType': {
      $get:
        | {
            input: { param: { congress: unknown; lawType: string } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: Law
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown; lawType: string } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown; lawType: string } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/law/:congress/:lawType/:lawNumber': {
      $get:
        | {
            input: { param: { congress: unknown; lawType: string; lawNumber: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: LawNumber
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown; lawType: string; lawNumber: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown; lawType: string; lawNumber: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/amendment': {
      $get:
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: Amendment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/amendment/:congress': {
      $get:
        | {
            input: { param: { congress: unknown } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: Amendment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/amendment/:congress/:amendmentType': {
      $get:
        | {
            input: { param: { congress: unknown; amendmentType: string } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: Amendment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown; amendmentType: string } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown; amendmentType: string } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/amendment/:congress/:amendmentType/:amendmentNumber': {
      $get:
        | {
            input: {
              param: { congress: unknown; amendmentType: string; amendmentNumber: string }
            } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: AmendmentNumber
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { congress: unknown; amendmentType: string; amendmentNumber: string }
            } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: { congress: unknown; amendmentType: string; amendmentNumber: string }
            } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/amendment/:congress/:amendmentType/:amendmentNumber/actions': {
      $get:
        | {
            input: {
              param: { congress: unknown; amendmentType: string; amendmentNumber: string }
            } & { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: AmendmentActions
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { congress: unknown; amendmentType: string; amendmentNumber: string }
            } & { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: { congress: unknown; amendmentType: string; amendmentNumber: string }
            } & { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/amendment/:congress/:amendmentType/:amendmentNumber/cosponsors': {
      $get:
        | {
            input: {
              param: { congress: unknown; amendmentType: string; amendmentNumber: string }
            } & { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: AmendmentCosponsors
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { congress: unknown; amendmentType: string; amendmentNumber: string }
            } & { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: { congress: unknown; amendmentType: string; amendmentNumber: string }
            } & { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/amendment/:congress/:amendmentType/:amendmentNumber/amendments': {
      $get:
        | {
            input: {
              param: { congress: unknown; amendmentType: string; amendmentNumber: string }
            } & { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: AmendmentAmendments
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { congress: unknown; amendmentType: string; amendmentNumber: string }
            } & { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: { congress: unknown; amendmentType: string; amendmentNumber: string }
            } & { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/amendment/:congress/:amendmentType/:amendmentNumber/text': {
      $get:
        | {
            input: {
              param: { congress: unknown; amendmentType: string; amendmentNumber: string }
            } & { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: AmendmentText
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { congress: unknown; amendmentType: string; amendmentNumber: string }
            } & { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: { congress: unknown; amendmentType: string; amendmentNumber: string }
            } & { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/summaries': {
      $get:
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
                sort?: string
              }
            }
            output: Summaries
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
                sort?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
                sort?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/summaries/:congress': {
      $get:
        | {
            input: { param: { congress: unknown } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
                sort?: string
              }
            }
            output: Summaries
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
                sort?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
                sort?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/summaries/:congress/:billType': {
      $get:
        | {
            input: {
              param: {
                congress: unknown
                billType: 'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'
              }
            } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
                sort?: string
              }
            }
            output: Summaries
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                billType: 'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'
              }
            } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
                sort?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                billType: 'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'
              }
            } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
                sort?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/congress': {
      $get:
        | {
            input: { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: Congresses
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/congress/:congress': {
      $get:
        | {
            input: { param: { congress: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: Congresses
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/congress/current': {
      $get:
        | {
            input: { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: Congresses
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/member': {
      $get:
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
                currentMember?: string
              }
            }
            output: Members
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
                currentMember?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
                currentMember?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/member/:bioguideId': {
      $get:
        | {
            input: { param: { bioguideId: string } } & { query: { format?: 'xml' | 'json' } }
            output: Member
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { bioguideId: string } } & { query: { format?: 'xml' | 'json' } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { bioguideId: string } } & { query: { format?: 'xml' | 'json' } }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/member/:bioguideId/sponsored-legislation': {
      $get:
        | {
            input: { param: { bioguideId: string } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: MemberSponsoredLegislation
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { bioguideId: string } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { bioguideId: string } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/member/:bioguideId/cosponsored-legislation': {
      $get:
        | {
            input: { param: { bioguideId: string } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: MemberSponsoredLegislation
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { bioguideId: string } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { bioguideId: string } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/member/congress/:congress': {
      $get:
        | {
            input: { param: { congress: unknown } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                currentMember?: string
              }
            }
            output: Members
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                currentMember?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                currentMember?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/member/:stateCode': {
      $get:
        | {
            input: { param: { stateCode: string } } & {
              query: { format?: 'xml' | 'json'; limit?: unknown; currentMember?: string }
            }
            output: Members
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { stateCode: string } } & {
              query: { format?: 'xml' | 'json'; limit?: unknown; currentMember?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { stateCode: string } } & {
              query: { format?: 'xml' | 'json'; limit?: unknown; currentMember?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/member/:stateCode/:district': {
      $get:
        | {
            input: { param: { stateCode: string; district: unknown } } & {
              query: { format?: 'xml' | 'json'; currentMember?: string }
            }
            output: Members
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { stateCode: string; district: unknown } } & {
              query: { format?: 'xml' | 'json'; currentMember?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { stateCode: string; district: unknown } } & {
              query: { format?: 'xml' | 'json'; currentMember?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/member/congress/:congress/:stateCode/:district': {
      $get:
        | {
            input: { param: { stateCode: string; district: unknown; congress: unknown } } & {
              query: { format?: 'xml' | 'json'; currentMember?: string }
            }
            output: Members
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { stateCode: string; district: unknown; congress: unknown } } & {
              query: { format?: 'xml' | 'json'; currentMember?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { stateCode: string; district: unknown; congress: unknown } } & {
              query: { format?: 'xml' | 'json'; currentMember?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/house-vote': {
      $get:
        | {
            input: { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: HouseVote
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/house-vote/:congress': {
      $get:
        | {
            input: { param: { congress: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: HouseVote
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/house-vote/:congress/:session': {
      $get:
        | {
            input: { param: { congress: unknown; session: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: HouseVote
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown; session: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown; session: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/house-vote/:congress/:session/:voteNumber': {
      $get:
        | {
            input: { param: { congress: unknown; session: unknown; voteNumber: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: HouseVoteNumber
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown; session: unknown; voteNumber: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown; session: unknown; voteNumber: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/house-vote/:congress/:session/:voteNumber/members': {
      $get:
        | {
            input: { param: { congress: unknown; session: unknown; voteNumber: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: HouseVoteMembers
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown; session: unknown; voteNumber: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown; session: unknown; voteNumber: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/committee': {
      $get:
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: Committees
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/committee/:chamber': {
      $get:
        | {
            input: { param: { chamber: 'house' | 'senate' | 'joint' } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: Committees
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { chamber: 'house' | 'senate' | 'joint' } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { chamber: 'house' | 'senate' | 'joint' } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/committee/:congress': {
      $get:
        | {
            input: { param: { congress: unknown } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: Committees
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/committee/:congress/:chamber': {
      $get:
        | {
            input: { param: { congress: unknown; chamber: 'house' | 'senate' | 'joint' } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: Committees
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown; chamber: 'house' | 'senate' | 'joint' } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown; chamber: 'house' | 'senate' | 'joint' } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/committee/:chamber/:committeeCode': {
      $get:
        | {
            input: { param: { chamber: 'house' | 'senate' | 'joint'; committeeCode: string } } & {
              query: { format?: 'xml' | 'json' }
            }
            output: CommitteeDetail
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { chamber: 'house' | 'senate' | 'joint'; committeeCode: string } } & {
              query: { format?: 'xml' | 'json' }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { chamber: 'house' | 'senate' | 'joint'; committeeCode: string } } & {
              query: { format?: 'xml' | 'json' }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/committee/:congress/:chamber/:committeeCode': {
      $get:
        | {
            input: {
              param: {
                congress: unknown
                chamber: 'house' | 'senate' | 'joint'
                committeeCode: string
              }
            } & { query: { format?: 'xml' | 'json' } }
            output: CommitteeDetail
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                chamber: 'house' | 'senate' | 'joint'
                committeeCode: string
              }
            } & { query: { format?: 'xml' | 'json' } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                chamber: 'house' | 'senate' | 'joint'
                committeeCode: string
              }
            } & { query: { format?: 'xml' | 'json' } }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/committee/:chamber/:committeeCode/bills': {
      $get:
        | {
            input: { param: { chamber: 'house' | 'senate' | 'joint'; committeeCode: string } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: CommitteeBills
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { chamber: 'house' | 'senate' | 'joint'; committeeCode: string } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { chamber: 'house' | 'senate' | 'joint'; committeeCode: string } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/committee/:chamber/:committeeCode/reports': {
      $get:
        | {
            input: { param: { chamber: 'house' | 'senate' | 'joint'; committeeCode: string } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: CommitteeReports
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { chamber: 'house' | 'senate' | 'joint'; committeeCode: string } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { chamber: 'house' | 'senate' | 'joint'; committeeCode: string } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/committee/:chamber/:committeeCode/nominations': {
      $get:
        | {
            input: { param: { chamber: 'house' | 'senate' | 'joint'; committeeCode: string } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: CommitteeNominations
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { chamber: 'house' | 'senate' | 'joint'; committeeCode: string } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { chamber: 'house' | 'senate' | 'joint'; committeeCode: string } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/committee/:chamber/:committeeCode/house-communication': {
      $get:
        | {
            input: { param: { chamber: string; committeeCode: string } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: CommitteeHouseCommunication
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { chamber: string; committeeCode: string } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { chamber: string; committeeCode: string } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/committee/:chamber/:committeeCode/senate-communication': {
      $get:
        | {
            input: { param: { chamber: string; committeeCode: string } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: CommitteeSenateCommunication
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { chamber: string; committeeCode: string } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { chamber: string; committeeCode: string } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/committee-report': {
      $get:
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                conference?: string
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: CommitteeReports
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                conference?: string
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                conference?: string
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/committee-report/:congress': {
      $get:
        | {
            input: { param: { congress: unknown } } & {
              query: {
                format?: 'xml' | 'json'
                conference?: string
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: CommitteeReports
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown } } & {
              query: {
                format?: 'xml' | 'json'
                conference?: string
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown } } & {
              query: {
                format?: 'xml' | 'json'
                conference?: string
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/committee-report/:congress/:reportType': {
      $get:
        | {
            input: { param: { congress: unknown; reportType: 'hrpt' | 'srpt' | 'erpt' } } & {
              query: {
                format?: 'xml' | 'json'
                conference?: string
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: CommitteeReports
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown; reportType: 'hrpt' | 'srpt' | 'erpt' } } & {
              query: {
                format?: 'xml' | 'json'
                conference?: string
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown; reportType: 'hrpt' | 'srpt' | 'erpt' } } & {
              query: {
                format?: 'xml' | 'json'
                conference?: string
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/committee-report/:congress/:reportType/:reportNumber': {
      $get:
        | {
            input: {
              param: {
                congress: unknown
                reportType: 'hrpt' | 'srpt' | 'erpt'
                reportNumber: unknown
              }
            } & { query: { format?: 'xml' | 'json' } }
            output: CommitteeReportsNumber
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                reportType: 'hrpt' | 'srpt' | 'erpt'
                reportNumber: unknown
              }
            } & { query: { format?: 'xml' | 'json' } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                reportType: 'hrpt' | 'srpt' | 'erpt'
                reportNumber: unknown
              }
            } & { query: { format?: 'xml' | 'json' } }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/committee-report/:congress/:reportType/:reportNumber/text': {
      $get:
        | {
            input: {
              param: {
                congress: unknown
                reportType: 'hrpt' | 'srpt' | 'erpt'
                reportNumber: unknown
              }
            } & { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: CommitteeReportsText
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                reportType: 'hrpt' | 'srpt' | 'erpt'
                reportNumber: unknown
              }
            } & { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                reportType: 'hrpt' | 'srpt' | 'erpt'
                reportNumber: unknown
              }
            } & { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/committee-print': {
      $get:
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: CommitteePrint
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/committee-print/:congress': {
      $get:
        | {
            input: { param: { congress: unknown } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: CommitteePrint
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/committee-print/:congress/:chamber': {
      $get:
        | {
            input: { param: { congress: unknown; chamber: 'house' | 'senate' | 'joint' } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: CommitteePrint
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown; chamber: 'house' | 'senate' | 'joint' } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown; chamber: 'house' | 'senate' | 'joint' } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/committee-print/:congress/:chamber/:jacketNumber': {
      $get:
        | {
            input: {
              param: {
                congress: unknown
                chamber: 'house' | 'senate' | 'joint'
                jacketNumber: unknown
              }
            } & { query: { format?: 'xml' | 'json' } }
            output: CommitteePrintDetail
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                chamber: 'house' | 'senate' | 'joint'
                jacketNumber: unknown
              }
            } & { query: { format?: 'xml' | 'json' } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                chamber: 'house' | 'senate' | 'joint'
                jacketNumber: unknown
              }
            } & { query: { format?: 'xml' | 'json' } }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/committee-print/:congress/:chamber/:jacketNumber/text': {
      $get:
        | {
            input: {
              param: {
                congress: unknown
                chamber: 'house' | 'senate' | 'joint'
                jacketNumber: unknown
              }
            } & { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: CommitteePrintDetailText
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                chamber: 'house' | 'senate' | 'joint'
                jacketNumber: unknown
              }
            } & { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                chamber: 'house' | 'senate' | 'joint'
                jacketNumber: unknown
              }
            } & { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/committee-meeting': {
      $get:
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: CommitteeMeeting
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/committee-meeting/:congress': {
      $get:
        | {
            input: { param: { congress: unknown } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: CommitteeMeeting
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/committee-meeting/:congress/:chamber': {
      $get:
        | {
            input: { param: { congress: unknown; chamber: 'house' | 'senate' | 'joint' } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: CommitteeMeeting
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown; chamber: 'house' | 'senate' | 'joint' } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown; chamber: 'house' | 'senate' | 'joint' } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/committee-meeting/:congress/:chamber/:eventId': {
      $get:
        | {
            input: {
              param: { congress: unknown; chamber: 'house' | 'senate' | 'joint'; eventId: string }
            } & { query: { format?: 'xml' | 'json' } }
            output: CommitteeMeetingDetail
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { congress: unknown; chamber: 'house' | 'senate' | 'joint'; eventId: string }
            } & { query: { format?: 'xml' | 'json' } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: { congress: unknown; chamber: 'house' | 'senate' | 'joint'; eventId: string }
            } & { query: { format?: 'xml' | 'json' } }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/hearing': {
      $get:
        | {
            input: { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: Hearings
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/hearing/:congress': {
      $get:
        | {
            input: { param: { congress: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: Hearings
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/hearing/:congress/:chamber': {
      $get:
        | {
            input: { param: { congress: unknown; chamber: 'house' | 'senate' | 'joint' } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: Hearings
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown; chamber: 'house' | 'senate' | 'joint' } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown; chamber: 'house' | 'senate' | 'joint' } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/hearing/:congress/:chamber/:jacketNumber': {
      $get:
        | {
            input: {
              param: {
                congress: unknown
                chamber: 'house' | 'senate' | 'joint'
                jacketNumber: unknown
              }
            } & { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: HearingDetail
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                chamber: 'house' | 'senate' | 'joint'
                jacketNumber: unknown
              }
            } & { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                chamber: 'house' | 'senate' | 'joint'
                jacketNumber: unknown
              }
            } & { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/congressional-record': {
      $get:
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                y?: unknown
                m?: unknown
                d?: unknown
              }
            }
            output: CongressionalRecord
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                y?: unknown
                m?: unknown
                d?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                y?: unknown
                m?: unknown
                d?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/daily-congressional-record': {
      $get:
        | {
            input: { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: DailyCongressionalRecord
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/daily-congressional-record/:volumeNumber': {
      $get:
        | {
            input: { param: { volumeNumber: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: DailyCongressionalRecord
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { volumeNumber: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { volumeNumber: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/daily-congressional-record/:volumeNumber/:issueNumber': {
      $get:
        | {
            input: { param: { volumeNumber: unknown; issueNumber: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: DailyCongressionalRecordIssue
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { volumeNumber: unknown; issueNumber: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { volumeNumber: unknown; issueNumber: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/daily-congressional-record/:volumeNumber/:issueNumber/articles': {
      $get:
        | {
            input: { param: { volumeNumber: unknown; issueNumber: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: DailyCongressionalRecordArticles
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { volumeNumber: unknown; issueNumber: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { volumeNumber: unknown; issueNumber: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/bound-congressional-record': {
      $get:
        | {
            input: { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: BoundCongressionalRecord
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/bound-congressional-record/:year': {
      $get:
        | {
            input: { param: { year: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: BoundCongressionalRecord
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { year: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { year: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/bound-congressional-record/:year/:month': {
      $get:
        | {
            input: { param: { year: unknown; month: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: BoundCongressionalRecord
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { year: unknown; month: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { year: unknown; month: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/bound-congressional-record/:year/:month/:day': {
      $get:
        | {
            input: { param: { year: unknown; month: unknown; day: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: BoundCongressionalRecord
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { year: unknown; month: unknown; day: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { year: unknown; month: unknown; day: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/house-communication': {
      $get:
        | {
            input: { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: HouseCommunications
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/house-communication/:congress': {
      $get:
        | {
            input: { param: { congress: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: HouseCommunications
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/house-communication/:congress/:communicationType': {
      $get:
        | {
            input: {
              param: { congress: unknown; communicationType: 'ec' | 'ml' | 'pm' | 'pt' }
            } & { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: HouseCommunications
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { congress: unknown; communicationType: 'ec' | 'ml' | 'pm' | 'pt' }
            } & { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: { congress: unknown; communicationType: 'ec' | 'ml' | 'pm' | 'pt' }
            } & { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/house-communication/:congress/:communicationType/:communicationNumber': {
      $get:
        | {
            input: {
              param: {
                congress: unknown
                communicationType: 'ec' | 'ml' | 'pm' | 'pt'
                communicationNumber: unknown
              }
            } & { query: { format?: 'xml' | 'json' } }
            output: HouseCommunicationTypeNumber
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                communicationType: 'ec' | 'ml' | 'pm' | 'pt'
                communicationNumber: unknown
              }
            } & { query: { format?: 'xml' | 'json' } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                communicationType: 'ec' | 'ml' | 'pm' | 'pt'
                communicationNumber: unknown
              }
            } & { query: { format?: 'xml' | 'json' } }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/house-requirement': {
      $get:
        | {
            input: { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: HouseRequirements
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/house-requirement/:requirementNumber': {
      $get:
        | {
            input: { param: { requirementNumber: unknown } } & {
              query: { format?: 'xml' | 'json' }
            }
            output: HouseRequirement2
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { requirementNumber: unknown } } & {
              query: { format?: 'xml' | 'json' }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { requirementNumber: unknown } } & {
              query: { format?: 'xml' | 'json' }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/house-requirement/:requirementNumber/matching-communications': {
      $get:
        | {
            input: { param: { requirementNumber: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: MatchCommunications
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { requirementNumber: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { requirementNumber: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/senate-communication': {
      $get:
        | {
            input: { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: SenateCommunications
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/senate-communication/:congress': {
      $get:
        | {
            input: { param: { congress: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: SenateCommunications
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/senate-communication/:congress/:communicationType': {
      $get:
        | {
            input: { param: { congress: unknown; communicationType: 'ec' | 'pm' | 'pom' } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: SenateCommunications
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown; communicationType: 'ec' | 'pm' | 'pom' } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown; communicationType: 'ec' | 'pm' | 'pom' } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/senate-communication/:congress/:communicationType/:communicationNumber': {
      $get:
        | {
            input: {
              param: {
                congress: unknown
                communicationType: 'ec' | 'pm' | 'pom'
                communicationNumber: unknown
              }
            } & { query: { format?: 'xml' | 'json' } }
            output: SenateCommunicationTypeNumber
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                communicationType: 'ec' | 'pm' | 'pom'
                communicationNumber: unknown
              }
            } & { query: { format?: 'xml' | 'json' } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: {
                congress: unknown
                communicationType: 'ec' | 'pm' | 'pom'
                communicationNumber: unknown
              }
            } & { query: { format?: 'xml' | 'json' } }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/nomination': {
      $get:
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: Nominations
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/nomination/:congress': {
      $get:
        | {
            input: { param: { congress: unknown } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: Nominations
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/nomination/:congress/:nominationNumber': {
      $get:
        | {
            input: { param: { congress: unknown; nominationNumber: unknown } } & {
              query: { format?: 'xml' | 'json' }
            }
            output: Nomination2
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown; nominationNumber: unknown } } & {
              query: { format?: 'xml' | 'json' }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown; nominationNumber: unknown } } & {
              query: { format?: 'xml' | 'json' }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/nomination/:congress/:nominationNumber/:ordinal': {
      $get:
        | {
            input: { param: { congress: unknown; nominationNumber: unknown; ordinal: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: NominationNominee
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown; nominationNumber: unknown; ordinal: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown; nominationNumber: unknown; ordinal: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/nomination/:congress/:nominationNumber/actions': {
      $get:
        | {
            input: { param: { congress: unknown; nominationNumber: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: NominationActions
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown; nominationNumber: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown; nominationNumber: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/nomination/:congress/:nominationNumber/committees': {
      $get:
        | {
            input: { param: { congress: unknown; nominationNumber: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: NominationCommittees
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown; nominationNumber: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown; nominationNumber: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/nomination/:congress/:nominationNumber/hearings': {
      $get:
        | {
            input: { param: { congress: unknown; nominationNumber: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: NominationHearing
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown; nominationNumber: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown; nominationNumber: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/crsreport': {
      $get:
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: CrsReport
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/crsreport/:reportNumber': {
      $get:
        | {
            input: { param: { reportNumber: string } } & { query: { format?: 'xml' | 'json' } }
            output: CrsReportDetail
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { reportNumber: string } } & { query: { format?: 'xml' | 'json' } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { reportNumber: string } } & { query: { format?: 'xml' | 'json' } }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/treaty': {
      $get:
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: Treaty
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/treaty/:congress': {
      $get:
        | {
            input: { param: { congress: unknown } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: Treaty
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown } } & {
              query: {
                format?: 'xml' | 'json'
                offset?: unknown
                limit?: unknown
                fromDateTime?: string
                toDateTime?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/treaty/:congress/:treatyNumber': {
      $get:
        | {
            input: { param: { congress: unknown; treatyNumber: unknown } } & {
              query: { format?: 'xml' | 'json' }
            }
            output: TreatyDetail
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown; treatyNumber: unknown } } & {
              query: { format?: 'xml' | 'json' }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown; treatyNumber: unknown } } & {
              query: { format?: 'xml' | 'json' }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/treaty/:congress/:treatyNumber/:treatySuffix': {
      $get:
        | {
            input: { param: { congress: unknown; treatyNumber: unknown; treatySuffix: string } } & {
              query: { format?: 'xml' | 'json' }
            }
            output: TreatyDetail
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown; treatyNumber: unknown; treatySuffix: string } } & {
              query: { format?: 'xml' | 'json' }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown; treatyNumber: unknown; treatySuffix: string } } & {
              query: { format?: 'xml' | 'json' }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/treaty/:congress/:treatyNumber/actions': {
      $get:
        | {
            input: { param: { congress: unknown; treatyNumber: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: TreatyActions
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown; treatyNumber: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown; treatyNumber: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/treaty/:congress/:treatyNumber/:treatySuffix/actions': {
      $get:
        | {
            input: { param: { congress: unknown; treatyNumber: unknown; treatySuffix: string } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: TreatyActions
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown; treatyNumber: unknown; treatySuffix: string } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown; treatyNumber: unknown; treatySuffix: string } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/treaty/:congress/:treatyNumber/committees': {
      $get:
        | {
            input: { param: { congress: unknown; treatyNumber: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: TreatyCommittees
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { congress: unknown; treatyNumber: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { congress: unknown; treatyNumber: unknown } } & {
              query: { format?: 'xml' | 'json'; offset?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  },
  '/'
>
export default routes
