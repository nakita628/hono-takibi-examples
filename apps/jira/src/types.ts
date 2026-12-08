type BulkAgentSessionInvocation = {
  agentId: string
  issueId: string
  requestId: string
  userPrompt?: string | null
}
type BulkStartAgentSessionsBatchRequest = {
  clientMutationId: string
  invocations: BulkAgentSessionInvocation[]
}
type BulkAgentSessionItemError = {
  message?: string
  statusCode?: number
  type?:
    | 'AGENT_NOT_ASSIGNABLE'
    | 'AGENT_NOT_FOUND'
    | 'INVALID_REQUEST_ID'
    | 'ISSUE_NOT_FOUND'
    | 'IDEMPOTENCY_CONFLICT'
    | 'ISSUE_VERSION_MISSING'
    | 'ISSUE_ACCESS_DENIED'
    | 'RATE_LIMITED'
    | 'CONCURRENCY_SATURATED'
    | 'AGENT_TRIGGER_FAILED'
    | 'IDEMPOTENCY_ERROR'
    | 'PRIOR_ATTEMPT_FAILED'
    | 'SESSION_NOT_STARTED'
    | 'IN_DOUBT'
    | 'UNEXPECTED_ERROR'
} | null
type BulkAgentSessionOutcome = {
  agentId?: string
  conversationId?: string | null
  error?: BulkAgentSessionItemError
  issueId?: string
  requestId?: string
  result?: 'STARTED' | 'ALREADY_STARTED' | 'FAILED' | 'RATE_LIMITED' | 'IN_DOUBT'
}
type BulkAgentSessionsResponse = {
  alreadyStartedCount?: number
  failedCount?: number
  rateLimitedCount?: number
  results?: BulkAgentSessionOutcome[]
  startedCount?: number
  success?: boolean
}
type ErrorCollection = {
  errorMessages?: string[]
  errors?: { [key: string]: string }
  status?: number
}
type BulkStartUniformAgentSessionsRequest = {
  agentId: string
  clientMutationId: string
  issueIds: string[]
  userPrompt?: string | null
}
type AnnouncementBannerConfiguration = {
  hashId?: string
  isDismissible?: boolean
  isEnabled?: boolean
  message?: string
  visibility?: 'public' | 'private'
}
type AnnouncementBannerConfigurationUpdate = {
  isDismissible?: boolean
  isEnabled?: boolean
  message?: string
  visibility?: string
}
type ConfigurationsListParameters = { fieldIdsOrKeys: string[] }
type BulkContextualConfiguration = {
  configuration?: any
  customFieldId: string
  fieldContextId: string
  id: string
  schema?: any
}
type PageBeanBulkContextualConfiguration = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: BulkContextualConfiguration[]
}
type MultipleCustomFieldValuesUpdate = { customField: string; issueIds: bigint[]; value: any }
type MultipleCustomFieldValuesUpdateDetails = { updates?: MultipleCustomFieldValuesUpdate[] }
type ContextualConfiguration = {
  configuration?: any
  fieldContextId: string
  id: string
  schema?: any
}
type PageBeanContextualConfiguration = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: ContextualConfiguration[]
}
type CustomFieldConfigurations = { configurations: ContextualConfiguration[] }
type CustomFieldValueUpdate = { issueIds: bigint[]; value: any }
type CustomFieldValueUpdateDetails = { updates?: CustomFieldValueUpdate[] }
type ApplicationProperty = {
  allowedValues?: string[]
  defaultValue?: string
  desc?: string
  example?: string
  id?: string
  key?: string
  name?: string
  type?: string
  value?: string
}
type SimpleApplicationPropertyBean = { id?: string; value?: string }
type GroupName = { groupId?: string | null; name?: string; self?: string }
type ApplicationRole = {
  defaultGroups?: string[]
  defaultGroupsDetails?: GroupName[]
  defined?: boolean
  groupDetails?: GroupName[]
  groups?: string[]
  hasUnlimitedSeats?: boolean
  key?: string
  name?: string
  numberOfSeats?: number
  platform?: boolean
  remainingSeats?: number
  selectedByDefault?: boolean
  userCount?: number
  userCountDescription?: string
}
type AttachmentSettings = { enabled?: boolean; uploadLimit?: bigint }
type ListWrapperCallbackApplicationRole = {}
type SimpleListWrapperApplicationRole = {
  callback?: ListWrapperCallbackApplicationRole
  items?: ApplicationRole[]
  'max-results'?: number
  pagingCallback?: ListWrapperCallbackApplicationRole
  size?: number
}
type AvatarUrlsBean = { '16x16'?: string; '24x24'?: string; '32x32'?: string; '48x48'?: string }
type ListWrapperCallbackGroupName = {}
type SimpleListWrapperGroupName = {
  callback?: ListWrapperCallbackGroupName
  items?: GroupName[]
  'max-results'?: number
  pagingCallback?: ListWrapperCallbackGroupName
  size?: number
}
type User = {
  accountId?: string
  accountType?: 'atlassian' | 'app' | 'customer' | 'unknown'
  active?: boolean
  appType?: string
  applicationRoles?: SimpleListWrapperApplicationRole
  avatarUrls?: AvatarUrlsBean
  displayName?: string
  emailAddress?: string
  expand?: string
  groups?: SimpleListWrapperGroupName
  guest?: boolean
  key?: string
  locale?: string
  name?: string
  self?: string
  timeZone?: string
}
type AttachmentMetadata = {
  author?: User
  content?: string
  created?: string
  filename?: string
  id?: bigint
  mimeType?: string
  properties?: { [key: string]: any }
  self?: string
  size?: bigint
  thumbnail?: string
}
type AttachmentArchiveItemReadable = {
  index?: bigint
  label?: string
  mediaType?: string
  path?: string
  size?: string
}
type AttachmentArchiveMetadataReadable = {
  entries?: AttachmentArchiveItemReadable[]
  id?: bigint
  mediaType?: string
  name?: string
  totalEntryCount?: bigint
}
type AttachmentArchiveEntry = {
  abbreviatedName?: string
  entryIndex?: bigint
  mediaType?: string
  name?: string
  size?: bigint
}
type AttachmentArchiveImpl = { entries?: AttachmentArchiveEntry[]; totalEntryCount?: number }
type AssociatedItemBean = {
  id?: string
  name?: string
  parentId?: string
  parentName?: string
  typeName?: string
}
type ChangedValueBean = { changedFrom?: string; changedTo?: string; fieldName?: string }
type AuditRecordBean = {
  associatedItems?: AssociatedItemBean[]
  authorKey?: string
  category?: string
  changedValues?: ChangedValueBean[]
  created?: string
  description?: string
  eventSource?: string
  id?: bigint
  objectItem?: AssociatedItemBean
  remoteAddress?: string
  summary?: string
}
type AuditRecords = { limit?: number; offset?: number; records?: AuditRecordBean[]; total?: bigint }
type Avatar = {
  fileName?: string
  id: string
  isDeletable?: boolean
  isSelected?: boolean
  isSystemAvatar?: boolean
  owner?: string
  urls?: { [key: string]: string }
}
type SystemAvatars = { system?: Avatar[] }
type IssueBulkDeletePayload = {
  selectedIssueIdsOrKeys: string[]
  sendBulkNotification?: boolean | null
}
type SubmittedBulkOperation = { taskId?: string }
type ErrorMessage = { message?: string }
type BulkOperationErrorResponse = { errors?: ErrorMessage[] }
type IssueBulkOperationsFieldOption = {}
type IssueBulkEditField = {
  description?: string
  fieldOptions?: IssueBulkOperationsFieldOption[]
  id?: string
  isRequired?: boolean
  multiSelectFieldOptions?: ('ADD' | 'REMOVE' | 'REPLACE' | 'REMOVE_ALL')[]
  name?: string
  searchUrl?: string
  type?: string
  unavailableMessage?: string
}
type BulkEditGetFields = {
  endingBefore?: string
  fields?: IssueBulkEditField[]
  startingAfter?: string
}
type JiraSelectedOptionField = { optionId?: bigint }
type JiraCascadingSelectField = {
  childOptionValue?: JiraSelectedOptionField
  fieldId: string
  parentOptionValue: JiraSelectedOptionField
}
type JiraNumberField = { fieldId: string; value?: number }
type JiraColorInput = { name: string }
type JiraColorField = { color: JiraColorInput; fieldId: string }
type JiraDateInput = { formattedDate: string }
type JiraDateField = { date?: JiraDateInput; fieldId: string }
type JiraDateTimeInput = { formattedDateTime: string }
type JiraDateTimeField = { dateTime: JiraDateTimeInput; fieldId: string }
type JiraIssueTypeField = { issueTypeId: string }
type JiraLabelPropertiesInputJackson1 = {
  color?:
    | 'GREY_LIGHTEST'
    | 'GREY_LIGHTER'
    | 'GREY'
    | 'GREY_DARKER'
    | 'GREY_DARKEST'
    | 'PURPLE_LIGHTEST'
    | 'PURPLE_LIGHTER'
    | 'PURPLE'
    | 'PURPLE_DARKER'
    | 'PURPLE_DARKEST'
    | 'BLUE_LIGHTEST'
    | 'BLUE_LIGHTER'
    | 'BLUE'
    | 'BLUE_DARKER'
    | 'BLUE_DARKEST'
    | 'TEAL_LIGHTEST'
    | 'TEAL_LIGHTER'
    | 'TEAL'
    | 'TEAL_DARKER'
    | 'TEAL_DARKEST'
    | 'GREEN_LIGHTEST'
    | 'GREEN_LIGHTER'
    | 'GREEN'
    | 'GREEN_DARKER'
    | 'GREEN_DARKEST'
    | 'LIME_LIGHTEST'
    | 'LIME_LIGHTER'
    | 'LIME'
    | 'LIME_DARKER'
    | 'LIME_DARKEST'
    | 'YELLOW_LIGHTEST'
    | 'YELLOW_LIGHTER'
    | 'YELLOW'
    | 'YELLOW_DARKER'
    | 'YELLOW_DARKEST'
    | 'ORANGE_LIGHTEST'
    | 'ORANGE_LIGHTER'
    | 'ORANGE'
    | 'ORANGE_DARKER'
    | 'ORANGE_DARKEST'
    | 'RED_LIGHTEST'
    | 'RED_LIGHTER'
    | 'RED'
    | 'RED_DARKER'
    | 'RED_DARKEST'
    | 'MAGENTA_LIGHTEST'
    | 'MAGENTA_LIGHTER'
    | 'MAGENTA'
    | 'MAGENTA_DARKER'
    | 'MAGENTA_DARKEST'
  name?: string
}
type JiraLabelsInput = { name: string }
type JiraLabelsField = {
  bulkEditMultiSelectFieldOption: 'ADD' | 'REMOVE' | 'REPLACE' | 'REMOVE_ALL'
  fieldId: string
  labelProperties?: JiraLabelPropertiesInputJackson1[]
  labels: JiraLabelsInput[]
}
type JiraGroupInput = { groupName: string }
type JiraMultipleGroupPickerField = { fieldId: string; groups: JiraGroupInput[] }
type JiraUserField = { accountId: string }
type JiraMultipleSelectUserPickerField = { fieldId: string; users?: JiraUserField[] }
type JiraMultipleSelectField = { fieldId: string; options: JiraSelectedOptionField[] }
type JiraVersionField = { versionId?: string }
type JiraMultipleVersionPickerField = {
  bulkEditMultiSelectFieldOption: 'ADD' | 'REMOVE' | 'REPLACE' | 'REMOVE_ALL'
  fieldId: string
  versions: JiraVersionField[]
}
type JiraComponentField = { componentId: bigint }
type JiraMultiSelectComponentField = {
  bulkEditMultiSelectFieldOption: 'ADD' | 'REMOVE' | 'REPLACE' | 'REMOVE_ALL'
  components: JiraComponentField[]
  fieldId: string
}
type JiraDurationField = { originalEstimateField: string }
type JiraPriorityField = { priorityId: string }
type JiraRichTextInput = { adfValue?: { [key: string]: any } }
type JiraRichTextField = { fieldId: string; richText: JiraRichTextInput }
type JiraSingleGroupPickerField = { fieldId: string; group: JiraGroupInput }
type JiraSingleLineTextField = { fieldId: string; text: string }
type JiraSingleSelectUserPickerField = { fieldId: string; user?: JiraUserField }
type JiraSingleSelectField = { fieldId: string; option: JiraSelectedOptionField }
type JiraSingleVersionPickerField = { fieldId: string; version: JiraVersionField }
type JiraStatusInput = { statusId: string }
type JiraTimeTrackingField = { timeRemaining: string }
type JiraUrlField = { fieldId: string; url: string }
type JiraIssueFields = {
  cascadingSelectFields?: JiraCascadingSelectField[]
  clearableNumberFields?: JiraNumberField[]
  colorFields?: JiraColorField[]
  datePickerFields?: JiraDateField[]
  dateTimePickerFields?: JiraDateTimeField[]
  issueType?: JiraIssueTypeField
  labelsFields?: JiraLabelsField[]
  multipleGroupPickerFields?: JiraMultipleGroupPickerField[]
  multipleSelectClearableUserPickerFields?: JiraMultipleSelectUserPickerField[]
  multipleSelectFields?: JiraMultipleSelectField[]
  multipleVersionPickerFields?: JiraMultipleVersionPickerField[]
  multiselectComponents?: JiraMultiSelectComponentField
  originalEstimateField?: JiraDurationField
  priority?: JiraPriorityField
  richTextFields?: JiraRichTextField[]
  singleGroupPickerFields?: JiraSingleGroupPickerField[]
  singleLineTextFields?: JiraSingleLineTextField[]
  singleSelectClearableUserPickerFields?: JiraSingleSelectUserPickerField[]
  singleSelectFields?: JiraSingleSelectField[]
  singleVersionPickerFields?: JiraSingleVersionPickerField[]
  status?: JiraStatusInput
  timeTrackingField?: JiraTimeTrackingField
  urlFields?: JiraUrlField[]
}
type IssueBulkEditPayload = {
  editedFieldsInput: JiraIssueFields
  selectedActions: string[]
  selectedIssueIdsOrKeys: string[]
  sendBulkNotification?: boolean | null
}
type TargetClassification = {
  classifications: { [key: string]: string[] }
  issueType?: string
  projectKeyOrId?: string
} | null
type MandatoryFieldValue = { retain?: boolean | null; type?: 'adf' | 'raw' | null; value: string[] }
type MandatoryFieldValueForADF = {
  retain?: boolean | null
  type: 'adf' | 'raw'
  value: { [key: string]: unknown }
}
type Fields = MandatoryFieldValue | MandatoryFieldValueForADF
type TargetMandatoryFields = { fields: { [key: string]: Fields } } | null
type TargetStatus = { statuses: { [key: string]: string[] } } | null
type TargetToSourcesMapping = {
  inferClassificationDefaults: boolean
  inferFieldDefaults: boolean
  inferStatusDefaults: boolean
  inferSubtaskTypeDefault: boolean
  issueIdsOrKeys?: string[]
  targetClassification?: TargetClassification[] | null
  targetMandatoryFields?: TargetMandatoryFields[] | null
  targetStatus?: TargetStatus[] | null
}
type IssueBulkMovePayload = {
  sendBulkNotification?: boolean | null
  targetToSourcesMapping?: { [key: string]: TargetToSourcesMapping }
}
type IssueTransitionStatus = { statusId?: number; statusName?: string }
type SimplifiedIssueTransition = {
  to?: IssueTransitionStatus
  transitionId?: number
  transitionName?: string
}
type IssueBulkTransitionForWorkflow = {
  isTransitionsFiltered?: boolean
  issues?: string[]
  transitions?: SimplifiedIssueTransition[]
}
type BulkTransitionGetAvailableTransitions = {
  availableTransitions?: IssueBulkTransitionForWorkflow[]
  endingBefore?: string
  startingAfter?: string
}
type BulkTransitionSubmitInput = { selectedIssueIdsOrKeys: string[]; transitionId: string }
type IssueBulkTransitionPayload = {
  bulkTransitionInputs: BulkTransitionSubmitInput[]
  sendBulkNotification?: boolean | null
}
type IssueBulkWatchOrUnwatchPayload = { selectedIssueIdsOrKeys: string[] }
type BulkOperationProgress = {
  created?: string
  failedAccessibleIssues?: { [key: string]: string[] }
  invalidOrInaccessibleIssueCount?: number
  processedAccessibleIssues?: bigint[]
  progressPercent?: bigint
  started?: string
  status?:
    | 'ENQUEUED'
    | 'RUNNING'
    | 'COMPLETE'
    | 'FAILED'
    | 'CANCEL_REQUESTED'
    | 'CANCELLED'
    | 'DEAD'
  submittedBy?: User
  taskId?: string
  totalIssueCount?: number
  updated?: string
}
type BulkChangelogRequestBean = {
  fieldIds?: string[]
  issueIdsOrKeys: string[]
  maxResults?: number
  nextPageToken?: string
}
type UserDetails = {
  accountId?: string
  accountType?: string
  active?: boolean
  avatarUrls?: AvatarUrlsBean
  displayName?: string
  emailAddress?: string
  key?: string
  name?: string
  self?: string
  timeZone?: string
}
type HistoryMetadataParticipant = {
  avatarUrl?: string
  displayName?: string
  displayNameKey?: string
  id?: string
  type?: string
  url?: string
}
type HistoryMetadata = {
  activityDescription?: string
  activityDescriptionKey?: string
  actor?: HistoryMetadataParticipant
  cause?: HistoryMetadataParticipant
  description?: string
  descriptionKey?: string
  emailDescription?: string
  emailDescriptionKey?: string
  extraData?: { [key: string]: string }
  generator?: HistoryMetadataParticipant
  type?: string
}
type ChangeDetails = {
  field?: string
  fieldId?: string
  fieldtype?: string
  from?: string
  fromString?: string
  to?: string
  toString?: string
}
type Changelog = {
  author?: UserDetails
  created?: string
  historyMetadata?: HistoryMetadata
  id?: string
  items?: ChangeDetails[]
}
type IssueChangeLog = { changeHistories?: Changelog[]; issueId?: string }
type BulkChangelogResponseBean = { issueChangeLogs?: IssueChangeLog[]; nextPageToken?: string }
type DataClassificationTagBean = {
  color?: string
  description?: string
  guideline?: string
  guidelineADF?: string
  id: string
  name?: string
  rank?: number
  status: string
}
type DataClassificationLevelsBean = { classifications?: DataClassificationTagBean[] }
type IssueCommentListRequestBean = { ids: bigint[] }
type EntityProperty = { key?: string; value?: any }
type Visibility = { identifier?: string | null; type?: 'group' | 'role'; value?: string }
type Comment = {
  author?: UserDetails
  body?: any
  created?: string
  id?: string
  jsdAuthorCanSeeRequest?: boolean
  jsdPublic?: boolean
  properties?: EntityProperty[]
  renderedBody?: string
  self?: string
  updateAuthor?: UserDetails
  updated?: string
  visibility?: Visibility
}
type PageBeanComment = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: Comment[]
}
type PropertyKey = { key?: string; self?: string }
type PropertyKeys = { keys?: PropertyKey[] }
type ComponentJsonBean = {
  ari?: string
  description?: string
  id?: string
  metadata?: { [key: string]: string }
  name?: string
  self?: string
}
type PageBean2ComponentJsonBean = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: ComponentJsonBean[]
}
type ProjectComponent = {
  ari?: string
  assignee?: User
  assigneeType?: 'PROJECT_DEFAULT' | 'COMPONENT_LEAD' | 'PROJECT_LEAD' | 'UNASSIGNED'
  description?: string
  id?: string
  isAssigneeTypeValid?: boolean
  lead?: User
  leadAccountId?: string
  leadUserName?: string
  metadata?: { [key: string]: string }
  name?: string
  project?: string
  projectId?: bigint
  realAssignee?: User
  realAssigneeType?: 'PROJECT_DEFAULT' | 'COMPONENT_LEAD' | 'PROJECT_LEAD' | 'UNASSIGNED'
  self?: string
}
type LimitExceededResponseBean = {
  current_count?: number
  entity_type?: string
  error_code?: string
  limit_type?: string
  max_allowed_limit?: number
  message?: string
  scope_id?: string
}
type ComponentIssuesCount = { issueCount?: bigint; self?: string }
type FieldAssociationSchemeLinksBean = { associations?: string; projects?: string }
type FieldAssociationSchemeMatchedFilters = { projectIds?: bigint[]; query?: string }
type GetFieldAssociationSchemeResponse = {
  description?: string
  fieldsCount?: bigint
  id?: bigint
  isDefault?: boolean
  links?: FieldAssociationSchemeLinksBean
  matchedFilters?: FieldAssociationSchemeMatchedFilters
  name?: string
}
type PageBean2GetFieldAssociationSchemeResponse = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: GetFieldAssociationSchemeResponse[]
}
type ErrorCollections = {}
type CreateFieldAssociationSchemeRequest = { description?: string; name: string }
type CreateFieldAssociationSchemeLinksBean = { associations?: string; projects?: string }
type CreateFieldAssociationSchemeResponse = {
  description?: string
  id?: bigint
  links?: CreateFieldAssociationSchemeLinksBean
  name?: string
}
type RemoveFieldAssociationsRequestItem = { schemeIds: bigint[] }
type MinimalFieldSchemeToFieldsPartialFailure = {
  error?: string
  fieldId: string
  schemeId: bigint
  success: boolean
}
type MinimalFieldSchemeToFieldsResponse = { results: MinimalFieldSchemeToFieldsPartialFailure[] }
type UpdateFieldAssociationsRequestItem = { restrictedToWorkTypes?: bigint[]; schemeIds: bigint[] }
type FieldSchemeToFieldsPartialFailure = {
  error?: string
  fieldId: string
  schemeId: bigint
  success: boolean
  workTypeIds: bigint[]
}
type FieldSchemeToFieldsResponse = { results: FieldSchemeToFieldsPartialFailure[] }
type ParameterRemovalDetails = { parameters?: string[]; schemeId?: bigint; workTypeIds?: bigint[] }
type RemoveFieldParametersResultError = { code?: string; message?: string }
type SuccessOrErrorResults = {
  error?: RemoveFieldParametersResultError
  fieldId?: string
  schemeId?: bigint
  success?: boolean
  workTypeIds?: bigint[]
}
type RemoveFieldParametersResult = { results?: SuccessOrErrorResults[] }
type FieldsSchemeItemParameter = {
  description?: string
  isRequired?: boolean
  rendererType?: 'jira-text-renderer' | 'atlassian-wiki-renderer'
}
type FieldsSchemeItemWorkTypeParameter = {
  description?: string
  isRequired?: boolean
  rendererType?: 'jira-text-renderer' | 'atlassian-wiki-renderer'
  workTypeId?: bigint
}
type UpdateFieldSchemeParametersRequest = {
  parameters?: FieldsSchemeItemParameter
  schemeIds?: bigint[]
  workTypeParameters?: FieldsSchemeItemWorkTypeParameter[]
}
type UpdateFieldSchemeParametersPartialFailure = {
  error?: string
  fieldId: string
  schemeId: bigint
  success: boolean
  workTypeId?: bigint
}
type UpdateFieldSchemeParametersResponse = { results: UpdateFieldSchemeParametersPartialFailure[] }
type GetProjectsWithFieldSchemesResponse = { projectId?: bigint; schemeId?: bigint }
type PageBean2GetProjectsWithFieldSchemesResponse = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: GetProjectsWithFieldSchemesResponse[]
}
type FieldSchemeToProjectsRequest = { projectIds: bigint[] }
type FieldSchemeToProjectsPartialFailure = {
  error?: string
  projectId: bigint
  schemeId: bigint
  success: boolean
}
type FieldSchemeToProjectsResponse = { results: FieldSchemeToProjectsPartialFailure[] }
type DeleteFieldAssociationSchemeResponse = { deleted?: boolean; id?: string }
type FieldAssociationSchemeLinks = { associations?: string; projects?: string }
type GetFieldAssociationSchemeByIdResponse = {
  description?: string
  fieldsCount?: bigint
  id?: string
  isDefault?: boolean
  links?: FieldAssociationSchemeLinks
  name?: string
}
type UpdateFieldAssociationSchemeRequest = { description?: string; name?: string }
type UpdateFieldAssociationSchemeLinksBean = { associations?: string; projects?: string }
type UpdateFieldAssociationSchemeResponse = {
  description?: string
  id?: bigint
  links?: UpdateFieldAssociationSchemeLinksBean
  name?: string
}
type SearchResultFieldParameters = {
  description?: string
  isRequired?: boolean
  rendererType?: string
}
type SearchResultWorkTypeParameters = {
  description?: string
  isRequired?: boolean
  rendererType?: string
  workTypeId?: string
}
type FieldAssociationSchemeFieldSearchResult = {
  allowedOperations?: string[]
  fieldId?: string
  parameters?: SearchResultFieldParameters
  restrictedToWorkTypes?: string[]
  workTypeParameters?: SearchResultWorkTypeParameters[]
}
type PageBean2FieldAssociationSchemeFieldSearchResult = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: FieldAssociationSchemeFieldSearchResult[]
}
type FieldAssociationParameters = {
  description?: string
  isRequired: boolean
  rendererType?: string
}
type WorkTypeParameters = {
  description?: string
  isRequired: boolean
  rendererType?: string
  workTypeId: bigint
}
type GetFieldAssociationParametersResponse = {
  fieldId: string
  parameters?: FieldAssociationParameters
  workTypeParameters?: WorkTypeParameters[]
}
type FieldAssociationSchemeProjectSearchResult = {
  avatarUrls?: { [key: string]: string }
  deleted?: boolean
  id?: string
  key?: string
  name?: string
}
type PageBean2FieldAssociationSchemeProjectSearchResult = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: FieldAssociationSchemeProjectSearchResult[]
}
type TimeTrackingConfiguration = {
  defaultUnit: 'minute' | 'hour' | 'day' | 'week'
  timeFormat: 'pretty' | 'days' | 'hours'
  workingDaysPerWeek: number
  workingHoursPerDay: number
}
type Configuration = {
  attachmentsEnabled?: boolean
  issueLinkingEnabled?: boolean
  subTasksEnabled?: boolean
  timeTrackingConfiguration?: TimeTrackingConfiguration
  timeTrackingEnabled?: boolean
  unassignedIssuesAllowed?: boolean
  votingEnabled?: boolean
  watchingEnabled?: boolean
}
type TimeTrackingProvider = { key: string; name?: string; url?: string }
type CustomFieldOption = { self?: string; value?: string }
type ProjectInsight = { lastIssueUpdateTime?: string; totalIssueCount?: bigint }
type SimplifiedHierarchyLevel = {
  aboveLevelId?: bigint
  belowLevelId?: bigint
  externalUuid?: string
  hierarchyLevelNumber?: number
  id?: bigint
  issueTypeIds?: bigint[]
  level?: number
  name?: string
  projectConfigurationId?: bigint
}
type Hierarchy = { baseLevelId?: bigint; levels?: SimplifiedHierarchyLevel[] }
type UpdatedProjectCategory = { description?: string; id?: string; name?: string; self?: string }
type ProjectDetails = {
  avatarUrls?: AvatarUrlsBean
  id?: string
  key?: string
  name?: string
  projectCategory?: UpdatedProjectCategory
  projectTypeKey?: 'software' | 'service_desk' | 'business' | 'product_discovery'
  self?: string
  simplified?: boolean
}
type Scope = { project?: ProjectDetails; type?: 'PROJECT' | 'TEMPLATE' }
type IssueTypeDetails = {
  avatarId?: bigint
  description?: string
  entityId?: string
  hierarchyLevel?: number
  iconUrl?: string
  id?: string
  name?: string
  scope?: Scope
  self?: string
  subtask?: boolean
}
type ProjectLandingPageInfo = {
  attributes?: { [key: string]: string }
  boardId?: bigint
  boardName?: string
  projectKey?: string
  projectType?: string
  queueCategory?: string
  queueId?: bigint
  queueName?: string
  simpleBoard?: boolean
  simplified?: boolean
  url?: string
}
type ProjectPermissions = { canEdit?: boolean }
type ProjectCategory = { description?: string; id?: string; name?: string; self?: string }
type VersionApprover = {
  accountId?: string
  declineReason?: string
  description?: string
  status?: string
}
type VersionIssuesStatus = { done?: bigint; inProgress?: bigint; toDo?: bigint; unmapped?: bigint }
type SimpleLink = {
  href?: string
  iconClass?: string
  id?: string
  label?: string
  styleClass?: string
  title?: string
  weight?: number
}
type Version = {
  approvers?: VersionApprover[]
  archived?: boolean
  description?: string
  driver?: string
  expand?: string
  id?: string
  issuesStatusForFixVersion?: VersionIssuesStatus
  moveUnfixedIssuesTo?: string
  name?: string
  operations?: SimpleLink[]
  overdue?: boolean
  project?: string
  projectId?: bigint
  releaseDate?: string
  released?: boolean
  self?: string
  startDate?: string
  userReleaseDate?: string
  userStartDate?: string
}
type Project = {
  archived?: boolean
  archivedBy?: User
  archivedDate?: string
  assigneeType?: 'PROJECT_LEAD' | 'UNASSIGNED'
  avatarUrls?: AvatarUrlsBean
  components?: ProjectComponent[]
  deleted?: boolean
  deletedBy?: User
  deletedDate?: string
  description?: string
  email?: string
  expand?: string
  favourite?: boolean
  id?: string
  insight?: ProjectInsight
  isPrivate?: boolean
  issueTypeHierarchy?: Hierarchy
  issueTypes?: IssueTypeDetails[]
  key?: string
  landingPageInfo?: ProjectLandingPageInfo
  lead?: User
  name?: string
  permissions?: ProjectPermissions
  projectCategory?: ProjectCategory
  projectTypeKey?: 'software' | 'service_desk' | 'business' | 'product_discovery'
  properties?: { [key: string]: any }
  retentionTillDate?: string
  roles?: { [key: string]: string }
  self?: string
  simplified?: boolean
  style?: 'classic' | 'next-gen'
  url?: string
  uuid?: string
  versions?: Version[]
}
type ProjectRoleGroup = { displayName?: string; groupId?: string; name?: string }
type ProjectRoleUser = { accountId?: string }
type RoleActor = {
  actorGroup?: ProjectRoleGroup
  actorUser?: ProjectRoleUser
  avatarUrl?: string
  displayName?: string
  id?: bigint
  name?: string
  type?: 'atlassian-group-role-actor' | 'atlassian-user-role-actor'
}
type ProjectRole = {
  actors?: RoleActor[]
  admin?: boolean
  currentUserRole?: boolean
  default?: boolean
  description?: string
  id?: bigint
  name?: string
  roleConfigurable?: boolean
  scope?: Scope
  self?: string
  translatedName?: string
}
type UserBeanAvatarUrls = { '16x16'?: string; '24x24'?: string; '32x32'?: string; '48x48'?: string }
type UserBean = {
  accountId?: string
  active?: boolean
  avatarUrls?: UserBeanAvatarUrls
  displayName?: string
  key?: string
  name?: string
  self?: string
}
type SharePermission = {
  group?: GroupName
  id?: bigint
  project?: Project
  role?: ProjectRole
  type:
    | 'user'
    | 'group'
    | 'project'
    | 'projectRole'
    | 'global'
    | 'loggedin'
    | 'authenticated'
    | 'project-unknown'
  user?: UserBean
}
type Dashboard = {
  automaticRefreshMs?: number
  description?: string
  editPermissions?: SharePermission[]
  id?: string
  isFavourite?: boolean
  isWritable?: boolean
  name?: string
  owner?: UserBean
  popularity?: bigint
  rank?: number
  self?: string
  sharePermissions?: SharePermission[]
  systemDashboard?: boolean
  view?: string
}
type PageOfDashboards = {
  dashboards?: Dashboard[]
  maxResults?: number
  next?: string
  prev?: string
  startAt?: number
  total?: number
}
type DashboardDetails = {
  description?: string
  editPermissions: SharePermission[]
  name: string
  sharePermissions: SharePermission[]
}
type BulkChangeOwnerDetails = { autofixName: boolean; newOwner: string }
type PermissionDetails = { editPermissions: SharePermission[]; sharePermissions: SharePermission[] }
type BulkEditShareableEntityRequest = {
  action: 'changeOwner' | 'changePermission' | 'addPermission' | 'removePermission'
  changeOwnerDetails?: BulkChangeOwnerDetails
  entityIds: bigint[]
  extendAdminPermissions?: boolean
  permissionDetails?: PermissionDetails
}
type BulkEditActionError = { errorMessages: string[]; errors: { [key: string]: string } }
type BulkEditShareableEntityResponse = {
  action: 'changeOwner' | 'changePermission' | 'addPermission' | 'removePermission'
  entityErrors?: { [key: string]: BulkEditActionError }
}
type AvailableDashboardGadget = { moduleKey?: string; title: string; uri?: string }
type AvailableDashboardGadgetsResponse = { gadgets: AvailableDashboardGadget[] }
type PageBeanDashboard = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: Dashboard[]
}
type DashboardGadgetPosition = {
  'The column position of the gadget.': number
  'The row position of the gadget.': number
}
type DashboardGadget = {
  color: 'blue' | 'red' | 'yellow' | 'green' | 'cyan' | 'purple' | 'gray' | 'white'
  id: bigint
  moduleKey?: string
  position: DashboardGadgetPosition
  title: string
  uri?: string
}
type DashboardGadgetResponse = { gadgets: DashboardGadget[] }
type DashboardGadgetSettings = {
  color?: string
  ignoreUriAndModuleKeyValidation?: boolean
  moduleKey?: string
  position?: DashboardGadgetPosition
  title?: string
  uri?: string
}
type DashboardGadgetUpdateRequest = {
  color?: string
  position?: DashboardGadgetPosition
  title?: string
}
type WorkspaceDataPolicy = { anyContentBlocked?: boolean }
type ProjectDataPolicy = { anyContentBlocked?: boolean }
type ProjectWithDataPolicy = { dataPolicy?: ProjectDataPolicy; id?: bigint }
type ProjectDataPolicies = { projectDataPolicies?: ProjectWithDataPolicy[] }
type IssueEvent = { id?: bigint; name?: string }
type JiraExpressionForAnalysis = {
  contextVariables?: { [key: string]: string }
  expressions: string[]
}
type JiraExpressionComplexity = {
  expensiveOperations: string
  variables?: { [key: string]: string }
}
type JiraExpressionValidationError = {
  column?: number
  expression?: string
  line?: number
  message: string
  type: 'syntax' | 'type' | 'other'
}
type JiraExpressionAnalysis = {
  complexity?: JiraExpressionComplexity
  errors?: JiraExpressionValidationError[]
  expression: string
  type?: string
  valid: boolean
}
type JiraExpressionsAnalysis = { results: JiraExpressionAnalysis[] }
type UserContextVariable = { accountId: string; type: string }
type IssueContextVariable = { id?: bigint; key?: string; type: string }
type JsonContextVariable = { type: string; value?: { [key: string]: unknown } }
type CustomContextVariable = UserContextVariable | IssueContextVariable | JsonContextVariable
type IdOrKeyBean = { id?: bigint; key?: string }
type JexpJqlIssues = {
  maxResults?: number
  query?: string
  startAt?: bigint
  validation?: 'strict' | 'warn' | 'none'
}
type JexpIssues = { jql?: JexpJqlIssues }
type JiraExpressionEvalContextBean = {
  board?: bigint
  custom?: CustomContextVariable[]
  customerRequest?: bigint
  issue?: IdOrKeyBean
  issues?: JexpIssues
  project?: IdOrKeyBean
  serviceDesk?: bigint
  sprint?: bigint
}
type JiraExpressionEvalRequestBean = { context?: JiraExpressionEvalContextBean; expression: string }
type JiraExpressionsComplexityValueBean = { limit: number; value: number }
type JiraExpressionsComplexityBean = {
  beans: JiraExpressionsComplexityValueBean
  expensiveOperations: JiraExpressionsComplexityValueBean
  primitiveValues: JiraExpressionsComplexityValueBean
  steps: JiraExpressionsComplexityValueBean
}
type IssuesJqlMetaDataBean = {
  count: number
  maxResults: number
  startAt: bigint
  totalCount: bigint
  validationWarnings?: string[]
}
type IssuesMetaBean = { jql?: IssuesJqlMetaDataBean }
type JiraExpressionEvaluationMetaDataBean = {
  complexity?: JiraExpressionsComplexityBean
  issues?: IssuesMetaBean
}
type JiraExpressionResult = { meta?: JiraExpressionEvaluationMetaDataBean; value: any }
type JexpEvaluateCtxJqlIssues = { maxResults?: number; nextPageToken?: string; query?: string }
type JexpEvaluateCtxIssues = { jql?: JexpEvaluateCtxJqlIssues }
type JiraExpressionEvaluateContextBean = {
  board?: bigint
  custom?: CustomContextVariable[]
  customerRequest?: bigint
  issue?: IdOrKeyBean
  issues?: JexpEvaluateCtxIssues
  project?: IdOrKeyBean
  serviceDesk?: bigint
  sprint?: bigint
}
type JiraExpressionEvaluateRequestBean = {
  context?: JiraExpressionEvaluateContextBean
  expression: string
}
type JExpEvaluateIssuesJqlMetaDataBean = { isLast?: boolean; nextPageToken: string }
type JExpEvaluateIssuesMetaBean = { jql?: JExpEvaluateIssuesJqlMetaDataBean }
type JExpEvaluateMetaDataBean = {
  complexity?: JiraExpressionsComplexityBean
  issues?: JExpEvaluateIssuesMetaBean
}
type JExpEvaluateJiraExpressionResultBean = { meta?: JExpEvaluateMetaDataBean; value: any }
type JsonTypeBean = {
  configuration?: { [key: string]: any }
  custom?: string
  customId?: bigint
  items?: string
  system?: string
  type: string
}
type FieldDetails = {
  clauseNames?: string[]
  custom?: boolean
  id?: string
  key?: string
  name?: string
  navigable?: boolean
  orderable?: boolean
  schema?: JsonTypeBean
  scope?: Scope
  searchable?: boolean
}
type CustomFieldDefinitionJsonBean = {
  description?: string
  name: string
  searcherKey?:
    | 'com.atlassian.jira.plugin.system.customfieldtypes:cascadingselectsearcher'
    | 'com.atlassian.jira.plugin.system.customfieldtypes:daterange'
    | 'com.atlassian.jira.plugin.system.customfieldtypes:datetimerange'
    | 'com.atlassian.jira.plugin.system.customfieldtypes:exactnumber'
    | 'com.atlassian.jira.plugin.system.customfieldtypes:exacttextsearcher'
    | 'com.atlassian.jira.plugin.system.customfieldtypes:grouppickersearcher'
    | 'com.atlassian.jira.plugin.system.customfieldtypes:labelsearcher'
    | 'com.atlassian.jira.plugin.system.customfieldtypes:multiselectsearcher'
    | 'com.atlassian.jira.plugin.system.customfieldtypes:numberrange'
    | 'com.atlassian.jira.plugin.system.customfieldtypes:projectsearcher'
    | 'com.atlassian.jira.plugin.system.customfieldtypes:textsearcher'
    | 'com.atlassian.jira.plugin.system.customfieldtypes:userpickergroupsearcher'
    | 'com.atlassian.jira.plugin.system.customfieldtypes:versionsearcher'
  type: string
}
type AssociationContextObject = { identifier?: { [key: string]: unknown }; type: string }
type FieldIdentifierObject = { identifier?: { [key: string]: unknown }; type: string }
type FieldAssociationsRequest = {
  associationContexts: AssociationContextObject[]
  fields: FieldIdentifierObject[]
}
type FieldLastUsed = { type?: 'TRACKED' | 'NOT_TRACKED' | 'NO_INFORMATION'; value?: string }
type Field = {
  contextsCount?: bigint
  description?: string
  id: string
  isLocked?: boolean
  isUnscreenable?: boolean
  key?: string
  lastUsed?: FieldLastUsed
  name: string
  projectsCount?: bigint
  schema: JsonTypeBean
  screensCount?: bigint
  searcherKey?: string
  stableId?: string
  translatedDescription?: string
  translatedName?: string
  typeDisplayName?: string
}
type PageBeanField = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: Field[]
}
type UpdateCustomFieldDetails = {
  description?: string
  name?: string
  searcherKey?:
    | 'com.atlassian.jira.plugin.system.customfieldtypes:cascadingselectsearcher'
    | 'com.atlassian.jira.plugin.system.customfieldtypes:daterange'
    | 'com.atlassian.jira.plugin.system.customfieldtypes:datetimerange'
    | 'com.atlassian.jira.plugin.system.customfieldtypes:exactnumber'
    | 'com.atlassian.jira.plugin.system.customfieldtypes:exacttextsearcher'
    | 'com.atlassian.jira.plugin.system.customfieldtypes:grouppickersearcher'
    | 'com.atlassian.jira.plugin.system.customfieldtypes:labelsearcher'
    | 'com.atlassian.jira.plugin.system.customfieldtypes:multiselectsearcher'
    | 'com.atlassian.jira.plugin.system.customfieldtypes:numberrange'
    | 'com.atlassian.jira.plugin.system.customfieldtypes:projectsearcher'
    | 'com.atlassian.jira.plugin.system.customfieldtypes:textsearcher'
    | 'com.atlassian.jira.plugin.system.customfieldtypes:userpickergroupsearcher'
    | 'com.atlassian.jira.plugin.system.customfieldtypes:versionsearcher'
}
type FieldProjectAssociation = { projectId?: string }
type PageBeanFieldProjectAssociation = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: FieldProjectAssociation[]
}
type CustomFieldContext = {
  description: string
  id: string
  isAnyIssueType: boolean
  isGlobalContext: boolean
  name: string
}
type PageBeanCustomFieldContext = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: CustomFieldContext[]
}
type CreateCustomFieldContext = {
  description?: string
  id?: string
  issueTypeIds?: string[]
  name: string
  projectIds?: string[]
}
type CustomFieldContextDefaultValueCascadingOption = {
  cascadingOptionId?: string
  contextId: string
  optionId: string
  type: string
}
type CustomFieldContextDefaultValueMultipleOption = {
  contextId: string
  optionIds: string[]
  type: string
}
type CustomFieldContextDefaultValueSingleOption = {
  contextId: string
  optionId: string
  type: string
}
type UserFilter = { enabled: boolean; groups?: string[]; roleIds?: bigint[] }
type CustomFieldContextSingleUserPickerDefaults = {
  accountId: string
  contextId: string
  type: string
  userFilter?: UserFilter
}
type CustomFieldContextDefaultValueMultiUserPicker = {
  accountIds: string[]
  contextId: string
  type: string
}
type CustomFieldContextDefaultValueSingleGroupPicker = {
  contextId: string
  groupId: string
  type: string
}
type CustomFieldContextDefaultValueMultipleGroupPicker = {
  contextId: string
  groupIds: string[]
  type: string
}
type CustomFieldContextDefaultValueDate = {
  contextId: string
  date?: string
  type: string
  useCurrent?: boolean
}
type CustomFieldContextDefaultValueDateTime = {
  contextId: string
  dateTime?: string
  type: string
  useCurrent?: boolean
}
type CustomFieldContextDefaultValueURL = { contextId: string; type: string; url: string }
type CustomFieldContextDefaultValueProject = { contextId: string; projectId: string; type: string }
type CustomFieldContextDefaultValueFloat = { contextId: string; number: number; type: string }
type CustomFieldContextDefaultValueLabels = { contextId: string; labels: string[]; type: string }
type CustomFieldContextDefaultValueTextField = { contextId: string; text?: string; type: string }
type CustomFieldContextDefaultValueTextArea = { contextId: string; text?: string; type: string }
type CustomFieldContextDefaultValueLongText = { contextId: string; text?: string; type: string }
type CustomFieldContextDefaultValueReadOnly = { contextId: string; text?: string; type: string }
type CustomFieldContextDefaultValueSingleVersionPicker = {
  contextId: string
  type: string
  versionId: string
  versionOrder?: string
}
type CustomFieldContextDefaultValueMultipleVersionPicker = {
  contextId: string
  type: string
  versionIds: string[]
  versionOrder?: string
}
type CustomFieldContextDefaultValueForgeStringField = {
  contextId: string
  text?: string
  type: string
}
type CustomFieldContextDefaultValueForgeMultiStringField = {
  contextId: string
  type: string
  values?: string[]
}
type CustomFieldContextDefaultValueForgeObjectField = {
  contextId: string
  object?: { [key: string]: unknown }
  type: string
}
type CustomFieldContextDefaultValueForgeDateTimeField = {
  contextId: string
  dateTime?: string
  type: string
  useCurrent?: boolean
}
type CustomFieldContextDefaultValueForgeGroupField = {
  contextId: string
  groupId: string
  type: string
}
type CustomFieldContextDefaultValueForgeMultiGroupField = {
  contextId: string
  groupIds: string[]
  type: string
}
type CustomFieldContextDefaultValueForgeNumberField = {
  contextId: string
  number: number
  type: string
}
type CustomFieldContextDefaultValueForgeUserField = {
  accountId: string
  contextId: string
  type: string
  userFilter?: UserFilter
}
type CustomFieldContextDefaultValueForgeMultiUserField = {
  accountIds: string[]
  contextId: string
  type: string
}
type CustomFieldContextDefaultValue =
  | CustomFieldContextDefaultValueCascadingOption
  | CustomFieldContextDefaultValueMultipleOption
  | CustomFieldContextDefaultValueSingleOption
  | CustomFieldContextSingleUserPickerDefaults
  | CustomFieldContextDefaultValueMultiUserPicker
  | CustomFieldContextDefaultValueSingleGroupPicker
  | CustomFieldContextDefaultValueMultipleGroupPicker
  | CustomFieldContextDefaultValueDate
  | CustomFieldContextDefaultValueDateTime
  | CustomFieldContextDefaultValueURL
  | CustomFieldContextDefaultValueProject
  | CustomFieldContextDefaultValueFloat
  | CustomFieldContextDefaultValueLabels
  | CustomFieldContextDefaultValueTextField
  | CustomFieldContextDefaultValueTextArea
  | CustomFieldContextDefaultValueLongText
  | CustomFieldContextDefaultValueReadOnly
  | CustomFieldContextDefaultValueSingleVersionPicker
  | CustomFieldContextDefaultValueMultipleVersionPicker
  | CustomFieldContextDefaultValueForgeStringField
  | CustomFieldContextDefaultValueForgeMultiStringField
  | CustomFieldContextDefaultValueForgeObjectField
  | CustomFieldContextDefaultValueForgeDateTimeField
  | CustomFieldContextDefaultValueForgeGroupField
  | CustomFieldContextDefaultValueForgeMultiGroupField
  | CustomFieldContextDefaultValueForgeNumberField
  | CustomFieldContextDefaultValueForgeUserField
  | CustomFieldContextDefaultValueForgeMultiUserField
type PageBeanCustomFieldContextDefaultValue = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: CustomFieldContextDefaultValue[]
}
type CustomFieldContextDefaultValueUpdate = { defaultValues?: CustomFieldContextDefaultValue[] }
type IssueTypeDefaultValueCascadingOptionPayload = {
  cascadingOptionId?: string
  optionId: string
  type: 'option.cascading'
}
type IssueTypeDefaultValueMultipleOptionPayload = { optionIds: string[]; type: 'option.multiple' }
type IssueTypeDefaultValueSingleOptionPayload = { optionId: string; type: 'option.single' }
type IssueTypeDefaultValueSingleUserPickerPayload = {
  accountId: string
  type: 'single.user.select'
}
type IssueTypeDefaultValueMultiUserPickerPayload = {
  accountIds: string[]
  type: 'multi.user.select'
}
type IssueTypeDefaultValueSingleGroupPickerPayload = { groupId: string; type: 'grouppicker.single' }
type IssueTypeDefaultValueMultipleGroupPickerPayload = {
  groupIds: string[]
  type: 'grouppicker.multiple'
}
type IssueTypeDefaultValueDatePickerPayload = {
  date?: string
  type: 'datepicker'
  useCurrent?: boolean
}
type IssueTypeDefaultValueDateTimePickerPayload = {
  dateTime?: string
  type: 'datetimepicker'
  useCurrent?: boolean
}
type IssueTypeDefaultValueUrlPayload = { type: 'url'; url: string }
type IssueTypeDefaultValueProjectPayload = { projectId: string; type: 'project' }
type IssueTypeDefaultValueFloatPayload = { number: number; type: 'float' }
type IssueTypeDefaultValueLabelsPayload = { labels: string[]; type: 'labels' }
type IssueTypeDefaultValueTextFieldPayload = { text?: string; type: 'textfield' }
type IssueTypeDefaultValueTextAreaPayload = { text?: string; type: 'textarea' }
type IssueTypeDefaultValueLongTextPayload = { text?: string; type: 'longtext' }
type IssueTypeDefaultValueReadOnlyPayload = { text?: string; type: 'readonly' }
type IssueTypeDefaultValueSingleVersionPayload = { type: 'version.single'; versionId: string }
type IssueTypeDefaultValueMultipleVersionPayload = {
  type: 'version.multiple'
  versionIds: string[]
}
type IssueTypeDefaultValueForgeStringFieldPayload = { text?: string; type: 'forge.string' }
type IssueTypeDefaultValueForgeMultiStringFieldPayload = {
  type: 'forge.string.list'
  values?: string[]
}
type IssueTypeDefaultValueForgeObjectFieldPayload = {
  object?: { [key: string]: unknown }
  type: 'forge.object'
}
type IssueTypeDefaultValueForgeDateFieldPayload = {
  date?: string
  type: 'forge.date'
  useCurrent?: boolean
}
type IssueTypeDefaultValueForgeDateTimeFieldPayload = {
  dateTime?: string
  type: 'forge.datetime'
  useCurrent?: boolean
}
type IssueTypeDefaultValueForgeGroupFieldPayload = { groupId: string; type: 'forge.group' }
type IssueTypeDefaultValueForgeMultiGroupFieldPayload = {
  groupIds: string[]
  type: 'forge.group.list'
}
type IssueTypeDefaultValueForgeNumberFieldPayload = { number: number; type: 'forge.number' }
type IssueTypeDefaultValueForgeUserFieldPayload = { accountId: string; type: 'forge.user' }
type IssueTypeDefaultValueForgeMultiUserFieldPayload = {
  accountIds: string[]
  type: 'forge.user.list'
}
type IssueTypeDefaultValuePayload =
  | (
      | IssueTypeDefaultValueCascadingOptionPayload
      | IssueTypeDefaultValueMultipleOptionPayload
      | IssueTypeDefaultValueSingleOptionPayload
      | IssueTypeDefaultValueSingleUserPickerPayload
      | IssueTypeDefaultValueMultiUserPickerPayload
      | IssueTypeDefaultValueSingleGroupPickerPayload
      | IssueTypeDefaultValueMultipleGroupPickerPayload
      | IssueTypeDefaultValueDatePickerPayload
      | IssueTypeDefaultValueDateTimePickerPayload
      | IssueTypeDefaultValueUrlPayload
      | IssueTypeDefaultValueProjectPayload
      | IssueTypeDefaultValueFloatPayload
      | IssueTypeDefaultValueLabelsPayload
      | IssueTypeDefaultValueTextFieldPayload
      | IssueTypeDefaultValueTextAreaPayload
      | IssueTypeDefaultValueLongTextPayload
      | IssueTypeDefaultValueReadOnlyPayload
      | IssueTypeDefaultValueSingleVersionPayload
      | IssueTypeDefaultValueMultipleVersionPayload
      | IssueTypeDefaultValueForgeStringFieldPayload
      | IssueTypeDefaultValueForgeMultiStringFieldPayload
      | IssueTypeDefaultValueForgeObjectFieldPayload
      | IssueTypeDefaultValueForgeDateFieldPayload
      | IssueTypeDefaultValueForgeDateTimeFieldPayload
      | IssueTypeDefaultValueForgeGroupFieldPayload
      | IssueTypeDefaultValueForgeMultiGroupFieldPayload
      | IssueTypeDefaultValueForgeNumberFieldPayload
      | IssueTypeDefaultValueForgeUserFieldPayload
      | IssueTypeDefaultValueForgeMultiUserFieldPayload
    )
  | null
type IssueTypeDefaultValue = {
  isAnyIssueType?: boolean | null
  issueTypeId?: string | null
  value?: IssueTypeDefaultValuePayload | null
}
type ContextDefaultValues = { contextId: bigint; defaultValues?: IssueTypeDefaultValue[] }
type PageBeanContextDefaultValues = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: ContextDefaultValues[]
}
type IssueTypeDefaultValueUpdate = {
  isAnyIssueType?: boolean | null
  issueTypeId?: string | null
  operation?: 'set' | 'removeOverride' | null
  value?: IssueTypeDefaultValuePayload | null
}
type ContextDefaultValueUpdate = {
  contextId: bigint
  defaultValues: IssueTypeDefaultValueUpdate[]
  mode?: 'merge' | 'replace'
}
type CustomFieldContextDefaultValuesUpdate = { contexts: ContextDefaultValueUpdate[] }
type IssueTypeToContextMapping = {
  contextId: string
  isAnyIssueType?: boolean
  issueTypeId?: string
}
type PageBeanIssueTypeToContextMapping = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: IssueTypeToContextMapping[]
}
type ProjectIssueTypeMapping = { issueTypeId: string; projectId: string }
type ProjectIssueTypeMappings = { mappings: ProjectIssueTypeMapping[] }
type ContextForProjectAndIssueType = { contextId: string; issueTypeId: string; projectId: string }
type PageBeanContextForProjectAndIssueType = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: ContextForProjectAndIssueType[]
}
type CustomFieldContextProjectMapping = {
  contextId: string
  isGlobalContext?: boolean
  projectId?: string
}
type PageBeanCustomFieldContextProjectMapping = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: CustomFieldContextProjectMapping[]
}
type CustomFieldContextUpdateDetails = { description?: string; name?: string }
type AddIssueTypesToContext = { isAnyIssueType?: boolean; issueTypeIds?: (string | null)[] | null }
type IssueTypeIds = { issueTypeIds: string[] }
type CustomFieldContextOption = { disabled: boolean; id: string; optionId?: string; value: string }
type PageBeanCustomFieldContextOption = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: CustomFieldContextOption[]
}
type CustomFieldOptionCreate = { disabled?: boolean; optionId?: string; value: string }
type BulkCustomFieldOptionCreateRequest = { options?: CustomFieldOptionCreate[] }
type CustomFieldCreatedContextOptionsList = { options?: CustomFieldContextOption[] }
type CustomFieldOptionUpdate = { disabled?: boolean; id: string; value?: string }
type BulkCustomFieldOptionUpdateRequest = { options?: CustomFieldOptionUpdate[] }
type CustomFieldUpdatedContextOptionsList = { options?: CustomFieldOptionUpdate[] }
type OrderOfCustomFieldOptions = {
  after?: string
  customFieldOptionIds: string[]
  position?: 'First' | 'Last'
}
type SimpleErrorCollection = {
  errorMessages?: string[]
  errors?: { [key: string]: string }
  httpStatusCode?: number
}
type RemoveOptionFromIssuesResult = {
  errors?: SimpleErrorCollection
  modifiedIssues?: bigint[]
  unmodifiedIssues?: bigint[]
}
type TaskProgressBeanRemoveOptionFromIssuesResult = {
  description?: string
  elapsedRuntime: bigint
  finished?: bigint
  id: string
  lastUpdate: bigint
  message?: string
  progress: bigint
  result?: RemoveOptionFromIssuesResult
  self: string
  started?: bigint
  status: 'ENQUEUED' | 'RUNNING' | 'COMPLETE' | 'FAILED' | 'CANCEL_REQUESTED' | 'CANCELLED' | 'DEAD'
  submitted: bigint
  submittedBy: bigint
}
type ProjectIds = { projectIds: string[] }
type Context = { id?: bigint; name?: string; scope?: Scope }
type PageBeanContext = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: Context[]
}
type ScreenableTab = { id?: bigint; name: string }
type ScreenWithTab = {
  description?: string
  id?: bigint
  name?: string
  scope?: Scope
  tab?: ScreenableTab
}
type PageBeanScreenWithTab = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: ScreenWithTab[]
}
type GlobalScopeBean = { attributes?: ('notSelectable' | 'defaultValue')[] }
type ProjectScopeBean = { attributes?: ('notSelectable' | 'defaultValue')[]; id?: bigint }
type IssueFieldOptionScopeBean = {
  global?: GlobalScopeBean
  projects?: bigint[]
  projects2?: ProjectScopeBean[]
}
type IssueFieldOptionConfiguration = {
  attributes?: ('notSelectable' | 'defaultValue')[]
  scope?: IssueFieldOptionScopeBean
}
type IssueFieldOption = {
  config?: IssueFieldOptionConfiguration
  id: bigint
  properties?: { [key: string]: any }
  value: string
}
type PageBeanIssueFieldOption = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: IssueFieldOption[]
}
type IssueFieldOptionCreateBean = {
  config?: IssueFieldOptionConfiguration
  properties?: { [key: string]: any }
  value: string
}
type TaskProgressBeanObject = {
  description?: string
  elapsedRuntime: bigint
  finished?: bigint
  id: string
  lastUpdate: bigint
  message?: string
  progress: bigint
  result?: any
  self: string
  started?: bigint
  status: 'ENQUEUED' | 'RUNNING' | 'COMPLETE' | 'FAILED' | 'CANCEL_REQUESTED' | 'CANCELLED' | 'DEAD'
  submitted: bigint
  submittedBy: bigint
}
type FieldConfigurationDetails = { description?: string; name: string }
type PageBeanFieldConfigurationDetails = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: FieldConfigurationDetails[]
}
type FieldConfiguration = { description: string; id: bigint; isDefault?: boolean; name: string }
type FieldConfigurationItem = {
  description?: string
  id: string
  isHidden?: boolean
  isRequired?: boolean
  renderer?: string
}
type PageBeanFieldConfigurationItem = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: FieldConfigurationItem[]
}
type FieldConfigurationItemsDetails = { fieldConfigurationItems: FieldConfigurationItem[] }
type FieldConfigurationScheme = { description?: string; id: string; name: string }
type PageBeanFieldConfigurationScheme = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: FieldConfigurationScheme[]
}
type UpdateFieldConfigurationSchemeDetails = { description?: string; name: string }
type FieldConfigurationIssueTypeItem = {
  fieldConfigurationId: string
  fieldConfigurationSchemeId: string
  issueTypeId: string
}
type PageBeanFieldConfigurationIssueTypeItem = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: FieldConfigurationIssueTypeItem[]
}
type FieldConfigurationSchemeProjects = {
  fieldConfigurationScheme?: FieldConfigurationScheme
  projectIds: string[]
}
type PageBeanFieldConfigurationSchemeProjects = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: FieldConfigurationSchemeProjects[]
}
type FieldConfigurationSchemeProjectAssociation = {
  fieldConfigurationSchemeId?: string
  projectId: string
}
type FieldConfigurationToIssueTypeMapping = { fieldConfigurationId: string; issueTypeId: string }
type AssociateFieldConfigurationsWithIssueTypesRequest = {
  mappings: FieldConfigurationToIssueTypeMapping[]
}
type IssueTypeIdsToRemove = { issueTypeIds: string[] }
type UserList = {
  'end-index'?: number
  items?: User[]
  'max-results'?: number
  size?: number
  'start-index'?: number
}
type FilterSubscription = { group?: GroupName; id?: bigint; user?: User }
type FilterSubscriptionsList = {
  'end-index'?: number
  items?: FilterSubscription[]
  'max-results'?: number
  size?: number
  'start-index'?: number
}
type Filter = {
  approximateLastUsed?: string
  description?: string
  editPermissions?: SharePermission[]
  favourite?: boolean
  favouritedCount?: bigint
  id?: string
  jql?: string
  name: string
  owner?: User
  searchUrl?: string
  self?: string
  sharePermissions?: SharePermission[]
  sharedUsers?: UserList
  subscriptions?: FilterSubscriptionsList
  viewUrl?: string
}
type DefaultShareScope = { scope: 'GLOBAL' | 'AUTHENTICATED' | 'PRIVATE' }
type FilterDetails = {
  approximateLastUsed?: string
  description?: string
  editPermissions?: SharePermission[]
  expand?: string
  favourite?: boolean
  favouritedCount?: bigint
  id?: string
  jql?: string
  name: string
  owner?: User
  searchUrl?: string
  self?: string
  sharePermissions?: SharePermission[]
  subscriptions?: FilterSubscription[]
  viewUrl?: string
}
type PageBeanFilterDetails = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: FilterDetails[]
}
type ColumnItem = { label?: string; value?: string }
type ColumnRequestBody = { columns?: string[] }
type ChangeFilterOwner = { accountId: string }
type SharePermissionInputBean = {
  accountId?: string
  groupId?: string
  groupname?: string
  projectId?: string
  projectRoleId?: string
  rights?: number
  type: 'user' | 'project' | 'group' | 'projectRole' | 'global' | 'authenticated'
}
type ProjectPinAction = { action: 'PIN' | 'UNPIN'; projectIdOrKey: string }
type ForgePanelProjectPinRequest = { moduleId: string; projectList: ProjectPinAction[] }
type ForgePanelProjectPinAsyncResponse = { taskId?: string }
type ForgePanelProjectPinStatusRequest = { moduleId: string; projectList: string[] }
type ForgePanelProjectPinStatus = {
  error?: string
  pinned?: boolean
  pinnedAt?: bigint
  projectIdOrKey?: string
}
type ForgePanelProjectPinStatusResponse = {
  moduleId?: string
  statuses?: ForgePanelProjectPinStatus[]
}
type PagedListUserDetailsApplicationUser = {
  'end-index'?: number
  items?: UserDetails[]
  'max-results'?: number
  size?: number
  'start-index'?: number
}
type Group = {
  expand?: string
  groupId?: string | null
  name?: string
  self?: string
  users?: PagedListUserDetailsApplicationUser
}
type AddGroupBean = { name: string }
type GroupDetails = { groupId?: string | null; name?: string }
type PageBeanGroupDetails = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: GroupDetails[]
}
type PageBeanUserDetails = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: UserDetails[]
}
type UpdateUserToGroupBean = { accountId?: string; name?: string }
type GroupLabel = { text?: string; title?: string; type?: 'ADMIN' | 'SINGLE' | 'MULTIPLE' }
type FoundGroup = {
  avatarUrl?: string
  groupId?: string
  html?: string
  labels?: GroupLabel[]
  managedBy?: 'EXTERNAL' | 'ADMINS' | 'TEAM_MEMBERS' | 'OPEN'
  name?: string
  usageType?: 'USERBASE_GROUP' | 'TEAM_COLLABORATION' | 'ADMIN_OVERSIGHT'
}
type FoundGroups = { groups?: FoundGroup[]; header?: string; total?: number }
type UserPickerUser = {
  accountId?: string
  accountType?: 'atlassian' | 'app' | 'customer' | 'unknown'
  avatarUrl?: string
  displayName?: string
  html?: string
  key?: string
  name?: string
}
type FoundUsers = { header?: string; total?: number; users?: UserPickerUser[] }
type FoundUsersAndGroups = { groups?: FoundGroups; users?: FoundUsers }
type LicensedApplication = { id: string; plan: 'UNLICENSED' | 'FREE' | 'PAID' }
type License = { applications: LicensedApplication[] }
type AuditUserAvatarUrls = {
  '16x16'?: string
  '24x24'?: string
  '32x32'?: string
  '48x48'?: string
}
type AuditUser = {
  accountId?: string
  active?: boolean
  avatarUrls?: AuditUserAvatarUrls
  displayName?: string
  key?: string
  name?: string
  self?: string
}
type AuditEntry = {
  caller?: string
  createdAt?: string
  filterId?: string
  jql?: string
  requestUrl?: string
  user?: AuditUser
  userAgent?: string
  validationMessage?: string
}
type AuditPage = {
  entries?: AuditEntry[]
  isLast?: boolean
  nextPageToken?: string
  nextPageURL?: string
}
type FieldMetadata = {
  allowedValues?: any[]
  autoCompleteUrl?: string
  configuration?: { [key: string]: any }
  defaultValue?: any
  hasDefaultValue?: boolean
  key: string
  name: string
  operations: string[]
  required: boolean
  schema: JsonTypeBean
}
type StatusCategory = {
  colorName?: string
  id?: bigint
  key?: string
  name?: string
  self?: string
}
type StatusDetails = {
  description?: string
  iconUrl?: string
  id?: string
  name?: string
  scope?: Scope
  self?: string
  statusCategory?: StatusCategory
}
type IssueTransition = {
  expand?: string
  fields?: { [key: string]: FieldMetadata }
  hasScreen?: boolean
  id?: string
  isAvailable?: boolean
  isConditional?: boolean
  isGlobal?: boolean
  isInitial?: boolean
  looped?: boolean
  name?: string
  to?: StatusDetails
}
type FieldUpdateOperation = { add?: any; copy?: any; edit?: any; remove?: any; set?: any }
type IssueUpdateDetails = {
  fields?: { [key: string]: any }
  historyMetadata?: HistoryMetadata
  properties?: EntityProperty[]
  transition?: IssueTransition
  update?: { [key: string]: FieldUpdateOperation[] }
}
type WarningCollection = { warnings?: string[] }
type NestedResponse = {
  errorCollection?: ErrorCollection
  status?: number
  warningCollection?: WarningCollection
}
type CreatedIssue = {
  id?: string
  key?: string
  self?: string
  transition?: NestedResponse
  watchers?: NestedResponse
}
type ArchiveIssueAsyncRequest = { jql?: string }
type IssueArchivalSyncRequest = { issueIdsOrKeys?: string[] }
type Error = { count?: bigint; issueIdsOrKeys?: string[]; message?: string }
type Errors = {
  issueIsSubtask?: Error
  issuesInArchivedProjects?: Error
  issuesInUnlicensedProjects?: Error
  issuesNotFound?: Error
  userDoesNotHavePermission?: Error
}
type IssueArchivalSyncResponse = { errors?: Errors; numberOfIssuesUpdated?: bigint }
type IssuesUpdateBean = { issueUpdates?: IssueUpdateDetails[] }
type BulkOperationErrorResult = {
  elementErrors?: ErrorCollection
  failedElementNumber?: number
  status?: number
}
type CreatedIssues = { errors?: BulkOperationErrorResult[]; issues?: CreatedIssue[] }
type BulkFetchIssueRequestBean = {
  expand?: string[]
  fields?: string[]
  fieldsByKeys?: boolean
  issueIdsOrKeys: string[]
  properties?: string[]
}
type IssueError = { errorMessage?: string; id?: string }
type PageOfChangelogs = {
  histories?: Changelog[]
  maxResults?: number
  startAt?: number
  total?: number
}
type IssueUpdateMetadata = { fields?: { [key: string]: FieldMetadata } }
type IncludedFields = { actuallyIncluded?: string[]; excluded?: string[]; included?: string[] }
type LinkGroup = {
  groups?: LinkGroup[]
  header?: SimpleLink
  id?: string
  links?: SimpleLink[]
  styleClass?: string
  weight?: number
}
type Operations = { linkGroups?: LinkGroup[] }
type IssueBean = {
  changelog?: PageOfChangelogs
  editmeta?: IssueUpdateMetadata
  expand?: string
  fields?: { [key: string]: any }
  fieldsToInclude?: IncludedFields
  id?: string
  key?: string
  names?: { [key: string]: string }
  operations?: Operations
  properties?: { [key: string]: any }
  renderedFields?: { [key: string]: any }
  schema?: { [key: string]: JsonTypeBean }
  self?: string
  transitions?: IssueTransition[]
  versionedRepresentations?: { [key: string]: { [key: string]: any } }
}
type BulkIssueResults = { issueErrors?: IssueError[]; issues?: IssueBean[] }
type IssueTypeIssueCreateMetadata = {
  avatarId?: bigint
  description?: string
  entityId?: string
  expand?: string
  fields?: { [key: string]: FieldMetadata }
  hierarchyLevel?: number
  iconUrl?: string
  id?: string
  name?: string
  scope?: Scope
  self?: string
  subtask?: boolean
}
type ProjectIssueCreateMetadata = {
  avatarUrls?: AvatarUrlsBean
  expand?: string
  id?: string
  issuetypes?: IssueTypeIssueCreateMetadata[]
  key?: string
  name?: string
  self?: string
}
type IssueCreateMetadata = { expand?: string; projects?: ProjectIssueCreateMetadata[] }
type PageOfCreateMetaIssueTypes = {
  createMetaIssueType?: IssueTypeIssueCreateMetadata[]
  issueTypes?: IssueTypeIssueCreateMetadata[]
  maxResults?: number
  startAt?: bigint
  total?: bigint
}
type FieldCreateMetadata = {
  allowedValues?: any[]
  autoCompleteUrl?: string
  configuration?: { [key: string]: any }
  defaultValue?: any
  fieldId: string
  hasDefaultValue?: boolean
  key: string
  name: string
  operations: string[]
  required: boolean
  schema: JsonTypeBean
}
type PageOfCreateMetaIssueTypeWithField = {
  fields?: FieldCreateMetadata[]
  maxResults?: number
  results?: FieldCreateMetadata[]
  startAt?: bigint
  total?: bigint
}
type IssueLimitReportResponseBean = {
  entitiesBreachingLimit?: { [key: string]: { [key: string]: bigint[] } }
  issuesApproachingLimit?: { [key: string]: { [key: string]: bigint } }
  issuesBreachingLimit?: { [key: string]: { [key: string]: bigint } }
  limits?: { [key: string]: number }
}
type SuggestedIssue = {
  id?: bigint
  img?: string
  key?: string
  keyHtml?: string
  summary?: string
  summaryText?: string
}
type IssuePickerSuggestionsIssueType = {
  id?: string
  issues?: SuggestedIssue[]
  label?: string
  msg?: string
  sub?: string
}
type IssuePickerSuggestions = { sections?: IssuePickerSuggestionsIssueType[] }
type JsonNode = {
  array?: boolean
  bigDecimal?: boolean
  bigInteger?: boolean
  bigIntegerValue?: number
  binary?: boolean
  binaryValue?: string[]
  boolean?: boolean
  booleanValue?: boolean
  containerNode?: boolean
  decimalValue?: number
  double?: boolean
  doubleValue?: number
  elements?: { [key: string]: unknown }
  fieldNames?: { [key: string]: unknown }
  fields?: { [key: string]: unknown }
  floatingPointNumber?: boolean
  int?: boolean
  intValue?: number
  integralNumber?: boolean
  long?: boolean
  longValue?: bigint
  missingNode?: boolean
  null?: boolean
  number?: boolean
  numberType?: 'INT' | 'LONG' | 'BIG_INTEGER' | 'FLOAT' | 'DOUBLE' | 'BIG_DECIMAL'
  numberValue?: number
  object?: boolean
  pojo?: boolean
  textValue?: string
  textual?: boolean
  valueAsBoolean?: boolean
  valueAsDouble?: number
  valueAsInt?: number
  valueAsLong?: bigint
  valueAsText?: string
  valueNode?: boolean
}
type IssueEntityProperties = { entitiesIds?: bigint[]; properties?: { [key: string]: JsonNode } }
type IssueEntityPropertiesForMultiUpdate = {
  issueID?: bigint
  properties?: { [key: string]: JsonNode }
}
type MultiIssueEntityProperties = { issues?: IssueEntityPropertiesForMultiUpdate[] }
type IssueFilterForBulkPropertyDelete = { currentValue?: any; entityIds?: bigint[] }
type IssueFilterForBulkPropertySet = {
  currentValue?: any
  entityIds?: bigint[]
  hasProperty?: boolean
}
type BulkIssuePropertyUpdateRequest = {
  expression?: string
  filter?: IssueFilterForBulkPropertySet
  value?: any
}
type IssueList = { issueIds: string[] }
type BulkIssueIsWatching = { issuesIsWatching?: { [key: string]: boolean } }
type Resource = {
  contentAsByteArray?: string[]
  description?: string
  file?: File
  filename?: string
  inputStream?: { [key: string]: unknown }
  open?: boolean
  readable?: boolean
  uri?: string
  url?: string
}
type MultipartFile = {
  bytes?: string[]
  contentType?: string
  empty?: boolean
  inputStream?: { [key: string]: unknown }
  name?: string
  originalFilename?: string
  resource?: Resource
  size?: bigint
}
type Attachment = {
  author?: UserDetails
  content?: string
  created?: string
  filename?: string
  id?: string
  mimeType?: string
  self?: string
  size?: bigint
  thumbnail?: string
}
type PageBeanChangelog = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: Changelog[]
}
type IssueChangelogIds = { changelogIds: bigint[] }
type PageOfComments = {
  comments?: Comment[]
  maxResults?: number
  startAt?: bigint
  total?: bigint
}
type RestrictedPermission = { id?: string; key?: string }
type NotificationRecipientsRestrictions = {
  groupIds?: string[]
  groups?: GroupName[]
  permissions?: RestrictedPermission[]
}
type NotificationRecipients = {
  assignee?: boolean
  groupIds?: string[]
  groups?: GroupName[]
  reporter?: boolean
  users?: UserDetails[]
  voters?: boolean
  watchers?: boolean
}
type Notification = {
  htmlBody?: string
  restrict?: NotificationRecipientsRestrictions
  subject?: string
  textBody?: string
  to?: NotificationRecipients
}
type Application = { name?: string; type?: string }
type Icon = { link?: string; title?: string; url16x16?: string }
type Status = { icon?: Icon; resolved?: boolean }
type RemoteObject = { icon?: Icon; status?: Status; summary?: string; title: string; url: string }
type RemoteIssueLink = {
  application?: Application
  globalId?: string
  id?: bigint
  object?: RemoteObject
  relationship?: string
  self?: string
}
type RemoteIssueLinkRequest = {
  application?: Application
  globalId?: string
  object: RemoteObject
  relationship?: string
}
type RemoteIssueLinkIdentifies = { id?: bigint; self?: string }
type Transitions = { expand?: string; transitions?: IssueTransition[] }
type Votes = { hasVoted?: boolean; self?: string; voters?: User[]; votes?: bigint }
type Watchers = {
  isWatching?: boolean
  self?: string
  watchCount?: number
  watchers?: UserDetails[]
}
type WorklogIdsRequestBean = { ids: bigint[] }
type Worklog = {
  author?: UserDetails
  comment?: any
  created?: string
  id?: string
  issueId?: string
  properties?: EntityProperty[]
  self?: string
  started?: string
  timeSpent?: string
  timeSpentSeconds?: bigint
  updateAuthor?: UserDetails
  updated?: string
  visibility?: Visibility
}
type PageOfWorklogs = {
  maxResults?: number
  startAt?: number
  total?: number
  worklogs?: Worklog[]
}
type WorklogsMoveRequestBean = { ids?: bigint[]; issueIdOrKey?: string }
type ExpandPrioritySchemePage = { maxResults?: number; startAt?: bigint; total?: bigint }
type Priority = {
  avatarId?: bigint
  description?: string
  iconUrl?: string
  id?: string
  isDefault?: boolean
  name?: string
  schemes?: ExpandPrioritySchemePage
  self?: string
  statusColor?: string
}
type TimeTrackingDetails = {
  originalEstimate?: string
  originalEstimateSeconds?: bigint
  remainingEstimate?: string
  remainingEstimateSeconds?: bigint
  timeSpent?: string
  timeSpentSeconds?: bigint
}
type Fields2 = {
  assignee?: UserDetails
  issueType?: IssueTypeDetails
  issuetype?: IssueTypeDetails
  priority?: Priority
  status?: StatusDetails
  summary?: string
  timetracking?: TimeTrackingDetails
}
type LinkedIssue = { fields?: Fields2; id?: string; key?: string; self?: string }
type IssueLinkType = {
  id?: string
  inward?: string
  name?: string
  outward?: string
  self?: string
}
type LinkIssueRequestJsonBean = {
  comment?: Comment
  inwardIssue: LinkedIssue
  outwardIssue: LinkedIssue
  type: IssueLinkType
}
type IssueLink = {
  id?: string
  inwardIssue: LinkedIssue
  outwardIssue: LinkedIssue
  self?: string
  type: IssueLinkType
}
type IssueLinkTypes = { issueLinkTypes?: IssueLinkType[] }
type DateRangeFilterRequest = { dateAfter: string; dateBefore: string }
type ArchivedIssuesFilterRequest = {
  archivedBy?: string[]
  archivedDateRange?: DateRangeFilterRequest
  issueTypes?: string[]
  projects?: string[]
  reporters?: string[]
}
type ExportArchivedIssuesTaskProgressResponse = {
  fileUrl?: string
  payload?: string
  progress?: bigint
  status?: string
  submittedTime?: string
  taskId?: string
}
type SecurityLevel = {
  description?: string
  id?: string
  isDefault?: boolean
  issueSecuritySchemeId?: string
  name?: string
  self?: string
}
type SecurityScheme = {
  defaultSecurityLevelId?: bigint
  description?: string
  id?: bigint
  levels?: SecurityLevel[]
  name?: string
  self?: string
}
type SecuritySchemes = { issueSecuritySchemes?: SecurityScheme[] }
type SecuritySchemeLevelMemberBean = { parameter?: string; type: string }
type SecuritySchemeLevelBean = {
  description?: string
  isDefault?: boolean
  members?: SecuritySchemeLevelMemberBean[]
  name: string
}
type CreateIssueSecuritySchemeDetails = {
  description?: string
  levels?: SecuritySchemeLevelBean[]
  name: string
}
type SecuritySchemeId = { id: string }
type PageBeanSecurityLevel = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: SecurityLevel[]
}
type DefaultLevelValue = { defaultLevelId: string; issueSecuritySchemeId: string }
type SetDefaultLevelsRequest = { defaultValues: DefaultLevelValue[] }
type PermissionHolder = { expand?: string; parameter?: string; type: string; value?: string }
type SecurityLevelMember = {
  holder: PermissionHolder
  id: string
  issueSecurityLevelId: string
  issueSecuritySchemeId: string
  managed?: boolean
}
type PageBeanSecurityLevelMember = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: SecurityLevelMember[]
}
type IssueSecuritySchemeToProjectMapping = { issueSecuritySchemeId?: string; projectId?: string }
type PageBeanIssueSecuritySchemeToProjectMapping = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: IssueSecuritySchemeToProjectMapping[]
}
type OldToNewSecurityLevelMappingsBean = { newLevelId: string; oldLevelId: string }
type AssociateSecuritySchemeWithProjectDetails = {
  oldToNewSecurityLevelMappings?: OldToNewSecurityLevelMappingsBean[]
  projectId: string
  schemeId: string
}
type SecuritySchemeWithProjects = {
  defaultLevel?: bigint
  description?: string
  id: bigint
  name: string
  projectIds?: bigint[]
  self: string
}
type PageBeanSecuritySchemeWithProjects = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: SecuritySchemeWithProjects[]
}
type UpdateIssueSecuritySchemeRequestBean = { description?: string; name?: string }
type IssueSecurityLevelMember = {
  holder: PermissionHolder
  id: bigint
  issueSecurityLevelId: bigint
}
type PageBeanIssueSecurityLevelMember = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: IssueSecurityLevelMember[]
}
type AddSecuritySchemeLevelsRequestBean = { levels?: SecuritySchemeLevelBean[] }
type UpdateIssueSecurityLevelDetails = { description?: string; name?: string }
type SecuritySchemeMembersRequest = { members?: SecuritySchemeLevelMemberBean[] }
type IssueTypeCreateBean = {
  description?: string
  hierarchyLevel?: number
  name: string
  type?: 'subtask' | 'standard'
}
type IssueTypeUpdateBean = { avatarId?: bigint; description?: string; name?: string }
type IssueTypeScheme = {
  defaultIssueTypeId?: string
  description?: string
  id: string
  isDefault?: boolean
  name: string
}
type PageBeanIssueTypeScheme = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: IssueTypeScheme[]
}
type IssueTypeSchemeDetails = {
  defaultIssueTypeId?: string
  description?: string
  issueTypeIds: string[]
  name: string
}
type IssueTypeSchemeID = { issueTypeSchemeId: string }
type IssueTypeSchemeMapping = { issueTypeId: string; issueTypeSchemeId: string }
type PageBeanIssueTypeSchemeMapping = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: IssueTypeSchemeMapping[]
}
type IssueTypeSchemeProjects = { issueTypeScheme: IssueTypeScheme; projectIds: string[] }
type PageBeanIssueTypeSchemeProjects = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: IssueTypeSchemeProjects[]
}
type IssueTypeSchemeProjectAssociation = { issueTypeSchemeId: string; projectId: string }
type IssueTypeSchemeUpdateDetails = {
  defaultIssueTypeId?: string
  description?: string
  name?: string
}
type OrderOfIssueTypes = { after?: string; issueTypeIds: string[]; position?: 'First' | 'Last' }
type IssueTypeScreenScheme = { description?: string; id: string; name: string }
type PageBeanIssueTypeScreenScheme = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: IssueTypeScreenScheme[]
}
type IssueTypeScreenSchemeMapping = { issueTypeId: string; screenSchemeId: string }
type IssueTypeScreenSchemeDetails = {
  description?: string
  issueTypeMappings: IssueTypeScreenSchemeMapping[]
  name: string
}
type IssueTypeScreenSchemeId = { id: string }
type IssueTypeScreenSchemeItem = {
  issueTypeId: string
  issueTypeScreenSchemeId: string
  screenSchemeId: string
}
type PageBeanIssueTypeScreenSchemeItem = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: IssueTypeScreenSchemeItem[]
}
type IssueTypeScreenSchemesProjects = {
  issueTypeScreenScheme: IssueTypeScreenScheme
  projectIds: string[]
}
type PageBeanIssueTypeScreenSchemesProjects = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: IssueTypeScreenSchemesProjects[]
}
type IssueTypeScreenSchemeProjectAssociation = {
  issueTypeScreenSchemeId?: string
  projectId?: string
}
type IssueTypeScreenSchemeUpdateDetails = { description?: string; name?: string }
type IssueTypeScreenSchemeMappingDetails = { issueTypeMappings: IssueTypeScreenSchemeMapping[] }
type UpdateDefaultScreenScheme = { screenSchemeId: string }
type PageBeanProjectDetails = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: ProjectDetails[]
}
type FieldReferenceData = {
  auto?: 'true' | 'false'
  cfid?: string
  deprecated?: 'true' | 'false'
  deprecatedSearcherKey?: string
  displayName?: string
  operators?: string[]
  orderable?: 'true' | 'false'
  searchable?: 'true' | 'false'
  types?: string[]
  value?: string
}
type FunctionReferenceData = {
  displayName?: string
  isList?: 'true' | 'false'
  supportsListAndSingleValueOperators?: 'true' | 'false'
  types?: string[]
  value?: string
}
type JQLReferenceData = {
  jqlReservedWords?: string[]
  visibleFieldNames?: FieldReferenceData[]
  visibleFunctionNames?: FunctionReferenceData[]
}
type SearchAutoCompleteFilter = { includeCollapsedFields?: boolean; projectIds?: bigint[] }
type AutoCompleteSuggestion = { displayName?: string; value?: string }
type AutoCompleteSuggestions = { results?: AutoCompleteSuggestion[] }
type JqlFunctionPrecomputationBean = {
  arguments?: string[]
  created?: string
  error?: string
  field?: string
  functionKey?: string
  functionName?: string
  id?: string
  operator?: string
  updated?: string
  used?: string
  value?: string
}
type PageBean2JqlFunctionPrecomputationBean = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: JqlFunctionPrecomputationBean[]
}
type JqlFunctionPrecomputationUpdateBean = { error?: string; id: string; value?: string }
type JqlFunctionPrecomputationUpdateRequestBean = { values?: JqlFunctionPrecomputationUpdateBean[] }
type JqlFunctionPrecomputationUpdateResponse = { notFoundPrecomputationIDs?: string[] }
type JqlFunctionPrecomputationUpdateErrorResponse = {
  errorMessages?: string[]
  notFoundPrecomputationIDs?: string[]
}
type JqlFunctionPrecomputationGetByIdRequest = { precomputationIDs?: string[] }
type JqlFunctionPrecomputationGetByIdResponse = {
  notFoundPrecomputationIDs?: string[]
  precomputations?: JqlFunctionPrecomputationBean[]
}
type IssuesAndJQLQueries = { issueIds: bigint[]; jqls: string[] }
type IssueMatchesForJQL = { errors: string[]; matchedIssues: bigint[] }
type IssueMatches = { matches: IssueMatchesForJQL[] }
type JqlQueriesToParse = { queries: string[] }
type JqlQueryFieldEntityProperty = {
  entity: string
  key: string
  path: string
  type?: 'number' | 'string' | 'text' | 'date' | 'user'
}
type JqlQueryField = {
  encodedName?: string
  name: string
  property?: JqlQueryFieldEntityProperty[]
}
type JqlQueryOrderByClauseElement = { direction?: 'asc' | 'desc'; field: JqlQueryField }
type JqlQueryOrderByClause = { fields: JqlQueryOrderByClauseElement[] }
type CompoundClause = { clauses: JqlQueryClause[]; operator: 'and' | 'or' | 'not' }
type ValueOperand = { encodedValue?: string; value: string }
type FunctionOperand = { arguments: string[]; encodedOperand?: string; function: string }
type KeywordOperand = { keyword: 'empty' }
type JqlQueryUnitaryOperand = ValueOperand | FunctionOperand | KeywordOperand
type ListOperand = { encodedOperand?: string; values: JqlQueryUnitaryOperand[] }
type JqlQueryClauseOperand = ListOperand | ValueOperand | FunctionOperand | KeywordOperand
type FieldValueClause = {
  field: JqlQueryField
  operand: JqlQueryClauseOperand
  operator: '=' | '!=' | '>' | '<' | '>=' | '<=' | 'in' | 'not in' | '~' | '~=' | 'is' | 'is not'
}
type JqlQueryClauseTimePredicate = {
  operand: JqlQueryClauseOperand
  operator: 'before' | 'after' | 'from' | 'to' | 'on' | 'during' | 'by'
}
type FieldWasClause = {
  field: JqlQueryField
  operand: JqlQueryClauseOperand
  operator: 'was' | 'was in' | 'was not in' | 'was not'
  predicates: JqlQueryClauseTimePredicate[]
}
type FieldChangedClause = {
  field: JqlQueryField
  operator: 'changed'
  predicates: JqlQueryClauseTimePredicate[]
}
type JqlQueryClause = CompoundClause | FieldValueClause | FieldWasClause | FieldChangedClause
type JqlQuery = { orderBy?: JqlQueryOrderByClause; where?: JqlQueryClause }
type ParsedJqlQuery = {
  errors?: string[]
  query: string
  structure?: JqlQuery
  warnings?: string[]
}
type ParsedJqlQueries = { queries: ParsedJqlQuery[] }
type JQLPersonalDataMigrationRequest = { queryStrings?: string[] }
type JQLQueryWithUnknownUsers = { convertedQuery?: string; originalQuery?: string }
type ConvertedJQLQueries = {
  queriesWithUnknownUsers?: JQLQueryWithUnknownUsers[]
  queryStrings?: string[]
}
type JqlQueryToSanitize = { accountId?: string | null; query: string }
type JqlQueriesToSanitize = { queries: JqlQueryToSanitize[] }
type SanitizedJqlQuery = {
  accountId?: string | null
  errors?: ErrorCollection
  initialQuery?: string
  sanitizedQuery?: string | null
}
type SanitizedJqlQueries = { queries?: SanitizedJqlQuery[] }
type PageBeanString = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: string[]
}
type LicenseMetric = { key?: string; value?: string }
type UserPermission = {
  deprecatedKey?: boolean
  description?: string
  havePermission?: boolean
  id?: string
  key?: string
  name?: string
  type?: 'GLOBAL' | 'PROJECT'
}
type Permissions = { permissions?: { [key: string]: UserPermission } }
type Locale = { locale?: string }
type NotificationEvent = {
  description?: string
  id?: bigint
  name?: string
  templateEvent?: NotificationEvent
}
type EventNotification = {
  emailAddress?: string
  expand?: string
  field?: FieldDetails
  group?: GroupName
  id?: bigint
  notificationType?:
    | 'CurrentAssignee'
    | 'Reporter'
    | 'CurrentUser'
    | 'ProjectLead'
    | 'ComponentLead'
    | 'User'
    | 'Group'
    | 'ProjectRole'
    | 'EmailAddress'
    | 'AllWatchers'
    | 'UserCustomField'
    | 'GroupCustomField'
  parameter?: string
  projectRole?: ProjectRole
  recipient?: string
  user?: UserDetails
}
type NotificationSchemeEvent = { event?: NotificationEvent; notifications?: EventNotification[] }
type NotificationScheme = {
  description?: string
  expand?: string
  id?: bigint
  name?: string
  notificationSchemeEvents?: NotificationSchemeEvent[]
  projects?: bigint[]
  scope?: Scope
  self?: string
}
type PageBeanNotificationScheme = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: NotificationScheme[]
}
type NotificationSchemeEventTypeId = { id: string }
type NotificationSchemeNotificationDetails = { notificationType: string; parameter?: string }
type NotificationSchemeEventDetails = {
  event: NotificationSchemeEventTypeId
  notifications: NotificationSchemeNotificationDetails[]
}
type CreateNotificationSchemeDetails = {
  description?: string
  name: string
  notificationSchemeEvents?: NotificationSchemeEventDetails[]
}
type NotificationSchemeId = { id: string }
type NotificationSchemeAndProjectMappingJsonBean = {
  notificationSchemeId?: string
  projectId?: string
}
type PageBeanNotificationSchemeAndProjectMappingJsonBean = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: NotificationSchemeAndProjectMappingJsonBean[]
}
type UpdateNotificationSchemeDetails = { description?: string; name?: string }
type AddNotificationsDetails = { notificationSchemeEvents: NotificationSchemeEventDetails[] }
type BulkProjectPermissions = { issues?: bigint[]; permissions: string[]; projects?: bigint[] }
type BulkPermissionsRequestBean = {
  accountId?: string
  globalPermissions?: string[]
  projectPermissions?: BulkProjectPermissions[]
}
type BulkProjectPermissionGrants = { issues: bigint[]; permission: string; projects: bigint[] }
type BulkPermissionGrants = {
  globalPermissions: string[]
  projectPermissions: BulkProjectPermissionGrants[]
}
type PermissionsKeysBean = { permissions: string[] }
type ProjectIdentifierBean = { id?: bigint; key?: string }
type PermittedProjects = { projects?: ProjectIdentifierBean[] }
type PermissionGrant = {
  holder?: PermissionHolder
  id?: bigint
  permission?: string
  self?: string
}
type PermissionScheme = {
  description?: string
  expand?: string
  id?: bigint
  name: string
  permissions?: PermissionGrant[]
  scope?: Scope
  self?: string
}
type PermissionSchemes = { permissionSchemes?: PermissionScheme[] }
type PermissionGrants = { expand?: string; permissions?: PermissionGrant[] }
type GetIssueSourceResponse = { type: 'Board' | 'Project' | 'Filter' | 'Custom'; value: bigint }
type GetPlanResponseForPage = {
  id: string
  issueSources?: GetIssueSourceResponse[]
  name: string
  scenarioId: string
  status: 'Active' | 'Trashed' | 'Archived'
}
type PageWithCursorGetPlanResponseForPage = {
  cursor?: string
  last?: boolean
  nextPageCursor?: string
  size?: number
  total?: bigint
  values?: GetPlanResponseForPage[]
}
type CreateCrossProjectReleaseRequest = { name: string; releaseIds?: bigint[] }
type CreateCustomFieldRequest = { customFieldId: bigint; filter?: boolean }
type CreateExclusionRulesRequest = {
  issueIds?: bigint[]
  issueTypeIds?: bigint[]
  numberOfDaysToShowCompletedIssues?: number
  releaseIds?: bigint[]
  workStatusCategoryIds?: bigint[]
  workStatusIds?: bigint[]
}
type CreateIssueSourceRequest = { type: 'Board' | 'Project' | 'Filter'; value: bigint }
type CreatePermissionHolderRequest = { type: 'Group' | 'AccountId'; value: string }
type CreatePermissionRequest = { holder: CreatePermissionHolderRequest; type: 'View' | 'Edit' }
type CreateDateFieldRequest = {
  dateCustomFieldId?: bigint
  type: 'DueDate' | 'TargetStartDate' | 'TargetEndDate' | 'DateCustomField'
}
type CreateSchedulingRequest = {
  dependencies?: 'Sequential' | 'Concurrent'
  endDate?: CreateDateFieldRequest
  estimation: 'StoryPoints' | 'Days' | 'Hours'
  inferredDates?: 'None' | 'SprintDates' | 'ReleaseDates' | 'AnySprintDates'
  startDate?: CreateDateFieldRequest
}
type CreatePlanRequest = {
  crossProjectReleases?: CreateCrossProjectReleaseRequest[]
  customFields?: CreateCustomFieldRequest[]
  exclusionRules?: CreateExclusionRulesRequest
  issueSources: CreateIssueSourceRequest[]
  leadAccountId?: string
  name: string
  permissions?: CreatePermissionRequest[]
  scheduling: CreateSchedulingRequest
}
type GetCrossProjectReleaseResponse = { name?: string; releaseIds?: bigint[] }
type GetCustomFieldResponse = { customFieldId: bigint; filter?: boolean }
type GetExclusionRulesResponse = {
  issueIds?: bigint[]
  issueTypeIds?: bigint[]
  numberOfDaysToShowCompletedIssues: number
  releaseIds?: bigint[]
  workStatusCategoryIds?: bigint[]
  workStatusIds?: bigint[]
}
type GetPermissionHolderResponse = { type: 'Group' | 'AccountId'; value: string }
type GetPermissionResponse = { holder: GetPermissionHolderResponse; type: 'View' | 'Edit' }
type GetDateFieldResponse = {
  dateCustomFieldId?: bigint
  type: 'DueDate' | 'TargetStartDate' | 'TargetEndDate' | 'DateCustomField'
}
type GetSchedulingResponse = {
  dependencies: 'Sequential' | 'Concurrent'
  endDate: GetDateFieldResponse
  estimation: 'StoryPoints' | 'Days' | 'Hours'
  inferredDates: 'None' | 'SprintDates' | 'ReleaseDates' | 'AnySprintDates'
  startDate: GetDateFieldResponse
}
type GetPlanResponse = {
  crossProjectReleases?: GetCrossProjectReleaseResponse[]
  customFields?: GetCustomFieldResponse[]
  exclusionRules?: GetExclusionRulesResponse
  id: bigint
  issueSources?: GetIssueSourceResponse[]
  lastSaved?: string
  leadAccountId?: string
  name?: string
  permissions?: GetPermissionResponse[]
  scheduling: GetSchedulingResponse
  status: 'Active' | 'Trashed' | 'Archived'
}
type DuplicatePlanRequest = { name: string }
type GetTeamResponseForPage = { id: string; name?: string; type: 'PlanOnly' | 'Atlassian' }
type PageWithCursorGetTeamResponseForPage = {
  cursor?: string
  last?: boolean
  nextPageCursor?: string
  size?: number
  total?: bigint
  values?: GetTeamResponseForPage[]
}
type AddAtlassianTeamRequest = {
  capacity?: number
  id: string
  issueSourceId?: bigint
  planningStyle: 'Scrum' | 'Kanban'
  sprintLength?: bigint
}
type GetAtlassianTeamResponse = {
  capacity?: number
  id: string
  issueSourceId?: bigint
  planningStyle: 'Scrum' | 'Kanban'
  sprintLength?: bigint
}
type CreatePlanOnlyTeamRequest = {
  capacity?: number
  issueSourceId?: bigint
  memberAccountIds?: string[]
  name: string
  planningStyle: 'Scrum' | 'Kanban'
  sprintLength?: bigint
}
type GetPlanOnlyTeamResponse = {
  capacity?: number
  id: bigint
  issueSourceId?: bigint
  memberAccountIds?: string[]
  name: string
  planningStyle: 'Scrum' | 'Kanban'
  sprintLength?: bigint
}
type PolicySummary = {
  appliedProjectIds?: bigint[]
  id?: string
  isDefault?: boolean
  policyDescription?: string
  policyName?: string
  version?: bigint
}
type PolicySummaryResponse = {
  isLast?: boolean
  maxResults?: number
  nextPageCursor?: string
  startAt?: bigint
  total?: bigint
  values?: PolicySummary[]
}
type ErrorResponse = { errorMessages?: string[]; errors?: { [key: string]: string } }
type StatePolicyRule = {
  description?: string
  domain?: string
  properties?: { [key: string]: any }
  ruleId?: string
  ruleTypeId?: string
}
type StatePolicyDocument = {
  id?: string
  isDefault?: boolean
  policyDescription?: string
  policyName?: string
  rulesByDomain?: { [key: string]: StatePolicyRule[] }
  version?: bigint
}
type SetProjectPoliciesRequest = { policyIds?: string[] }
type PolicyApplicationViolation = {
  entityId?: string
  entityName?: string
  entityType?: string
  remediationHint?: string
  ruleTypeId?: string
}
type ValidatePolicyRequest = { policyIds?: string[] }
type BulkProjectPolicyRequest = { projectIds?: bigint[] }
type ProjectResult = { errors?: PolicyApplicationViolation[]; message?: string; projectId?: bigint }
type BulkPolicyOperationResponse = { failed?: ProjectResult[]; successful?: ProjectResult[] }
type CreatePriorityDetails = {
  avatarId?: bigint
  description?: string | null
  iconUrl?:
    | '/images/icons/priorities/blocker.png'
    | '/images/icons/priorities/critical.png'
    | '/images/icons/priorities/high.png'
    | '/images/icons/priorities/highest.png'
    | '/images/icons/priorities/low.png'
    | '/images/icons/priorities/lowest.png'
    | '/images/icons/priorities/major.png'
    | '/images/icons/priorities/medium.png'
    | '/images/icons/priorities/minor.png'
    | '/images/icons/priorities/trivial.png'
    | '/images/icons/priorities/blocker_new.png'
    | '/images/icons/priorities/critical_new.png'
    | '/images/icons/priorities/high_new.png'
    | '/images/icons/priorities/highest_new.png'
    | '/images/icons/priorities/low_new.png'
    | '/images/icons/priorities/lowest_new.png'
    | '/images/icons/priorities/major_new.png'
    | '/images/icons/priorities/medium_new.png'
    | '/images/icons/priorities/minor_new.png'
    | '/images/icons/priorities/trivial_new.png'
    | null
  name: string
  statusColor: string
}
type PriorityId = { id: string }
type SetDefaultPriorityRequest = { id: string }
type ReorderIssuePriorities = { after?: string; ids: string[]; position?: string }
type PageBeanPriority = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: Priority[]
}
type UpdatePriorityDetails = {
  avatarId?: bigint
  description?: string | null
  iconUrl?:
    | '/images/icons/priorities/blocker.png'
    | '/images/icons/priorities/critical.png'
    | '/images/icons/priorities/high.png'
    | '/images/icons/priorities/highest.png'
    | '/images/icons/priorities/low.png'
    | '/images/icons/priorities/lowest.png'
    | '/images/icons/priorities/major.png'
    | '/images/icons/priorities/medium.png'
    | '/images/icons/priorities/minor.png'
    | '/images/icons/priorities/trivial.png'
    | '/images/icons/priorities/blocker_new.png'
    | '/images/icons/priorities/critical_new.png'
    | '/images/icons/priorities/high_new.png'
    | '/images/icons/priorities/highest_new.png'
    | '/images/icons/priorities/low_new.png'
    | '/images/icons/priorities/lowest_new.png'
    | '/images/icons/priorities/major_new.png'
    | '/images/icons/priorities/medium_new.png'
    | '/images/icons/priorities/minor_new.png'
    | '/images/icons/priorities/trivial_new.png'
    | null
  name?: string | null
  statusColor?: string | null
}
type PriorityWithSequence = {
  description?: string
  iconUrl?: string
  id?: string
  isDefault?: boolean
  name?: string
  self?: string
  sequence?: string
  statusColor?: string
}
type PageBeanPriorityWithSequence = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: PriorityWithSequence[]
}
type PrioritySchemeWithPaginatedPrioritiesAndProjects = {
  default?: boolean
  defaultPriorityId?: string
  description?: string
  id: string
  isDefault?: boolean
  name: string
  priorities?: PageBeanPriorityWithSequence
  projects?: PageBeanProjectDetails
  self?: string
}
type PageBeanPrioritySchemeWithPaginatedPrioritiesAndProjects = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: PrioritySchemeWithPaginatedPrioritiesAndProjects[]
}
type PriorityMapping = { in?: { [key: string]: bigint }; out?: { [key: string]: bigint } }
type CreatePrioritySchemeDetails = {
  defaultPriorityId: bigint
  description?: string
  mappings?: PriorityMapping
  name: string
  priorityIds: bigint[]
  projectIds?: bigint[]
}
type TaskProgressBeanJsonNode = {
  description?: string
  elapsedRuntime: bigint
  finished?: bigint
  id: string
  lastUpdate: bigint
  message?: string
  progress: bigint
  result?: JsonNode
  self: string
  started?: bigint
  status: 'ENQUEUED' | 'RUNNING' | 'COMPLETE' | 'FAILED' | 'CANCEL_REQUESTED' | 'CANCELLED' | 'DEAD'
  submitted: bigint
  submittedBy: bigint
}
type PrioritySchemeId = { id?: string; task?: TaskProgressBeanJsonNode }
type SuggestedMappingsForPrioritiesRequestBean = { add?: bigint[]; remove?: bigint[] }
type SuggestedMappingsForProjectsRequestBean = { add?: bigint[] }
type SuggestedMappingsRequestBean = {
  maxResults?: number
  priorities?: SuggestedMappingsForPrioritiesRequestBean
  projects?: SuggestedMappingsForProjectsRequestBean
  schemeId?: bigint
  startAt?: bigint
}
type PrioritySchemeChangesWithoutMappings = { ids: bigint[] }
type UpdatePrioritiesInSchemeRequestBean = {
  add?: PrioritySchemeChangesWithoutMappings
  remove?: PrioritySchemeChangesWithoutMappings
}
type UpdateProjectsInSchemeRequestBean = {
  add?: PrioritySchemeChangesWithoutMappings
  remove?: PrioritySchemeChangesWithoutMappings
}
type UpdatePrioritySchemeRequestBean = {
  defaultPriorityId?: bigint
  description?: string
  mappings?: PriorityMapping
  name?: string
  priorities?: UpdatePrioritiesInSchemeRequestBean
  projects?: UpdateProjectsInSchemeRequestBean
}
type UpdatePrioritySchemeResponseBean = {
  priorityScheme?: PrioritySchemeWithPaginatedPrioritiesAndProjects
  task?: TaskProgressBeanJsonNode
}
type PageBeanProject = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: Project[]
}
type CreateProjectDetails = {
  assigneeType?: 'PROJECT_LEAD' | 'UNASSIGNED'
  avatarId?: bigint
  categoryId?: bigint
  description?: string
  fieldConfigurationScheme?: bigint
  fieldScheme?: bigint
  issueSecurityScheme?: bigint
  issueTypeScheme?: bigint
  issueTypeScreenScheme?: bigint
  key: string
  lead?: string
  leadAccountId?: string
  name: string
  notificationScheme?: bigint
  permissionScheme?: bigint
  projectTemplateKey?:
    | 'com.pyxis.greenhopper.jira:gh-simplified-agility-kanban'
    | 'com.pyxis.greenhopper.jira:gh-simplified-agility-scrum'
    | 'com.pyxis.greenhopper.jira:gh-simplified-basic'
    | 'com.pyxis.greenhopper.jira:gh-simplified-kanban-classic'
    | 'com.pyxis.greenhopper.jira:gh-simplified-scrum-classic'
    | 'com.pyxis.greenhopper.jira:gh-cross-team-template'
    | 'com.pyxis.greenhopper.jira:gh-cross-team-planning-template'
    | 'com.atlassian.servicedesk:simplified-it-service-management'
    | 'com.atlassian.servicedesk:simplified-it-service-management-basic'
    | 'com.atlassian.servicedesk:simplified-it-service-management-operations'
    | 'com.atlassian.servicedesk:simplified-internal-service-desk'
    | 'com.atlassian.servicedesk:simplified-external-service-desk'
    | 'com.atlassian.servicedesk:simplified-hr-service-desk'
    | 'com.atlassian.servicedesk:simplified-facilities-service-desk'
    | 'com.atlassian.servicedesk:simplified-legal-service-desk'
    | 'com.atlassian.servicedesk:simplified-marketing-service-desk'
    | 'com.atlassian.servicedesk:simplified-finance-service-desk'
    | 'com.atlassian.servicedesk:simplified-analytics-service-desk'
    | 'com.atlassian.servicedesk:simplified-design-service-desk'
    | 'com.atlassian.servicedesk:simplified-sales-service-desk'
    | 'com.atlassian.servicedesk:simplified-halp-service-desk'
    | 'com.atlassian.servicedesk:next-gen-it-service-desk'
    | 'com.atlassian.servicedesk:next-gen-hr-service-desk'
    | 'com.atlassian.servicedesk:next-gen-legal-service-desk'
    | 'com.atlassian.servicedesk:next-gen-marketing-service-desk'
    | 'com.atlassian.servicedesk:next-gen-facilities-service-desk'
    | 'com.atlassian.servicedesk:next-gen-analytics-service-desk'
    | 'com.atlassian.servicedesk:next-gen-finance-service-desk'
    | 'com.atlassian.servicedesk:next-gen-design-service-desk'
    | 'com.atlassian.servicedesk:next-gen-sales-service-desk'
    | 'com.atlassian.servicedesk:company-managed-blank-service-project'
    | 'com.atlassian.servicedesk:company-managed-general-service-project'
    | 'com.atlassian.servicedesk:team-managed-general-service-project'
    | 'com.atlassian.jira-core-project-templates:jira-core-simplified-content-management'
    | 'com.atlassian.jira-core-project-templates:jira-core-simplified-document-approval'
    | 'com.atlassian.jira-core-project-templates:jira-core-simplified-lead-tracking'
    | 'com.atlassian.jira-core-project-templates:jira-core-simplified-process-control'
    | 'com.atlassian.jira-core-project-templates:jira-core-simplified-procurement'
    | 'com.atlassian.jira-core-project-templates:jira-core-simplified-project-management'
    | 'com.atlassian.jira-core-project-templates:jira-core-simplified-recruitment'
    | 'com.atlassian.jira-core-project-templates:jira-core-simplified-task-'
    | 'com.atlassian.jcs:customer-service-management'
  projectTypeKey?: 'software' | 'service_desk' | 'business' | 'customer_service'
  url?: string
  workflowScheme?: bigint
}
type ProjectIdentifiers = { id: bigint; key: string; self: string }
type CustomTemplatesProjectDetails = {
  accessLevel?: 'open' | 'limited' | 'private' | 'free'
  additionalProperties?: { [key: string]: string }
  assigneeType?: 'PROJECT_DEFAULT' | 'COMPONENT_LEAD' | 'PROJECT_LEAD' | 'UNASSIGNED'
  avatarId?: bigint
  categoryId?: bigint
  description?: string
  enableComponents?: boolean
  key?: string
  language?: string
  leadAccountId?: string
  name?: string
  url?: string
}
type BoardFeaturePayload = { featureKey?: 'ESTIMATION' | 'SPRINTS'; state?: true | false }
type BoardFeaturesPayload = { boardFeatures?: { [key: string]: BoardFeaturePayload[] } } | null
type CardLayout = { showDaysInColumn?: true | false }
type CardLayoutField = { fieldId?: string; id?: bigint; mode?: 'PLAN' | 'WORK'; position?: number }
type ProjectCreateResourceIdentifier = {
  anID?: boolean
  areference?: boolean
  entityId?: string
  entityType?: string
  id?: string
  type?: 'id' | 'ref'
}
type BoardColumnPayload = {
  maximumIssueConstraint?: bigint
  minimumIssueConstraint?: bigint
  name?: string
  statusIds?: ProjectCreateResourceIdentifier[]
}
type QuickFilterPayload = { description?: string; jqlQuery?: string; name?: string }
type SwimlanePayload = { description?: string; jqlQuery?: string; name?: string }
type SwimlanesPayload = {
  customSwimlanes?: SwimlanePayload[]
  defaultCustomSwimlaneName?: string
  swimlaneStrategy?:
    | 'none'
    | 'custom'
    | 'parentChild'
    | 'assignee'
    | 'assigneeUnassignedFirst'
    | 'epic'
    | 'project'
    | 'issueparent'
    | 'issuechildren'
    | 'request_type'
}
type NonWorkingDay = { id?: bigint; iso8601Date?: string }
type WorkingDaysConfig = {
  friday?: boolean
  id?: bigint
  monday?: boolean
  nonWorkingDays?: NonWorkingDay[]
  saturday?: boolean
  sunday?: boolean
  thursday?: boolean
  timezoneId?: string
  tuesday?: boolean
  wednesday?: boolean
}
type BoardPayload = {
  boardFilterJQL?: string
  cardColorStrategy?: 'ISSUE_TYPE' | 'REQUEST_TYPE' | 'ASSIGNEE' | 'PRIORITY' | 'NONE' | 'CUSTOM'
  cardLayout?: CardLayout
  cardLayouts?: CardLayoutField[]
  columns?: BoardColumnPayload[]
  enableCardCover?: boolean
  features?: BoardFeaturePayload[]
  name?: string
  pcri?: ProjectCreateResourceIdentifier
  quickFilters?: QuickFilterPayload[]
  supportsSprint?: boolean
  swimlanes?: SwimlanesPayload
  workingDaysConfig?: WorkingDaysConfig
}
type BoardsPayload = { boards?: BoardPayload[] } | null
type CustomFieldPayload = {
  cfType?: string
  description?: string
  name?: string
  onConflict?: 'FAIL' | 'USE' | 'NEW'
  pcri?: ProjectCreateResourceIdentifier
  scope?: 'GLOBAL' | 'TEMPLATE' | 'PROJECT'
  searcherKey?: string
} | null
type FieldLayoutSchemePayload = {
  defaultFieldLayout?: ProjectCreateResourceIdentifier
  description?: string
  explicitMappings?: { [key: string]: ProjectCreateResourceIdentifier }
  name?: string
  pcri?: ProjectCreateResourceIdentifier
} | null
type FieldLayoutConfiguration = {
  field?: boolean
  pcri?: ProjectCreateResourceIdentifier
  required?: boolean
}
type FieldLayoutPayload = {
  configuration?: FieldLayoutConfiguration[]
  description?: string
  name?: string
  pcri?: ProjectCreateResourceIdentifier
} | null
type FieldAssociationItemPayload = {
  description?: string
  pcri?: ProjectCreateResourceIdentifier
  qualifierId?: ProjectCreateResourceIdentifier
  qualifierType?: ProjectCreateResourceIdentifier
  rendererType?: string
  required?: boolean
}
type FieldSchemePayload = {
  description?: string
  items?: FieldAssociationItemPayload[]
  name?: string
  onConflict?: 'FAIL' | 'USE' | 'NEW'
  pcri?: ProjectCreateResourceIdentifier
} | null
type IssueLayoutItemPayload = {
  itemKey?: ProjectCreateResourceIdentifier
  properties?: { [key: string]: any }
  sectionType?: 'content' | 'primaryContext' | 'secondaryContext'
  type?: 'FIELD'
}
type IssueLayoutPayload = {
  containerId?: ProjectCreateResourceIdentifier
  issueLayoutType?: 'ISSUE_VIEW' | 'ISSUE_CREATE' | 'REQUEST_FORM'
  items?: IssueLayoutItemPayload[]
  pcri?: ProjectCreateResourceIdentifier
} | null
type IssueTypeScreenSchemePayload = {
  defaultScreenScheme?: ProjectCreateResourceIdentifier
  description?: string
  explicitMappings?: { [key: string]: ProjectCreateResourceIdentifier }
  name?: string
  pcri?: ProjectCreateResourceIdentifier
} | null
type ScreenSchemePayload = {
  defaultScreen?: ProjectCreateResourceIdentifier
  description?: string
  name?: string
  pcri?: ProjectCreateResourceIdentifier
  screens?: { [key: string]: ProjectCreateResourceIdentifier }
} | null
type TabPayload = { fields?: ProjectCreateResourceIdentifier[]; name?: string }
type ScreenPayload = {
  description?: string
  name?: string
  pcri?: ProjectCreateResourceIdentifier
  tabs?: TabPayload[]
} | null
type FieldCapabilityPayload = {
  customFieldDefinitions?: CustomFieldPayload[] | null
  fieldLayoutScheme?: FieldLayoutSchemePayload
  fieldLayouts?: FieldLayoutPayload[] | null
  fieldScheme?: FieldSchemePayload
  issueLayouts?: IssueLayoutPayload[] | null
  issueTypeScreenScheme?: IssueTypeScreenSchemePayload
  screenScheme?: ScreenSchemePayload[] | null
  screens?: ScreenPayload[] | null
} | null
type IssueTypeHierarchyPayload = {
  hierarchyLevel?: number
  name?: string
  onConflict?: 'FAIL' | 'USE' | 'NEW'
  pcri?: ProjectCreateResourceIdentifier
} | null
type IssueTypeSchemePayload = {
  defaultIssueTypeId?: ProjectCreateResourceIdentifier
  description?: string | null
  issueTypeIds?: ProjectCreateResourceIdentifier[]
  name?: string
  pcri?: ProjectCreateResourceIdentifier
}
type IssueTypePayload = {
  avatarId?: bigint | null
  description?: string | null
  hierarchyLevel?: number
  name?: string
  onConflict?: 'FAIL' | 'USE' | 'NEW'
  pcri?: ProjectCreateResourceIdentifier
} | null
type IssueTypeProjectCreatePayload = {
  issueTypeHierarchy?: IssueTypeHierarchyPayload[] | null
  issueTypeScheme?: IssueTypeSchemePayload
  issueTypes?: IssueTypePayload[] | null
} | null
type NotificationSchemeEventIDPayload = { id?: string }
type NotificationSchemeNotificationDetailsPayload = {
  notificationType?: string
  parameter?: string
}
type NotificationSchemeEventPayload = {
  event?: NotificationSchemeEventIDPayload
  notifications?: NotificationSchemeNotificationDetailsPayload[]
}
type NotificationSchemePayload = {
  description?: string
  name?: string
  notificationSchemeEvents?: NotificationSchemeEventPayload[]
  onConflict?: 'FAIL' | 'USE' | 'NEW'
  pcri?: ProjectCreateResourceIdentifier
} | null
type PermissionGrantDTO = {
  applicationAccess?: string[]
  groupCustomFields?: ProjectCreateResourceIdentifier[]
  groups?: ProjectCreateResourceIdentifier[]
  permissionKeys?: string[]
  projectRoles?: ProjectCreateResourceIdentifier[]
  specialGrants?: string[]
  userCustomFields?: ProjectCreateResourceIdentifier[]
  users?: ProjectCreateResourceIdentifier[]
}
type PermissionPayloadDTO = {
  addAddonRole?: boolean
  description?: string
  grants?: PermissionGrantDTO[]
  name?: string
  onConflict?: 'FAIL' | 'USE' | 'NEW'
  pcri?: ProjectCreateResourceIdentifier
} | null
type ProjectPayload = {
  fieldLayoutSchemeId?: ProjectCreateResourceIdentifier
  issueSecuritySchemeId?: ProjectCreateResourceIdentifier
  issueTypeSchemeId?: ProjectCreateResourceIdentifier
  issueTypeScreenSchemeId?: ProjectCreateResourceIdentifier
  notificationSchemeId?: ProjectCreateResourceIdentifier
  pcri?: ProjectCreateResourceIdentifier
  permissionSchemeId?: ProjectCreateResourceIdentifier
  projectTypeKey?: 'software' | 'business' | 'service_desk' | 'product_discovery'
  workflowSchemeId?: ProjectCreateResourceIdentifier
}
type RolePayload = {
  defaultActors?: ProjectCreateResourceIdentifier[]
  description?: string
  name?: string
  onConflict?: 'FAIL' | 'USE' | 'NEW'
  pcri?: ProjectCreateResourceIdentifier
  type?: 'HIDDEN' | 'VIEWABLE' | 'AI_AGENT' | 'EDITABLE' | 'GUEST'
}
type RolesCapabilityPayload = {
  roleToProjectActors?: { [key: string]: ProjectCreateResourceIdentifier[] }
  roles?: RolePayload[]
} | null
type ScopePayload = { type?: 'GLOBAL' | 'PROJECT' } | null
type SecurityLevelMemberPayload = { parameter?: string; type?: 'group' | 'reporter' | 'users' }
type SecurityLevelPayload = {
  description?: string
  isDefault?: true | false
  name?: string
  pcri?: ProjectCreateResourceIdentifier
  securityLevelMembers?: SecurityLevelMemberPayload[]
}
type SecuritySchemePayload = {
  description?: string
  name?: string
  pcri?: ProjectCreateResourceIdentifier
  securityLevels?: SecurityLevelPayload[]
} | null
type StatusPayload = {
  description?: string
  name?: string
  onConflict?: 'FAIL' | 'USE' | 'NEW'
  pcri?: ProjectCreateResourceIdentifier
  scope?: 'GLOBAL'
  statusCategory?: 'TODO' | 'IN_PROGRESS' | 'DONE'
}
type WorkflowSchemePayload = {
  defaultWorkflow?: ProjectCreateResourceIdentifier
  description?: string
  explicitMappings?: { [key: string]: ProjectCreateResourceIdentifier }
  name?: string
  onConflict?: 'FAIL' | 'USE' | 'NEW'
  pcri?: ProjectCreateResourceIdentifier
}
type WorkflowStatusLayoutPayload = { x?: number; y?: number }
type WorkflowStatusPayload = {
  layout?: WorkflowStatusLayoutPayload
  pcri?: ProjectCreateResourceIdentifier
  properties?: { [key: string]: string }
}
type RulePayload = { parameters?: { [key: string]: string }; ruleKey?: string }
type ConditionGroupPayload = {
  conditionGroup?: ConditionGroupPayload[]
  conditions?: RulePayload[]
  operation?: 'ANY' | 'ALL'
}
type FromLayoutPayload = {
  fromPort?: number
  status?: ProjectCreateResourceIdentifier
  toPortOverride?: number
}
type ToLayoutPayload = { port?: number; status?: ProjectCreateResourceIdentifier }
type TransitionPayload = {
  actions?: RulePayload[]
  conditions?: ConditionGroupPayload
  customIssueEventId?: string
  description?: string
  from?: FromLayoutPayload[]
  id?: number
  name?: string
  properties?: { [key: string]: string }
  to?: ToLayoutPayload
  transitionScreen?: RulePayload
  triggers?: RulePayload[]
  type?: 'global' | 'initial' | 'directed'
  validators?: RulePayload[]
}
type WorkflowPayload = {
  description?: string
  loopedTransitionContainerLayout?: WorkflowStatusLayoutPayload
  name?: string
  onConflict?: 'FAIL' | 'USE' | 'NEW'
  pcri?: ProjectCreateResourceIdentifier
  startPointLayout?: WorkflowStatusLayoutPayload
  statuses?: WorkflowStatusPayload[]
  transitions?: TransitionPayload[]
}
type WorkflowCapabilityPayload = {
  statuses?: StatusPayload[]
  workflowScheme?: WorkflowSchemePayload
  workflows?: WorkflowPayload[]
} | null
type CustomTemplateRequestDTO = {
  boardFeatures?: BoardFeaturesPayload
  boards?: BoardsPayload
  field?: FieldCapabilityPayload
  issueType?: IssueTypeProjectCreatePayload
  notification?: NotificationSchemePayload
  permissionScheme?: PermissionPayloadDTO
  project?: ProjectPayload
  role?: RolesCapabilityPayload
  scope?: ScopePayload
  security?: SecuritySchemePayload
  workflow?: WorkflowCapabilityPayload
}
type ProjectCustomTemplateCreateRequestDTO = {
  details?: CustomTemplatesProjectDetails
  template?: CustomTemplateRequestDTO
}
type CustomTemplateOptions = {
  enableScreenDelegatedAdminSupport?: boolean
  enableWorkflowDelegatedAdminSupport?: boolean
}
type EditTemplateRequest = {
  templateDescription?: string
  templateGenerationOptions?: CustomTemplateOptions
  templateKey?: string
  templateName?: string
}
type ProjectArchetype = {
  realType?:
    | 'BUSINESS'
    | 'SOFTWARE'
    | 'PRODUCT_DISCOVERY'
    | 'SERVICE_DESK'
    | 'CUSTOMER_SERVICE'
    | 'OPS'
  style?: 'classic' | 'next-gen'
  type?: 'BUSINESS' | 'SOFTWARE' | 'PRODUCT_DISCOVERY' | 'SERVICE_DESK' | 'CUSTOMER_SERVICE' | 'OPS'
}
type ProjectTemplateKey = { key?: string; uuid?: string }
type ProjectTemplateModel = {
  archetype?: ProjectArchetype
  defaultBoardView?: string
  description?: string
  liveTemplateProjectIdReference?: bigint
  name?: string
  projectTemplateKey?: ProjectTemplateKey
  snapshotTemplate?: { [key: string]: any }
  templateGenerationOptions?: CustomTemplateOptions
  type?: 'LIVE' | 'SNAPSHOT'
}
type SaveProjectTemplateRequest = {
  projectId?: bigint
  templateGenerationOptions?: CustomTemplateOptions
  templateType?: 'LIVE' | 'SNAPSHOT'
}
type SaveTemplateRequest = {
  templateDescription?: string
  templateFromProjectRequest?: SaveProjectTemplateRequest
  templateName?: string
}
type SaveTemplateResponse = { projectTemplateKey?: ProjectTemplateKey }
type ProjectType = {
  color?: string
  descriptionI18nKey?: string
  formattedKey?: string
  icon?: string
  key?: string
}
type UpdateProjectDetails = {
  assigneeType?: 'PROJECT_LEAD' | 'UNASSIGNED'
  avatarId?: bigint
  categoryId?: bigint
  description?: string
  issueSecurityScheme?: bigint
  key?: string
  lead?: string
  leadAccountId?: string
  name?: string
  notificationScheme?: bigint
  permissionScheme?: bigint
  releasedProjectKeys?: string[]
  url?: string
}
type ProjectAvatars = { custom?: Avatar[]; system?: Avatar[] }
type UpdateDefaultProjectClassificationBean = { id: string }
type ComponentWithIssueCount = {
  assignee?: User
  assigneeType?: 'PROJECT_DEFAULT' | 'COMPONENT_LEAD' | 'PROJECT_LEAD' | 'UNASSIGNED'
  description?: string
  id?: string
  isAssigneeTypeValid?: boolean
  issueCount?: bigint
  lead?: User
  name?: string
  project?: string
  projectId?: bigint
  realAssignee?: User
  realAssigneeType?: 'PROJECT_DEFAULT' | 'COMPONENT_LEAD' | 'PROJECT_LEAD' | 'UNASSIGNED'
  self?: string
}
type PageBeanComponentWithIssueCount = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: ComponentWithIssueCount[]
}
type ProjectFeature = {
  feature?: string
  imageUri?: string
  localisedDescription?: string
  localisedName?: string
  prerequisites?: string[]
  projectId?: bigint
  state?: 'ENABLED' | 'DISABLED' | 'COMING_SOON'
  toggleLocked?: boolean
}
type ContainerForProjectFeatures = { features?: ProjectFeature[] }
type ProjectFeatureState = { state?: 'ENABLED' | 'DISABLED' | 'COMING_SOON' }
type ActorsMap = { group?: string[]; groupId?: string[]; user?: string[] }
type ProjectRoleActorsUpdateBean = { categorisedActors?: { [key: string]: string[] }; id?: bigint }
type ProjectRoleDetails = {
  admin?: boolean
  default?: boolean
  description?: string
  id?: bigint
  name?: string
  roleConfigurable?: boolean
  scope?: Scope
  self?: string
  translatedName?: string
  type?: 'DEFAULT' | 'GUEST_ROLE' | 'AI_AGENT_ROLE'
}
type IssueTypeWithStatus = {
  id: string
  name: string
  self: string
  statuses: StatusDetails[]
  subtask: boolean
}
type PageBeanVersion = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: Version[]
}
type ProjectEmailAddress = { emailAddress?: string; emailAddressStatus?: string[] }
type IssueTypeInfo = { avatarId?: bigint; id?: bigint; name?: string }
type ProjectIssueTypesHierarchyLevel = {
  entityId?: string
  issueTypes?: IssueTypeInfo[]
  level?: number
  name?: string
}
type ProjectIssueTypeHierarchy = {
  hierarchy?: ProjectIssueTypesHierarchyLevel[]
  projectId?: bigint
}
type IdBean = { id: bigint }
type ProjectIssueSecurityLevels = { levels: SecurityLevel[] }
type ProjectFieldBean = {
  description?: string
  fieldId?: string
  isRequired?: boolean
  projectId?: bigint
  workTypeId?: bigint
}
type PageBean2ProjectFieldBean = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: ProjectFieldBean[]
}
type ContentItem = {
  entityId: string
  entityType: 'issuefieldvalue' | 'issue-comment' | 'issue-worklog'
  id: string
}
type RedactionPosition = { adfPointer?: string; expectedText: string; from: number; to: number }
type SingleRedactionRequest = {
  contentItem: ContentItem
  externalId: string
  reason: string
  redactionPosition: RedactionPosition
}
type BulkRedactionRequest = { redactions?: SingleRedactionRequest[] }
type SingleRedactionResponse = { externalId: string; successful: boolean }
type BulkRedactionResponse = { results: SingleRedactionResponse[] }
type RedactionJobStatusResponse = {
  bulkRedactionResponse?: BulkRedactionResponse
  jobStatus?: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED'
}
type Resolution = { description?: string; id?: string; name?: string; self?: string }
type CreateResolutionDetails = { description?: string; name: string }
type ResolutionId = { id: string }
type SetDefaultResolutionRequest = { id: string }
type ReorderIssueResolutionsRequest = { after?: string; ids: string[]; position?: string }
type ResolutionJsonBean = {
  default?: boolean
  description?: string
  iconUrl?: string
  id?: string
  name?: string
  self?: string
}
type PageBeanResolutionJsonBean = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: ResolutionJsonBean[]
}
type UpdateResolutionDetails = { description?: string; name: string }
type CreateUpdateRoleRequestBean = { description?: string; name?: string }
type ActorInputBean = { group?: string[]; groupId?: string[]; user?: string[] }
type Screen = { description?: string; id?: bigint; name?: string; scope?: Scope }
type PageBeanScreen = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: Screen[]
}
type ScreenDetails = { description?: string; name: string }
type UpdateScreenDetails = { description?: string; name?: string }
type ScreenableField = { id?: string; name?: string }
type AddFieldBean = { fieldId: string }
type MoveFieldBean = { after?: string; position?: 'Earlier' | 'Later' | 'First' | 'Last' }
type ScreenTypes = { create?: bigint; default: bigint; edit?: bigint; view?: bigint }
type ScreenScheme = {
  description?: string
  id?: bigint
  issueTypeScreenSchemes?: PageBeanIssueTypeScreenScheme
  name?: string
  screens?: ScreenTypes
}
type PageBeanScreenScheme = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: ScreenScheme[]
}
type ScreenSchemeDetails = { description?: string; name: string; screens: ScreenTypes }
type ScreenSchemeId = { id: bigint }
type UpdateScreenTypes = { create?: string; default?: string; edit?: string; view?: string }
type UpdateScreenSchemeDetails = {
  description?: string
  name?: string
  screens?: UpdateScreenTypes
}
type SearchResults = {
  expand?: string
  issues?: IssueBean[]
  maxResults?: number
  names?: { [key: string]: string }
  schema?: { [key: string]: JsonTypeBean }
  startAt?: number
  total?: number
  warningMessages?: string[]
}
type SearchRequestBean = {
  expand?: string[]
  fields?: string[]
  fieldsByKeys?: boolean
  jql?: string
  maxResults?: number
  properties?: string[]
  startAt?: number
  validateQuery?: 'strict' | 'warn' | 'none' | 'true' | 'false'
}
type JQLCountRequestBean = { jql?: string }
type JQLCountResultsBean = { count?: bigint }
type SearchWarningLimitDetails = {
  actual?: bigint
  arguments?: string
  clause?: string
  limit?: bigint
}
type SearchWarning = { details?: SearchWarningLimitDetails; message?: string; type?: string }
type SearchAndReconcileResults = {
  isLast?: boolean
  issues?: IssueBean[]
  names?: { [key: string]: string }
  nextPageToken?: string
  schema?: { [key: string]: JsonTypeBean }
  warnings?: SearchWarning[]
}
type SearchAndReconcileRequestBean = {
  expand?: string
  fields?: string[]
  fieldsByKeys?: boolean
  includeArchivedProjects?: boolean
  jql?: string
  maxResults?: number
  nextPageToken?: string
  properties?: string[]
  reconcileIssues?: bigint[]
}
type HealthCheckResult = { description?: string; name?: string; passed?: boolean }
type ServerInformation = {
  baseUrl?: string
  buildDate?: string
  buildNumber?: number
  deploymentType?: string
  displayUrl?: string
  displayUrlCSMHelpSeeker?: string
  displayUrlConfluence?: string
  displayUrlServicedeskHelpCenter?: string
  healthChecks?: HealthCheckResult[]
  scmInfo?: string
  serverTime?: string
  serverTimeZone?: string
  serverTitle?: string
  version?: string
  versionNumbers?: number[]
}
type ProjectId = { id: string } | null
type StatusScope = { project?: ProjectId; type: 'PROJECT' | 'GLOBAL' }
type JiraStatus = {
  description?: string
  id?: string
  name?: string
  scope?: StatusScope
  statusCategory?: 'TODO' | 'IN_PROGRESS' | 'DONE'
}
type StatusCreate = {
  description?: string
  name: string
  statusCategory: 'TODO' | 'IN_PROGRESS' | 'DONE'
}
type StatusCreateRequest = { scope: StatusScope; statuses: StatusCreate[] }
type StatusUpdate = {
  description?: string
  id: string
  name: string
  statusCategory: 'TODO' | 'IN_PROGRESS' | 'DONE'
}
type StatusUpdateRequest = { statuses: StatusUpdate[] }
type PageOfStatuses = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: JiraStatus[]
}
type StatusProjectIssueTypeUsage = { id?: string }
type StatusProjectIssueTypeUsagePage = {
  nextPageToken?: string
  values?: StatusProjectIssueTypeUsage[]
}
type StatusProjectIssueTypeUsageDTO = {
  issueTypes?: StatusProjectIssueTypeUsagePage
  projectId?: string
  statusId?: string
}
type StatusProjectUsage = { id?: string }
type StatusProjectUsagePage = { nextPageToken?: string; values?: StatusProjectUsage[] }
type StatusProjectUsageDTO = { projects?: StatusProjectUsagePage; statusId?: string }
type StatusWorkflowUsageWorkflow = { id?: string }
type StatusWorkflowUsagePage = { nextPageToken?: string; values?: StatusWorkflowUsageWorkflow[] }
type StatusWorkflowUsageDTO = { statusId?: string; workflows?: StatusWorkflowUsagePage }
type UiModificationContextDetails = {
  id?: string
  isAvailable?: boolean
  issueTypeId?: string
  portalId?: string
  projectId?: string
  requestTypeId?: string
  viewType?:
    | 'GIC'
    | 'IssueView'
    | 'IssueTransition'
    | 'JSMRequestCreate'
    | 'GICAgentView'
    | 'IssueViewAgentView'
    | 'IssueTransitionAgentView'
}
type UiModificationDetails = {
  contexts?: UiModificationContextDetails[]
  data?: string
  description?: string
  id: string
  name: string
  self: string
}
type PageBeanUiModificationDetails = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: UiModificationDetails[]
}
type CreateUiModificationDetails = {
  contexts?: UiModificationContextDetails[]
  data?: string
  description?: string
  name: string
}
type UiModificationIdentifiers = { id: string; self: string }
type DetailedErrorCollection = {
  details?: { [key: string]: any }
  errorMessages?: string[]
  errors?: { [key: string]: string }
}
type UpdateUiModificationDetails = {
  contexts?: UiModificationContextDetails[]
  data?: string
  description?: string
  name?: string
}
type Avatars = { custom?: Avatar[]; system?: Avatar[] }
type StreamingResponseBody = {}
type NewUserDetails = {
  applicationKeys?: string[]
  displayName?: string
  emailAddress: string
  key?: string
  name?: string
  password?: string
  products: string[]
  self?: string
}
type PageBeanUser = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: User[]
}
type UserMigrationBean = { accountId?: string; key?: string; username?: string }
type UserColumnRequestBody = { columns?: string[] }
type UnrestrictedUserEmail = { accountId?: string; email?: string }
type UserKey = { accountId?: string; key?: string }
type PageBeanUserKey = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: UserKey[]
}
type VersionMoveBean = { after?: string; position?: 'Earlier' | 'Later' | 'First' | 'Last' }
type VersionUsageInCustomField = {
  customFieldId?: bigint
  fieldName?: string
  issueCountWithVersionInCustomField?: bigint
}
type VersionIssueCounts = {
  customFieldUsage?: VersionUsageInCustomField[]
  issueCountWithCustomFieldsShowingVersion?: bigint
  issuesAffectedCount?: bigint
  issuesFixedCount?: bigint
  self?: string
}
type VersionRelatedWork = {
  category: string
  issueId?: bigint
  relatedWorkId?: string
  title?: string
  url?: string
}
type CustomFieldReplacement = { customFieldId?: bigint; moveTo?: bigint }
type DeleteAndReplaceVersionBean = {
  customFieldReplacementList?: CustomFieldReplacement[]
  moveAffectedIssuesTo?: bigint
  moveFixIssuesTo?: bigint
}
type VersionUnresolvedIssuesCount = {
  issuesCount?: bigint
  issuesUnresolvedCount?: bigint
  self?: string
}
type ContainerForWebhookIDs = { webhookIds: bigint[] }
type Webhook = {
  events: (
    | 'jira:issue_created'
    | 'jira:issue_updated'
    | 'jira:issue_deleted'
    | 'comment_created'
    | 'comment_updated'
    | 'comment_deleted'
    | 'issue_property_set'
    | 'issue_property_deleted'
    | 'sprint_created'
    | 'sprint_updated'
    | 'sprint_closed'
    | 'sprint_deleted'
    | 'sprint_started'
    | 'jira:version_released'
    | 'jira:version_unreleased'
    | 'jira:version_created'
    | 'jira:version_moved'
    | 'jira:version_updated'
    | 'jira:version_merged'
    | 'jira:version_deleted'
  )[]
  expirationDate?: bigint
  fieldIdsFilter?: string[]
  id: bigint
  issuePropertyKeysFilter?: string[]
  jqlFilter: string
  url: string
}
type PageBeanWebhook = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: Webhook[]
}
type WebhookDetails = {
  events: (
    | 'jira:issue_created'
    | 'jira:issue_updated'
    | 'jira:issue_deleted'
    | 'comment_created'
    | 'comment_updated'
    | 'comment_deleted'
    | 'issue_property_set'
    | 'issue_property_deleted'
    | 'sprint_created'
    | 'sprint_updated'
    | 'sprint_closed'
    | 'sprint_deleted'
    | 'sprint_started'
    | 'jira:version_released'
    | 'jira:version_unreleased'
    | 'jira:version_created'
    | 'jira:version_moved'
    | 'jira:version_updated'
    | 'jira:version_merged'
    | 'jira:version_deleted'
  )[]
  fieldIdsFilter?: string[]
  issuePropertyKeysFilter?: string[]
  jqlFilter: string
}
type WebhookRegistrationDetails = { url: string; webhooks: WebhookDetails[] }
type RegisteredWebhook = { createdWebhookId?: bigint; errors?: string[] }
type ContainerForRegisteredWebhooks = { webhookRegistrationResult?: RegisteredWebhook[] }
type FailedWebhook = { body?: string; failureTime: bigint; id: string; url: string }
type FailedWebhooks = { maxResults: number; next?: string; values: FailedWebhook[] }
type WebhooksExpirationDate = { expirationDate: bigint }
type WorkflowHistoryReadRequest = { version?: bigint; workflowId?: string }
type WorkflowScope = { project?: ProjectId; type?: 'PROJECT' | 'GLOBAL' }
type WorkflowDocumentStatusDTO = {
  description?: string
  id?: string
  name?: string
  scope?: WorkflowScope
  statusCategory?: string
  statusReference?: string
}
type WorkflowChangeSummary = { fromVersion?: bigint; summary?: string; writtenAt?: string }
type WorkflowLayout = { x?: number; y?: number } | null
type ApprovalConfiguration = {
  active: 'true' | 'false'
  conditionType: 'number' | 'percent' | 'numberPerPrincipal'
  conditionValue: string
  exclude?: ('assignee' | 'reporter' | null)[] | null
  fieldId: string
  prePopulatedFieldId?: string | null
  transitionApproved: string
  transitionRejected: string
} | null
type WorkflowStatusLayout = { x?: number | null; y?: number | null } | null
type WorkflowReferenceStatus = {
  approvalConfiguration?: ApprovalConfiguration
  deprecated?: boolean
  layout?: WorkflowStatusLayout
  properties?: { [key: string]: string }
  statusReference?: string
}
type WorkflowRuleConfiguration = {
  id?: string | null
  parameters?: { [key: string]: string }
  ruleKey: string
} | null
type ConditionGroupConfiguration = {
  conditionGroups?: ConditionGroupConfiguration[]
  conditions?: WorkflowRuleConfiguration[]
  operation?: 'ANY' | 'ALL'
} | null
type WorkflowTransitionLinks = {
  fromPort?: number | null
  fromStatusReference?: string | null
  toPort?: number | null
} | null
type WorkflowTrigger = { id?: string; parameters: { [key: string]: string }; ruleKey: string }
type WorkflowTransitions = {
  actions?: WorkflowRuleConfiguration[]
  conditions?: ConditionGroupConfiguration
  customIssueEventId?: string | null
  description?: string
  id?: string
  links?: WorkflowTransitionLinks[]
  name?: string
  properties?: { [key: string]: string }
  toStatusReference?: string
  transitionScreen?: WorkflowRuleConfiguration
  triggers?: WorkflowTrigger[]
  type?: 'INITIAL' | 'GLOBAL' | 'DIRECTED'
  validators?: WorkflowRuleConfiguration[]
}
type DocumentVersion = { id?: string; versionNumber?: bigint }
type WorkflowDocumentDTO = {
  changeSummary?: WorkflowChangeSummary
  created?: string
  description?: string
  id?: string
  lastUpdateAuthorAAID?: string
  loopedTransitionContainerLayout?: WorkflowLayout
  name?: string
  scope?: WorkflowScope
  startPointLayout?: WorkflowLayout
  statuses?: WorkflowReferenceStatus[]
  transitions?: WorkflowTransitions[]
  updated?: string
  version?: DocumentVersion
}
type WorkflowHistoryReadResponseDTO = {
  statuses?: WorkflowDocumentStatusDTO[]
  workflows?: WorkflowDocumentDTO[]
}
type WorkflowHistoryListRequest = { workflowId?: string }
type WorkflowHistoryItemDTO = {
  changeSummary?: WorkflowChangeSummary
  isIntermediate?: boolean
  workflowId?: string
  workflowVersion?: bigint
  writtenAt?: string
}
type WorkflowHistoryListResponseDTO = { entries?: WorkflowHistoryItemDTO[] }
type RuleConfiguration = { disabled?: boolean; tag?: string; value: string }
type WorkflowTransition = { id: number; name: string }
type AppWorkflowTransitionRule = {
  configuration: RuleConfiguration
  id: string
  key: string
  transition?: WorkflowTransition
}
type WorkflowId = { name: string }
type WorkflowTransitionRules = {
  conditions?: AppWorkflowTransitionRule[]
  postFunctions?: AppWorkflowTransitionRule[]
  validators?: AppWorkflowTransitionRule[]
  workflowId: WorkflowId
}
type PageBeanWorkflowTransitionRules = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: WorkflowTransitionRules[]
}
type WorkflowTransitionRulesUpdate = { workflows: WorkflowTransitionRules[] }
type WorkflowTransitionRulesUpdateErrorDetails = {
  ruleUpdateErrors: { [key: string]: string[] }
  updateErrors: string[]
  workflowId: WorkflowId
}
type WorkflowTransitionRulesUpdateErrors = {
  updateResults: WorkflowTransitionRulesUpdateErrorDetails[]
}
type WorkflowTransitionRulesDetails = { workflowId: WorkflowId; workflowRuleIds: string[] }
type WorkflowsWithTransitionRulesDetails = { workflows: WorkflowTransitionRulesDetails[] }
type PublishedWorkflowId = { entityId?: string; name: string }
type WorkflowOperations = { canDelete: boolean; canEdit: boolean }
type WorkflowSchemeIdName = { id: string; name: string }
type WorkflowStatus = { id: string; name: string; properties?: { [key: string]: any } }
type WorkflowSimpleCondition = {
  configuration?: { [key: string]: unknown }
  nodeType: string
  type: string
}
type WorkflowCompoundCondition = {
  conditions: WorkflowCondition[]
  nodeType: string
  operator: 'AND' | 'OR'
}
type WorkflowCondition = WorkflowSimpleCondition | WorkflowCompoundCondition
type WorkflowTransitionRule = { configuration?: any; type: string }
type WorkflowRules = {
  conditionsTree?: WorkflowCondition
  postFunctions?: WorkflowTransitionRule[]
  validators?: WorkflowTransitionRule[]
}
type TransitionScreenDetails = { id: string; name?: string }
type Transition = {
  description: string
  from: string[]
  id: string
  name: string
  properties?: { [key: string]: any }
  rules?: WorkflowRules
  screen?: TransitionScreenDetails
  to: string
  type: 'global' | 'initial' | 'directed'
}
type Workflow = {
  created?: string
  description: string
  hasDraftWorkflow?: boolean
  id: PublishedWorkflowId
  isDefault?: boolean
  operations?: WorkflowOperations
  projects?: ProjectDetails[]
  schemes?: WorkflowSchemeIdName[]
  statuses?: WorkflowStatus[]
  transitions?: Transition[]
  updated?: string
}
type PageBeanWorkflow = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: Workflow[]
}
type WorkflowProjectIssueTypeUsage = { id?: string }
type WorkflowProjectIssueTypeUsagePage = {
  nextPageToken?: string
  values?: WorkflowProjectIssueTypeUsage[]
}
type WorkflowProjectIssueTypeUsageDTO = {
  issueTypes?: WorkflowProjectIssueTypeUsagePage
  projectId?: string
  workflowId?: string
}
type ProjectUsage = { id?: string }
type ProjectUsagePage = { nextPageToken?: string; values?: ProjectUsage[] }
type WorkflowProjectUsageDTO = { projects?: ProjectUsagePage; workflowId?: string }
type WorkflowSchemeUsage = { id?: string }
type WorkflowSchemeUsagePage = { nextPageToken?: string; values?: WorkflowSchemeUsage[] }
type WorkflowSchemeUsageDTO = { workflowId?: string; workflowSchemes?: WorkflowSchemeUsagePage }
type ProjectAndIssueTypePair = { issueTypeId: string; projectId: string }
type WorkflowReadRequest = {
  projectAndIssueTypes?: ProjectAndIssueTypePair[]
  workflowIds?: string[]
  workflowNames?: string[]
}
type JiraWorkflowStatus = {
  description?: string
  id?: string
  name?: string
  scope?: WorkflowScope
  statusCategory?: 'TODO' | 'IN_PROGRESS' | 'DONE'
  statusReference?: string
}
type JiraWorkflow = {
  created?: string | null
  description?: string
  id?: string
  isEditable?: boolean
  loopedTransitionContainerLayout?: WorkflowLayout
  name?: string
  scope?: WorkflowScope
  startPointLayout?: WorkflowLayout
  statuses?: WorkflowReferenceStatus[]
  taskId?: string | null
  transitions?: WorkflowTransitions[]
  updated?: string | null
  version?: DocumentVersion
}
type WorkflowReadResponse = { statuses?: JiraWorkflowStatus[]; workflows?: JiraWorkflow[] }
type AvailableWorkflowConnectRule = {
  addonKey?: string
  createUrl?: string
  description?: string
  editUrl?: string
  moduleKey?: string
  name?: string
  ruleKey?: string
  ruleType?: 'Condition' | 'Validator' | 'Function' | 'Screen'
  viewUrl?: string
}
type AvailableWorkflowForgeRule = {
  description?: string
  id?: string
  name?: string
  ruleKey?: string
  ruleType?: 'Condition' | 'Validator' | 'Function' | 'Screen'
}
type AvailableWorkflowSystemRule = {
  description: string
  incompatibleRuleKeys: string[]
  isAvailableForInitialTransition: boolean
  isVisible: boolean
  name: string
  ruleKey: string
  ruleType: 'Condition' | 'Validator' | 'Function' | 'Screen'
}
type AvailableWorkflowTriggerTypes = { description?: string; name?: string; type?: string }
type AvailableWorkflowTriggers = {
  availableTypes: AvailableWorkflowTriggerTypes[]
  ruleKey: string
}
type WorkflowCapabilities = {
  connectRules?: AvailableWorkflowConnectRule[]
  editorScope?: 'PROJECT' | 'GLOBAL'
  forgeRules?: AvailableWorkflowForgeRule[]
  projectTypes?: ('software' | 'service_desk' | 'product_discovery' | 'business' | 'unknown')[]
  systemRules?: AvailableWorkflowSystemRule[]
  triggerRules?: AvailableWorkflowTriggers[]
}
type WorkflowCopyRequest = { description?: string; workflowId: string; workflowName: string }
type WorkflowCreateResponse = { statuses?: JiraWorkflowStatus[]; workflows?: JiraWorkflow[] }
type WorkflowStatusUpdate = {
  description?: string
  id?: string
  name: string
  statusCategory: 'TODO' | 'IN_PROGRESS' | 'DONE'
  statusReference: string
}
type StatusLayoutUpdate = {
  approvalConfiguration?: ApprovalConfiguration
  layout?: WorkflowLayout
  properties: { [key: string]: string }
  statusReference: string
}
type ConditionGroupUpdate = {
  conditionGroups?: ConditionGroupUpdate[]
  conditions?: WorkflowRuleConfiguration[]
  operation: 'ANY' | 'ALL'
} | null
type TransitionUpdateDTO = {
  actions?: WorkflowRuleConfiguration[]
  conditions?: ConditionGroupUpdate
  customIssueEventId?: string
  description?: string
  id?: string
  links?: WorkflowTransitionLinks[]
  name?: string
  properties?: { [key: string]: string }
  toStatusReference?: string
  transitionScreen?: WorkflowRuleConfiguration
  triggers?: WorkflowTrigger[]
  type?: 'INITIAL' | 'GLOBAL' | 'DIRECTED'
  validators?: WorkflowRuleConfiguration[]
}
type WorkflowCreate = {
  description?: string
  loopedTransitionContainerLayout?: WorkflowLayout
  name: string
  startPointLayout?: WorkflowLayout
  statuses: StatusLayoutUpdate[]
  transitions: TransitionUpdateDTO[]
}
type WorkflowCreateRequest = {
  scope?: WorkflowScope
  statuses?: WorkflowStatusUpdate[]
  workflows?: WorkflowCreate[]
}
type ValidationOptionsForCreate = { levels?: ('WARNING' | 'ERROR')[] }
type WorkflowCreateValidateRequest = {
  payload: WorkflowCreateRequest
  validationOptions?: ValidationOptionsForCreate
}
type WorkflowElementReference = {
  propertyKey?: string
  ruleId?: string
  statusMappingReference?: ProjectAndIssueTypePair
  statusReference?: string
  transitionId?: string
}
type WorkflowValidationError = {
  additionalDetails?: string
  code?: string
  elementReference?: WorkflowElementReference
  level?: 'WARNING' | 'ERROR'
  message?: string
  type?:
    | 'RULE'
    | 'STATUS'
    | 'STATUS_LAYOUT'
    | 'STATUS_PROPERTY'
    | 'WORKFLOW'
    | 'TRANSITION'
    | 'TRANSITION_PROPERTY'
    | 'SCOPE'
    | 'STATUS_MAPPING'
    | 'TRIGGER'
}
type WorkflowValidationErrorList = { errors?: WorkflowValidationError[] }
type DefaultWorkflowEditorResponse = { value?: 'NEW' | 'LEGACY' }
type WorkflowPreviewRequest = {
  issueTypeIds?: string[]
  projectId: string
  workflowIds?: string[]
  workflowNames?: string[]
}
type WorkflowProjectIdScope = { id?: string } | null
type WorkflowPreviewScope = { project?: WorkflowProjectIdScope; type?: 'PROJECT' | 'GLOBAL' }
type JiraWorkflowPreviewStatus = {
  description?: string
  id?: string
  name?: string
  rawName?: string
  scope?: WorkflowPreviewScope
  statusCategory?: 'TODO' | 'IN_PROGRESS' | 'DONE'
  statusReference?: string
}
type WorkflowPreviewLayout = { x?: number; y?: number }
type ProjectIssueTypeQueryContext = { issueTypes?: string[]; project?: string }
type ApprovalConfigurationPreview = {
  active?: string
  transitionApproved?: string
  transitionRejected?: string
}
type WorkflowPreviewStatus = {
  approvalConfiguration?: ApprovalConfigurationPreview
  deprecated?: boolean
  layout?: WorkflowPreviewLayout
  statusReference?: string
}
type PreviewRuleConfiguration = {
  id?: string
  parameters?: { [key: string]: string }
  ruleKey?: string
} | null
type PreviewConditionGroupConfiguration = {
  conditionGroups?: PreviewConditionGroupConfiguration[]
  conditions?: PreviewRuleConfiguration[]
  operation?: 'ANY' | 'ALL'
} | null
type TransitionLink = { fromPort?: number; fromStatusReference?: string; toPort?: number }
type PreviewTrigger = { id?: string; ruleKey?: string }
type TransitionPreview = {
  actions?: PreviewRuleConfiguration[]
  conditions?: PreviewConditionGroupConfiguration
  customIssueEventId?: string
  description?: string
  id?: string
  links?: TransitionLink[]
  name?: string
  toStatusReference?: string
  transitionScreen?: PreviewRuleConfiguration
  triggers?: PreviewTrigger[]
  type?: 'INITIAL' | 'GLOBAL' | 'DIRECTED'
  validators?: PreviewRuleConfiguration[]
}
type WorkflowDocumentVersionBean = { id?: string; versionNumber?: bigint }
type WorkflowPreview = {
  description?: string
  id?: string
  loopedTransitionContainerLayout?: WorkflowPreviewLayout
  name?: string
  queryContext?: ProjectIssueTypeQueryContext[]
  scope?: WorkflowPreviewScope
  startPointLayout?: WorkflowPreviewLayout
  statuses?: WorkflowPreviewStatus[]
  transitions?: TransitionPreview[]
  version?: WorkflowDocumentVersionBean
}
type WorkflowPreviewResponse = {
  statuses?: JiraWorkflowPreviewStatus[]
  workflows?: WorkflowPreview[]
}
type WorkflowSearchResponse = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  statuses?: JiraWorkflowStatus[]
  total?: bigint
  values?: JiraWorkflow[]
}
type StatusMigration = { newStatusReference: string; oldStatusReference: string }
type StatusMappingDTO = {
  issueTypeId: string
  projectId: string
  statusMigrations: StatusMigration[]
}
type WorkflowUpdate = {
  changeSummary?: string | null
  defaultStatusMappings?: StatusMigration[]
  description?: string
  id: string
  loopedTransitionContainerLayout?: WorkflowLayout
  startPointLayout?: WorkflowLayout
  statusMappings?: StatusMappingDTO[]
  statuses: StatusLayoutUpdate[]
  transitions: TransitionUpdateDTO[]
  version: DocumentVersion
}
type WorkflowUpdateRequest = { statuses?: WorkflowStatusUpdate[]; workflows?: WorkflowUpdate[] }
type WorkflowUpdateResponse = {
  statuses?: JiraWorkflowStatus[]
  taskId?: string | null
  workflows?: JiraWorkflow[]
}
type ValidationOptionsForUpdate = { levels?: ('WARNING' | 'ERROR')[] }
type WorkflowUpdateValidateRequestBean = {
  payload: WorkflowUpdateRequest
  validationOptions?: ValidationOptionsForUpdate
}
type WorkflowScheme = {
  defaultWorkflow?: string
  description?: string
  draft?: boolean
  id?: bigint
  issueTypeMappings?: { [key: string]: string }
  issueTypes?: { [key: string]: IssueTypeDetails }
  lastModified?: string
  lastModifiedUser?: User
  name?: string
  originalDefaultWorkflow?: string
  originalIssueTypeMappings?: { [key: string]: string }
  self?: string
  updateDraftIfNeeded?: boolean
}
type PageBeanWorkflowScheme = {
  isLast?: boolean
  maxResults?: number
  nextPage?: string
  self?: string
  startAt?: bigint
  total?: bigint
  values?: WorkflowScheme[]
}
type WorkflowSchemeAssociations = { projectIds: string[]; workflowScheme: WorkflowScheme }
type ContainerOfWorkflowSchemeAssociations = { values: WorkflowSchemeAssociations[] }
type WorkflowSchemeProjectAssociation = { projectId: string; workflowSchemeId?: string }
type WorkflowAssociationStatusMapping = { newStatusId?: string; oldStatusId?: string }
type MappingsByIssueTypeOverride = {
  issueTypeId?: string
  statusMappings?: WorkflowAssociationStatusMapping[]
}
type WorkflowSchemeProjectSwitchBean = {
  mappingsByIssueTypeOverride?: MappingsByIssueTypeOverride[]
  projectId?: string
  targetSchemeId?: string
}
type WorkflowSchemeReadRequest = {
  projectIds?: (string | null)[] | null
  workflowSchemeIds?: (string | null)[] | null
}
type WorkflowMetadataRestModel = {
  description: string
  id: string
  name: string
  version: DocumentVersion
}
type WorkflowMetadataAndIssueTypeRestModel = {
  issueTypeIds: string[]
  workflow: WorkflowMetadataRestModel
}
type WorkflowSchemeReadResponse = {
  defaultWorkflow?: WorkflowMetadataRestModel
  description?: string | null
  id: string
  name: string
  scope: WorkflowScope
  taskId?: string | null
  version: DocumentVersion
  workflowsForIssueTypes: WorkflowMetadataAndIssueTypeRestModel[]
}
type MappingsByWorkflow = {
  newWorkflowId: string
  oldWorkflowId: string
  statusMappings: WorkflowAssociationStatusMapping[]
}
type WorkflowSchemeAssociation = { issueTypeIds: string[]; workflowId: string }
type WorkflowSchemeUpdateRequest = {
  defaultWorkflowId?: string
  description: string
  id: string
  name: string
  statusMappingsByIssueTypeOverride?: MappingsByIssueTypeOverride[]
  statusMappingsByWorkflows?: MappingsByWorkflow[]
  version: DocumentVersion
  workflowsForIssueTypes?: WorkflowSchemeAssociation[]
}
type WorkflowSchemeUpdateRequiredMappingsRequest = {
  defaultWorkflowId?: string | null
  id: string
  workflowsForIssueTypes: WorkflowSchemeAssociation[]
}
type RequiredMappingByIssueType = { issueTypeId?: string; statusIds?: string[] }
type RequiredMappingByWorkflows = {
  sourceWorkflowId?: string
  statusIds?: string[]
  targetWorkflowId?: string
}
type StatusMetadata = { category?: 'TODO' | 'IN_PROGRESS' | 'DONE'; id?: string; name?: string }
type StatusesPerWorkflow = { initialStatusId?: string; statuses?: string[]; workflowId?: string }
type WorkflowSchemeUpdateRequiredMappingsResponse = {
  statusMappingsByIssueTypes?: RequiredMappingByIssueType[]
  statusMappingsByWorkflows?: RequiredMappingByWorkflows[]
  statuses?: StatusMetadata[]
  statusesPerWorkflow?: StatusesPerWorkflow[]
}
type DefaultWorkflow = { updateDraftIfNeeded?: boolean; workflow: string }
type IssueTypeWorkflowMapping = {
  issueType?: string
  updateDraftIfNeeded?: boolean
  workflow?: string
}
type StatusMapping = { issueTypeId: string; newStatusId: string; statusId: string }
type PublishDraftWorkflowScheme = { statusMappings?: StatusMapping[] }
type IssueTypesWorkflowMapping = {
  defaultMapping?: boolean
  issueTypes?: string[]
  updateDraftIfNeeded?: boolean
  workflow?: string
}
type WorkflowSchemeProjectUsageDTO = { projects?: ProjectUsagePage; workflowSchemeId?: string }
type ChangedWorklog = { properties?: EntityProperty[]; updatedTime?: bigint; worklogId?: bigint }
type ChangedWorklogs = {
  lastPage?: boolean
  nextPage?: string
  self?: string
  since?: bigint
  until?: bigint
  values?: ChangedWorklog[]
}
type OperationMessage = { message: string; statusCode: number }
type ConnectModule = { [key: string]: unknown }
type ConnectModules = { modules: ConnectModule[] }
type ConnectCustomFieldValue = {
  _type:
    | 'StringIssueField'
    | 'NumberIssueField'
    | 'RichTextIssueField'
    | 'SingleSelectIssueField'
    | 'MultiSelectIssueField'
    | 'TextIssueField'
  fieldID: number
  issueID: number
  number?: number
  optionID?: string
  richText?: string
  string?: string
  text?: string
}
type ConnectCustomFieldValues = { updateValueList?: ConnectCustomFieldValue[] }
type EntityPropertyDetails = { entityId: number; key: string; value: string }
type WorkflowRulesSearch = { expand?: string; ruleIds: string[]; workflowEntityId: string }
type WorkflowRulesSearchDetails = {
  invalidRules?: string[]
  validRules?: WorkflowTransitionRules[]
  workflowEntityId?: string
}
type TaskProgress = {
  description?: string
  elapsedRuntime: bigint
  finished?: string
  id: string
  lastUpdate: string
  message?: string
  progress: bigint
  result?: any
  self: string
  started?: string
  status: 'ENQUEUED' | 'RUNNING' | 'COMPLETE' | 'FAILED' | 'CANCEL_REQUESTED' | 'CANCELLED' | 'DEAD'
  submitted?: string
  submittedBy: bigint
}
type ServiceRegistryTier = {
  description?: string | null
  id?: string
  level?: number
  name?: string | null
  nameKey?: string
}
type ServiceRegistry = {
  description?: string | null
  id?: string
  name?: string
  organizationId?: string
  revision?: string
  serviceTier?: ServiceRegistryTier
}
type WorklogCompositeKey = { issueId?: bigint; worklogId?: bigint }
type BulkWorklogKeyRequestBean = { requests?: WorklogCompositeKey[] }
type WorklogKeyResult = { issueId?: bigint; worklogId?: bigint }
type BulkWorklogKeyResponseBean = { worklogs?: WorklogKeyResult[] }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/rest/api/3/agents/bulk/invoke/batch': {
      $post:
        | {
            input: { json: BulkStartAgentSessionsBatchRequest }
            output: BulkAgentSessionsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: BulkStartAgentSessionsBatchRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: BulkStartAgentSessionsBatchRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: BulkStartAgentSessionsBatchRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: BulkStartAgentSessionsBatchRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 429
          }
    }
  } & {
    '/rest/api/3/agents/bulk/invoke/uniform': {
      $post:
        | {
            input: { json: BulkStartUniformAgentSessionsRequest }
            output: BulkAgentSessionsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: BulkStartUniformAgentSessionsRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: BulkStartUniformAgentSessionsRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: BulkStartUniformAgentSessionsRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: BulkStartUniformAgentSessionsRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 429
          }
    }
  } & {
    '/rest/api/3/announcementBanner': {
      $get:
        | { input: {}; output: AnnouncementBannerConfiguration; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorCollection; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorCollection; outputFormat: 'json'; status: 403 }
      $put:
        | {
            input: { json: AnnouncementBannerConfigurationUpdate }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { json: AnnouncementBannerConfigurationUpdate }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: AnnouncementBannerConfigurationUpdate }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: AnnouncementBannerConfigurationUpdate }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/rest/api/3/app/field/context/configuration/list': {
      $post:
        | {
            input: {
              query: {
                id?: unknown
                fieldContextId?: unknown
                issueId?: unknown
                projectKeyOrId?: string
                issueTypeId?: string
                startAt?: unknown
                maxResults?: unknown
              }
            } & { json: ConfigurationsListParameters }
            output: PageBeanBulkContextualConfiguration
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                id?: unknown
                fieldContextId?: unknown
                issueId?: unknown
                projectKeyOrId?: string
                issueTypeId?: string
                startAt?: unknown
                maxResults?: unknown
              }
            } & { json: ConfigurationsListParameters }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                id?: unknown
                fieldContextId?: unknown
                issueId?: unknown
                projectKeyOrId?: string
                issueTypeId?: string
                startAt?: unknown
                maxResults?: unknown
              }
            } & { json: ConfigurationsListParameters }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                id?: unknown
                fieldContextId?: unknown
                issueId?: unknown
                projectKeyOrId?: string
                issueTypeId?: string
                startAt?: unknown
                maxResults?: unknown
              }
            } & { json: ConfigurationsListParameters }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: {
                id?: unknown
                fieldContextId?: unknown
                issueId?: unknown
                projectKeyOrId?: string
                issueTypeId?: string
                startAt?: unknown
                maxResults?: unknown
              }
            } & { json: ConfigurationsListParameters }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/app/field/value': {
      $post:
        | {
            input: { query: { generateChangelog?: string; generateAppEvents?: string } } & {
              json: MultipleCustomFieldValuesUpdateDetails
            }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { query: { generateChangelog?: string; generateAppEvents?: string } } & {
              json: MultipleCustomFieldValuesUpdateDetails
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { generateChangelog?: string; generateAppEvents?: string } } & {
              json: MultipleCustomFieldValuesUpdateDetails
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { generateChangelog?: string; generateAppEvents?: string } } & {
              json: MultipleCustomFieldValuesUpdateDetails
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/app/field/:fieldIdOrKey/context/configuration': {
      $get:
        | {
            input: { param: { fieldIdOrKey: string } } & {
              query: {
                id?: unknown
                fieldContextId?: unknown
                issueId?: unknown
                projectKeyOrId?: string
                issueTypeId?: string
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: PageBeanContextualConfiguration
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fieldIdOrKey: string } } & {
              query: {
                id?: unknown
                fieldContextId?: unknown
                issueId?: unknown
                projectKeyOrId?: string
                issueTypeId?: string
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fieldIdOrKey: string } } & {
              query: {
                id?: unknown
                fieldContextId?: unknown
                issueId?: unknown
                projectKeyOrId?: string
                issueTypeId?: string
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fieldIdOrKey: string } } & {
              query: {
                id?: unknown
                fieldContextId?: unknown
                issueId?: unknown
                projectKeyOrId?: string
                issueTypeId?: string
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fieldIdOrKey: string } } & {
              query: {
                id?: unknown
                fieldContextId?: unknown
                issueId?: unknown
                projectKeyOrId?: string
                issueTypeId?: string
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { fieldIdOrKey: string } } & { json: CustomFieldConfigurations }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fieldIdOrKey: string } } & { json: CustomFieldConfigurations }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fieldIdOrKey: string } } & { json: CustomFieldConfigurations }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fieldIdOrKey: string } } & { json: CustomFieldConfigurations }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fieldIdOrKey: string } } & { json: CustomFieldConfigurations }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/app/field/:fieldIdOrKey/value': {
      $put:
        | {
            input: { param: { fieldIdOrKey: string } } & {
              query: { generateChangelog?: string; generateAppEvents?: string }
            } & { json: CustomFieldValueUpdateDetails }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { fieldIdOrKey: string } } & {
              query: { generateChangelog?: string; generateAppEvents?: string }
            } & { json: CustomFieldValueUpdateDetails }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fieldIdOrKey: string } } & {
              query: { generateChangelog?: string; generateAppEvents?: string }
            } & { json: CustomFieldValueUpdateDetails }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fieldIdOrKey: string } } & {
              query: { generateChangelog?: string; generateAppEvents?: string }
            } & { json: CustomFieldValueUpdateDetails }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/application-properties': {
      $get:
        | {
            input: { query: { key?: string; permissionLevel?: string; keyFilter?: string } }
            output: ApplicationProperty[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { key?: string; permissionLevel?: string; keyFilter?: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { key?: string; permissionLevel?: string; keyFilter?: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/application-properties/advanced-settings': {
      $get:
        | { input: {}; output: ApplicationProperty[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
    }
  } & {
    '/rest/api/3/application-properties/:id': {
      $put:
        | {
            input: { param: { id: string } } & { json: SimpleApplicationPropertyBean }
            output: ApplicationProperty
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: SimpleApplicationPropertyBean }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { json: SimpleApplicationPropertyBean }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { json: SimpleApplicationPropertyBean }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & { json: SimpleApplicationPropertyBean }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/applicationrole': {
      $get:
        | { input: {}; output: ApplicationRole[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
    }
  } & {
    '/rest/api/3/applicationrole/:key': {
      $get:
        | {
            input: { param: { key: string } }
            output: ApplicationRole
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { key: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { key: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { key: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/rest/api/3/attachment/content/:id': {
      $get:
        | {
            input: { param: { id: string } } & { query: { redirect?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { redirect?: string } }
            output: {}
            outputFormat: string
            status: 206
          }
        | {
            input: { param: { id: string } } & { query: { redirect?: string } }
            output: {}
            outputFormat: string
            status: 303
          }
        | {
            input: { param: { id: string } } & { query: { redirect?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { redirect?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { redirect?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: string } } & { query: { redirect?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { id: string } } & { query: { redirect?: string } }
            output: {}
            outputFormat: string
            status: 416
          }
    }
  } & {
    '/rest/api/3/attachment/meta': {
      $get:
        | { input: {}; output: AttachmentSettings; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
    }
  } & {
    '/rest/api/3/attachment/thumbnail/:id': {
      $get:
        | {
            input: { param: { id: string } } & {
              query: {
                redirect?: string
                fallbackToDefault?: string
                width?: unknown
                height?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { id: string } } & {
              query: {
                redirect?: string
                fallbackToDefault?: string
                width?: unknown
                height?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 303
          }
        | {
            input: { param: { id: string } } & {
              query: {
                redirect?: string
                fallbackToDefault?: string
                width?: unknown
                height?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string } } & {
              query: {
                redirect?: string
                fallbackToDefault?: string
                width?: unknown
                height?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: string } } & {
              query: {
                redirect?: string
                fallbackToDefault?: string
                width?: unknown
                height?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: string } } & {
              query: {
                redirect?: string
                fallbackToDefault?: string
                width?: unknown
                height?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/attachment/:id': {
      $delete:
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
      $get:
        | {
            input: { param: { id: string } }
            output: AttachmentMetadata
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/rest/api/3/attachment/:id/expand/human': {
      $get:
        | {
            input: { param: { id: string } }
            output: AttachmentArchiveMetadataReadable
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 409 }
    }
  } & {
    '/rest/api/3/attachment/:id/expand/raw': {
      $get:
        | {
            input: { param: { id: string } }
            output: AttachmentArchiveImpl
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 409 }
    }
  } & {
    '/rest/api/3/auditing/record': {
      $get:
        | {
            input: {
              query: {
                offset?: unknown
                limit?: unknown
                filter?: string
                from?: string
                to?: string
              }
            }
            output: AuditRecords
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                offset?: unknown
                limit?: unknown
                filter?: string
                from?: string
                to?: string
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                offset?: unknown
                limit?: unknown
                filter?: string
                from?: string
                to?: string
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/rest/api/3/avatar/:type/system': {
      $get:
        | {
            input: { param: { type: 'issuetype' | 'project' | 'user' | 'priority' } }
            output: SystemAvatars
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { type: 'issuetype' | 'project' | 'user' | 'priority' } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { type: 'issuetype' | 'project' | 'user' | 'priority' } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/rest/api/3/bulk/issues/delete': {
      $post:
        | {
            input: { json: IssueBulkDeletePayload }
            output: SubmittedBulkOperation
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: IssueBulkDeletePayload }
            output: BulkOperationErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: IssueBulkDeletePayload }
            output: BulkOperationErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: IssueBulkDeletePayload }
            output: BulkOperationErrorResponse
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/rest/api/3/bulk/issues/fields': {
      $get:
        | {
            input: {
              query: {
                issueIdsOrKeys: string
                searchText?: string
                endingBefore?: string
                startingAfter?: string
              }
            }
            output: BulkEditGetFields
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                issueIdsOrKeys: string
                searchText?: string
                endingBefore?: string
                startingAfter?: string
              }
            }
            output: BulkOperationErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                issueIdsOrKeys: string
                searchText?: string
                endingBefore?: string
                startingAfter?: string
              }
            }
            output: BulkOperationErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                issueIdsOrKeys: string
                searchText?: string
                endingBefore?: string
                startingAfter?: string
              }
            }
            output: BulkOperationErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                issueIdsOrKeys: string
                searchText?: string
                endingBefore?: string
                startingAfter?: string
              }
            }
            output: BulkOperationErrorResponse
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: { json: IssueBulkEditPayload }
            output: SubmittedBulkOperation
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: IssueBulkEditPayload }
            output: BulkOperationErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: IssueBulkEditPayload }
            output: BulkOperationErrorResponse
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/rest/api/3/bulk/issues/move': {
      $post:
        | {
            input: { json: IssueBulkMovePayload }
            output: SubmittedBulkOperation
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: IssueBulkMovePayload }
            output: BulkOperationErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: IssueBulkMovePayload }
            output: BulkOperationErrorResponse
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/rest/api/3/bulk/issues/transition': {
      $get:
        | {
            input: {
              query: { issueIdsOrKeys: string; endingBefore?: string; startingAfter?: string }
            }
            output: BulkTransitionGetAvailableTransitions
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { issueIdsOrKeys: string; endingBefore?: string; startingAfter?: string }
            }
            output: BulkOperationErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: { issueIdsOrKeys: string; endingBefore?: string; startingAfter?: string }
            }
            output: BulkOperationErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: { issueIdsOrKeys: string; endingBefore?: string; startingAfter?: string }
            }
            output: BulkOperationErrorResponse
            outputFormat: 'json'
            status: 403
          }
      $post:
        | {
            input: { json: IssueBulkTransitionPayload }
            output: SubmittedBulkOperation
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: IssueBulkTransitionPayload }
            output: BulkOperationErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: IssueBulkTransitionPayload }
            output: BulkOperationErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: IssueBulkTransitionPayload }
            output: BulkOperationErrorResponse
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/rest/api/3/bulk/issues/unwatch': {
      $post:
        | {
            input: { json: IssueBulkWatchOrUnwatchPayload }
            output: SubmittedBulkOperation
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: IssueBulkWatchOrUnwatchPayload }
            output: BulkOperationErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: IssueBulkWatchOrUnwatchPayload }
            output: BulkOperationErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: IssueBulkWatchOrUnwatchPayload }
            output: BulkOperationErrorResponse
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/rest/api/3/bulk/issues/watch': {
      $post:
        | {
            input: { json: IssueBulkWatchOrUnwatchPayload }
            output: SubmittedBulkOperation
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: IssueBulkWatchOrUnwatchPayload }
            output: BulkOperationErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: IssueBulkWatchOrUnwatchPayload }
            output: BulkOperationErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: IssueBulkWatchOrUnwatchPayload }
            output: BulkOperationErrorResponse
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/rest/api/3/bulk/queue/:taskId': {
      $get:
        | {
            input: { param: { taskId: string } }
            output: BulkOperationProgress
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { taskId: string } }
            output: BulkOperationErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { taskId: string } }
            output: BulkOperationErrorResponse
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/rest/api/3/changelog/bulkfetch': {
      $post:
        | {
            input: { json: BulkChangelogRequestBean }
            output: BulkChangelogResponseBean
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: BulkChangelogRequestBean }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/rest/api/3/classification-levels': {
      $get:
        | {
            input: { query: { status?: unknown; orderBy?: 'rank' | '-rank' | '+rank' } }
            output: DataClassificationLevelsBean
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { status?: unknown; orderBy?: 'rank' | '-rank' | '+rank' } }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/rest/api/3/comment/list': {
      $post:
        | {
            input: { query: { expand?: string } } & { json: IssueCommentListRequestBean }
            output: PageBeanComment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { expand?: string } } & { json: IssueCommentListRequestBean }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/rest/api/3/comment/:commentId/properties': {
      $get:
        | {
            input: { param: { commentId: string } }
            output: PropertyKeys
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { commentId: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { commentId: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { commentId: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { commentId: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/rest/api/3/comment/:commentId/properties/:propertyKey': {
      $delete:
        | {
            input: { param: { commentId: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { commentId: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { commentId: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { commentId: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { commentId: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $get:
        | {
            input: { param: { commentId: string; propertyKey: string } }
            output: EntityProperty
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { commentId: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { commentId: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { commentId: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { commentId: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { commentId: string; propertyKey: string } } & { json: any }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { commentId: string; propertyKey: string } } & { json: any }
            output: any
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { commentId: string; propertyKey: string } } & { json: any }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { commentId: string; propertyKey: string } } & { json: any }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { commentId: string; propertyKey: string } } & { json: any }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { commentId: string; propertyKey: string } } & { json: any }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/component': {
      $get:
        | {
            input: {
              query: {
                projectIdsOrKeys?: unknown
                startAt?: unknown
                maxResults?: unknown
                orderBy?:
                  | 'description'
                  | '-description'
                  | '+description'
                  | 'name'
                  | '-name'
                  | '+name'
                query?: string
              }
            }
            output: PageBean2ComponentJsonBean
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                projectIdsOrKeys?: unknown
                startAt?: unknown
                maxResults?: unknown
                orderBy?:
                  | 'description'
                  | '-description'
                  | '+description'
                  | 'name'
                  | '-name'
                  | '+name'
                query?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                projectIdsOrKeys?: unknown
                startAt?: unknown
                maxResults?: unknown
                orderBy?:
                  | 'description'
                  | '-description'
                  | '+description'
                  | 'name'
                  | '-name'
                  | '+name'
                query?: string
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $post:
        | {
            input: { json: ProjectComponent }
            output: ProjectComponent
            outputFormat: 'json'
            status: 201
          }
        | { input: { json: ProjectComponent }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: ProjectComponent }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: ProjectComponent }; output: {}; outputFormat: string; status: 403 }
        | { input: { json: ProjectComponent }; output: {}; outputFormat: string; status: 404 }
        | {
            input: { json: ProjectComponent }
            output: LimitExceededResponseBean
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/rest/api/3/component/:id': {
      $delete:
        | {
            input: { param: { id: string } } & { query: { moveIssuesTo?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string } } & { query: { moveIssuesTo?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { moveIssuesTo?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: string } } & { query: { moveIssuesTo?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $get:
        | {
            input: { param: { id: string } }
            output: ProjectComponent
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
      $put:
        | {
            input: { param: { id: string } } & { json: ProjectComponent }
            output: ProjectComponent
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: ProjectComponent }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string } } & { json: ProjectComponent }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: string } } & { json: ProjectComponent }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: string } } & { json: ProjectComponent }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/component/:id/relatedIssueCounts': {
      $get:
        | {
            input: { param: { id: string } }
            output: ComponentIssuesCount
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/rest/api/3/config/fieldschemes': {
      $get:
        | {
            input: {
              query: {
                projectId?: unknown
                query?: string
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: PageBean2GetFieldAssociationSchemeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                projectId?: unknown
                query?: string
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: ErrorCollections
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                projectId?: unknown
                query?: string
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: any
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                projectId?: unknown
                query?: string
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: any
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                projectId?: unknown
                query?: string
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: any
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: { json: CreateFieldAssociationSchemeRequest }
            output: CreateFieldAssociationSchemeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: CreateFieldAssociationSchemeRequest }
            output: ErrorCollections
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: CreateFieldAssociationSchemeRequest }
            output: any
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: CreateFieldAssociationSchemeRequest }
            output: any
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: CreateFieldAssociationSchemeRequest }
            output: any
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/config/fieldschemes/fields': {
      $delete:
        | {
            input: { json: { [key: string]: RemoveFieldAssociationsRequestItem } }
            output: MinimalFieldSchemeToFieldsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { [key: string]: RemoveFieldAssociationsRequestItem } }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { json: { [key: string]: RemoveFieldAssociationsRequestItem } }
            output: MinimalFieldSchemeToFieldsResponse
            outputFormat: 'json'
            status: 207
          }
        | {
            input: { json: { [key: string]: RemoveFieldAssociationsRequestItem } }
            output: MinimalFieldSchemeToFieldsResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { [key: string]: RemoveFieldAssociationsRequestItem } }
            output: any
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: { [key: string]: RemoveFieldAssociationsRequestItem } }
            output: any
            outputFormat: 'json'
            status: 403
          }
      $put:
        | {
            input: { json: { [key: string]: UpdateFieldAssociationsRequestItem[] } }
            output: FieldSchemeToFieldsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { [key: string]: UpdateFieldAssociationsRequestItem[] } }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { json: { [key: string]: UpdateFieldAssociationsRequestItem[] } }
            output: FieldSchemeToFieldsResponse
            outputFormat: 'json'
            status: 207
          }
        | {
            input: { json: { [key: string]: UpdateFieldAssociationsRequestItem[] } }
            output: FieldSchemeToFieldsResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { [key: string]: UpdateFieldAssociationsRequestItem[] } }
            output: any
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: { [key: string]: UpdateFieldAssociationsRequestItem[] } }
            output: any
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/rest/api/3/config/fieldschemes/fields/parameters': {
      $delete:
        | {
            input: { json: { [key: string]: ParameterRemovalDetails[] } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { json: { [key: string]: ParameterRemovalDetails[] } }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { json: { [key: string]: ParameterRemovalDetails[] } }
            output: RemoveFieldParametersResult
            outputFormat: 'json'
            status: 207
          }
        | {
            input: { json: { [key: string]: ParameterRemovalDetails[] } }
            output: ErrorCollections
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { [key: string]: ParameterRemovalDetails[] } }
            output: any
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: { [key: string]: ParameterRemovalDetails[] } }
            output: any
            outputFormat: 'json'
            status: 403
          }
      $put:
        | {
            input: { json: { [key: string]: UpdateFieldSchemeParametersRequest[] } }
            output: UpdateFieldSchemeParametersResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { [key: string]: UpdateFieldSchemeParametersRequest[] } }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { json: { [key: string]: UpdateFieldSchemeParametersRequest[] } }
            output: UpdateFieldSchemeParametersResponse
            outputFormat: 'json'
            status: 207
          }
        | {
            input: { json: { [key: string]: UpdateFieldSchemeParametersRequest[] } }
            output: UpdateFieldSchemeParametersResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { [key: string]: UpdateFieldSchemeParametersRequest[] } }
            output: any
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: { [key: string]: UpdateFieldSchemeParametersRequest[] } }
            output: any
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/rest/api/3/config/fieldschemes/projects': {
      $get:
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; projectId: unknown } }
            output: PageBean2GetProjectsWithFieldSchemesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; projectId: unknown } }
            output: ErrorCollections
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; projectId: unknown } }
            output: any
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; projectId: unknown } }
            output: any
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; projectId: unknown } }
            output: any
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { json: { [key: string]: FieldSchemeToProjectsRequest } }
            output: FieldSchemeToProjectsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { [key: string]: FieldSchemeToProjectsRequest } }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { json: { [key: string]: FieldSchemeToProjectsRequest } }
            output: FieldSchemeToProjectsResponse
            outputFormat: 'json'
            status: 207
          }
        | {
            input: { json: { [key: string]: FieldSchemeToProjectsRequest } }
            output: FieldSchemeToProjectsResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { [key: string]: FieldSchemeToProjectsRequest } }
            output: any
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: { [key: string]: FieldSchemeToProjectsRequest } }
            output: any
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/rest/api/3/config/fieldschemes/:id': {
      $delete:
        | {
            input: { param: { id: unknown } }
            output: DeleteFieldAssociationSchemeResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: any; outputFormat: 'json'; status: 400 }
        | { input: { param: { id: unknown } }; output: any; outputFormat: 'json'; status: 401 }
        | { input: { param: { id: unknown } }; output: any; outputFormat: 'json'; status: 403 }
        | { input: { param: { id: unknown } }; output: any; outputFormat: 'json'; status: 404 }
        | { input: { param: { id: unknown } }; output: any; outputFormat: 'json'; status: 409 }
      $get:
        | {
            input: { param: { id: unknown } }
            output: GetFieldAssociationSchemeByIdResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: any; outputFormat: 'json'; status: 403 }
        | { input: { param: { id: unknown } }; output: any; outputFormat: 'json'; status: 404 }
      $put:
        | {
            input: { param: { id: unknown } } & { json: UpdateFieldAssociationSchemeRequest }
            output: UpdateFieldAssociationSchemeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { json: UpdateFieldAssociationSchemeRequest }
            output: ErrorCollections
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: UpdateFieldAssociationSchemeRequest }
            output: any
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { json: UpdateFieldAssociationSchemeRequest }
            output: any
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: unknown } } & { json: UpdateFieldAssociationSchemeRequest }
            output: any
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/config/fieldschemes/:id/clone': {
      $post:
        | {
            input: { param: { id: unknown } } & { json: CreateFieldAssociationSchemeRequest }
            output: CreateFieldAssociationSchemeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { json: CreateFieldAssociationSchemeRequest }
            output: ErrorCollections
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: CreateFieldAssociationSchemeRequest }
            output: any
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { json: CreateFieldAssociationSchemeRequest }
            output: any
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: unknown } } & { json: CreateFieldAssociationSchemeRequest }
            output: any
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/config/fieldschemes/:id/fields': {
      $get:
        | {
            input: { param: { id: unknown } } & {
              query: { startAt?: unknown; maxResults?: unknown; fieldId?: unknown }
            }
            output: PageBean2FieldAssociationSchemeFieldSearchResult
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              query: { startAt?: unknown; maxResults?: unknown; fieldId?: unknown }
            }
            output: any
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              query: { startAt?: unknown; maxResults?: unknown; fieldId?: unknown }
            }
            output: any
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: unknown } } & {
              query: { startAt?: unknown; maxResults?: unknown; fieldId?: unknown }
            }
            output: any
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: unknown } } & {
              query: { startAt?: unknown; maxResults?: unknown; fieldId?: unknown }
            }
            output: any
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/config/fieldschemes/:id/fields/:fieldId/parameters': {
      $get:
        | {
            input: { param: { id: unknown; fieldId: string } }
            output: GetFieldAssociationParametersResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown; fieldId: string } }
            output: ErrorCollections
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown; fieldId: string } }
            output: any
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: unknown; fieldId: string } }
            output: any
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/rest/api/3/config/fieldschemes/:id/projects': {
      $get:
        | {
            input: { param: { id: unknown } } & {
              query: {
                startAt?: unknown
                maxResults?: unknown
                projectId?: unknown
                query?: string
              }
            }
            output: PageBean2FieldAssociationSchemeProjectSearchResult
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              query: {
                startAt?: unknown
                maxResults?: unknown
                projectId?: unknown
                query?: string
              }
            }
            output: any
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              query: {
                startAt?: unknown
                maxResults?: unknown
                projectId?: unknown
                query?: string
              }
            }
            output: any
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: unknown } } & {
              query: {
                startAt?: unknown
                maxResults?: unknown
                projectId?: unknown
                query?: string
              }
            }
            output: any
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: unknown } } & {
              query: {
                startAt?: unknown
                maxResults?: unknown
                projectId?: unknown
                query?: string
              }
            }
            output: any
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/configuration': {
      $get:
        | { input: {}; output: Configuration; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
    }
  } & {
    '/rest/api/3/configuration/timetracking': {
      $get:
        | { input: {}; output: TimeTrackingProvider; outputFormat: 'json'; status: 200 }
        | { input: {}; output: any; outputFormat: 'json'; status: 204 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
      $put:
        | { input: { json: TimeTrackingProvider }; output: any; outputFormat: 'json'; status: 204 }
        | { input: { json: TimeTrackingProvider }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: TimeTrackingProvider }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: TimeTrackingProvider }; output: {}; outputFormat: string; status: 403 }
    }
  } & {
    '/rest/api/3/configuration/timetracking/list': {
      $get:
        | { input: {}; output: TimeTrackingProvider[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
    }
  } & {
    '/rest/api/3/configuration/timetracking/options': {
      $get:
        | { input: {}; output: TimeTrackingConfiguration; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
      $put:
        | {
            input: { json: TimeTrackingConfiguration }
            output: TimeTrackingConfiguration
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: TimeTrackingConfiguration }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: TimeTrackingConfiguration }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: TimeTrackingConfiguration }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/rest/api/3/customFieldOption/:id': {
      $get:
        | {
            input: { param: { id: string } }
            output: CustomFieldOption
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/rest/api/3/dashboard': {
      $get:
        | {
            input: {
              query: { filter?: 'my' | 'favourite'; startAt?: unknown; maxResults?: unknown }
            }
            output: PageOfDashboards
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { filter?: 'my' | 'favourite'; startAt?: unknown; maxResults?: unknown }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: { filter?: 'my' | 'favourite'; startAt?: unknown; maxResults?: unknown }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
      $post:
        | {
            input: { query: { extendAdminPermissions?: string } } & { json: DashboardDetails }
            output: Dashboard
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { extendAdminPermissions?: string } } & { json: DashboardDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { extendAdminPermissions?: string } } & { json: DashboardDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/rest/api/3/dashboard/bulk/edit': {
      $put:
        | {
            input: { json: BulkEditShareableEntityRequest }
            output: BulkEditShareableEntityResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: BulkEditShareableEntityRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: BulkEditShareableEntityRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/rest/api/3/dashboard/gadgets': {
      $get:
        | {
            input: {}
            output: AvailableDashboardGadgetsResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: ErrorCollection; outputFormat: 'json'; status: 400 }
        | { input: {}; output: ErrorCollection; outputFormat: 'json'; status: 401 }
    }
  } & {
    '/rest/api/3/dashboard/search': {
      $get:
        | {
            input: {
              query: {
                dashboardName?: string
                accountId?: string
                owner?: string
                groupname?: string
                groupId?: string
                projectId?: unknown
                orderBy?:
                  | 'description'
                  | '-description'
                  | '+description'
                  | 'favorite_count'
                  | '-favorite_count'
                  | '+favorite_count'
                  | 'id'
                  | '-id'
                  | '+id'
                  | 'is_favorite'
                  | '-is_favorite'
                  | '+is_favorite'
                  | 'name'
                  | '-name'
                  | '+name'
                  | 'owner'
                  | '-owner'
                  | '+owner'
                startAt?: unknown
                maxResults?: unknown
                status?: 'active' | 'archived' | 'deleted'
                expand?: string
              }
            }
            output: PageBeanDashboard
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                dashboardName?: string
                accountId?: string
                owner?: string
                groupname?: string
                groupId?: string
                projectId?: unknown
                orderBy?:
                  | 'description'
                  | '-description'
                  | '+description'
                  | 'favorite_count'
                  | '-favorite_count'
                  | '+favorite_count'
                  | 'id'
                  | '-id'
                  | '+id'
                  | 'is_favorite'
                  | '-is_favorite'
                  | '+is_favorite'
                  | 'name'
                  | '-name'
                  | '+name'
                  | 'owner'
                  | '-owner'
                  | '+owner'
                startAt?: unknown
                maxResults?: unknown
                status?: 'active' | 'archived' | 'deleted'
                expand?: string
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                dashboardName?: string
                accountId?: string
                owner?: string
                groupname?: string
                groupId?: string
                projectId?: unknown
                orderBy?:
                  | 'description'
                  | '-description'
                  | '+description'
                  | 'favorite_count'
                  | '-favorite_count'
                  | '+favorite_count'
                  | 'id'
                  | '-id'
                  | '+id'
                  | 'is_favorite'
                  | '-is_favorite'
                  | '+is_favorite'
                  | 'name'
                  | '-name'
                  | '+name'
                  | 'owner'
                  | '-owner'
                  | '+owner'
                startAt?: unknown
                maxResults?: unknown
                status?: 'active' | 'archived' | 'deleted'
                expand?: string
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/rest/api/3/dashboard/:dashboardId/gadget': {
      $get:
        | {
            input: { param: { dashboardId: unknown } } & {
              query: { moduleKey?: unknown; uri?: unknown; gadgetId?: unknown }
            }
            output: DashboardGadgetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dashboardId: unknown } } & {
              query: { moduleKey?: unknown; uri?: unknown; gadgetId?: unknown }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { dashboardId: unknown } } & {
              query: { moduleKey?: unknown; uri?: unknown; gadgetId?: unknown }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: { param: { dashboardId: unknown } } & { json: DashboardGadgetSettings }
            output: DashboardGadget
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dashboardId: unknown } } & { json: DashboardGadgetSettings }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dashboardId: unknown } } & { json: DashboardGadgetSettings }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { dashboardId: unknown } } & { json: DashboardGadgetSettings }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/dashboard/:dashboardId/gadget/:gadgetId': {
      $delete:
        | {
            input: { param: { dashboardId: unknown; gadgetId: unknown } }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { dashboardId: unknown; gadgetId: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { dashboardId: unknown; gadgetId: unknown } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { dashboardId: unknown; gadgetId: unknown } } & {
              json: DashboardGadgetUpdateRequest
            }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { dashboardId: unknown; gadgetId: unknown } } & {
              json: DashboardGadgetUpdateRequest
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dashboardId: unknown; gadgetId: unknown } } & {
              json: DashboardGadgetUpdateRequest
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { dashboardId: unknown; gadgetId: unknown } } & {
              json: DashboardGadgetUpdateRequest
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/dashboard/:dashboardId/items/:itemId/properties': {
      $get:
        | {
            input: { param: { dashboardId: string; itemId: string } }
            output: PropertyKeys
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dashboardId: string; itemId: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dashboardId: string; itemId: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/dashboard/:dashboardId/items/:itemId/properties/:propertyKey': {
      $delete:
        | {
            input: { param: { dashboardId: string; itemId: string; propertyKey: string } }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { dashboardId: string; itemId: string; propertyKey: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dashboardId: string; itemId: string; propertyKey: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dashboardId: string; itemId: string; propertyKey: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dashboardId: string; itemId: string; propertyKey: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { dashboardId: string; itemId: string; propertyKey: string } }
            output: EntityProperty
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dashboardId: string; itemId: string; propertyKey: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dashboardId: string; itemId: string; propertyKey: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { dashboardId: string; itemId: string; propertyKey: string } } & {
              json: any
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dashboardId: string; itemId: string; propertyKey: string } } & {
              json: any
            }
            output: any
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { dashboardId: string; itemId: string; propertyKey: string } } & {
              json: any
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dashboardId: string; itemId: string; propertyKey: string } } & {
              json: any
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dashboardId: string; itemId: string; propertyKey: string } } & {
              json: any
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dashboardId: string; itemId: string; propertyKey: string } } & {
              json: any
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/dashboard/:id': {
      $delete:
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { id: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
      $get:
        | { input: { param: { id: string } }; output: Dashboard; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { id: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
      $put:
        | {
            input: { param: { id: string } } & { query: { extendAdminPermissions?: string } } & {
              json: DashboardDetails
            }
            output: Dashboard
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { extendAdminPermissions?: string } } & {
              json: DashboardDetails
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { extendAdminPermissions?: string } } & {
              json: DashboardDetails
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { extendAdminPermissions?: string } } & {
              json: DashboardDetails
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/dashboard/:id/copy': {
      $post:
        | {
            input: { param: { id: string } } & { query: { extendAdminPermissions?: string } } & {
              json: DashboardDetails
            }
            output: Dashboard
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { extendAdminPermissions?: string } } & {
              json: DashboardDetails
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { extendAdminPermissions?: string } } & {
              json: DashboardDetails
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { extendAdminPermissions?: string } } & {
              json: DashboardDetails
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/data-policy': {
      $get:
        | { input: {}; output: WorkspaceDataPolicy; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorCollection; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorCollection; outputFormat: 'json'; status: 403 }
    }
  } & {
    '/rest/api/3/data-policy/project': {
      $get:
        | {
            input: { query: { ids?: string } }
            output: ProjectDataPolicies
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { ids?: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { ids?: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { ids?: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/rest/api/3/events': {
      $get:
        | { input: {}; output: IssueEvent[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
    }
  } & {
    '/rest/api/3/expression/analyse': {
      $post:
        | {
            input: { query: { check?: 'syntax' | 'type' | 'complexity' } } & {
              json: JiraExpressionForAnalysis
            }
            output: JiraExpressionsAnalysis
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { check?: 'syntax' | 'type' | 'complexity' } } & {
              json: JiraExpressionForAnalysis
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { check?: 'syntax' | 'type' | 'complexity' } } & {
              json: JiraExpressionForAnalysis
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { check?: 'syntax' | 'type' | 'complexity' } } & {
              json: JiraExpressionForAnalysis
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/expression/eval': {
      $post:
        | {
            input: { query: { expand?: string } } & { json: JiraExpressionEvalRequestBean }
            output: JiraExpressionResult
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { expand?: string } } & { json: JiraExpressionEvalRequestBean }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { expand?: string } } & { json: JiraExpressionEvalRequestBean }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { expand?: string } } & { json: JiraExpressionEvalRequestBean }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/expression/evaluate': {
      $post:
        | {
            input: { query: { expand?: string } } & { json: JiraExpressionEvaluateRequestBean }
            output: JExpEvaluateJiraExpressionResultBean
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { expand?: string } } & { json: JiraExpressionEvaluateRequestBean }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { expand?: string } } & { json: JiraExpressionEvaluateRequestBean }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { expand?: string } } & { json: JiraExpressionEvaluateRequestBean }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/field': {
      $get:
        | { input: {}; output: FieldDetails[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
      $post:
        | {
            input: { json: CustomFieldDefinitionJsonBean }
            output: FieldDetails
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: CustomFieldDefinitionJsonBean }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/rest/api/3/field/association': {
      $delete:
        | {
            input: { json: FieldAssociationsRequest }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { json: FieldAssociationsRequest }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: FieldAssociationsRequest }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: FieldAssociationsRequest }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { json: FieldAssociationsRequest }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { json: FieldAssociationsRequest }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: FieldAssociationsRequest }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: FieldAssociationsRequest }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/field/search': {
      $get:
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                type?: unknown
                id?: unknown
                query?: string
                orderBy?:
                  | 'contextsCount'
                  | '-contextsCount'
                  | '+contextsCount'
                  | 'lastUsed'
                  | '-lastUsed'
                  | '+lastUsed'
                  | 'name'
                  | '-name'
                  | '+name'
                  | 'screensCount'
                  | '-screensCount'
                  | '+screensCount'
                  | 'projectsCount'
                  | '-projectsCount'
                  | '+projectsCount'
                expand?: string
                projectIds?: unknown
              }
            }
            output: PageBeanField
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                type?: unknown
                id?: unknown
                query?: string
                orderBy?:
                  | 'contextsCount'
                  | '-contextsCount'
                  | '+contextsCount'
                  | 'lastUsed'
                  | '-lastUsed'
                  | '+lastUsed'
                  | 'name'
                  | '-name'
                  | '+name'
                  | 'screensCount'
                  | '-screensCount'
                  | '+screensCount'
                  | 'projectsCount'
                  | '-projectsCount'
                  | '+projectsCount'
                expand?: string
                projectIds?: unknown
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                type?: unknown
                id?: unknown
                query?: string
                orderBy?:
                  | 'contextsCount'
                  | '-contextsCount'
                  | '+contextsCount'
                  | 'lastUsed'
                  | '-lastUsed'
                  | '+lastUsed'
                  | 'name'
                  | '-name'
                  | '+name'
                  | 'screensCount'
                  | '-screensCount'
                  | '+screensCount'
                  | 'projectsCount'
                  | '-projectsCount'
                  | '+projectsCount'
                expand?: string
                projectIds?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                type?: unknown
                id?: unknown
                query?: string
                orderBy?:
                  | 'contextsCount'
                  | '-contextsCount'
                  | '+contextsCount'
                  | 'lastUsed'
                  | '-lastUsed'
                  | '+lastUsed'
                  | 'name'
                  | '-name'
                  | '+name'
                  | 'screensCount'
                  | '-screensCount'
                  | '+screensCount'
                  | 'projectsCount'
                  | '-projectsCount'
                  | '+projectsCount'
                expand?: string
                projectIds?: unknown
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/rest/api/3/field/search/trashed': {
      $get:
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                id?: unknown
                query?: string
                expand?:
                  | 'name'
                  | '-name'
                  | '+name'
                  | 'trashDate'
                  | '-trashDate'
                  | '+trashDate'
                  | 'plannedDeletionDate'
                  | '-plannedDeletionDate'
                  | '+plannedDeletionDate'
                  | 'projectsCount'
                  | '-projectsCount'
                  | '+projectsCount'
                orderBy?: string
              }
            }
            output: PageBeanField
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                id?: unknown
                query?: string
                expand?:
                  | 'name'
                  | '-name'
                  | '+name'
                  | 'trashDate'
                  | '-trashDate'
                  | '+trashDate'
                  | 'plannedDeletionDate'
                  | '-plannedDeletionDate'
                  | '+plannedDeletionDate'
                  | 'projectsCount'
                  | '-projectsCount'
                  | '+projectsCount'
                orderBy?: string
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                id?: unknown
                query?: string
                expand?:
                  | 'name'
                  | '-name'
                  | '+name'
                  | 'trashDate'
                  | '-trashDate'
                  | '+trashDate'
                  | 'plannedDeletionDate'
                  | '-plannedDeletionDate'
                  | '+plannedDeletionDate'
                  | 'projectsCount'
                  | '-projectsCount'
                  | '+projectsCount'
                orderBy?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                id?: unknown
                query?: string
                expand?:
                  | 'name'
                  | '-name'
                  | '+name'
                  | 'trashDate'
                  | '-trashDate'
                  | '+trashDate'
                  | 'plannedDeletionDate'
                  | '-plannedDeletionDate'
                  | '+plannedDeletionDate'
                  | 'projectsCount'
                  | '-projectsCount'
                  | '+projectsCount'
                orderBy?: string
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/rest/api/3/field/:fieldId': {
      $put:
        | {
            input: { param: { fieldId: string } } & { json: UpdateCustomFieldDetails }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { fieldId: string } } & { json: UpdateCustomFieldDetails }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fieldId: string } } & { json: UpdateCustomFieldDetails }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fieldId: string } } & { json: UpdateCustomFieldDetails }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fieldId: string } } & { json: UpdateCustomFieldDetails }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/field/:fieldId/association/project': {
      $get:
        | {
            input: { param: { fieldId: string } } & {
              query: { startAt?: unknown; maxResults?: unknown }
            }
            output: PageBeanFieldProjectAssociation
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fieldId: string } } & {
              query: { startAt?: unknown; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fieldId: string } } & {
              query: { startAt?: unknown; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fieldId: string } } & {
              query: { startAt?: unknown; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/rest/api/3/field/:fieldId/context': {
      $get:
        | {
            input: { param: { fieldId: string } } & {
              query: {
                isAnyIssueType?: string
                isGlobalContext?: string
                contextId?: unknown
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: PageBeanCustomFieldContext
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fieldId: string } } & {
              query: {
                isAnyIssueType?: string
                isGlobalContext?: string
                contextId?: unknown
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fieldId: string } } & {
              query: {
                isAnyIssueType?: string
                isGlobalContext?: string
                contextId?: unknown
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fieldId: string } } & {
              query: {
                isAnyIssueType?: string
                isGlobalContext?: string
                contextId?: unknown
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $post:
        | {
            input: { param: { fieldId: string } } & { json: CreateCustomFieldContext }
            output: CreateCustomFieldContext
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { fieldId: string } } & { json: CreateCustomFieldContext }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fieldId: string } } & { json: CreateCustomFieldContext }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fieldId: string } } & { json: CreateCustomFieldContext }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { fieldId: string } } & { json: CreateCustomFieldContext }
            output: {}
            outputFormat: string
            status: 409
          }
    }
  } & {
    '/rest/api/3/field/:fieldId/context/defaultValue': {
      $get:
        | {
            input: { param: { fieldId: string } } & {
              query: { contextId?: unknown; startAt?: unknown; maxResults?: unknown }
            }
            output: PageBeanCustomFieldContextDefaultValue
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fieldId: string } } & {
              query: { contextId?: unknown; startAt?: unknown; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fieldId: string } } & {
              query: { contextId?: unknown; startAt?: unknown; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fieldId: string } } & {
              query: { contextId?: unknown; startAt?: unknown; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fieldId: string } } & {
              query: { contextId?: unknown; startAt?: unknown; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { fieldId: string } } & { json: CustomFieldContextDefaultValueUpdate }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { fieldId: string } } & { json: CustomFieldContextDefaultValueUpdate }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fieldId: string } } & { json: CustomFieldContextDefaultValueUpdate }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fieldId: string } } & { json: CustomFieldContextDefaultValueUpdate }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fieldId: string } } & { json: CustomFieldContextDefaultValueUpdate }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/field/:fieldId/context/defaultValues': {
      $get:
        | {
            input: { param: { fieldId: string } } & {
              query: {
                contextId?: unknown
                issueTypeId?: unknown
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: PageBeanContextDefaultValues
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fieldId: string } } & {
              query: {
                contextId?: unknown
                issueTypeId?: unknown
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fieldId: string } } & {
              query: {
                contextId?: unknown
                issueTypeId?: unknown
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fieldId: string } } & {
              query: {
                contextId?: unknown
                issueTypeId?: unknown
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fieldId: string } } & {
              query: {
                contextId?: unknown
                issueTypeId?: unknown
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { fieldId: string } } & { json: CustomFieldContextDefaultValuesUpdate }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { fieldId: string } } & { json: CustomFieldContextDefaultValuesUpdate }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fieldId: string } } & { json: CustomFieldContextDefaultValuesUpdate }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fieldId: string } } & { json: CustomFieldContextDefaultValuesUpdate }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fieldId: string } } & { json: CustomFieldContextDefaultValuesUpdate }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/field/:fieldId/context/issuetypemapping': {
      $get:
        | {
            input: { param: { fieldId: string } } & {
              query: { contextId?: unknown; startAt?: unknown; maxResults?: unknown }
            }
            output: PageBeanIssueTypeToContextMapping
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fieldId: string } } & {
              query: { contextId?: unknown; startAt?: unknown; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fieldId: string } } & {
              query: { contextId?: unknown; startAt?: unknown; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/rest/api/3/field/:fieldId/context/mapping': {
      $post:
        | {
            input: { param: { fieldId: string } } & {
              query: { startAt?: unknown; maxResults?: unknown }
            } & { json: ProjectIssueTypeMappings }
            output: PageBeanContextForProjectAndIssueType
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fieldId: string } } & {
              query: { startAt?: unknown; maxResults?: unknown }
            } & { json: ProjectIssueTypeMappings }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fieldId: string } } & {
              query: { startAt?: unknown; maxResults?: unknown }
            } & { json: ProjectIssueTypeMappings }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fieldId: string } } & {
              query: { startAt?: unknown; maxResults?: unknown }
            } & { json: ProjectIssueTypeMappings }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fieldId: string } } & {
              query: { startAt?: unknown; maxResults?: unknown }
            } & { json: ProjectIssueTypeMappings }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/field/:fieldId/context/projectmapping': {
      $get:
        | {
            input: { param: { fieldId: string } } & {
              query: { contextId?: unknown; startAt?: unknown; maxResults?: unknown }
            }
            output: PageBeanCustomFieldContextProjectMapping
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fieldId: string } } & {
              query: { contextId?: unknown; startAt?: unknown; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fieldId: string } } & {
              query: { contextId?: unknown; startAt?: unknown; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fieldId: string } } & {
              query: { contextId?: unknown; startAt?: unknown; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/field/:fieldId/context/:contextId': {
      $delete:
        | {
            input: { param: { fieldId: string; contextId: unknown } }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { fieldId: string; contextId: unknown } } & {
              json: CustomFieldContextUpdateDetails
            }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & {
              json: CustomFieldContextUpdateDetails
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & {
              json: CustomFieldContextUpdateDetails
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & {
              json: CustomFieldContextUpdateDetails
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & {
              json: CustomFieldContextUpdateDetails
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/field/:fieldId/context/:contextId/issuetype': {
      $put:
        | {
            input: { param: { fieldId: string; contextId: unknown } } & {
              json: AddIssueTypesToContext
            }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & {
              json: AddIssueTypesToContext
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & {
              json: AddIssueTypesToContext
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & {
              json: AddIssueTypesToContext
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & {
              json: AddIssueTypesToContext
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & {
              json: AddIssueTypesToContext
            }
            output: {}
            outputFormat: string
            status: 409
          }
    }
  } & {
    '/rest/api/3/field/:fieldId/context/:contextId/issuetype/remove': {
      $post:
        | {
            input: { param: { fieldId: string; contextId: unknown } } & { json: IssueTypeIds }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & { json: IssueTypeIds }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & { json: IssueTypeIds }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & { json: IssueTypeIds }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & { json: IssueTypeIds }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/field/:fieldId/context/:contextId/option': {
      $get:
        | {
            input: { param: { fieldId: string; contextId: unknown } } & {
              query: {
                optionId?: unknown
                query?: string
                onlyOptions?: string
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: PageBeanCustomFieldContextOption
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & {
              query: {
                optionId?: unknown
                query?: string
                onlyOptions?: string
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & {
              query: {
                optionId?: unknown
                query?: string
                onlyOptions?: string
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & {
              query: {
                optionId?: unknown
                query?: string
                onlyOptions?: string
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & {
              query: {
                optionId?: unknown
                query?: string
                onlyOptions?: string
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $post:
        | {
            input: { param: { fieldId: string; contextId: unknown } } & {
              json: BulkCustomFieldOptionCreateRequest
            }
            output: CustomFieldCreatedContextOptionsList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & {
              json: BulkCustomFieldOptionCreateRequest
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & {
              json: BulkCustomFieldOptionCreateRequest
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & {
              json: BulkCustomFieldOptionCreateRequest
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & {
              json: BulkCustomFieldOptionCreateRequest
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & {
              json: BulkCustomFieldOptionCreateRequest
            }
            output: LimitExceededResponseBean
            outputFormat: 'json'
            status: 422
          }
      $put:
        | {
            input: { param: { fieldId: string; contextId: unknown } } & {
              json: BulkCustomFieldOptionUpdateRequest
            }
            output: CustomFieldUpdatedContextOptionsList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & {
              json: BulkCustomFieldOptionUpdateRequest
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & {
              json: BulkCustomFieldOptionUpdateRequest
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & {
              json: BulkCustomFieldOptionUpdateRequest
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & {
              json: BulkCustomFieldOptionUpdateRequest
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/field/:fieldId/context/:contextId/option/move': {
      $put:
        | {
            input: { param: { fieldId: string; contextId: unknown } } & {
              json: OrderOfCustomFieldOptions
            }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & {
              json: OrderOfCustomFieldOptions
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & {
              json: OrderOfCustomFieldOptions
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & {
              json: OrderOfCustomFieldOptions
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & {
              json: OrderOfCustomFieldOptions
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/field/:fieldId/context/:contextId/option/:optionId': {
      $delete:
        | {
            input: { param: { fieldId: string; contextId: unknown; optionId: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { fieldId: string; contextId: unknown; optionId: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fieldId: string; contextId: unknown; optionId: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fieldId: string; contextId: unknown; optionId: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fieldId: string; contextId: unknown; optionId: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/field/:fieldId/context/:contextId/option/:optionId/issue': {
      $delete:
        | {
            input: { param: { fieldId: string; optionId: unknown; contextId: unknown } } & {
              query: { replaceWith?: unknown; jql?: string }
            }
            output: TaskProgressBeanRemoveOptionFromIssuesResult
            outputFormat: 'json'
            status: 303
          }
        | {
            input: { param: { fieldId: string; optionId: unknown; contextId: unknown } } & {
              query: { replaceWith?: unknown; jql?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fieldId: string; optionId: unknown; contextId: unknown } } & {
              query: { replaceWith?: unknown; jql?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fieldId: string; optionId: unknown; contextId: unknown } } & {
              query: { replaceWith?: unknown; jql?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/field/:fieldId/context/:contextId/project': {
      $put:
        | {
            input: { param: { fieldId: string; contextId: unknown } } & { json: ProjectIds }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & { json: ProjectIds }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & { json: ProjectIds }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & { json: ProjectIds }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & { json: ProjectIds }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/field/:fieldId/context/:contextId/project/remove': {
      $post:
        | {
            input: { param: { fieldId: string; contextId: unknown } } & { json: ProjectIds }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & { json: ProjectIds }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & { json: ProjectIds }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & { json: ProjectIds }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fieldId: string; contextId: unknown } } & { json: ProjectIds }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/field/:fieldId/contexts': {
      $get:
        | {
            input: { param: { fieldId: string } } & {
              query: { startAt?: unknown; maxResults?: unknown }
            }
            output: PageBeanContext
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fieldId: string } } & {
              query: { startAt?: unknown; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fieldId: string } } & {
              query: { startAt?: unknown; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/rest/api/3/field/:fieldId/screens': {
      $get:
        | {
            input: { param: { fieldId: string } } & {
              query: { startAt?: unknown; maxResults?: unknown; expand?: string }
            }
            output: PageBeanScreenWithTab
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fieldId: string } } & {
              query: { startAt?: unknown; maxResults?: unknown; expand?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fieldId: string } } & {
              query: { startAt?: unknown; maxResults?: unknown; expand?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/rest/api/3/field/:fieldKey/option': {
      $get:
        | {
            input: { param: { fieldKey: string } } & {
              query: { startAt?: unknown; maxResults?: unknown }
            }
            output: PageBeanIssueFieldOption
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fieldKey: string } } & {
              query: { startAt?: unknown; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fieldKey: string } } & {
              query: { startAt?: unknown; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 403
          }
      $post:
        | {
            input: { param: { fieldKey: string } } & { json: IssueFieldOptionCreateBean }
            output: IssueFieldOption
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fieldKey: string } } & { json: IssueFieldOptionCreateBean }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fieldKey: string } } & { json: IssueFieldOptionCreateBean }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fieldKey: string } } & { json: IssueFieldOptionCreateBean }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/field/:fieldKey/option/suggestions/edit': {
      $get:
        | {
            input: { param: { fieldKey: string } } & {
              query: { startAt?: unknown; maxResults?: unknown; projectId?: unknown }
            }
            output: PageBeanIssueFieldOption
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fieldKey: string } } & {
              query: { startAt?: unknown; maxResults?: unknown; projectId?: unknown }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fieldKey: string } } & {
              query: { startAt?: unknown; maxResults?: unknown; projectId?: unknown }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/field/:fieldKey/option/suggestions/search': {
      $get:
        | {
            input: { param: { fieldKey: string } } & {
              query: { startAt?: unknown; maxResults?: unknown; projectId?: unknown }
            }
            output: PageBeanIssueFieldOption
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fieldKey: string } } & {
              query: { startAt?: unknown; maxResults?: unknown; projectId?: unknown }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fieldKey: string } } & {
              query: { startAt?: unknown; maxResults?: unknown; projectId?: unknown }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/field/:fieldKey/option/:optionId': {
      $delete:
        | {
            input: { param: { fieldKey: string; optionId: unknown } }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { fieldKey: string; optionId: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fieldKey: string; optionId: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { fieldKey: string; optionId: unknown } }
            output: {}
            outputFormat: string
            status: 409
          }
      $get:
        | {
            input: { param: { fieldKey: string; optionId: unknown } }
            output: IssueFieldOption
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fieldKey: string; optionId: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fieldKey: string; optionId: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fieldKey: string; optionId: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { fieldKey: string; optionId: unknown } } & { json: IssueFieldOption }
            output: IssueFieldOption
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fieldKey: string; optionId: unknown } } & { json: IssueFieldOption }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fieldKey: string; optionId: unknown } } & { json: IssueFieldOption }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fieldKey: string; optionId: unknown } } & { json: IssueFieldOption }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/field/:fieldKey/option/:optionId/issue': {
      $delete:
        | {
            input: { param: { fieldKey: string; optionId: unknown } } & {
              query: {
                replaceWith?: unknown
                jql?: string
                overrideScreenSecurity?: string
                overrideEditableFlag?: string
              }
            }
            output: TaskProgressBeanRemoveOptionFromIssuesResult
            outputFormat: 'json'
            status: 303
          }
        | {
            input: { param: { fieldKey: string; optionId: unknown } } & {
              query: {
                replaceWith?: unknown
                jql?: string
                overrideScreenSecurity?: string
                overrideEditableFlag?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fieldKey: string; optionId: unknown } } & {
              query: {
                replaceWith?: unknown
                jql?: string
                overrideScreenSecurity?: string
                overrideEditableFlag?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fieldKey: string; optionId: unknown } } & {
              query: {
                replaceWith?: unknown
                jql?: string
                overrideScreenSecurity?: string
                overrideEditableFlag?: string
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/field/:id': {
      $delete:
        | {
            input: { param: { id: string } }
            output: TaskProgressBeanObject
            outputFormat: 'json'
            status: 303
          }
        | {
            input: { param: { id: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/rest/api/3/field/:id/restore': {
      $post:
        | { input: { param: { id: string } }; output: any; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { id: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/field/:id/trash': {
      $post:
        | { input: { param: { id: string } }; output: any; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { id: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/fieldconfiguration': {
      $get:
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                id?: unknown
                isDefault?: string
                query?: string
              }
            }
            output: PageBeanFieldConfigurationDetails
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                id?: unknown
                isDefault?: string
                query?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                id?: unknown
                isDefault?: string
                query?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
      $post:
        | {
            input: { json: FieldConfigurationDetails }
            output: FieldConfiguration
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: FieldConfigurationDetails }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: FieldConfigurationDetails }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: FieldConfigurationDetails }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/rest/api/3/fieldconfiguration/:id': {
      $delete:
        | { input: { param: { id: unknown } }; output: any; outputFormat: 'json'; status: 204 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
      $put:
        | {
            input: { param: { id: unknown } } & { json: FieldConfigurationDetails }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { id: unknown } } & { json: FieldConfigurationDetails }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: FieldConfigurationDetails }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { json: FieldConfigurationDetails }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: unknown } } & { json: FieldConfigurationDetails }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/fieldconfiguration/:id/fields': {
      $get:
        | {
            input: { param: { id: unknown } } & {
              query: { startAt?: unknown; maxResults?: unknown }
            }
            output: PageBeanFieldConfigurationItem
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              query: { startAt?: unknown; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & {
              query: { startAt?: unknown; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: unknown } } & {
              query: { startAt?: unknown; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { id: unknown } } & { json: FieldConfigurationItemsDetails }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { id: unknown } } & { json: FieldConfigurationItemsDetails }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: FieldConfigurationItemsDetails }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { json: FieldConfigurationItemsDetails }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: unknown } } & { json: FieldConfigurationItemsDetails }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/fieldconfigurationscheme': {
      $get:
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; id?: unknown } }
            output: PageBeanFieldConfigurationScheme
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; id?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; id?: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; id?: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
      $post:
        | {
            input: { json: UpdateFieldConfigurationSchemeDetails }
            output: FieldConfigurationScheme
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: UpdateFieldConfigurationSchemeDetails }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: UpdateFieldConfigurationSchemeDetails }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: UpdateFieldConfigurationSchemeDetails }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/rest/api/3/fieldconfigurationscheme/mapping': {
      $get:
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                fieldConfigurationSchemeId?: unknown
              }
            }
            output: PageBeanFieldConfigurationIssueTypeItem
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                fieldConfigurationSchemeId?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                fieldConfigurationSchemeId?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                fieldConfigurationSchemeId?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                fieldConfigurationSchemeId?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/fieldconfigurationscheme/project': {
      $get:
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; projectId: unknown } }
            output: PageBeanFieldConfigurationSchemeProjects
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; projectId: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; projectId: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; projectId: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
      $put:
        | {
            input: { json: FieldConfigurationSchemeProjectAssociation }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { json: FieldConfigurationSchemeProjectAssociation }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: FieldConfigurationSchemeProjectAssociation }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: FieldConfigurationSchemeProjectAssociation }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: FieldConfigurationSchemeProjectAssociation }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/fieldconfigurationscheme/:id': {
      $delete:
        | { input: { param: { id: unknown } }; output: any; outputFormat: 'json'; status: 204 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
      $put:
        | {
            input: { param: { id: unknown } } & { json: UpdateFieldConfigurationSchemeDetails }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { id: unknown } } & { json: UpdateFieldConfigurationSchemeDetails }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: UpdateFieldConfigurationSchemeDetails }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { json: UpdateFieldConfigurationSchemeDetails }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: unknown } } & { json: UpdateFieldConfigurationSchemeDetails }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/fieldconfigurationscheme/:id/mapping': {
      $put:
        | {
            input: { param: { id: unknown } } & {
              json: AssociateFieldConfigurationsWithIssueTypesRequest
            }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { id: unknown } } & {
              json: AssociateFieldConfigurationsWithIssueTypesRequest
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              json: AssociateFieldConfigurationsWithIssueTypesRequest
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & {
              json: AssociateFieldConfigurationsWithIssueTypesRequest
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: unknown } } & {
              json: AssociateFieldConfigurationsWithIssueTypesRequest
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/fieldconfigurationscheme/:id/mapping/delete': {
      $post:
        | {
            input: { param: { id: unknown } } & { json: IssueTypeIdsToRemove }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { id: unknown } } & { json: IssueTypeIdsToRemove }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: IssueTypeIdsToRemove }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { json: IssueTypeIdsToRemove }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: unknown } } & { json: IssueTypeIdsToRemove }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/filter': {
      $post:
        | {
            input: { query: { expand?: string; overrideSharePermissions?: string } } & {
              json: Filter
            }
            output: Filter
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { expand?: string; overrideSharePermissions?: string } } & {
              json: Filter
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { expand?: string; overrideSharePermissions?: string } } & {
              json: Filter
            }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/rest/api/3/filter/defaultShareScope': {
      $get:
        | { input: {}; output: DefaultShareScope; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
      $put:
        | {
            input: { json: DefaultShareScope }
            output: DefaultShareScope
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: DefaultShareScope }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: DefaultShareScope }; output: {}; outputFormat: string; status: 401 }
    }
  } & {
    '/rest/api/3/filter/favourite': {
      $get:
        | {
            input: { query: { expand?: string } }
            output: Filter[]
            outputFormat: 'json'
            status: 200
          }
        | { input: { query: { expand?: string } }; output: {}; outputFormat: string; status: 401 }
    }
  } & {
    '/rest/api/3/filter/my': {
      $get:
        | {
            input: { query: { expand?: string; includeFavourites?: string } }
            output: Filter[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { expand?: string; includeFavourites?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/rest/api/3/filter/search': {
      $get:
        | {
            input: {
              query: {
                filterName?: string
                accountId?: string
                owner?: string
                groupname?: string
                groupId?: string
                projectId?: unknown
                id?: unknown
                orderBy?:
                  | 'description'
                  | '-description'
                  | '+description'
                  | 'favourite_count'
                  | '-favourite_count'
                  | '+favourite_count'
                  | 'id'
                  | '-id'
                  | '+id'
                  | 'is_favourite'
                  | '-is_favourite'
                  | '+is_favourite'
                  | 'name'
                  | '-name'
                  | '+name'
                  | 'owner'
                  | '-owner'
                  | '+owner'
                  | 'is_shared'
                  | '-is_shared'
                  | '+is_shared'
                startAt?: unknown
                maxResults?: unknown
                expand?: string
                overrideSharePermissions?: string
                isSubstringMatch?: string
              }
            }
            output: PageBeanFilterDetails
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                filterName?: string
                accountId?: string
                owner?: string
                groupname?: string
                groupId?: string
                projectId?: unknown
                id?: unknown
                orderBy?:
                  | 'description'
                  | '-description'
                  | '+description'
                  | 'favourite_count'
                  | '-favourite_count'
                  | '+favourite_count'
                  | 'id'
                  | '-id'
                  | '+id'
                  | 'is_favourite'
                  | '-is_favourite'
                  | '+is_favourite'
                  | 'name'
                  | '-name'
                  | '+name'
                  | 'owner'
                  | '-owner'
                  | '+owner'
                  | 'is_shared'
                  | '-is_shared'
                  | '+is_shared'
                startAt?: unknown
                maxResults?: unknown
                expand?: string
                overrideSharePermissions?: string
                isSubstringMatch?: string
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                filterName?: string
                accountId?: string
                owner?: string
                groupname?: string
                groupId?: string
                projectId?: unknown
                id?: unknown
                orderBy?:
                  | 'description'
                  | '-description'
                  | '+description'
                  | 'favourite_count'
                  | '-favourite_count'
                  | '+favourite_count'
                  | 'id'
                  | '-id'
                  | '+id'
                  | 'is_favourite'
                  | '-is_favourite'
                  | '+is_favourite'
                  | 'name'
                  | '-name'
                  | '+name'
                  | 'owner'
                  | '-owner'
                  | '+owner'
                  | 'is_shared'
                  | '-is_shared'
                  | '+is_shared'
                startAt?: unknown
                maxResults?: unknown
                expand?: string
                overrideSharePermissions?: string
                isSubstringMatch?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/rest/api/3/filter/:id': {
      $delete:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
      $get:
        | {
            input: { param: { id: unknown } } & {
              query: { expand?: string; overrideSharePermissions?: string }
            }
            output: Filter
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              query: { expand?: string; overrideSharePermissions?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              query: { expand?: string; overrideSharePermissions?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
      $put:
        | {
            input: { param: { id: unknown } } & {
              query: { expand?: string; overrideSharePermissions?: string }
            } & { json: Filter }
            output: Filter
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              query: { expand?: string; overrideSharePermissions?: string }
            } & { json: Filter }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              query: { expand?: string; overrideSharePermissions?: string }
            } & { json: Filter }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/rest/api/3/filter/:id/columns': {
      $delete:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
      $get:
        | {
            input: { param: { id: unknown } }
            output: ColumnItem[]
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
      $put:
        | {
            input: { param: { id: unknown } } & { json: ColumnRequestBody } & {
              form: ColumnRequestBody
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { json: ColumnRequestBody } & {
              form: ColumnRequestBody
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: ColumnRequestBody } & {
              form: ColumnRequestBody
            }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/rest/api/3/filter/:id/favourite': {
      $delete:
        | {
            input: { param: { id: unknown } } & { query: { expand?: string } }
            output: Filter
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { query: { expand?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
      $put:
        | {
            input: { param: { id: unknown } } & { query: { expand?: string } }
            output: Filter
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { query: { expand?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/rest/api/3/filter/:id/owner': {
      $put:
        | {
            input: { param: { id: unknown } } & { json: ChangeFilterOwner }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { id: unknown } } & { json: ChangeFilterOwner }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: ChangeFilterOwner }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: unknown } } & { json: ChangeFilterOwner }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/filter/:id/permission': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: SharePermission[]
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
      $post:
        | {
            input: { param: { id: unknown } } & { json: SharePermissionInputBean }
            output: SharePermission[]
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & { json: SharePermissionInputBean }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: SharePermissionInputBean }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { json: SharePermissionInputBean }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/filter/:id/permission/:permissionId': {
      $delete:
        | {
            input: { param: { id: unknown; permissionId: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: unknown; permissionId: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown; permissionId: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
      $get:
        | {
            input: { param: { id: unknown; permissionId: unknown } }
            output: SharePermission
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown; permissionId: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown; permissionId: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/forge/panel/action/bulk/async': {
      $post:
        | {
            input: { json: ForgePanelProjectPinRequest }
            output: ForgePanelProjectPinAsyncResponse
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: ForgePanelProjectPinRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: ForgePanelProjectPinRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: ForgePanelProjectPinRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/rest/api/3/forge/panel/action/bulk/status': {
      $post:
        | {
            input: { json: ForgePanelProjectPinStatusRequest }
            output: ForgePanelProjectPinStatusResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: ForgePanelProjectPinStatusRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: ForgePanelProjectPinStatusRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: ForgePanelProjectPinStatusRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/rest/api/3/group': {
      $delete:
        | {
            input: {
              query: {
                groupname?: string
                groupId?: string
                swapGroup?: string
                swapGroupId?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              query: {
                groupname?: string
                groupId?: string
                swapGroup?: string
                swapGroupId?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                groupname?: string
                groupId?: string
                swapGroup?: string
                swapGroupId?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                groupname?: string
                groupId?: string
                swapGroup?: string
                swapGroupId?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: {
                groupname?: string
                groupId?: string
                swapGroup?: string
                swapGroupId?: string
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $get:
        | {
            input: { query: { groupname?: string; groupId?: string; expand?: string } }
            output: Group
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { groupname?: string; groupId?: string; expand?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { groupname?: string; groupId?: string; expand?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { groupname?: string; groupId?: string; expand?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { groupname?: string; groupId?: string; expand?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $post:
        | { input: { json: AddGroupBean }; output: Group; outputFormat: 'json'; status: 201 }
        | { input: { json: AddGroupBean }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: AddGroupBean }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: AddGroupBean }; output: {}; outputFormat: string; status: 403 }
    }
  } & {
    '/rest/api/3/group/bulk': {
      $get:
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                groupId?: unknown
                groupName?: unknown
                accessType?: string
                applicationKey?: string
              }
            }
            output: PageBeanGroupDetails
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                groupId?: unknown
                groupName?: unknown
                accessType?: string
                applicationKey?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                groupId?: unknown
                groupName?: unknown
                accessType?: string
                applicationKey?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                groupId?: unknown
                groupName?: unknown
                accessType?: string
                applicationKey?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                groupId?: unknown
                groupName?: unknown
                accessType?: string
                applicationKey?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/rest/api/3/group/member': {
      $get:
        | {
            input: {
              query: {
                groupname?: string
                groupId?: string
                includeInactiveUsers?: string
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: PageBeanUserDetails
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                groupname?: string
                groupId?: string
                includeInactiveUsers?: string
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                groupname?: string
                groupId?: string
                includeInactiveUsers?: string
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                groupname?: string
                groupId?: string
                includeInactiveUsers?: string
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: {
                groupname?: string
                groupId?: string
                includeInactiveUsers?: string
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/group/user': {
      $delete:
        | {
            input: {
              query: { groupname?: string; groupId?: string; username?: string; accountId: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              query: { groupname?: string; groupId?: string; username?: string; accountId: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: { groupname?: string; groupId?: string; username?: string; accountId: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: { groupname?: string; groupId?: string; username?: string; accountId: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: { groupname?: string; groupId?: string; username?: string; accountId: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: {
              query: { groupname?: string; groupId?: string; username?: string; accountId: string }
            }
            output: {}
            outputFormat: string
            status: 429
          }
      $post:
        | {
            input: { query: { groupname?: string; groupId?: string } } & {
              json: UpdateUserToGroupBean
            }
            output: Group
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { groupname?: string; groupId?: string } } & {
              json: UpdateUserToGroupBean
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { groupname?: string; groupId?: string } } & {
              json: UpdateUserToGroupBean
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { groupname?: string; groupId?: string } } & {
              json: UpdateUserToGroupBean
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { groupname?: string; groupId?: string } } & {
              json: UpdateUserToGroupBean
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { query: { groupname?: string; groupId?: string } } & {
              json: UpdateUserToGroupBean
            }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/rest/api/3/groups/picker': {
      $get: {
        input: {
          query: {
            accountId?: string
            query?: string
            exclude?: unknown
            excludeId?: unknown
            maxResults?: unknown
            caseInsensitive?: string
            userName?: string
          }
        }
        output: FoundGroups
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/rest/api/3/groupuserpicker': {
      $get:
        | {
            input: {
              query: {
                query: string
                maxResults?: unknown
                showAvatar?: string
                fieldId?: string
                projectId?: unknown
                issueTypeId?: unknown
                avatarSize?:
                  | 'xsmall'
                  | 'xsmall@2x'
                  | 'xsmall@3x'
                  | 'small'
                  | 'small@2x'
                  | 'small@3x'
                  | 'medium'
                  | 'medium@2x'
                  | 'medium@3x'
                  | 'large'
                  | 'large@2x'
                  | 'large@3x'
                  | 'xlarge'
                  | 'xlarge@2x'
                  | 'xlarge@3x'
                  | 'xxlarge'
                  | 'xxlarge@2x'
                  | 'xxlarge@3x'
                  | 'xxxlarge'
                  | 'xxxlarge@2x'
                  | 'xxxlarge@3x'
                caseInsensitive?: string
                excludeConnectAddons?: string
                includeAiAgents?: string
              }
            }
            output: FoundUsersAndGroups
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                query: string
                maxResults?: unknown
                showAvatar?: string
                fieldId?: string
                projectId?: unknown
                issueTypeId?: unknown
                avatarSize?:
                  | 'xsmall'
                  | 'xsmall@2x'
                  | 'xsmall@3x'
                  | 'small'
                  | 'small@2x'
                  | 'small@3x'
                  | 'medium'
                  | 'medium@2x'
                  | 'medium@3x'
                  | 'large'
                  | 'large@2x'
                  | 'large@3x'
                  | 'xlarge'
                  | 'xlarge@2x'
                  | 'xlarge@3x'
                  | 'xxlarge'
                  | 'xxlarge@2x'
                  | 'xxlarge@3x'
                  | 'xxxlarge'
                  | 'xxxlarge@2x'
                  | 'xxxlarge@3x'
                caseInsensitive?: string
                excludeConnectAddons?: string
                includeAiAgents?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                query: string
                maxResults?: unknown
                showAvatar?: string
                fieldId?: string
                projectId?: unknown
                issueTypeId?: unknown
                avatarSize?:
                  | 'xsmall'
                  | 'xsmall@2x'
                  | 'xsmall@3x'
                  | 'small'
                  | 'small@2x'
                  | 'small@3x'
                  | 'medium'
                  | 'medium@2x'
                  | 'medium@3x'
                  | 'large'
                  | 'large@2x'
                  | 'large@3x'
                  | 'xlarge'
                  | 'xlarge@2x'
                  | 'xlarge@3x'
                  | 'xxlarge'
                  | 'xxlarge@2x'
                  | 'xxlarge@3x'
                  | 'xxxlarge'
                  | 'xxxlarge@2x'
                  | 'xxxlarge@3x'
                caseInsensitive?: string
                excludeConnectAddons?: string
                includeAiAgents?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                query: string
                maxResults?: unknown
                showAvatar?: string
                fieldId?: string
                projectId?: unknown
                issueTypeId?: unknown
                avatarSize?:
                  | 'xsmall'
                  | 'xsmall@2x'
                  | 'xsmall@3x'
                  | 'small'
                  | 'small@2x'
                  | 'small@3x'
                  | 'medium'
                  | 'medium@2x'
                  | 'medium@3x'
                  | 'large'
                  | 'large@2x'
                  | 'large@3x'
                  | 'xlarge'
                  | 'xlarge@2x'
                  | 'xlarge@3x'
                  | 'xxlarge'
                  | 'xxlarge@2x'
                  | 'xxlarge@3x'
                  | 'xxxlarge'
                  | 'xxxlarge@2x'
                  | 'xxxlarge@3x'
                caseInsensitive?: string
                excludeConnectAddons?: string
                includeAiAgents?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: {
                query: string
                maxResults?: unknown
                showAvatar?: string
                fieldId?: string
                projectId?: unknown
                issueTypeId?: unknown
                avatarSize?:
                  | 'xsmall'
                  | 'xsmall@2x'
                  | 'xsmall@3x'
                  | 'small'
                  | 'small@2x'
                  | 'small@3x'
                  | 'medium'
                  | 'medium@2x'
                  | 'medium@3x'
                  | 'large'
                  | 'large@2x'
                  | 'large@3x'
                  | 'xlarge'
                  | 'xlarge@2x'
                  | 'xlarge@3x'
                  | 'xxlarge'
                  | 'xxlarge@2x'
                  | 'xxlarge@3x'
                  | 'xxxlarge'
                  | 'xxxlarge@2x'
                  | 'xxxlarge@3x'
                caseInsensitive?: string
                excludeConnectAddons?: string
                includeAiAgents?: string
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/rest/api/3/instance/license': {
      $get:
        | { input: {}; output: License; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
    }
  } & {
    '/rest/api/3/invalid-jqls-access-log': {
      $get:
        | {
            input: {
              query: { userAccountId?: string; nextPageToken?: string; maxResults?: unknown }
            }
            output: AuditPage
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { userAccountId?: string; nextPageToken?: string; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: { userAccountId?: string; nextPageToken?: string; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: { userAccountId?: string; nextPageToken?: string; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: { userAccountId?: string; nextPageToken?: string; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/issue': {
      $post:
        | {
            input: { query: { updateHistory?: string; preferFieldAssociatedErrors?: string } } & {
              json: IssueUpdateDetails
            }
            output: CreatedIssue
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { updateHistory?: string; preferFieldAssociatedErrors?: string } } & {
              json: IssueUpdateDetails
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { updateHistory?: string; preferFieldAssociatedErrors?: string } } & {
              json: IssueUpdateDetails
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { updateHistory?: string; preferFieldAssociatedErrors?: string } } & {
              json: IssueUpdateDetails
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { updateHistory?: string; preferFieldAssociatedErrors?: string } } & {
              json: IssueUpdateDetails
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/rest/api/3/issue/archive': {
      $post:
        | {
            input: { json: ArchiveIssueAsyncRequest }
            output: string
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: ArchiveIssueAsyncRequest }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: ArchiveIssueAsyncRequest }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: ArchiveIssueAsyncRequest }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: ArchiveIssueAsyncRequest }
            output: {}
            outputFormat: string
            status: 412
          }
      $put:
        | {
            input: { json: IssueArchivalSyncRequest }
            output: IssueArchivalSyncResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: IssueArchivalSyncRequest }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: IssueArchivalSyncRequest }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: IssueArchivalSyncRequest }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: IssueArchivalSyncRequest }
            output: {}
            outputFormat: string
            status: 412
          }
    }
  } & {
    '/rest/api/3/issue/bulk': {
      $post:
        | {
            input: { json: IssuesUpdateBean }
            output: CreatedIssues
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: IssuesUpdateBean }
            output: CreatedIssues
            outputFormat: 'json'
            status: 400
          }
        | { input: { json: IssuesUpdateBean }; output: {}; outputFormat: string; status: 401 }
    }
  } & {
    '/rest/api/3/issue/bulkfetch': {
      $post:
        | {
            input: { json: BulkFetchIssueRequestBean }
            output: BulkIssueResults
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: BulkFetchIssueRequestBean }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: BulkFetchIssueRequestBean }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/rest/api/3/issue/createmeta': {
      $get:
        | {
            input: {
              query: {
                projectIds?: unknown
                projectKeys?: unknown
                issuetypeIds?: unknown
                issuetypeNames?: unknown
                expand?: string
              }
            }
            output: IssueCreateMetadata
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                projectIds?: unknown
                projectKeys?: unknown
                issuetypeIds?: unknown
                issuetypeNames?: unknown
                expand?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/rest/api/3/issue/createmeta/:projectIdOrKey/issuetypes': {
      $get:
        | {
            input: { param: { projectIdOrKey: string } } & {
              query: { startAt?: unknown; maxResults?: unknown }
            }
            output: PageOfCreateMetaIssueTypes
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { projectIdOrKey: string } } & {
              query: { startAt?: unknown; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { projectIdOrKey: string } } & {
              query: { startAt?: unknown; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/rest/api/3/issue/createmeta/:projectIdOrKey/issuetypes/:issueTypeId': {
      $get:
        | {
            input: { param: { projectIdOrKey: string; issueTypeId: string } } & {
              query: { startAt?: unknown; maxResults?: unknown }
            }
            output: PageOfCreateMetaIssueTypeWithField
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { projectIdOrKey: string; issueTypeId: string } } & {
              query: { startAt?: unknown; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { projectIdOrKey: string; issueTypeId: string } } & {
              query: { startAt?: unknown; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/rest/api/3/issue/limit/adf/report': {
      $get:
        | {
            input: { query: { isReturningKeys?: string; fieldType?: unknown } }
            output: IssueLimitReportResponseBean
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { isReturningKeys?: string; fieldType?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { isReturningKeys?: string; fieldType?: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { isReturningKeys?: string; fieldType?: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/rest/api/3/issue/limit/report': {
      $get:
        | {
            input: { query: { isReturningKeys?: string } }
            output: IssueLimitReportResponseBean
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { isReturningKeys?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { isReturningKeys?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/rest/api/3/issue/picker': {
      $get:
        | {
            input: {
              query: {
                query?: string
                currentJQL?: string
                currentIssueKey?: string
                currentProjectId?: string
                showSubTasks?: string
                showSubTaskParent?: string
              }
            }
            output: IssuePickerSuggestions
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                query?: string
                currentJQL?: string
                currentIssueKey?: string
                currentProjectId?: string
                showSubTasks?: string
                showSubTaskParent?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/rest/api/3/issue/properties': {
      $post:
        | { input: { json: IssueEntityProperties }; output: {}; outputFormat: string; status: 303 }
        | {
            input: { json: IssueEntityProperties }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: IssueEntityProperties }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: IssueEntityProperties }
            output: ErrorCollection
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/rest/api/3/issue/properties/multi': {
      $post:
        | {
            input: { json: MultiIssueEntityProperties }
            output: {}
            outputFormat: string
            status: 303
          }
        | {
            input: { json: MultiIssueEntityProperties }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: MultiIssueEntityProperties }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: MultiIssueEntityProperties }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: MultiIssueEntityProperties }
            output: ErrorCollection
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/rest/api/3/issue/properties/:propertyKey': {
      $delete:
        | {
            input: { param: { propertyKey: string } } & { json: IssueFilterForBulkPropertyDelete }
            output: {}
            outputFormat: string
            status: 303
          }
        | {
            input: { param: { propertyKey: string } } & { json: IssueFilterForBulkPropertyDelete }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { propertyKey: string } } & { json: IssueFilterForBulkPropertyDelete }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
      $put:
        | {
            input: { param: { propertyKey: string } } & { json: BulkIssuePropertyUpdateRequest }
            output: {}
            outputFormat: string
            status: 303
          }
        | {
            input: { param: { propertyKey: string } } & { json: BulkIssuePropertyUpdateRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { propertyKey: string } } & { json: BulkIssuePropertyUpdateRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/rest/api/3/issue/unarchive': {
      $put:
        | {
            input: { json: IssueArchivalSyncRequest }
            output: IssueArchivalSyncResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: IssueArchivalSyncRequest }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: IssueArchivalSyncRequest }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: IssueArchivalSyncRequest }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: IssueArchivalSyncRequest }
            output: {}
            outputFormat: string
            status: 412
          }
    }
  } & {
    '/rest/api/3/issue/watching': {
      $post:
        | {
            input: { json: IssueList }
            output: BulkIssueIsWatching
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: IssueList }; output: {}; outputFormat: string; status: 401 }
    }
  } & {
    '/rest/api/3/issue/:issueIdOrKey': {
      $delete:
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: { deleteSubtasks?: 'true' | 'false' }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: { deleteSubtasks?: 'true' | 'false' }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: { deleteSubtasks?: 'true' | 'false' }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: { deleteSubtasks?: 'true' | 'false' }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: { deleteSubtasks?: 'true' | 'false' }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $get:
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: {
                fields?: unknown
                fieldsByKeys?: string
                expand?: string
                properties?: unknown
                updateHistory?: string
                failFast?: string
              }
            }
            output: IssueBean
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: {
                fields?: unknown
                fieldsByKeys?: string
                expand?: string
                properties?: unknown
                updateHistory?: string
                failFast?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: {
                fields?: unknown
                fieldsByKeys?: string
                expand?: string
                properties?: unknown
                updateHistory?: string
                failFast?: string
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: {
                notifyUsers?: string
                overrideScreenSecurity?: string
                overrideEditableFlag?: string
                returnIssue?: string
                expand?: string
              }
            } & { json: IssueUpdateDetails }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: {
                notifyUsers?: string
                overrideScreenSecurity?: string
                overrideEditableFlag?: string
                returnIssue?: string
                expand?: string
              }
            } & { json: IssueUpdateDetails }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: {
                notifyUsers?: string
                overrideScreenSecurity?: string
                overrideEditableFlag?: string
                returnIssue?: string
                expand?: string
              }
            } & { json: IssueUpdateDetails }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: {
                notifyUsers?: string
                overrideScreenSecurity?: string
                overrideEditableFlag?: string
                returnIssue?: string
                expand?: string
              }
            } & { json: IssueUpdateDetails }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: {
                notifyUsers?: string
                overrideScreenSecurity?: string
                overrideEditableFlag?: string
                returnIssue?: string
                expand?: string
              }
            } & { json: IssueUpdateDetails }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: {
                notifyUsers?: string
                overrideScreenSecurity?: string
                overrideEditableFlag?: string
                returnIssue?: string
                expand?: string
              }
            } & { json: IssueUpdateDetails }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: {
                notifyUsers?: string
                overrideScreenSecurity?: string
                overrideEditableFlag?: string
                returnIssue?: string
                expand?: string
              }
            } & { json: IssueUpdateDetails }
            output: {}
            outputFormat: string
            status: 409
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: {
                notifyUsers?: string
                overrideScreenSecurity?: string
                overrideEditableFlag?: string
                returnIssue?: string
                expand?: string
              }
            } & { json: IssueUpdateDetails }
            output: {}
            outputFormat: string
            status: 422
          }
    }
  } & {
    '/rest/api/3/issue/:issueIdOrKey/assignee': {
      $put:
        | {
            input: { param: { issueIdOrKey: string } } & { json: User }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { issueIdOrKey: string } } & { json: User }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueIdOrKey: string } } & { json: User }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { issueIdOrKey: string } } & { json: User }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/issue/:issueIdOrKey/attachments': {
      $post:
        | {
            input: { param: { issueIdOrKey: string } } & { form: MultipartFile[] }
            output: Attachment[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { issueIdOrKey: string } } & { form: MultipartFile[] }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { issueIdOrKey: string } } & { form: MultipartFile[] }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { issueIdOrKey: string } } & { form: MultipartFile[] }
            output: {}
            outputFormat: string
            status: 413
          }
    }
  } & {
    '/rest/api/3/issue/:issueIdOrKey/changelog': {
      $get:
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: { startAt?: unknown; maxResults?: unknown }
            }
            output: PageBeanChangelog
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: { startAt?: unknown; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/issue/:issueIdOrKey/changelog/list': {
      $post:
        | {
            input: { param: { issueIdOrKey: string } } & { json: IssueChangelogIds }
            output: PageOfChangelogs
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { issueIdOrKey: string } } & { json: IssueChangelogIds }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueIdOrKey: string } } & { json: IssueChangelogIds }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/issue/:issueIdOrKey/comment': {
      $get:
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: {
                startAt?: unknown
                maxResults?: unknown
                orderBy?: 'created' | '-created' | '+created'
                expand?: string
              }
            }
            output: PageOfComments
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: {
                startAt?: unknown
                maxResults?: unknown
                orderBy?: 'created' | '-created' | '+created'
                expand?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: {
                startAt?: unknown
                maxResults?: unknown
                orderBy?: 'created' | '-created' | '+created'
                expand?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: {
                startAt?: unknown
                maxResults?: unknown
                orderBy?: 'created' | '-created' | '+created'
                expand?: string
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $post:
        | {
            input: { param: { issueIdOrKey: string } } & { query: { expand?: string } } & {
              json: Comment
            }
            output: Comment
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { issueIdOrKey: string } } & { query: { expand?: string } } & {
              json: Comment
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueIdOrKey: string } } & { query: { expand?: string } } & {
              json: Comment
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string } } & { query: { expand?: string } } & {
              json: Comment
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { issueIdOrKey: string } } & { query: { expand?: string } } & {
              json: Comment
            }
            output: {}
            outputFormat: string
            status: 413
          }
    }
  } & {
    '/rest/api/3/issue/:issueIdOrKey/comment/:id': {
      $delete:
        | {
            input: { param: { issueIdOrKey: string; id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { issueIdOrKey: string; id: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueIdOrKey: string; id: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string; id: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { issueIdOrKey: string; id: string } }
            output: {}
            outputFormat: string
            status: 405
          }
      $get:
        | {
            input: { param: { issueIdOrKey: string; id: string } } & { query: { expand?: string } }
            output: Comment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { issueIdOrKey: string; id: string } } & { query: { expand?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string; id: string } } & { query: { expand?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { issueIdOrKey: string; id: string } } & {
              query: { notifyUsers?: string; overrideEditableFlag?: string; expand?: string }
            } & { json: Comment }
            output: Comment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { issueIdOrKey: string; id: string } } & {
              query: { notifyUsers?: string; overrideEditableFlag?: string; expand?: string }
            } & { json: Comment }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueIdOrKey: string; id: string } } & {
              query: { notifyUsers?: string; overrideEditableFlag?: string; expand?: string }
            } & { json: Comment }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string; id: string } } & {
              query: { notifyUsers?: string; overrideEditableFlag?: string; expand?: string }
            } & { json: Comment }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/issue/:issueIdOrKey/editmeta': {
      $get:
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: { overrideScreenSecurity?: string; overrideEditableFlag?: string }
            }
            output: IssueUpdateMetadata
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: { overrideScreenSecurity?: string; overrideEditableFlag?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: { overrideScreenSecurity?: string; overrideEditableFlag?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: { overrideScreenSecurity?: string; overrideEditableFlag?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/issue/:issueIdOrKey/notify': {
      $post:
        | {
            input: { param: { issueIdOrKey: string } } & { json: Notification }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { issueIdOrKey: string } } & { json: Notification }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueIdOrKey: string } } & { json: Notification }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { issueIdOrKey: string } } & { json: Notification }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/issue/:issueIdOrKey/properties': {
      $get:
        | {
            input: { param: { issueIdOrKey: string } }
            output: PropertyKeys
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { issueIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/issue/:issueIdOrKey/properties/:propertyKey': {
      $delete:
        | {
            input: { param: { issueIdOrKey: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { issueIdOrKey: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $get:
        | {
            input: { param: { issueIdOrKey: string; propertyKey: string } }
            output: EntityProperty
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { issueIdOrKey: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { issueIdOrKey: string; propertyKey: string } } & { json: any }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { issueIdOrKey: string; propertyKey: string } } & { json: any }
            output: any
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { issueIdOrKey: string; propertyKey: string } } & { json: any }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueIdOrKey: string; propertyKey: string } } & { json: any }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string; propertyKey: string } } & { json: any }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { issueIdOrKey: string; propertyKey: string } } & { json: any }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/issue/:issueIdOrKey/remotelink': {
      $delete:
        | {
            input: { param: { issueIdOrKey: string } } & { query: { globalId: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { issueIdOrKey: string } } & { query: { globalId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueIdOrKey: string } } & { query: { globalId: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string } } & { query: { globalId: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { issueIdOrKey: string } } & { query: { globalId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $get:
        | {
            input: { param: { issueIdOrKey: string } } & { query: { globalId?: string } }
            output: RemoteIssueLink[] | RemoteIssueLink
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { issueIdOrKey: string } } & { query: { globalId?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueIdOrKey: string } } & { query: { globalId?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string } } & { query: { globalId?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { issueIdOrKey: string } } & { query: { globalId?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { issueIdOrKey: string } } & { query: { globalId?: string } }
            output: {}
            outputFormat: string
            status: 413
          }
      $post:
        | {
            input: { param: { issueIdOrKey: string } } & { json: RemoteIssueLinkRequest }
            output: RemoteIssueLinkIdentifies
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { issueIdOrKey: string } } & { json: RemoteIssueLinkRequest }
            output: RemoteIssueLinkIdentifies
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { issueIdOrKey: string } } & { json: RemoteIssueLinkRequest }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueIdOrKey: string } } & { json: RemoteIssueLinkRequest }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string } } & { json: RemoteIssueLinkRequest }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { issueIdOrKey: string } } & { json: RemoteIssueLinkRequest }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/issue/:issueIdOrKey/remotelink/:linkId': {
      $delete:
        | {
            input: { param: { issueIdOrKey: string; linkId: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { issueIdOrKey: string; linkId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueIdOrKey: string; linkId: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string; linkId: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { issueIdOrKey: string; linkId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $get:
        | {
            input: { param: { issueIdOrKey: string; linkId: string } }
            output: RemoteIssueLink
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { issueIdOrKey: string; linkId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueIdOrKey: string; linkId: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string; linkId: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { issueIdOrKey: string; linkId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { issueIdOrKey: string; linkId: string } } & {
              json: RemoteIssueLinkRequest
            }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { issueIdOrKey: string; linkId: string } } & {
              json: RemoteIssueLinkRequest
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueIdOrKey: string; linkId: string } } & {
              json: RemoteIssueLinkRequest
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string; linkId: string } } & {
              json: RemoteIssueLinkRequest
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { issueIdOrKey: string; linkId: string } } & {
              json: RemoteIssueLinkRequest
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/issue/:issueIdOrKey/transitions': {
      $get:
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: {
                expand?: string
                transitionId?: string
                skipRemoteOnlyCondition?: string
                includeUnavailableTransitions?: string
                sortByOpsBarAndStatus?: string
              }
            }
            output: Transitions
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: {
                expand?: string
                transitionId?: string
                skipRemoteOnlyCondition?: string
                includeUnavailableTransitions?: string
                sortByOpsBarAndStatus?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: {
                expand?: string
                transitionId?: string
                skipRemoteOnlyCondition?: string
                includeUnavailableTransitions?: string
                sortByOpsBarAndStatus?: string
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $post:
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: { preferFieldAssociatedErrors?: string }
            } & { json: IssueUpdateDetails }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: { preferFieldAssociatedErrors?: string }
            } & { json: IssueUpdateDetails }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: { preferFieldAssociatedErrors?: string }
            } & { json: IssueUpdateDetails }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: { preferFieldAssociatedErrors?: string }
            } & { json: IssueUpdateDetails }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: { preferFieldAssociatedErrors?: string }
            } & { json: IssueUpdateDetails }
            output: {}
            outputFormat: string
            status: 409
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: { preferFieldAssociatedErrors?: string }
            } & { json: IssueUpdateDetails }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: { preferFieldAssociatedErrors?: string }
            } & { json: IssueUpdateDetails }
            output: {}
            outputFormat: string
            status: 422
          }
    }
  } & {
    '/rest/api/3/issue/:issueIdOrKey/votes': {
      $delete:
        | {
            input: { param: { issueIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { issueIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $get:
        | {
            input: { param: { issueIdOrKey: string } }
            output: Votes
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { issueIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $post:
        | {
            input: { param: { issueIdOrKey: string } }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { issueIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { issueIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 413
          }
    }
  } & {
    '/rest/api/3/issue/:issueIdOrKey/watchers': {
      $delete:
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: { username?: string; accountId?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: { username?: string; accountId?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: { username?: string; accountId?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: { username?: string; accountId?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: { username?: string; accountId?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $get:
        | {
            input: { param: { issueIdOrKey: string } }
            output: Watchers
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { issueIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $post:
        | {
            input: { param: { issueIdOrKey: string } } & { json: string }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { issueIdOrKey: string } } & { json: string }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueIdOrKey: string } } & { json: string }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string } } & { json: string }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { issueIdOrKey: string } } & { json: string }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/issue/:issueIdOrKey/worklog': {
      $delete:
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: { adjustEstimate?: 'leave' | 'auto'; overrideEditableFlag?: string }
            } & { json: WorklogIdsRequestBean }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: { adjustEstimate?: 'leave' | 'auto'; overrideEditableFlag?: string }
            } & { json: WorklogIdsRequestBean }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: { adjustEstimate?: 'leave' | 'auto'; overrideEditableFlag?: string }
            } & { json: WorklogIdsRequestBean }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: { adjustEstimate?: 'leave' | 'auto'; overrideEditableFlag?: string }
            } & { json: WorklogIdsRequestBean }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: { adjustEstimate?: 'leave' | 'auto'; overrideEditableFlag?: string }
            } & { json: WorklogIdsRequestBean }
            output: {}
            outputFormat: string
            status: 404
          }
      $get:
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: {
                startAt?: unknown
                maxResults?: unknown
                startedAfter?: unknown
                startedBefore?: unknown
                expand?: string
              }
            }
            output: PageOfWorklogs
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: {
                startAt?: unknown
                maxResults?: unknown
                startedAfter?: unknown
                startedBefore?: unknown
                expand?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: {
                startAt?: unknown
                maxResults?: unknown
                startedAfter?: unknown
                startedBefore?: unknown
                expand?: string
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $post:
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: {
                notifyUsers?: string
                adjustEstimate?: 'new' | 'leave' | 'manual' | 'auto'
                newEstimate?: string
                reduceBy?: string
                expand?: string
                overrideEditableFlag?: string
              }
            } & { json: Worklog }
            output: Worklog
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: {
                notifyUsers?: string
                adjustEstimate?: 'new' | 'leave' | 'manual' | 'auto'
                newEstimate?: string
                reduceBy?: string
                expand?: string
                overrideEditableFlag?: string
              }
            } & { json: Worklog }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: {
                notifyUsers?: string
                adjustEstimate?: 'new' | 'leave' | 'manual' | 'auto'
                newEstimate?: string
                reduceBy?: string
                expand?: string
                overrideEditableFlag?: string
              }
            } & { json: Worklog }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: {
                notifyUsers?: string
                adjustEstimate?: 'new' | 'leave' | 'manual' | 'auto'
                newEstimate?: string
                reduceBy?: string
                expand?: string
                overrideEditableFlag?: string
              }
            } & { json: Worklog }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: {
                notifyUsers?: string
                adjustEstimate?: 'new' | 'leave' | 'manual' | 'auto'
                newEstimate?: string
                reduceBy?: string
                expand?: string
                overrideEditableFlag?: string
              }
            } & { json: Worklog }
            output: {}
            outputFormat: string
            status: 413
          }
    }
  } & {
    '/rest/api/3/issue/:issueIdOrKey/worklog/move': {
      $post:
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: { adjustEstimate?: 'leave' | 'auto'; overrideEditableFlag?: string }
            } & { json: WorklogsMoveRequestBean }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: { adjustEstimate?: 'leave' | 'auto'; overrideEditableFlag?: string }
            } & { json: WorklogsMoveRequestBean }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: { adjustEstimate?: 'leave' | 'auto'; overrideEditableFlag?: string }
            } & { json: WorklogsMoveRequestBean }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: { adjustEstimate?: 'leave' | 'auto'; overrideEditableFlag?: string }
            } & { json: WorklogsMoveRequestBean }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string } } & {
              query: { adjustEstimate?: 'leave' | 'auto'; overrideEditableFlag?: string }
            } & { json: WorklogsMoveRequestBean }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/issue/:issueIdOrKey/worklog/:id': {
      $delete:
        | {
            input: { param: { issueIdOrKey: string; id: string } } & {
              query: {
                notifyUsers?: string
                adjustEstimate?: 'new' | 'leave' | 'manual' | 'auto'
                newEstimate?: string
                increaseBy?: string
                overrideEditableFlag?: string
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { issueIdOrKey: string; id: string } } & {
              query: {
                notifyUsers?: string
                adjustEstimate?: 'new' | 'leave' | 'manual' | 'auto'
                newEstimate?: string
                increaseBy?: string
                overrideEditableFlag?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueIdOrKey: string; id: string } } & {
              query: {
                notifyUsers?: string
                adjustEstimate?: 'new' | 'leave' | 'manual' | 'auto'
                newEstimate?: string
                increaseBy?: string
                overrideEditableFlag?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string; id: string } } & {
              query: {
                notifyUsers?: string
                adjustEstimate?: 'new' | 'leave' | 'manual' | 'auto'
                newEstimate?: string
                increaseBy?: string
                overrideEditableFlag?: string
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $get:
        | {
            input: { param: { issueIdOrKey: string; id: string } } & { query: { expand?: string } }
            output: Worklog
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { issueIdOrKey: string; id: string } } & { query: { expand?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string; id: string } } & { query: { expand?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { issueIdOrKey: string; id: string } } & {
              query: {
                notifyUsers?: string
                adjustEstimate?: 'new' | 'leave' | 'manual' | 'auto'
                newEstimate?: string
                expand?: string
                overrideEditableFlag?: string
              }
            } & { json: Worklog }
            output: Worklog
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { issueIdOrKey: string; id: string } } & {
              query: {
                notifyUsers?: string
                adjustEstimate?: 'new' | 'leave' | 'manual' | 'auto'
                newEstimate?: string
                expand?: string
                overrideEditableFlag?: string
              }
            } & { json: Worklog }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueIdOrKey: string; id: string } } & {
              query: {
                notifyUsers?: string
                adjustEstimate?: 'new' | 'leave' | 'manual' | 'auto'
                newEstimate?: string
                expand?: string
                overrideEditableFlag?: string
              }
            } & { json: Worklog }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string; id: string } } & {
              query: {
                notifyUsers?: string
                adjustEstimate?: 'new' | 'leave' | 'manual' | 'auto'
                newEstimate?: string
                expand?: string
                overrideEditableFlag?: string
              }
            } & { json: Worklog }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/issue/:issueIdOrKey/worklog/:worklogId/properties': {
      $get:
        | {
            input: { param: { issueIdOrKey: string; worklogId: string } }
            output: PropertyKeys
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { issueIdOrKey: string; worklogId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueIdOrKey: string; worklogId: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string; worklogId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/issue/:issueIdOrKey/worklog/:worklogId/properties/:propertyKey': {
      $delete:
        | {
            input: { param: { issueIdOrKey: string; worklogId: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { issueIdOrKey: string; worklogId: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueIdOrKey: string; worklogId: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string; worklogId: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { issueIdOrKey: string; worklogId: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $get:
        | {
            input: { param: { issueIdOrKey: string; worklogId: string; propertyKey: string } }
            output: EntityProperty
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { issueIdOrKey: string; worklogId: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueIdOrKey: string; worklogId: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string; worklogId: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { issueIdOrKey: string; worklogId: string; propertyKey: string } } & {
              json: any
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { issueIdOrKey: string; worklogId: string; propertyKey: string } } & {
              json: any
            }
            output: any
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { issueIdOrKey: string; worklogId: string; propertyKey: string } } & {
              json: any
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueIdOrKey: string; worklogId: string; propertyKey: string } } & {
              json: any
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueIdOrKey: string; worklogId: string; propertyKey: string } } & {
              json: any
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { issueIdOrKey: string; worklogId: string; propertyKey: string } } & {
              json: any
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/issueLink': {
      $post:
        | {
            input: { json: LinkIssueRequestJsonBean }
            output: any
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: LinkIssueRequestJsonBean }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: LinkIssueRequestJsonBean }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: LinkIssueRequestJsonBean }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { json: LinkIssueRequestJsonBean }
            output: {}
            outputFormat: string
            status: 413
          }
    }
  } & {
    '/rest/api/3/issueLink/:linkId': {
      $delete:
        | { input: { param: { linkId: string } }; output: {}; outputFormat: string; status: 200 }
        | { input: { param: { linkId: string } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { linkId: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { linkId: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { linkId: string } }; output: {}; outputFormat: string; status: 404 }
      $get:
        | {
            input: { param: { linkId: string } }
            output: IssueLink
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { linkId: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { linkId: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { linkId: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/rest/api/3/issueLinkType': {
      $get:
        | { input: {}; output: IssueLinkTypes; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 404 }
      $post:
        | {
            input: { json: IssueLinkType }
            output: IssueLinkType
            outputFormat: 'json'
            status: 201
          }
        | { input: { json: IssueLinkType }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: IssueLinkType }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: IssueLinkType }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/rest/api/3/issueLinkType/:issueLinkTypeId': {
      $delete:
        | {
            input: { param: { issueLinkTypeId: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { issueLinkTypeId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueLinkTypeId: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueLinkTypeId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $get:
        | {
            input: { param: { issueLinkTypeId: string } }
            output: IssueLinkType
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { issueLinkTypeId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueLinkTypeId: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueLinkTypeId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { issueLinkTypeId: string } } & { json: IssueLinkType }
            output: IssueLinkType
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { issueLinkTypeId: string } } & { json: IssueLinkType }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueLinkTypeId: string } } & { json: IssueLinkType }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueLinkTypeId: string } } & { json: IssueLinkType }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/issues/archive/export': {
      $put:
        | {
            input: { json: ArchivedIssuesFilterRequest }
            output: ExportArchivedIssuesTaskProgressResponse
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: ArchivedIssuesFilterRequest }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: ArchivedIssuesFilterRequest }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: ArchivedIssuesFilterRequest }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: ArchivedIssuesFilterRequest }
            output: {}
            outputFormat: string
            status: 412
          }
    }
  } & {
    '/rest/api/3/issuesecurityschemes': {
      $get:
        | { input: {}; output: SecuritySchemes; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
      $post:
        | {
            input: { json: CreateIssueSecuritySchemeDetails }
            output: SecuritySchemeId
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: CreateIssueSecuritySchemeDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: CreateIssueSecuritySchemeDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: CreateIssueSecuritySchemeDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: CreateIssueSecuritySchemeDetails }
            output: LimitExceededResponseBean
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/rest/api/3/issuesecurityschemes/level': {
      $get:
        | {
            input: {
              query: {
                startAt?: string
                maxResults?: string
                id?: unknown
                schemeId?: unknown
                onlyDefault?: string
              }
            }
            output: PageBeanSecurityLevel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                startAt?: string
                maxResults?: string
                id?: unknown
                schemeId?: unknown
                onlyDefault?: string
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                startAt?: string
                maxResults?: string
                id?: unknown
                schemeId?: unknown
                onlyDefault?: string
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                startAt?: string
                maxResults?: string
                id?: unknown
                schemeId?: unknown
                onlyDefault?: string
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/rest/api/3/issuesecurityschemes/level/default': {
      $put:
        | {
            input: { json: SetDefaultLevelsRequest }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { json: SetDefaultLevelsRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: SetDefaultLevelsRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: SetDefaultLevelsRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: SetDefaultLevelsRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/issuesecurityschemes/level/member': {
      $get:
        | {
            input: {
              query: {
                startAt?: string
                maxResults?: string
                id?: unknown
                schemeId?: unknown
                levelId?: unknown
                expand?: string
              }
            }
            output: PageBeanSecurityLevelMember
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                startAt?: string
                maxResults?: string
                id?: unknown
                schemeId?: unknown
                levelId?: unknown
                expand?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                startAt?: string
                maxResults?: string
                id?: unknown
                schemeId?: unknown
                levelId?: unknown
                expand?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                startAt?: string
                maxResults?: string
                id?: unknown
                schemeId?: unknown
                levelId?: unknown
                expand?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/rest/api/3/issuesecurityschemes/project': {
      $get:
        | {
            input: {
              query: {
                startAt?: string
                maxResults?: string
                issueSecuritySchemeId?: unknown
                projectId?: unknown
              }
            }
            output: PageBeanIssueSecuritySchemeToProjectMapping
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                startAt?: string
                maxResults?: string
                issueSecuritySchemeId?: unknown
                projectId?: unknown
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                startAt?: string
                maxResults?: string
                issueSecuritySchemeId?: unknown
                projectId?: unknown
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                startAt?: string
                maxResults?: string
                issueSecuritySchemeId?: unknown
                projectId?: unknown
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
      $put:
        | {
            input: { json: AssociateSecuritySchemeWithProjectDetails }
            output: TaskProgressBeanObject
            outputFormat: 'json'
            status: 303
          }
        | {
            input: { json: AssociateSecuritySchemeWithProjectDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: AssociateSecuritySchemeWithProjectDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: AssociateSecuritySchemeWithProjectDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: AssociateSecuritySchemeWithProjectDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: AssociateSecuritySchemeWithProjectDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/rest/api/3/issuesecurityschemes/search': {
      $get:
        | {
            input: {
              query: { startAt?: string; maxResults?: string; id?: unknown; projectId?: unknown }
            }
            output: PageBeanSecuritySchemeWithProjects
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { startAt?: string; maxResults?: string; id?: unknown; projectId?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: { startAt?: string; maxResults?: string; id?: unknown; projectId?: unknown }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: { startAt?: string; maxResults?: string; id?: unknown; projectId?: unknown }
            }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/rest/api/3/issuesecurityschemes/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: SecurityScheme
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 403 }
      $put:
        | {
            input: { param: { id: string } } & { json: UpdateIssueSecuritySchemeRequestBean }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { id: string } } & { json: UpdateIssueSecuritySchemeRequestBean }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { json: UpdateIssueSecuritySchemeRequestBean }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { json: UpdateIssueSecuritySchemeRequestBean }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & { json: UpdateIssueSecuritySchemeRequestBean }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/issuesecurityschemes/:issueSecuritySchemeId/members': {
      $get:
        | {
            input: { param: { issueSecuritySchemeId: unknown } } & {
              query: {
                startAt?: unknown
                maxResults?: unknown
                issueSecurityLevelId?: unknown
                expand?: string
              }
            }
            output: PageBeanIssueSecurityLevelMember
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { issueSecuritySchemeId: unknown } } & {
              query: {
                startAt?: unknown
                maxResults?: unknown
                issueSecurityLevelId?: unknown
                expand?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueSecuritySchemeId: unknown } } & {
              query: {
                startAt?: unknown
                maxResults?: unknown
                issueSecurityLevelId?: unknown
                expand?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueSecuritySchemeId: unknown } } & {
              query: {
                startAt?: unknown
                maxResults?: unknown
                issueSecurityLevelId?: unknown
                expand?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { issueSecuritySchemeId: unknown } } & {
              query: {
                startAt?: unknown
                maxResults?: unknown
                issueSecurityLevelId?: unknown
                expand?: string
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/issuesecurityschemes/:schemeId': {
      $delete:
        | { input: { param: { schemeId: string } }; output: any; outputFormat: 'json'; status: 204 }
        | {
            input: { param: { schemeId: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { schemeId: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { schemeId: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { schemeId: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/issuesecurityschemes/:schemeId/level': {
      $put:
        | {
            input: { param: { schemeId: string } } & { json: AddSecuritySchemeLevelsRequestBean }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { schemeId: string } } & { json: AddSecuritySchemeLevelsRequestBean }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { schemeId: string } } & { json: AddSecuritySchemeLevelsRequestBean }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { schemeId: string } } & { json: AddSecuritySchemeLevelsRequestBean }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { schemeId: string } } & { json: AddSecuritySchemeLevelsRequestBean }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { schemeId: string } } & { json: AddSecuritySchemeLevelsRequestBean }
            output: LimitExceededResponseBean
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/rest/api/3/issuesecurityschemes/:schemeId/level/:levelId': {
      $delete:
        | {
            input: { param: { schemeId: string; levelId: string } } & {
              query: { replaceWith?: string }
            }
            output: TaskProgressBeanObject
            outputFormat: 'json'
            status: 303
          }
        | {
            input: { param: { schemeId: string; levelId: string } } & {
              query: { replaceWith?: string }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { schemeId: string; levelId: string } } & {
              query: { replaceWith?: string }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { schemeId: string; levelId: string } } & {
              query: { replaceWith?: string }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { schemeId: string; levelId: string } } & {
              query: { replaceWith?: string }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { schemeId: string; levelId: string } } & {
              query: { replaceWith?: string }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 409
          }
      $put:
        | {
            input: { param: { schemeId: string; levelId: string } } & {
              json: UpdateIssueSecurityLevelDetails
            }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { schemeId: string; levelId: string } } & {
              json: UpdateIssueSecurityLevelDetails
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { schemeId: string; levelId: string } } & {
              json: UpdateIssueSecurityLevelDetails
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { schemeId: string; levelId: string } } & {
              json: UpdateIssueSecurityLevelDetails
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { schemeId: string; levelId: string } } & {
              json: UpdateIssueSecurityLevelDetails
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/issuesecurityschemes/:schemeId/level/:levelId/member': {
      $put:
        | {
            input: { param: { schemeId: string; levelId: string } } & {
              json: SecuritySchemeMembersRequest
            }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { schemeId: string; levelId: string } } & {
              json: SecuritySchemeMembersRequest
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { schemeId: string; levelId: string } } & {
              json: SecuritySchemeMembersRequest
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { schemeId: string; levelId: string } } & {
              json: SecuritySchemeMembersRequest
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { schemeId: string; levelId: string } } & {
              json: SecuritySchemeMembersRequest
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/issuesecurityschemes/:schemeId/level/:levelId/member/:memberId': {
      $delete:
        | {
            input: { param: { schemeId: string; levelId: string; memberId: string } }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { schemeId: string; levelId: string; memberId: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { schemeId: string; levelId: string; memberId: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { schemeId: string; levelId: string; memberId: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { schemeId: string; levelId: string; memberId: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/issuetype': {
      $get: { input: {}; output: IssueTypeDetails[]; outputFormat: 'json'; status: 200 }
      $post:
        | {
            input: { json: IssueTypeCreateBean }
            output: IssueTypeDetails
            outputFormat: 'json'
            status: 201
          }
        | { input: { json: IssueTypeCreateBean }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: IssueTypeCreateBean }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: IssueTypeCreateBean }; output: {}; outputFormat: string; status: 403 }
        | { input: { json: IssueTypeCreateBean }; output: {}; outputFormat: string; status: 409 }
    }
  } & {
    '/rest/api/3/issuetype/project': {
      $get:
        | {
            input: { query: { projectId: unknown; level?: unknown } }
            output: IssueTypeDetails[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { projectId: unknown; level?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { projectId: unknown; level?: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/issuetype/:id': {
      $delete:
        | {
            input: { param: { id: string } } & { query: { alternativeIssueTypeId?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string } } & { query: { alternativeIssueTypeId?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { alternativeIssueTypeId?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { alternativeIssueTypeId?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: string } } & { query: { alternativeIssueTypeId?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { id: string } } & { query: { alternativeIssueTypeId?: string } }
            output: {}
            outputFormat: string
            status: 409
          }
        | {
            input: { param: { id: string } } & { query: { alternativeIssueTypeId?: string } }
            output: {}
            outputFormat: string
            status: 423
          }
      $get:
        | {
            input: { param: { id: string } }
            output: IssueTypeDetails
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
      $put:
        | {
            input: { param: { id: string } } & { json: IssueTypeUpdateBean }
            output: IssueTypeDetails
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: IssueTypeUpdateBean }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string } } & { json: IssueTypeUpdateBean }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: string } } & { json: IssueTypeUpdateBean }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: string } } & { json: IssueTypeUpdateBean }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { id: string } } & { json: IssueTypeUpdateBean }
            output: {}
            outputFormat: string
            status: 409
          }
    }
  } & {
    '/rest/api/3/issuetype/:id/alternatives': {
      $get:
        | {
            input: { param: { id: string } }
            output: IssueTypeDetails[]
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/rest/api/3/issuetype/:id/avatar2': {
      $post:
        | {
            input: { param: { id: string } } & {
              query: { x?: unknown; y?: unknown; size: unknown }
            }
            output: Avatar
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: string } } & {
              query: { x?: unknown; y?: unknown; size: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string } } & {
              query: { x?: unknown; y?: unknown; size: unknown }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: string } } & {
              query: { x?: unknown; y?: unknown; size: unknown }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: string } } & {
              query: { x?: unknown; y?: unknown; size: unknown }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/issuetype/:issueTypeId/properties': {
      $get:
        | {
            input: { param: { issueTypeId: string } }
            output: PropertyKeys
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { issueTypeId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueTypeId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/issuetype/:issueTypeId/properties/:propertyKey': {
      $delete:
        | {
            input: { param: { issueTypeId: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { issueTypeId: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueTypeId: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueTypeId: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { issueTypeId: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $get:
        | {
            input: { param: { issueTypeId: string; propertyKey: string } }
            output: EntityProperty
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { issueTypeId: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueTypeId: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueTypeId: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { issueTypeId: string; propertyKey: string } } & { json: any }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { issueTypeId: string; propertyKey: string } } & { json: any }
            output: any
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { issueTypeId: string; propertyKey: string } } & { json: any }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueTypeId: string; propertyKey: string } } & { json: any }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueTypeId: string; propertyKey: string } } & { json: any }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { issueTypeId: string; propertyKey: string } } & { json: any }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/issuetypescheme': {
      $get:
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                id?: unknown
                orderBy?: 'name' | '-name' | '+name' | 'id' | '-id' | '+id'
                expand?: string
                queryString?: string
              }
            }
            output: PageBeanIssueTypeScheme
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                id?: unknown
                orderBy?: 'name' | '-name' | '+name' | 'id' | '-id' | '+id'
                expand?: string
                queryString?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                id?: unknown
                orderBy?: 'name' | '-name' | '+name' | 'id' | '-id' | '+id'
                expand?: string
                queryString?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                id?: unknown
                orderBy?: 'name' | '-name' | '+name' | 'id' | '-id' | '+id'
                expand?: string
                queryString?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
      $post:
        | {
            input: { json: IssueTypeSchemeDetails }
            output: IssueTypeSchemeID
            outputFormat: 'json'
            status: 201
          }
        | { input: { json: IssueTypeSchemeDetails }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: IssueTypeSchemeDetails }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: IssueTypeSchemeDetails }; output: {}; outputFormat: string; status: 403 }
        | { input: { json: IssueTypeSchemeDetails }; output: {}; outputFormat: string; status: 409 }
    }
  } & {
    '/rest/api/3/issuetypescheme/mapping': {
      $get:
        | {
            input: {
              query: { startAt?: unknown; maxResults?: unknown; issueTypeSchemeId?: unknown }
            }
            output: PageBeanIssueTypeSchemeMapping
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { startAt?: unknown; maxResults?: unknown; issueTypeSchemeId?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: { startAt?: unknown; maxResults?: unknown; issueTypeSchemeId?: unknown }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: { startAt?: unknown; maxResults?: unknown; issueTypeSchemeId?: unknown }
            }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/rest/api/3/issuetypescheme/project': {
      $get:
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; projectId: unknown } }
            output: PageBeanIssueTypeSchemeProjects
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; projectId: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; projectId: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; projectId: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
      $put:
        | {
            input: { json: IssueTypeSchemeProjectAssociation }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { json: IssueTypeSchemeProjectAssociation }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: IssueTypeSchemeProjectAssociation }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: IssueTypeSchemeProjectAssociation }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: IssueTypeSchemeProjectAssociation }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/issuetypescheme/:issueTypeSchemeId': {
      $delete:
        | {
            input: { param: { issueTypeSchemeId: unknown } }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { issueTypeSchemeId: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueTypeSchemeId: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueTypeSchemeId: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { issueTypeSchemeId: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { issueTypeSchemeId: unknown } } & {
              json: IssueTypeSchemeUpdateDetails
            }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { issueTypeSchemeId: unknown } } & {
              json: IssueTypeSchemeUpdateDetails
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueTypeSchemeId: unknown } } & {
              json: IssueTypeSchemeUpdateDetails
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueTypeSchemeId: unknown } } & {
              json: IssueTypeSchemeUpdateDetails
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { issueTypeSchemeId: unknown } } & {
              json: IssueTypeSchemeUpdateDetails
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/issuetypescheme/:issueTypeSchemeId/issuetype': {
      $put:
        | {
            input: { param: { issueTypeSchemeId: unknown } } & { json: IssueTypeIds }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { issueTypeSchemeId: unknown } } & { json: IssueTypeIds }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueTypeSchemeId: unknown } } & { json: IssueTypeIds }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueTypeSchemeId: unknown } } & { json: IssueTypeIds }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { issueTypeSchemeId: unknown } } & { json: IssueTypeIds }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/issuetypescheme/:issueTypeSchemeId/issuetype/move': {
      $put:
        | {
            input: { param: { issueTypeSchemeId: unknown } } & { json: OrderOfIssueTypes }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { issueTypeSchemeId: unknown } } & { json: OrderOfIssueTypes }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueTypeSchemeId: unknown } } & { json: OrderOfIssueTypes }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueTypeSchemeId: unknown } } & { json: OrderOfIssueTypes }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { issueTypeSchemeId: unknown } } & { json: OrderOfIssueTypes }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/issuetypescheme/:issueTypeSchemeId/issuetype/:issueTypeId': {
      $delete:
        | {
            input: { param: { issueTypeSchemeId: unknown; issueTypeId: unknown } }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { issueTypeSchemeId: unknown; issueTypeId: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueTypeSchemeId: unknown; issueTypeId: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueTypeSchemeId: unknown; issueTypeId: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { issueTypeSchemeId: unknown; issueTypeId: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/issuetypescreenscheme': {
      $get:
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                id?: unknown
                queryString?: string
                orderBy?: 'name' | '-name' | '+name' | 'id' | '-id' | '+id'
                expand?: string
              }
            }
            output: PageBeanIssueTypeScreenScheme
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                id?: unknown
                queryString?: string
                orderBy?: 'name' | '-name' | '+name' | 'id' | '-id' | '+id'
                expand?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                id?: unknown
                queryString?: string
                orderBy?: 'name' | '-name' | '+name' | 'id' | '-id' | '+id'
                expand?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                id?: unknown
                queryString?: string
                orderBy?: 'name' | '-name' | '+name' | 'id' | '-id' | '+id'
                expand?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
      $post:
        | {
            input: { json: IssueTypeScreenSchemeDetails }
            output: IssueTypeScreenSchemeId
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: IssueTypeScreenSchemeDetails }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: IssueTypeScreenSchemeDetails }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: IssueTypeScreenSchemeDetails }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: IssueTypeScreenSchemeDetails }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { json: IssueTypeScreenSchemeDetails }
            output: {}
            outputFormat: string
            status: 409
          }
    }
  } & {
    '/rest/api/3/issuetypescreenscheme/mapping': {
      $get:
        | {
            input: {
              query: { startAt?: unknown; maxResults?: unknown; issueTypeScreenSchemeId?: unknown }
            }
            output: PageBeanIssueTypeScreenSchemeItem
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { startAt?: unknown; maxResults?: unknown; issueTypeScreenSchemeId?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: { startAt?: unknown; maxResults?: unknown; issueTypeScreenSchemeId?: unknown }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: { startAt?: unknown; maxResults?: unknown; issueTypeScreenSchemeId?: unknown }
            }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/rest/api/3/issuetypescreenscheme/project': {
      $get:
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; projectId: unknown } }
            output: PageBeanIssueTypeScreenSchemesProjects
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; projectId: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; projectId: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; projectId: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
      $put:
        | {
            input: { json: IssueTypeScreenSchemeProjectAssociation }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { json: IssueTypeScreenSchemeProjectAssociation }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: IssueTypeScreenSchemeProjectAssociation }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: IssueTypeScreenSchemeProjectAssociation }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: IssueTypeScreenSchemeProjectAssociation }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId': {
      $delete:
        | {
            input: { param: { issueTypeScreenSchemeId: string } }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { issueTypeScreenSchemeId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueTypeScreenSchemeId: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueTypeScreenSchemeId: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { issueTypeScreenSchemeId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { issueTypeScreenSchemeId: string } } & {
              json: IssueTypeScreenSchemeUpdateDetails
            }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { issueTypeScreenSchemeId: string } } & {
              json: IssueTypeScreenSchemeUpdateDetails
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueTypeScreenSchemeId: string } } & {
              json: IssueTypeScreenSchemeUpdateDetails
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueTypeScreenSchemeId: string } } & {
              json: IssueTypeScreenSchemeUpdateDetails
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { issueTypeScreenSchemeId: string } } & {
              json: IssueTypeScreenSchemeUpdateDetails
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId/mapping': {
      $put:
        | {
            input: { param: { issueTypeScreenSchemeId: string } } & {
              json: IssueTypeScreenSchemeMappingDetails
            }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { issueTypeScreenSchemeId: string } } & {
              json: IssueTypeScreenSchemeMappingDetails
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueTypeScreenSchemeId: string } } & {
              json: IssueTypeScreenSchemeMappingDetails
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueTypeScreenSchemeId: string } } & {
              json: IssueTypeScreenSchemeMappingDetails
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { issueTypeScreenSchemeId: string } } & {
              json: IssueTypeScreenSchemeMappingDetails
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { issueTypeScreenSchemeId: string } } & {
              json: IssueTypeScreenSchemeMappingDetails
            }
            output: {}
            outputFormat: string
            status: 409
          }
    }
  } & {
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId/mapping/default': {
      $put:
        | {
            input: { param: { issueTypeScreenSchemeId: string } } & {
              json: UpdateDefaultScreenScheme
            }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { issueTypeScreenSchemeId: string } } & {
              json: UpdateDefaultScreenScheme
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueTypeScreenSchemeId: string } } & {
              json: UpdateDefaultScreenScheme
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueTypeScreenSchemeId: string } } & {
              json: UpdateDefaultScreenScheme
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { issueTypeScreenSchemeId: string } } & {
              json: UpdateDefaultScreenScheme
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId/mapping/remove': {
      $post:
        | {
            input: { param: { issueTypeScreenSchemeId: string } } & { json: IssueTypeIds }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { issueTypeScreenSchemeId: string } } & { json: IssueTypeIds }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueTypeScreenSchemeId: string } } & { json: IssueTypeIds }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueTypeScreenSchemeId: string } } & { json: IssueTypeIds }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { issueTypeScreenSchemeId: string } } & { json: IssueTypeIds }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId/project': {
      $get:
        | {
            input: { param: { issueTypeScreenSchemeId: unknown } } & {
              query: { startAt?: unknown; maxResults?: unknown; query?: string }
            }
            output: PageBeanProjectDetails
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { issueTypeScreenSchemeId: unknown } } & {
              query: { startAt?: unknown; maxResults?: unknown; query?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { issueTypeScreenSchemeId: unknown } } & {
              query: { startAt?: unknown; maxResults?: unknown; query?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { issueTypeScreenSchemeId: unknown } } & {
              query: { startAt?: unknown; maxResults?: unknown; query?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/rest/api/3/jql/autocompletedata': {
      $get:
        | { input: {}; output: JQLReferenceData; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
      $post:
        | {
            input: { json: SearchAutoCompleteFilter }
            output: JQLReferenceData
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: SearchAutoCompleteFilter }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: SearchAutoCompleteFilter }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/rest/api/3/jql/autocompletedata/suggestions': {
      $get:
        | {
            input: {
              query: {
                fieldName?: string
                fieldValue?: string
                predicateName?: string
                predicateValue?: string
                maxResults?: unknown
              }
            }
            output: AutoCompleteSuggestions
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                fieldName?: string
                fieldValue?: string
                predicateName?: string
                predicateValue?: string
                maxResults?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                fieldName?: string
                fieldValue?: string
                predicateName?: string
                predicateValue?: string
                maxResults?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/rest/api/3/jql/function/computation': {
      $get:
        | {
            input: {
              query: {
                functionKey?: unknown
                startAt?: unknown
                maxResults?: unknown
                orderBy?: string
              }
            }
            output: PageBean2JqlFunctionPrecomputationBean
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                functionKey?: unknown
                startAt?: unknown
                maxResults?: unknown
                orderBy?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                functionKey?: unknown
                startAt?: unknown
                maxResults?: unknown
                orderBy?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                functionKey?: unknown
                startAt?: unknown
                maxResults?: unknown
                orderBy?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: {
                functionKey?: unknown
                startAt?: unknown
                maxResults?: unknown
                orderBy?: string
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $post:
        | {
            input: { query: { skipNotFoundPrecomputations?: string } } & {
              json: JqlFunctionPrecomputationUpdateRequestBean
            }
            output: JqlFunctionPrecomputationUpdateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { skipNotFoundPrecomputations?: string } } & {
              json: JqlFunctionPrecomputationUpdateRequestBean
            }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { query: { skipNotFoundPrecomputations?: string } } & {
              json: JqlFunctionPrecomputationUpdateRequestBean
            }
            output: JqlFunctionPrecomputationUpdateErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { skipNotFoundPrecomputations?: string } } & {
              json: JqlFunctionPrecomputationUpdateRequestBean
            }
            output: JqlFunctionPrecomputationUpdateErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { skipNotFoundPrecomputations?: string } } & {
              json: JqlFunctionPrecomputationUpdateRequestBean
            }
            output: JqlFunctionPrecomputationUpdateErrorResponse
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/jql/function/computation/search': {
      $post:
        | {
            input: { query: { orderBy?: string } } & {
              json: JqlFunctionPrecomputationGetByIdRequest
            }
            output: JqlFunctionPrecomputationGetByIdResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { orderBy?: string } } & {
              json: JqlFunctionPrecomputationGetByIdRequest
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { orderBy?: string } } & {
              json: JqlFunctionPrecomputationGetByIdRequest
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { orderBy?: string } } & {
              json: JqlFunctionPrecomputationGetByIdRequest
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { orderBy?: string } } & {
              json: JqlFunctionPrecomputationGetByIdRequest
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/jql/match': {
      $post:
        | {
            input: { json: IssuesAndJQLQueries }
            output: IssueMatches
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: IssuesAndJQLQueries }; output: {}; outputFormat: string; status: 400 }
    }
  } & {
    '/rest/api/3/jql/parse': {
      $post:
        | {
            input: { query: { validation: 'strict' | 'warn' | 'none' } } & {
              json: JqlQueriesToParse
            }
            output: ParsedJqlQueries
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { validation: 'strict' | 'warn' | 'none' } } & {
              json: JqlQueriesToParse
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { validation: 'strict' | 'warn' | 'none' } } & {
              json: JqlQueriesToParse
            }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/rest/api/3/jql/pdcleaner': {
      $post:
        | {
            input: { json: JQLPersonalDataMigrationRequest }
            output: ConvertedJQLQueries
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: JQLPersonalDataMigrationRequest }
            output: string
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: JQLPersonalDataMigrationRequest }
            output: string
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/rest/api/3/jql/sanitize': {
      $post:
        | {
            input: { json: JqlQueriesToSanitize }
            output: SanitizedJqlQueries
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: JqlQueriesToSanitize }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: JqlQueriesToSanitize }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: JqlQueriesToSanitize }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/rest/api/3/label': {
      $get: {
        input: {
          query: { startAt?: unknown; maxResults?: unknown; query?: string; scope?: string }
        }
        output: PageBeanString
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/rest/api/3/license/approximateLicenseCount': {
      $get:
        | { input: {}; output: LicenseMetric; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorCollections; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorCollections; outputFormat: 'json'; status: 403 }
    }
  } & {
    '/rest/api/3/license/approximateLicenseCount/product/:applicationKey': {
      $get:
        | {
            input: {
              param: {
                applicationKey:
                  | 'jira-core'
                  | 'jira-product-discovery'
                  | 'jira-software'
                  | 'jira-servicedesk'
              }
            }
            output: LicenseMetric
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                applicationKey:
                  | 'jira-core'
                  | 'jira-product-discovery'
                  | 'jira-software'
                  | 'jira-servicedesk'
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: {
                applicationKey:
                  | 'jira-core'
                  | 'jira-product-discovery'
                  | 'jira-software'
                  | 'jira-servicedesk'
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/rest/api/3/mypermissions': {
      $get:
        | {
            input: {
              query: {
                projectKey?: string
                projectId?: string
                issueKey?: string
                issueId?: string
                permissions?: string
                projectUuid?: string
                projectConfigurationUuid?: string
                commentId?: string
              }
            }
            output: Permissions
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                projectKey?: string
                projectId?: string
                issueKey?: string
                issueId?: string
                permissions?: string
                projectUuid?: string
                projectConfigurationUuid?: string
                commentId?: string
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                projectKey?: string
                projectId?: string
                issueKey?: string
                issueId?: string
                permissions?: string
                projectUuid?: string
                projectConfigurationUuid?: string
                commentId?: string
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                projectKey?: string
                projectId?: string
                issueKey?: string
                issueId?: string
                permissions?: string
                projectUuid?: string
                projectConfigurationUuid?: string
                commentId?: string
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/mypreferences': {
      $delete:
        | { input: { query: { key: string } }; output: {}; outputFormat: string; status: 204 }
        | { input: { query: { key: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { query: { key: string } }; output: {}; outputFormat: string; status: 404 }
      $get:
        | { input: { query: { key: string } }; output: string; outputFormat: 'json'; status: 200 }
        | { input: { query: { key: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { query: { key: string } }; output: {}; outputFormat: string; status: 404 }
      $put:
        | {
            input: { query: { key: string } } & { json: string }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { query: { key: string } } & { json: string }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { key: string } } & { json: string }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/mypreferences/locale': {
      $get:
        | { input: {}; output: Locale; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
      $put:
        | { input: { json: Locale }; output: any; outputFormat: 'json'; status: 204 }
        | { input: { json: Locale }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: Locale }; output: {}; outputFormat: string; status: 401 }
    }
  } & {
    '/rest/api/3/myself': {
      $get:
        | { input: { query: { expand?: string } }; output: User; outputFormat: 'json'; status: 200 }
        | { input: { query: { expand?: string } }; output: {}; outputFormat: string; status: 401 }
    }
  } & {
    '/rest/api/3/notificationscheme': {
      $get:
        | {
            input: {
              query: {
                startAt?: string
                maxResults?: string
                id?: unknown
                projectId?: unknown
                onlyDefault?: string
                expand?: string
              }
            }
            output: PageBeanNotificationScheme
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                startAt?: string
                maxResults?: string
                id?: unknown
                projectId?: unknown
                onlyDefault?: string
                expand?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                startAt?: string
                maxResults?: string
                id?: unknown
                projectId?: unknown
                onlyDefault?: string
                expand?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
      $post:
        | {
            input: { json: CreateNotificationSchemeDetails }
            output: NotificationSchemeId
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: CreateNotificationSchemeDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: CreateNotificationSchemeDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: CreateNotificationSchemeDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/rest/api/3/notificationscheme/project': {
      $get:
        | {
            input: {
              query: {
                startAt?: string
                maxResults?: string
                notificationSchemeId?: unknown
                projectId?: unknown
              }
            }
            output: PageBeanNotificationSchemeAndProjectMappingJsonBean
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                startAt?: string
                maxResults?: string
                notificationSchemeId?: unknown
                projectId?: unknown
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                startAt?: string
                maxResults?: string
                notificationSchemeId?: unknown
                projectId?: unknown
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/rest/api/3/notificationscheme/:id': {
      $get:
        | {
            input: { param: { id: unknown } } & { query: { expand?: string } }
            output: NotificationScheme
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { query: { expand?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { query: { expand?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { query: { expand?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { id: string } } & { json: UpdateNotificationSchemeDetails }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { id: string } } & { json: UpdateNotificationSchemeDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { json: UpdateNotificationSchemeDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { json: UpdateNotificationSchemeDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & { json: UpdateNotificationSchemeDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/notificationscheme/:id/notification': {
      $put:
        | {
            input: { param: { id: string } } & { json: AddNotificationsDetails }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { id: string } } & { json: AddNotificationsDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { json: AddNotificationsDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { json: AddNotificationsDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & { json: AddNotificationsDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/notificationscheme/:notificationSchemeId': {
      $delete:
        | {
            input: { param: { notificationSchemeId: string } }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { notificationSchemeId: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { notificationSchemeId: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { notificationSchemeId: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { notificationSchemeId: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/notificationscheme/:notificationSchemeId/notification/:notificationId': {
      $delete:
        | {
            input: { param: { notificationSchemeId: string; notificationId: string } }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { notificationSchemeId: string; notificationId: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { notificationSchemeId: string; notificationId: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { notificationSchemeId: string; notificationId: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { notificationSchemeId: string; notificationId: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/permissions': {
      $get:
        | { input: {}; output: Permissions; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
    }
  } & {
    '/rest/api/3/permissions/check': {
      $post:
        | {
            input: { json: BulkPermissionsRequestBean }
            output: BulkPermissionGrants
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: BulkPermissionsRequestBean }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: BulkPermissionsRequestBean }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/rest/api/3/permissions/project': {
      $post:
        | {
            input: { json: PermissionsKeysBean }
            output: PermittedProjects
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: PermissionsKeysBean }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: PermissionsKeysBean }; output: {}; outputFormat: string; status: 401 }
    }
  } & {
    '/rest/api/3/permissionscheme': {
      $get:
        | {
            input: { query: { expand?: string } }
            output: PermissionSchemes
            outputFormat: 'json'
            status: 200
          }
        | { input: { query: { expand?: string } }; output: {}; outputFormat: string; status: 401 }
      $post:
        | {
            input: { query: { expand?: string } } & { json: PermissionScheme }
            output: PermissionScheme
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { expand?: string } } & { json: PermissionScheme }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { expand?: string } } & { json: PermissionScheme }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { expand?: string } } & { json: PermissionScheme }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { expand?: string } } & { json: PermissionScheme }
            output: LimitExceededResponseBean
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/rest/api/3/permissionscheme/:schemeId': {
      $delete:
        | { input: { param: { schemeId: unknown } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { schemeId: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { schemeId: unknown } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { schemeId: unknown } }; output: {}; outputFormat: string; status: 404 }
      $get:
        | {
            input: { param: { schemeId: unknown } } & { query: { expand?: string } }
            output: PermissionScheme
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { schemeId: unknown } } & { query: { expand?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { schemeId: unknown } } & { query: { expand?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { schemeId: unknown } } & { query: { expand?: string } } & {
              json: PermissionScheme
            }
            output: PermissionScheme
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { schemeId: unknown } } & { query: { expand?: string } } & {
              json: PermissionScheme
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { schemeId: unknown } } & { query: { expand?: string } } & {
              json: PermissionScheme
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { schemeId: unknown } } & { query: { expand?: string } } & {
              json: PermissionScheme
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { schemeId: unknown } } & { query: { expand?: string } } & {
              json: PermissionScheme
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { schemeId: unknown } } & { query: { expand?: string } } & {
              json: PermissionScheme
            }
            output: LimitExceededResponseBean
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/rest/api/3/permissionscheme/:schemeId/permission': {
      $get:
        | {
            input: { param: { schemeId: unknown } } & { query: { expand?: string } }
            output: PermissionGrants
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { schemeId: unknown } } & { query: { expand?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { schemeId: unknown } } & { query: { expand?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $post:
        | {
            input: { param: { schemeId: unknown } } & { query: { expand?: string } } & {
              json: PermissionGrant
            }
            output: PermissionGrant
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { schemeId: unknown } } & { query: { expand?: string } } & {
              json: PermissionGrant
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { schemeId: unknown } } & { query: { expand?: string } } & {
              json: PermissionGrant
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { schemeId: unknown } } & { query: { expand?: string } } & {
              json: PermissionGrant
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { schemeId: unknown } } & { query: { expand?: string } } & {
              json: PermissionGrant
            }
            output: LimitExceededResponseBean
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/rest/api/3/permissionscheme/:schemeId/permission/:permissionId': {
      $delete:
        | {
            input: { param: { schemeId: unknown; permissionId: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { schemeId: unknown; permissionId: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { schemeId: unknown; permissionId: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { schemeId: unknown; permissionId: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
      $get:
        | {
            input: { param: { schemeId: unknown; permissionId: unknown } } & {
              query: { expand?: string }
            }
            output: PermissionGrant
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { schemeId: unknown; permissionId: unknown } } & {
              query: { expand?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { schemeId: unknown; permissionId: unknown } } & {
              query: { expand?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/plans/plan': {
      $get:
        | {
            input: {
              query: {
                includeTrashed?: string
                includeArchived?: string
                cursor?: string
                maxResults?: unknown
              }
            }
            output: PageWithCursorGetPlanResponseForPage
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                includeTrashed?: string
                includeArchived?: string
                cursor?: string
                maxResults?: unknown
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                includeTrashed?: string
                includeArchived?: string
                cursor?: string
                maxResults?: unknown
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
      $post:
        | {
            input: { query: { useGroupId?: string } } & { json: CreatePlanRequest }
            output: bigint
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { useGroupId?: string } } & { json: CreatePlanRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { useGroupId?: string } } & { json: CreatePlanRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { useGroupId?: string } } & { json: CreatePlanRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/rest/api/3/plans/plan/:planId': {
      $get:
        | {
            input: { param: { planId: unknown } } & { query: { useGroupId?: string } }
            output: GetPlanResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { planId: unknown } } & { query: { useGroupId?: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { planId: unknown } } & { query: { useGroupId?: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { planId: unknown } } & { query: { useGroupId?: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { planId: unknown } } & { query: { useGroupId?: string } } & {
              json: { [key: string]: unknown }
            }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { planId: unknown } } & { query: { useGroupId?: string } } & {
              json: { [key: string]: unknown }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { planId: unknown } } & { query: { useGroupId?: string } } & {
              json: { [key: string]: unknown }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { planId: unknown } } & { query: { useGroupId?: string } } & {
              json: { [key: string]: unknown }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { planId: unknown } } & { query: { useGroupId?: string } } & {
              json: { [key: string]: unknown }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { planId: unknown } } & { query: { useGroupId?: string } } & {
              json: { [key: string]: unknown }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/rest/api/3/plans/plan/:planId/archive': {
      $put:
        | { input: { param: { planId: unknown } }; output: any; outputFormat: 'json'; status: 204 }
        | {
            input: { param: { planId: unknown } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { planId: unknown } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { planId: unknown } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { planId: unknown } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/rest/api/3/plans/plan/:planId/duplicate': {
      $post:
        | {
            input: { param: { planId: unknown } } & { json: DuplicatePlanRequest }
            output: bigint
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { planId: unknown } } & { json: DuplicatePlanRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { planId: unknown } } & { json: DuplicatePlanRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { planId: unknown } } & { json: DuplicatePlanRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { planId: unknown } } & { json: DuplicatePlanRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { planId: unknown } } & { json: DuplicatePlanRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/rest/api/3/plans/plan/:planId/team': {
      $get:
        | {
            input: { param: { planId: unknown } } & {
              query: { cursor?: string; maxResults?: unknown }
            }
            output: PageWithCursorGetTeamResponseForPage
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { planId: unknown } } & {
              query: { cursor?: string; maxResults?: unknown }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { planId: unknown } } & {
              query: { cursor?: string; maxResults?: unknown }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { planId: unknown } } & {
              query: { cursor?: string; maxResults?: unknown }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/plans/plan/:planId/team/atlassian': {
      $post:
        | {
            input: { param: { planId: unknown } } & { json: AddAtlassianTeamRequest }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { planId: unknown } } & { json: AddAtlassianTeamRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { planId: unknown } } & { json: AddAtlassianTeamRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { planId: unknown } } & { json: AddAtlassianTeamRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { planId: unknown } } & { json: AddAtlassianTeamRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { planId: unknown } } & { json: AddAtlassianTeamRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/rest/api/3/plans/plan/:planId/team/atlassian/:atlassianTeamId': {
      $delete:
        | {
            input: { param: { planId: unknown; atlassianTeamId: string } }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { planId: unknown; atlassianTeamId: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { planId: unknown; atlassianTeamId: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { planId: unknown; atlassianTeamId: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { planId: unknown; atlassianTeamId: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 409
          }
      $get:
        | {
            input: { param: { planId: unknown; atlassianTeamId: string } }
            output: GetAtlassianTeamResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { planId: unknown; atlassianTeamId: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { planId: unknown; atlassianTeamId: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { planId: unknown; atlassianTeamId: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { planId: unknown; atlassianTeamId: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 409
          }
      $put:
        | {
            input: { param: { planId: unknown; atlassianTeamId: string } } & {
              json: { [key: string]: unknown }
            }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { planId: unknown; atlassianTeamId: string } } & {
              json: { [key: string]: unknown }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { planId: unknown; atlassianTeamId: string } } & {
              json: { [key: string]: unknown }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { planId: unknown; atlassianTeamId: string } } & {
              json: { [key: string]: unknown }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { planId: unknown; atlassianTeamId: string } } & {
              json: { [key: string]: unknown }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { planId: unknown; atlassianTeamId: string } } & {
              json: { [key: string]: unknown }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/rest/api/3/plans/plan/:planId/team/planonly': {
      $post:
        | {
            input: { param: { planId: unknown } } & { json: CreatePlanOnlyTeamRequest }
            output: bigint
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { planId: unknown } } & { json: CreatePlanOnlyTeamRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { planId: unknown } } & { json: CreatePlanOnlyTeamRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { planId: unknown } } & { json: CreatePlanOnlyTeamRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { planId: unknown } } & { json: CreatePlanOnlyTeamRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { planId: unknown } } & { json: CreatePlanOnlyTeamRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/rest/api/3/plans/plan/:planId/team/planonly/:planOnlyTeamId': {
      $delete:
        | {
            input: { param: { planId: unknown; planOnlyTeamId: unknown } }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { planId: unknown; planOnlyTeamId: unknown } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { planId: unknown; planOnlyTeamId: unknown } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { planId: unknown; planOnlyTeamId: unknown } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { planId: unknown; planOnlyTeamId: unknown } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 409
          }
      $get:
        | {
            input: { param: { planId: unknown; planOnlyTeamId: unknown } }
            output: GetPlanOnlyTeamResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { planId: unknown; planOnlyTeamId: unknown } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { planId: unknown; planOnlyTeamId: unknown } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { planId: unknown; planOnlyTeamId: unknown } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { planId: unknown; planOnlyTeamId: unknown } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 409
          }
      $put:
        | {
            input: { param: { planId: unknown; planOnlyTeamId: unknown } } & {
              json: { [key: string]: unknown }
            }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { planId: unknown; planOnlyTeamId: unknown } } & {
              json: { [key: string]: unknown }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { planId: unknown; planOnlyTeamId: unknown } } & {
              json: { [key: string]: unknown }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { planId: unknown; planOnlyTeamId: unknown } } & {
              json: { [key: string]: unknown }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { planId: unknown; planOnlyTeamId: unknown } } & {
              json: { [key: string]: unknown }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { planId: unknown; planOnlyTeamId: unknown } } & {
              json: { [key: string]: unknown }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/rest/api/3/plans/plan/:planId/trash': {
      $put:
        | { input: { param: { planId: unknown } }; output: any; outputFormat: 'json'; status: 204 }
        | {
            input: { param: { planId: unknown } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { planId: unknown } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { planId: unknown } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { planId: unknown } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/rest/api/3/policies': {
      $get:
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; cursor?: string } }
            output: PolicySummaryResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; cursor?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; cursor?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; cursor?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; cursor?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/rest/api/3/policies/project/:projectIdOrKey': {
      $get:
        | {
            input: { param: { projectIdOrKey: string } }
            output: StatePolicyDocument[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { projectIdOrKey: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { projectIdOrKey: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { projectIdOrKey: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/policies/project/:projectIdOrKey/policies': {
      $put:
        | {
            input: { param: { projectIdOrKey: string } } & { json: SetProjectPoliciesRequest }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { projectIdOrKey: string } } & { json: SetProjectPoliciesRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { projectIdOrKey: string } } & { json: SetProjectPoliciesRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { projectIdOrKey: string } } & { json: SetProjectPoliciesRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { projectIdOrKey: string } } & { json: SetProjectPoliciesRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { projectIdOrKey: string } } & { json: SetProjectPoliciesRequest }
            output: PolicyApplicationViolation[]
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/rest/api/3/policies/project/:projectIdOrKey/rules': {
      $get:
        | {
            input: { param: { projectIdOrKey: string } } & { query: { ruleTypeIds?: unknown } }
            output: StatePolicyRule[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { projectIdOrKey: string } } & { query: { ruleTypeIds?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { projectIdOrKey: string } } & { query: { ruleTypeIds?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { projectIdOrKey: string } } & { query: { ruleTypeIds?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/policies/project/:projectIdOrKey/validate': {
      $post:
        | {
            input: { param: { projectIdOrKey: string } } & { json: ValidatePolicyRequest }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { projectIdOrKey: string } } & { json: ValidatePolicyRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { projectIdOrKey: string } } & { json: ValidatePolicyRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { projectIdOrKey: string } } & { json: ValidatePolicyRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { projectIdOrKey: string } } & { json: ValidatePolicyRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { projectIdOrKey: string } } & { json: ValidatePolicyRequest }
            output: PolicyApplicationViolation[]
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/rest/api/3/policies/:policyId/apply': {
      $post:
        | {
            input: { param: { policyId: string } } & { json: BulkProjectPolicyRequest }
            output: BulkPolicyOperationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { policyId: string } } & { json: BulkProjectPolicyRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { policyId: string } } & { json: BulkProjectPolicyRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { policyId: string } } & { json: BulkProjectPolicyRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { policyId: string } } & { json: BulkProjectPolicyRequest }
            output: BulkPolicyOperationResponse
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/rest/api/3/policies/:policyId/remove': {
      $post:
        | {
            input: { param: { policyId: string } } & { json: BulkProjectPolicyRequest }
            output: BulkPolicyOperationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { policyId: string } } & { json: BulkProjectPolicyRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { policyId: string } } & { json: BulkProjectPolicyRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { policyId: string } } & { json: BulkProjectPolicyRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { policyId: string } } & { json: BulkProjectPolicyRequest }
            output: BulkPolicyOperationResponse
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/rest/api/3/priority': {
      $get:
        | { input: {}; output: Priority[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
      $post:
        | {
            input: { json: CreatePriorityDetails }
            output: PriorityId
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: CreatePriorityDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: CreatePriorityDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: CreatePriorityDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: CreatePriorityDetails }
            output: LimitExceededResponseBean
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/rest/api/3/priority/default': {
      $put:
        | {
            input: { json: SetDefaultPriorityRequest }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { json: SetDefaultPriorityRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: SetDefaultPriorityRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: SetDefaultPriorityRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: SetDefaultPriorityRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/priority/move': {
      $put:
        | {
            input: { json: ReorderIssuePriorities }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { json: ReorderIssuePriorities }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: ReorderIssuePriorities }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: ReorderIssuePriorities }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: ReorderIssuePriorities }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/priority/search': {
      $get:
        | {
            input: {
              query: {
                startAt?: string
                maxResults?: string
                id?: unknown
                projectId?: unknown
                priorityName?: string
                onlyDefault?: string
                expand?: string
              }
            }
            output: PageBeanPriority
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                startAt?: string
                maxResults?: string
                id?: unknown
                projectId?: unknown
                priorityName?: string
                onlyDefault?: string
                expand?: string
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/rest/api/3/priority/:id': {
      $delete:
        | {
            input: { param: { id: string } }
            output: TaskProgressBeanObject
            outputFormat: 'json'
            status: 303
          }
        | {
            input: { param: { id: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { id: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 503
          }
      $get:
        | { input: { param: { id: string } }; output: Priority; outputFormat: 'json'; status: 200 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
      $put:
        | {
            input: { param: { id: string } } & { json: UpdatePriorityDetails }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { id: string } } & { json: UpdatePriorityDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { json: UpdatePriorityDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { json: UpdatePriorityDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & { json: UpdatePriorityDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/priorityscheme': {
      $get:
        | {
            input: {
              query: {
                startAt?: string
                maxResults?: string
                priorityId?: unknown
                schemeId?: unknown
                schemeName?: string
                onlyDefault?: string
                orderBy?: 'name' | '+name' | '-name'
                expand?: string
              }
            }
            output: PageBeanPrioritySchemeWithPaginatedPrioritiesAndProjects
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                startAt?: string
                maxResults?: string
                priorityId?: unknown
                schemeId?: unknown
                schemeName?: string
                onlyDefault?: string
                orderBy?: 'name' | '+name' | '-name'
                expand?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                startAt?: string
                maxResults?: string
                priorityId?: unknown
                schemeId?: unknown
                schemeName?: string
                onlyDefault?: string
                orderBy?: 'name' | '+name' | '-name'
                expand?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
      $post:
        | {
            input: { json: CreatePrioritySchemeDetails }
            output: PrioritySchemeId
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: CreatePrioritySchemeDetails }
            output: PrioritySchemeId
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: CreatePrioritySchemeDetails }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: CreatePrioritySchemeDetails }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: CreatePrioritySchemeDetails }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: CreatePrioritySchemeDetails }
            output: {}
            outputFormat: string
            status: 409
          }
        | {
            input: { json: CreatePrioritySchemeDetails }
            output: LimitExceededResponseBean
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/rest/api/3/priorityscheme/mappings': {
      $post:
        | {
            input: { json: SuggestedMappingsRequestBean }
            output: PageBeanPriorityWithSequence
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: SuggestedMappingsRequestBean }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: SuggestedMappingsRequestBean }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/rest/api/3/priorityscheme/priorities/available': {
      $get:
        | {
            input: {
              query: {
                startAt?: string
                maxResults?: string
                query?: string
                schemeId: string
                exclude?: unknown
              }
            }
            output: PageBeanPriorityWithSequence
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                startAt?: string
                maxResults?: string
                query?: string
                schemeId: string
                exclude?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                startAt?: string
                maxResults?: string
                query?: string
                schemeId: string
                exclude?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/rest/api/3/priorityscheme/:schemeId': {
      $delete:
        | {
            input: { param: { schemeId: unknown } }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | { input: { param: { schemeId: unknown } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { schemeId: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { schemeId: unknown } }; output: {}; outputFormat: string; status: 403 }
      $put:
        | {
            input: { param: { schemeId: unknown } } & { json: UpdatePrioritySchemeRequestBean }
            output: UpdatePrioritySchemeResponseBean
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { schemeId: unknown } } & { json: UpdatePrioritySchemeRequestBean }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { schemeId: unknown } } & { json: UpdatePrioritySchemeRequestBean }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { schemeId: unknown } } & { json: UpdatePrioritySchemeRequestBean }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { schemeId: unknown } } & { json: UpdatePrioritySchemeRequestBean }
            output: {}
            outputFormat: string
            status: 409
          }
        | {
            input: { param: { schemeId: unknown } } & { json: UpdatePrioritySchemeRequestBean }
            output: LimitExceededResponseBean
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/rest/api/3/priorityscheme/:schemeId/priorities': {
      $get:
        | {
            input: { param: { schemeId: string } } & {
              query: { startAt?: string; maxResults?: string }
            }
            output: PageBeanPriorityWithSequence
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { schemeId: string } } & {
              query: { startAt?: string; maxResults?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { schemeId: string } } & {
              query: { startAt?: string; maxResults?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/rest/api/3/priorityscheme/:schemeId/projects': {
      $get:
        | {
            input: { param: { schemeId: string } } & {
              query: { startAt?: string; maxResults?: string; projectId?: unknown; query?: string }
            }
            output: PageBeanProject
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { schemeId: string } } & {
              query: { startAt?: string; maxResults?: string; projectId?: unknown; query?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { schemeId: string } } & {
              query: { startAt?: string; maxResults?: string; projectId?: unknown; query?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/rest/api/3/project': {
      $get:
        | {
            input: { query: { expand?: string; recent?: unknown; properties?: unknown } }
            output: Project[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { expand?: string; recent?: unknown; properties?: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
      $post:
        | {
            input: { json: CreateProjectDetails }
            output: ProjectIdentifiers
            outputFormat: 'json'
            status: 201
          }
        | { input: { json: CreateProjectDetails }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: CreateProjectDetails }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: CreateProjectDetails }; output: {}; outputFormat: string; status: 403 }
    }
  } & {
    '/rest/api/3/project-template': {
      $post:
        | {
            input: { json: ProjectCustomTemplateCreateRequestDTO }
            output: any
            outputFormat: 'json'
            status: 303
          }
        | {
            input: { json: ProjectCustomTemplateCreateRequestDTO }
            output: LimitExceededResponseBean
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/rest/api/3/project-template/edit-template': {
      $put: { input: { json: EditTemplateRequest }; output: any; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/rest/api/3/project-template/live-template': {
      $get: {
        input: { query: { projectId?: string; templateKey?: string } }
        output: ProjectTemplateModel
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/rest/api/3/project-template/remove-template': {
      $delete: {
        input: { query: { templateKey: string } }
        output: any
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/rest/api/3/project-template/save-template': {
      $post: {
        input: { json: SaveTemplateRequest }
        output: SaveTemplateResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/rest/api/3/project/recent': {
      $get:
        | {
            input: { query: { expand?: string; properties?: unknown } }
            output: Project[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { expand?: string; properties?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { expand?: string; properties?: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/rest/api/3/project/search': {
      $get:
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                orderBy?:
                  | 'category'
                  | '-category'
                  | '+category'
                  | 'key'
                  | '-key'
                  | '+key'
                  | 'name'
                  | '-name'
                  | '+name'
                  | 'owner'
                  | '-owner'
                  | '+owner'
                  | 'issueCount'
                  | '-issueCount'
                  | '+issueCount'
                  | 'lastIssueUpdatedDate'
                  | '-lastIssueUpdatedDate'
                  | '+lastIssueUpdatedDate'
                  | 'archivedDate'
                  | '+archivedDate'
                  | '-archivedDate'
                  | 'deletedDate'
                  | '+deletedDate'
                  | '-deletedDate'
                id?: unknown
                keys?: unknown
                query?: string
                typeKey?: string
                categoryId?: unknown
                action?: 'view' | 'browse' | 'edit' | 'create'
                expand?: string
                status?: unknown
                properties?: unknown
                propertyQuery?: string
                nullsLast?: string
              }
            }
            output: PageBeanProject
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                orderBy?:
                  | 'category'
                  | '-category'
                  | '+category'
                  | 'key'
                  | '-key'
                  | '+key'
                  | 'name'
                  | '-name'
                  | '+name'
                  | 'owner'
                  | '-owner'
                  | '+owner'
                  | 'issueCount'
                  | '-issueCount'
                  | '+issueCount'
                  | 'lastIssueUpdatedDate'
                  | '-lastIssueUpdatedDate'
                  | '+lastIssueUpdatedDate'
                  | 'archivedDate'
                  | '+archivedDate'
                  | '-archivedDate'
                  | 'deletedDate'
                  | '+deletedDate'
                  | '-deletedDate'
                id?: unknown
                keys?: unknown
                query?: string
                typeKey?: string
                categoryId?: unknown
                action?: 'view' | 'browse' | 'edit' | 'create'
                expand?: string
                status?: unknown
                properties?: unknown
                propertyQuery?: string
                nullsLast?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                orderBy?:
                  | 'category'
                  | '-category'
                  | '+category'
                  | 'key'
                  | '-key'
                  | '+key'
                  | 'name'
                  | '-name'
                  | '+name'
                  | 'owner'
                  | '-owner'
                  | '+owner'
                  | 'issueCount'
                  | '-issueCount'
                  | '+issueCount'
                  | 'lastIssueUpdatedDate'
                  | '-lastIssueUpdatedDate'
                  | '+lastIssueUpdatedDate'
                  | 'archivedDate'
                  | '+archivedDate'
                  | '-archivedDate'
                  | 'deletedDate'
                  | '+deletedDate'
                  | '-deletedDate'
                id?: unknown
                keys?: unknown
                query?: string
                typeKey?: string
                categoryId?: unknown
                action?: 'view' | 'browse' | 'edit' | 'create'
                expand?: string
                status?: unknown
                properties?: unknown
                propertyQuery?: string
                nullsLast?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                orderBy?:
                  | 'category'
                  | '-category'
                  | '+category'
                  | 'key'
                  | '-key'
                  | '+key'
                  | 'name'
                  | '-name'
                  | '+name'
                  | 'owner'
                  | '-owner'
                  | '+owner'
                  | 'issueCount'
                  | '-issueCount'
                  | '+issueCount'
                  | 'lastIssueUpdatedDate'
                  | '-lastIssueUpdatedDate'
                  | '+lastIssueUpdatedDate'
                  | 'archivedDate'
                  | '+archivedDate'
                  | '-archivedDate'
                  | 'deletedDate'
                  | '+deletedDate'
                  | '-deletedDate'
                id?: unknown
                keys?: unknown
                query?: string
                typeKey?: string
                categoryId?: unknown
                action?: 'view' | 'browse' | 'edit' | 'create'
                expand?: string
                status?: unknown
                properties?: unknown
                propertyQuery?: string
                nullsLast?: string
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/project/type': {
      $get:
        | { input: {}; output: ProjectType[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
    }
  } & {
    '/rest/api/3/project/type/accessible': {
      $get: { input: {}; output: ProjectType[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/rest/api/3/project/type/:projectTypeKey': {
      $get:
        | {
            input: {
              param: {
                projectTypeKey: 'software' | 'service_desk' | 'business' | 'product_discovery'
              }
            }
            output: ProjectType
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                projectTypeKey: 'software' | 'service_desk' | 'business' | 'product_discovery'
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              param: {
                projectTypeKey: 'software' | 'service_desk' | 'business' | 'product_discovery'
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/project/type/:projectTypeKey/accessible': {
      $get:
        | {
            input: {
              param: {
                projectTypeKey: 'software' | 'service_desk' | 'business' | 'product_discovery'
              }
            }
            output: ProjectType
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                projectTypeKey: 'software' | 'service_desk' | 'business' | 'product_discovery'
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              param: {
                projectTypeKey: 'software' | 'service_desk' | 'business' | 'product_discovery'
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/project/:projectIdOrKey': {
      $delete:
        | {
            input: { param: { projectIdOrKey: string } } & { query: { enableUndo?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { projectIdOrKey: string } } & { query: { enableUndo?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { projectIdOrKey: string } } & { query: { enableUndo?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $get:
        | {
            input: { param: { projectIdOrKey: string } } & {
              query: { expand?: string; properties?: unknown }
            }
            output: Project
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { projectIdOrKey: string } } & {
              query: { expand?: string; properties?: unknown }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { projectIdOrKey: string } } & {
              query: { expand?: string; properties?: unknown }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { projectIdOrKey: string } } & { query: { expand?: string } } & {
              json: UpdateProjectDetails
            }
            output: Project
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { projectIdOrKey: string } } & { query: { expand?: string } } & {
              json: UpdateProjectDetails
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { projectIdOrKey: string } } & { query: { expand?: string } } & {
              json: UpdateProjectDetails
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { projectIdOrKey: string } } & { query: { expand?: string } } & {
              json: UpdateProjectDetails
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { projectIdOrKey: string } } & { query: { expand?: string } } & {
              json: UpdateProjectDetails
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/project/:projectIdOrKey/archive': {
      $post:
        | {
            input: { param: { projectIdOrKey: string } }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { projectIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { projectIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { projectIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { projectIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/project/:projectIdOrKey/avatar': {
      $put:
        | {
            input: { param: { projectIdOrKey: string } } & { json: Avatar }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { projectIdOrKey: string } } & { json: Avatar }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { projectIdOrKey: string } } & { json: Avatar }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { projectIdOrKey: string } } & { json: Avatar }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/project/:projectIdOrKey/avatar/:id': {
      $delete:
        | {
            input: { param: { projectIdOrKey: string; id: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { projectIdOrKey: string; id: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { projectIdOrKey: string; id: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { projectIdOrKey: string; id: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/project/:projectIdOrKey/avatar2': {
      $post:
        | {
            input: { param: { projectIdOrKey: string } } & {
              query: { x?: unknown; y?: unknown; size?: unknown }
            }
            output: Avatar
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { projectIdOrKey: string } } & {
              query: { x?: unknown; y?: unknown; size?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { projectIdOrKey: string } } & {
              query: { x?: unknown; y?: unknown; size?: unknown }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { projectIdOrKey: string } } & {
              query: { x?: unknown; y?: unknown; size?: unknown }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { projectIdOrKey: string } } & {
              query: { x?: unknown; y?: unknown; size?: unknown }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/project/:projectIdOrKey/avatars': {
      $get:
        | {
            input: { param: { projectIdOrKey: string } }
            output: ProjectAvatars
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { projectIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { projectIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/project/:projectIdOrKey/classification-config': {
      $get:
        | {
            input: { param: { projectIdOrKey: string } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { projectIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { projectIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/project/:projectIdOrKey/classification-level/default': {
      $delete:
        | {
            input: { param: { projectIdOrKey: string } }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { projectIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { projectIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { projectIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $get:
        | {
            input: { param: { projectIdOrKey: string } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { projectIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { projectIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { projectIdOrKey: string } } & {
              json: UpdateDefaultProjectClassificationBean
            }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { projectIdOrKey: string } } & {
              json: UpdateDefaultProjectClassificationBean
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { projectIdOrKey: string } } & {
              json: UpdateDefaultProjectClassificationBean
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { projectIdOrKey: string } } & {
              json: UpdateDefaultProjectClassificationBean
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/project/:projectIdOrKey/component': {
      $get:
        | {
            input: { param: { projectIdOrKey: string } } & {
              query: {
                startAt?: unknown
                maxResults?: unknown
                orderBy?:
                  | 'description'
                  | '-description'
                  | '+description'
                  | 'issueCount'
                  | '-issueCount'
                  | '+issueCount'
                  | 'lead'
                  | '-lead'
                  | '+lead'
                  | 'name'
                  | '-name'
                  | '+name'
                componentSource?: 'jira' | 'compass' | 'auto'
                query?: string
              }
            }
            output: PageBeanComponentWithIssueCount
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { projectIdOrKey: string } } & {
              query: {
                startAt?: unknown
                maxResults?: unknown
                orderBy?:
                  | 'description'
                  | '-description'
                  | '+description'
                  | 'issueCount'
                  | '-issueCount'
                  | '+issueCount'
                  | 'lead'
                  | '-lead'
                  | '+lead'
                  | 'name'
                  | '-name'
                  | '+name'
                componentSource?: 'jira' | 'compass' | 'auto'
                query?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { projectIdOrKey: string } } & {
              query: {
                startAt?: unknown
                maxResults?: unknown
                orderBy?:
                  | 'description'
                  | '-description'
                  | '+description'
                  | 'issueCount'
                  | '-issueCount'
                  | '+issueCount'
                  | 'lead'
                  | '-lead'
                  | '+lead'
                  | 'name'
                  | '-name'
                  | '+name'
                componentSource?: 'jira' | 'compass' | 'auto'
                query?: string
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/project/:projectIdOrKey/components': {
      $get:
        | {
            input: { param: { projectIdOrKey: string } } & {
              query: { componentSource?: 'jira' | 'compass' | 'auto' }
            }
            output: ProjectComponent[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { projectIdOrKey: string } } & {
              query: { componentSource?: 'jira' | 'compass' | 'auto' }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { projectIdOrKey: string } } & {
              query: { componentSource?: 'jira' | 'compass' | 'auto' }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/project/:projectIdOrKey/delete': {
      $post:
        | {
            input: { param: { projectIdOrKey: string } }
            output: TaskProgressBeanObject
            outputFormat: 'json'
            status: 303
          }
        | {
            input: { param: { projectIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { projectIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { projectIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/project/:projectIdOrKey/features': {
      $get:
        | {
            input: { param: { projectIdOrKey: string } }
            output: ContainerForProjectFeatures
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { projectIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { projectIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { projectIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { projectIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/project/:projectIdOrKey/features/:featureKey': {
      $put:
        | {
            input: { param: { projectIdOrKey: string; featureKey: string } } & {
              json: ProjectFeatureState
            }
            output: ContainerForProjectFeatures
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { projectIdOrKey: string; featureKey: string } } & {
              json: ProjectFeatureState
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { projectIdOrKey: string; featureKey: string } } & {
              json: ProjectFeatureState
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { projectIdOrKey: string; featureKey: string } } & {
              json: ProjectFeatureState
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { projectIdOrKey: string; featureKey: string } } & {
              json: ProjectFeatureState
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/project/:projectIdOrKey/properties': {
      $get:
        | {
            input: { param: { projectIdOrKey: string } }
            output: PropertyKeys
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { projectIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { projectIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { projectIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { projectIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/project/:projectIdOrKey/properties/:propertyKey': {
      $delete:
        | {
            input: { param: { projectIdOrKey: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { projectIdOrKey: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { projectIdOrKey: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { projectIdOrKey: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { projectIdOrKey: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $get:
        | {
            input: { param: { projectIdOrKey: string; propertyKey: string } }
            output: EntityProperty
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { projectIdOrKey: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { projectIdOrKey: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { projectIdOrKey: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { projectIdOrKey: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { projectIdOrKey: string; propertyKey: string } } & { json: any }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { projectIdOrKey: string; propertyKey: string } } & { json: any }
            output: any
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { projectIdOrKey: string; propertyKey: string } } & { json: any }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { projectIdOrKey: string; propertyKey: string } } & { json: any }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { projectIdOrKey: string; propertyKey: string } } & { json: any }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { projectIdOrKey: string; propertyKey: string } } & { json: any }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/project/:projectIdOrKey/restore': {
      $post:
        | {
            input: { param: { projectIdOrKey: string } }
            output: Project
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { projectIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { projectIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { projectIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/project/:projectIdOrKey/role': {
      $get:
        | {
            input: { param: { projectIdOrKey: string } }
            output: { [key: string]: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { projectIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { projectIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/project/:projectIdOrKey/role/:id': {
      $delete:
        | {
            input: { param: { projectIdOrKey: string; id: unknown } } & {
              query: { user?: string; group?: string; groupId?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { projectIdOrKey: string; id: unknown } } & {
              query: { user?: string; group?: string; groupId?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { projectIdOrKey: string; id: unknown } } & {
              query: { user?: string; group?: string; groupId?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $get:
        | {
            input: { param: { projectIdOrKey: string; id: unknown } } & {
              query: { excludeInactiveUsers?: string }
            }
            output: ProjectRole
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { projectIdOrKey: string; id: unknown } } & {
              query: { excludeInactiveUsers?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { projectIdOrKey: string; id: unknown } } & {
              query: { excludeInactiveUsers?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { projectIdOrKey: string; id: unknown } } & {
              query: { excludeInactiveUsers?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $post:
        | {
            input: { param: { projectIdOrKey: string; id: unknown } } & { json: ActorsMap }
            output: ProjectRole
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { projectIdOrKey: string; id: unknown } } & { json: ActorsMap }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { projectIdOrKey: string; id: unknown } } & { json: ActorsMap }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { projectIdOrKey: string; id: unknown } } & { json: ActorsMap }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { projectIdOrKey: string; id: unknown } } & {
              json: ProjectRoleActorsUpdateBean
            }
            output: ProjectRole
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { projectIdOrKey: string; id: unknown } } & {
              json: ProjectRoleActorsUpdateBean
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { projectIdOrKey: string; id: unknown } } & {
              json: ProjectRoleActorsUpdateBean
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { projectIdOrKey: string; id: unknown } } & {
              json: ProjectRoleActorsUpdateBean
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/project/:projectIdOrKey/roledetails': {
      $get:
        | {
            input: { param: { projectIdOrKey: string } } & {
              query: {
                currentMember?: string
                excludeConnectAddons?: string
                excludeOtherServiceRoles?: string
              }
            }
            output: ProjectRoleDetails[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { projectIdOrKey: string } } & {
              query: {
                currentMember?: string
                excludeConnectAddons?: string
                excludeOtherServiceRoles?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { projectIdOrKey: string } } & {
              query: {
                currentMember?: string
                excludeConnectAddons?: string
                excludeOtherServiceRoles?: string
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/project/:projectIdOrKey/statuses': {
      $get:
        | {
            input: { param: { projectIdOrKey: string } }
            output: IssueTypeWithStatus[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { projectIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { projectIdOrKey: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/project/:projectIdOrKey/version': {
      $get:
        | {
            input: { param: { projectIdOrKey: string } } & {
              query: {
                startAt?: unknown
                maxResults?: unknown
                orderBy?:
                  | 'description'
                  | '-description'
                  | '+description'
                  | 'name'
                  | '-name'
                  | '+name'
                  | 'releaseDate'
                  | '-releaseDate'
                  | '+releaseDate'
                  | 'sequence'
                  | '-sequence'
                  | '+sequence'
                  | 'startDate'
                  | '-startDate'
                  | '+startDate'
                query?: string
                status?: string
                expand?: string
              }
            }
            output: PageBeanVersion
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { projectIdOrKey: string } } & {
              query: {
                startAt?: unknown
                maxResults?: unknown
                orderBy?:
                  | 'description'
                  | '-description'
                  | '+description'
                  | 'name'
                  | '-name'
                  | '+name'
                  | 'releaseDate'
                  | '-releaseDate'
                  | '+releaseDate'
                  | 'sequence'
                  | '-sequence'
                  | '+sequence'
                  | 'startDate'
                  | '-startDate'
                  | '+startDate'
                query?: string
                status?: string
                expand?: string
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/project/:projectIdOrKey/versions': {
      $get:
        | {
            input: { param: { projectIdOrKey: string } } & { query: { expand?: string } }
            output: Version[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { projectIdOrKey: string } } & { query: { expand?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/project/:projectId/email': {
      $get:
        | {
            input: { param: { projectId: unknown } }
            output: ProjectEmailAddress
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { projectId: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { projectId: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { projectId: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { projectId: unknown } } & { json: ProjectEmailAddress }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { projectId: unknown } } & { json: ProjectEmailAddress }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { projectId: unknown } } & { json: ProjectEmailAddress }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { projectId: unknown } } & { json: ProjectEmailAddress }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { projectId: unknown } } & { json: ProjectEmailAddress }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/project/:projectId/hierarchy': {
      $get:
        | {
            input: { param: { projectId: unknown } }
            output: ProjectIssueTypeHierarchy
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { projectId: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { projectId: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { projectId: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/project/:projectKeyOrId/issuesecuritylevelscheme': {
      $get:
        | {
            input: { param: { projectKeyOrId: string } }
            output: SecurityScheme
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { projectKeyOrId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { projectKeyOrId: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { projectKeyOrId: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { projectKeyOrId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/project/:projectKeyOrId/notificationscheme': {
      $get:
        | {
            input: { param: { projectKeyOrId: string } } & { query: { expand?: string } }
            output: NotificationScheme
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { projectKeyOrId: string } } & { query: { expand?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { projectKeyOrId: string } } & { query: { expand?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { projectKeyOrId: string } } & { query: { expand?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/project/:projectKeyOrId/permissionscheme': {
      $get:
        | {
            input: { param: { projectKeyOrId: string } } & { query: { expand?: string } }
            output: PermissionScheme
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { projectKeyOrId: string } } & { query: { expand?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { projectKeyOrId: string } } & { query: { expand?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { projectKeyOrId: string } } & { query: { expand?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { projectKeyOrId: string } } & { query: { expand?: string } } & {
              json: IdBean
            }
            output: PermissionScheme
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { projectKeyOrId: string } } & { query: { expand?: string } } & {
              json: IdBean
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { projectKeyOrId: string } } & { query: { expand?: string } } & {
              json: IdBean
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { projectKeyOrId: string } } & { query: { expand?: string } } & {
              json: IdBean
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/project/:projectKeyOrId/securitylevel': {
      $get:
        | {
            input: { param: { projectKeyOrId: string } }
            output: ProjectIssueSecurityLevels
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { projectKeyOrId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/projectCategory': {
      $get:
        | { input: {}; output: ProjectCategory[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
      $post:
        | {
            input: { json: ProjectCategory }
            output: ProjectCategory
            outputFormat: 'json'
            status: 201
          }
        | { input: { json: ProjectCategory }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: ProjectCategory }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: ProjectCategory }; output: {}; outputFormat: string; status: 403 }
        | { input: { json: ProjectCategory }; output: {}; outputFormat: string; status: 409 }
    }
  } & {
    '/rest/api/3/projectCategory/:id': {
      $delete:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
      $get:
        | {
            input: { param: { id: unknown } }
            output: ProjectCategory
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
      $put:
        | {
            input: { param: { id: unknown } } & { json: ProjectCategory }
            output: UpdatedProjectCategory
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { json: ProjectCategory }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: ProjectCategory }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { json: ProjectCategory }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: unknown } } & { json: ProjectCategory }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/projects/fields': {
      $get:
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                projectId: unknown
                workTypeId: unknown
                fieldId?: unknown
              }
            }
            output: PageBean2ProjectFieldBean
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                projectId: unknown
                workTypeId: unknown
                fieldId?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                projectId: unknown
                workTypeId: unknown
                fieldId?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                projectId: unknown
                workTypeId: unknown
                fieldId?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/rest/api/3/projectvalidate/key': {
      $get:
        | {
            input: { query: { key?: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 200
          }
        | { input: { query: { key?: string } }; output: {}; outputFormat: string; status: 401 }
    }
  } & {
    '/rest/api/3/projectvalidate/validProjectKey': {
      $get:
        | { input: { query: { key?: string } }; output: string; outputFormat: 'json'; status: 200 }
        | { input: { query: { key?: string } }; output: {}; outputFormat: string; status: 401 }
    }
  } & {
    '/rest/api/3/projectvalidate/validProjectName': {
      $get:
        | { input: { query: { name: string } }; output: string; outputFormat: 'json'; status: 200 }
        | { input: { query: { name: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { query: { name: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { query: { name: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/rest/api/3/redact': {
      $post:
        | {
            input: { json: BulkRedactionRequest }
            output: string
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: BulkRedactionRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | { input: { json: BulkRedactionRequest }; output: {}; outputFormat: string; status: 401 }
        | {
            input: { json: BulkRedactionRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/rest/api/3/redact/status/:jobId': {
      $get:
        | {
            input: { param: { jobId: string } }
            output: RedactionJobStatusResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { jobId: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { jobId: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/resolution': {
      $get:
        | { input: {}; output: Resolution[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
      $post:
        | {
            input: { json: CreateResolutionDetails }
            output: ResolutionId
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: CreateResolutionDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: CreateResolutionDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: CreateResolutionDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/rest/api/3/resolution/default': {
      $put:
        | {
            input: { json: SetDefaultResolutionRequest }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { json: SetDefaultResolutionRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: SetDefaultResolutionRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: SetDefaultResolutionRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: SetDefaultResolutionRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/resolution/move': {
      $put:
        | {
            input: { json: ReorderIssueResolutionsRequest }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { json: ReorderIssueResolutionsRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: ReorderIssueResolutionsRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: ReorderIssueResolutionsRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: ReorderIssueResolutionsRequest }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/resolution/search': {
      $get:
        | {
            input: {
              query: { startAt?: string; maxResults?: string; id?: unknown; onlyDefault?: string }
            }
            output: PageBeanResolutionJsonBean
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { startAt?: string; maxResults?: string; id?: unknown; onlyDefault?: string }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/rest/api/3/resolution/:id': {
      $delete:
        | {
            input: { param: { id: string } } & { query: { replaceWith: string } }
            output: TaskProgressBeanObject
            outputFormat: 'json'
            status: 303
          }
        | {
            input: { param: { id: string } } & { query: { replaceWith: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { replaceWith: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { replaceWith: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & { query: { replaceWith: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { query: { replaceWith: string } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 409
          }
      $get:
        | {
            input: { param: { id: string } }
            output: Resolution
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
      $put:
        | {
            input: { param: { id: string } } & { json: UpdateResolutionDetails }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { id: string } } & { json: UpdateResolutionDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { json: UpdateResolutionDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { json: UpdateResolutionDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & { json: UpdateResolutionDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/role': {
      $get:
        | { input: {}; output: ProjectRole[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
      $post:
        | {
            input: { json: CreateUpdateRoleRequestBean }
            output: ProjectRole
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: CreateUpdateRoleRequestBean }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: CreateUpdateRoleRequestBean }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: CreateUpdateRoleRequestBean }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: CreateUpdateRoleRequestBean }
            output: {}
            outputFormat: string
            status: 409
          }
    }
  } & {
    '/rest/api/3/role/:id': {
      $delete:
        | {
            input: { param: { id: unknown } } & { query: { swap?: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: unknown } } & { query: { swap?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { query: { swap?: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { query: { swap?: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: unknown } } & { query: { swap?: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { id: unknown } } & { query: { swap?: unknown } }
            output: {}
            outputFormat: string
            status: 409
          }
      $get:
        | {
            input: { param: { id: unknown } }
            output: ProjectRole
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
      $post:
        | {
            input: { param: { id: unknown } } & { json: CreateUpdateRoleRequestBean }
            output: ProjectRole
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { json: CreateUpdateRoleRequestBean }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: CreateUpdateRoleRequestBean }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { json: CreateUpdateRoleRequestBean }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: unknown } } & { json: CreateUpdateRoleRequestBean }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { id: unknown } } & { json: CreateUpdateRoleRequestBean }
            output: ProjectRole
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { json: CreateUpdateRoleRequestBean }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: CreateUpdateRoleRequestBean }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { json: CreateUpdateRoleRequestBean }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: unknown } } & { json: CreateUpdateRoleRequestBean }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/role/:id/actors': {
      $delete:
        | {
            input: { param: { id: unknown } } & {
              query: { user?: string; groupId?: string; group?: string }
            }
            output: ProjectRole
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              query: { user?: string; groupId?: string; group?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              query: { user?: string; groupId?: string; group?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & {
              query: { user?: string; groupId?: string; group?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: unknown } } & {
              query: { user?: string; groupId?: string; group?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $get:
        | {
            input: { param: { id: unknown } }
            output: ProjectRole
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
      $post:
        | {
            input: { param: { id: unknown } } & { json: ActorInputBean }
            output: ProjectRole
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { json: ActorInputBean }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: ActorInputBean }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { json: ActorInputBean }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: unknown } } & { json: ActorInputBean }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/screens': {
      $get:
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                id?: unknown
                queryString?: string
                scope?: unknown
                orderBy?: 'name' | '-name' | '+name' | 'id' | '-id' | '+id'
              }
            }
            output: PageBeanScreen
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                id?: unknown
                queryString?: string
                scope?: unknown
                orderBy?: 'name' | '-name' | '+name' | 'id' | '-id' | '+id'
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                id?: unknown
                queryString?: string
                scope?: unknown
                orderBy?: 'name' | '-name' | '+name' | 'id' | '-id' | '+id'
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
      $post:
        | { input: { json: ScreenDetails }; output: Screen; outputFormat: 'json'; status: 201 }
        | { input: { json: ScreenDetails }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: ScreenDetails }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: ScreenDetails }; output: {}; outputFormat: string; status: 403 }
    }
  } & {
    '/rest/api/3/screens/addToDefault/:fieldId': {
      $post:
        | { input: { param: { fieldId: string } }; output: any; outputFormat: 'json'; status: 200 }
        | { input: { param: { fieldId: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { fieldId: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { fieldId: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { fieldId: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/rest/api/3/screens/tabs': {
      $get:
        | {
            input: {
              query: { screenId?: unknown; tabId?: unknown; startAt?: unknown; maxResult?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              query: { screenId?: unknown; tabId?: unknown; startAt?: unknown; maxResult?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: { screenId?: unknown; tabId?: unknown; startAt?: unknown; maxResult?: unknown }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: { screenId?: unknown; tabId?: unknown; startAt?: unknown; maxResult?: unknown }
            }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/rest/api/3/screens/:screenId': {
      $delete:
        | { input: { param: { screenId: unknown } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { screenId: unknown } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { screenId: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { screenId: unknown } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { screenId: unknown } }; output: {}; outputFormat: string; status: 404 }
      $put:
        | {
            input: { param: { screenId: unknown } } & { json: UpdateScreenDetails }
            output: Screen
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { screenId: unknown } } & { json: UpdateScreenDetails }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { screenId: unknown } } & { json: UpdateScreenDetails }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { screenId: unknown } } & { json: UpdateScreenDetails }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { screenId: unknown } } & { json: UpdateScreenDetails }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/screens/:screenId/availableFields': {
      $get:
        | {
            input: { param: { screenId: unknown } }
            output: ScreenableField[]
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { screenId: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { screenId: unknown } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { screenId: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/rest/api/3/screens/:screenId/tabs': {
      $get:
        | {
            input: { param: { screenId: unknown } } & { query: { projectKey?: string } }
            output: ScreenableTab[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { screenId: unknown } } & { query: { projectKey?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { screenId: unknown } } & { query: { projectKey?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { screenId: unknown } } & { query: { projectKey?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { screenId: unknown } } & { query: { projectKey?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $post:
        | {
            input: { param: { screenId: unknown } } & { json: ScreenableTab }
            output: ScreenableTab
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { screenId: unknown } } & { json: ScreenableTab }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { screenId: unknown } } & { json: ScreenableTab }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { screenId: unknown } } & { json: ScreenableTab }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { screenId: unknown } } & { json: ScreenableTab }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/screens/:screenId/tabs/:tabId': {
      $delete:
        | {
            input: { param: { screenId: unknown; tabId: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { screenId: unknown; tabId: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { screenId: unknown; tabId: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { screenId: unknown; tabId: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { screenId: unknown; tabId: unknown } } & { json: ScreenableTab }
            output: ScreenableTab
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { screenId: unknown; tabId: unknown } } & { json: ScreenableTab }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { screenId: unknown; tabId: unknown } } & { json: ScreenableTab }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { screenId: unknown; tabId: unknown } } & { json: ScreenableTab }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { screenId: unknown; tabId: unknown } } & { json: ScreenableTab }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/screens/:screenId/tabs/:tabId/fields': {
      $get:
        | {
            input: { param: { screenId: unknown; tabId: unknown } } & {
              query: { projectKey?: string }
            }
            output: ScreenableField[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { screenId: unknown; tabId: unknown } } & {
              query: { projectKey?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { screenId: unknown; tabId: unknown } } & {
              query: { projectKey?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { screenId: unknown; tabId: unknown } } & {
              query: { projectKey?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $post:
        | {
            input: { param: { screenId: unknown; tabId: unknown } } & {
              query: { skipFieldAssociation?: string }
            } & { json: AddFieldBean }
            output: ScreenableField
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { screenId: unknown; tabId: unknown } } & {
              query: { skipFieldAssociation?: string }
            } & { json: AddFieldBean }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { screenId: unknown; tabId: unknown } } & {
              query: { skipFieldAssociation?: string }
            } & { json: AddFieldBean }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { screenId: unknown; tabId: unknown } } & {
              query: { skipFieldAssociation?: string }
            } & { json: AddFieldBean }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { screenId: unknown; tabId: unknown } } & {
              query: { skipFieldAssociation?: string }
            } & { json: AddFieldBean }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/screens/:screenId/tabs/:tabId/fields/:id': {
      $delete:
        | {
            input: { param: { screenId: unknown; tabId: unknown; id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { screenId: unknown; tabId: unknown; id: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { screenId: unknown; tabId: unknown; id: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { screenId: unknown; tabId: unknown; id: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { screenId: unknown; tabId: unknown; id: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/screens/:screenId/tabs/:tabId/fields/:id/move': {
      $post:
        | {
            input: { param: { screenId: unknown; tabId: unknown; id: string } } & {
              json: MoveFieldBean
            }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { screenId: unknown; tabId: unknown; id: string } } & {
              json: MoveFieldBean
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { screenId: unknown; tabId: unknown; id: string } } & {
              json: MoveFieldBean
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { screenId: unknown; tabId: unknown; id: string } } & {
              json: MoveFieldBean
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { screenId: unknown; tabId: unknown; id: string } } & {
              json: MoveFieldBean
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/screens/:screenId/tabs/:tabId/move/:pos': {
      $post:
        | {
            input: { param: { screenId: unknown; tabId: unknown; pos: unknown } }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { screenId: unknown; tabId: unknown; pos: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { screenId: unknown; tabId: unknown; pos: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { screenId: unknown; tabId: unknown; pos: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { screenId: unknown; tabId: unknown; pos: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/screenscheme': {
      $get:
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                id?: unknown
                expand?: string
                queryString?: string
                orderBy?: 'name' | '-name' | '+name' | 'id' | '-id' | '+id'
              }
            }
            output: PageBeanScreenScheme
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                id?: unknown
                expand?: string
                queryString?: string
                orderBy?: 'name' | '-name' | '+name' | 'id' | '-id' | '+id'
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                id?: unknown
                expand?: string
                queryString?: string
                orderBy?: 'name' | '-name' | '+name' | 'id' | '-id' | '+id'
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
      $post:
        | {
            input: { json: ScreenSchemeDetails }
            output: ScreenSchemeId
            outputFormat: 'json'
            status: 201
          }
        | { input: { json: ScreenSchemeDetails }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: ScreenSchemeDetails }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: ScreenSchemeDetails }; output: {}; outputFormat: string; status: 403 }
        | { input: { json: ScreenSchemeDetails }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/rest/api/3/screenscheme/:screenSchemeId': {
      $delete:
        | {
            input: { param: { screenSchemeId: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { screenSchemeId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { screenSchemeId: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { screenSchemeId: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { screenSchemeId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { screenSchemeId: string } } & { json: UpdateScreenSchemeDetails }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { screenSchemeId: string } } & { json: UpdateScreenSchemeDetails }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { screenSchemeId: string } } & { json: UpdateScreenSchemeDetails }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { screenSchemeId: string } } & { json: UpdateScreenSchemeDetails }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { screenSchemeId: string } } & { json: UpdateScreenSchemeDetails }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/search': {
      $get:
        | {
            input: {
              query: {
                jql?: string
                startAt?: unknown
                maxResults?: unknown
                validateQuery?: 'strict' | 'warn' | 'none' | 'true' | 'false'
                fields?: unknown
                expand?: string
                properties?: unknown
                fieldsByKeys?: string
                failFast?: string
              }
            }
            output: SearchResults
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                jql?: string
                startAt?: unknown
                maxResults?: unknown
                validateQuery?: 'strict' | 'warn' | 'none' | 'true' | 'false'
                fields?: unknown
                expand?: string
                properties?: unknown
                fieldsByKeys?: string
                failFast?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                jql?: string
                startAt?: unknown
                maxResults?: unknown
                validateQuery?: 'strict' | 'warn' | 'none' | 'true' | 'false'
                fields?: unknown
                expand?: string
                properties?: unknown
                fieldsByKeys?: string
                failFast?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
      $post:
        | {
            input: { json: SearchRequestBean }
            output: SearchResults
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: SearchRequestBean }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: SearchRequestBean }; output: {}; outputFormat: string; status: 401 }
    }
  } & {
    '/rest/api/3/search/approximate-count': {
      $post:
        | {
            input: { json: JQLCountRequestBean }
            output: JQLCountResultsBean
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: JQLCountRequestBean }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: JQLCountRequestBean }; output: {}; outputFormat: string; status: 401 }
    }
  } & {
    '/rest/api/3/search/jql': {
      $get:
        | {
            input: {
              query: {
                jql?: string
                nextPageToken?: string
                maxResults?: unknown
                fields?: unknown
                expand?: string
                properties?: unknown
                fieldsByKeys?: string
                failFast?: string
                reconcileIssues?: unknown
                includeArchivedProjects?: string
              }
            }
            output: SearchAndReconcileResults
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                jql?: string
                nextPageToken?: string
                maxResults?: unknown
                fields?: unknown
                expand?: string
                properties?: unknown
                fieldsByKeys?: string
                failFast?: string
                reconcileIssues?: unknown
                includeArchivedProjects?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                jql?: string
                nextPageToken?: string
                maxResults?: unknown
                fields?: unknown
                expand?: string
                properties?: unknown
                fieldsByKeys?: string
                failFast?: string
                reconcileIssues?: unknown
                includeArchivedProjects?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
      $post:
        | {
            input: { json: SearchAndReconcileRequestBean }
            output: SearchAndReconcileResults
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: SearchAndReconcileRequestBean }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: SearchAndReconcileRequestBean }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/rest/api/3/securitylevel/:id': {
      $get:
        | {
            input: { param: { id: string } }
            output: SecurityLevel
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/rest/api/3/serverInfo': {
      $get:
        | { input: {}; output: ServerInformation; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
    }
  } & {
    '/rest/api/3/settings/columns': {
      $get:
        | { input: {}; output: ColumnItem[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorCollection; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorCollection; outputFormat: 'json'; status: 403 }
      $put:
        | { input: { form: ColumnRequestBody }; output: {}; outputFormat: string; status: 200 }
        | { input: { form: ColumnRequestBody }; output: {}; outputFormat: string; status: 400 }
        | { input: { form: ColumnRequestBody }; output: {}; outputFormat: string; status: 401 }
        | { input: { form: ColumnRequestBody }; output: {}; outputFormat: string; status: 403 }
        | { input: { form: ColumnRequestBody }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/rest/api/3/status': {
      $get:
        | { input: {}; output: StatusDetails[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
    }
  } & {
    '/rest/api/3/status/:idOrName': {
      $get:
        | {
            input: { param: { idOrName: string } }
            output: StatusDetails
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { idOrName: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { idOrName: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/rest/api/3/statuscategory': {
      $get:
        | { input: {}; output: StatusCategory[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
    }
  } & {
    '/rest/api/3/statuscategory/:idOrKey': {
      $get:
        | {
            input: { param: { idOrKey: string } }
            output: StatusCategory
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { idOrKey: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { idOrKey: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/rest/api/3/statuses': {
      $delete:
        | { input: { query: { id: unknown } }; output: any; outputFormat: 'json'; status: 204 }
        | { input: { query: { id: unknown } }; output: {}; outputFormat: string; status: 400 }
        | { input: { query: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
      $get:
        | {
            input: { query: { id: unknown } }
            output: JiraStatus[]
            outputFormat: 'json'
            status: 200
          }
        | { input: { query: { id: unknown } }; output: {}; outputFormat: string; status: 400 }
        | { input: { query: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
      $post:
        | {
            input: { json: StatusCreateRequest }
            output: JiraStatus[]
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: StatusCreateRequest }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: StatusCreateRequest }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: StatusCreateRequest }; output: {}; outputFormat: string; status: 409 }
      $put:
        | { input: { json: StatusUpdateRequest }; output: any; outputFormat: 'json'; status: 204 }
        | { input: { json: StatusUpdateRequest }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: StatusUpdateRequest }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: StatusUpdateRequest }; output: {}; outputFormat: string; status: 409 }
    }
  } & {
    '/rest/api/3/statuses/byNames': {
      $get:
        | {
            input: { query: { name: unknown; projectId?: string } }
            output: JiraStatus[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { name: unknown; projectId?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { name: unknown; projectId?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/rest/api/3/statuses/search': {
      $get:
        | {
            input: {
              query: {
                projectId?: string
                startAt?: unknown
                maxResults?: unknown
                searchString?: string
                statusCategory?: string
                includeGlobalStatuses?: string
              }
            }
            output: PageOfStatuses
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                projectId?: string
                startAt?: unknown
                maxResults?: unknown
                searchString?: string
                statusCategory?: string
                includeGlobalStatuses?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                projectId?: string
                startAt?: unknown
                maxResults?: unknown
                searchString?: string
                statusCategory?: string
                includeGlobalStatuses?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/rest/api/3/statuses/:statusId/project/:projectId/issueTypeUsages': {
      $get:
        | {
            input: { param: { statusId: string; projectId: string } } & {
              query: { nextPageToken?: string; maxResults?: unknown }
            }
            output: StatusProjectIssueTypeUsageDTO
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { statusId: string; projectId: string } } & {
              query: { nextPageToken?: string; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { statusId: string; projectId: string } } & {
              query: { nextPageToken?: string; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { statusId: string; projectId: string } } & {
              query: { nextPageToken?: string; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/statuses/:statusId/projectUsages': {
      $get:
        | {
            input: { param: { statusId: string } } & {
              query: { nextPageToken?: string; maxResults?: unknown }
            }
            output: StatusProjectUsageDTO
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { statusId: string } } & {
              query: { nextPageToken?: string; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { statusId: string } } & {
              query: { nextPageToken?: string; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { statusId: string } } & {
              query: { nextPageToken?: string; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/statuses/:statusId/workflowUsages': {
      $get:
        | {
            input: { param: { statusId: string } } & {
              query: { nextPageToken?: string; maxResults?: unknown }
            }
            output: StatusWorkflowUsageDTO
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { statusId: string } } & {
              query: { nextPageToken?: string; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { statusId: string } } & {
              query: { nextPageToken?: string; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { statusId: string } } & {
              query: { nextPageToken?: string; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/task/:taskId': {
      $get:
        | {
            input: { param: { taskId: string } }
            output: TaskProgressBeanObject
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { taskId: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { taskId: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { taskId: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/rest/api/3/task/:taskId/cancel': {
      $post:
        | { input: { param: { taskId: string } }; output: any; outputFormat: 'json'; status: 202 }
        | {
            input: { param: { taskId: string } }
            output: string[]
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { taskId: string } }
            output: string[]
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { taskId: string } }
            output: string[]
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { taskId: string } }
            output: string[]
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/uiModifications': {
      $get:
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; expand?: string } }
            output: PageBeanUiModificationDetails
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; expand?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; expand?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; expand?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
      $post:
        | {
            input: { json: CreateUiModificationDetails }
            output: UiModificationIdentifiers
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: CreateUiModificationDetails }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: CreateUiModificationDetails }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: CreateUiModificationDetails }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: CreateUiModificationDetails }
            output: DetailedErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/uiModifications/:uiModificationId': {
      $delete:
        | {
            input: { param: { uiModificationId: string } }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { uiModificationId: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { uiModificationId: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { uiModificationId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { uiModificationId: string } } & { json: UpdateUiModificationDetails }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { uiModificationId: string } } & { json: UpdateUiModificationDetails }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { uiModificationId: string } } & { json: UpdateUiModificationDetails }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { uiModificationId: string } } & { json: UpdateUiModificationDetails }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { uiModificationId: string } } & { json: UpdateUiModificationDetails }
            output: DetailedErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/universal_avatar/type/:type/owner/:entityId': {
      $get:
        | {
            input: { param: { type: 'project' | 'issuetype' | 'priority'; entityId: string } }
            output: Avatars
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { type: 'project' | 'issuetype' | 'priority'; entityId: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { type: 'project' | 'issuetype' | 'priority'; entityId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $post:
        | {
            input: { param: { type: 'project' | 'issuetype' | 'priority'; entityId: string } } & {
              query: { x?: unknown; y?: unknown; size: unknown }
            }
            output: Avatar
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { type: 'project' | 'issuetype' | 'priority'; entityId: string } } & {
              query: { x?: unknown; y?: unknown; size: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { type: 'project' | 'issuetype' | 'priority'; entityId: string } } & {
              query: { x?: unknown; y?: unknown; size: unknown }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { type: 'project' | 'issuetype' | 'priority'; entityId: string } } & {
              query: { x?: unknown; y?: unknown; size: unknown }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { type: 'project' | 'issuetype' | 'priority'; entityId: string } } & {
              query: { x?: unknown; y?: unknown; size: unknown }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/universal_avatar/type/:type/owner/:owningObjectId/avatar/:id': {
      $delete:
        | {
            input: {
              param: {
                type: 'project' | 'issuetype' | 'priority'
                owningObjectId: string
                id: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: {
              param: {
                type: 'project' | 'issuetype' | 'priority'
                owningObjectId: string
                id: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              param: {
                type: 'project' | 'issuetype' | 'priority'
                owningObjectId: string
                id: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              param: {
                type: 'project' | 'issuetype' | 'priority'
                owningObjectId: string
                id: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/universal_avatar/view/type/:type': {
      $get:
        | {
            input: { param: { type: 'issuetype' | 'project' | 'priority' } } & {
              query: {
                size?: 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge'
                format?: 'png' | 'svg'
              }
            }
            output: StreamingResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { type: 'issuetype' | 'project' | 'priority' } } & {
              query: {
                size?: 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge'
                format?: 'png' | 'svg'
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { type: 'issuetype' | 'project' | 'priority' } } & {
              query: {
                size?: 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge'
                format?: 'png' | 'svg'
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { type: 'issuetype' | 'project' | 'priority' } } & {
              query: {
                size?: 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge'
                format?: 'png' | 'svg'
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/universal_avatar/view/type/:type/avatar/:id': {
      $get:
        | {
            input: { param: { type: 'issuetype' | 'project' | 'priority'; id: unknown } } & {
              query: {
                size?: 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge'
                format?: 'png' | 'svg'
              }
            }
            output: StreamingResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { type: 'issuetype' | 'project' | 'priority'; id: unknown } } & {
              query: {
                size?: 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge'
                format?: 'png' | 'svg'
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { type: 'issuetype' | 'project' | 'priority'; id: unknown } } & {
              query: {
                size?: 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge'
                format?: 'png' | 'svg'
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { type: 'issuetype' | 'project' | 'priority'; id: unknown } } & {
              query: {
                size?: 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge'
                format?: 'png' | 'svg'
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { type: 'issuetype' | 'project' | 'priority'; id: unknown } } & {
              query: {
                size?: 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge'
                format?: 'png' | 'svg'
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/universal_avatar/view/type/:type/owner/:entityId': {
      $get:
        | {
            input: { param: { type: 'issuetype' | 'project' | 'priority'; entityId: string } } & {
              query: {
                size?: 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge'
                format?: 'png' | 'svg'
              }
            }
            output: StreamingResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { type: 'issuetype' | 'project' | 'priority'; entityId: string } } & {
              query: {
                size?: 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge'
                format?: 'png' | 'svg'
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { type: 'issuetype' | 'project' | 'priority'; entityId: string } } & {
              query: {
                size?: 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge'
                format?: 'png' | 'svg'
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { type: 'issuetype' | 'project' | 'priority'; entityId: string } } & {
              query: {
                size?: 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge'
                format?: 'png' | 'svg'
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { type: 'issuetype' | 'project' | 'priority'; entityId: string } } & {
              query: {
                size?: 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge'
                format?: 'png' | 'svg'
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/rest/api/3/user': {
      $delete:
        | {
            input: { query: { accountId: string; username?: string; key?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { query: { accountId: string; username?: string; key?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { accountId: string; username?: string; key?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { accountId: string; username?: string; key?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { accountId: string; username?: string; key?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $get:
        | {
            input: {
              query: { accountId?: string; username?: string; key?: string; expand?: string }
            }
            output: User
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { accountId?: string; username?: string; key?: string; expand?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: { accountId?: string; username?: string; key?: string; expand?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: { accountId?: string; username?: string; key?: string; expand?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $post:
        | { input: { json: NewUserDetails }; output: User; outputFormat: 'json'; status: 200 }
        | { input: { json: NewUserDetails }; output: User; outputFormat: 'json'; status: 201 }
        | { input: { json: NewUserDetails }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: NewUserDetails }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: NewUserDetails }; output: {}; outputFormat: string; status: 403 }
    }
  } & {
    '/rest/api/3/user/assignable/multiProjectSearch': {
      $get:
        | {
            input: {
              query: {
                query?: string
                username?: string
                accountId?: string
                projectKeys: string
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: User[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                query?: string
                username?: string
                accountId?: string
                projectKeys: string
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                query?: string
                username?: string
                accountId?: string
                projectKeys: string
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                query?: string
                username?: string
                accountId?: string
                projectKeys: string
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: {
              query: {
                query?: string
                username?: string
                accountId?: string
                projectKeys: string
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/rest/api/3/user/assignable/search': {
      $get:
        | {
            input: {
              query: {
                query?: string
                sessionId?: string
                username?: string
                accountId?: string
                project?: string
                issueKey?: string
                issueId?: string
                startAt?: unknown
                maxResults?: unknown
                actionDescriptorId?: unknown
                recommend?: string
                accountType?: unknown
                appType?: unknown
              }
            }
            output: User[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                query?: string
                sessionId?: string
                username?: string
                accountId?: string
                project?: string
                issueKey?: string
                issueId?: string
                startAt?: unknown
                maxResults?: unknown
                actionDescriptorId?: unknown
                recommend?: string
                accountType?: unknown
                appType?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                query?: string
                sessionId?: string
                username?: string
                accountId?: string
                project?: string
                issueKey?: string
                issueId?: string
                startAt?: unknown
                maxResults?: unknown
                actionDescriptorId?: unknown
                recommend?: string
                accountType?: unknown
                appType?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                query?: string
                sessionId?: string
                username?: string
                accountId?: string
                project?: string
                issueKey?: string
                issueId?: string
                startAt?: unknown
                maxResults?: unknown
                actionDescriptorId?: unknown
                recommend?: string
                accountType?: unknown
                appType?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: {
              query: {
                query?: string
                sessionId?: string
                username?: string
                accountId?: string
                project?: string
                issueKey?: string
                issueId?: string
                startAt?: unknown
                maxResults?: unknown
                actionDescriptorId?: unknown
                recommend?: string
                accountType?: unknown
                appType?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/rest/api/3/user/bulk': {
      $get:
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                username?: unknown
                key?: unknown
                accountId: unknown
              }
            }
            output: PageBeanUser
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                username?: unknown
                key?: unknown
                accountId: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                username?: unknown
                key?: unknown
                accountId: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/rest/api/3/user/bulk/migration': {
      $get:
        | {
            input: {
              query: { startAt?: unknown; maxResults?: unknown; username?: unknown; key?: unknown }
            }
            output: UserMigrationBean[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { startAt?: unknown; maxResults?: unknown; username?: unknown; key?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: { startAt?: unknown; maxResults?: unknown; username?: unknown; key?: unknown }
            }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/rest/api/3/user/columns': {
      $delete:
        | {
            input: { query: { accountId?: string; username?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { query: { accountId?: string; username?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { accountId?: string; username?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
      $get:
        | {
            input: { query: { accountId?: string; username?: string } }
            output: ColumnItem[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { accountId?: string; username?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { accountId?: string; username?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { accountId?: string; username?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { query: { accountId?: string } } & { form: UserColumnRequestBody }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { accountId?: string } } & { form: UserColumnRequestBody }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { accountId?: string } } & { form: UserColumnRequestBody }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { accountId?: string } } & { form: UserColumnRequestBody }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { query: { accountId?: string } } & { form: UserColumnRequestBody }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { query: { accountId?: string } } & { form: UserColumnRequestBody }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/rest/api/3/user/email': {
      $get:
        | {
            input: { query: { accountId: string } }
            output: UnrestrictedUserEmail
            outputFormat: 'json'
            status: 200
          }
        | { input: { query: { accountId: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { query: { accountId: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { query: { accountId: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { query: { accountId: string } }; output: {}; outputFormat: string; status: 503 }
    }
  } & {
    '/rest/api/3/user/email/bulk': {
      $get:
        | {
            input: { query: { accountId: unknown } }
            output: UnrestrictedUserEmail
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { accountId: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { accountId: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { accountId: unknown } }
            output: {}
            outputFormat: string
            status: 503
          }
    }
  } & {
    '/rest/api/3/user/groups': {
      $get:
        | {
            input: { query: { accountId: string; username?: string; key?: string } }
            output: GroupName[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { accountId: string; username?: string; key?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { accountId: string; username?: string; key?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { accountId: string; username?: string; key?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/user/permission/search': {
      $get:
        | {
            input: {
              query: {
                query?: string
                username?: string
                accountId?: string
                permissions: string
                issueKey?: string
                projectKey?: string
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: User[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                query?: string
                username?: string
                accountId?: string
                permissions: string
                issueKey?: string
                projectKey?: string
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                query?: string
                username?: string
                accountId?: string
                permissions: string
                issueKey?: string
                projectKey?: string
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                query?: string
                username?: string
                accountId?: string
                permissions: string
                issueKey?: string
                projectKey?: string
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: {
                query?: string
                username?: string
                accountId?: string
                permissions: string
                issueKey?: string
                projectKey?: string
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: {
              query: {
                query?: string
                username?: string
                accountId?: string
                permissions: string
                issueKey?: string
                projectKey?: string
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/rest/api/3/user/picker': {
      $get:
        | {
            input: {
              query: {
                query: string
                maxResults?: unknown
                showAvatar?: string
                exclude?: unknown
                excludeAccountIds?: unknown
                avatarSize?: string
                excludeConnectUsers?: string
              }
            }
            output: FoundUsers
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                query: string
                maxResults?: unknown
                showAvatar?: string
                exclude?: unknown
                excludeAccountIds?: unknown
                avatarSize?: string
                excludeConnectUsers?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                query: string
                maxResults?: unknown
                showAvatar?: string
                exclude?: unknown
                excludeAccountIds?: unknown
                avatarSize?: string
                excludeConnectUsers?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                query: string
                maxResults?: unknown
                showAvatar?: string
                exclude?: unknown
                excludeAccountIds?: unknown
                avatarSize?: string
                excludeConnectUsers?: string
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/rest/api/3/user/properties': {
      $get:
        | {
            input: { query: { accountId?: string; userKey?: string; username?: string } }
            output: PropertyKeys
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { accountId?: string; userKey?: string; username?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { accountId?: string; userKey?: string; username?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { accountId?: string; userKey?: string; username?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { accountId?: string; userKey?: string; username?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/user/properties/:propertyKey': {
      $delete:
        | {
            input: { param: { propertyKey: string } } & {
              query: { accountId?: string; userKey?: string; username?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { propertyKey: string } } & {
              query: { accountId?: string; userKey?: string; username?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { propertyKey: string } } & {
              query: { accountId?: string; userKey?: string; username?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { propertyKey: string } } & {
              query: { accountId?: string; userKey?: string; username?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { propertyKey: string } } & {
              query: { accountId?: string; userKey?: string; username?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $get:
        | {
            input: { param: { propertyKey: string } } & {
              query: { accountId?: string; userKey?: string; username?: string }
            }
            output: EntityProperty
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { propertyKey: string } } & {
              query: { accountId?: string; userKey?: string; username?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { propertyKey: string } } & {
              query: { accountId?: string; userKey?: string; username?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { propertyKey: string } } & {
              query: { accountId?: string; userKey?: string; username?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { propertyKey: string } } & {
              query: { accountId?: string; userKey?: string; username?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { propertyKey: string } } & {
              query: { accountId?: string; userKey?: string; username?: string }
            } & { json: any }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { propertyKey: string } } & {
              query: { accountId?: string; userKey?: string; username?: string }
            } & { json: any }
            output: any
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { propertyKey: string } } & {
              query: { accountId?: string; userKey?: string; username?: string }
            } & { json: any }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { propertyKey: string } } & {
              query: { accountId?: string; userKey?: string; username?: string }
            } & { json: any }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { propertyKey: string } } & {
              query: { accountId?: string; userKey?: string; username?: string }
            } & { json: any }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { propertyKey: string } } & {
              query: { accountId?: string; userKey?: string; username?: string }
            } & { json: any }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { propertyKey: string } } & {
              query: { accountId?: string; userKey?: string; username?: string }
            } & { json: any }
            output: {}
            outputFormat: string
            status: 405
          }
    }
  } & {
    '/rest/api/3/user/search': {
      $get:
        | {
            input: {
              query: {
                query?: string
                username?: string
                accountId?: string
                startAt?: unknown
                maxResults?: unknown
                property?: string
              }
            }
            output: User[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                query?: string
                username?: string
                accountId?: string
                startAt?: unknown
                maxResults?: unknown
                property?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                query?: string
                username?: string
                accountId?: string
                startAt?: unknown
                maxResults?: unknown
                property?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                query?: string
                username?: string
                accountId?: string
                startAt?: unknown
                maxResults?: unknown
                property?: string
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/rest/api/3/user/search/query': {
      $get:
        | {
            input: { query: { query: string; startAt?: unknown; maxResults?: unknown } }
            output: PageBeanUser
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { query: string; startAt?: unknown; maxResults?: unknown } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { query: string; startAt?: unknown; maxResults?: unknown } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { query: string; startAt?: unknown; maxResults?: unknown } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { query: string; startAt?: unknown; maxResults?: unknown } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 408
          }
    }
  } & {
    '/rest/api/3/user/search/query/key': {
      $get:
        | {
            input: { query: { query: string; startAt?: unknown; maxResult?: unknown } }
            output: PageBeanUserKey
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { query: string; startAt?: unknown; maxResult?: unknown } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { query: string; startAt?: unknown; maxResult?: unknown } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { query: string; startAt?: unknown; maxResult?: unknown } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { query: string; startAt?: unknown; maxResult?: unknown } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 408
          }
    }
  } & {
    '/rest/api/3/user/viewissue/search': {
      $get:
        | {
            input: {
              query: {
                query?: string
                username?: string
                accountId?: string
                issueKey?: string
                projectKey?: string
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: User[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                query?: string
                username?: string
                accountId?: string
                issueKey?: string
                projectKey?: string
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                query?: string
                username?: string
                accountId?: string
                issueKey?: string
                projectKey?: string
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                query?: string
                username?: string
                accountId?: string
                issueKey?: string
                projectKey?: string
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: {
              query: {
                query?: string
                username?: string
                accountId?: string
                issueKey?: string
                projectKey?: string
                startAt?: unknown
                maxResults?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/rest/api/3/users': {
      $get:
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; expand?: string } }
            output: User[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; expand?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; expand?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; expand?: string } }
            output: {}
            outputFormat: string
            status: 409
          }
    }
  } & {
    '/rest/api/3/users/search': {
      $get:
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; expand?: string } }
            output: User[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; expand?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; expand?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown; expand?: string } }
            output: {}
            outputFormat: string
            status: 409
          }
    }
  } & {
    '/rest/api/3/version': {
      $post:
        | { input: { json: Version }; output: Version; outputFormat: 'json'; status: 201 }
        | { input: { json: Version }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: Version }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: Version }; output: {}; outputFormat: string; status: 404 }
        | {
            input: { json: Version }
            output: LimitExceededResponseBean
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/rest/api/3/version/:id': {
      $delete:
        | {
            input: { param: { id: string } } & {
              query: { moveFixIssuesTo?: string; moveAffectedIssuesTo?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string } } & {
              query: { moveFixIssuesTo?: string; moveAffectedIssuesTo?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string } } & {
              query: { moveFixIssuesTo?: string; moveAffectedIssuesTo?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: string } } & {
              query: { moveFixIssuesTo?: string; moveAffectedIssuesTo?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $get:
        | {
            input: { param: { id: string } } & { query: { expand?: string } }
            output: Version
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { expand?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { expand?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { id: string } } & { json: Version }
            output: Version
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: Version }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string } } & { json: Version }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: string } } & { json: Version }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/version/:id/mergeto/:moveIssuesTo': {
      $put:
        | {
            input: { param: { id: string; moveIssuesTo: string } }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { id: string; moveIssuesTo: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string; moveIssuesTo: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: string; moveIssuesTo: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/version/:id/move': {
      $post:
        | {
            input: { param: { id: string } } & { json: VersionMoveBean }
            output: Version
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: VersionMoveBean }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string } } & { json: VersionMoveBean }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: string } } & { json: VersionMoveBean }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/version/:id/relatedIssueCounts': {
      $get:
        | {
            input: { param: { id: string } }
            output: VersionIssueCounts
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/rest/api/3/version/:id/relatedwork': {
      $get:
        | {
            input: { param: { id: string } }
            output: VersionRelatedWork[]
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 500 }
      $post:
        | {
            input: { param: { id: string } } & { json: VersionRelatedWork }
            output: VersionRelatedWork
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: string } } & { json: VersionRelatedWork }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string } } & { json: VersionRelatedWork }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: string } } & { json: VersionRelatedWork }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: string } } & { json: VersionRelatedWork }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { id: string } } & { json: VersionRelatedWork }
            output: VersionRelatedWork
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: VersionRelatedWork }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string } } & { json: VersionRelatedWork }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: string } } & { json: VersionRelatedWork }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: string } } & { json: VersionRelatedWork }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/version/:id/removeAndSwap': {
      $post:
        | {
            input: { param: { id: string } } & { json: DeleteAndReplaceVersionBean }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { id: string } } & { json: DeleteAndReplaceVersionBean }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string } } & { json: DeleteAndReplaceVersionBean }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: string } } & { json: DeleteAndReplaceVersionBean }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/version/:id/unresolvedIssueCount': {
      $get:
        | {
            input: { param: { id: string } }
            output: VersionUnresolvedIssuesCount
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/rest/api/3/version/:versionId/relatedwork/:relatedWorkId': {
      $delete:
        | {
            input: { param: { versionId: string; relatedWorkId: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { versionId: string; relatedWorkId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { versionId: string; relatedWorkId: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { versionId: string; relatedWorkId: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { versionId: string; relatedWorkId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/webhook': {
      $delete:
        | { input: { json: ContainerForWebhookIDs }; output: {}; outputFormat: string; status: 202 }
        | {
            input: { json: ContainerForWebhookIDs }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: ContainerForWebhookIDs }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
      $get:
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown } }
            output: PageBeanWebhook
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
      $post:
        | {
            input: { json: WebhookRegistrationDetails }
            output: ContainerForRegisteredWebhooks
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: WebhookRegistrationDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: WebhookRegistrationDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/rest/api/3/webhook/failed': {
      $get:
        | {
            input: { query: { maxResults?: unknown; after?: unknown } }
            output: FailedWebhooks
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { maxResults?: unknown; after?: unknown } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { maxResults?: unknown; after?: unknown } }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/rest/api/3/webhook/refresh': {
      $put:
        | {
            input: { json: ContainerForWebhookIDs }
            output: WebhooksExpirationDate
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: ContainerForWebhookIDs }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: ContainerForWebhookIDs }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/rest/api/3/workflow/history': {
      $post:
        | {
            input: { json: WorkflowHistoryReadRequest }
            output: WorkflowHistoryReadResponseDTO
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: WorkflowHistoryReadRequest }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: WorkflowHistoryReadRequest }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/rest/api/3/workflow/history/list': {
      $post:
        | {
            input: { query: { expand?: string } } & { json: WorkflowHistoryListRequest }
            output: WorkflowHistoryListResponseDTO
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { expand?: string } } & { json: WorkflowHistoryListRequest }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { expand?: string } } & { json: WorkflowHistoryListRequest }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/rest/api/3/workflow/rule/config': {
      $get:
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                types: unknown
                keys?: unknown
                workflowNames?: unknown
                withTags?: unknown
                expand?: string
              }
            }
            output: PageBeanWorkflowTransitionRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                types: unknown
                keys?: unknown
                workflowNames?: unknown
                withTags?: unknown
                expand?: string
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                types: unknown
                keys?: unknown
                workflowNames?: unknown
                withTags?: unknown
                expand?: string
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                types: unknown
                keys?: unknown
                workflowNames?: unknown
                withTags?: unknown
                expand?: string
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                types: unknown
                keys?: unknown
                workflowNames?: unknown
                withTags?: unknown
                expand?: string
              }
            }
            output: {}
            outputFormat: string
            status: 503
          }
      $put:
        | {
            input: { json: WorkflowTransitionRulesUpdate }
            output: WorkflowTransitionRulesUpdateErrors
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: WorkflowTransitionRulesUpdate }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: WorkflowTransitionRulesUpdate }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: WorkflowTransitionRulesUpdate }
            output: {}
            outputFormat: string
            status: 503
          }
    }
  } & {
    '/rest/api/3/workflow/rule/config/delete': {
      $put:
        | {
            input: { json: WorkflowsWithTransitionRulesDetails }
            output: WorkflowTransitionRulesUpdateErrors
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: WorkflowsWithTransitionRulesDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: WorkflowsWithTransitionRulesDetails }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/rest/api/3/workflow/search': {
      $get:
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                workflowName?: unknown
                expand?: string
                queryString?: string
                orderBy?:
                  | 'name'
                  | '-name'
                  | '+name'
                  | 'created'
                  | '-created'
                  | '+created'
                  | 'updated'
                  | '+updated'
                  | '-updated'
                isActive?: string
              }
            }
            output: PageBeanWorkflow
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                workflowName?: unknown
                expand?: string
                queryString?: string
                orderBy?:
                  | 'name'
                  | '-name'
                  | '+name'
                  | 'created'
                  | '-created'
                  | '+created'
                  | 'updated'
                  | '+updated'
                  | '-updated'
                isActive?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                workflowName?: unknown
                expand?: string
                queryString?: string
                orderBy?:
                  | 'name'
                  | '-name'
                  | '+name'
                  | 'created'
                  | '-created'
                  | '+created'
                  | 'updated'
                  | '+updated'
                  | '-updated'
                isActive?: string
              }
            }
            output: ErrorCollection
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/rest/api/3/workflow/:entityId': {
      $delete:
        | { input: { param: { entityId: string } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { entityId: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { entityId: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { entityId: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { entityId: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/rest/api/3/workflow/:workflowId/project/:projectId/issueTypeUsages': {
      $get:
        | {
            input: { param: { workflowId: string; projectId: unknown } } & {
              query: { nextPageToken?: string; maxResults?: unknown }
            }
            output: WorkflowProjectIssueTypeUsageDTO
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workflowId: string; projectId: unknown } } & {
              query: { nextPageToken?: string; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { workflowId: string; projectId: unknown } } & {
              query: { nextPageToken?: string; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { workflowId: string; projectId: unknown } } & {
              query: { nextPageToken?: string; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/workflow/:workflowId/projectUsages': {
      $get:
        | {
            input: { param: { workflowId: string } } & {
              query: { nextPageToken?: string; maxResults?: unknown }
            }
            output: WorkflowProjectUsageDTO
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workflowId: string } } & {
              query: { nextPageToken?: string; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { workflowId: string } } & {
              query: { nextPageToken?: string; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { workflowId: string } } & {
              query: { nextPageToken?: string; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/workflow/:workflowId/workflowSchemes': {
      $get:
        | {
            input: { param: { workflowId: string } } & {
              query: { nextPageToken?: string; maxResults?: unknown }
            }
            output: WorkflowSchemeUsageDTO
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workflowId: string } } & {
              query: { nextPageToken?: string; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { workflowId: string } } & {
              query: { nextPageToken?: string; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { workflowId: string } } & {
              query: { nextPageToken?: string; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/workflows': {
      $post:
        | {
            input: { json: WorkflowReadRequest }
            output: WorkflowReadResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: WorkflowReadRequest }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: WorkflowReadRequest }; output: {}; outputFormat: string; status: 401 }
    }
  } & {
    '/rest/api/3/workflows/capabilities': {
      $get:
        | {
            input: { query: { workflowId?: string; projectId?: string; issueTypeId?: string } }
            output: WorkflowCapabilities
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { workflowId?: string; projectId?: string; issueTypeId?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { workflowId?: string; projectId?: string; issueTypeId?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/rest/api/3/workflows/copy': {
      $post:
        | {
            input: { json: WorkflowCopyRequest }
            output: WorkflowCreateResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: WorkflowCopyRequest }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: WorkflowCopyRequest }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: WorkflowCopyRequest }; output: {}; outputFormat: string; status: 404 }
        | { input: { json: WorkflowCopyRequest }; output: {}; outputFormat: string; status: 409 }
    }
  } & {
    '/rest/api/3/workflows/create': {
      $post:
        | {
            input: { json: WorkflowCreateRequest }
            output: WorkflowCreateResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: WorkflowCreateRequest }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: WorkflowCreateRequest }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: WorkflowCreateRequest }; output: {}; outputFormat: string; status: 409 }
    }
  } & {
    '/rest/api/3/workflows/create/validation': {
      $post:
        | {
            input: { json: WorkflowCreateValidateRequest }
            output: WorkflowValidationErrorList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: WorkflowCreateValidateRequest }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: WorkflowCreateValidateRequest }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/rest/api/3/workflows/defaultEditor': {
      $get: { input: {}; output: DefaultWorkflowEditorResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/rest/api/3/workflows/preview': {
      $post:
        | {
            input: { json: WorkflowPreviewRequest }
            output: WorkflowPreviewResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: WorkflowPreviewRequest }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: WorkflowPreviewRequest }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: WorkflowPreviewRequest }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/rest/api/3/workflows/search': {
      $get:
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                expand?: string
                queryString?: string
                orderBy?: string
                scope?: string
                isActive?: string
                projectId?: unknown
              }
            }
            output: WorkflowSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                expand?: string
                queryString?: string
                orderBy?: string
                scope?: string
                isActive?: string
                projectId?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                startAt?: unknown
                maxResults?: unknown
                expand?: string
                queryString?: string
                orderBy?: string
                scope?: string
                isActive?: string
                projectId?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/rest/api/3/workflows/update': {
      $post:
        | {
            input: { json: WorkflowUpdateRequest }
            output: WorkflowUpdateResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: WorkflowUpdateRequest }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: WorkflowUpdateRequest }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: WorkflowUpdateRequest }; output: {}; outputFormat: string; status: 409 }
    }
  } & {
    '/rest/api/3/workflows/update/validation': {
      $post:
        | {
            input: { json: WorkflowUpdateValidateRequestBean }
            output: WorkflowValidationErrorList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: WorkflowUpdateValidateRequestBean }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: WorkflowUpdateValidateRequestBean }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/rest/api/3/workflowscheme': {
      $get:
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown } }
            output: PageBeanWorkflowScheme
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { startAt?: unknown; maxResults?: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
      $post:
        | {
            input: { json: WorkflowScheme }
            output: WorkflowScheme
            outputFormat: 'json'
            status: 201
          }
        | { input: { json: WorkflowScheme }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: WorkflowScheme }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: WorkflowScheme }; output: {}; outputFormat: string; status: 403 }
    }
  } & {
    '/rest/api/3/workflowscheme/project': {
      $get:
        | {
            input: { query: { projectId: unknown } }
            output: ContainerOfWorkflowSchemeAssociations
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { projectId: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { projectId: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { projectId: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
      $put:
        | {
            input: { json: WorkflowSchemeProjectAssociation }
            output: any
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { json: WorkflowSchemeProjectAssociation }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: WorkflowSchemeProjectAssociation }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: WorkflowSchemeProjectAssociation }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: WorkflowSchemeProjectAssociation }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/workflowscheme/project/switch': {
      $post:
        | {
            input: { json: WorkflowSchemeProjectSwitchBean }
            output: TaskProgressBeanObject
            outputFormat: 'json'
            status: 303
          }
        | {
            input: { json: WorkflowSchemeProjectSwitchBean }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: WorkflowSchemeProjectSwitchBean }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: WorkflowSchemeProjectSwitchBean }
            output: {}
            outputFormat: string
            status: 409
          }
    }
  } & {
    '/rest/api/3/workflowscheme/read': {
      $post:
        | {
            input: { json: WorkflowSchemeReadRequest }
            output: WorkflowSchemeReadResponse[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: WorkflowSchemeReadRequest }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: WorkflowSchemeReadRequest }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/rest/api/3/workflowscheme/update': {
      $post:
        | {
            input: { json: WorkflowSchemeUpdateRequest }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: WorkflowSchemeUpdateRequest }
            output: TaskProgressBeanObject
            outputFormat: 'json'
            status: 303
          }
        | {
            input: { json: WorkflowSchemeUpdateRequest }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: WorkflowSchemeUpdateRequest }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: WorkflowSchemeUpdateRequest }
            output: {}
            outputFormat: string
            status: 409
          }
    }
  } & {
    '/rest/api/3/workflowscheme/update/mappings': {
      $post:
        | {
            input: { json: WorkflowSchemeUpdateRequiredMappingsRequest }
            output: WorkflowSchemeUpdateRequiredMappingsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: WorkflowSchemeUpdateRequiredMappingsRequest }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: WorkflowSchemeUpdateRequiredMappingsRequest }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/rest/api/3/workflowscheme/:id': {
      $delete:
        | { input: { param: { id: unknown } }; output: any; outputFormat: 'json'; status: 204 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
      $get:
        | {
            input: { param: { id: unknown } } & { query: { returnDraftIfExists?: string } }
            output: WorkflowScheme
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { query: { returnDraftIfExists?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { query: { returnDraftIfExists?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: unknown } } & { query: { returnDraftIfExists?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { id: unknown } } & { json: WorkflowScheme }
            output: WorkflowScheme
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { json: WorkflowScheme }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: WorkflowScheme }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { json: WorkflowScheme }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: unknown } } & { json: WorkflowScheme }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/workflowscheme/:id/createdraft': {
      $post:
        | {
            input: { param: { id: unknown } }
            output: WorkflowScheme
            outputFormat: 'json'
            status: 201
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 403 }
    }
  } & {
    '/rest/api/3/workflowscheme/:id/default': {
      $delete:
        | {
            input: { param: { id: unknown } } & { query: { updateDraftIfNeeded?: string } }
            output: WorkflowScheme
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { query: { updateDraftIfNeeded?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { query: { updateDraftIfNeeded?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { query: { updateDraftIfNeeded?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: unknown } } & { query: { updateDraftIfNeeded?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $get:
        | {
            input: { param: { id: unknown } } & { query: { returnDraftIfExists?: string } }
            output: DefaultWorkflow
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { query: { returnDraftIfExists?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { query: { returnDraftIfExists?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: unknown } } & { query: { returnDraftIfExists?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { id: unknown } } & { json: DefaultWorkflow }
            output: WorkflowScheme
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { json: DefaultWorkflow }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: DefaultWorkflow }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { json: DefaultWorkflow }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: unknown } } & { json: DefaultWorkflow }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/workflowscheme/:id/draft': {
      $delete:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
      $get:
        | {
            input: { param: { id: unknown } }
            output: WorkflowScheme
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
      $put:
        | {
            input: { param: { id: unknown } } & { json: WorkflowScheme }
            output: WorkflowScheme
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { json: WorkflowScheme }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: WorkflowScheme }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { json: WorkflowScheme }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: unknown } } & { json: WorkflowScheme }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/workflowscheme/:id/draft/default': {
      $delete:
        | {
            input: { param: { id: unknown } }
            output: WorkflowScheme
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
      $get:
        | {
            input: { param: { id: unknown } }
            output: DefaultWorkflow
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
      $put:
        | {
            input: { param: { id: unknown } } & { json: DefaultWorkflow }
            output: WorkflowScheme
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { json: DefaultWorkflow }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: DefaultWorkflow }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { json: DefaultWorkflow }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: unknown } } & { json: DefaultWorkflow }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/workflowscheme/:id/draft/issuetype/:issueType': {
      $delete:
        | {
            input: { param: { id: unknown; issueType: string } }
            output: WorkflowScheme
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown; issueType: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown; issueType: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: unknown; issueType: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $get:
        | {
            input: { param: { id: unknown; issueType: string } }
            output: IssueTypeWorkflowMapping
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown; issueType: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown; issueType: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: unknown; issueType: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { id: unknown; issueType: string } } & {
              json: IssueTypeWorkflowMapping
            }
            output: WorkflowScheme
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown; issueType: string } } & {
              json: IssueTypeWorkflowMapping
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: unknown; issueType: string } } & {
              json: IssueTypeWorkflowMapping
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown; issueType: string } } & {
              json: IssueTypeWorkflowMapping
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: unknown; issueType: string } } & {
              json: IssueTypeWorkflowMapping
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/workflowscheme/:id/draft/publish': {
      $post:
        | {
            input: { param: { id: unknown } } & { query: { validateOnly?: string } } & {
              json: PublishDraftWorkflowScheme
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: unknown } } & { query: { validateOnly?: string } } & {
              json: PublishDraftWorkflowScheme
            }
            output: TaskProgressBeanObject
            outputFormat: 'json'
            status: 303
          }
        | {
            input: { param: { id: unknown } } & { query: { validateOnly?: string } } & {
              json: PublishDraftWorkflowScheme
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { query: { validateOnly?: string } } & {
              json: PublishDraftWorkflowScheme
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { query: { validateOnly?: string } } & {
              json: PublishDraftWorkflowScheme
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: unknown } } & { query: { validateOnly?: string } } & {
              json: PublishDraftWorkflowScheme
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/workflowscheme/:id/draft/workflow': {
      $delete:
        | {
            input: { param: { id: unknown } } & { query: { workflowName: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { query: { workflowName: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { query: { workflowName: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: unknown } } & { query: { workflowName: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $get:
        | {
            input: { param: { id: unknown } } & { query: { workflowName?: string } }
            output: IssueTypesWorkflowMapping
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { query: { workflowName?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { query: { workflowName?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: unknown } } & { query: { workflowName?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { id: unknown } } & { query: { workflowName: string } } & {
              json: IssueTypesWorkflowMapping
            }
            output: WorkflowScheme
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { query: { workflowName: string } } & {
              json: IssueTypesWorkflowMapping
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { query: { workflowName: string } } & {
              json: IssueTypesWorkflowMapping
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { query: { workflowName: string } } & {
              json: IssueTypesWorkflowMapping
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: unknown } } & { query: { workflowName: string } } & {
              json: IssueTypesWorkflowMapping
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/workflowscheme/:id/issuetype/:issueType': {
      $delete:
        | {
            input: { param: { id: unknown; issueType: string } } & {
              query: { updateDraftIfNeeded?: string }
            }
            output: WorkflowScheme
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown; issueType: string } } & {
              query: { updateDraftIfNeeded?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: unknown; issueType: string } } & {
              query: { updateDraftIfNeeded?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown; issueType: string } } & {
              query: { updateDraftIfNeeded?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: unknown; issueType: string } } & {
              query: { updateDraftIfNeeded?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $get:
        | {
            input: { param: { id: unknown; issueType: string } } & {
              query: { returnDraftIfExists?: string }
            }
            output: IssueTypeWorkflowMapping
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown; issueType: string } } & {
              query: { returnDraftIfExists?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown; issueType: string } } & {
              query: { returnDraftIfExists?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: unknown; issueType: string } } & {
              query: { returnDraftIfExists?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { id: unknown; issueType: string } } & {
              json: IssueTypeWorkflowMapping
            }
            output: WorkflowScheme
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown; issueType: string } } & {
              json: IssueTypeWorkflowMapping
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: unknown; issueType: string } } & {
              json: IssueTypeWorkflowMapping
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown; issueType: string } } & {
              json: IssueTypeWorkflowMapping
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: unknown; issueType: string } } & {
              json: IssueTypeWorkflowMapping
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/workflowscheme/:id/workflow': {
      $delete:
        | {
            input: { param: { id: unknown } } & {
              query: { workflowName: string; updateDraftIfNeeded?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              query: { workflowName: string; updateDraftIfNeeded?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              query: { workflowName: string; updateDraftIfNeeded?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & {
              query: { workflowName: string; updateDraftIfNeeded?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: unknown } } & {
              query: { workflowName: string; updateDraftIfNeeded?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $get:
        | {
            input: { param: { id: unknown } } & {
              query: { workflowName?: string; returnDraftIfExists?: string }
            }
            output: IssueTypesWorkflowMapping
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              query: { workflowName?: string; returnDraftIfExists?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & {
              query: { workflowName?: string; returnDraftIfExists?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: unknown } } & {
              query: { workflowName?: string; returnDraftIfExists?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { id: unknown } } & { query: { workflowName: string } } & {
              json: IssueTypesWorkflowMapping
            }
            output: WorkflowScheme
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { query: { workflowName: string } } & {
              json: IssueTypesWorkflowMapping
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { query: { workflowName: string } } & {
              json: IssueTypesWorkflowMapping
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { query: { workflowName: string } } & {
              json: IssueTypesWorkflowMapping
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: unknown } } & { query: { workflowName: string } } & {
              json: IssueTypesWorkflowMapping
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/workflowscheme/:workflowSchemeId/projectUsages': {
      $get:
        | {
            input: { param: { workflowSchemeId: string } } & {
              query: { nextPageToken?: string; maxResults?: unknown }
            }
            output: WorkflowSchemeProjectUsageDTO
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workflowSchemeId: string } } & {
              query: { nextPageToken?: string; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { workflowSchemeId: string } } & {
              query: { nextPageToken?: string; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { workflowSchemeId: string } } & {
              query: { nextPageToken?: string; maxResults?: unknown }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/rest/api/3/worklog/deleted': {
      $get:
        | {
            input: { query: { since?: unknown } }
            output: ChangedWorklogs
            outputFormat: 'json'
            status: 200
          }
        | { input: { query: { since?: unknown } }; output: {}; outputFormat: string; status: 401 }
    }
  } & {
    '/rest/api/3/worklog/list': {
      $post:
        | {
            input: { query: { expand?: string } } & { json: WorklogIdsRequestBean }
            output: Worklog[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { expand?: string } } & { json: WorklogIdsRequestBean }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { expand?: string } } & { json: WorklogIdsRequestBean }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/rest/api/3/worklog/updated': {
      $get:
        | {
            input: { query: { since?: unknown; expand?: string } }
            output: ChangedWorklogs
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { since?: unknown; expand?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/rest/atlassian-connect/1/addons/:addonKey/properties': {
      $get:
        | {
            input: { param: { addonKey: string } }
            output: PropertyKeys
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { addonKey: string } }
            output: OperationMessage
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/rest/atlassian-connect/1/addons/:addonKey/properties/:propertyKey': {
      $delete:
        | {
            input: { param: { addonKey: string; propertyKey: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { addonKey: string; propertyKey: string } }
            output: OperationMessage
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { addonKey: string; propertyKey: string } }
            output: OperationMessage
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { addonKey: string; propertyKey: string } }
            output: OperationMessage
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { addonKey: string; propertyKey: string } }
            output: OperationMessage
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { addonKey: string; propertyKey: string } }
            output: EntityProperty
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { addonKey: string; propertyKey: string } }
            output: OperationMessage
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { addonKey: string; propertyKey: string } }
            output: OperationMessage
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { addonKey: string; propertyKey: string } }
            output: OperationMessage
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { addonKey: string; propertyKey: string } } & { json: any }
            output: OperationMessage
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { addonKey: string; propertyKey: string } } & { json: any }
            output: OperationMessage
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { addonKey: string; propertyKey: string } } & { json: any }
            output: OperationMessage
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { addonKey: string; propertyKey: string } } & { json: any }
            output: OperationMessage
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { addonKey: string; propertyKey: string } } & { json: any }
            output: OperationMessage
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/rest/atlassian-connect/1/app/module/dynamic': {
      $delete:
        | {
            input: { query: { moduleKey?: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { query: { moduleKey?: unknown } }
            output: ErrorMessage
            outputFormat: 'json'
            status: 401
          }
      $get:
        | { input: {}; output: ConnectModules; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorMessage; outputFormat: 'json'; status: 401 }
      $post:
        | { input: { json: ConnectModules }; output: {}; outputFormat: string; status: 200 }
        | {
            input: { json: ConnectModules }
            output: ErrorMessage
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: ConnectModules }
            output: ErrorMessage
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/rest/atlassian-connect/1/migration/field': {
      $put:
        | {
            input: { header: { 'Atlassian-Transfer-Id': string } } & {
              json: ConnectCustomFieldValues
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'Atlassian-Transfer-Id': string } } & {
              json: ConnectCustomFieldValues
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { header: { 'Atlassian-Transfer-Id': string } } & {
              json: ConnectCustomFieldValues
            }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/rest/atlassian-connect/1/migration/properties/:entityType': {
      $put:
        | {
            input: {
              param: {
                entityType:
                  | 'IssueProperty'
                  | 'CommentProperty'
                  | 'DashboardItemProperty'
                  | 'IssueTypeProperty'
                  | 'ProjectProperty'
                  | 'UserProperty'
                  | 'WorklogProperty'
                  | 'BoardProperty'
                  | 'SprintProperty'
              }
            } & { header: { 'Atlassian-Transfer-Id': string } } & { json: EntityPropertyDetails[] }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: {
                entityType:
                  | 'IssueProperty'
                  | 'CommentProperty'
                  | 'DashboardItemProperty'
                  | 'IssueTypeProperty'
                  | 'ProjectProperty'
                  | 'UserProperty'
                  | 'WorklogProperty'
                  | 'BoardProperty'
                  | 'SprintProperty'
              }
            } & { header: { 'Atlassian-Transfer-Id': string } } & { json: EntityPropertyDetails[] }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              param: {
                entityType:
                  | 'IssueProperty'
                  | 'CommentProperty'
                  | 'DashboardItemProperty'
                  | 'IssueTypeProperty'
                  | 'ProjectProperty'
                  | 'UserProperty'
                  | 'WorklogProperty'
                  | 'BoardProperty'
                  | 'SprintProperty'
              }
            } & { header: { 'Atlassian-Transfer-Id': string } } & { json: EntityPropertyDetails[] }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/rest/atlassian-connect/1/migration/workflow/rule/search': {
      $post:
        | {
            input: { header: { 'Atlassian-Transfer-Id': string } } & { json: WorkflowRulesSearch }
            output: WorkflowRulesSearchDetails
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'Atlassian-Transfer-Id': string } } & { json: WorkflowRulesSearch }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { header: { 'Atlassian-Transfer-Id': string } } & { json: WorkflowRulesSearch }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/rest/atlassian-connect/1/migration/:connectKey/:jiraIssueFieldsKey/task': {
      $get:
        | {
            input: { param: { connectKey: string; jiraIssueFieldsKey: string } }
            output: TaskProgress
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { connectKey: string; jiraIssueFieldsKey: string } }
            output: OperationMessage
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { connectKey: string; jiraIssueFieldsKey: string } }
            output: OperationMessage
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: { param: { connectKey: string; jiraIssueFieldsKey: string } } & {
              query: { retriggerCompletedMigration?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { connectKey: string; jiraIssueFieldsKey: string } } & {
              query: { retriggerCompletedMigration?: string }
            }
            output: OperationMessage
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { connectKey: string; jiraIssueFieldsKey: string } } & {
              query: { retriggerCompletedMigration?: string }
            }
            output: OperationMessage
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { connectKey: string; jiraIssueFieldsKey: string } } & {
              query: { retriggerCompletedMigration?: string }
            }
            output: OperationMessage
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/rest/atlassian-connect/1/service-registry': {
      $get:
        | {
            input: { query: { serviceIds: unknown } }
            output: ServiceRegistry[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { serviceIds: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { serviceIds: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { serviceIds: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { serviceIds: unknown } }
            output: {}
            outputFormat: string
            status: 500
          }
        | {
            input: { query: { serviceIds: unknown } }
            output: {}
            outputFormat: string
            status: 501
          }
        | {
            input: { query: { serviceIds: unknown } }
            output: {}
            outputFormat: string
            status: 504
          }
    }
  } & {
    '/rest/forge/1/app/properties': {
      $get:
        | {
            input: {}
            output: { keys?: { key?: string; self?: string }[] }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
    }
  } & {
    '/rest/forge/1/app/properties/:propertyKey': {
      $delete:
        | {
            input: { param: { propertyKey: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { propertyKey: string } }
            output: OperationMessage
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { propertyKey: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { propertyKey: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { propertyKey: string } }
            output: OperationMessage
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { propertyKey: string } }
            output: { key?: string; value?: any }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { propertyKey: string } }
            output: OperationMessage
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { propertyKey: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { propertyKey: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { propertyKey: string } }
            output: OperationMessage
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { propertyKey: string } } & { json: any }
            output: OperationMessage
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { propertyKey: string } } & { json: any }
            output: OperationMessage
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { propertyKey: string } } & { json: any }
            output: OperationMessage
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { propertyKey: string } } & { json: any }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { propertyKey: string } } & { json: any }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/rest/internal/api/latest/worklog/bulk': {
      $post:
        | {
            input: { json: BulkWorklogKeyRequestBean }
            output: BulkWorklogKeyResponseBean
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: BulkWorklogKeyRequestBean }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: BulkWorklogKeyRequestBean }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: BulkWorklogKeyRequestBean }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  },
  '/'
>
export default routes
