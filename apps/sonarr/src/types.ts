type ApiInfoResource = { current?: string | null; deprecated?: string[] | null }
type ProblemDetails = {
  type?: string | null
  title?: string | null
  status?: number | null
  detail?: string | null
  instance?: string | null
}
type SelectOption = { value?: number; name?: string | null; order?: number; hint?: string | null }
type PrivacyLevel = 'normal' | 'password' | 'apiKey' | 'userName'
type Field = {
  order?: number
  name?: string | null
  label?: string | null
  unit?: string | null
  helpText?: string | null
  helpTextWarning?: string | null
  helpLink?: string | null
  value?: any
  type?: string | null
  advanced?: boolean
  selectOptions?: SelectOption[] | null
  selectOptionsProviderAction?: string | null
  section?: string | null
  hidden?: string | null
  privacy?: PrivacyLevel
  placeholder?: string | null
  isFloat?: boolean
}
type AutoTaggingSpecificationSchema = {
  id?: number
  name?: string | null
  implementation?: string | null
  implementationName?: string | null
  negate?: boolean
  required?: boolean
  fields?: Field[] | null
}
type AutoTaggingResource = {
  id?: number
  name?: string | null
  removeTagsAutomatically?: boolean
  tags?: number[] | null
  specifications?: AutoTaggingSpecificationSchema[] | null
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
type Language = { id?: number; name?: string | null }
type QualitySource =
  | 'unknown'
  | 'television'
  | 'televisionRaw'
  | 'web'
  | 'webRip'
  | 'dvd'
  | 'bluray'
  | 'blurayRaw'
type Quality = { id?: number; name?: string | null; source?: QualitySource; resolution?: number }
type Revision = { version?: number; real?: number; isRepack?: boolean }
type QualityModel = { quality?: Quality; revision?: Revision }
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
type AlternateTitleResource = {
  title?: string | null
  seasonNumber?: number | null
  sceneSeasonNumber?: number | null
  sceneOrigin?: string | null
  comment?: string | null
}
type SeriesStatusType = 'continuing' | 'ended' | 'upcoming' | 'deleted'
type MediaCoverTypes =
  | 'unknown'
  | 'poster'
  | 'banner'
  | 'fanart'
  | 'screenshot'
  | 'headshot'
  | 'clearlogo'
type MediaCover = { coverType?: MediaCoverTypes; url?: string | null; remoteUrl?: string | null }
type SeasonStatisticsResource = {
  nextAiring?: string | null
  previousAiring?: string | null
  episodeFileCount?: number
  episodeCount?: number
  totalEpisodeCount?: number
  sizeOnDisk?: bigint
  releaseGroups?: string[] | null
  percentOfEpisodes?: number
}
type SeasonResource = {
  seasonNumber?: number
  monitored?: boolean
  title?: string | null
  statistics?: SeasonStatisticsResource
  images?: MediaCover[] | null
}
type SeasonTypeResource = {
  name?: string | null
  type?: string | null
  seasonNumbers?: number[] | null
  episodeCount?: number
}
type SeriesTranslationResource = {
  language?: Language
  title?: string | null
  overview?: string | null
}
type NewItemMonitorTypes = 'all' | 'none'
type SeriesTypes = 'standard' | 'daily' | 'anime'
type SeriesFolderResource = { language?: Language; folder?: string | null }
type MonitorTypes =
  | 'unknown'
  | 'all'
  | 'future'
  | 'missing'
  | 'existing'
  | 'firstSeason'
  | 'lastSeason'
  | 'latestSeason'
  | 'pilot'
  | 'recent'
  | 'monitorSpecials'
  | 'unmonitorSpecials'
  | 'none'
  | 'skip'
type AddSeriesOptions = {
  ignoreEpisodesWithFiles?: boolean
  ignoreEpisodesWithoutFiles?: boolean
  monitor?: MonitorTypes
  searchForMissingEpisodes?: boolean
  searchForCutoffUnmetEpisodes?: boolean
}
type Ratings = { votes?: number; value?: number }
type SeriesStatisticsResource = {
  seasonCount?: number
  episodeFileCount?: number
  episodeCount?: number
  totalEpisodeCount?: number
  sizeOnDisk?: bigint
  releaseGroups?: string[] | null
  percentOfEpisodes?: number
}
type SeriesResource = {
  id?: number
  title?: string | null
  alternateTitles?: AlternateTitleResource[] | null
  sortTitle?: string | null
  status?: SeriesStatusType
  ended?: boolean
  profileName?: string | null
  overview?: string | null
  nextAiring?: string | null
  previousAiring?: string | null
  network?: string | null
  airTime?: string | null
  images?: MediaCover[] | null
  language?: Language
  originalLanguage?: Language
  remotePoster?: string | null
  seasonType?: string | null
  seasons?: SeasonResource[] | null
  seasonTypes?: SeasonTypeResource[] | null
  translations?: SeriesTranslationResource[] | null
  year?: number
  path?: string | null
  pendingPath?: string | null
  qualityProfileId?: number
  seasonFolder?: boolean
  monitored?: boolean
  monitorNewItems?: NewItemMonitorTypes
  useSceneNumbering?: boolean
  runtime?: number
  tvdbId?: number
  tvRageId?: number
  tvMazeId?: number
  tmdbId?: number
  firstAired?: string | null
  lastAired?: string | null
  seriesType?: SeriesTypes
  cleanTitle?: string | null
  originalTitle?: string | null
  cleanOriginalTitle?: string | null
  imdbId?: string | null
  titleSlug?: string | null
  rootFolderPath?: string | null
  folder?: string | null
  folders?: SeriesFolderResource[] | null
  certification?: string | null
  genres?: string[] | null
  tags?: number[] | null
  added?: string
  addOptions?: AddSeriesOptions
  ratings?: Ratings
  statistics?: SeriesStatisticsResource
  episodesChanged?: boolean | null
  languageProfileId?: number
}
type BlocklistResource = {
  id?: number
  seriesId?: number
  episodeIds?: number[] | null
  sourceTitle?: string | null
  languages?: Language[] | null
  quality?: QualityModel
  customFormats?: CustomFormatResource[] | null
  date?: string
  protocol?: DownloadProtocol
  indexer?: string | null
  message?: string | null
  series?: SeriesResource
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
type ReleaseType = 'unknown' | 'singleEpisode' | 'multiEpisode' | 'seasonPack' | 'multiSeasonPack'
type MediaInfoResource = {
  id?: number
  audioBitrate?: bigint
  audioChannels?: number
  audioCodec?: string | null
  audioLanguages?: string | null
  audioStreamCount?: number
  videoBitDepth?: number
  videoBitrate?: bigint
  videoCodec?: string | null
  videoFps?: number
  videoDynamicRange?: string | null
  videoDynamicRangeType?: string | null
  resolution?: string | null
  runTime?: string | null
  scanType?: string | null
  subtitles?: string | null
}
type EpisodeFileResource = {
  id?: number
  seriesId?: number
  seasonNumber?: number
  relativePath?: string | null
  path?: string | null
  size?: bigint
  dateAdded?: string
  sceneName?: string | null
  releaseGroup?: string | null
  languages?: Language[] | null
  quality?: QualityModel
  customFormats?: CustomFormatResource[] | null
  customFormatScore?: number
  indexerFlags?: number | null
  releaseType?: ReleaseType
  mediaInfo?: MediaInfoResource
  qualityCutoffNotMet?: boolean
}
type EpisodeResource = {
  id?: number
  seriesId?: number
  tvdbId?: number
  episodeFileId?: number
  seasonNumber?: number
  episodeNumber?: number
  title?: string | null
  airDate?: string | null
  airDateUtc?: string | null
  lastSearchTime?: string | null
  runtime?: number
  finaleType?: string | null
  overview?: string | null
  episodeFile?: EpisodeFileResource
  hasFile?: boolean
  monitored?: boolean
  absoluteEpisodeNumber?: number | null
  sceneAbsoluteEpisodeNumber?: number | null
  sceneEpisodeNumber?: number | null
  sceneSeasonNumber?: number | null
  unverifiedSceneNumbering?: boolean
  series?: SeriesResource
  images?: MediaCover[] | null
}
type CommandTrigger = 'unspecified' | 'manual' | 'scheduled'
type Command = {
  sendUpdatesToClient?: boolean
  updateScheduledTask?: boolean
  completionMessage?: string | null
  requiresDiskAccess?: boolean
  isExclusive?: boolean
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
type CommandResult = 'unknown' | 'successful' | 'unsuccessful' | 'indeterminate'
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
type CustomFormatBulkResource = {
  ids?: number[] | null
  includeCustomFormatWhenRenaming?: boolean | null
}
type EpisodeResourcePagingResource = {
  page?: number
  pageSize?: number
  sortKey?: string | null
  sortDirection?: SortDirection
  totalRecords?: number
  records?: EpisodeResource[] | null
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
type ApplyTags = 'add' | 'remove' | 'replace'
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
type EpisodesMonitoredResource = { episodeIds?: number[] | null; monitored?: boolean }
type EpisodeFileListResource = {
  episodeFileIds?: number[] | null
  languages?: Language[] | null
  quality?: QualityModel
  sceneName?: string | null
  releaseGroup?: string | null
}
type HealthCheckResult = 'ok' | 'notice' | 'warning' | 'error'
type HealthResource = {
  id?: number
  source?: string | null
  type?: HealthCheckResult
  message?: string | null
  wikiUrl?: string | null
}
type EpisodeHistoryEventType =
  | 'unknown'
  | 'grabbed'
  | 'seriesFolderImported'
  | 'downloadFolderImported'
  | 'downloadFailed'
  | 'episodeFileDeleted'
  | 'episodeFileRenamed'
  | 'downloadIgnored'
type HistoryResource = {
  id?: number
  episodeId?: number
  seriesId?: number
  sourceTitle?: string | null
  languages?: Language[] | null
  quality?: QualityModel
  customFormats?: CustomFormatResource[] | null
  customFormatScore?: number
  qualityCutoffNotMet?: boolean
  date?: string
  downloadId?: string | null
  eventType?: EpisodeHistoryEventType
  data?: { [key: string]: string | null } | null
  episode?: EpisodeResource
  series?: SeriesResource
}
type HistoryResourcePagingResource = {
  page?: number
  pageSize?: number
  sortKey?: string | null
  sortDirection?: SortDirection
  totalRecords?: number
  records?: HistoryResource[] | null
}
type AuthenticationType = 'none' | 'basic' | 'forms' | 'external' | 'oidc'
type AuthenticationRequiredType = 'enabled' | 'disabledForLocalAddresses' | 'disabledForLocalhost'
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
  allowedHosts?: string | null
  analyticsEnabled?: boolean
  username?: string | null
  password?: string | null
  passwordConfirmation?: string | null
  oidcAuthority?: string | null
  oidcClientId?: string | null
  oidcClientSecret?: string | null
  oidcUserIdentifier?: string | null
  oidcScopes?: string | null
  logLevel?: string | null
  logSizeLimit?: number
  consoleLogLevel?: string | null
  branch?: string | null
  apiKey?: string | null
  sslCertPath?: string | null
  sslKeyPath?: string | null
  sslCertPassword?: string | null
  urlBase?: string | null
  trustedNetworks?: string | null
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
type ImportListType = 'program' | 'plex' | 'trakt' | 'simkl' | 'tmdb' | 'other' | 'advanced'
type TagExistingType = 'none' | 'add' | 'sync'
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
  searchForMissingEpisodes?: boolean
  shouldMonitor?: MonitorTypes
  monitorNewItems?: NewItemMonitorTypes
  rootFolderPath?: string | null
  qualityProfileId?: number
  seriesType?: SeriesTypes
  language?: Language
  seasonFolder?: boolean
  listType?: ImportListType
  listOrder?: number
  minRefreshInterval?: string
  tagExisting?: TagExistingType
}
type ImportListBulkResource = {
  ids?: number[] | null
  tags?: number[] | null
  applyTags?: ApplyTags
  enableAutomaticAdd?: boolean | null
  rootFolderPath?: string | null
  qualityProfileId?: number | null
  tagExisting?: TagExistingType
}
type ListSyncLevelType = 'disabled' | 'logOnly' | 'keepAndUnmonitor' | 'keepAndTag'
type ImportListConfigResource = {
  id?: number
  listSyncLevel?: ListSyncLevelType
  listSyncTag?: number
}
type ImportListExclusionResource = { id?: number; tvdbId?: number; title?: string | null }
type ImportListExclusionResourcePagingResource = {
  page?: number
  pageSize?: number
  sortKey?: string | null
  sortDirection?: SortDirection
  totalRecords?: number
  records?: ImportListExclusionResource[] | null
}
type ImportListExclusionBulkResource = { ids?: number[] | null }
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
  seasonSearchMaximumSingleEpisodeAge?: number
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
  seasonSearchMaximumSingleEpisodeAge?: number | null
}
type IndexerConfigResource = {
  id?: number
  minimumAge?: number
  retention?: number
  maximumSize?: number
  rssSyncInterval?: number
}
type IndexerFlagResource = { id?: number; name?: string | null; nameLower?: string | null }
type LanguageResource = { id?: number; name?: string | null; nameLower?: string | null }
type LanguageProfileItemResource = { id?: number; language?: Language; allowed?: boolean }
type LanguageProfileResource = {
  id?: number
  name?: string | null
  upgradeAllowed?: boolean
  cutoff?: Language
  languages?: LanguageProfileItemResource[] | null
}
type LocalizationResource = { id?: number; strings?: { [key: string]: string | null } | null }
type LocalizationLanguageResource = { identifier?: string | null }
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
type ImportRejectionResource = { reason?: string | null; type?: RejectionType }
type ManualImportResource = {
  id?: number
  path?: string | null
  relativePath?: string | null
  folderName?: string | null
  name?: string | null
  size?: bigint
  series?: SeriesResource
  seasonNumber?: number | null
  episodes?: EpisodeResource[] | null
  episodeFileId?: number | null
  releaseGroup?: string | null
  quality?: QualityModel
  languages?: Language[] | null
  qualityWeight?: number
  downloadId?: string | null
  customFormats?: CustomFormatResource[] | null
  customFormatScore?: number
  indexerFlags?: number
  releaseType?: ReleaseType
  rejections?: ImportRejectionResource[] | null
}
type ManualImportReprocessResource = {
  id?: number
  path?: string | null
  seriesId?: number
  seasonNumber?: number | null
  episodes?: EpisodeResource[] | null
  episodeIds?: number[] | null
  quality?: QualityModel
  languages?: Language[] | null
  releaseGroup?: string | null
  downloadId?: string | null
  customFormats?: CustomFormatResource[] | null
  customFormatScore?: number
  indexerFlags?: number
  releaseType?: ReleaseType
  rejections?: ImportRejectionResource[] | null
}
type ProperDownloadTypes = 'preferAndUpgrade' | 'doNotUpgrade' | 'doNotPrefer'
type FileDateType = 'none' | 'localAirDate' | 'utcAirDate'
type RescanAfterRefreshType = 'always' | 'afterManual' | 'never'
type EpisodeTitleRequiredType = 'always' | 'bulkSeasonReleases' | 'never'
type SeasonPackUpgradeType = 'all' | 'threshold' | 'any'
type MediaManagementConfigResource = {
  id?: number
  autoUnmonitorPreviouslyDownloadedEpisodes?: boolean
  recycleBin?: string | null
  recycleBinCleanupDays?: number
  downloadPropersAndRepacks?: ProperDownloadTypes
  createEmptySeriesFolders?: boolean
  deleteEmptyFolders?: boolean
  fileDate?: FileDateType
  rescanAfterRefresh?: RescanAfterRefreshType
  setPermissionsLinux?: boolean
  chmodFolder?: string | null
  chownGroup?: string | null
  episodeTitleRequired?: EpisodeTitleRequiredType
  skipFreeSpaceCheckWhenGrabbing?: boolean
  skipFreeSpaceCheckWhenImporting?: boolean
  minimumFreeSpaceWhenImporting?: number
  copyUsingHardlinks?: boolean
  useScriptImport?: boolean
  scriptImportPath?: string | null
  importExtraFiles?: boolean
  extraFileExtensions?: string | null
  enableMediaInfo?: boolean
  userRejectedExtensions?: string | null
  seasonPackUpgrade?: SeasonPackUpgradeType
  seasonPackUpgradeThreshold?: number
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
type NamingConfigResource = {
  id?: number
  renameEpisodes?: boolean
  replaceIllegalCharacters?: boolean
  colonReplacementFormat?: number
  customColonReplacementFormat?: string | null
  multiEpisodeStyle?: number
  standardEpisodeFormat?: string | null
  dailyEpisodeFormat?: string | null
  animeEpisodeFormat?: string | null
  seriesFolderFormat?: string | null
  seasonFolderFormat?: string | null
  specialsFolderFormat?: string | null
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
  onDownload?: boolean
  onUpgrade?: boolean
  onImportComplete?: boolean
  onRename?: boolean
  onSeriesAdd?: boolean
  onSeriesDelete?: boolean
  onEpisodeFileDelete?: boolean
  onEpisodeFileDeleteForUpgrade?: boolean
  onHealthIssue?: boolean
  includeHealthWarnings?: boolean
  onHealthRestored?: boolean
  onApplicationUpdate?: boolean
  onManualInteractionRequired?: boolean
  supportsOnGrab?: boolean
  supportsOnDownload?: boolean
  supportsOnUpgrade?: boolean
  supportsOnImportComplete?: boolean
  supportsOnRename?: boolean
  supportsOnSeriesAdd?: boolean
  supportsOnSeriesDelete?: boolean
  supportsOnEpisodeFileDelete?: boolean
  supportsOnEpisodeFileDeleteForUpgrade?: boolean
  supportsOnHealthIssue?: boolean
  supportsOnHealthRestored?: boolean
  supportsOnApplicationUpdate?: boolean
  supportsOnManualInteractionRequired?: boolean
  testCommand?: string | null
}
type SeriesTitleInfo = {
  title?: string | null
  titleWithoutYear?: string | null
  year?: number
  allTitles?: string[] | null
}
type ParsedEpisodeInfoResource = {
  releaseTitle?: string | null
  seriesTitle?: string | null
  seriesTitleInfo?: SeriesTitleInfo
  quality?: QualityModel
  seasonNumbers?: number[] | null
  seasonNumber?: number
  episodeNumbers?: number[] | null
  absoluteEpisodeNumbers?: number[] | null
  specialAbsoluteEpisodeNumbers?: number[] | null
  airDate?: string | null
  languages?: Language[] | null
  fullSeason?: boolean
  isPartialSeason?: boolean
  isMultiSeason?: boolean
  isSeasonExtra?: boolean
  isSplitEpisode?: boolean
  isMiniSeries?: boolean
  special?: boolean
  releaseGroup?: string | null
  releaseHash?: string | null
  seasonPart?: number
  releaseTokens?: string | null
  dailyPart?: number | null
  isDaily?: boolean
  isAbsoluteNumbering?: boolean
  isPossibleSpecialEpisode?: boolean
  isPossibleSceneSeasonSpecial?: boolean
  releaseType?: ReleaseType
}
type ParseResource = {
  id?: number
  title?: string | null
  parsedEpisodeInfo?: ParsedEpisodeInfoResource
  series?: SeriesResource
  episodes?: EpisodeResource[] | null
  languages?: Language[] | null
  customFormats?: CustomFormatResource[] | null
  customFormatScore?: number
}
type PingResource = { status?: string | null }
type QualityDefinitionResource = {
  id?: number
  quality?: Quality
  title?: string | null
  weight?: number
  minSize?: number | null
  maxSize?: number | null
  preferredSize?: number | null
}
type QualityDefinitionLimitsResource = { min?: number; max?: number }
type QualityProfileQualityItemResource = {
  id?: number
  name?: string | null
  quality?: Quality
  items?: QualityProfileQualityItemResource[] | null
  allowed?: boolean
  minSize?: number | null
  maxSize?: number | null
  preferredSize?: number | null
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
  minUpgradeFormatScore?: number
  formatItems?: ProfileFormatItemResource[] | null
}
type QueueBulkResource = { ids?: number[] | null }
type QueueStatus =
  | 'unknown'
  | 'queued'
  | 'paused'
  | 'downloading'
  | 'completed'
  | 'failed'
  | 'warning'
  | 'delay'
  | 'downloadClientUnavailable'
  | 'fallback'
type TrackedDownloadStatus = 'ok' | 'warning' | 'error'
type TrackedDownloadState =
  | 'downloading'
  | 'importBlocked'
  | 'importPending'
  | 'importing'
  | 'imported'
  | 'failedPending'
  | 'failed'
  | 'ignored'
type TrackedDownloadStatusMessage = { title?: string | null; messages?: string[] | null }
type QueueResource = {
  id?: number
  seriesId?: number | null
  episodeId?: number | null
  seasonNumber?: number | null
  series?: SeriesResource
  episode?: EpisodeResource
  languages?: Language[] | null
  quality?: QualityModel
  customFormats?: CustomFormatResource[] | null
  customFormatScore?: number
  size?: number
  title?: string | null
  estimatedCompletionTime?: string | null
  added?: string | null
  status?: QueueStatus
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
  episodeHasFile?: boolean
  sizeleft?: number
  timeleft?: string | null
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
type ReleaseEpisodeResource = {
  id?: number
  seasonNumber?: number
  episodeNumber?: number
  absoluteEpisodeNumber?: number | null
  title?: string | null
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
  fullSeason?: boolean
  sceneSource?: boolean
  seasonNumber?: number
  seasonNumbers?: number[] | null
  languages?: Language[] | null
  languageWeight?: number
  airDate?: string | null
  seriesTitle?: string | null
  episodeNumbers?: number[] | null
  absoluteEpisodeNumbers?: number[] | null
  mappedSeasonNumber?: number | null
  mappedEpisodeNumbers?: number[] | null
  mappedAbsoluteEpisodeNumbers?: number[] | null
  mappedSeriesId?: number | null
  mappedEpisodeInfo?: ReleaseEpisodeResource[] | null
  approved?: boolean
  temporarilyRejected?: boolean
  rejected?: boolean
  tvdbId?: number
  tvRageId?: number
  imdbId?: string | null
  tmdbId?: number
  rejections?: string[] | null
  publishDate?: string
  commentUrl?: string | null
  downloadUrl?: string | null
  infoUrl?: string | null
  episodeRequested?: boolean
  downloadAllowed?: boolean
  releaseWeight?: number
  customFormats?: CustomFormatResource[] | null
  customFormatScore?: number
  sceneMapping?: AlternateTitleResource
  magnetUrl?: string | null
  infoHash?: string | null
  seeders?: number | null
  leechers?: number | null
  protocol?: DownloadProtocol
  indexerFlags?: number
  isDaily?: boolean
  isAbsoluteNumbering?: boolean
  isPossibleSpecialEpisode?: boolean
  special?: boolean
  seriesId?: number | null
  episodeId?: number | null
  episodeIds?: number[] | null
  downloadClientId?: number | null
  downloadClient?: string | null
  shouldOverride?: boolean | null
}
type ReleaseProfileResource = {
  id?: number
  name?: string | null
  enabled?: boolean
  required?: any
  ignored?: any
  airDateRestriction?: boolean
  airDateGracePeriod?: number
  allowSeasonPackWithoutAllEpisodesAired?: boolean
  indexerId?: number
  tags?: number[] | null
  excludedTags?: number[] | null
}
type RemotePathMappingResource = {
  id?: number
  host?: string | null
  remotePath?: string | null
  localPath?: string | null
}
type RenameEpisodeResource = {
  id?: number
  seriesId?: number
  seasonNumber?: number
  episodeNumbers?: number[] | null
  episodeFileId?: number
  existingPath?: string | null
  newPath?: string | null
}
type UnmappedFolder = { name?: string | null; path?: string | null; relativePath?: string | null }
type RootFolderResource = {
  id?: number
  path?: string | null
  accessible?: boolean
  freeSpace?: bigint | null
  totalSpace?: bigint | null
  unmappedFolders?: UnmappedFolder[] | null
}
type SeasonPassSeriesResource = {
  id?: number
  monitored?: boolean | null
  seasons?: SeasonResource[] | null
}
type MonitoringOptions = {
  ignoreEpisodesWithFiles?: boolean
  ignoreEpisodesWithoutFiles?: boolean
  monitor?: MonitorTypes
}
type SeasonPassResource = {
  series?: SeasonPassSeriesResource[] | null
  monitoringOptions?: MonitoringOptions
}
type SeriesEditorResource = {
  seriesIds?: number[] | null
  monitored?: boolean | null
  monitorNewItems?: NewItemMonitorTypes
  qualityProfileId?: number | null
  language?: Language
  seriesType?: SeriesTypes
  seasonFolder?: boolean | null
  rootFolderPath?: string | null
  tags?: number[] | null
  applyTags?: ApplyTags
  moveFiles?: boolean
  deleteFiles?: boolean
  addImportListExclusion?: boolean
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
  isContainerized?: boolean
  mode?: RuntimeMode
  branch?: string | null
  authentication?: AuthenticationType
  sqliteVersion?: string | null
  migrationVersion?: number
  urlBase?: string | null
  runtimeVersion?: string | null
  runtimeName?: string | null
  startTime?: string
  packageVersion?: string | null
  packageAuthor?: string | null
  packageUpdateMechanism?: UpdateMechanism
  packageUpdateMechanismMessage?: string | null
  databaseVersion?: string | null
  databaseType?: DatabaseType
}
type TagResource = { id?: number; label?: string | null }
type TagDetailsResource = {
  id?: number
  label?: string | null
  delayProfileIds?: number[] | null
  importListIds?: number[] | null
  notificationIds?: number[] | null
  restrictionIds?: number[] | null
  excludedReleaseProfileIds?: number[] | null
  indexerIds?: number[] | null
  downloadClientIds?: number[] | null
  autoTagIds?: number[] | null
  seriesIds?: number[] | null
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
  timeZone?: string | null
  showRelativeDates?: boolean
  enableColorImpairedMode?: boolean
  theme?: string | null
  uiLanguage?: number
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
    '/login/sso': {
      $get: {
        input: { query: { returnUrl?: string; rememberMe?: string } }
        output: {}
        outputFormat: string
        status: 302
      }
    }
  } & {
    '/login': {
      $post:
        | {
            input: { query: { returnUrl?: string } } & {
              form: { username?: string; password?: string; rememberMe?: boolean }
            }
            output: {}
            outputFormat: string
            status: 302
          }
        | {
            input: { query: { returnUrl?: string } } & {
              form: { username?: string; password?: string; rememberMe?: boolean }
            }
            output: ProblemDetails
            outputFormat: 'json'
            status: 401
          }
      $get: { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/reset-password/request': {
      $post: { input: {}; output: {}; outputFormat: string; status: 302 }
    }
  } & {
    '/reset-password': {
      $post: {
        input: {
          form: {
            token?: string
            username?: string
            password?: string
            passwordConfirmation?: string
          }
        }
        output: {}
        outputFormat: string
        status: 302
      }
    }
  } & { '/logout': { $get: { input: {}; output: {}; outputFormat: string; status: 302 } } } & {
    '/logout/backchannel': {
      $post:
        | {
            input: { form: { logout_token?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { form: { logout_token?: string } }
            output: ProblemDetails
            outputFormat: 'text'
            status: 400
          }
        | {
            input: { form: { logout_token?: string } }
            output: ProblemDetails
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { form: { logout_token?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/api/v3/autotagging': {
      $post:
        | {
            input: { json: AutoTaggingResource }
            output: AutoTaggingResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { json: AutoTaggingResource }
            output: AutoTaggingResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: AutoTaggingResource }; output: {}; outputFormat: string; status: 200 }
      $get: { input: {}; output: AutoTaggingResource[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v3/autotagging/:id': {
      $put:
        | {
            input: { param: { id: string } } & { json: AutoTaggingResource }
            output: AutoTaggingResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: AutoTaggingResource }
            output: AutoTaggingResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: AutoTaggingResource }
            output: {}
            outputFormat: string
            status: 200
          }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
      $get:
        | {
            input: { param: { id: unknown } }
            output: AutoTaggingResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/v3/autotagging/schema': {
      $get: { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v3/system/backup': {
      $get:
        | { input: {}; output: BackupResource[]; outputFormat: 'text'; status: 200 }
        | { input: {}; output: BackupResource[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v3/system/backup/:id': {
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v3/system/backup/restore/:id': {
      $post: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v3/system/backup/restore/upload': {
      $post: { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v3/blocklist': {
      $get: {
        input: {
          query: {
            page?: unknown
            pageSize?: unknown
            sortKey?: string
            sortDirection?: SortDirection
            seriesIds?: unknown
            protocols?: unknown
          }
        }
        output: BlocklistResourcePagingResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/blocklist/:id': {
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v3/blocklist/bulk': {
      $delete: {
        input: { json: BlocklistBulkResource }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v3/calendar': {
      $get: {
        input: {
          query: {
            start?: string
            end?: string
            unmonitored?: string
            includeSeries?: string
            includeEpisodeFile?: string
            includeEpisodeImages?: string
            tags?: string
          }
        }
        output: EpisodeResource[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/calendar/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: EpisodeResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/feed/v3/calendar/sonarr.ics': {
      $get: {
        input: {
          query: {
            pastDays?: unknown
            futureDays?: unknown
            tags?: string
            unmonitored?: string
            premieresOnly?: string
            asAllDay?: string
          }
        }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v3/command': {
      $post: {
        input: { json: CommandResource }
        output: CommandResource
        outputFormat: 'json'
        status: 200
      }
      $get: { input: {}; output: CommandResource[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v3/command/:id': {
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
      $get:
        | {
            input: { param: { id: unknown } }
            output: CommandResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/v3/customfilter': {
      $get: { input: {}; output: CustomFilterResource[]; outputFormat: 'json'; status: 200 }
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
    '/api/v3/customfilter/:id': {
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
      $get:
        | {
            input: { param: { id: unknown } }
            output: CustomFilterResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/v3/customformat': {
      $get: { input: {}; output: CustomFormatResource[]; outputFormat: 'json'; status: 200 }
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
    }
  } & {
    '/api/v3/customformat/:id': {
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
      $get:
        | {
            input: { param: { id: unknown } }
            output: CustomFormatResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/v3/customformat/bulk': {
      $put: {
        input: { json: CustomFormatBulkResource }
        output: CustomFormatResource
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { json: CustomFormatBulkResource }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v3/customformat/schema': {
      $get: {
        input: {}
        output: CustomFormatSpecificationSchema[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/wanted/cutoff': {
      $get: {
        input: {
          query: {
            page?: unknown
            pageSize?: unknown
            sortKey?: string
            sortDirection?: SortDirection
            includeSeries?: string
            includeEpisodeFile?: string
            includeImages?: string
            monitored?: string
          }
        }
        output: EpisodeResourcePagingResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/wanted/cutoff/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: EpisodeResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/v3/delayprofile': {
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
      $get: { input: {}; output: DelayProfileResource[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v3/delayprofile/:id': {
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
      $get:
        | {
            input: { param: { id: unknown } }
            output: DelayProfileResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/v3/delayprofile/reorder/:id': {
      $put:
        | {
            input: { param: { id: unknown } } & { query: { after?: unknown } }
            output: DelayProfileResource[]
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { query: { after?: unknown } }
            output: DelayProfileResource[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { query: { after?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/api/v3/diskspace': {
      $get: { input: {}; output: DiskSpaceResource[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v3/downloadclient': {
      $get: { input: {}; output: DownloadClientResource[]; outputFormat: 'json'; status: 200 }
      $post: {
        input: { query: { forceSave?: string } } & { json: DownloadClientResource }
        output: DownloadClientResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/downloadclient/:id': {
      $put: {
        input: { param: { id: unknown } } & { query: { forceSave?: string } } & {
          json: DownloadClientResource
        }
        output: DownloadClientResource
        outputFormat: 'json'
        status: 200
      }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
      $get:
        | {
            input: { param: { id: unknown } }
            output: DownloadClientResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/v3/downloadclient/bulk': {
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
    '/api/v3/downloadclient/schema': {
      $get: { input: {}; output: DownloadClientResource[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v3/downloadclient/test': {
      $post: {
        input: { query: { forceTest?: string } } & { json: DownloadClientResource }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v3/downloadclient/testall': {
      $post: { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v3/downloadclient/action/:name': {
      $post: {
        input: { param: { name: string } } & { json: DownloadClientResource }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v3/config/downloadclient': {
      $get: { input: {}; output: DownloadClientConfigResource; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v3/config/downloadclient/:id': {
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
      $get:
        | {
            input: { param: { id: unknown } }
            output: DownloadClientConfigResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/v3/episode': {
      $get: {
        input: {
          query: {
            seriesId?: unknown
            seasonNumber?: unknown
            episodeIds?: unknown
            episodeFileId?: unknown
            includeSeries?: string
            includeEpisodeFile?: string
            includeImages?: string
          }
        }
        output: EpisodeResource[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/episode/:id': {
      $put:
        | {
            input: { param: { id: unknown } } & { json: EpisodeResource }
            output: EpisodeResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { json: EpisodeResource }
            output: EpisodeResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { json: EpisodeResource }
            output: {}
            outputFormat: string
            status: 200
          }
      $get:
        | {
            input: { param: { id: unknown } }
            output: EpisodeResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/v3/episode/monitor': {
      $put: {
        input: { query: { includeImages?: string } } & { json: EpisodesMonitoredResource }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v3/episodefile': {
      $get: {
        input: { query: { seriesId?: unknown; episodeFileIds?: unknown } }
        output: EpisodeFileResource[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/episodefile/:id': {
      $put:
        | {
            input: { param: { id: string } } & { json: EpisodeFileResource }
            output: EpisodeFileResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: EpisodeFileResource }
            output: EpisodeFileResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: EpisodeFileResource }
            output: {}
            outputFormat: string
            status: 200
          }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
      $get:
        | {
            input: { param: { id: unknown } }
            output: EpisodeFileResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/v3/episodefile/editor': {
      $put: {
        input: { json: EpisodeFileListResource }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v3/episodefile/bulk': {
      $delete: {
        input: { json: EpisodeFileListResource }
        output: {}
        outputFormat: string
        status: 200
      }
      $put: {
        input: { json: EpisodeFileResource[] }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v3/filesystem': {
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
    '/api/v3/filesystem/type': {
      $get: { input: { query: { path?: string } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v3/filesystem/mediafiles': {
      $get: { input: { query: { path?: string } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v3/health': {
      $get: { input: {}; output: HealthResource[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v3/history': {
      $get: {
        input: {
          query: {
            page?: unknown
            pageSize?: unknown
            sortKey?: string
            sortDirection?: SortDirection
            includeSeries?: string
            includeEpisode?: string
            eventType?: unknown
            episodeId?: unknown
            downloadId?: string
            seriesIds?: unknown
            languages?: unknown
            quality?: unknown
          }
        }
        output: HistoryResourcePagingResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/history/since': {
      $get: {
        input: {
          query: {
            date?: string
            eventType?: EpisodeHistoryEventType
            includeSeries?: string
            includeEpisode?: string
          }
        }
        output: HistoryResource[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/history/series': {
      $get: {
        input: {
          query: {
            seriesId?: unknown
            seasonNumber?: unknown
            eventType?: EpisodeHistoryEventType
            includeSeries?: string
            includeEpisode?: string
          }
        }
        output: HistoryResource[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/history/failed/:id': {
      $post: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v3/config/host': {
      $get:
        | { input: {}; output: HostConfigResource; outputFormat: 'text'; status: 200 }
        | { input: {}; output: HostConfigResource; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v3/config/host/:id': {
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
      $get:
        | {
            input: { param: { id: unknown } }
            output: HostConfigResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/v3/importlist': {
      $get: { input: {}; output: ImportListResource[]; outputFormat: 'json'; status: 200 }
      $post: {
        input: { query: { forceSave?: string } } & { json: ImportListResource }
        output: ImportListResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/importlist/:id': {
      $put: {
        input: { param: { id: unknown } } & { query: { forceSave?: string } } & {
          json: ImportListResource
        }
        output: ImportListResource
        outputFormat: 'json'
        status: 200
      }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
      $get:
        | {
            input: { param: { id: unknown } }
            output: ImportListResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/v3/importlist/bulk': {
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
    '/api/v3/importlist/schema': {
      $get: { input: {}; output: ImportListResource[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v3/importlist/test': {
      $post: {
        input: { query: { forceTest?: string } } & { json: ImportListResource }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v3/importlist/testall': {
      $post: { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v3/importlist/action/:name': {
      $post: {
        input: { param: { name: string } } & { json: ImportListResource }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v3/config/importlist': {
      $get: { input: {}; output: ImportListConfigResource; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v3/config/importlist/:id': {
      $put:
        | {
            input: { param: { id: string } } & { json: ImportListConfigResource }
            output: ImportListConfigResource
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: ImportListConfigResource }
            output: ImportListConfigResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: ImportListConfigResource }
            output: {}
            outputFormat: string
            status: 200
          }
      $get:
        | {
            input: { param: { id: unknown } }
            output: ImportListConfigResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/v3/importlistexclusion': {
      $get: { input: {}; output: ImportListExclusionResource[]; outputFormat: 'json'; status: 200 }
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
    '/api/v3/importlistexclusion/paged': {
      $get: {
        input: {
          query: {
            page?: unknown
            pageSize?: unknown
            sortKey?: string
            sortDirection?: SortDirection
          }
        }
        output: ImportListExclusionResourcePagingResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/importlistexclusion/:id': {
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
      $get:
        | {
            input: { param: { id: unknown } }
            output: ImportListExclusionResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/v3/importlistexclusion/bulk': {
      $delete: {
        input: { json: ImportListExclusionBulkResource }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v3/indexer': {
      $get: { input: {}; output: IndexerResource[]; outputFormat: 'json'; status: 200 }
      $post: {
        input: { query: { forceSave?: string } } & { json: IndexerResource }
        output: IndexerResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/indexer/:id': {
      $put: {
        input: { param: { id: unknown } } & { query: { forceSave?: string } } & {
          json: IndexerResource
        }
        output: IndexerResource
        outputFormat: 'json'
        status: 200
      }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
      $get:
        | {
            input: { param: { id: unknown } }
            output: IndexerResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/v3/indexer/bulk': {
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
    '/api/v3/indexer/schema': {
      $get: { input: {}; output: IndexerResource[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v3/indexer/test': {
      $post: {
        input: { query: { forceTest?: string } } & { json: IndexerResource }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v3/indexer/testall': {
      $post: { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v3/indexer/action/:name': {
      $post: {
        input: { param: { name: string } } & { json: IndexerResource }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v3/config/indexer': {
      $get: { input: {}; output: IndexerConfigResource; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v3/config/indexer/:id': {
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
      $get:
        | {
            input: { param: { id: unknown } }
            output: IndexerConfigResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/v3/indexerflag': {
      $get:
        | { input: {}; output: IndexerFlagResource[]; outputFormat: 'text'; status: 200 }
        | { input: {}; output: IndexerFlagResource[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v3/language': {
      $get:
        | { input: {}; output: LanguageResource[]; outputFormat: 'text'; status: 200 }
        | { input: {}; output: LanguageResource[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v3/language/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: LanguageResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/v3/languageprofile': {
      $post: {
        input: { json: LanguageProfileResource }
        output: LanguageProfileResource
        outputFormat: 'json'
        status: 200
      }
      $get: { input: {}; output: LanguageProfileResource[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v3/languageprofile/:id': {
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
      $put: {
        input: { param: { id: string } } & { json: LanguageProfileResource }
        output: LanguageProfileResource
        outputFormat: 'json'
        status: 200
      }
      $get:
        | {
            input: { param: { id: unknown } }
            output: LanguageProfileResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/v3/languageprofile/schema': {
      $get: { input: {}; output: LanguageProfileResource; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v3/localization': {
      $get: { input: {}; output: LocalizationResource; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v3/localization/language': {
      $get: { input: {}; output: LocalizationLanguageResource; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v3/localization/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: LocalizationResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/v3/log': {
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
    '/api/v3/log/file': {
      $get: { input: {}; output: LogFileResource[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v3/log/file/:filename': {
      $get: {
        input: { param: { filename: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v3/manualimport': {
      $get: {
        input: {
          query: {
            folder?: string
            downloadId?: string
            seriesId?: unknown
            seasonNumber?: unknown
            filterExistingFiles?: string
          }
        }
        output: ManualImportResource[]
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { json: ManualImportReprocessResource[] }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v3/mediacover/:seriesId/:filename': {
      $get: {
        input: { param: { seriesId: unknown; filename: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v3/config/mediamanagement': {
      $get: { input: {}; output: MediaManagementConfigResource; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v3/config/mediamanagement/:id': {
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
      $get:
        | {
            input: { param: { id: unknown } }
            output: MediaManagementConfigResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/v3/metadata': {
      $get: { input: {}; output: MetadataResource[]; outputFormat: 'json'; status: 200 }
      $post: {
        input: { query: { forceSave?: string } } & { json: MetadataResource }
        output: MetadataResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/metadata/:id': {
      $put: {
        input: { param: { id: unknown } } & { query: { forceSave?: string } } & {
          json: MetadataResource
        }
        output: MetadataResource
        outputFormat: 'json'
        status: 200
      }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
      $get:
        | {
            input: { param: { id: unknown } }
            output: MetadataResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/v3/metadata/schema': {
      $get: { input: {}; output: MetadataResource[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v3/metadata/test': {
      $post: {
        input: { query: { forceTest?: string } } & { json: MetadataResource }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v3/metadata/testall': {
      $post: { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v3/metadata/action/:name': {
      $post: {
        input: { param: { name: string } } & { json: MetadataResource }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v3/wanted/missing': {
      $get: {
        input: {
          query: {
            page?: unknown
            pageSize?: unknown
            sortKey?: string
            sortDirection?: SortDirection
            includeSeries?: string
            includeImages?: string
            monitored?: string
          }
        }
        output: EpisodeResourcePagingResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/wanted/missing/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: EpisodeResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/v3/config/naming': {
      $get:
        | { input: {}; output: NamingConfigResource; outputFormat: 'text'; status: 200 }
        | { input: {}; output: NamingConfigResource; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v3/config/naming/:id': {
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
      $get:
        | {
            input: { param: { id: unknown } }
            output: NamingConfigResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/v3/config/naming/examples': {
      $get: {
        input: {
          query: {
            renameEpisodes?: string
            replaceIllegalCharacters?: string
            colonReplacementFormat?: unknown
            customColonReplacementFormat?: string
            multiEpisodeStyle?: unknown
            standardEpisodeFormat?: string
            dailyEpisodeFormat?: string
            animeEpisodeFormat?: string
            seriesFolderFormat?: string
            seasonFolderFormat?: string
            specialsFolderFormat?: string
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
    '/api/v3/notification': {
      $get: { input: {}; output: NotificationResource[]; outputFormat: 'json'; status: 200 }
      $post: {
        input: { query: { forceSave?: string } } & { json: NotificationResource }
        output: NotificationResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/notification/:id': {
      $put: {
        input: { param: { id: unknown } } & { query: { forceSave?: string } } & {
          json: NotificationResource
        }
        output: NotificationResource
        outputFormat: 'json'
        status: 200
      }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
      $get:
        | {
            input: { param: { id: unknown } }
            output: NotificationResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/v3/notification/schema': {
      $get: { input: {}; output: NotificationResource[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v3/notification/test': {
      $post: {
        input: { query: { forceTest?: string } } & { json: NotificationResource }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v3/notification/testall': {
      $post: { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v3/notification/action/:name': {
      $post: {
        input: { param: { name: string } } & { json: NotificationResource }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v3/parse': {
      $get: {
        input: { query: { title?: string; path?: string } }
        output: ParseResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/ping': {
      $get:
        | { input: {}; output: PingResource; outputFormat: 'json'; status: 200 }
        | { input: {}; output: PingResource; outputFormat: 'json'; status: 500 }
      $head:
        | { input: {}; output: PingResource; outputFormat: 'json'; status: 200 }
        | { input: {}; output: PingResource; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/api/v3/qualitydefinition/:id': {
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
      $get:
        | {
            input: { param: { id: unknown } }
            output: QualityDefinitionResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/v3/qualitydefinition': {
      $get:
        | { input: {}; output: QualityDefinitionResource[]; outputFormat: 'text'; status: 200 }
        | { input: {}; output: QualityDefinitionResource[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v3/qualitydefinition/update': {
      $put: {
        input: { json: QualityDefinitionResource[] }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v3/qualitydefinition/limits': {
      $get:
        | { input: {}; output: QualityDefinitionLimitsResource; outputFormat: 'text'; status: 200 }
        | { input: {}; output: QualityDefinitionLimitsResource; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v3/qualityprofile': {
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
      $get: { input: {}; output: QualityProfileResource[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v3/qualityprofile/:id': {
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
      $get:
        | {
            input: { param: { id: unknown } }
            output: QualityProfileResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/v3/qualityprofile/schema': {
      $get:
        | { input: {}; output: QualityProfileResource; outputFormat: 'text'; status: 200 }
        | { input: {}; output: QualityProfileResource; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v3/queue/:id': {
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
    '/api/v3/queue/bulk': {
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
    '/api/v3/queue': {
      $get: {
        input: {
          query: {
            page?: unknown
            pageSize?: unknown
            sortKey?: string
            sortDirection?: SortDirection
            includeUnknownSeriesItems?: string
            includeSeries?: string
            includeEpisode?: string
            seriesIds?: unknown
            protocol?: DownloadProtocol
            languages?: unknown
            quality?: unknown
            status?: unknown
          }
        }
        output: QueueResourcePagingResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/queue/grab/:id': {
      $post: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v3/queue/grab/bulk': {
      $post: { input: { json: QueueBulkResource }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v3/queue/details': {
      $get: {
        input: {
          query: {
            seriesId?: unknown
            episodeIds?: unknown
            includeSeries?: string
            includeEpisode?: string
          }
        }
        output: QueueResource[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/queue/status': {
      $get: { input: {}; output: QueueStatusResource; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v3/release': {
      $post: { input: { json: ReleaseResource }; output: {}; outputFormat: string; status: 200 }
      $get: {
        input: { query: { seriesId?: unknown; episodeId?: unknown; seasonNumber?: unknown } }
        output: ReleaseResource[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/releaseprofile': {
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
      $get:
        | { input: {}; output: ReleaseProfileResource[]; outputFormat: 'text'; status: 200 }
        | { input: {}; output: ReleaseProfileResource[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v3/releaseprofile/:id': {
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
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
      $get:
        | {
            input: { param: { id: unknown } }
            output: ReleaseProfileResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/v3/release/push': {
      $post:
        | {
            input: { json: ReleaseResource }
            output: ReleaseResource[]
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { json: ReleaseResource }
            output: ReleaseResource[]
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: ReleaseResource }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v3/remotepathmapping': {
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
    '/api/v3/remotepathmapping/:id': {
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
      $get:
        | {
            input: { param: { id: unknown } }
            output: RemotePathMappingResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/v3/rename': {
      $get: {
        input: { query: { seriesId?: unknown; seasonNumber?: unknown } }
        output: RenameEpisodeResource[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/rename/bulk': {
      $get: {
        input: { query: { seriesIds?: unknown } }
        output: RenameEpisodeResource[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/rootfolder': {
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
      $get: { input: {}; output: RootFolderResource[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v3/rootfolder/:id': {
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
      $get:
        | {
            input: { param: { id: unknown } }
            output: RootFolderResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/v3/seasonpass': {
      $post: { input: { json: SeasonPassResource }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v3/series': {
      $get: {
        input: { query: { tvdbId?: unknown; includeSeasonImages?: string } }
        output: SeriesResource[]
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { json: SeriesResource }
        output: SeriesResource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/series/:id': {
      $get: {
        input: { param: { id: unknown } } & { query: { includeSeasonImages?: string } }
        output: SeriesResource
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { id: string } } & { query: { moveFiles?: string } } & {
          json: SeriesResource
        }
        output: SeriesResource
        outputFormat: 'json'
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
    }
  } & {
    '/api/v3/series/editor': {
      $put: { input: { json: SeriesEditorResource }; output: {}; outputFormat: string; status: 200 }
      $delete: {
        input: { json: SeriesEditorResource }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v3/series/:id/folder': {
      $get: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v3/series/import': {
      $post: { input: { json: SeriesResource[] }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v3/series/lookup': {
      $get:
        | {
            input: { query: { term?: string; language?: unknown } }
            output: SeriesResource[]
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { query: { term?: string; language?: unknown } }
            output: SeriesResource[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { term?: string; language?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & { '/loggedout': { $get: { input: {}; output: {}; outputFormat: string; status: 200 } } } & {
    '/content/:path': {
      $get: { input: { param: { path: string } }; output: {}; outputFormat: string; status: 200 }
    }
  } & { '/': { $get: { input: {}; output: {}; outputFormat: string; status: 200 } } } & {
    '/:path': {
      $get: { input: { param: { path: string } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v3/system/status': {
      $get: { input: {}; output: SystemResource; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v3/system/routes': { $get: { input: {}; output: {}; outputFormat: string; status: 200 } }
  } & {
    '/api/v3/system/routes/duplicate': {
      $get: { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v3/system/shutdown': {
      $post: { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v3/system/restart': {
      $post: { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v3/tag': {
      $get: { input: {}; output: TagResource[]; outputFormat: 'json'; status: 200 }
      $post:
        | { input: { json: TagResource }; output: TagResource; outputFormat: 'text'; status: 200 }
        | { input: { json: TagResource }; output: TagResource; outputFormat: 'json'; status: 200 }
        | { input: { json: TagResource }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v3/tag/:id': {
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
      $get:
        | {
            input: { param: { id: unknown } }
            output: TagResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/v3/tag/detail': {
      $get: { input: {}; output: TagDetailsResource[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v3/tag/detail/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: TagDetailsResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/v3/system/task': {
      $get:
        | { input: {}; output: TaskResource[]; outputFormat: 'text'; status: 200 }
        | { input: {}; output: TaskResource[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/v3/system/task/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: TaskResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/v3/config/ui/:id': {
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
      $get:
        | {
            input: { param: { id: unknown } }
            output: UiConfigResource
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/v3/config/ui': {
      $get: { input: {}; output: UiConfigResource; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v3/update': {
      $get: { input: {}; output: UpdateResource[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v3/log/file/update': {
      $get: { input: {}; output: LogFileResource[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v3/log/file/update/:filename': {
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
