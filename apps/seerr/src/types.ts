type MainSettings = {
  apiKey?: string
  appLanguage?: string
  applicationTitle?: string
  applicationUrl?: string
  hideAvailable?: boolean
  hideRequested?: boolean
  partialRequestsEnabled?: boolean
  localLogin?: boolean
  mediaServerType?: number
  newPlexLogin?: boolean
  defaultPermissions?: number
  enableSpecialEpisodes?: boolean
  versionCheck?: boolean
}
type NetworkSettings = {
  csrfProtection?: boolean
  forceIpv4First?: boolean
  trustProxy?: boolean
  proxy?: {
    enabled?: boolean
    hostname?: string
    port?: number
    useSsl?: boolean
    user?: string
    password?: string
    bypassFilter?: string
    bypassLocalAddresses?: boolean
  }
  dnsCache?: { enabled?: boolean; forceMinTtl?: number; forceMaxTtl?: number }
}
type JellyfinLibrary = { id: string; name: string; enabled: boolean }
type JellyfinSettings = {
  name?: string
  hostname?: string
  externalHostname?: string
  jellyfinForgotPasswordUrl?: string
  adminUser?: string
  adminPass?: string
  libraries?: JellyfinLibrary[]
  serverID?: string
}
type PlexLibrary = { id: string; name: string; enabled: boolean }
type PlexSettings = {
  name: string
  machineId: string
  ip: string
  port: number
  useSsl?: boolean | null
  libraries?: PlexLibrary[]
  webAppUrl?: string | null
}
type PlexConnection = {
  protocol: string
  address: string
  port: number
  uri: string
  local: boolean
  status?: number
  message?: string
}
type PlexDevice = {
  name: string
  product: string
  productVersion: string
  platform: string
  platformVersion?: string
  device: string
  clientIdentifier: string
  createdAt: string
  lastSeenAt: string
  provides: string[]
  owned: boolean
  ownerID?: string
  home?: boolean
  sourceTitle?: string
  accessToken?: string
  publicAddress?: string
  httpsRequired?: boolean
  synced?: boolean
  relay?: boolean
  dnsRebindingProtection?: boolean
  natLoopbackSupported?: boolean
  publicAddressMatches?: boolean
  presence?: boolean
  connection: PlexConnection[]
}
type MetadataSettings = { settings?: { tv?: 'tvdb' | 'tmdb'; anime?: 'tvdb' | 'tmdb' } }
type TautulliSettings = {
  hostname?: string | null
  port?: number | null
  useSsl?: boolean | null
  apiKey?: string | null
  externalUrl?: string | null
}
type RadarrSettings = {
  id?: number
  name: string
  hostname: string
  port: number
  apiKey: string
  useSsl: boolean
  baseUrl?: string
  activeProfileId: number
  activeProfileName: string
  activeDirectory: string
  is4k: boolean
  minimumAvailability: string
  isDefault: boolean
  externalUrl?: string
  syncEnabled?: boolean
  preventSearch?: boolean
}
type ServiceProfile = { id?: number; name?: string }
type SonarrSettings = {
  id?: number
  name: string
  hostname: string
  port: number
  apiKey: string
  useSsl: boolean
  baseUrl?: string
  activeProfileId: number
  activeProfileName: string
  activeDirectory: string
  activeLanguageProfileId?: number
  activeAnimeProfileId?: number | null
  activeAnimeLanguageProfileId?: number | null
  activeAnimeProfileName?: string | null
  activeAnimeDirectory?: string | null
  is4k: boolean
  enableSeasonFolders: boolean
  isDefault: boolean
  externalUrl?: string
  syncEnabled?: boolean
  preventSearch?: boolean
}
type PublicSettings = { initialized: boolean; plexClientIdentifier: string }
type Job = {
  id?: string
  type?: 'process' | 'command'
  interval?: 'short' | 'long' | 'fixed'
  name?: string
  nextExecutionTime?: string
  running?: boolean
}
type NotificationEmailSettings = {
  enabled?: boolean
  types?: number
  options?: {
    emailFrom?: string
    senderName?: string
    smtpHost?: string
    smtpPort?: number
    secure?: boolean
    ignoreTls?: boolean
    requireTls?: boolean
    authUser?: string | null
    authPass?: string | null
    allowSelfSigned?: boolean
  }
}
type DiscordSettings = {
  enabled?: boolean
  types?: number
  options?: {
    botUsername?: string
    botAvatarUrl?: string
    webhookUrl?: string
    webhookRoleId?: string
    enableMentions?: boolean
  }
}
type PushbulletSettings = {
  enabled?: boolean
  types?: number
  options?: { accessToken?: string; channelTag?: string | null }
}
type PushoverSettings = {
  enabled?: boolean
  types?: number
  options?: { accessToken?: string; userToken?: string; sound?: string }
}
type GotifySettings = {
  enabled?: boolean
  types?: number
  options?: { url?: string; token?: string }
}
type NtfySettings = {
  enabled?: boolean
  types?: number
  options?: {
    url?: string
    topic?: string
    tags?: string
    authMethodUsernamePassword?: boolean
    username?: string
    password?: string
    authMethodToken?: boolean
    token?: string
    priority?: number
    locale?: string
  }
}
type SlackSettings = { enabled?: boolean; types?: number; options?: { webhookUrl?: string } }
type TelegramSettings = {
  enabled?: boolean
  types?: number
  options?: {
    botUsername?: string
    botAPI?: string
    chatId?: string
    messageThreadId?: string
    sendSilently?: boolean
  }
}
type WebPushSettings = { enabled?: boolean; types?: number }
type WebhookSettings = {
  enabled?: boolean
  types?: number
  options?: {
    webhookUrl?: string
    authHeader?: string
    jsonPayload?: string
    supportVariables?: boolean
  }
}
type DiscoverSlider = {
  id?: number
  type: number
  title: string | null
  isBuiltIn?: boolean
  enabled: boolean
  data: string | null
}
type User = {
  id: number
  email: string
  username?: string
  plexUsername?: string
  plexToken?: string
  jellyfinAuthToken?: string
  userType?: number
  permissions?: number
  avatar?: string
  createdAt: string
  updatedAt: string
  requestCount?: number
}
type PageInfo = { page?: number; pages?: number; results?: number }
type MediaInfo = {
  id?: number
  tmdbId?: number
  tvdbId?: number | null
  status?: number
  requests?: MediaRequest[]
  createdAt?: string
  updatedAt?: string
}
type MediaRequest = {
  id: number
  status: number
  media?: MediaInfo
  createdAt?: string
  updatedAt?: string
  requestedBy?: User
  modifiedBy?: User | (string | null)
  is4k?: boolean
  serverId?: number
  profileId?: number
  rootFolder?: string
  ignoreQuota?: boolean
}
type Blocklist = { tmdbId?: number; title?: string; media?: MediaInfo; userId?: number }
type WatchlistRequest = {
  tmdbId: number
  mediaType: 'movie' | 'tv'
  ratingKey?: string
  title?: string
}
type Watchlist = {
  id?: number
  tmdbId?: number
  ratingKey?: string
  type?: string
  title?: string
  media?: MediaInfo
  createdAt?: string
  updatedAt?: string
  requestedBy?: User
}
type UserSettings = {
  username?: string | null
  email?: string
  locale?: string | null
  discoverRegion?: string | null
  streamingRegion?: string | null
  originalLanguage?: string | null
  movieQuotaLimit?: number | null
  movieQuotaDays?: number | null
  tvQuotaLimit?: number | null
  tvQuotaDays?: number | null
  globalMovieQuotaDays?: number | null
  globalMovieQuotaLimit?: number | null
  globalTvQuotaLimit?: number | null
  globalTvQuotaDays?: number | null
  watchlistSyncMovies?: boolean | null
  watchlistSyncTv?: boolean | null
}
type NotificationAgentTypes = {
  discord?: number
  email?: number
  pushbullet?: number
  pushover?: number
  slack?: number
  telegram?: number
  webhook?: number
  webpush?: number
}
type UserSettingsNotifications = {
  notificationTypes?: NotificationAgentTypes
  emailEnabled?: boolean
  pgpKey?: string | null
  discordEnabled?: boolean
  discordEnabledTypes?: number | null
  discordIds?: string[] | null
  pushbulletAccessToken?: string | null
  pushoverApplicationToken?: string | null
  pushoverUserKey?: string | null
  pushoverSound?: string | null
  telegramEnabled?: boolean
  telegramBotUsername?: string | null
  telegramChatId?: string | null
  telegramMessageThreadId?: string | null
  telegramSendSilently?: boolean | null
}
type MovieResult = {
  id: number
  mediaType: string
  popularity?: number
  posterPath?: string
  backdropPath?: string
  voteCount?: number
  voteAverage?: number
  genreIds?: number[]
  overview?: string
  originalLanguage?: string
  title: string
  originalTitle?: string
  releaseDate?: string
  adult?: boolean
  video?: boolean
  mediaInfo?: MediaInfo
}
type TvResult = {
  id?: number
  mediaType?: string
  popularity?: number
  posterPath?: string
  backdropPath?: string
  voteCount?: number
  voteAverage?: number
  genreIds?: number[]
  overview?: string
  originalLanguage?: string
  name?: string
  originalName?: string
  originCountry?: string[]
  firstAirDate?: string
  mediaInfo?: MediaInfo
}
type PersonResult = {
  id?: number
  profilePath?: string
  adult?: boolean
  mediaType?: string
  knownFor?: (MovieResult | TvResult)[]
}
type Keyword = { id?: number; name?: string }
type Company = { id?: number; logo_path?: string | null; name?: string }
type Genre = { id?: number; name?: string }
type SpokenLanguage = { englishName?: string | null; iso_639_1?: string; name?: string }
type ProductionCompany = {
  id?: number
  logoPath?: string | null
  originCountry?: string
  name?: string
}
type Network = { id?: number; logoPath?: string | null; originCountry?: string; name?: string }
type RelatedVideo = {
  url?: string
  key?: string
  name?: string
  size?: number
  type?:
    | 'Clip'
    | 'Teaser'
    | 'Trailer'
    | 'Featurette'
    | 'Opening Credits'
    | 'Behind the Scenes'
    | 'Bloopers'
  site?: 'YouTube'
}
type Cast = {
  id?: number
  castId?: number
  character?: string
  creditId?: string
  gender?: number
  name?: string
  order?: number
  profilePath?: string | null
}
type Crew = {
  id?: number
  creditId?: string
  gender?: number
  name?: string
  job?: string
  department?: string
  profilePath?: string | null
}
type ExternalIds = {
  facebookId?: string | null
  freebaseId?: string | null
  freebaseMid?: string | null
  imdbId?: string | null
  instagramId?: string | null
  tvdbId?: number | null
  tvrageId?: number | null
  twitterId?: string | null
}
type WatchProviderDetails = {
  displayPriority?: number
  logoPath?: string
  id?: number
  name?: string
}
type WatchProviders = {
  iso_3166_1?: string
  link?: string
  buy?: WatchProviderDetails[]
  flatrate?: unknown
}[]
type MovieDetails = {
  id?: number
  imdbId?: string
  adult?: boolean
  backdropPath?: string
  posterPath?: string
  budget?: number
  genres?: Genre[]
  homepage?: string
  relatedVideos?: RelatedVideo[]
  originalLanguage?: string
  originalTitle?: string
  overview?: string
  popularity?: number
  productionCompanies?: ProductionCompany[]
  productionCountries?: { iso_3166_1?: string; name?: string }[]
  releaseDate?: string
  releases?: {
    results?: {
      iso_3166_1?: string
      rating?: string | null
      release_dates?: {
        certification?: string
        iso_639_1?: string | null
        note?: string | null
        release_date?: string
        type?: number
      }[]
    }[]
  }
  revenue?: number | null
  runtime?: number
  spokenLanguages?: SpokenLanguage[]
  status?: string
  tagline?: string
  title?: string
  video?: boolean
  voteAverage?: number
  voteCount?: number
  credits?: { cast?: Cast[]; crew?: Crew[] }
  collection?: { id?: number; name?: string; posterPath?: string; backdropPath?: string }
  externalIds?: ExternalIds
  mediaInfo?: MediaInfo
  watchProviders?: WatchProviders[]
}
type Episode = {
  id?: number
  name?: string
  airDate?: string | null
  episodeNumber?: number
  overview?: string
  productionCode?: string
  seasonNumber?: number
  showId?: number
  stillPath?: string | null
  voteAverage?: number
  voteCount?: number
}
type Season = {
  id?: number
  airDate?: string | null
  episodeCount?: number
  name?: string
  overview?: string
  posterPath?: string
  seasonNumber?: number
  episodes?: Episode[]
}
type TvDetails = {
  id?: number
  backdropPath?: string
  posterPath?: string
  contentRatings?: { results?: { iso_3166_1?: string; rating?: string }[] }
  createdBy?: { id?: number; name?: string; gender?: number; profilePath?: string | null }[]
  episodeRunTime?: number[]
  firstAirDate?: string
  genres?: Genre[]
  homepage?: string
  inProduction?: boolean
  languages?: string[]
  lastAirDate?: string
  lastEpisodeToAir?: Episode
  name?: string
  nextEpisodeToAir?: Episode
  networks?: ProductionCompany[]
  numberOfEpisodes?: number
  numberOfSeason?: number
  originCountry?: string[]
  originalLanguage?: string
  originalName?: string
  overview?: string
  popularity?: number
  productionCompanies?: ProductionCompany[]
  productionCountries?: { iso_3166_1?: string; name?: string }[]
  spokenLanguages?: SpokenLanguage[]
  seasons?: Season[]
  status?: string
  tagline?: string
  type?: string
  voteAverage?: number
  voteCount?: number
  credits?: { cast?: Cast[]; crew?: Crew[] }
  externalIds?: ExternalIds
  keywords?: Keyword[]
  mediaInfo?: MediaInfo
  watchProviders?: WatchProviders[]
}
type PersonDetails = {
  id?: number
  name?: string
  deathday?: string
  knownForDepartment?: string
  alsoKnownAs?: string[]
  gender?: string
  biography?: string
  popularity?: string
  placeOfBirth?: string
  profilePath?: string
  adult?: boolean
  imdbId?: string
  homepage?: string
}
type CreditCast = {
  id?: number
  originalLanguage?: string
  episodeCount?: number
  overview?: string
  originCountry?: string[]
  originalName?: string
  voteCount?: number
  name?: string
  mediaType?: string
  popularity?: number
  creditId?: string
  backdropPath?: string
  firstAirDate?: string
  voteAverage?: number
  genreIds?: number[]
  posterPath?: string
  originalTitle?: string
  video?: boolean
  title?: string
  adult?: boolean
  releaseDate?: string
  character?: string
  mediaInfo?: MediaInfo
}
type CreditCrew = {
  id?: number
  originalLanguage?: string
  episodeCount?: number
  overview?: string
  originCountry?: string[]
  originalName?: string
  voteCount?: number
  name?: string
  mediaType?: string
  popularity?: number
  creditId?: string
  backdropPath?: string
  firstAirDate?: string
  voteAverage?: number
  genreIds?: number[]
  posterPath?: string
  originalTitle?: string
  video?: boolean
  title?: string
  adult?: boolean
  releaseDate?: string
  department?: string
  job?: string
  mediaInfo?: MediaInfo
}
type Collection = {
  id?: number
  name?: string
  overview?: string
  posterPath?: string
  backdropPath?: string
  parts?: MovieResult[]
}
type SonarrSeries = {
  title?: string
  sortTitle?: string
  seasonCount?: number
  status?: string
  overview?: string
  network?: string
  airTime?: string
  images?: { coverType?: string; url?: string }[]
  remotePoster?: string
  seasons?: { seasonNumber?: number; monitored?: boolean }[]
  year?: number
  path?: string
  profileId?: number
  languageProfileId?: number
  seasonFolder?: boolean
  monitored?: boolean
  useSceneNumbering?: boolean
  runtime?: number
  tvdbId?: number
  tvRageId?: number
  tvMazeId?: number
  firstAired?: string
  lastInfoSync?: string | null
  seriesType?: string
  cleanTitle?: string
  imdbId?: string
  titleSlug?: string
  certification?: string
  genres?: string[]
  tags?: string[]
  added?: string
  ratings?: { votes?: number; value?: number }[]
  qualityProfileId?: number
  id?: number | null
  rootFolderPath?: string | null
  addOptions?: {
    ignoreEpisodesWithFiles?: boolean | null
    ignoreEpisodesWithoutFiles?: boolean | null
    searchForMissingEpisodes?: boolean | null
  }[]
}
type IssueComment = { id?: number; user?: User; message?: string }
type Issue = {
  id?: number
  issueType?: number
  media?: MediaInfo
  createdBy?: User
  modifiedBy?: User
  comments?: IssueComment[]
}
type WatchProviderRegion = { iso_3166_1?: string; english_name?: string; native_name?: string }
type Certification = { certification: string; meaning?: string | null; order?: number | null }
type CertificationResponse = { certifications?: { [key: string]: Certification[] } }
type OverrideRule = { id?: string }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/status': {
      $get: {
        input: { query: { checkUpdateAvailable?: string } }
        output: {
          version?: string
          commitTag?: string
          updateAvailable?: boolean
          commitsBehind?: number
          restartRequired?: boolean
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/status/appdata': {
      $get: {
        input: {}
        output: { appData?: boolean; appDataPath?: string; appDataPermissions?: boolean }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/settings/main': {
      $get: { input: {}; output: MainSettings; outputFormat: 'json'; status: 200 }
      $post: {
        input: { json: MainSettings }
        output: MainSettings
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/settings/network': {
      $get: { input: {}; output: MainSettings; outputFormat: 'json'; status: 200 }
      $post: {
        input: { json: NetworkSettings }
        output: NetworkSettings
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/settings/main/regenerate': {
      $post: { input: {}; output: MainSettings; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/settings/jellyfin': {
      $get: { input: {}; output: JellyfinSettings; outputFormat: 'json'; status: 200 }
      $post: {
        input: { json: JellyfinSettings }
        output: JellyfinSettings
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/settings/jellyfin/library': {
      $get: { input: {}; output: JellyfinLibrary[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/settings/jellyfin/library/:libraryId': {
      $put:
        | {
            input: { param: { libraryId: string } } & { json: { enabled: boolean } }
            output: JellyfinLibrary
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { libraryId: string } } & { json: { enabled: boolean } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { libraryId: string } } & { json: { enabled: boolean } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/settings/jellyfin/library/sync': {
      $post:
        | { input: {}; output: JellyfinLibrary[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 404 }
        | { input: {}; output: {}; outputFormat: string; status: 501 }
    }
  } & {
    '/settings/jellyfin/users': {
      $get: {
        input: {}
        output: { username?: string; id?: string; thumb?: string; email?: string }[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/settings/jellyfin/sync': {
      $get: {
        input: {}
        output: {
          running?: boolean
          progress?: number
          total?: number
          currentLibrary?: JellyfinLibrary
          libraries?: JellyfinLibrary[]
        }
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { json: { cancel?: boolean; start?: boolean } }
        output: {
          running?: boolean
          progress?: number
          total?: number
          currentLibrary?: JellyfinLibrary
          libraries?: JellyfinLibrary[]
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/settings/plex': {
      $get: { input: {}; output: PlexSettings; outputFormat: 'json'; status: 200 }
      $post: {
        input: { json: PlexSettings }
        output: PlexSettings
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/settings/plex/library': {
      $get: { input: {}; output: PlexLibrary[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/settings/plex/library/:libraryId': {
      $put:
        | {
            input: { param: { libraryId: string } } & { json: { enabled: boolean } }
            output: PlexLibrary
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { libraryId: string } } & { json: { enabled: boolean } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { libraryId: string } } & { json: { enabled: boolean } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/settings/plex/library/sync': {
      $post: { input: {}; output: PlexLibrary[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/settings/plex/sync': {
      $get: {
        input: {}
        output: {
          running?: boolean
          progress?: number
          total?: number
          currentLibrary?: PlexLibrary
          libraries?: PlexLibrary[]
        }
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { json: { cancel?: boolean; start?: boolean } }
        output: {
          running?: boolean
          progress?: number
          total?: number
          currentLibrary?: PlexLibrary
          libraries?: PlexLibrary[]
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/settings/plex/devices/servers': {
      $get: { input: {}; output: PlexDevice[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/settings/plex/users': {
      $get: {
        input: {}
        output: { id?: string; title?: string; username?: string; email?: string; thumb?: string }[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/settings/metadatas': {
      $get: { input: {}; output: MetadataSettings; outputFormat: 'json'; status: 200 }
      $put: {
        input: { json: MetadataSettings }
        output: MetadataSettings
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/settings/metadatas/test': {
      $post: {
        input: { json: { tmdb?: boolean; tvdb?: boolean } }
        output: { message?: string }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/settings/tautulli': {
      $get: { input: {}; output: TautulliSettings; outputFormat: 'json'; status: 200 }
      $post: {
        input: { json: TautulliSettings }
        output: TautulliSettings
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/settings/radarr': {
      $get: { input: {}; output: RadarrSettings[]; outputFormat: 'json'; status: 200 }
      $post: {
        input: { json: RadarrSettings }
        output: RadarrSettings
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/settings/radarr/test': {
      $post: {
        input: {
          json: {
            hostname: string
            port: number
            apiKey: string
            useSsl: boolean
            baseUrl?: string
          }
        }
        output: { profiles?: ServiceProfile[] }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/settings/radarr/:radarrId': {
      $put: {
        input: { param: { radarrId: unknown } } & { json: RadarrSettings }
        output: RadarrSettings
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { radarrId: unknown } }
        output: RadarrSettings
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/settings/radarr/:radarrId/profiles': {
      $get: {
        input: { param: { radarrId: unknown } }
        output: ServiceProfile[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/settings/sonarr': {
      $get: { input: {}; output: SonarrSettings[]; outputFormat: 'json'; status: 200 }
      $post: {
        input: { json: SonarrSettings }
        output: SonarrSettings
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/settings/sonarr/test': {
      $post: {
        input: {
          json: {
            hostname: string
            port: number
            apiKey: string
            useSsl: boolean
            baseUrl?: string
          }
        }
        output: { profiles?: ServiceProfile[] }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/settings/sonarr/:sonarrId': {
      $put: {
        input: { param: { sonarrId: unknown } } & { json: SonarrSettings }
        output: SonarrSettings
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { sonarrId: unknown } }
        output: SonarrSettings
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/settings/public': {
      $get: { input: {}; output: PublicSettings; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/settings/initialize': {
      $post: { input: {}; output: PublicSettings; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/settings/jobs': { $get: { input: {}; output: Job[]; outputFormat: 'json'; status: 200 } }
  } & {
    '/settings/jobs/:jobId/run': {
      $post: { input: { param: { jobId: string } }; output: Job; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/settings/jobs/:jobId/cancel': {
      $post: { input: { param: { jobId: string } }; output: Job; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/settings/jobs/:jobId/schedule': {
      $post: {
        input: { param: { jobId: string } } & { json: { schedule?: string } }
        output: Job
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/settings/cache': {
      $get: {
        input: {}
        output: {
          imageCache?: {
            tmdb?: { size?: number; imageCount?: number }
            avatar?: { size?: number; imageCount?: number }
          }
          dnsCache?: {
            stats?: {
              size?: number
              maxSize?: number
              hits?: number
              misses?: number
              failures?: number
              ipv4Fallbacks?: number
              hitRate?: number
            }
            entries?: any[]
          }
          apiCaches?: {
            id?: string
            name?: string
            stats?: {
              hits?: number
              misses?: number
              keys?: number
              ksize?: number
              vsize?: number
            }
          }[]
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/settings/cache/:cacheId/flush': {
      $post: {
        input: { param: { cacheId: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/settings/cache/dns/:dnsEntry/flush': {
      $post: {
        input: { param: { dnsEntry: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/settings/logs': {
      $get: {
        input: {
          query: { take?: unknown; skip?: unknown; filter?: unknown; search?: string | null }
        }
        output: { label?: string; level?: string; message?: string; timestamp?: string }[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/settings/notifications/email': {
      $get: { input: {}; output: NotificationEmailSettings; outputFormat: 'json'; status: 200 }
      $post: {
        input: { json: NotificationEmailSettings }
        output: NotificationEmailSettings
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/settings/notifications/email/test': {
      $post: {
        input: { json: NotificationEmailSettings }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/settings/notifications/discord': {
      $get: { input: {}; output: DiscordSettings; outputFormat: 'json'; status: 200 }
      $post: {
        input: { json: DiscordSettings }
        output: DiscordSettings
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/settings/notifications/discord/test': {
      $post: { input: { json: DiscordSettings }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/settings/notifications/pushbullet': {
      $get: { input: {}; output: PushbulletSettings; outputFormat: 'json'; status: 200 }
      $post: {
        input: { json: PushbulletSettings }
        output: PushbulletSettings
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/settings/notifications/pushbullet/test': {
      $post: { input: { json: PushbulletSettings }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/settings/notifications/pushover': {
      $get: { input: {}; output: PushoverSettings; outputFormat: 'json'; status: 200 }
      $post: {
        input: { json: PushoverSettings }
        output: PushoverSettings
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/settings/notifications/pushover/test': {
      $post: { input: { json: PushoverSettings }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/settings/notifications/pushover/sounds': {
      $get: {
        input: { query: { token: string } }
        output: { name?: string; description?: string }[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/settings/notifications/gotify': {
      $get: { input: {}; output: GotifySettings; outputFormat: 'json'; status: 200 }
      $post: {
        input: { json: GotifySettings }
        output: GotifySettings
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/settings/notifications/gotify/test': {
      $post: { input: { json: GotifySettings }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/settings/notifications/ntfy': {
      $get: { input: {}; output: NtfySettings; outputFormat: 'json'; status: 200 }
      $post: {
        input: { json: NtfySettings }
        output: NtfySettings
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/settings/notifications/ntfy/test': {
      $post: { input: { json: NtfySettings }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/settings/notifications/slack': {
      $get: { input: {}; output: SlackSettings; outputFormat: 'json'; status: 200 }
      $post: {
        input: { json: SlackSettings }
        output: SlackSettings
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/settings/notifications/slack/test': {
      $post: { input: { json: SlackSettings }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/settings/notifications/telegram': {
      $get: { input: {}; output: TelegramSettings; outputFormat: 'json'; status: 200 }
      $post: {
        input: { json: TelegramSettings }
        output: TelegramSettings
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/settings/notifications/telegram/test': {
      $post: { input: { json: TelegramSettings }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/settings/notifications/webpush': {
      $get: { input: {}; output: WebPushSettings; outputFormat: 'json'; status: 200 }
      $post: {
        input: { json: WebPushSettings }
        output: WebPushSettings
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/settings/notifications/webpush/test': {
      $post: { input: { json: WebPushSettings }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/settings/notifications/webhook': {
      $get: { input: {}; output: WebhookSettings; outputFormat: 'json'; status: 200 }
      $post: {
        input: { json: WebhookSettings }
        output: WebhookSettings
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/settings/notifications/webhook/test': {
      $post: { input: { json: WebhookSettings }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/settings/discover': {
      $get: { input: {}; output: DiscoverSlider[]; outputFormat: 'json'; status: 200 }
      $post: {
        input: { json: DiscoverSlider[] }
        output: DiscoverSlider[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/settings/discover/:sliderId': {
      $put: {
        input: { param: { sliderId: unknown } } & {
          json: { title?: string; type?: number; data?: string }
        }
        output: DiscoverSlider
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { sliderId: unknown } }
        output: DiscoverSlider
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/settings/discover/add': {
      $post: {
        input: { json: { title?: string; type?: number; data?: string } }
        output: DiscoverSlider
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/settings/discover/reset': {
      $get: { input: {}; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/settings/about': {
      $get: {
        input: {}
        output: {
          version?: string
          totalRequests?: number
          totalMediaItems?: number
          tz?: string | null
          appDataPath?: string
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & { '/auth/me': { $get: { input: {}; output: User; outputFormat: 'json'; status: 200 } } } & {
    '/auth/plex': {
      $post: {
        input: { json: { authToken: string } }
        output: User
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/auth/jellyfin': {
      $post: {
        input: {
          json: {
            username: string
            password: string
            hostname?: string
            email?: string
            serverType?: number
          }
        }
        output: User
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/auth/jellyfin/quickconnect/initiate': {
      $post:
        | {
            input: {}
            output: { code?: string; secret?: string }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/auth/jellyfin/quickconnect/check': {
      $get:
        | {
            input: { query: { secret: string } }
            output: { authenticated?: boolean }
            outputFormat: 'json'
            status: 200
          }
        | { input: { query: { secret: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/auth/jellyfin/quickconnect/authenticate': {
      $post:
        | { input: { json: { secret: string } }; output: User; outputFormat: 'json'; status: 200 }
        | { input: { json: { secret: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { json: { secret: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/auth/local': {
      $post: {
        input: { json: { email: string; password: string } }
        output: User
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/auth/logout': {
      $post: { input: {}; output: { status?: string }; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/auth/reset-password': {
      $post: {
        input: { json: { email: string } }
        output: { status?: string }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/auth/reset-password/:guid': {
      $post: {
        input: { param: { guid: string } } & { json: { password: string } }
        output: { status?: string }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/user': {
      $get: {
        input: {
          query: {
            take?: unknown
            skip?: unknown
            sort?: 'created' | 'updated' | 'requests' | 'displayname' | 'usertype' | 'role'
            sortDirection?: 'asc' | 'desc'
            q?: string
            includeIds?: string
          }
        }
        output: { pageInfo?: PageInfo; results?: User[] }
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { json: { email?: string; username?: string; permissions?: number } }
        output: User
        outputFormat: 'json'
        status: 201
      }
      $put: {
        input: { json: { ids?: number[]; permissions?: number } }
        output: User[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/user/import-from-plex': {
      $post: {
        input: { json: { plexIds?: string[] } }
        output: User[]
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/user/import-from-jellyfin': {
      $post: {
        input: { json: { jellyfinUserIds?: string[] } }
        output: User[]
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/user/registerPushSubscription': {
      $post: {
        input: { json: { endpoint: string; auth: string; p256dh: string; userAgent?: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/user/:userId/pushSubscriptions': {
      $get: {
        input: { param: { userId: unknown } }
        output: { endpoint?: string; p256dh?: string; auth?: string; userAgent?: string }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/user/:userId/pushSubscription/:endpoint': {
      $get: {
        input: { param: { userId: unknown; endpoint: string } }
        output: { endpoint?: string; p256dh?: string; auth?: string; userAgent?: string }
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { userId: unknown; endpoint: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/user/:userId': {
      $get: {
        input: { param: { userId: unknown } }
        output: User
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { userId: unknown } } & { json: User }
        output: User
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { userId: unknown } }
        output: User
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/user/jellyfin/:jellyfinUserId': {
      $get:
        | {
            input: { param: { jellyfinUserId: string } }
            output: User
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { jellyfinUserId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/user/:userId/requests': {
      $get: {
        input: { param: { userId: unknown } } & { query: { take?: unknown; skip?: unknown } }
        output: { pageInfo?: PageInfo; results?: MediaRequest[] }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/user/:userId/quota': {
      $get: {
        input: { param: { userId: unknown } }
        output: {
          movie?: {
            days?: number
            limit?: number
            used?: number
            remaining?: number
            restricted?: boolean
          }
          tv?: {
            days?: number
            limit?: number
            used?: number
            remaining?: number
            restricted?: boolean
          }
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/blocklist': {
      $get: {
        input: {
          query: {
            take?: unknown
            skip?: unknown
            search?: string | null
            filter?: 'all' | 'manual' | 'blocklistedTags'
          }
        }
        output: {
          pageInfo?: PageInfo
          results?: {
            user?: User
            createdAt?: string
            id?: number
            mediaType?: string
            title?: string
            tmdbId?: number
          }[]
        }
        outputFormat: 'json'
        status: 200
      }
      $post:
        | { input: { json: Blocklist }; output: {}; outputFormat: string; status: 201 }
        | { input: { json: Blocklist }; output: {}; outputFormat: string; status: 412 }
    }
  } & {
    '/blocklist/:tmdbId': {
      $get: {
        input: { param: { tmdbId: string } } & { query: { mediaType: 'movie' | 'tv' } }
        output: {}
        outputFormat: string
        status: 200
      }
      $delete: {
        input: { param: { tmdbId: string } } & { query: { mediaType: 'movie' | 'tv' } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/blacklist': {
      $get: {
        input: {
          query: {
            take?: unknown
            skip?: unknown
            search?: string | null
            filter?: 'all' | 'manual' | 'blocklistedTags'
          }
        }
        output: {
          pageInfo?: PageInfo
          results?: {
            user?: User
            createdAt?: string
            id?: number
            mediaType?: string
            title?: string
            tmdbId?: number
          }[]
        }
        outputFormat: 'json'
        status: 200
      }
      $post:
        | { input: { json: Blocklist }; output: {}; outputFormat: string; status: 201 }
        | { input: { json: Blocklist }; output: {}; outputFormat: string; status: 412 }
    }
  } & {
    '/blacklist/:tmdbId': {
      $get: {
        input: { param: { tmdbId: string } } & { query: { mediaType: 'movie' | 'tv' } }
        output: {}
        outputFormat: string
        status: 200
      }
      $delete: {
        input: { param: { tmdbId: string } } & { query: { mediaType: 'movie' | 'tv' } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/blocklist/collection/:collectionId': {
      $post:
        | {
            input: { param: { collectionId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { collectionId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 500
          }
      $delete:
        | {
            input: { param: { collectionId: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { collectionId: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/watchlist': {
      $post: {
        input: { json: WatchlistRequest }
        output: Watchlist
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/watchlist/:tmdbId': {
      $delete: {
        input: { param: { tmdbId: string } } & { query: { mediaType: 'movie' | 'tv' } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/user/:userId/watchlist': {
      $get: {
        input: { param: { userId: unknown } } & { query: { page?: unknown } }
        output: {
          page?: number
          totalPages?: number
          totalResults?: number
          results?: { tmdbId?: number; ratingKey?: string; type?: string; title?: string }[]
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/user/:userId/settings/main': {
      $get: {
        input: { param: { userId: unknown } }
        output: UserSettings
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { userId: unknown } } & { json: UserSettings }
        output: UserSettings
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/user/:userId/settings/password': {
      $get: {
        input: { param: { userId: unknown } }
        output: { hasPassword?: boolean }
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { userId: unknown } } & {
          json: { currentPassword?: string | null; newPassword: string }
        }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/user/:userId/settings/linked-accounts/plex': {
      $post:
        | {
            input: { param: { userId: unknown } } & { json: { authToken: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { userId: unknown } } & { json: { authToken: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { userId: unknown } } & { json: { authToken: string } }
            output: {}
            outputFormat: string
            status: 422
          }
      $delete:
        | { input: { param: { userId: unknown } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { userId: unknown } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { userId: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/user/:userId/settings/linked-accounts/jellyfin': {
      $post:
        | {
            input: { param: { userId: unknown } } & {
              json: { username?: string; password?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { userId: unknown } } & {
              json: { username?: string; password?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { userId: unknown } } & {
              json: { username?: string; password?: string }
            }
            output: {}
            outputFormat: string
            status: 422
          }
      $delete:
        | { input: { param: { userId: unknown } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { userId: unknown } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { userId: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/user/:userId/settings/linked-accounts/jellyfin/quickconnect': {
      $post:
        | {
            input: { param: { userId: unknown } } & { json: { secret: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { userId: unknown } } & { json: { secret: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { userId: unknown } } & { json: { secret: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { userId: unknown } } & { json: { secret: string } }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: { param: { userId: unknown } } & { json: { secret: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/user/:userId/settings/notifications': {
      $get: {
        input: { param: { userId: unknown } }
        output: UserSettingsNotifications
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { userId: unknown } } & { json: UserSettingsNotifications }
        output: UserSettingsNotifications
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/user/:userId/settings/permissions': {
      $get: {
        input: { param: { userId: unknown } }
        output: { permissions?: number }
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { userId: unknown } } & { json: { permissions: number } }
        output: { permissions?: number }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/user/:userId/watch_data': {
      $get: {
        input: { param: { userId: unknown } }
        output: { recentlyWatched?: MediaInfo[]; playCount?: number }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/search': {
      $get: {
        input: { query: { query: string; page?: unknown; language?: string } }
        output: {
          page?: number
          totalPages?: number
          totalResults?: number
          results?: (MovieResult | TvResult | PersonResult)[]
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/search/keyword': {
      $get: {
        input: { query: { query: string; page?: unknown } }
        output: { page?: number; totalPages?: number; totalResults?: number; results?: Keyword[] }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/search/company': {
      $get: {
        input: { query: { query: string; page?: unknown } }
        output: { page?: number; totalPages?: number; totalResults?: number; results?: Company[] }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/discover/movies': {
      $get: {
        input: {
          query: {
            page?: unknown
            language?: string
            genre?: string
            studio?: unknown
            keywords?: string
            excludeKeywords?: string
            sortBy?: string
            primaryReleaseDateGte?: string
            primaryReleaseDateLte?: string
            withRuntimeGte?: unknown
            withRuntimeLte?: unknown
            voteAverageGte?: unknown
            voteAverageLte?: unknown
            voteCountGte?: unknown
            voteCountLte?: unknown
            watchRegion?: string
            watchProviders?: string
            certification?: string
            certificationGte?: string
            certificationLte?: string
            certificationCountry?: string
            certificationMode?: 'exact' | 'range'
          }
        }
        output: {
          page?: number
          totalPages?: number
          totalResults?: number
          results?: MovieResult[]
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/discover/movies/genre/:genreId': {
      $get: {
        input: { param: { genreId: string } } & { query: { page?: unknown; language?: string } }
        output: {
          page?: number
          totalPages?: number
          totalResults?: number
          genre?: Genre
          results?: MovieResult[]
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/discover/movies/language/:language': {
      $get: {
        input: { param: { language: string } } & { query: { page?: unknown; language?: string } }
        output: {
          page?: number
          totalPages?: number
          totalResults?: number
          language?: SpokenLanguage
          results?: MovieResult[]
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/discover/movies/studio/:studioId': {
      $get: {
        input: { param: { studioId: string } } & { query: { page?: unknown; language?: string } }
        output: {
          page?: number
          totalPages?: number
          totalResults?: number
          studio?: ProductionCompany
          results?: MovieResult[]
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/discover/movies/upcoming': {
      $get: {
        input: { query: { page?: unknown; language?: string } }
        output: {
          page?: number
          totalPages?: number
          totalResults?: number
          results?: MovieResult[]
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/discover/tv': {
      $get: {
        input: {
          query: {
            page?: unknown
            language?: string
            genre?: string
            network?: unknown
            keywords?: string
            excludeKeywords?: string
            sortBy?: string
            firstAirDateGte?: string
            firstAirDateLte?: string
            withRuntimeGte?: unknown
            withRuntimeLte?: unknown
            voteAverageGte?: unknown
            voteAverageLte?: unknown
            voteCountGte?: unknown
            voteCountLte?: unknown
            watchRegion?: string
            watchProviders?: string
            status?: string
            certification?: string
            certificationGte?: string
            certificationLte?: string
            certificationCountry?: string
            certificationMode?: 'exact' | 'range'
          }
        }
        output: { page?: number; totalPages?: number; totalResults?: number; results?: TvResult[] }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/discover/tv/language/:language': {
      $get: {
        input: { param: { language: string } } & { query: { page?: unknown; language?: string } }
        output: {
          page?: number
          totalPages?: number
          totalResults?: number
          language?: SpokenLanguage
          results?: TvResult[]
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/discover/tv/genre/:genreId': {
      $get: {
        input: { param: { genreId: string } } & { query: { page?: unknown; language?: string } }
        output: {
          page?: number
          totalPages?: number
          totalResults?: number
          genre?: Genre
          results?: TvResult[]
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/discover/tv/network/:networkId': {
      $get: {
        input: { param: { networkId: string } } & { query: { page?: unknown; language?: string } }
        output: {
          page?: number
          totalPages?: number
          totalResults?: number
          network?: Network
          results?: TvResult[]
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/discover/tv/upcoming': {
      $get: {
        input: { query: { page?: unknown; language?: string } }
        output: { page?: number; totalPages?: number; totalResults?: number; results?: TvResult[] }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/discover/trending': {
      $get: {
        input: {
          query: {
            page?: unknown
            language?: string
            mediaType?: 'all' | 'movie' | 'tv'
            timeWindow?: 'day' | 'week'
          }
        }
        output: {
          page?: number
          totalPages?: number
          totalResults?: number
          results?: (MovieResult | TvResult | PersonResult)[]
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/discover/keyword/:keywordId/movies': {
      $get: {
        input: { param: { keywordId: unknown } } & { query: { page?: unknown; language?: string } }
        output: {
          page?: number
          totalPages?: number
          totalResults?: number
          results?: MovieResult[]
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/discover/genreslider/movie': {
      $get: {
        input: { query: { language?: string } }
        output: { id?: number; backdrops?: string[]; name?: string }[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/discover/genreslider/tv': {
      $get: {
        input: { query: { language?: string } }
        output: { id?: number; backdrops?: string[]; name?: string }[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/discover/watchlist': {
      $get: {
        input: { query: { page?: unknown } }
        output: {
          page?: number
          totalPages?: number
          totalResults?: number
          results?: { tmdbId?: number; ratingKey?: string; type?: string; title?: string }[]
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/request': {
      $get: {
        input: {
          query: {
            take?: unknown
            skip?: unknown
            filter?: unknown
            sort?: 'added' | 'modified'
            sortDirection?: unknown
            requestedBy?: unknown
            mediaType?: unknown
          }
        }
        output: { pageInfo?: PageInfo; results?: MediaRequest[] }
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: {
          json: {
            mediaType: 'movie' | 'tv'
            mediaId: number
            tvdbId?: number
            seasons?: number[] | 'all'
            is4k?: boolean
            serverId?: number
            profileId?: number
            rootFolder?: string
            languageProfileId?: number
            userId?: number | null
            ignoreQuota?: boolean
          }
        }
        output: MediaRequest
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/request/count': {
      $get: {
        input: {}
        output: {
          total?: number
          movie?: number
          tv?: number
          pending?: number
          approved?: number
          declined?: number
          processing?: number
          available?: number
          completed?: number
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/request/:requestId': {
      $get: {
        input: { param: { requestId: string } }
        output: MediaRequest
        outputFormat: 'json'
        status: 200
      }
      $put:
        | {
            input: { param: { requestId: string } } & {
              json: {
                mediaType: 'movie' | 'tv'
                seasons?: number[]
                is4k?: boolean
                serverId?: number
                profileId?: number
                rootFolder?: string
                languageProfileId?: number
                userId?: number | null
              }
            }
            output: MediaRequest
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { requestId: string } } & {
              json: {
                mediaType: 'movie' | 'tv'
                seasons?: number[]
                is4k?: boolean
                serverId?: number
                profileId?: number
                rootFolder?: string
                languageProfileId?: number
                userId?: number | null
              }
            }
            output: {}
            outputFormat: string
            status: 409
          }
      $delete: {
        input: { param: { requestId: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/request/:requestId/retry': {
      $post:
        | {
            input: { param: { requestId: string } }
            output: MediaRequest
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { requestId: string } }; output: {}; outputFormat: string; status: 409 }
    }
  } & {
    '/request/:requestId/:status': {
      $post:
        | {
            input: { param: { requestId: string; status: 'approve' | 'decline' } }
            output: MediaRequest
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { requestId: string; status: 'approve' | 'decline' } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { requestId: string; status: 'approve' | 'decline' } }
            output: {}
            outputFormat: string
            status: 409
          }
    }
  } & {
    '/movie/:movieId': {
      $get: {
        input: { param: { movieId: unknown } } & { query: { language?: string } }
        output: MovieDetails
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/movie/:movieId/recommendations': {
      $get: {
        input: { param: { movieId: unknown } } & { query: { page?: unknown; language?: string } }
        output: {
          page?: number
          totalPages?: number
          totalResults?: number
          results?: MovieResult[]
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/movie/:movieId/similar': {
      $get: {
        input: { param: { movieId: unknown } } & { query: { page?: unknown; language?: string } }
        output: {
          page?: number
          totalPages?: number
          totalResults?: number
          results?: MovieResult[]
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/movie/:movieId/ratings': {
      $get: {
        input: { param: { movieId: unknown } }
        output: {
          title?: string
          year?: number
          url?: string
          criticsScore?: number
          criticsRating?: 'Rotten' | 'Fresh' | 'Certified Fresh'
          audienceScore?: number
          audienceRating?: 'Spilled' | 'Upright'
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/movie/:movieId/ratingscombined': {
      $get: {
        input: { param: { movieId: unknown } }
        output: {
          rt?: {
            title?: string
            year?: number
            url?: string
            criticsScore?: number
            criticsRating?: 'Rotten' | 'Fresh' | 'Certified Fresh'
            audienceScore?: number
            audienceRating?: 'Spilled' | 'Upright'
          }
          imdb?: { title?: string; url?: string; criticsScore?: number }
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/tv/:tvId': {
      $get: {
        input: { param: { tvId: unknown } } & { query: { language?: string } }
        output: TvDetails
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/tv/:tvId/season/:seasonNumber': {
      $get: {
        input: { param: { tvId: unknown; seasonNumber: unknown } } & {
          query: { language?: string }
        }
        output: Season
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/tv/:tvId/recommendations': {
      $get: {
        input: { param: { tvId: unknown } } & { query: { page?: unknown; language?: string } }
        output: { page?: number; totalPages?: number; totalResults?: number; results?: TvResult[] }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/tv/:tvId/similar': {
      $get: {
        input: { param: { tvId: unknown } } & { query: { page?: unknown; language?: string } }
        output: { page?: number; totalPages?: number; totalResults?: number; results?: TvResult[] }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/tv/:tvId/ratings': {
      $get: {
        input: { param: { tvId: unknown } }
        output: {
          title?: string
          year?: number
          url?: string
          criticsScore?: number
          criticsRating?: 'Rotten' | 'Fresh'
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/person/:personId': {
      $get: {
        input: { param: { personId: unknown } } & { query: { language?: string } }
        output: PersonDetails
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/person/:personId/combined_credits': {
      $get: {
        input: { param: { personId: unknown } } & { query: { language?: string } }
        output: { cast?: CreditCast[]; crew?: CreditCrew[]; id?: number }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/media': {
      $get: {
        input: {
          query: {
            take?: unknown
            skip?: unknown
            filter?: unknown
            sort?: 'added' | 'modified' | 'mediaAdded'
          }
        }
        output: { pageInfo?: PageInfo; results?: MediaInfo[] }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/media/:mediaId': {
      $delete: {
        input: { param: { mediaId: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/media/:mediaId/file': {
      $delete: {
        input: { param: { mediaId: string } } & { query: { is4k?: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/media/:mediaId/:status': {
      $post: {
        input: {
          param: {
            mediaId: string
            status: 'available' | 'partial' | 'processing' | 'pending' | 'unknown' | 'deleted'
          }
        } & { json: { is4k?: boolean } }
        output: MediaInfo
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/media/:mediaId/watch_data': {
      $get: {
        input: { param: { mediaId: string } }
        output: {
          data?: {
            playCount7Days?: number
            playCount30Days?: number
            playCount?: number
            users?: User[]
          }
          data4k?: {
            playCount7Days?: number
            playCount30Days?: number
            playCount?: number
            users?: User[]
          }
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/collection/:collectionId': {
      $get: {
        input: { param: { collectionId: unknown } } & { query: { language?: string } }
        output: Collection
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/service/radarr': {
      $get: { input: {}; output: RadarrSettings[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/service/radarr/:radarrId': {
      $get: {
        input: { param: { radarrId: unknown } }
        output: { server?: RadarrSettings; profiles?: ServiceProfile }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/service/sonarr': {
      $get: { input: {}; output: SonarrSettings[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/service/sonarr/:sonarrId': {
      $get: {
        input: { param: { sonarrId: unknown } }
        output: { server?: SonarrSettings; profiles?: ServiceProfile }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/service/sonarr/lookup/:tmdbId': {
      $get: {
        input: { param: { tmdbId: unknown } }
        output: SonarrSeries[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/regions': {
      $get: {
        input: {}
        output: { iso_3166_1?: string; english_name?: string }[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/languages': {
      $get: {
        input: {}
        output: { iso_639_1?: string; english_name?: string; name?: string }[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/studio/:studioId': {
      $get: {
        input: { param: { studioId: unknown } }
        output: ProductionCompany
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/network/:networkId': {
      $get: {
        input: { param: { networkId: unknown } }
        output: ProductionCompany
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/genres/movie': {
      $get: {
        input: { query: { language?: string } }
        output: { id?: number; name?: string }[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/genres/tv': {
      $get: {
        input: { query: { language?: string } }
        output: { id?: number; name?: string }[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/backdrops': { $get: { input: {}; output: string[]; outputFormat: 'json'; status: 200 } }
  } & {
    '/issue': {
      $get: {
        input: {
          query: {
            take?: unknown
            skip?: unknown
            sort?: 'added' | 'modified'
            filter?: 'all' | 'open' | 'resolved'
            requestedBy?: unknown
          }
        }
        output: { pageInfo?: PageInfo; results?: Issue[] }
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: {
          json: { issueType?: number; message?: string; mediaId?: number; userId?: number | null }
        }
        output: Issue
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/issue/count': {
      $get: {
        input: {}
        output: {
          total?: number
          video?: number
          audio?: number
          subtitles?: number
          others?: number
          open?: number
          closed?: number
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/issue/:issueId': {
      $get: {
        input: { param: { issueId: unknown } }
        output: Issue
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { issueId: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/issue/:issueId/comment': {
      $post: {
        input: { param: { issueId: unknown } } & { json: { message: string } }
        output: Issue
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/issueComment/:commentId': {
      $get: {
        input: { param: { commentId: string } }
        output: IssueComment
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { commentId: string } } & { json: { message?: string } }
        output: IssueComment
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { commentId: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/issue/:issueId/:status': {
      $post: {
        input: { param: { issueId: string; status: 'open' | 'resolved' } }
        output: Issue
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/keyword/:keywordId': {
      $get:
        | {
            input: { param: { keywordId: unknown } }
            output: Keyword | null
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { keywordId: unknown } }
            output: { message?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/watchproviders/regions': {
      $get: { input: {}; output: WatchProviderRegion[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/watchproviders/movies': {
      $get: {
        input: { query: { watchRegion: string } }
        output: WatchProviderDetails[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/watchproviders/tv': {
      $get: {
        input: { query: { watchRegion: string } }
        output: WatchProviderDetails[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/certifications/movie': {
      $get:
        | { input: {}; output: CertificationResponse; outputFormat: 'json'; status: 200 }
        | {
            input: {}
            output: { status?: number; message?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/certifications/tv': {
      $get:
        | { input: {}; output: CertificationResponse; outputFormat: 'json'; status: 200 }
        | {
            input: {}
            output: { status?: number; message?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/overrideRule': {
      $get: { input: {}; output: OverrideRule[]; outputFormat: 'json'; status: 200 }
      $post: { input: {}; output: OverrideRule[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/overrideRule/:ruleId': {
      $put: {
        input: { param: { ruleId: unknown } }
        output: OverrideRule[]
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { ruleId: unknown } }
        output: OverrideRule
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/overrideRule/advancedRequest': {
      $post:
        | {
            input: {
              json: {
                mediaType: string
                tmdbId: number
                is4k?: boolean
                requestId?: number | null
                requestUser?: number | null
                tags?: number[] | null
                serviceId?: number | null
              }
            }
            output: {
              rootFolder?: string | null
              profileId?: number | null
              tags?: number[] | null
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                mediaType: string
                tmdbId: number
                is4k?: boolean
                requestId?: number | null
                requestUser?: number | null
                tags?: number[] | null
                serviceId?: number | null
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                mediaType: string
                tmdbId: number
                is4k?: boolean
                requestId?: number | null
                requestUser?: number | null
                tags?: number[] | null
                serviceId?: number | null
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: {
              json: {
                mediaType: string
                tmdbId: number
                is4k?: boolean
                requestId?: number | null
                requestUser?: number | null
                tags?: number[] | null
                serviceId?: number | null
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  },
  '/'
>
export default routes
