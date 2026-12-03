type ApiInfoResource = { current?: string | null; deprecated?: string[] | null }
type AuthorStatusType = 'continuing' | 'ended'
type Links = { url?: string | null; name?: string | null }
type Ratings = { votes?: number; value?: number; popularity?: number }
type BookAddType = 'automatic' | 'manual'
type AddBookOptions = { addType?: BookAddType; searchForNewBook?: boolean }
type MediaCoverTypes =
  | 'unknown'
  | 'poster'
  | 'banner'
  | 'fanart'
  | 'screenshot'
  | 'headshot'
  | 'cover'
  | 'disc'
  | 'logo'
  | 'clearlogo'
type MediaCover = {
  url?: string | null
  coverType?: MediaCoverTypes
  extension?: string | null
  remoteUrl?: string | null
}
type AuthorMetadata = {
  id?: number
  foreignAuthorId?: string | null
  titleSlug?: string | null
  name?: string | null
  sortName?: string | null
  nameLastFirst?: string | null
  sortNameLastFirst?: string | null
  aliases?: string[] | null
  overview?: string | null
  disambiguation?: string | null
  gender?: string | null
  hometown?: string | null
  born?: string | null
  died?: string | null
  status?: AuthorStatusType
  images?: MediaCover[] | null
  links?: Links[] | null
  genres?: string[] | null
  ratings?: Ratings
}
type AuthorMetadataLazyLoaded = { value?: AuthorMetadata; isLoaded?: boolean }
type NewItemMonitorTypes = 'all' | 'none' | 'new'
type MonitorTypes =
  | 'all'
  | 'future'
  | 'missing'
  | 'existing'
  | 'latest'
  | 'first'
  | 'none'
  | 'unknown'
type AddAuthorOptions = {
  monitor?: MonitorTypes
  booksToMonitor?: string[] | null
  monitored?: boolean
  searchForMissingBooks?: boolean
}
type ICustomFormatSpecification = {
  order?: number
  infoLink?: string | null
  implementationName?: string | null
  name?: string | null
  negate?: boolean
  required?: boolean
}
type CustomFormat = {
  id?: number
  name?: string | null
  includeCustomFormatWhenRenaming?: boolean
  specifications?: ICustomFormatSpecification[] | null
}
type ProfileFormatItem = { format?: CustomFormat; score?: number }
type Quality = { id?: number; name?: string | null }
type QualityProfileQualityItem = {
  id?: number
  name?: string | null
  quality?: Quality
  items?: QualityProfileQualityItem[] | null
  allowed?: boolean
}
type QualityProfile = {
  id?: number
  name?: string | null
  upgradeAllowed?: boolean
  cutoff?: number
  minFormatScore?: number
  cutoffFormatScore?: number
  formatItems?: ProfileFormatItem[] | null
  items?: QualityProfileQualityItem[] | null
}
type QualityProfileLazyLoaded = { value?: QualityProfile; isLoaded?: boolean }
type MetadataProfile = {
  id?: number
  name?: string | null
  minPopularity?: number
  skipMissingDate?: boolean
  skipMissingIsbn?: boolean
  skipPartsAndSets?: boolean
  skipSeriesSecondary?: boolean
  allowedLanguages?: string | null
  minPages?: number
  ignored?: string[] | null
}
type MetadataProfileLazyLoaded = { value?: MetadataProfile; isLoaded?: boolean }
type BookListLazyLoaded = { value?: Book[] | null; isLoaded?: boolean }
type SeriesLazyLoaded = { value?: Series; isLoaded?: boolean }
type BookLazyLoaded = { value?: Book; isLoaded?: boolean }
type SeriesBookLink = {
  id?: number
  position?: string | null
  seriesPosition?: number
  seriesId?: number
  bookId?: number
  isPrimary?: boolean
  series?: SeriesLazyLoaded
  book?: BookLazyLoaded
}
type SeriesBookLinkListLazyLoaded = { value?: SeriesBookLink[] | null; isLoaded?: boolean }
type Series = {
  id?: number
  foreignSeriesId?: string | null
  title?: string | null
  description?: string | null
  numbered?: boolean
  workCount?: number
  primaryWorkCount?: number
  linkItems?: SeriesBookLinkListLazyLoaded
  books?: BookListLazyLoaded
  foreignAuthorId?: string | null
}
type SeriesListLazyLoaded = { value?: Series[] | null; isLoaded?: boolean }
type Author = {
  id?: number
  authorMetadataId?: number
  cleanName?: string | null
  monitored?: boolean
  monitorNewItems?: NewItemMonitorTypes
  lastInfoSync?: string | null
  path?: string | null
  rootFolderPath?: string | null
  added?: string
  qualityProfileId?: number
  metadataProfileId?: number
  tags?: number[] | null
  addOptions?: AddAuthorOptions
  metadata?: AuthorMetadataLazyLoaded
  qualityProfile?: QualityProfileLazyLoaded
  metadataProfile?: MetadataProfileLazyLoaded
  books?: BookListLazyLoaded
  series?: SeriesListLazyLoaded
  name?: string | null
  foreignAuthorId?: string | null
}
type AuthorLazyLoaded = { value?: Author; isLoaded?: boolean }
type Revision = { version?: number; real?: number; isRepack?: boolean }
type QualityModel = { quality?: Quality; revision?: Revision }
type IndexerFlags =
  | 'freeleech'
  | 'halfleech'
  | 'doubleUpload'
  | 'internal'
  | 'scene'
  | 'freeleech75'
  | 'freeleech25'
type MediaInfoModel = {
  audioFormat?: string | null
  audioBitrate?: number
  audioChannels?: number
  audioBits?: number
  audioSampleRate?: number
}
type EditionLazyLoaded = { value?: Edition; isLoaded?: boolean }
type BookFile = {
  id?: number
  path?: string | null
  size?: bigint
  modified?: string
  dateAdded?: string
  originalFilePath?: string | null
  sceneName?: string | null
  releaseGroup?: string | null
  quality?: QualityModel
  indexerFlags?: IndexerFlags
  mediaInfo?: MediaInfoModel
  editionId?: number
  calibreId?: number
  part?: number
  author?: AuthorLazyLoaded
  edition?: EditionLazyLoaded
  partCount?: number
}
type BookFileListLazyLoaded = { value?: BookFile[] | null; isLoaded?: boolean }
type Edition = {
  id?: number
  bookId?: number
  foreignEditionId?: string | null
  titleSlug?: string | null
  isbn13?: string | null
  asin?: string | null
  title?: string | null
  language?: string | null
  overview?: string | null
  format?: string | null
  isEbook?: boolean
  disambiguation?: string | null
  publisher?: string | null
  pageCount?: number
  releaseDate?: string | null
  images?: MediaCover[] | null
  links?: Links[] | null
  ratings?: Ratings
  monitored?: boolean
  manualAdd?: boolean
  book?: BookLazyLoaded
  bookFiles?: BookFileListLazyLoaded
}
type EditionListLazyLoaded = { value?: Edition[] | null; isLoaded?: boolean }
type Book = {
  id?: number
  authorMetadataId?: number
  foreignBookId?: string | null
  foreignEditionId?: string | null
  titleSlug?: string | null
  title?: string | null
  releaseDate?: string | null
  links?: Links[] | null
  genres?: string[] | null
  relatedBooks?: number[] | null
  ratings?: Ratings
  lastSearchTime?: string | null
  cleanTitle?: string | null
  monitored?: boolean
  anyEditionOk?: boolean
  lastInfoSync?: string | null
  added?: string
  addOptions?: AddBookOptions
  authorMetadata?: AuthorMetadataLazyLoaded
  author?: AuthorLazyLoaded
  editions?: EditionListLazyLoaded
  bookFiles?: BookFileListLazyLoaded
  seriesLinks?: SeriesBookLinkListLazyLoaded
}
type AuthorStatisticsResource = {
  bookFileCount?: number
  bookCount?: number
  availableBookCount?: number
  totalBookCount?: number
  sizeOnDisk?: bigint
  percentOfBooks?: number
}
type AuthorResource = {
  id?: number
  authorMetadataId?: number
  status?: AuthorStatusType
  ended?: boolean
  authorName?: string | null
  authorNameLastFirst?: string | null
  foreignAuthorId?: string | null
  titleSlug?: string | null
  overview?: string | null
  disambiguation?: string | null
  links?: Links[] | null
  nextBook?: Book
  lastBook?: Book
  images?: MediaCover[] | null
  remotePoster?: string | null
  path?: string | null
  qualityProfileId?: number
  metadataProfileId?: number
  monitored?: boolean
  monitorNewItems?: NewItemMonitorTypes
  rootFolderPath?: string | null
  folder?: string | null
  genres?: string[] | null
  cleanName?: string | null
  sortName?: string | null
  sortNameLastFirst?: string | null
  tags?: number[] | null
  added?: string
  addOptions?: AddAuthorOptions
  ratings?: Ratings
  statistics?: AuthorStatisticsResource
}
type ApplyTags = 'add' | 'remove' | 'replace'
type AuthorEditorResource = {
  authorIds?: number[] | null
  monitored?: boolean | null
  monitorNewItems?: NewItemMonitorTypes
  qualityProfileId?: number | null
  metadataProfileId?: number | null
  rootFolderPath?: string | null
  tags?: number[] | null
  applyTags?: ApplyTags
  moveFiles?: boolean
  deleteFiles?: boolean
}
type BackupType = 'scheduled' | 'manual' | 'update'
type BackupResource = {
  id?: number
  name?: string | null
  path?: string | null
  type?: BackupType
  size?: bigint
  time?: string
}
type SortDirection = 'default' | 'ascending' | 'descending'
type SelectOption = { value?: number; name?: string | null; order?: number; hint?: string | null }
type Field = {
  order?: number
  name?: string | null
  label?: string | null
  unit?: string | null
  helpText?: string | null
  helpTextWarning?: string | null
  helpLink?: string | null
  value?: any | null
  type?: string | null
  advanced?: boolean
  selectOptions?: SelectOption[] | null
  selectOptionsProviderAction?: string | null
  section?: string | null
  hidden?: string | null
  placeholder?: string | null
  isFloat?: boolean
}
type CustomFormatSpecificationSchema = {
  id?: number
  name?: string | null
  implementation?: string | null
  implementationName?: string | null
  infoLink?: string | null
  negate?: boolean
  required?: boolean
  fields?: Field[] | null
  presets?: CustomFormatSpecificationSchema[] | null
}
type CustomFormatResource = {
  id?: number
  name?: string | null
  includeCustomFormatWhenRenaming?: boolean | null
  specifications?: CustomFormatSpecificationSchema[] | null
}
type DownloadProtocol = 'unknown' | 'usenet' | 'torrent'
type BlocklistResource = {
  id?: number
  authorId?: number
  bookIds?: number[] | null
  sourceTitle?: string | null
  quality?: QualityModel
  customFormats?: CustomFormatResource[] | null
  date?: string
  protocol?: DownloadProtocol
  indexer?: string | null
  message?: string | null
  author?: AuthorResource
}
type BlocklistResourcePagingResource = {
  page?: number
  pageSize?: number
  sortKey?: string | null
  sortDirection?: SortDirection
  totalRecords?: number
  records?: BlocklistResource[] | null
}
type BlocklistBulkResource = { ids?: number[] | null }
type BookStatisticsResource = {
  bookFileCount?: number
  bookCount?: number
  totalBookCount?: number
  sizeOnDisk?: bigint
  percentOfBooks?: number
}
type EditionResource = {
  id?: number
  bookId?: number
  foreignEditionId?: string | null
  titleSlug?: string | null
  isbn13?: string | null
  asin?: string | null
  title?: string | null
  language?: string | null
  overview?: string | null
  format?: string | null
  isEbook?: boolean
  disambiguation?: string | null
  publisher?: string | null
  pageCount?: number
  releaseDate?: string | null
  images?: MediaCover[] | null
  links?: Links[] | null
  ratings?: Ratings
  monitored?: boolean
  manualAdd?: boolean
  remoteCover?: string | null
}
type BookResource = {
  id?: number
  title?: string | null
  authorTitle?: string | null
  seriesTitle?: string | null
  disambiguation?: string | null
  overview?: string | null
  authorId?: number
  foreignBookId?: string | null
  foreignEditionId?: string | null
  titleSlug?: string | null
  monitored?: boolean
  anyEditionOk?: boolean
  ratings?: Ratings
  releaseDate?: string | null
  pageCount?: number
  genres?: string[] | null
  author?: AuthorResource
  images?: MediaCover[] | null
  links?: Links[] | null
  statistics?: BookStatisticsResource
  added?: string | null
  addOptions?: AddBookOptions
  remoteCover?: string | null
  lastSearchTime?: string | null
  editions?: EditionResource[] | null
}
type BooksMonitoredResource = { bookIds?: number[] | null; monitored?: boolean }
type BookEditorResource = {
  bookIds?: number[] | null
  monitored?: boolean | null
  deleteFiles?: boolean | null
  addImportListExclusion?: boolean | null
}
type MediaInfoResource = {
  id?: number
  audioChannels?: number
  audioBitRate?: string | null
  audioCodec?: string | null
  audioBits?: string | null
  audioSampleRate?: string | null
}
type IsoCountry = { twoLetterCode?: string | null; name?: string | null }
type ParsedTrackInfo = {
  title?: string | null
  cleanTitle?: string | null
  authors?: string[] | null
  authorTitle?: string | null
  bookTitle?: string | null
  seriesTitle?: string | null
  seriesIndex?: string | null
  isbn?: string | null
  asin?: string | null
  goodreadsId?: string | null
  authorMBId?: string | null
  bookMBId?: string | null
  releaseMBId?: string | null
  recordingMBId?: string | null
  trackMBId?: string | null
  discNumber?: number
  discCount?: number
  country?: IsoCountry
  year?: number
  publisher?: string | null
  label?: string | null
  source?: string | null
  catalogNumber?: string | null
  disambiguation?: string | null
  duration?: string
  quality?: QualityModel
  mediaInfo?: MediaInfoModel
  trackNumbers?: number[] | null
  language?: string | null
  releaseGroup?: string | null
  releaseHash?: string | null
}
type BookFileResource = {
  id?: number
  authorId?: number
  bookId?: number
  path?: string | null
  size?: bigint
  dateAdded?: string
  quality?: QualityModel
  qualityWeight?: number
  indexerFlags?: number | null
  mediaInfo?: MediaInfoResource
  qualityCutoffNotMet?: boolean
  audioTags?: ParsedTrackInfo
}
type BookFileListResource = { bookFileIds?: number[] | null; quality?: QualityModel }
type BookshelfAuthorResource = {
  id?: number
  monitored?: boolean | null
  books?: BookResource[] | null
}
type MonitoringOptions = {
  monitor?: MonitorTypes
  booksToMonitor?: string[] | null
  monitored?: boolean
}
type BookshelfResource = {
  authors?: BookshelfAuthorResource[] | null
  monitoringOptions?: MonitoringOptions
  monitorNewItems?: NewItemMonitorTypes
}
type CommandTrigger = 'unspecified' | 'manual' | 'scheduled'
type Command = {
  sendUpdatesToClient?: boolean
  updateScheduledTask?: boolean
  completionMessage?: string | null
  requiresDiskAccess?: boolean
  isExclusive?: boolean
  isTypeExclusive?: boolean
  isLongRunning?: boolean
  name?: string | null
  lastExecutionTime?: string | null
  lastStartTime?: string | null
  trigger?: CommandTrigger
  suppressMessages?: boolean
  clientUserAgent?: string | null
}
type CommandPriority = 'normal' | 'high' | 'low'
type CommandStatus =
  | 'queued'
  | 'started'
  | 'completed'
  | 'failed'
  | 'aborted'
  | 'cancelled'
  | 'orphaned'
type CommandResult = 'unknown' | 'successful' | 'unsuccessful'
type CommandResource = {
  id?: number
  name?: string | null
  commandName?: string | null
  message?: string | null
  body?: Command
  priority?: CommandPriority
  status?: CommandStatus
  result?: CommandResult
  queued?: string
  started?: string | null
  ended?: string | null
  duration?: string | null
  exception?: string | null
  trigger?: CommandTrigger
  clientUserAgent?: string | null
  stateChangeTime?: string | null
  sendUpdatesToClient?: boolean
  updateScheduledTask?: boolean
  lastExecutionTime?: string | null
}
type CustomFilterResource = {
  id?: number
  type?: string | null
  label?: string | null
  filters?: { [key: string]: any }[] | null
}
type BookResourcePagingResource = {
  page?: number
  pageSize?: number
  sortKey?: string | null
  sortDirection?: SortDirection
  totalRecords?: number
  records?: BookResource[] | null
}
type DelayProfileResource = {
  id?: number
  enableUsenet?: boolean
  enableTorrent?: boolean
  preferredProtocol?: DownloadProtocol
  usenetDelay?: number
  torrentDelay?: number
  bypassIfHighestQuality?: boolean
  bypassIfAboveCustomFormatScore?: boolean
  minimumCustomFormatScore?: number
  order?: number
  tags?: number[] | null
}
type DevelopmentConfigResource = {
  id?: number
  metadataSource?: string | null
  consoleLogLevel?: string | null
  logSql?: boolean
  logRotate?: number
  filterSentryEvents?: boolean
}
type DiskSpaceResource = {
  id?: number
  path?: string | null
  label?: string | null
  freeSpace?: bigint
  totalSpace?: bigint
}
type ProviderMessageType = 'info' | 'warning' | 'error'
type ProviderMessage = { message?: string | null; type?: ProviderMessageType }
type DownloadClientResource = {
  id?: number
  name?: string | null
  fields?: Field[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: ProviderMessage
  tags?: number[] | null
  presets?: DownloadClientResource[] | null
  enable?: boolean
  protocol?: DownloadProtocol
  priority?: number
  removeCompletedDownloads?: boolean
  removeFailedDownloads?: boolean
}
type DownloadClientBulkResource = {
  ids?: number[] | null
  tags?: number[] | null
  applyTags?: ApplyTags
  enable?: boolean | null
  priority?: number | null
  removeCompletedDownloads?: boolean | null
  removeFailedDownloads?: boolean | null
}
type DownloadClientConfigResource = {
  id?: number
  downloadClientWorkingFolders?: string | null
  enableCompletedDownloadHandling?: boolean
  autoRedownloadFailed?: boolean
  autoRedownloadFailedFromInteractiveSearch?: boolean
}
type HealthCheckResult = 'ok' | 'notice' | 'warning' | 'error'
type HealthResource = {
  id?: number
  source?: string | null
  type?: HealthCheckResult
  message?: string | null
  wikiUrl?: string | null
}
type EntityHistoryEventType =
  | 'unknown'
  | 'grabbed'
  | 'bookFileImported'
  | 'downloadFailed'
  | 'bookFileDeleted'
  | 'bookFileRenamed'
  | 'bookImportIncomplete'
  | 'downloadImported'
  | 'bookFileRetagged'
  | 'downloadIgnored'
type HistoryResource = {
  id?: number
  bookId?: number
  authorId?: number
  sourceTitle?: string | null
  quality?: QualityModel
  customFormats?: CustomFormatResource[] | null
  customFormatScore?: number
  qualityCutoffNotMet?: boolean
  date?: string
  downloadId?: string | null
  eventType?: EntityHistoryEventType
  data?: { [key: string]: string | null } | null
  book?: BookResource
  author?: AuthorResource
}
type HistoryResourcePagingResource = {
  page?: number
  pageSize?: number
  sortKey?: string | null
  sortDirection?: SortDirection
  totalRecords?: number
  records?: HistoryResource[] | null
}
type AuthenticationType = 'none' | 'basic' | 'forms' | 'external'
type AuthenticationRequiredType = 'enabled' | 'disabledForLocalAddresses'
type UpdateMechanism = 'builtIn' | 'script' | 'external' | 'apt' | 'docker'
type ProxyType = 'http' | 'socks4' | 'socks5'
type CertificateValidationType = 'enabled' | 'disabledForLocalAddresses' | 'disabled'
type HostConfigResource = {
  id?: number
  bindAddress?: string | null
  port?: number
  sslPort?: number
  enableSsl?: boolean
  launchBrowser?: boolean
  authenticationMethod?: AuthenticationType
  authenticationRequired?: AuthenticationRequiredType
  analyticsEnabled?: boolean
  username?: string | null
  password?: string | null
  passwordConfirmation?: string | null
  logLevel?: string | null
  consoleLogLevel?: string | null
  branch?: string | null
  apiKey?: string | null
  sslCertPath?: string | null
  sslCertPassword?: string | null
  urlBase?: string | null
  instanceName?: string | null
  applicationUrl?: string | null
  updateAutomatically?: boolean
  updateMechanism?: UpdateMechanism
  updateScriptPath?: string | null
  proxyEnabled?: boolean
  proxyType?: ProxyType
  proxyHostname?: string | null
  proxyPort?: number
  proxyUsername?: string | null
  proxyPassword?: string | null
  proxyBypassFilter?: string | null
  proxyBypassLocalAddresses?: boolean
  certificateValidation?: CertificateValidationType
  backupFolder?: string | null
  backupInterval?: number
  backupRetention?: number
  trustCgnatIpAddresses?: boolean
}
type ImportListMonitorType = 'none' | 'specificBook' | 'entireAuthor'
type ImportListType = 'program' | 'goodreads' | 'other'
type ImportListResource = {
  id?: number
  name?: string | null
  fields?: Field[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: ProviderMessage
  tags?: number[] | null
  presets?: ImportListResource[] | null
  enableAutomaticAdd?: boolean
  shouldMonitor?: ImportListMonitorType
  shouldMonitorExisting?: boolean
  shouldSearch?: boolean
  rootFolderPath?: string | null
  monitorNewItems?: NewItemMonitorTypes
  qualityProfileId?: number
  metadataProfileId?: number
  listType?: ImportListType
  listOrder?: number
  minRefreshInterval?: string
}
type ImportListBulkResource = {
  ids?: number[] | null
  tags?: number[] | null
  applyTags?: ApplyTags
  enableAutomaticAdd?: boolean | null
  rootFolderPath?: string | null
  qualityProfileId?: number | null
  metadataProfileId?: number | null
}
type ImportListExclusionResource = {
  id?: number
  foreignId?: string | null
  authorName?: string | null
}
type IndexerResource = {
  id?: number
  name?: string | null
  fields?: Field[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: ProviderMessage
  tags?: number[] | null
  presets?: IndexerResource[] | null
  enableRss?: boolean
  enableAutomaticSearch?: boolean
  enableInteractiveSearch?: boolean
  supportsRss?: boolean
  supportsSearch?: boolean
  protocol?: DownloadProtocol
  priority?: number
  downloadClientId?: number
}
type IndexerBulkResource = {
  ids?: number[] | null
  tags?: number[] | null
  applyTags?: ApplyTags
  enableRss?: boolean | null
  enableAutomaticSearch?: boolean | null
  enableInteractiveSearch?: boolean | null
  priority?: number | null
}
type IndexerConfigResource = {
  id?: number
  minimumAge?: number
  maximumSize?: number
  retention?: number
  rssSyncInterval?: number
}
type IndexerFlagResource = { id?: number; name?: string | null; nameLower?: string | null }
type LanguageResource = { id?: number; name?: string | null; nameLower?: string | null }
type LogResource = {
  id?: number
  time?: string
  exception?: string | null
  exceptionType?: string | null
  level?: string | null
  logger?: string | null
  message?: string | null
  method?: string | null
}
type LogResourcePagingResource = {
  page?: number
  pageSize?: number
  sortKey?: string | null
  sortDirection?: SortDirection
  totalRecords?: number
  records?: LogResource[] | null
}
type LogFileResource = {
  id?: number
  filename?: string | null
  lastWriteTime?: string
  contentsUrl?: string | null
  downloadUrl?: string | null
}
type RejectionType = 'permanent' | 'temporary'
type Rejection = { reason?: string | null; type?: RejectionType }
type ManualImportUpdateResource = {
  id?: number
  path?: string | null
  name?: string | null
  authorId?: number | null
  bookId?: number | null
  foreignEditionId?: string | null
  quality?: QualityModel
  releaseGroup?: string | null
  indexerFlags?: number
  downloadId?: string | null
  additionalFile?: boolean
  replaceExistingFiles?: boolean
  disableReleaseSwitching?: boolean
  rejections?: Rejection[] | null
}
type ManualImportResource = {
  id?: number
  path?: string | null
  name?: string | null
  size?: bigint
  author?: AuthorResource
  book?: BookResource
  foreignEditionId?: string | null
  quality?: QualityModel
  releaseGroup?: string | null
  qualityWeight?: number
  downloadId?: string | null
  indexerFlags?: number
  rejections?: Rejection[] | null
  audioTags?: ParsedTrackInfo
  additionalFile?: boolean
  replaceExistingFiles?: boolean
  disableReleaseSwitching?: boolean
}
type ProperDownloadTypes = 'preferAndUpgrade' | 'doNotUpgrade' | 'doNotPrefer'
type FileDateType = 'none' | 'bookReleaseDate'
type RescanAfterRefreshType = 'always' | 'afterManual' | 'never'
type AllowFingerprinting = 'never' | 'newFiles' | 'allFiles'
type MediaManagementConfigResource = {
  id?: number
  autoUnmonitorPreviouslyDownloadedBooks?: boolean
  recycleBin?: string | null
  recycleBinCleanupDays?: number
  downloadPropersAndRepacks?: ProperDownloadTypes
  createEmptyAuthorFolders?: boolean
  deleteEmptyFolders?: boolean
  fileDate?: FileDateType
  watchLibraryForChanges?: boolean
  rescanAfterRefresh?: RescanAfterRefreshType
  allowFingerprinting?: AllowFingerprinting
  setPermissionsLinux?: boolean
  chmodFolder?: string | null
  chownGroup?: string | null
  skipFreeSpaceCheckWhenImporting?: boolean
  minimumFreeSpaceWhenImporting?: number
  copyUsingHardlinks?: boolean
  importExtraFiles?: boolean
  extraFileExtensions?: string | null
}
type MetadataResource = {
  id?: number
  name?: string | null
  fields?: Field[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: ProviderMessage
  tags?: number[] | null
  presets?: MetadataResource[] | null
  enable?: boolean
}
type MetadataProfileResource = {
  id?: number
  name?: string | null
  minPopularity?: number
  skipMissingDate?: boolean
  skipMissingIsbn?: boolean
  skipPartsAndSets?: boolean
  skipSeriesSecondary?: boolean
  allowedLanguages?: string | null
  minPages?: number
  ignored?: string[] | null
}
type WriteAudioTagsType = 'no' | 'newFiles' | 'allFiles' | 'sync'
type WriteBookTagsType = 'newFiles' | 'allFiles' | 'sync'
type MetadataProviderConfigResource = {
  id?: number
  writeAudioTags?: WriteAudioTagsType
  scrubAudioTags?: boolean
  writeBookTags?: WriteBookTagsType
  updateCovers?: boolean
  embedMetadata?: boolean
}
type NamingConfigResource = {
  id?: number
  renameBooks?: boolean
  replaceIllegalCharacters?: boolean
  colonReplacementFormat?: number
  standardBookFormat?: string | null
  authorFolderFormat?: string | null
  includeAuthorName?: boolean
  includeBookTitle?: boolean
  includeQuality?: boolean
  replaceSpaces?: boolean
  separator?: string | null
  numberStyle?: string | null
}
type NotificationResource = {
  id?: number
  name?: string | null
  fields?: Field[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: ProviderMessage
  tags?: number[] | null
  presets?: NotificationResource[] | null
  link?: string | null
  onGrab?: boolean
  onReleaseImport?: boolean
  onUpgrade?: boolean
  onRename?: boolean
  onAuthorAdded?: boolean
  onAuthorDelete?: boolean
  onBookDelete?: boolean
  onBookFileDelete?: boolean
  onBookFileDeleteForUpgrade?: boolean
  onHealthIssue?: boolean
  onDownloadFailure?: boolean
  onImportFailure?: boolean
  onBookRetag?: boolean
  onApplicationUpdate?: boolean
  supportsOnGrab?: boolean
  supportsOnReleaseImport?: boolean
  supportsOnUpgrade?: boolean
  supportsOnRename?: boolean
  supportsOnAuthorAdded?: boolean
  supportsOnAuthorDelete?: boolean
  supportsOnBookDelete?: boolean
  supportsOnBookFileDelete?: boolean
  supportsOnBookFileDeleteForUpgrade?: boolean
  supportsOnHealthIssue?: boolean
  includeHealthWarnings?: boolean
  supportsOnDownloadFailure?: boolean
  supportsOnImportFailure?: boolean
  supportsOnBookRetag?: boolean
  supportsOnApplicationUpdate?: boolean
  testCommand?: string | null
}
type AuthorTitleInfo = { title?: string | null; titleWithoutYear?: string | null; year?: number }
type ParsedBookInfo = {
  bookTitle?: string | null
  authorName?: string | null
  authorTitleInfo?: AuthorTitleInfo
  quality?: QualityModel
  releaseDate?: string | null
  discography?: boolean
  discographyStart?: number
  discographyEnd?: number
  releaseGroup?: string | null
  releaseHash?: string | null
  releaseVersion?: string | null
  releaseTitle?: string | null
}
type ParseResource = {
  id?: number
  title?: string | null
  parsedBookInfo?: ParsedBookInfo
  author?: AuthorResource
  books?: BookResource[] | null
}
type PingResource = { status?: string | null }
type QualityDefinitionResource = {
  id?: number
  quality?: Quality
  title?: string | null
  weight?: number
  minSize?: number | null
  maxSize?: number | null
}
type QualityProfileQualityItemResource = {
  id?: number
  name?: string | null
  quality?: Quality
  items?: QualityProfileQualityItemResource[] | null
  allowed?: boolean
}
type ProfileFormatItemResource = {
  id?: number
  format?: number
  name?: string | null
  score?: number
}
type QualityProfileResource = {
  id?: number
  name?: string | null
  upgradeAllowed?: boolean
  cutoff?: number
  items?: QualityProfileQualityItemResource[] | null
  minFormatScore?: number
  cutoffFormatScore?: number
  formatItems?: ProfileFormatItemResource[] | null
}
type QueueBulkResource = { ids?: number[] | null }
type TrackedDownloadStatus = 'ok' | 'warning' | 'error'
type TrackedDownloadState =
  | 'downloading'
  | 'downloadFailed'
  | 'downloadFailedPending'
  | 'importPending'
  | 'importing'
  | 'importFailed'
  | 'imported'
  | 'ignored'
type TrackedDownloadStatusMessage = { title?: string | null; messages?: string[] | null }
type QueueResource = {
  id?: number
  authorId?: number | null
  bookId?: number | null
  author?: AuthorResource
  book?: BookResource
  quality?: QualityModel
  customFormats?: CustomFormatResource[] | null
  customFormatScore?: number
  size?: number
  title?: string | null
  sizeleft?: number
  timeleft?: string | null
  estimatedCompletionTime?: string | null
  status?: string | null
  trackedDownloadStatus?: TrackedDownloadStatus
  trackedDownloadState?: TrackedDownloadState
  statusMessages?: TrackedDownloadStatusMessage[] | null
  errorMessage?: string | null
  downloadId?: string | null
  protocol?: DownloadProtocol
  downloadClient?: string | null
  downloadClientHasPostImportCategory?: boolean
  indexer?: string | null
  outputPath?: string | null
  downloadForced?: boolean
}
type QueueResourcePagingResource = {
  page?: number
  pageSize?: number
  sortKey?: string | null
  sortDirection?: SortDirection
  totalRecords?: number
  records?: QueueResource[] | null
}
type QueueStatusResource = {
  id?: number
  totalCount?: number
  count?: number
  unknownCount?: number
  errors?: boolean
  warnings?: boolean
  unknownErrors?: boolean
  unknownWarnings?: boolean
}
type ReleaseResource = {
  id?: number
  guid?: string | null
  quality?: QualityModel
  qualityWeight?: number
  age?: number
  ageHours?: number
  ageMinutes?: number
  size?: bigint
  indexerId?: number
  indexer?: string | null
  releaseGroup?: string | null
  subGroup?: string | null
  releaseHash?: string | null
  title?: string | null
  discography?: boolean
  sceneSource?: boolean
  airDate?: string | null
  authorName?: string | null
  bookTitle?: string | null
  approved?: boolean
  temporarilyRejected?: boolean
  rejected?: boolean
  rejections?: string[] | null
  publishDate?: string
  commentUrl?: string | null
  downloadUrl?: string | null
  infoUrl?: string | null
  downloadAllowed?: boolean
  releaseWeight?: number
  customFormats?: CustomFormatResource[] | null
  customFormatScore?: number
  magnetUrl?: string | null
  infoHash?: string | null
  seeders?: number | null
  leechers?: number | null
  protocol?: DownloadProtocol
  indexerFlags?: number
  authorId?: number | null
  bookId?: number | null
  downloadClientId?: number | null
  downloadClient?: string | null
}
type ReleaseProfileResource = {
  id?: number
  enabled?: boolean
  required?: string[] | null
  ignored?: string[] | null
  indexerId?: number
  tags?: number[] | null
}
type RemotePathMappingResource = {
  id?: number
  host?: string | null
  remotePath?: string | null
  localPath?: string | null
}
type RenameBookResource = {
  id?: number
  authorId?: number
  bookId?: number
  bookFileId?: number
  existingPath?: string | null
  newPath?: string | null
}
type TagDifference = { field?: string | null; oldValue?: string | null; newValue?: string | null }
type RetagBookResource = {
  id?: number
  authorId?: number
  bookId?: number
  trackNumbers?: number[] | null
  bookFileId?: number
  path?: string | null
  changes?: TagDifference[] | null
}
type RootFolderResource = {
  id?: number
  name?: string | null
  path?: string | null
  defaultMetadataProfileId?: number
  defaultQualityProfileId?: number
  defaultMonitorOption?: MonitorTypes
  defaultNewItemMonitorOption?: NewItemMonitorTypes
  defaultTags?: number[] | null
  isCalibreLibrary?: boolean
  host?: string | null
  port?: number
  urlBase?: string | null
  username?: string | null
  password?: string | null
  library?: string | null
  outputFormat?: string | null
  outputProfile?: string | null
  useSsl?: boolean
  accessible?: boolean
  freeSpace?: bigint | null
  totalSpace?: bigint | null
}
type SeriesBookLinkResource = {
  id?: number
  position?: string | null
  seriesPosition?: number
  seriesId?: number
  bookId?: number
}
type SeriesResource = {
  id?: number
  title?: string | null
  description?: string | null
  links?: SeriesBookLinkResource[] | null
}
type RuntimeMode = 'console' | 'service' | 'tray'
type DatabaseType = 'sqLite' | 'postgreSQL'
type SystemResource = {
  appName?: string | null
  instanceName?: string | null
  version?: string | null
  buildTime?: string
  isDebug?: boolean
  isProduction?: boolean
  isAdmin?: boolean
  isUserInteractive?: boolean
  startupPath?: string | null
  appData?: string | null
  osName?: string | null
  osVersion?: string | null
  isNetCore?: boolean
  isLinux?: boolean
  isOsx?: boolean
  isWindows?: boolean
  isDocker?: boolean
  mode?: RuntimeMode
  branch?: string | null
  databaseType?: DatabaseType
  databaseVersion?: string | null
  authentication?: AuthenticationType
  migrationVersion?: number
  urlBase?: string | null
  runtimeVersion?: string | null
  runtimeName?: string | null
  startTime?: string
  packageVersion?: string | null
  packageAuthor?: string | null
  packageUpdateMechanism?: UpdateMechanism
  packageUpdateMechanismMessage?: string | null
}
type TagResource = { id?: number; label?: string | null }
type TagDetailsResource = {
  id?: number
  label?: string | null
  delayProfileIds?: number[] | null
  importListIds?: number[] | null
  notificationIds?: number[] | null
  restrictionIds?: number[] | null
  indexerIds?: number[] | null
  downloadClientIds?: number[] | null
  authorIds?: number[] | null
}
type TaskResource = {
  id?: number
  name?: string | null
  taskName?: string | null
  interval?: number
  lastExecution?: string
  lastStartTime?: string
  nextExecution?: string
  lastDuration?: string
}
type UiConfigResource = {
  id?: number
  firstDayOfWeek?: number
  calendarWeekColumnHeader?: string | null
  shortDateFormat?: string | null
  longDateFormat?: string | null
  timeFormat?: string | null
  showRelativeDates?: boolean
  enableColorImpairedMode?: boolean
  uiLanguage?: number
  theme?: string | null
}
type UpdateChanges = { new?: string[] | null; fixed?: string[] | null }
type UpdateResource = {
  id?: number
  version?: string | null
  branch?: string | null
  releaseDate?: string
  fileName?: string | null
  url?: string | null
  installed?: boolean
  installedOn?: string | null
  installable?: boolean
  latest?: boolean
  changes?: UpdateChanges
  hash?: string | null
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/api': { $get: { input: {}; output: ApiInfoResource; outputFormat: 'json'; status: 200 } }
  } & {
    '/login': {
      $post: {
        input: { query: { returnUrl?: string } } & {
          form: { username?: string; password?: string; rememberMe?: string }
        }
        output: {}
        outputFormat: string
        status: 200
      }
      $get: { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & { '/logout': { $get: { input: {}; output: {}; outputFormat: string; status: 200 } } } & {
    '/api/v1/author': {
      $get:
        | { input: {}; output: AuthorResource[]; outputFormat: 'text'; status: 200 }
        | { input: {}; output: AuthorResource[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
      $post:
        | {
            input: { json: AuthorResource }
            output: AuthorResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { json: AuthorResource }
            output: AuthorResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: AuthorResource }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/author/:id': {
      $put:
        | {
            input: { param: { id: string } } & { query: { moveFiles?: string } } & {
              json: AuthorResource
            }
            output: AuthorResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { moveFiles?: string } } & {
              json: AuthorResource
            }
            output: AuthorResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { moveFiles?: string } } & {
              json: AuthorResource
            }
            output: {}
            outputFormat: string
            status: 200
          }
      $delete: {
        input: { param: { id: unknown } } & {
          query: { deleteFiles?: string; addImportListExclusion?: string }
        }
        output: {}
        outputFormat: string
        status: 200
      }
      $get: {
        input: { param: { id: unknown } }
        output: AuthorResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/author/editor': {
      $put: { input: { json: AuthorEditorResource }; output: {}; outputFormat: string; status: 200 }
      $delete: {
        input: { json: AuthorEditorResource }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v1/author/lookup': {
      $get: { input: { query: { term?: string } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/system/backup': {
      $get:
        | { input: {}; output: BackupResource[]; outputFormat: 'text'; status: 200 }
        | { input: {}; output: BackupResource[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/system/backup/:id': {
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/system/backup/restore/:id': {
      $post: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/system/backup/restore/upload': {
      $post: { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/blocklist': {
      $get: {
        input: {
          query: {
            page?: unknown
            pageSize?: unknown
            sortKey?: string
            sortDirection?: SortDirection
          }
        }
        output: BlocklistResourcePagingResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/blocklist/:id': {
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/blocklist/bulk': {
      $delete: {
        input: { json: BlocklistBulkResource }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v1/book': {
      $get:
        | {
            input: {
              query: {
                authorId?: unknown
                bookIds?: unknown
                titleSlug?: string
                includeAllAuthorBooks?: string
              }
            }
            output: BookResource[]
            outputFormat: 'text'
            status: 200
          }
        | {
            input: {
              query: {
                authorId?: unknown
                bookIds?: unknown
                titleSlug?: string
                includeAllAuthorBooks?: string
              }
            }
            output: BookResource[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                authorId?: unknown
                bookIds?: unknown
                titleSlug?: string
                includeAllAuthorBooks?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
      $post:
        | { input: { json: BookResource }; output: BookResource; outputFormat: 'text'; status: 200 }
        | { input: { json: BookResource }; output: BookResource; outputFormat: 'json'; status: 200 }
        | { input: { json: BookResource }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/book/:id/overview': {
      $get: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/book/:id': {
      $put:
        | {
            input: { param: { id: string } } & { json: BookResource }
            output: BookResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: BookResource }
            output: BookResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: BookResource }
            output: {}
            outputFormat: string
            status: 200
          }
      $delete: {
        input: { param: { id: unknown } } & {
          query: { deleteFiles?: string; addImportListExclusion?: string }
        }
        output: {}
        outputFormat: string
        status: 200
      }
      $get: {
        input: { param: { id: unknown } }
        output: BookResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/book/monitor': {
      $put: {
        input: { json: BooksMonitoredResource }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v1/book/editor': {
      $put: { input: { json: BookEditorResource }; output: {}; outputFormat: string; status: 200 }
      $delete: {
        input: { json: BookEditorResource }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v1/bookfile': {
      $get:
        | {
            input: {
              query: {
                authorId?: unknown
                bookFileIds?: unknown
                bookId?: unknown
                unmapped?: string
              }
            }
            output: BookFileResource[]
            outputFormat: 'text'
            status: 200
          }
        | {
            input: {
              query: {
                authorId?: unknown
                bookFileIds?: unknown
                bookId?: unknown
                unmapped?: string
              }
            }
            output: BookFileResource[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                authorId?: unknown
                bookFileIds?: unknown
                bookId?: unknown
                unmapped?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/api/v1/bookfile/:id': {
      $put:
        | {
            input: { param: { id: string } } & { json: BookFileResource }
            output: BookFileResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: BookFileResource }
            output: BookFileResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: BookFileResource }
            output: {}
            outputFormat: string
            status: 200
          }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
      $get: {
        input: { param: { id: unknown } }
        output: BookFileResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/bookfile/editor': {
      $put: { input: { json: BookFileListResource }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/bookfile/bulk': {
      $delete: {
        input: { json: BookFileListResource }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v1/book/lookup': {
      $get: { input: { query: { term?: string } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/bookshelf': {
      $post: { input: { json: BookshelfResource }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/calendar': {
      $get:
        | {
            input: {
              query: { start?: string; end?: string; unmonitored?: string; includeAuthor?: string }
            }
            output: BookResource[]
            outputFormat: 'text'
            status: 200
          }
        | {
            input: {
              query: { start?: string; end?: string; unmonitored?: string; includeAuthor?: string }
            }
            output: BookResource[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { start?: string; end?: string; unmonitored?: string; includeAuthor?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/api/v1/calendar/:id': {
      $get: {
        input: { param: { id: unknown } }
        output: BookResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/feed/v1/calendar/readarr.ics': {
      $get: {
        input: {
          query: {
            pastDays?: unknown
            futureDays?: unknown
            tagList?: string
            unmonitored?: string
          }
        }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v1/command': {
      $post:
        | {
            input: { json: CommandResource }
            output: CommandResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { json: CommandResource }
            output: CommandResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: CommandResource }; output: {}; outputFormat: string; status: 200 }
      $get:
        | { input: {}; output: CommandResource[]; outputFormat: 'text'; status: 200 }
        | { input: {}; output: CommandResource[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/command/:id': {
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
      $get: {
        input: { param: { id: unknown } }
        output: CommandResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/customfilter': {
      $get:
        | { input: {}; output: CustomFilterResource[]; outputFormat: 'text'; status: 200 }
        | { input: {}; output: CustomFilterResource[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
      $post:
        | {
            input: { json: CustomFilterResource }
            output: CustomFilterResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { json: CustomFilterResource }
            output: CustomFilterResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: CustomFilterResource }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/customfilter/:id': {
      $put:
        | {
            input: { param: { id: string } } & { json: CustomFilterResource }
            output: CustomFilterResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: CustomFilterResource }
            output: CustomFilterResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: CustomFilterResource }
            output: {}
            outputFormat: string
            status: 200
          }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
      $get: {
        input: { param: { id: unknown } }
        output: CustomFilterResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/customformat': {
      $post:
        | {
            input: { json: CustomFormatResource }
            output: CustomFormatResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { json: CustomFormatResource }
            output: CustomFormatResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: CustomFormatResource }; output: {}; outputFormat: string; status: 200 }
      $get: { input: {}; output: CustomFormatResource[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v1/customformat/:id': {
      $put:
        | {
            input: { param: { id: string } } & { json: CustomFormatResource }
            output: CustomFormatResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: CustomFormatResource }
            output: CustomFormatResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: CustomFormatResource }
            output: {}
            outputFormat: string
            status: 200
          }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
      $get: {
        input: { param: { id: unknown } }
        output: CustomFormatResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/customformat/schema': {
      $get: { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/wanted/cutoff': {
      $get:
        | {
            input: {
              query: {
                page?: unknown
                pageSize?: unknown
                sortKey?: string
                sortDirection?: SortDirection
                includeAuthor?: string
                monitored?: string
              }
            }
            output: BookResourcePagingResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: {
              query: {
                page?: unknown
                pageSize?: unknown
                sortKey?: string
                sortDirection?: SortDirection
                includeAuthor?: string
                monitored?: string
              }
            }
            output: BookResourcePagingResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                page?: unknown
                pageSize?: unknown
                sortKey?: string
                sortDirection?: SortDirection
                includeAuthor?: string
                monitored?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/api/v1/wanted/cutoff/:id': {
      $get: {
        input: { param: { id: unknown } }
        output: BookResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/delayprofile': {
      $post:
        | {
            input: { json: DelayProfileResource }
            output: DelayProfileResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { json: DelayProfileResource }
            output: DelayProfileResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: DelayProfileResource }; output: {}; outputFormat: string; status: 200 }
      $get:
        | { input: {}; output: DelayProfileResource[]; outputFormat: 'text'; status: 200 }
        | { input: {}; output: DelayProfileResource[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/delayprofile/:id': {
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
      $put:
        | {
            input: { param: { id: string } } & { json: DelayProfileResource }
            output: DelayProfileResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: DelayProfileResource }
            output: DelayProfileResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: DelayProfileResource }
            output: {}
            outputFormat: string
            status: 200
          }
      $get: {
        input: { param: { id: unknown } }
        output: DelayProfileResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/delayprofile/reorder/:id': {
      $put: {
        input: { param: { id: unknown } } & { query: { afterId?: unknown } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v1/config/development': {
      $get:
        | { input: {}; output: DevelopmentConfigResource; outputFormat: 'text'; status: 200 }
        | { input: {}; output: DevelopmentConfigResource; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/config/development/:id': {
      $put:
        | {
            input: { param: { id: string } } & { json: DevelopmentConfigResource }
            output: DevelopmentConfigResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: DevelopmentConfigResource }
            output: DevelopmentConfigResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: DevelopmentConfigResource }
            output: {}
            outputFormat: string
            status: 200
          }
      $get: {
        input: { param: { id: unknown } }
        output: DevelopmentConfigResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/diskspace': {
      $get:
        | { input: {}; output: DiskSpaceResource[]; outputFormat: 'text'; status: 200 }
        | { input: {}; output: DiskSpaceResource[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/downloadclient': {
      $get: { input: {}; output: DownloadClientResource[]; outputFormat: 'json'; status: 200 }
      $post: {
        input: { query: { forceSave?: string } } & { json: DownloadClientResource }
        output: DownloadClientResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/downloadclient/:id': {
      $put: {
        input: { param: { id: string } } & { query: { forceSave?: string } } & {
          json: DownloadClientResource
        }
        output: DownloadClientResource
        outputFormat: 'json'
        status: 200
      }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
      $get: {
        input: { param: { id: unknown } }
        output: DownloadClientResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/downloadclient/bulk': {
      $put: {
        input: { json: DownloadClientBulkResource }
        output: DownloadClientResource
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { json: DownloadClientBulkResource }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v1/downloadclient/schema': {
      $get: { input: {}; output: DownloadClientResource[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v1/downloadclient/test': {
      $post: {
        input: { query: { forceTest?: string } } & { json: DownloadClientResource }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v1/downloadclient/testall': {
      $post: { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/downloadclient/action/:name': {
      $post: {
        input: { param: { name: string } } & { json: DownloadClientResource }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v1/config/downloadclient': {
      $get:
        | { input: {}; output: DownloadClientConfigResource; outputFormat: 'text'; status: 200 }
        | { input: {}; output: DownloadClientConfigResource; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/config/downloadclient/:id': {
      $put:
        | {
            input: { param: { id: string } } & { json: DownloadClientConfigResource }
            output: DownloadClientConfigResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: DownloadClientConfigResource }
            output: DownloadClientConfigResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: DownloadClientConfigResource }
            output: {}
            outputFormat: string
            status: 200
          }
      $get: {
        input: { param: { id: unknown } }
        output: DownloadClientConfigResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/edition': {
      $get:
        | {
            input: { query: { bookId?: unknown } }
            output: EditionResource[]
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { query: { bookId?: unknown } }
            output: EditionResource[]
            outputFormat: 'json'
            status: 200
          }
        | { input: { query: { bookId?: unknown } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/filesystem': {
      $get: {
        input: {
          query: {
            path?: string
            includeFiles?: string
            allowFoldersWithoutTrailingSlashes?: string
          }
        }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v1/filesystem/type': {
      $get: { input: { query: { path?: string } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/filesystem/mediafiles': {
      $get: { input: { query: { path?: string } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/health': {
      $get:
        | { input: {}; output: HealthResource[]; outputFormat: 'text'; status: 200 }
        | { input: {}; output: HealthResource[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/history': {
      $get: {
        input: {
          query: {
            page?: unknown
            pageSize?: unknown
            sortKey?: string
            sortDirection?: SortDirection
            includeAuthor?: string
            includeBook?: string
            eventType?: unknown
            bookId?: unknown
            downloadId?: string
          }
        }
        output: HistoryResourcePagingResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/history/since': {
      $get:
        | {
            input: {
              query: {
                date?: string
                eventType?: EntityHistoryEventType
                includeAuthor?: string
                includeBook?: string
              }
            }
            output: HistoryResource[]
            outputFormat: 'text'
            status: 200
          }
        | {
            input: {
              query: {
                date?: string
                eventType?: EntityHistoryEventType
                includeAuthor?: string
                includeBook?: string
              }
            }
            output: HistoryResource[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                date?: string
                eventType?: EntityHistoryEventType
                includeAuthor?: string
                includeBook?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/api/v1/history/author': {
      $get:
        | {
            input: {
              query: {
                authorId?: unknown
                bookId?: unknown
                eventType?: EntityHistoryEventType
                includeAuthor?: string
                includeBook?: string
              }
            }
            output: HistoryResource[]
            outputFormat: 'text'
            status: 200
          }
        | {
            input: {
              query: {
                authorId?: unknown
                bookId?: unknown
                eventType?: EntityHistoryEventType
                includeAuthor?: string
                includeBook?: string
              }
            }
            output: HistoryResource[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                authorId?: unknown
                bookId?: unknown
                eventType?: EntityHistoryEventType
                includeAuthor?: string
                includeBook?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/api/v1/history/failed/:id': {
      $post: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/config/host': {
      $get:
        | { input: {}; output: HostConfigResource; outputFormat: 'text'; status: 200 }
        | { input: {}; output: HostConfigResource; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/config/host/:id': {
      $put:
        | {
            input: { param: { id: string } } & { json: HostConfigResource }
            output: HostConfigResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: HostConfigResource }
            output: HostConfigResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: HostConfigResource }
            output: {}
            outputFormat: string
            status: 200
          }
      $get: {
        input: { param: { id: unknown } }
        output: HostConfigResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/importlist': {
      $get: { input: {}; output: ImportListResource[]; outputFormat: 'json'; status: 200 }
      $post: {
        input: { query: { forceSave?: string } } & { json: ImportListResource }
        output: ImportListResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/importlist/:id': {
      $put: {
        input: { param: { id: string } } & { query: { forceSave?: string } } & {
          json: ImportListResource
        }
        output: ImportListResource
        outputFormat: 'json'
        status: 200
      }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
      $get: {
        input: { param: { id: unknown } }
        output: ImportListResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/importlist/bulk': {
      $put: {
        input: { json: ImportListBulkResource }
        output: ImportListResource
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { json: ImportListBulkResource }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v1/importlist/schema': {
      $get: { input: {}; output: ImportListResource[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v1/importlist/test': {
      $post: {
        input: { query: { forceTest?: string } } & { json: ImportListResource }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v1/importlist/testall': {
      $post: { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/importlist/action/:name': {
      $post: {
        input: { param: { name: string } } & { json: ImportListResource }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v1/importlistexclusion': {
      $get:
        | { input: {}; output: ImportListExclusionResource[]; outputFormat: 'text'; status: 200 }
        | { input: {}; output: ImportListExclusionResource[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
      $post:
        | {
            input: { json: ImportListExclusionResource }
            output: ImportListExclusionResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { json: ImportListExclusionResource }
            output: ImportListExclusionResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: ImportListExclusionResource }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/api/v1/importlistexclusion/:id': {
      $put:
        | {
            input: { param: { id: string } } & { json: ImportListExclusionResource }
            output: ImportListExclusionResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: ImportListExclusionResource }
            output: ImportListExclusionResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: ImportListExclusionResource }
            output: {}
            outputFormat: string
            status: 200
          }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
      $get: {
        input: { param: { id: unknown } }
        output: ImportListExclusionResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/indexer': {
      $get: { input: {}; output: IndexerResource[]; outputFormat: 'json'; status: 200 }
      $post: {
        input: { query: { forceSave?: string } } & { json: IndexerResource }
        output: IndexerResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/indexer/:id': {
      $put: {
        input: { param: { id: string } } & { query: { forceSave?: string } } & {
          json: IndexerResource
        }
        output: IndexerResource
        outputFormat: 'json'
        status: 200
      }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
      $get: {
        input: { param: { id: unknown } }
        output: IndexerResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/indexer/bulk': {
      $put: {
        input: { json: IndexerBulkResource }
        output: IndexerResource
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { json: IndexerBulkResource }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v1/indexer/schema': {
      $get: { input: {}; output: IndexerResource[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v1/indexer/test': {
      $post: {
        input: { query: { forceTest?: string } } & { json: IndexerResource }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v1/indexer/testall': {
      $post: { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/indexer/action/:name': {
      $post: {
        input: { param: { name: string } } & { json: IndexerResource }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v1/config/indexer': {
      $get:
        | { input: {}; output: IndexerConfigResource; outputFormat: 'text'; status: 200 }
        | { input: {}; output: IndexerConfigResource; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/config/indexer/:id': {
      $put:
        | {
            input: { param: { id: string } } & { json: IndexerConfigResource }
            output: IndexerConfigResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: IndexerConfigResource }
            output: IndexerConfigResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: IndexerConfigResource }
            output: {}
            outputFormat: string
            status: 200
          }
      $get: {
        input: { param: { id: unknown } }
        output: IndexerConfigResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/indexerflag': {
      $get:
        | { input: {}; output: IndexerFlagResource[]; outputFormat: 'text'; status: 200 }
        | { input: {}; output: IndexerFlagResource[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/language': {
      $get:
        | { input: {}; output: LanguageResource[]; outputFormat: 'text'; status: 200 }
        | { input: {}; output: LanguageResource[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/language/:id': {
      $get: {
        input: { param: { id: unknown } }
        output: LanguageResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/localization': {
      $get:
        | { input: {}; output: string; outputFormat: 'text'; status: 200 }
        | { input: {}; output: string; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/log': {
      $get: {
        input: {
          query: {
            page?: unknown
            pageSize?: unknown
            sortKey?: string
            sortDirection?: SortDirection
            level?: string
          }
        }
        output: LogResourcePagingResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/log/file': {
      $get:
        | { input: {}; output: LogFileResource[]; outputFormat: 'text'; status: 200 }
        | { input: {}; output: LogFileResource[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/log/file/:filename': {
      $get: {
        input: { param: { filename: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v1/manualimport': {
      $post: {
        input: { json: ManualImportUpdateResource[] }
        output: {}
        outputFormat: string
        status: 200
      }
      $get:
        | {
            input: {
              query: {
                folder?: string
                downloadId?: string
                authorId?: unknown
                filterExistingFiles?: string
                replaceExistingFiles?: string
              }
            }
            output: ManualImportResource[]
            outputFormat: 'text'
            status: 200
          }
        | {
            input: {
              query: {
                folder?: string
                downloadId?: string
                authorId?: unknown
                filterExistingFiles?: string
                replaceExistingFiles?: string
              }
            }
            output: ManualImportResource[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                folder?: string
                downloadId?: string
                authorId?: unknown
                filterExistingFiles?: string
                replaceExistingFiles?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/api/v1/mediacover/author/:authorId/:filename': {
      $get: {
        input: { param: { authorId: unknown; filename: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v1/mediacover/book/:bookId/:filename': {
      $get: {
        input: { param: { bookId: unknown; filename: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v1/config/mediamanagement': {
      $get:
        | { input: {}; output: MediaManagementConfigResource; outputFormat: 'text'; status: 200 }
        | { input: {}; output: MediaManagementConfigResource; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/config/mediamanagement/:id': {
      $put:
        | {
            input: { param: { id: string } } & { json: MediaManagementConfigResource }
            output: MediaManagementConfigResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: MediaManagementConfigResource }
            output: MediaManagementConfigResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: MediaManagementConfigResource }
            output: {}
            outputFormat: string
            status: 200
          }
      $get: {
        input: { param: { id: unknown } }
        output: MediaManagementConfigResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/metadata': {
      $get: { input: {}; output: MetadataResource[]; outputFormat: 'json'; status: 200 }
      $post: {
        input: { query: { forceSave?: string } } & { json: MetadataResource }
        output: MetadataResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/metadata/:id': {
      $put: {
        input: { param: { id: string } } & { query: { forceSave?: string } } & {
          json: MetadataResource
        }
        output: MetadataResource
        outputFormat: 'json'
        status: 200
      }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
      $get: {
        input: { param: { id: unknown } }
        output: MetadataResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/metadata/schema': {
      $get: { input: {}; output: MetadataResource[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v1/metadata/test': {
      $post: {
        input: { query: { forceTest?: string } } & { json: MetadataResource }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v1/metadata/testall': {
      $post: { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/metadata/action/:name': {
      $post: {
        input: { param: { name: string } } & { json: MetadataResource }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v1/metadataprofile': {
      $post:
        | {
            input: { json: MetadataProfileResource }
            output: MetadataProfileResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { json: MetadataProfileResource }
            output: MetadataProfileResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: MetadataProfileResource }
            output: {}
            outputFormat: string
            status: 200
          }
      $get:
        | { input: {}; output: MetadataProfileResource[]; outputFormat: 'text'; status: 200 }
        | { input: {}; output: MetadataProfileResource[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/metadataprofile/:id': {
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
      $put:
        | {
            input: { param: { id: string } } & { json: MetadataProfileResource }
            output: MetadataProfileResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: MetadataProfileResource }
            output: MetadataProfileResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: MetadataProfileResource }
            output: {}
            outputFormat: string
            status: 200
          }
      $get: {
        input: { param: { id: unknown } }
        output: MetadataProfileResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/metadataprofile/schema': {
      $get:
        | { input: {}; output: MetadataProfileResource; outputFormat: 'text'; status: 200 }
        | { input: {}; output: MetadataProfileResource; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/config/metadataprovider': {
      $get:
        | { input: {}; output: MetadataProviderConfigResource; outputFormat: 'text'; status: 200 }
        | { input: {}; output: MetadataProviderConfigResource; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/config/metadataprovider/:id': {
      $put:
        | {
            input: { param: { id: string } } & { json: MetadataProviderConfigResource }
            output: MetadataProviderConfigResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: MetadataProviderConfigResource }
            output: MetadataProviderConfigResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: MetadataProviderConfigResource }
            output: {}
            outputFormat: string
            status: 200
          }
      $get: {
        input: { param: { id: unknown } }
        output: MetadataProviderConfigResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/wanted/missing': {
      $get:
        | {
            input: {
              query: {
                page?: unknown
                pageSize?: unknown
                sortKey?: string
                sortDirection?: SortDirection
                includeAuthor?: string
                monitored?: string
              }
            }
            output: BookResourcePagingResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: {
              query: {
                page?: unknown
                pageSize?: unknown
                sortKey?: string
                sortDirection?: SortDirection
                includeAuthor?: string
                monitored?: string
              }
            }
            output: BookResourcePagingResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                page?: unknown
                pageSize?: unknown
                sortKey?: string
                sortDirection?: SortDirection
                includeAuthor?: string
                monitored?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/api/v1/wanted/missing/:id': {
      $get: {
        input: { param: { id: unknown } }
        output: BookResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/config/naming': {
      $get:
        | { input: {}; output: NamingConfigResource; outputFormat: 'text'; status: 200 }
        | { input: {}; output: NamingConfigResource; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/config/naming/:id': {
      $put:
        | {
            input: { param: { id: string } } & { json: NamingConfigResource }
            output: NamingConfigResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: NamingConfigResource }
            output: NamingConfigResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: NamingConfigResource }
            output: {}
            outputFormat: string
            status: 200
          }
      $get: {
        input: { param: { id: unknown } }
        output: NamingConfigResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/config/naming/examples': {
      $get: {
        input: {
          query: {
            renameBooks?: string
            replaceIllegalCharacters?: string
            colonReplacementFormat?: unknown
            standardBookFormat?: string
            authorFolderFormat?: string
            includeAuthorName?: string
            includeBookTitle?: string
            includeQuality?: string
            replaceSpaces?: string
            separator?: string
            numberStyle?: string
            id?: unknown
            resourceName?: string
          }
        }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v1/notification': {
      $get: { input: {}; output: NotificationResource[]; outputFormat: 'json'; status: 200 }
      $post: {
        input: { query: { forceSave?: string } } & { json: NotificationResource }
        output: NotificationResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/notification/:id': {
      $put: {
        input: { param: { id: string } } & { query: { forceSave?: string } } & {
          json: NotificationResource
        }
        output: NotificationResource
        outputFormat: 'json'
        status: 200
      }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
      $get: {
        input: { param: { id: unknown } }
        output: NotificationResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/notification/schema': {
      $get: { input: {}; output: NotificationResource[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v1/notification/test': {
      $post: {
        input: { query: { forceTest?: string } } & { json: NotificationResource }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v1/notification/testall': {
      $post: { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/notification/action/:name': {
      $post: {
        input: { param: { name: string } } & { json: NotificationResource }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v1/parse': {
      $get:
        | {
            input: { query: { title?: string } }
            output: ParseResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { query: { title?: string } }
            output: ParseResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { query: { title?: string } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/ping': {
      $get: { input: {}; output: PingResource; outputFormat: 'json'; status: 200 }
      $head: { input: {}; output: PingResource; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v1/qualitydefinition/:id': {
      $put:
        | {
            input: { param: { id: string } } & { json: QualityDefinitionResource }
            output: QualityDefinitionResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: QualityDefinitionResource }
            output: QualityDefinitionResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: QualityDefinitionResource }
            output: {}
            outputFormat: string
            status: 200
          }
      $get: {
        input: { param: { id: unknown } }
        output: QualityDefinitionResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/qualitydefinition': {
      $get:
        | { input: {}; output: QualityDefinitionResource[]; outputFormat: 'text'; status: 200 }
        | { input: {}; output: QualityDefinitionResource[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/qualitydefinition/update': {
      $put: {
        input: { json: QualityDefinitionResource[] }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v1/qualityprofile': {
      $post:
        | {
            input: { json: QualityProfileResource }
            output: QualityProfileResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { json: QualityProfileResource }
            output: QualityProfileResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: QualityProfileResource }; output: {}; outputFormat: string; status: 200 }
      $get:
        | { input: {}; output: QualityProfileResource[]; outputFormat: 'text'; status: 200 }
        | { input: {}; output: QualityProfileResource[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/qualityprofile/:id': {
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
      $put:
        | {
            input: { param: { id: string } } & { json: QualityProfileResource }
            output: QualityProfileResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: QualityProfileResource }
            output: QualityProfileResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: QualityProfileResource }
            output: {}
            outputFormat: string
            status: 200
          }
      $get: {
        input: { param: { id: unknown } }
        output: QualityProfileResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/qualityprofile/schema': {
      $get:
        | { input: {}; output: QualityProfileResource; outputFormat: 'text'; status: 200 }
        | { input: {}; output: QualityProfileResource; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/queue/:id': {
      $delete: {
        input: { param: { id: unknown } } & {
          query: {
            removeFromClient?: string
            blocklist?: string
            skipRedownload?: string
            changeCategory?: string
          }
        }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v1/queue/bulk': {
      $delete: {
        input: {
          query: {
            removeFromClient?: string
            blocklist?: string
            skipRedownload?: string
            changeCategory?: string
          }
        } & { json: QueueBulkResource }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v1/queue': {
      $get: {
        input: {
          query: {
            page?: unknown
            pageSize?: unknown
            sortKey?: string
            sortDirection?: SortDirection
            includeUnknownAuthorItems?: string
            includeAuthor?: string
            includeBook?: string
          }
        }
        output: QueueResourcePagingResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/queue/grab/:id': {
      $post: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/queue/grab/bulk': {
      $post: { input: { json: QueueBulkResource }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/queue/details': {
      $get:
        | {
            input: {
              query: {
                authorId?: unknown
                bookIds?: unknown
                includeAuthor?: string
                includeBook?: string
              }
            }
            output: QueueResource[]
            outputFormat: 'text'
            status: 200
          }
        | {
            input: {
              query: {
                authorId?: unknown
                bookIds?: unknown
                includeAuthor?: string
                includeBook?: string
              }
            }
            output: QueueResource[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                authorId?: unknown
                bookIds?: unknown
                includeAuthor?: string
                includeBook?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/api/v1/queue/status': {
      $get:
        | { input: {}; output: QueueStatusResource; outputFormat: 'text'; status: 200 }
        | { input: {}; output: QueueStatusResource; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/release': {
      $post:
        | {
            input: { json: ReleaseResource }
            output: ReleaseResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { json: ReleaseResource }
            output: ReleaseResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: ReleaseResource }; output: {}; outputFormat: string; status: 200 }
      $get:
        | {
            input: { query: { bookId?: unknown; authorId?: unknown } }
            output: ReleaseResource[]
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { query: { bookId?: unknown; authorId?: unknown } }
            output: ReleaseResource[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { bookId?: unknown; authorId?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/api/v1/releaseprofile': {
      $get:
        | { input: {}; output: ReleaseProfileResource[]; outputFormat: 'text'; status: 200 }
        | { input: {}; output: ReleaseProfileResource[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
      $post:
        | {
            input: { json: ReleaseProfileResource }
            output: ReleaseProfileResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { json: ReleaseProfileResource }
            output: ReleaseProfileResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: ReleaseProfileResource }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/releaseprofile/:id': {
      $put:
        | {
            input: { param: { id: string } } & { json: ReleaseProfileResource }
            output: ReleaseProfileResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: ReleaseProfileResource }
            output: ReleaseProfileResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: ReleaseProfileResource }
            output: {}
            outputFormat: string
            status: 200
          }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
      $get: {
        input: { param: { id: unknown } }
        output: ReleaseProfileResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/release/push': {
      $post:
        | {
            input: { json: ReleaseResource }
            output: ReleaseResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { json: ReleaseResource }
            output: ReleaseResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: ReleaseResource }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/remotepathmapping': {
      $post:
        | {
            input: { json: RemotePathMappingResource }
            output: RemotePathMappingResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { json: RemotePathMappingResource }
            output: RemotePathMappingResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: RemotePathMappingResource }
            output: {}
            outputFormat: string
            status: 200
          }
      $get: { input: {}; output: RemotePathMappingResource[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v1/remotepathmapping/:id': {
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
      $put:
        | {
            input: { param: { id: string } } & { json: RemotePathMappingResource }
            output: RemotePathMappingResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: RemotePathMappingResource }
            output: RemotePathMappingResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: RemotePathMappingResource }
            output: {}
            outputFormat: string
            status: 200
          }
      $get: {
        input: { param: { id: unknown } }
        output: RemotePathMappingResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/rename': {
      $get:
        | {
            input: { query: { authorId?: unknown; bookId?: unknown } }
            output: RenameBookResource[]
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { query: { authorId?: unknown; bookId?: unknown } }
            output: RenameBookResource[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { authorId?: unknown; bookId?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/api/v1/retag': {
      $get:
        | {
            input: { query: { authorId?: unknown; bookId?: unknown } }
            output: RetagBookResource[]
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { query: { authorId?: unknown; bookId?: unknown } }
            output: RetagBookResource[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { authorId?: unknown; bookId?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/api/v1/rootfolder': {
      $post:
        | {
            input: { json: RootFolderResource }
            output: RootFolderResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { json: RootFolderResource }
            output: RootFolderResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: RootFolderResource }; output: {}; outputFormat: string; status: 200 }
      $get:
        | { input: {}; output: RootFolderResource[]; outputFormat: 'text'; status: 200 }
        | { input: {}; output: RootFolderResource[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/rootfolder/:id': {
      $put:
        | {
            input: { param: { id: string } } & { json: RootFolderResource }
            output: RootFolderResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: RootFolderResource }
            output: RootFolderResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: RootFolderResource }
            output: {}
            outputFormat: string
            status: 200
          }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
      $get: {
        input: { param: { id: unknown } }
        output: RootFolderResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/search': {
      $get: { input: { query: { term?: string } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/series': {
      $get:
        | {
            input: { query: { authorId?: unknown } }
            output: SeriesResource[]
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { query: { authorId?: unknown } }
            output: SeriesResource[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { authorId?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/content/:path': {
      $get: { input: { param: { path: string } }; output: {}; outputFormat: string; status: 200 }
    }
  } & { '/': { $get: { input: {}; output: {}; outputFormat: string; status: 200 } } } & {
    '/:path': {
      $get: { input: { param: { path: string } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/system/status': {
      $get:
        | { input: {}; output: SystemResource; outputFormat: 'text'; status: 200 }
        | { input: {}; output: SystemResource; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/system/routes': { $get: { input: {}; output: {}; outputFormat: string; status: 200 } }
  } & {
    '/api/v1/system/routes/duplicate': {
      $get: { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/system/shutdown': {
      $post: { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/system/restart': {
      $post: { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/tag': {
      $get:
        | { input: {}; output: TagResource[]; outputFormat: 'text'; status: 200 }
        | { input: {}; output: TagResource[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
      $post:
        | { input: { json: TagResource }; output: TagResource; outputFormat: 'text'; status: 200 }
        | { input: { json: TagResource }; output: TagResource; outputFormat: 'json'; status: 200 }
        | { input: { json: TagResource }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/tag/:id': {
      $put:
        | {
            input: { param: { id: string } } & { json: TagResource }
            output: TagResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: TagResource }
            output: TagResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: TagResource }
            output: {}
            outputFormat: string
            status: 200
          }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
      $get: {
        input: { param: { id: unknown } }
        output: TagResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/tag/detail': {
      $get:
        | { input: {}; output: TagDetailsResource[]; outputFormat: 'text'; status: 200 }
        | { input: {}; output: TagDetailsResource[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/tag/detail/:id': {
      $get: {
        input: { param: { id: unknown } }
        output: TagDetailsResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/system/task': {
      $get:
        | { input: {}; output: TaskResource[]; outputFormat: 'text'; status: 200 }
        | { input: {}; output: TaskResource[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/system/task/:id': {
      $get: {
        input: { param: { id: unknown } }
        output: TaskResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/config/ui/:id': {
      $put:
        | {
            input: { param: { id: string } } & { json: UiConfigResource }
            output: UiConfigResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: UiConfigResource }
            output: UiConfigResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: UiConfigResource }
            output: {}
            outputFormat: string
            status: 200
          }
      $get: {
        input: { param: { id: unknown } }
        output: UiConfigResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/config/ui': {
      $get:
        | { input: {}; output: UiConfigResource; outputFormat: 'text'; status: 200 }
        | { input: {}; output: UiConfigResource; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/update': {
      $get:
        | { input: {}; output: UpdateResource[]; outputFormat: 'text'; status: 200 }
        | { input: {}; output: UpdateResource[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/log/file/update': {
      $get:
        | { input: {}; output: LogFileResource[]; outputFormat: 'text'; status: 200 }
        | { input: {}; output: LogFileResource[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v1/log/file/update/:filename': {
      $get: {
        input: { param: { filename: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  },
  '/'
>
export default routes
