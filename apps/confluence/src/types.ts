type OperationCheckResult = {
  operation:
    | 'administer'
    | 'archive'
    | 'clear_permissions'
    | 'copy'
    | 'create'
    | 'create_space'
    | 'delete'
    | 'export'
    | 'move'
    | 'purge'
    | 'purge_version'
    | 'read'
    | 'restore'
    | 'restrict_content'
    | 'update'
    | 'use'
  targetType: string
}
type GenericUserName = string | null
type GenericUserKey = string | null
type GenericAccountId = string | null
type AffectedObject = { name: string; objectType: string }
type ChangedValue = {
  name: string
  oldValue: string
  hiddenOldValue?: string
  newValue: string
  hiddenNewValue?: string
}
type AuditRecord = {
  author: {
    type: 'user'
    displayName: string
    operations?: OperationCheckResult[] | null
    username?: GenericUserName
    userKey?: GenericUserKey
    accountId?: GenericAccountId
    accountType?: string
    externalCollaborator?: boolean
    isExternalCollaborator?: boolean
    isGuest?: boolean
    publicName?: string
  }
  remoteAddress: string
  creationDate: bigint
  summary: string
  description: string
  category: string
  sysAdmin: boolean
  superAdmin?: boolean
  affectedObject: AffectedObject
  changedValues: ChangedValue[]
  associatedObjects: AffectedObject[]
}
type GenericLinks = { [key: string]: { [key: string]: unknown } | string }
type AuditRecordArray = {
  results: AuditRecord[]
  start: number
  limit: number
  size: number
  _links: GenericLinks
}
type AuditRecordCreate = {
  author?: {
    type: 'user'
    displayName?: string
    operations?: OperationCheckResult[]
    username?: GenericUserName
    userKey?: GenericUserKey
  }
  remoteAddress: string
  creationDate?: bigint
  summary?: string
  description?: string
  category?: string
  sysAdmin?: boolean
  affectedObject?: AffectedObject
  changedValues?: ChangedValue[]
  associatedObjects?: AffectedObject[]
}
type RetentionPeriod = {
  number: number
  units:
    | 'NANOS'
    | 'MICROS'
    | 'MILLIS'
    | 'SECONDS'
    | 'MINUTES'
    | 'HOURS'
    | 'HALF_DAYS'
    | 'DAYS'
    | 'WEEKS'
    | 'MONTHS'
    | 'YEARS'
    | 'DECADES'
    | 'CENTURIES'
    | 'MILLENNIA'
    | 'ERAS'
    | 'FOREVER'
}
type LongTask = { ari?: string; id: string; links: { status?: string } }
type ContentBlueprintDraft = {
  version: { number: number }
  title: string
  type: 'page'
  status?: 'current'
  space?: { key: string }
  ancestors?: { id: string }[] | null
}
type Icon = { path: string; width: number; height: number; isDefault: boolean } | null
type SpaceDescription = {
  value: string
  representation: 'plain' | 'view'
  embeddedContent: { [key: string]: unknown }[]
}
type Label = { prefix: string; name: string; id: string; label: string }
type LabelArray = {
  results: Label[]
  start?: number
  limit?: number
  size: number
  _links?: GenericLinks
}
type UserDetails = {
  business?: { position?: string; department?: string; location?: string }
  personal?: { phone?: string; im?: string; website?: string; email?: string }
}
type User = {
  type: 'known' | 'unknown' | 'anonymous' | 'user'
  username?: GenericUserName
  userKey?: GenericUserKey
  accountId?: GenericAccountId
  accountType?: 'atlassian' | 'app' | ''
  email?: string | null
  publicName?: string
  profilePicture?: Icon
  displayName?: string | null
  timeZone?: string | null
  externalCollaborator?: boolean
  isExternalCollaborator?: boolean
  isGuest?: boolean
  operations?: OperationCheckResult[] | null
  details?: UserDetails
  personalSpace?: Space
  _expandable?: { operations?: string; details?: string; personalSpace?: string }
  _links?: GenericLinks
} | null
type Group = {
  type: 'group'
  name: string
  id: string
  usageType?: 'USERBASE_GROUP' | 'TEAM_COLLABORATION'
  managedBy?: 'ADMINS' | 'EXTERNAL' | 'TEAM_MEMBERS' | 'OPEN'
  _links?: GenericLinks
}
type SpacePermission = {
  id?: bigint
  subjects?: {
    user?: { results: User[]; size: number; start?: number; limit?: number }
    group?: { results: Group[]; size: number; start?: number; limit?: number }
    _expandable?: { user?: string; group?: string }
  }
  operation: OperationCheckResult
  anonymousAccess: boolean
  unlicensedAccess: boolean
}
type SpaceSettings = {
  routeOverrideEnabled: boolean
  editor?: { page: string; blogpost: string; default: string }
  contentMode?: 'standard' | 'compact' | null
  spaceKey?: string
  _links: GenericLinks
} | null
type Theme = {
  themeKey: string
  name?: string
  description?: string
  icon?: Icon
  _links?: GenericLinks
}
type MenusLookAndFeel = { hoverOrFocus: { backgroundColor: string }; color: string }
type ButtonLookAndFeel = { backgroundColor: string; color: string } | null
type NavigationLookAndFeel = {
  color: string
  highlightColor?: string | null
  hoverOrFocus: { backgroundColor: string; color: string }
} | null
type SearchFieldLookAndFeel = { backgroundColor: string; color: string } | null
type HeaderLookAndFeel = {
  backgroundColor: string
  button: ButtonLookAndFeel
  primaryNavigation: NavigationLookAndFeel
  secondaryNavigation: NavigationLookAndFeel
  search: SearchFieldLookAndFeel
}
type TopNavigationLookAndFeel = {
  color?: string | null
  highlightColor: string
  hoverOrFocus?: { backgroundColor?: string; color?: string }
}
type HorizontalHeaderLookAndFeel = {
  backgroundColor: string
  button?: ButtonLookAndFeel
  primaryNavigation: TopNavigationLookAndFeel
  secondaryNavigation?: NavigationLookAndFeel
  search?: SearchFieldLookAndFeel
}
type ScreenLookAndFeel = {
  background: string
  backgroundAttachment?: string | null
  backgroundBlendMode?: string | null
  backgroundClip?: string | null
  backgroundColor?: string | null
  backgroundImage?: string | null
  backgroundOrigin?: string | null
  backgroundPosition?: string | null
  backgroundRepeat?: string | null
  backgroundSize?: string | null
  layer?: { width?: string; height?: string } | null
  gutterTop?: string | null
  gutterRight?: string | null
  gutterBottom?: string | null
  gutterLeft?: string | null
}
type ContainerLookAndFeel = {
  background: string
  backgroundAttachment?: string | null
  backgroundBlendMode?: string | null
  backgroundClip?: string | null
  backgroundColor: string | null
  backgroundImage: string | null
  backgroundOrigin?: string | null
  backgroundPosition?: string | null
  backgroundRepeat?: string | null
  backgroundSize: string | null
  padding: string
  borderRadius: string
} | null
type ContentLookAndFeel = {
  screen?: ScreenLookAndFeel
  container?: ContainerLookAndFeel
  header?: ContainerLookAndFeel
  body?: ContainerLookAndFeel
}
type LookAndFeel = {
  headings: { color: string }
  links: { color: string }
  menus: MenusLookAndFeel
  header: HeaderLookAndFeel
  horizontalHeader?: HorizontalHeaderLookAndFeel
  content: ContentLookAndFeel
  bordersAndDividers: { color: string }
  spaceReference?: { [key: string]: unknown } | null
}
type Space = {
  id?: bigint
  key: string
  alias?: string
  name: string
  icon?: Icon
  description?: {
    plain?: SpaceDescription
    view?: SpaceDescription
    _expandable?: { view?: string; plain?: string }
  }
  homepage?: Content
  type: string
  metadata?: { labels?: LabelArray; _expandable?: { [key: string]: unknown } }
  operations?: OperationCheckResult[]
  permissions?: SpacePermission[]
  status: string
  settings?: SpaceSettings
  theme?: Theme
  lookAndFeel?: LookAndFeel
  history?: { createdDate: string; createdBy?: User }
  _expandable: {
    settings?: string
    metadata?: string
    operations?: string
    lookAndFeel?: string
    permissions?: string
    icon?: string
    description?: string
    theme?: string
    history?: string
    homepage?: string
    identifiers?: string
  }
  _links: GenericLinks
} | null
type UsersUserKeys = { users?: User[]; userKeys?: string[]; _links?: GenericLinks } | null
type Version = {
  by?: User
  when: string | null
  friendlyWhen?: string | null
  message?: string | null
  number: number
  minorEdit: boolean
  content?: Content
  collaborators?: UsersUserKeys
  _expandable?: { content?: string; collaborators?: string }
  _links?: GenericLinks
  contentTypeModified?: boolean
  confRev?: string | null
  syncRev?: string | null
  syncRevSource?: string | null
} | null
type ContentHistory = {
  latest: boolean
  createdBy?: User
  ownedBy?: User
  lastOwnedBy?: User
  createdDate?: string
  lastUpdated?: Version
  previousVersion?: Version
  contributors?: { publishers?: UsersUserKeys }
  nextVersion?: Version
  _expandable?: {
    lastUpdated?: string
    previousVersion?: string
    contributors?: string
    nextVersion?: string
    ownedBy?: string
    lastOwnedBy?: string
  }
  _links?: GenericLinks
} | null
type ContentArray = {
  results: Content[]
  start?: number
  limit?: number
  size: number
  _links: GenericLinks
}
type ContentChildren = {
  attachment?: ContentArray
  comment?: ContentArray
  page?: ContentArray
  whiteboard?: ContentArray
  database?: ContentArray
  embed?: ContentArray
  folder?: ContentArray
  _expandable?: {
    attachment?: string
    comment?: string
    page?: string
    whiteboard?: string
    database?: string
    embed?: string
    folder?: string
  }
  _links?: GenericLinks
}
type ContentChildType = {
  attachment?: { value: boolean; _links: GenericLinks }
  comment?: { value: boolean; _links: GenericLinks }
  page?: { value: boolean; _links: GenericLinks }
  _expandable?: {
    all?: string
    attachment?: string
    comment?: string
    page?: string
    whiteboard?: string
    database?: string
    embed?: string
    folder?: string
  }
}
type Container = { [key: string]: unknown } | null
type Embeddable = { [key: string]: unknown }
type EmbeddedContent = { entityId?: bigint; entityType?: string; entity?: Embeddable }
type SuperBatchWebResources = {
  uris?: { all?: string[] | string; css?: string[] | string; js?: string[] | string }
  tags?: { all?: string; css?: string; data?: string; js?: string }
  metatags?: string
  _expandable?: { [key: string]: unknown }
}
type WebResourceDependencies = {
  _expandable?: { uris?: string | { [key: string]: unknown } }
  keys?: string[]
  contexts?: string[]
  uris?: {
    all?: string[] | string
    css?: string[] | string
    js?: string[] | string
    _expandable?: { css?: string[] | string; js?: string[] | string }
  }
  tags?: {
    all?: string
    css?: string
    data?: string
    js?: string
    _expandable?: { [key: string]: unknown }
  }
  superbatch?: SuperBatchWebResources
}
type ContentBody = {
  value: string
  representation:
    | 'view'
    | 'export_view'
    | 'styled_view'
    | 'storage'
    | 'editor'
    | 'editor2'
    | 'anonymous_export_view'
    | 'wiki'
    | 'atlas_doc_format'
    | 'raw'
  embeddedContent?: EmbeddedContent[]
  webresource?: WebResourceDependencies
  mediaToken?: {
    collectionIds?: string[]
    contentId?: string
    expiryDateTime?: string
    fileIds?: string[]
    token?: string
  }
  _expandable?: {
    content?: string
    embeddedContent?: string
    webresource?: string
    mediaToken?: string
  }
  _links?: GenericLinks
}
type UserArray = {
  results: User[]
  start?: number
  limit?: number
  size?: number
  totalSize?: bigint
  _links?: GenericLinks
}
type GroupArray = { results: Group[]; start: number; limit: number; size: number }
type ContentRestriction = {
  operation:
    | 'administer'
    | 'copy'
    | 'create'
    | 'delete'
    | 'export'
    | 'move'
    | 'purge'
    | 'purge_version'
    | 'read'
    | 'restore'
    | 'update'
    | 'use'
  restrictions?: {
    user?: UserArray
    group?: GroupArray
    _expandable?: { user?: string; group?: string }
  }
  content?: Content
  _expandable: { restrictions?: string; content?: string }
  _links: GenericLinks
}
type ContentMetadata = {
  currentuser?: {
    favourited?: { isFavourite?: boolean; favouritedDate?: string }
    lastmodified?: { version?: Version; friendlyLastModified?: string }
    lastcontributed?: { status?: string; when?: string }
    viewed?: { lastSeen?: string; friendlyLastSeen?: string }
    scheduled?: { [key: string]: unknown }
    _expandable?: {
      favourited?: string
      lastmodified?: string
      lastcontributed?: string
      viewed?: string
      scheduled?: string
    }
  }
  properties?: GenericLinks
  frontend?: { [key: string]: unknown }
  labels?: LabelArray | Label[]
}
type Content = {
  id?: string
  type: string
  status: string
  title?: string
  space?: Space
  history?: ContentHistory
  version?: Version
  ancestors?: Content[] | null
  operations?: OperationCheckResult[]
  children?: ContentChildren
  childTypes?: ContentChildType
  descendants?: ContentChildren
  container?: Container
  body?: {
    view?: ContentBody
    export_view?: ContentBody
    styled_view?: ContentBody
    storage?: ContentBody
    wiki?: ContentBody
    editor?: ContentBody
    editor2?: ContentBody
    anonymous_export_view?: ContentBody
    atlas_doc_format?: ContentBody
    dynamic?: ContentBody
    raw?: ContentBody
    _expandable?: {
      editor?: string
      view?: string
      export_view?: string
      styled_view?: string
      storage?: string
      editor2?: string
      anonymous_export_view?: string
      atlas_doc_format?: string
      wiki?: string
      dynamic?: string
      raw?: string
    }
  }
  restrictions?: {
    read?: ContentRestriction
    update?: ContentRestriction
    _expandable?: { read?: string; update?: string }
    _links?: GenericLinks
  }
  metadata?: ContentMetadata
  macroRenderedOutput?: { [key: string]: { [key: string]: unknown } }
  extensions?: { [key: string]: unknown }
  _expandable?: {
    childTypes?: string
    container?: string
    metadata?: string
    operations?: string
    children?: string
    restrictions?: string
    history?: string
    ancestors?: string
    body?: string
    version?: string
    descendants?: string
    space?: string
    extensions?: string
    schedulePublishDate?: string
    schedulePublishInfo?: string
    macroRenderedOutput?: string
  }
  _links?: GenericLinks
} | null
type ContentId = string
type AttachmentPropertiesUpdateBody = {
  id: string
  type: string
  status?: string
  title?: string
  container?: Container
  metadata?: { mediaType?: string }
  extensions?: { [key: string]: unknown }
  version: Version
}
type MacroInstance = {
  name?: string
  body?: string
  parameters?: { [key: string]: unknown }
  _links?: GenericLinks
}
type AsyncId = { asyncId: string }
type LabelCreate = { prefix: string; name: string }
type LabelCreateArray = LabelCreate[]
type WatchUser = {
  type: string
  username?: GenericUserName
  userKey?: GenericUserKey
  accountId: GenericAccountId
  profilePicture: Icon
  displayName: string
  timeZone?: string | null
  operations: OperationCheckResult[] | null
  externalCollaborator: boolean
  isGuest: boolean | null
  isExternalCollaborator: boolean
  details?: UserDetails
  accountType: string
  email: string
  publicName: string
  personalSpace: { [key: string]: unknown } | null
}
type Watch = { type: string; watcher: WatchUser; contentId: bigint }
type WatchArray = {
  results: Watch[]
  start: number
  limit: number
  size: number
  _links: GenericLinks
}
type SpaceWatch = {
  type: string
  watcher: WatchUser
  spaceKey?: string
  labelName?: string
  prefix?: string
}
type SpaceWatchArray = {
  results: SpaceWatch[]
  start: number
  limit: number
  size: number
  _links?: GenericLinks
}
type CopyPageHierarchyTitleOptions = { prefix?: string; replace?: string; search?: string }
type CopyPageHierarchyRequest = {
  copyAttachments?: boolean
  copyPermissions?: boolean
  copyProperties?: boolean
  copyLabels?: boolean
  copyCustomContents?: boolean
  copyDescendants?: boolean
  destinationPageId: ContentId
  titleOptions?: CopyPageHierarchyTitleOptions
}
type CopyPageRequestDestination = {
  type: 'space' | 'existing_page' | 'parent_page' | 'parent_content'
  value: string
}
type ContentBodyCreate = {
  value: string
  representation:
    | 'view'
    | 'export_view'
    | 'styled_view'
    | 'storage'
    | 'editor'
    | 'editor2'
    | 'anonymous_export_view'
    | 'wiki'
    | 'atlas_doc_format'
    | 'plain'
    | 'raw'
}
type CopyPageRequest = {
  copyAttachments?: boolean
  copyPermissions?: boolean
  copyProperties?: boolean
  copyLabels?: boolean
  copyCustomContents?: boolean
  destination: CopyPageRequestDestination
  pageTitle?: string
  body?: { storage?: ContentBodyCreate; editor2?: ContentBodyCreate }
}
type PermissionSubjectWithGroupId = { type: 'user' | 'group'; identifier: string }
type ContentPermissionRequest = {
  subject: PermissionSubjectWithGroupId
  operation: 'read' | 'update' | 'delete'
}
type Message = { translation?: string; args: (string | { [key: string]: unknown })[] }
type PermissionCheckResponse = { hasPermission: boolean; errors?: Message[]; _links?: GenericLinks }
type ContentRestrictionArray = {
  results: ContentRestriction[]
  start: number
  limit: number
  size: number
  restrictionsHash: string
  _links: GenericLinks
}
type ContentRestrictionUpdate = {
  operation: 'read' | 'update'
  restrictions: unknown | unknown
  content?: { id: string }
}
type ContentRestrictionAddOrUpdateArray =
  | { results: ContentRestrictionUpdate[] }
  | ContentRestrictionUpdate[]
type ContentState = { id: bigint; name: string; color: string }
type ContentStateResponse = { contentState?: ContentState; lastUpdated?: string }
type ContentStateRestInput = { name?: string; color?: string; id?: bigint }
type AvailableContentStates = {
  spaceContentStates: ContentState[]
  customContentStates: ContentState[]
}
type VersionRestore = {
  operationKey: 'restore'
  params: { versionNumber: number; message: string; restoreTitle?: boolean }
}
type AsyncContentBody = {
  value?: string
  representation?:
    | 'view'
    | 'export_view'
    | 'styled_view'
    | 'storage'
    | 'editor'
    | 'editor2'
    | 'anonymous_export_view'
    | 'wiki'
    | 'atlas_doc_format'
  renderTaskId?: string
  error?: string
  status?: 'WORKING' | 'QUEUED' | 'FAILED' | 'COMPLETED' | 'RERUNNING'
  embeddedContent?: EmbeddedContent[]
  webresource?: WebResourceDependencies
  mediaToken?: {
    collectionIds?: string[]
    contentId?: string
    expiryDateTime?: string
    fileIds?: string[]
    token?: string
  }
  _expandable?: {
    content?: string
    embeddedContent?: string
    webresource?: string
    mediaToken?: string
  }
  _links?: GenericLinks
}
type ContentBodyConversionInput = {
  to: string
  allowCache?: boolean
  spaceKeyContext?: string
  contentIdContext?: string
  embeddedContentRender?: 'current' | 'version-at-save'
  expand?: string[]
  body: ContentBodyCreate
}
type BulkContentBodyConversionInput = { conversionInputs?: ContentBodyConversionInput[] }
type AsyncIdArray = AsyncId[]
type AsyncContentBodyArray = AsyncContentBody[]
type LabeledContentType = 'page' | 'blogpost' | 'attachment' | 'page_template'
type LabeledContent = { contentType: LabeledContentType; contentId: bigint; title: string }
type LabeledContentPageResponse = {
  results: LabeledContent[]
  start?: number
  limit?: number
  size: number
}
type LabelDetails = { label: Label; associatedContents?: LabeledContentPageResponse }
type GroupArrayWithLinks = {
  results: Group[]
  start: number
  limit: number
  size: number
  totalSize?: bigint
  _links: GenericLinks
}
type GroupName = { name: string }
type AccountId = { accountId: string }
type LongTaskStatus = {
  ari?: string
  id: string
  name: { key: string; args: { [key: string]: unknown }[] }
  elapsedTime: bigint
  percentageComplete: number
  successful: boolean
  finished: boolean
  messages: Message[]
  status?: string
  errors?: Message[]
  additionalDetails?: {
    destinationId?: string
    destinationUrl?: string
    totalPageNeedToCopy?: number
    additionalProperties?: string
  }
}
type LongTaskStatusArray = {
  results: LongTaskStatus[]
  start: number
  limit: number
  size: number
  _links: GenericLinks
}
type LongTaskStatusWithLinks = {
  ari?: string
  id: string
  name: { key: string; args: { [key: string]: unknown }[] }
  elapsedTime: bigint
  percentageComplete: number
  successful: boolean
  finished: boolean
  messages: Message[]
  _links: GenericLinks
  status?: string
  errors?: Message[]
  additionalDetails?: {
    destinationId?: string | null
    destinationUrl?: string
    totalPageNeedToCopy?: number
    additionalProperties?: string
  }
}
type RelationData = { createdBy?: User; createdDate?: string; friendlyCreatedDate?: string }
type Relation = {
  name: string
  relationData?: RelationData
  source?: Content | User | Space
  target?: Content | User | Space
  _expandable?: { relationData?: string; source?: string; target?: string }
  _links: GenericLinks
}
type RelationArray = {
  results: Relation[]
  start: number
  limit: number
  size: number
  _links: GenericLinks
}
type ContainerSummary = { title: string; displayUrl: string }
type Breadcrumb = { label: string; url: string; separator: string }
type SearchResult = {
  content?: Content
  user?: User
  space?: Space
  title: string
  excerpt: string
  url: string
  resultParentContainer?: ContainerSummary
  resultGlobalContainer?: ContainerSummary
  breadcrumbs: Breadcrumb[]
  entityType: string
  iconCssClass: string
  lastModified: string
  friendlyLastModified?: string
  score?: number
}
type SearchPageResponseSearchResult = {
  results: SearchResult[]
  start: number
  limit: number
  size: number
  totalSize: number
  cqlQuery: string
  searchDuration: number
  archivedResultCount?: number
  _links: GenericLinks
}
type LookAndFeelSettings = {
  selected: 'global' | 'custom'
  global: LookAndFeel
  theme?: LookAndFeel
  custom: LookAndFeel
}
type LookAndFeelSelection = { spaceKey: string; lookAndFeelType: 'global' | 'custom' | 'theme' }
type LookAndFeelWithLinks = LookAndFeel & { _links?: GenericLinks }
type SystemInfoEntity = {
  cloudId: string
  commitHash: string
  baseUrl?: string
  fallbackBaseUrl?: string
  edition?: string
  siteTitle?: string
  defaultLocale?: string
  defaultTimeZone?: string
  microsPerimeter?: string
} | null
type ThemeNoLinks = { themeKey: string; name?: string; description?: string; icon?: Icon }
type ThemeArray = {
  results: ThemeNoLinks[]
  start: number
  limit: number
  size: number
  _links: GenericLinks
}
type SpaceDescriptionCreate = { plain: { value?: string; representation?: string } } | null
type GroupCreate = { type: 'group'; id?: string }
type SpacePermissionCreate = {
  subjects?: {
    user?: { results: User[]; size: number }
    group?: { results: GroupCreate[]; size: number }
  }
  operation: OperationCheckResult
  anonymousAccess: boolean
  unlicensedAccess: boolean
}
type SpaceCreate = {
  name: string
  key?: string
  alias?: string
  description?: SpaceDescriptionCreate
  permissions?: SpacePermissionCreate[] | null
}
type SpaceUpdate = {
  name?: string | null
  description?: SpaceDescriptionCreate
  homepage?: { [key: string]: unknown } | null
  type?: string
  status?: string | null
}
type PermissionSubject = { type: 'user' | 'group'; identifier: string }
type SpacePermissionRequest = {
  subject: PermissionSubject
  operation: {
    key:
      | 'administer'
      | 'archive'
      | 'copy'
      | 'create'
      | 'delete'
      | 'export'
      | 'move'
      | 'purge'
      | 'purge_version'
      | 'read'
      | 'restore'
      | 'restrict_content'
      | 'update'
      | 'use'
    target: 'page' | 'blogpost' | 'comment' | 'attachment' | 'space'
  }
  _links?: GenericLinks
}
type SpacePermissionV2 = {
  id: bigint
  subject: PermissionSubject
  operation: {
    key:
      | 'administer'
      | 'archive'
      | 'copy'
      | 'create'
      | 'delete'
      | 'export'
      | 'move'
      | 'purge'
      | 'purge_version'
      | 'read'
      | 'restore'
      | 'restrict_content'
      | 'update'
      | 'use'
    target: 'page' | 'blogpost' | 'comment' | 'attachment' | 'space'
  }
  _links?: GenericLinks
}
type SpacePermissionCustomContent = {
  subject: PermissionSubject
  operations: { key: 'read' | 'create' | 'delete'; target: string; access: boolean }[]
}
type SpaceSettingsUpdate = {
  routeOverrideEnabled?: boolean
  contentMode?: 'standard' | 'compact' | null
}
type ContentStateSettings = {
  contentStatesAllowed: boolean
  customContentStatesAllowed: boolean
  spaceContentStatesAllowed: boolean
  spaceContentStates?: ContentState[]
}
type ThemeUpdate = { themeKey: string }
type ContentTemplateBodyCreate = {
  view?: ContentBodyCreate
  export_view?: ContentBodyCreate
  styled_view?: ContentBodyCreate
  storage?: ContentBodyCreate
  editor?: ContentBodyCreate
  editor2?: ContentBodyCreate
  wiki?: ContentBodyCreate
  atlas_doc_format?: ContentBodyCreate
  anonymous_export_view?: ContentBodyCreate
}
type ContentTemplateUpdate = {
  templateId: string
  name: string
  templateType: 'page'
  body: ContentTemplateBodyCreate
  description?: string
  labels?: Label[]
  space?: { key: string } | null
}
type ContentTemplateBody = {
  view?: ContentBody
  export_view?: ContentBody
  styled_view?: ContentBody
  storage?: ContentBody
  editor?: ContentBody
  editor2?: ContentBody
  wiki?: ContentBody
  atlas_doc_format?: ContentBody
  anonymous_export_view?: ContentBody
}
type ContentTemplate = {
  templateId: string
  originalTemplate?: { pluginKey?: string; moduleKey?: string }
  referencingBlueprint?: string
  name: string
  description: string
  space?: { [key: string]: unknown }
  labels: Label[]
  templateType: string
  editorVersion?: string
  body?: ContentTemplateBody
  _expandable?: { body?: string }
  _links: GenericLinks
}
type ContentTemplateCreate = {
  name: string
  templateType: string
  body: ContentTemplateBodyCreate
  description?: string
  labels?: Label[]
  space?: { key: string } | null
}
type BlueprintTemplate = {
  templateId: string
  originalTemplate: { pluginKey: string; moduleKey: string }
  referencingBlueprint: string
  name: string
  description: string
  space?: { [key: string]: unknown }
  labels: Label[]
  templateType: string
  editorVersion?: string
  body?: ContentTemplateBody
  _expandable?: { body?: string }
  _links: GenericLinks
}
type BlueprintTemplateArray = {
  results: BlueprintTemplate[]
  start: number
  limit: number
  size: number
  _links: GenericLinks
}
type ContentTemplateArray = {
  results: ContentTemplate[]
  start: number
  limit: number
  size: number
  _links: GenericLinks
}
type UserAnonymous = {
  type: string
  profilePicture: Icon
  displayName: string
  operations?: OperationCheckResult[]
  _expandable?: { operations?: string }
  _links: GenericLinks
}
type BulkUserLookup = {
  type: 'known' | 'unknown' | 'anonymous' | 'user'
  username?: GenericUserName
  userKey?: GenericUserKey
  accountId: GenericAccountId
  accountType: string
  email: string
  publicName: string
  profilePicture: Icon
  displayName: string
  timeZone?: string | null
  isExternalCollaborator?: boolean
  isGuest?: boolean
  operations?: OperationCheckResult[]
  details?: UserDetails
  personalSpace?: Space
  _expandable: { operations?: string; details?: string; personalSpace?: string }
  _links: GenericLinks
}
type BulkUserLookupArray = {
  results: BulkUserLookup[]
  start: number
  limit: number
  size: number
  _links: GenericLinks
}
type UserWatch = { watching: boolean }
type AccountIdEmailRecord = { accountId: string; email: string }
type AccountIdEmailRecordArray = AccountIdEmailRecord[]
type UserPropertyKeyArray = {
  results: { key?: string }[]
  start?: number
  limit?: number
  size?: number
  _links?: GenericLinks
}
type UserProperty = {
  key: string
  value: { [key: string]: unknown }
  id: string
  lastModifiedDate: string
  createdDate: string
  _links?: GenericLinks
}
type UserPropertyUpdate = { value: { [key: string]: unknown } }
type UserPropertyCreate = { value: { [key: string]: unknown } }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/wiki/rest/api/audit': {
      $get:
        | {
            input: {
              query: {
                startDate?: string
                endDate?: string
                searchString?: string
                start?: unknown
                limit?: unknown
              }
            }
            output: AuditRecordArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                startDate?: string
                endDate?: string
                searchString?: string
                start?: unknown
                limit?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                startDate?: string
                endDate?: string
                searchString?: string
                start?: unknown
                limit?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
      $post:
        | {
            input: { json: AuditRecordCreate }
            output: AuditRecord
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: AuditRecordCreate }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: AuditRecordCreate }; output: {}; outputFormat: string; status: 401 }
    }
  } & {
    '/wiki/rest/api/audit/export': {
      $get:
        | {
            input: {
              query: {
                startDate?: string
                endDate?: string
                searchString?: string
                format?: 'csv' | 'zip'
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              query: {
                startDate?: string
                endDate?: string
                searchString?: string
                format?: 'csv' | 'zip'
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/wiki/rest/api/audit/retention': {
      $get:
        | { input: {}; output: RetentionPeriod; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
      $put:
        | {
            input: { json: RetentionPeriod }
            output: RetentionPeriod
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: RetentionPeriod }; output: {}; outputFormat: string; status: 403 }
    }
  } & {
    '/wiki/rest/api/audit/since': {
      $get:
        | {
            input: {
              query: {
                number?: unknown
                units?:
                  | 'NANOS'
                  | 'MICROS'
                  | 'MILLIS'
                  | 'SECONDS'
                  | 'MINUTES'
                  | 'HOURS'
                  | 'HALF_DAYS'
                  | 'DAYS'
                  | 'WEEKS'
                  | 'MONTHS'
                  | 'YEARS'
                  | 'DECADES'
                  | 'CENTURIES'
                searchString?: string
                start?: unknown
                limit?: unknown
              }
            }
            output: AuditRecordArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                number?: unknown
                units?:
                  | 'NANOS'
                  | 'MICROS'
                  | 'MILLIS'
                  | 'SECONDS'
                  | 'MINUTES'
                  | 'HOURS'
                  | 'HALF_DAYS'
                  | 'DAYS'
                  | 'WEEKS'
                  | 'MONTHS'
                  | 'YEARS'
                  | 'DECADES'
                  | 'CENTURIES'
                searchString?: string
                start?: unknown
                limit?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/wiki/rest/api/content/archive': {
      $post:
        | {
            input: { json: { pages?: { id: bigint }[]; suppressNotifications?: boolean | null } }
            output: LongTask
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: { pages?: { id: bigint }[]; suppressNotifications?: boolean | null } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: { pages?: { id: bigint }[]; suppressNotifications?: boolean | null } }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/wiki/rest/api/content/blueprint/instance/:draftId': {
      $put:
        | {
            input: { param: { draftId: string } } & {
              query: { status?: string; expand?: unknown }
            } & { json: ContentBlueprintDraft }
            output: Content
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { draftId: string } } & {
              query: { status?: string; expand?: unknown }
            } & { json: ContentBlueprintDraft }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { draftId: string } } & {
              query: { status?: string; expand?: unknown }
            } & { json: ContentBlueprintDraft }
            output: {}
            outputFormat: string
            status: 409
          }
      $post:
        | {
            input: { param: { draftId: string } } & {
              query: { status?: string; expand?: unknown }
            } & { json: ContentBlueprintDraft }
            output: Content
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { draftId: string } } & {
              query: { status?: string; expand?: unknown }
            } & { json: ContentBlueprintDraft }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { draftId: string } } & {
              query: { status?: string; expand?: unknown }
            } & { json: ContentBlueprintDraft }
            output: {}
            outputFormat: string
            status: 409
          }
    }
  } & {
    '/wiki/rest/api/content/search': {
      $get:
        | {
            input: {
              query: {
                cql: string
                cqlcontext?: string
                expand?: unknown
                cursor?: string
                limit?: unknown
              }
            }
            output: ContentArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                cql: string
                cqlcontext?: string
                expand?: unknown
                cursor?: string
                limit?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                cql: string
                cqlcontext?: string
                expand?: unknown
                cursor?: string
                limit?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/wiki/rest/api/content/:id/pageTree': {
      $delete:
        | { input: { param: { id: string } }; output: LongTask; outputFormat: 'json'; status: 202 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/wiki/rest/api/content/:pageId/move/:position/:targetId': {
      $put:
        | {
            input: {
              param: { pageId: string; position: 'before' | 'after' | 'append'; targetId: string }
            }
            output: { pageId?: ContentId }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { pageId: string; position: 'before' | 'after' | 'append'; targetId: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              param: { pageId: string; position: 'before' | 'after' | 'append'; targetId: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              param: { pageId: string; position: 'before' | 'after' | 'append'; targetId: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/content/:id/child/attachment': {
      $put:
        | {
            input: { param: { id: string } } & { query: { status?: 'current' | 'draft' } } & {
              form: { file: File; comment?: File; minorEdit: File }
            }
            output: ContentArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { status?: 'current' | 'draft' } } & {
              form: { file: File; comment?: File; minorEdit: File }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: string } } & { query: { status?: 'current' | 'draft' } } & {
              form: { file: File; comment?: File; minorEdit: File }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $post:
        | {
            input: { param: { id: string } } & { query: { status?: 'current' | 'draft' } } & {
              form: { file: File; comment?: File; minorEdit: File }
            }
            output: ContentArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { status?: 'current' | 'draft' } } & {
              form: { file: File; comment?: File; minorEdit: File }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { status?: 'current' | 'draft' } } & {
              form: { file: File; comment?: File; minorEdit: File }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: string } } & { query: { status?: 'current' | 'draft' } } & {
              form: { file: File; comment?: File; minorEdit: File }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/content/:id/child/attachment/:attachmentId': {
      $put:
        | {
            input: { param: { id: string; attachmentId: string } } & {
              json: AttachmentPropertiesUpdateBody
            }
            output: Content
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string; attachmentId: string } } & {
              json: AttachmentPropertiesUpdateBody
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string; attachmentId: string } } & {
              json: AttachmentPropertiesUpdateBody
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: string; attachmentId: string } } & {
              json: AttachmentPropertiesUpdateBody
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { id: string; attachmentId: string } } & {
              json: AttachmentPropertiesUpdateBody
            }
            output: {}
            outputFormat: string
            status: 409
          }
    }
  } & {
    '/wiki/rest/api/content/:id/child/attachment/:attachmentId/data': {
      $post:
        | {
            input: { param: { id: string; attachmentId: string } } & {
              form: { file: File; comment?: File; minorEdit: File }
            }
            output: Content
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string; attachmentId: string } } & {
              form: { file: File; comment?: File; minorEdit: File }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string; attachmentId: string } } & {
              form: { file: File; comment?: File; minorEdit: File }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/content/:id/child/attachment/:attachmentId/download': {
      $get:
        | {
            input: { param: { id: string; attachmentId: string } } & {
              query: { version?: unknown; status?: unknown }
            }
            output: {}
            outputFormat: string
            status: 302
          }
        | {
            input: { param: { id: string; attachmentId: string } } & {
              query: { version?: unknown; status?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string; attachmentId: string } } & {
              query: { version?: unknown; status?: unknown }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: string; attachmentId: string } } & {
              query: { version?: unknown; status?: unknown }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/content/:id/descendant': {
      $get:
        | {
            input: { param: { id: string } } & { query: { expand?: unknown } }
            output: ContentChildren
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { expand?: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/content/:id/descendant/:type': {
      $get:
        | {
            input: { param: { id: string; type: 'page' | 'comment' | 'attachment' } } & {
              query: {
                depth?: 'all' | 'root' | '<any positive integer argument in the range of 1 and 100>'
                expand?: unknown
                start?: unknown
                limit?: unknown
              }
            }
            output: ContentArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string; type: 'page' | 'comment' | 'attachment' } } & {
              query: {
                depth?: 'all' | 'root' | '<any positive integer argument in the range of 1 and 100>'
                expand?: unknown
                start?: unknown
                limit?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string; type: 'page' | 'comment' | 'attachment' } } & {
              query: {
                depth?: 'all' | 'root' | '<any positive integer argument in the range of 1 and 100>'
                expand?: unknown
                start?: unknown
                limit?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/content/:id/history/:version/macro/id/:macroId': {
      $get:
        | {
            input: { param: { id: string; version: unknown; macroId: string } }
            output: MacroInstance
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string; version: unknown; macroId: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: string; version: unknown; macroId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/content/:id/history/:version/macro/id/:macroId/convert/:to': {
      $get:
        | {
            input: { param: { id: string; version: unknown; macroId: string; to: string } } & {
              query: {
                expand?: unknown
                spaceKeyContext?: string
                embeddedContentRender?: 'current' | 'version-at-save'
              }
            }
            output: ContentBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string; version: unknown; macroId: string; to: string } } & {
              query: {
                expand?: unknown
                spaceKeyContext?: string
                embeddedContentRender?: 'current' | 'version-at-save'
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string; version: unknown; macroId: string; to: string } } & {
              query: {
                expand?: unknown
                spaceKeyContext?: string
                embeddedContentRender?: 'current' | 'version-at-save'
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: string; version: unknown; macroId: string; to: string } } & {
              query: {
                expand?: unknown
                spaceKeyContext?: string
                embeddedContentRender?: 'current' | 'version-at-save'
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/content/:id/history/:version/macro/id/:macroId/convert/async/:to': {
      $get:
        | {
            input: {
              param: {
                id: string
                version: unknown
                macroId: string
                to: 'export_view' | 'view' | 'styled_view'
              }
            } & {
              query: {
                expand?: unknown
                allowCache?: string
                spaceKeyContext?: string
                embeddedContentRender?: 'current' | 'version-at-save'
              }
            }
            output: AsyncId
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                id: string
                version: unknown
                macroId: string
                to: 'export_view' | 'view' | 'styled_view'
              }
            } & {
              query: {
                expand?: unknown
                allowCache?: string
                spaceKeyContext?: string
                embeddedContentRender?: 'current' | 'version-at-save'
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              param: {
                id: string
                version: unknown
                macroId: string
                to: 'export_view' | 'view' | 'styled_view'
              }
            } & {
              query: {
                expand?: unknown
                allowCache?: string
                spaceKeyContext?: string
                embeddedContentRender?: 'current' | 'version-at-save'
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/content/:id/label': {
      $post:
        | {
            input: { param: { id: string } } & { json: LabelCreateArray | LabelCreate }
            output: LabelArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: LabelCreateArray | LabelCreate }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string } } & { json: LabelCreateArray | LabelCreate }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: string } } & { json: LabelCreateArray | LabelCreate }
            output: {}
            outputFormat: string
            status: 404
          }
      $delete:
        | {
            input: { param: { id: string } } & { query: { name: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string } } & { query: { name: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: string } } & { query: { name: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/content/:id/label/:label': {
      $delete:
        | {
            input: { param: { id: string; label: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string; label: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string; label: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: string; label: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/content/:id/notification/child-created': {
      $get:
        | {
            input: { param: { id: string } } & { query: { start?: unknown; limit?: unknown } }
            output: WatchArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { start?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/wiki/rest/api/content/:id/notification/created': {
      $get:
        | {
            input: { param: { id: string } } & { query: { start?: unknown; limit?: unknown } }
            output: SpaceWatchArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { start?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/wiki/rest/api/content/:id/pagehierarchy/copy': {
      $post:
        | {
            input: { param: { id: string } } & { json: CopyPageHierarchyRequest }
            output: LongTask
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { id: string } } & { json: CopyPageHierarchyRequest }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string } } & { json: CopyPageHierarchyRequest }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: string } } & { json: CopyPageHierarchyRequest }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/content/:id/copy': {
      $post:
        | {
            input: { param: { id: string } } & { query: { expand?: unknown } } & {
              json: CopyPageRequest
            }
            output: Content
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { expand?: unknown } } & {
              json: CopyPageRequest
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { expand?: unknown } } & {
              json: CopyPageRequest
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { expand?: unknown } } & {
              json: CopyPageRequest
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: string } } & { query: { expand?: unknown } } & {
              json: CopyPageRequest
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/content/:id/permission/check': {
      $post:
        | {
            input: { param: { id: string } } & { json: ContentPermissionRequest }
            output: PermissionCheckResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: ContentPermissionRequest }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string } } & { json: ContentPermissionRequest }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: string } } & { json: ContentPermissionRequest }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: string } } & { json: ContentPermissionRequest }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/content/:id/restriction': {
      $get:
        | {
            input: { param: { id: string } } & {
              query: { expand?: unknown; start?: unknown; limit?: unknown }
            }
            output: ContentRestrictionArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & {
              query: { expand?: unknown; start?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { id: string } } & { query: { expand?: unknown } } & {
              json: ContentRestrictionAddOrUpdateArray
            }
            output: ContentRestrictionArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { expand?: unknown } } & {
              json: ContentRestrictionAddOrUpdateArray
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { expand?: unknown } } & {
              json: ContentRestrictionAddOrUpdateArray
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $post:
        | {
            input: { param: { id: string } } & { query: { expand?: unknown } } & {
              json: ContentRestrictionAddOrUpdateArray
            }
            output: ContentRestrictionArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { expand?: unknown } } & {
              json: ContentRestrictionAddOrUpdateArray
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { expand?: unknown } } & {
              json: ContentRestrictionAddOrUpdateArray
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $delete:
        | {
            input: { param: { id: string } } & { query: { expand?: unknown } }
            output: ContentRestrictionArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { expand?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { expand?: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: string } } & { query: { expand?: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/content/:id/restriction/byOperation': {
      $get: {
        input: { param: { id: string } } & { query: { expand?: unknown } }
        output: { [key: string]: { operationType?: ContentRestriction; _links?: GenericLinks } }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey': {
      $get: {
        input: { param: { id: string; operationKey: 'read' | 'update' } } & {
          query: { expand?: unknown; start?: unknown; limit?: unknown }
        }
        output: ContentRestriction
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/byGroupId/:groupId': {
      $get:
        | {
            input: { param: { id: string; operationKey: 'read' | 'update'; groupId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { id: string; operationKey: 'read' | 'update'; groupId: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: string; operationKey: 'read' | 'update'; groupId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { id: string; operationKey: 'read' | 'update'; groupId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { id: string; operationKey: 'read' | 'update'; groupId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string; operationKey: 'read' | 'update'; groupId: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: string; operationKey: 'read' | 'update'; groupId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $delete:
        | {
            input: { param: { id: string; operationKey: 'read' | 'update'; groupId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { id: string; operationKey: 'read' | 'update'; groupId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string; operationKey: 'read' | 'update'; groupId: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: string; operationKey: 'read' | 'update'; groupId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/user': {
      $get:
        | {
            input: { param: { id: string; operationKey: string } } & {
              query: { key?: string; username?: string; accountId?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { id: string; operationKey: string } } & {
              query: { key?: string; username?: string; accountId?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { id: string; operationKey: string } } & {
              query: { key?: string; username?: string; accountId?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { id: string; operationKey: string } } & {
              query: { key?: string; username?: string; accountId?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string; operationKey: string } } & {
              query: { key?: string; username?: string; accountId?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $delete:
        | {
            input: { param: { id: string; operationKey: 'read' | 'update' } } & {
              query: { key?: string; username?: string; accountId?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { id: string; operationKey: 'read' | 'update' } } & {
              query: { key?: string; username?: string; accountId?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string; operationKey: 'read' | 'update' } } & {
              query: { key?: string; username?: string; accountId?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/content/:id/state': {
      $get:
        | {
            input: { param: { id: string } } & {
              query: { status?: 'current' | 'draft' | 'archived' }
            }
            output: ContentStateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & {
              query: { status?: 'current' | 'draft' | 'archived' }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: string } } & {
              query: { status?: 'current' | 'draft' | 'archived' }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: string } } & {
              query: { status?: 'current' | 'draft' | 'archived' }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { id: string } } & { query: { status: 'current' | 'draft' } } & {
              json: ContentStateRestInput
            }
            output: ContentStateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { status: 'current' | 'draft' } } & {
              json: ContentStateRestInput
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { status: 'current' | 'draft' } } & {
              json: ContentStateRestInput
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { status: 'current' | 'draft' } } & {
              json: ContentStateRestInput
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: string } } & { query: { status: 'current' | 'draft' } } & {
              json: ContentStateRestInput
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $delete:
        | {
            input: { param: { id: string } } & { query: { status?: 'current' | 'draft' } }
            output: ContentStateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { status?: 'current' | 'draft' } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { status?: 'current' | 'draft' } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: string } } & { query: { status?: 'current' | 'draft' } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/content/:id/state/available': {
      $get:
        | {
            input: { param: { id: string } }
            output: AvailableContentStates
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/wiki/rest/api/content/:id/version': {
      $post:
        | {
            input: { param: { id: string } } & { query: { expand?: unknown } } & {
              json: VersionRestore
            }
            output: Version
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { expand?: unknown } } & {
              json: VersionRestore
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { expand?: unknown } } & {
              json: VersionRestore
            }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/wiki/rest/api/content/:id/version/:versionNumber': {
      $delete:
        | {
            input: { param: { id: string; versionNumber: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string; versionNumber: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string; versionNumber: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/wiki/rest/api/content-states': {
      $get:
        | { input: {}; output: ContentState[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
    }
  } & {
    '/wiki/rest/api/contentbody/convert/async/:to': {
      $post:
        | {
            input: { param: { to: 'export_view' } } & {
              query: {
                expand?: unknown
                spaceKeyContext?: string
                contentIdContext?: string
                allowCache?: string
                embeddedContentRender?: 'current' | 'version-at-save'
              }
            } & { json: ContentBodyCreate }
            output: AsyncId
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { to: 'export_view' } } & {
              query: {
                expand?: unknown
                spaceKeyContext?: string
                contentIdContext?: string
                allowCache?: string
                embeddedContentRender?: 'current' | 'version-at-save'
              }
            } & { json: ContentBodyCreate }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { to: 'export_view' } } & {
              query: {
                expand?: unknown
                spaceKeyContext?: string
                contentIdContext?: string
                allowCache?: string
                embeddedContentRender?: 'current' | 'version-at-save'
              }
            } & { json: ContentBodyCreate }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/contentbody/convert/async/:id': {
      $get:
        | {
            input: { param: { id: string } }
            output: AsyncContentBody
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/wiki/rest/api/contentbody/convert/async/bulk/tasks': {
      $post:
        | {
            input: { json: BulkContentBodyConversionInput }
            output: AsyncIdArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: BulkContentBodyConversionInput }
            output: {}
            outputFormat: string
            status: 400
          }
      $get:
        | {
            input: { query: { ids: unknown } }
            output: AsyncContentBodyArray
            outputFormat: 'json'
            status: 200
          }
        | { input: { query: { ids: unknown } }; output: {}; outputFormat: string; status: 400 }
    }
  } & {
    '/wiki/rest/api/label': {
      $get:
        | {
            input: {
              query: {
                name: string | null
                type?: 'page' | 'blogpost' | 'attachment' | 'page_template' | null
                start?: unknown
                limit?: unknown
              }
            }
            output: LabelDetails
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                name: string | null
                type?: 'page' | 'blogpost' | 'attachment' | 'page_template' | null
                start?: unknown
                limit?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                name: string | null
                type?: 'page' | 'blogpost' | 'attachment' | 'page_template' | null
                start?: unknown
                limit?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: {
                name: string | null
                type?: 'page' | 'blogpost' | 'attachment' | 'page_template' | null
                start?: unknown
                limit?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/group': {
      $get:
        | {
            input: {
              query: {
                start?: unknown
                limit?: unknown
                accessType?: 'user' | 'admin' | 'site-admin' | null
              }
            }
            output: GroupArrayWithLinks
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                start?: unknown
                limit?: unknown
                accessType?: 'user' | 'admin' | 'site-admin' | null
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
      $post:
        | { input: { json: GroupName }; output: Group; outputFormat: 'json'; status: 201 }
        | { input: { json: GroupName }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: GroupName }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: GroupName }; output: {}; outputFormat: string; status: 403 }
    }
  } & {
    '/wiki/rest/api/group/by-id': {
      $get:
        | { input: { query: { id: string } }; output: Group; outputFormat: 'json'; status: 200 }
        | { input: { query: { id: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { query: { id: string } }; output: {}; outputFormat: string; status: 404 }
      $delete:
        | { input: { query: { id: string } }; output: {}; outputFormat: string; status: 204 }
        | { input: { query: { id: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { query: { id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { query: { id: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { query: { id: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/wiki/rest/api/group/picker': {
      $get:
        | {
            input: {
              query: {
                query: string
                start?: unknown
                limit?: unknown
                shouldReturnTotalSize?: string
              }
            }
            output: GroupArrayWithLinks
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                query: string
                start?: unknown
                limit?: unknown
                shouldReturnTotalSize?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/wiki/rest/api/group/:groupId/membersByGroupId': {
      $get:
        | {
            input: { param: { groupId: string } } & {
              query: {
                start?: unknown
                limit?: unknown
                shouldReturnTotalSize?: string
                expand?: unknown
              }
            }
            output: UserArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { groupId: string } } & {
              query: {
                start?: unknown
                limit?: unknown
                shouldReturnTotalSize?: string
                expand?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { groupId: string } } & {
              query: {
                start?: unknown
                limit?: unknown
                shouldReturnTotalSize?: string
                expand?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/wiki/rest/api/group/userByGroupId': {
      $post:
        | {
            input: { query: { groupId: string } } & { json: AccountId }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { query: { groupId: string } } & { json: AccountId }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { groupId: string } } & { json: AccountId }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { groupId: string } } & { json: AccountId }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { groupId: string } } & { json: AccountId }
            output: {}
            outputFormat: string
            status: 404
          }
      $delete:
        | {
            input: {
              query: { groupId: string; accountId: string; key?: string; username?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: {
              query: { groupId: string; accountId: string; key?: string; username?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: { groupId: string; accountId: string; key?: string; username?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: { groupId: string; accountId: string; key?: string; username?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: { groupId: string; accountId: string; key?: string; username?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/longtask': {
      $get:
        | {
            input: { query: { key?: string; start?: unknown; limit?: unknown } }
            output: LongTaskStatusArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { key?: string; start?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/wiki/rest/api/longtask/:id': {
      $get:
        | {
            input: { param: { id: string } }
            output: LongTaskStatusWithLinks
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/wiki/rest/api/relation/:relationName/from/:sourceType/:sourceKey/to/:targetType': {
      $get:
        | {
            input: {
              param: {
                relationName: string
                sourceType: 'user' | 'content' | 'space'
                sourceKey: string
                targetType: 'user' | 'content' | 'space'
              }
            } & {
              query: {
                sourceStatus?: string
                targetStatus?: string
                sourceVersion?: unknown
                targetVersion?: unknown
                expand?: unknown
                start?: unknown
                limit?: unknown
              }
            }
            output: RelationArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                relationName: string
                sourceType: 'user' | 'content' | 'space'
                sourceKey: string
                targetType: 'user' | 'content' | 'space'
              }
            } & {
              query: {
                sourceStatus?: string
                targetStatus?: string
                sourceVersion?: unknown
                targetVersion?: unknown
                expand?: unknown
                start?: unknown
                limit?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              param: {
                relationName: string
                sourceType: 'user' | 'content' | 'space'
                sourceKey: string
                targetType: 'user' | 'content' | 'space'
              }
            } & {
              query: {
                sourceStatus?: string
                targetStatus?: string
                sourceVersion?: unknown
                targetVersion?: unknown
                expand?: unknown
                start?: unknown
                limit?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              param: {
                relationName: string
                sourceType: 'user' | 'content' | 'space'
                sourceKey: string
                targetType: 'user' | 'content' | 'space'
              }
            } & {
              query: {
                sourceStatus?: string
                targetStatus?: string
                sourceVersion?: unknown
                targetVersion?: unknown
                expand?: unknown
                start?: unknown
                limit?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/relation/:relationName/from/:sourceType/:sourceKey/to/:targetType/:targetKey': {
      $get:
        | {
            input: {
              param: {
                relationName: string
                sourceType: 'user' | 'content' | 'space'
                sourceKey: string
                targetType: 'user' | 'content' | 'space'
                targetKey: string
              }
            } & {
              query: {
                sourceStatus?: string
                targetStatus?: string
                sourceVersion?: unknown
                targetVersion?: unknown
                expand?: unknown
              }
            }
            output: Relation
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                relationName: string
                sourceType: 'user' | 'content' | 'space'
                sourceKey: string
                targetType: 'user' | 'content' | 'space'
                targetKey: string
              }
            } & {
              query: {
                sourceStatus?: string
                targetStatus?: string
                sourceVersion?: unknown
                targetVersion?: unknown
                expand?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              param: {
                relationName: string
                sourceType: 'user' | 'content' | 'space'
                sourceKey: string
                targetType: 'user' | 'content' | 'space'
                targetKey: string
              }
            } & {
              query: {
                sourceStatus?: string
                targetStatus?: string
                sourceVersion?: unknown
                targetVersion?: unknown
                expand?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              param: {
                relationName: string
                sourceType: 'user' | 'content' | 'space'
                sourceKey: string
                targetType: 'user' | 'content' | 'space'
                targetKey: string
              }
            } & {
              query: {
                sourceStatus?: string
                targetStatus?: string
                sourceVersion?: unknown
                targetVersion?: unknown
                expand?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              param: {
                relationName: string
                sourceType: 'user' | 'content' | 'space'
                sourceKey: string
                targetType: 'user' | 'content' | 'space'
                targetKey: string
              }
            } & {
              query: {
                sourceStatus?: string
                targetStatus?: string
                sourceVersion?: unknown
                targetVersion?: unknown
                expand?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: {
              param: {
                relationName: string
                sourceType: 'user' | 'content' | 'space'
                sourceKey: string
                targetType: 'user' | 'content' | 'space'
                targetKey: string
              }
            } & {
              query: {
                sourceStatus?: string
                targetStatus?: string
                sourceVersion?: unknown
                targetVersion?: unknown
              }
            }
            output: Relation
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                relationName: string
                sourceType: 'user' | 'content' | 'space'
                sourceKey: string
                targetType: 'user' | 'content' | 'space'
                targetKey: string
              }
            } & {
              query: {
                sourceStatus?: string
                targetStatus?: string
                sourceVersion?: unknown
                targetVersion?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              param: {
                relationName: string
                sourceType: 'user' | 'content' | 'space'
                sourceKey: string
                targetType: 'user' | 'content' | 'space'
                targetKey: string
              }
            } & {
              query: {
                sourceStatus?: string
                targetStatus?: string
                sourceVersion?: unknown
                targetVersion?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              param: {
                relationName: string
                sourceType: 'user' | 'content' | 'space'
                sourceKey: string
                targetType: 'user' | 'content' | 'space'
                targetKey: string
              }
            } & {
              query: {
                sourceStatus?: string
                targetStatus?: string
                sourceVersion?: unknown
                targetVersion?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              param: {
                relationName: string
                sourceType: 'user' | 'content' | 'space'
                sourceKey: string
                targetType: 'user' | 'content' | 'space'
                targetKey: string
              }
            } & {
              query: {
                sourceStatus?: string
                targetStatus?: string
                sourceVersion?: unknown
                targetVersion?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $delete:
        | {
            input: {
              param: {
                relationName: string
                sourceType: 'user' | 'content' | 'space'
                sourceKey: string
                targetType: 'user' | 'content' | 'space'
                targetKey: string
              }
            } & {
              query: {
                sourceStatus?: string
                targetStatus?: string
                sourceVersion?: unknown
                targetVersion?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: {
              param: {
                relationName: string
                sourceType: 'user' | 'content' | 'space'
                sourceKey: string
                targetType: 'user' | 'content' | 'space'
                targetKey: string
              }
            } & {
              query: {
                sourceStatus?: string
                targetStatus?: string
                sourceVersion?: unknown
                targetVersion?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              param: {
                relationName: string
                sourceType: 'user' | 'content' | 'space'
                sourceKey: string
                targetType: 'user' | 'content' | 'space'
                targetKey: string
              }
            } & {
              query: {
                sourceStatus?: string
                targetStatus?: string
                sourceVersion?: unknown
                targetVersion?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              param: {
                relationName: string
                sourceType: 'user' | 'content' | 'space'
                sourceKey: string
                targetType: 'user' | 'content' | 'space'
                targetKey: string
              }
            } & {
              query: {
                sourceStatus?: string
                targetStatus?: string
                sourceVersion?: unknown
                targetVersion?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              param: {
                relationName: string
                sourceType: 'user' | 'content' | 'space'
                sourceKey: string
                targetType: 'user' | 'content' | 'space'
                targetKey: string
              }
            } & {
              query: {
                sourceStatus?: string
                targetStatus?: string
                sourceVersion?: unknown
                targetVersion?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/relation/:relationName/to/:targetType/:targetKey/from/:sourceType': {
      $get:
        | {
            input: {
              param: {
                relationName: string
                sourceType: 'user' | 'content' | 'space'
                targetType: 'user' | 'content' | 'space'
                targetKey: string
              }
            } & {
              query: {
                sourceStatus?: string
                targetStatus?: string
                sourceVersion?: unknown
                targetVersion?: unknown
                expand?: unknown
                start?: unknown
                limit?: unknown
              }
            }
            output: RelationArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                relationName: string
                sourceType: 'user' | 'content' | 'space'
                targetType: 'user' | 'content' | 'space'
                targetKey: string
              }
            } & {
              query: {
                sourceStatus?: string
                targetStatus?: string
                sourceVersion?: unknown
                targetVersion?: unknown
                expand?: unknown
                start?: unknown
                limit?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              param: {
                relationName: string
                sourceType: 'user' | 'content' | 'space'
                targetType: 'user' | 'content' | 'space'
                targetKey: string
              }
            } & {
              query: {
                sourceStatus?: string
                targetStatus?: string
                sourceVersion?: unknown
                targetVersion?: unknown
                expand?: unknown
                start?: unknown
                limit?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              param: {
                relationName: string
                sourceType: 'user' | 'content' | 'space'
                targetType: 'user' | 'content' | 'space'
                targetKey: string
              }
            } & {
              query: {
                sourceStatus?: string
                targetStatus?: string
                sourceVersion?: unknown
                targetVersion?: unknown
                expand?: unknown
                start?: unknown
                limit?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/search': {
      $get:
        | {
            input: {
              query: {
                cql: string
                cqlcontext?: string
                cursor?: string
                next?: string
                prev?: string
                limit?: unknown
                start?: unknown
                includeArchivedSpaces?: string
                excludeCurrentSpaces?: string
                excerpt?:
                  | 'highlight'
                  | 'indexed'
                  | 'none'
                  | 'highlight_unescaped'
                  | 'indexed_unescaped'
                sitePermissionTypeFilter?: 'all' | 'externalCollaborator' | 'none'
                _?: unknown
                expand?: unknown
              }
            }
            output: SearchPageResponseSearchResult
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                cql: string
                cqlcontext?: string
                cursor?: string
                next?: string
                prev?: string
                limit?: unknown
                start?: unknown
                includeArchivedSpaces?: string
                excludeCurrentSpaces?: string
                excerpt?:
                  | 'highlight'
                  | 'indexed'
                  | 'none'
                  | 'highlight_unescaped'
                  | 'indexed_unescaped'
                sitePermissionTypeFilter?: 'all' | 'externalCollaborator' | 'none'
                _?: unknown
                expand?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                cql: string
                cqlcontext?: string
                cursor?: string
                next?: string
                prev?: string
                limit?: unknown
                start?: unknown
                includeArchivedSpaces?: string
                excludeCurrentSpaces?: string
                excerpt?:
                  | 'highlight'
                  | 'indexed'
                  | 'none'
                  | 'highlight_unescaped'
                  | 'indexed_unescaped'
                sitePermissionTypeFilter?: 'all' | 'externalCollaborator' | 'none'
                _?: unknown
                expand?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/wiki/rest/api/search/user': {
      $get:
        | {
            input: {
              query: {
                cql: string
                start?: unknown
                limit?: unknown
                expand?: unknown
                sitePermissionTypeFilter?: 'all' | 'externalCollaborator' | 'none'
              }
            }
            output: SearchPageResponseSearchResult
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                cql: string
                start?: unknown
                limit?: unknown
                expand?: unknown
                sitePermissionTypeFilter?: 'all' | 'externalCollaborator' | 'none'
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                cql: string
                start?: unknown
                limit?: unknown
                expand?: unknown
                sitePermissionTypeFilter?: 'all' | 'externalCollaborator' | 'none'
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/wiki/rest/api/settings/lookandfeel': {
      $get:
        | {
            input: { query: { spaceKey?: string } }
            output: LookAndFeelSettings
            outputFormat: 'json'
            status: 200
          }
        | { input: { query: { spaceKey?: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { query: { spaceKey?: string } }; output: {}; outputFormat: string; status: 404 }
      $put:
        | {
            input: { json: LookAndFeelSelection }
            output: LookAndFeelSelection
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: LookAndFeelSelection }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: LookAndFeelSelection }; output: {}; outputFormat: string; status: 403 }
        | { input: { json: LookAndFeelSelection }; output: {}; outputFormat: string; status: 404 }
        | { input: { json: LookAndFeelSelection }; output: {}; outputFormat: string; status: 409 }
    }
  } & {
    '/wiki/rest/api/settings/lookandfeel/custom': {
      $post:
        | {
            input: { query: { spaceKey?: string } } & { json: LookAndFeel }
            output: LookAndFeelWithLinks
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { spaceKey?: string } } & { json: LookAndFeel }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { spaceKey?: string } } & { json: LookAndFeel }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { spaceKey?: string } } & { json: LookAndFeel }
            output: {}
            outputFormat: string
            status: 404
          }
      $delete:
        | { input: { query: { spaceKey?: string } }; output: {}; outputFormat: string; status: 204 }
        | { input: { query: { spaceKey?: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { query: { spaceKey?: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { query: { spaceKey?: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/wiki/rest/api/settings/systemInfo': {
      $get:
        | { input: {}; output: SystemInfoEntity; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
    }
  } & {
    '/wiki/rest/api/settings/theme': {
      $get: {
        input: { query: { start?: unknown; limit?: unknown } }
        output: ThemeArray
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/wiki/rest/api/settings/theme/selected': {
      $get:
        | { input: {}; output: Theme; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/wiki/rest/api/settings/theme/:themeKey': {
      $get:
        | {
            input: { param: { themeKey: string } }
            output: Theme
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { themeKey: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/wiki/rest/api/space': {
      $post:
        | { input: { json: SpaceCreate }; output: Space; outputFormat: 'json'; status: 200 }
        | { input: { json: SpaceCreate }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: SpaceCreate }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: SpaceCreate }; output: {}; outputFormat: string; status: 403 }
    }
  } & {
    '/wiki/rest/api/space/_private': {
      $post:
        | { input: { json: SpaceCreate }; output: Space; outputFormat: 'json'; status: 200 }
        | { input: { json: SpaceCreate }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: SpaceCreate }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: SpaceCreate }; output: {}; outputFormat: string; status: 403 }
    }
  } & {
    '/wiki/rest/api/space/:spaceKey': {
      $put:
        | {
            input: { param: { spaceKey: string } } & { json: SpaceUpdate }
            output: Space
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { spaceKey: string } } & { json: SpaceUpdate }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { spaceKey: string } } & { json: SpaceUpdate }
            output: {}
            outputFormat: string
            status: 404
          }
      $delete:
        | {
            input: { param: { spaceKey: string } }
            output: LongTask
            outputFormat: 'json'
            status: 202
          }
        | { input: { param: { spaceKey: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { spaceKey: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/wiki/rest/api/space/:spaceKey/permission': {
      $post:
        | {
            input: { param: { spaceKey: string } } & { json: SpacePermissionRequest }
            output: SpacePermissionV2
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { spaceKey: string } } & { json: SpacePermissionRequest }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { spaceKey: string } } & { json: SpacePermissionRequest }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { spaceKey: string } } & { json: SpacePermissionRequest }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { spaceKey: string } } & { json: SpacePermissionRequest }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/space/:spaceKey/permission/custom-content': {
      $post:
        | {
            input: { param: { spaceKey: string } } & { json: SpacePermissionCustomContent }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { spaceKey: string } } & { json: SpacePermissionCustomContent }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { spaceKey: string } } & { json: SpacePermissionCustomContent }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { spaceKey: string } } & { json: SpacePermissionCustomContent }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { spaceKey: string } } & { json: SpacePermissionCustomContent }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/space/:spaceKey/permission/:id': {
      $delete:
        | {
            input: { param: { spaceKey: string; id: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { spaceKey: string; id: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { spaceKey: string; id: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { spaceKey: string; id: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { spaceKey: string; id: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/space/:spaceKey/settings': {
      $get:
        | {
            input: { param: { spaceKey: string } }
            output: SpaceSettings
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { spaceKey: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { spaceKey: string } }; output: {}; outputFormat: string; status: 404 }
      $put:
        | {
            input: { param: { spaceKey: string } } & { json: SpaceSettingsUpdate }
            output: SpaceSettings
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { spaceKey: string } } & { json: SpaceSettingsUpdate }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { spaceKey: string } } & { json: SpaceSettingsUpdate }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/space/:spaceKey/state': {
      $get:
        | {
            input: { param: { spaceKey: string } }
            output: ContentState[]
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { spaceKey: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { spaceKey: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { spaceKey: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/wiki/rest/api/space/:spaceKey/state/settings': {
      $get:
        | {
            input: { param: { spaceKey: string } }
            output: ContentStateSettings
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { spaceKey: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { spaceKey: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { spaceKey: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/wiki/rest/api/space/:spaceKey/state/content': {
      $get:
        | {
            input: { param: { spaceKey: string } } & {
              query: { 'state-id': unknown; expand?: unknown; limit?: unknown; start?: unknown }
            }
            output: ContentArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { spaceKey: string } } & {
              query: { 'state-id': unknown; expand?: unknown; limit?: unknown; start?: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { spaceKey: string } } & {
              query: { 'state-id': unknown; expand?: unknown; limit?: unknown; start?: unknown }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { spaceKey: string } } & {
              query: { 'state-id': unknown; expand?: unknown; limit?: unknown; start?: unknown }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { spaceKey: string } } & {
              query: { 'state-id': unknown; expand?: unknown; limit?: unknown; start?: unknown }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/space/:spaceKey/theme': {
      $get:
        | {
            input: { param: { spaceKey: string } }
            output: Theme
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { spaceKey: string } }; output: {}; outputFormat: string; status: 404 }
      $put:
        | {
            input: { param: { spaceKey: string } } & { json: ThemeUpdate }
            output: Theme
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { spaceKey: string } } & { json: ThemeUpdate }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { spaceKey: string } } & { json: ThemeUpdate }
            output: {}
            outputFormat: string
            status: 404
          }
      $delete:
        | { input: { param: { spaceKey: string } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { spaceKey: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/wiki/rest/api/space/:spaceKey/watch': {
      $get:
        | {
            input: { param: { spaceKey: string } } & { query: { start?: string; limit?: string } }
            output: SpaceWatchArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { spaceKey: string } } & { query: { start?: string; limit?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/space/:spaceKey/label': {
      $get:
        | {
            input: { param: { spaceKey: string } } & {
              query: { prefix?: 'global' | 'my' | 'team'; start?: unknown; limit?: unknown }
            }
            output: LabelArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { spaceKey: string } } & {
              query: { prefix?: 'global' | 'my' | 'team'; start?: unknown; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $post:
        | {
            input: { param: { spaceKey: string } } & { json: LabelCreate[] }
            output: LabelArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { spaceKey: string } } & { json: LabelCreate[] }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { spaceKey: string } } & { json: LabelCreate[] }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { spaceKey: string } } & { json: LabelCreate[] }
            output: {}
            outputFormat: string
            status: 404
          }
      $delete:
        | {
            input: { param: { spaceKey: string } } & { query: { name: string; prefix?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { spaceKey: string } } & { query: { name: string; prefix?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { spaceKey: string } } & { query: { name: string; prefix?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/template': {
      $put:
        | {
            input: { json: ContentTemplateUpdate }
            output: ContentTemplate
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: ContentTemplateUpdate }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: ContentTemplateUpdate }; output: {}; outputFormat: string; status: 403 }
        | { input: { json: ContentTemplateUpdate }; output: {}; outputFormat: string; status: 404 }
      $post:
        | {
            input: { json: ContentTemplateCreate }
            output: ContentTemplate
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: ContentTemplateCreate }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: ContentTemplateCreate }; output: {}; outputFormat: string; status: 403 }
    }
  } & {
    '/wiki/rest/api/template/blueprint': {
      $get:
        | {
            input: {
              query: { spaceKey?: string; start?: unknown; limit?: unknown; expand?: unknown }
            }
            output: BlueprintTemplateArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { spaceKey?: string; start?: unknown; limit?: unknown; expand?: unknown }
            }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/wiki/rest/api/template/page': {
      $get:
        | {
            input: {
              query: { spaceKey?: string; start?: unknown; limit?: unknown; expand?: unknown }
            }
            output: ContentTemplateArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { spaceKey?: string; start?: unknown; limit?: unknown; expand?: unknown }
            }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/wiki/rest/api/template/:contentTemplateId': {
      $get:
        | {
            input: { param: { contentTemplateId: string } } & { query: { expand?: unknown } }
            output: ContentTemplate
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { contentTemplateId: string } } & { query: { expand?: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
      $delete:
        | {
            input: { param: { contentTemplateId: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { contentTemplateId: string } }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/wiki/rest/api/user': {
      $get:
        | {
            input: { query: { accountId: string; expand?: unknown } }
            output: User
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { accountId: string; expand?: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { accountId: string; expand?: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { accountId: string; expand?: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/user/anonymous': {
      $get:
        | {
            input: { query: { expand?: unknown } }
            output: UserAnonymous
            outputFormat: 'json'
            status: 200
          }
        | { input: { query: { expand?: unknown } }; output: {}; outputFormat: string; status: 403 }
    }
  } & {
    '/wiki/rest/api/user/current': {
      $get:
        | {
            input: { query: { expand?: unknown } }
            output: User
            outputFormat: 'json'
            status: 200
          }
        | { input: { query: { expand?: unknown } }; output: {}; outputFormat: string; status: 403 }
    }
  } & {
    '/wiki/rest/api/user/memberof': {
      $get:
        | {
            input: { query: { accountId: string; start?: unknown; limit?: unknown } }
            output: GroupArrayWithLinks
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { accountId: string; start?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/wiki/rest/api/user/bulk': {
      $get:
        | {
            input: { query: { accountId: string; expand?: unknown } }
            output: BulkUserLookupArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { accountId: string; expand?: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/wiki/rest/api/user/watch/content/:contentId': {
      $get:
        | {
            input: { param: { contentId: string } } & {
              query: { key?: string; username?: string; accountId?: string }
            }
            output: UserWatch
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { contentId: string } } & {
              query: { key?: string; username?: string; accountId?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { contentId: string } } & {
              query: { key?: string; username?: string; accountId?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $post:
        | {
            input: { param: { contentId: string } } & {
              query: { key?: string; username?: string; accountId?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { contentId: string } } & {
              query: { key?: string; username?: string; accountId?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { contentId: string } } & {
              query: { key?: string; username?: string; accountId?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $delete:
        | {
            input: { param: { contentId: string } } & {
              query: { key?: string; username?: string; accountId?: string }
            } & { header: { 'X-Atlassian-Token': string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { contentId: string } } & {
              query: { key?: string; username?: string; accountId?: string }
            } & { header: { 'X-Atlassian-Token': string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { contentId: string } } & {
              query: { key?: string; username?: string; accountId?: string }
            } & { header: { 'X-Atlassian-Token': string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/user/watch/label/:labelName': {
      $get:
        | {
            input: { param: { labelName: string } } & {
              query: { key?: string; username?: string; accountId?: string }
            }
            output: UserWatch
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { labelName: string } } & {
              query: { key?: string; username?: string; accountId?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { labelName: string } } & {
              query: { key?: string; username?: string; accountId?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $post:
        | {
            input: { param: { labelName: string } } & {
              query: { key?: string; username?: string; accountId?: string }
            } & { header: { 'X-Atlassian-Token': string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { labelName: string } } & {
              query: { key?: string; username?: string; accountId?: string }
            } & { header: { 'X-Atlassian-Token': string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { labelName: string } } & {
              query: { key?: string; username?: string; accountId?: string }
            } & { header: { 'X-Atlassian-Token': string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $delete:
        | {
            input: { param: { labelName: string } } & {
              query: { key?: string; username?: string; accountId?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { labelName: string } } & {
              query: { key?: string; username?: string; accountId?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { labelName: string } } & {
              query: { key?: string; username?: string; accountId?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/user/watch/space/:spaceKey': {
      $get:
        | {
            input: { param: { spaceKey: string } } & {
              query: { key?: string; username?: string; accountId?: string }
            }
            output: UserWatch
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { spaceKey: string } } & {
              query: { key?: string; username?: string; accountId?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { spaceKey: string } } & {
              query: { key?: string; username?: string; accountId?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $post:
        | {
            input: { param: { spaceKey: string } } & {
              query: { key?: string; username?: string; accountId?: string }
            } & { header: { 'X-Atlassian-Token': string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { spaceKey: string } } & {
              query: { key?: string; username?: string; accountId?: string }
            } & { header: { 'X-Atlassian-Token': string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { spaceKey: string } } & {
              query: { key?: string; username?: string; accountId?: string }
            } & { header: { 'X-Atlassian-Token': string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $delete:
        | {
            input: { param: { spaceKey: string } } & {
              query: { key?: string; username?: string; accountId?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { spaceKey: string } } & {
              query: { key?: string; username?: string; accountId?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { spaceKey: string } } & {
              query: { key?: string; username?: string; accountId?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/user/email': {
      $get:
        | {
            input: { query: { accountId: string } }
            output: AccountIdEmailRecord
            outputFormat: 'json'
            status: 200
          }
        | { input: { query: { accountId: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { query: { accountId: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { query: { accountId: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { query: { accountId: string } }; output: {}; outputFormat: string; status: 501 }
    }
  } & {
    '/wiki/rest/api/user/email/bulk': {
      $get:
        | {
            input: { query: { accountId: unknown } }
            output: AccountIdEmailRecordArray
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
            status: 501
          }
    }
  } & {
    '/wiki/rest/atlassian-connect/1/app/module/dynamic': {
      $get:
        | { input: {}; output: {}; outputFormat: string; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
      $post:
        | { input: {}; output: {}; outputFormat: string; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
      $delete:
        | {
            input: { query: { moduleKey: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { query: { moduleKey: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/wiki/rest/api/analytics/content/:contentId/views': {
      $get:
        | {
            input: { param: { contentId: string } } & { query: { fromDate?: string } }
            output: { id?: number; count?: number }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { contentId: string } } & { query: { fromDate?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { contentId: string } } & { query: { fromDate?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { contentId: string } } & { query: { fromDate?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { contentId: string } } & { query: { fromDate?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/analytics/content/:contentId/viewers': {
      $get:
        | {
            input: { param: { contentId: string } } & { query: { fromDate?: string } }
            output: { id?: number; count?: number }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { contentId: string } } & { query: { fromDate?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { contentId: string } } & { query: { fromDate?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { contentId: string } } & { query: { fromDate?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { contentId: string } } & { query: { fromDate?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/user/:userId/property': {
      $get:
        | {
            input: { param: { userId: string } } & { query: { start?: unknown; limit?: unknown } }
            output: UserPropertyKeyArray
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string } } & { query: { start?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { userId: string } } & { query: { start?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { userId: string } } & { query: { start?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { userId: string } } & { query: { start?: unknown; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/wiki/rest/api/user/:userId/property/:key': {
      $get:
        | {
            input: { param: { userId: string; key: string } }
            output: UserProperty
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string; key: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { userId: string; key: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { userId: string; key: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { userId: string; key: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { userId: string; key: string } } & { json: UserPropertyUpdate }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { userId: string; key: string } } & { json: UserPropertyUpdate }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { userId: string; key: string } } & { json: UserPropertyUpdate }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { userId: string; key: string } } & { json: UserPropertyUpdate }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { userId: string; key: string } } & { json: UserPropertyUpdate }
            output: {}
            outputFormat: string
            status: 404
          }
      $post:
        | {
            input: { param: { userId: string; key: string } } & { json: UserPropertyCreate }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { userId: string; key: string } } & { json: UserPropertyCreate }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { userId: string; key: string } } & { json: UserPropertyCreate }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { userId: string; key: string } } & { json: UserPropertyCreate }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { userId: string; key: string } } & { json: UserPropertyCreate }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { userId: string; key: string } } & { json: UserPropertyCreate }
            output: {}
            outputFormat: string
            status: 409
          }
      $delete:
        | {
            input: { param: { userId: string; key: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { userId: string; key: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { userId: string; key: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { userId: string; key: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { userId: string; key: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  },
  '/'
>
export default routes
