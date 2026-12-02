declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/v2/actors': {
      $get:
        | {
            input: {
              query: {
                my?: string
                offset?: unknown
                limit?: unknown
                sortBy?: 'createdAt' | 'stats.lastRunStartedAt'
              }
            }
            output: {
              data: {
                items: {
                  id: string
                  createdAt: string
                  modifiedAt: string
                  name: string
                  username: string
                  title?: string
                  stats?: unknown | null
                }[]
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                my?: string
                offset?: unknown
                limit?: unknown
                sortBy?: 'createdAt' | 'stats.lastRunStartedAt'
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                my?: string
                offset?: unknown
                limit?: unknown
                sortBy?: 'createdAt' | 'stats.lastRunStartedAt'
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                my?: string
                offset?: unknown
                limit?: unknown
                sortBy?: 'createdAt' | 'stats.lastRunStartedAt'
              }
            }
            output: unknown
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                my?: string
                offset?: unknown
                limit?: unknown
                sortBy?: 'createdAt' | 'stats.lastRunStartedAt'
              }
            }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: {
              query: {
                my?: string
                offset?: unknown
                limit?: unknown
                sortBy?: 'createdAt' | 'stats.lastRunStartedAt'
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
      $post:
        | {
            input: {
              json: {
                name?: string | null
                description?: string | null
                title?: string | null
                isPublic?: boolean
                actorPermissionLevel?: 'LIMITED_PERMISSIONS' | 'FULL_PERMISSIONS'
                seoTitle?: string | null
                seoDescription?: string | null
                restartOnError?: boolean
                versions?: unknown[]
                categories?: string[] | null
                defaultRunOptions?: {
                  build?: string
                  timeoutSecs?: number
                  memoryMbytes?: number
                  restartOnError?: boolean | null
                  maxItems?: number | null
                  maxTotalChargeUsd?: number | null
                  isMaxTotalChargeUsdSetByUser?: boolean | null
                  forcePermissionLevel?: unknown | null
                }
                actorStandby?: {
                  isEnabled?: boolean | null
                  desiredRequestsPerActorRun?: number | null
                  maxRequestsPerActorRun?: number | null
                  idleTimeoutSecs?: number | null
                  build?: string | null
                  memoryMbytes?: number | null
                  disableStandbyFieldsOverride?: boolean | null
                  shouldPassActorInput?: boolean | null
                  tenancy?: 'SINGLE_TENANT' | 'MULTI_TENANT' | null
                  isConsoleAuthEnabled?: boolean | null
                  isTokenlessEnabled?: boolean | null
                } | null
                exampleRunInput?: { body?: string; contentType?: string } | null
                isDeprecated?: boolean | null
              }
            }
            output: {
              data: {
                id: string
                userId: string
                name: string
                username: string
                description?: string | null
                restartOnError?: boolean | null
                isPublic: boolean
                actorPermissionLevel?: unknown
                createdAt: string
                modifiedAt: string
                stats: {
                  totalBuilds?: number
                  totalRuns?: number
                  totalUsers?: number
                  totalUsers7Days?: number
                  totalUsers30Days?: number
                  totalUsers90Days?: number
                  totalMetamorphs?: number
                  lastRunStartedAt?: string
                  actorReviewCount?: number
                  actorReviewRating?: number
                  bookmarkCount?: number
                  publicActorRunStats30Days?: {
                    ABORTED?: number
                    FAILED?: number
                    SUCCEEDED?: number
                    'TIMED-OUT'?: number
                    TOTAL?: number
                  }
                }
                versions: unknown[]
                pricingInfos?: unknown[]
                defaultRunOptions: unknown
                exampleRunInput?: unknown | null
                isDeprecated?: boolean | null
                deploymentKey?: string
                title?: string | null
                taggedBuilds?: {
                  [key: string]: {
                    buildId?: string
                    buildNumber?: string | null
                    buildNumberInt?: number
                    finishedAt?: string | null
                  } | null
                } | null
                actorStandby?: unknown | null
                readmeSummary?: string
                seoTitle?: string | null
                seoDescription?: string | null
                pictureUrl?: string | null
                standbyUrl?: string | null
                notice?: 'NONE' | 'RESIDENTIAL_PROXY_REQUIRED' | 'UNDER_MAINTENANCE' | null
                categories?: string[] | null
                isCritical?: boolean
                isGeneric?: boolean
                isSourceCodeHidden?: boolean
                hasNoDataset?: boolean
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                name?: string | null
                description?: string | null
                title?: string | null
                isPublic?: boolean
                actorPermissionLevel?: 'LIMITED_PERMISSIONS' | 'FULL_PERMISSIONS'
                seoTitle?: string | null
                seoDescription?: string | null
                restartOnError?: boolean
                versions?: unknown[]
                categories?: string[] | null
                defaultRunOptions?: {
                  build?: string
                  timeoutSecs?: number
                  memoryMbytes?: number
                  restartOnError?: boolean | null
                  maxItems?: number | null
                  maxTotalChargeUsd?: number | null
                  isMaxTotalChargeUsdSetByUser?: boolean | null
                  forcePermissionLevel?: unknown | null
                }
                actorStandby?: {
                  isEnabled?: boolean | null
                  desiredRequestsPerActorRun?: number | null
                  maxRequestsPerActorRun?: number | null
                  idleTimeoutSecs?: number | null
                  build?: string | null
                  memoryMbytes?: number | null
                  disableStandbyFieldsOverride?: boolean | null
                  shouldPassActorInput?: boolean | null
                  tenancy?: 'SINGLE_TENANT' | 'MULTI_TENANT' | null
                  isConsoleAuthEnabled?: boolean | null
                  isTokenlessEnabled?: boolean | null
                } | null
                exampleRunInput?: { body?: string; contentType?: string } | null
                isDeprecated?: boolean | null
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                name?: string | null
                description?: string | null
                title?: string | null
                isPublic?: boolean
                actorPermissionLevel?: 'LIMITED_PERMISSIONS' | 'FULL_PERMISSIONS'
                seoTitle?: string | null
                seoDescription?: string | null
                restartOnError?: boolean
                versions?: unknown[]
                categories?: string[] | null
                defaultRunOptions?: {
                  build?: string
                  timeoutSecs?: number
                  memoryMbytes?: number
                  restartOnError?: boolean | null
                  maxItems?: number | null
                  maxTotalChargeUsd?: number | null
                  isMaxTotalChargeUsdSetByUser?: boolean | null
                  forcePermissionLevel?: unknown | null
                }
                actorStandby?: {
                  isEnabled?: boolean | null
                  desiredRequestsPerActorRun?: number | null
                  maxRequestsPerActorRun?: number | null
                  idleTimeoutSecs?: number | null
                  build?: string | null
                  memoryMbytes?: number | null
                  disableStandbyFieldsOverride?: boolean | null
                  shouldPassActorInput?: boolean | null
                  tenancy?: 'SINGLE_TENANT' | 'MULTI_TENANT' | null
                  isConsoleAuthEnabled?: boolean | null
                  isTokenlessEnabled?: boolean | null
                } | null
                exampleRunInput?: { body?: string; contentType?: string } | null
                isDeprecated?: boolean | null
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                name?: string | null
                description?: string | null
                title?: string | null
                isPublic?: boolean
                actorPermissionLevel?: 'LIMITED_PERMISSIONS' | 'FULL_PERMISSIONS'
                seoTitle?: string | null
                seoDescription?: string | null
                restartOnError?: boolean
                versions?: unknown[]
                categories?: string[] | null
                defaultRunOptions?: {
                  build?: string
                  timeoutSecs?: number
                  memoryMbytes?: number
                  restartOnError?: boolean | null
                  maxItems?: number | null
                  maxTotalChargeUsd?: number | null
                  isMaxTotalChargeUsdSetByUser?: boolean | null
                  forcePermissionLevel?: unknown | null
                }
                actorStandby?: {
                  isEnabled?: boolean | null
                  desiredRequestsPerActorRun?: number | null
                  maxRequestsPerActorRun?: number | null
                  idleTimeoutSecs?: number | null
                  build?: string | null
                  memoryMbytes?: number | null
                  disableStandbyFieldsOverride?: boolean | null
                  shouldPassActorInput?: boolean | null
                  tenancy?: 'SINGLE_TENANT' | 'MULTI_TENANT' | null
                  isConsoleAuthEnabled?: boolean | null
                  isTokenlessEnabled?: boolean | null
                } | null
                exampleRunInput?: { body?: string; contentType?: string } | null
                isDeprecated?: boolean | null
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                name?: string | null
                description?: string | null
                title?: string | null
                isPublic?: boolean
                actorPermissionLevel?: 'LIMITED_PERMISSIONS' | 'FULL_PERMISSIONS'
                seoTitle?: string | null
                seoDescription?: string | null
                restartOnError?: boolean
                versions?: unknown[]
                categories?: string[] | null
                defaultRunOptions?: {
                  build?: string
                  timeoutSecs?: number
                  memoryMbytes?: number
                  restartOnError?: boolean | null
                  maxItems?: number | null
                  maxTotalChargeUsd?: number | null
                  isMaxTotalChargeUsdSetByUser?: boolean | null
                  forcePermissionLevel?: unknown | null
                }
                actorStandby?: {
                  isEnabled?: boolean | null
                  desiredRequestsPerActorRun?: number | null
                  maxRequestsPerActorRun?: number | null
                  idleTimeoutSecs?: number | null
                  build?: string | null
                  memoryMbytes?: number | null
                  disableStandbyFieldsOverride?: boolean | null
                  shouldPassActorInput?: boolean | null
                  tenancy?: 'SINGLE_TENANT' | 'MULTI_TENANT' | null
                  isConsoleAuthEnabled?: boolean | null
                  isTokenlessEnabled?: boolean | null
                } | null
                exampleRunInput?: { body?: string; contentType?: string } | null
                isDeprecated?: boolean | null
              }
            }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: {
              json: {
                name?: string | null
                description?: string | null
                title?: string | null
                isPublic?: boolean
                actorPermissionLevel?: 'LIMITED_PERMISSIONS' | 'FULL_PERMISSIONS'
                seoTitle?: string | null
                seoDescription?: string | null
                restartOnError?: boolean
                versions?: unknown[]
                categories?: string[] | null
                defaultRunOptions?: {
                  build?: string
                  timeoutSecs?: number
                  memoryMbytes?: number
                  restartOnError?: boolean | null
                  maxItems?: number | null
                  maxTotalChargeUsd?: number | null
                  isMaxTotalChargeUsdSetByUser?: boolean | null
                  forcePermissionLevel?: unknown | null
                }
                actorStandby?: {
                  isEnabled?: boolean | null
                  desiredRequestsPerActorRun?: number | null
                  maxRequestsPerActorRun?: number | null
                  idleTimeoutSecs?: number | null
                  build?: string | null
                  memoryMbytes?: number | null
                  disableStandbyFieldsOverride?: boolean | null
                  shouldPassActorInput?: boolean | null
                  tenancy?: 'SINGLE_TENANT' | 'MULTI_TENANT' | null
                  isConsoleAuthEnabled?: boolean | null
                  isTokenlessEnabled?: boolean | null
                } | null
                exampleRunInput?: { body?: string; contentType?: string } | null
                isDeprecated?: boolean | null
              }
            }
            output: unknown
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              json: {
                name?: string | null
                description?: string | null
                title?: string | null
                isPublic?: boolean
                actorPermissionLevel?: 'LIMITED_PERMISSIONS' | 'FULL_PERMISSIONS'
                seoTitle?: string | null
                seoDescription?: string | null
                restartOnError?: boolean
                versions?: unknown[]
                categories?: string[] | null
                defaultRunOptions?: {
                  build?: string
                  timeoutSecs?: number
                  memoryMbytes?: number
                  restartOnError?: boolean | null
                  maxItems?: number | null
                  maxTotalChargeUsd?: number | null
                  isMaxTotalChargeUsdSetByUser?: boolean | null
                  forcePermissionLevel?: unknown | null
                }
                actorStandby?: {
                  isEnabled?: boolean | null
                  desiredRequestsPerActorRun?: number | null
                  maxRequestsPerActorRun?: number | null
                  idleTimeoutSecs?: number | null
                  build?: string | null
                  memoryMbytes?: number | null
                  disableStandbyFieldsOverride?: boolean | null
                  shouldPassActorInput?: boolean | null
                  tenancy?: 'SINGLE_TENANT' | 'MULTI_TENANT' | null
                  isConsoleAuthEnabled?: boolean | null
                  isTokenlessEnabled?: boolean | null
                } | null
                exampleRunInput?: { body?: string; contentType?: string } | null
                isDeprecated?: boolean | null
              }
            }
            output: unknown
            outputFormat: 'json'
            status: 413
          }
        | {
            input: {
              json: {
                name?: string | null
                description?: string | null
                title?: string | null
                isPublic?: boolean
                actorPermissionLevel?: 'LIMITED_PERMISSIONS' | 'FULL_PERMISSIONS'
                seoTitle?: string | null
                seoDescription?: string | null
                restartOnError?: boolean
                versions?: unknown[]
                categories?: string[] | null
                defaultRunOptions?: {
                  build?: string
                  timeoutSecs?: number
                  memoryMbytes?: number
                  restartOnError?: boolean | null
                  maxItems?: number | null
                  maxTotalChargeUsd?: number | null
                  isMaxTotalChargeUsdSetByUser?: boolean | null
                  forcePermissionLevel?: unknown | null
                }
                actorStandby?: {
                  isEnabled?: boolean | null
                  desiredRequestsPerActorRun?: number | null
                  maxRequestsPerActorRun?: number | null
                  idleTimeoutSecs?: number | null
                  build?: string | null
                  memoryMbytes?: number | null
                  disableStandbyFieldsOverride?: boolean | null
                  shouldPassActorInput?: boolean | null
                  tenancy?: 'SINGLE_TENANT' | 'MULTI_TENANT' | null
                  isConsoleAuthEnabled?: boolean | null
                  isTokenlessEnabled?: boolean | null
                } | null
                exampleRunInput?: { body?: string; contentType?: string } | null
                isDeprecated?: boolean | null
              }
            }
            output: unknown
            outputFormat: 'json'
            status: 415
          }
        | {
            input: {
              json: {
                name?: string | null
                description?: string | null
                title?: string | null
                isPublic?: boolean
                actorPermissionLevel?: 'LIMITED_PERMISSIONS' | 'FULL_PERMISSIONS'
                seoTitle?: string | null
                seoDescription?: string | null
                restartOnError?: boolean
                versions?: unknown[]
                categories?: string[] | null
                defaultRunOptions?: {
                  build?: string
                  timeoutSecs?: number
                  memoryMbytes?: number
                  restartOnError?: boolean | null
                  maxItems?: number | null
                  maxTotalChargeUsd?: number | null
                  isMaxTotalChargeUsdSetByUser?: boolean | null
                  forcePermissionLevel?: unknown | null
                }
                actorStandby?: {
                  isEnabled?: boolean | null
                  desiredRequestsPerActorRun?: number | null
                  maxRequestsPerActorRun?: number | null
                  idleTimeoutSecs?: number | null
                  build?: string | null
                  memoryMbytes?: number | null
                  disableStandbyFieldsOverride?: boolean | null
                  shouldPassActorInput?: boolean | null
                  tenancy?: 'SINGLE_TENANT' | 'MULTI_TENANT' | null
                  isConsoleAuthEnabled?: boolean | null
                  isTokenlessEnabled?: boolean | null
                } | null
                exampleRunInput?: { body?: string; contentType?: string } | null
                isDeprecated?: boolean | null
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/actors/:actorId': {
      $get:
        | {
            input: { param: { actorId: string } }
            output: unknown
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 405 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 429 }
      $put:
        | {
            input: { param: { actorId: string } } & {
              json: {
                name?: string
                description?: string | null
                isPublic?: boolean
                actorPermissionLevel?: unknown
                seoTitle?: string | null
                seoDescription?: string | null
                title?: string | null
                restartOnError?: boolean
                versions?: unknown[]
                pricingInfos?: (
                  | ({
                      apifyMarginPercentage: number
                      createdAt: string
                      startedAt: string
                      notifiedAboutFutureChangeAt?: string | null
                      notifiedAboutChangeAt?: string | null
                      notifiedAboutRentalToPpePriceChangeAt?: string | null
                      reasonForChange?: string | null
                      isPriceChangeNotificationSuppressed?: boolean
                      forceContainsSignificantPriceChange?: boolean
                    } & {
                      pricingModel: 'PAY_PER_EVENT'
                      pricingPerEvent: {
                        actorChargeEvents?: {
                          [key: string]: {
                            eventTitle: string
                            eventDescription: string
                            eventPriceUsd?: number
                            eventTieredPricingUsd?: {
                              [key: string]: { tieredEventPriceUsd: number }
                            }
                            isPrimaryEvent?: boolean | null
                            isOneTimeEvent?: boolean | null
                          }
                        }
                      }
                      minimalMaxTotalChargeUsd?: number | null
                      isPPEPlatformUsagePaidByUser?: boolean | null
                    })
                  | {
                      pricingModel: 'PRICE_PER_DATASET_ITEM'
                      unitName: string
                      pricePerUnitUsd?: number
                      tieredPricing?: { [key: string]: { tieredPricePerUnitUsd: number } }
                    }
                  | {
                      pricingModel: 'FLAT_PRICE_PER_MONTH'
                      trialMinutes: number
                      pricePerUnitUsd: number
                    }
                  | { pricingModel: 'FREE' }
                )[]
                categories?: string[] | null
                defaultRunOptions?: unknown | null
                taggedBuilds?: { [key: string]: { buildId: string } | null } | null
                actorStandby?: unknown | null
                exampleRunInput?: unknown | null
                isDeprecated?: boolean | null
              }
            }
            output: unknown
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { actorId: string } } & {
              json: {
                name?: string
                description?: string | null
                isPublic?: boolean
                actorPermissionLevel?: unknown
                seoTitle?: string | null
                seoDescription?: string | null
                title?: string | null
                restartOnError?: boolean
                versions?: unknown[]
                pricingInfos?: (
                  | ({
                      apifyMarginPercentage: number
                      createdAt: string
                      startedAt: string
                      notifiedAboutFutureChangeAt?: string | null
                      notifiedAboutChangeAt?: string | null
                      notifiedAboutRentalToPpePriceChangeAt?: string | null
                      reasonForChange?: string | null
                      isPriceChangeNotificationSuppressed?: boolean
                      forceContainsSignificantPriceChange?: boolean
                    } & {
                      pricingModel: 'PAY_PER_EVENT'
                      pricingPerEvent: {
                        actorChargeEvents?: {
                          [key: string]: {
                            eventTitle: string
                            eventDescription: string
                            eventPriceUsd?: number
                            eventTieredPricingUsd?: {
                              [key: string]: { tieredEventPriceUsd: number }
                            }
                            isPrimaryEvent?: boolean | null
                            isOneTimeEvent?: boolean | null
                          }
                        }
                      }
                      minimalMaxTotalChargeUsd?: number | null
                      isPPEPlatformUsagePaidByUser?: boolean | null
                    })
                  | {
                      pricingModel: 'PRICE_PER_DATASET_ITEM'
                      unitName: string
                      pricePerUnitUsd?: number
                      tieredPricing?: { [key: string]: { tieredPricePerUnitUsd: number } }
                    }
                  | {
                      pricingModel: 'FLAT_PRICE_PER_MONTH'
                      trialMinutes: number
                      pricePerUnitUsd: number
                    }
                  | { pricingModel: 'FREE' }
                )[]
                categories?: string[] | null
                defaultRunOptions?: unknown | null
                taggedBuilds?: { [key: string]: { buildId: string } | null } | null
                actorStandby?: unknown | null
                exampleRunInput?: unknown | null
                isDeprecated?: boolean | null
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { actorId: string } } & {
              json: {
                name?: string
                description?: string | null
                isPublic?: boolean
                actorPermissionLevel?: unknown
                seoTitle?: string | null
                seoDescription?: string | null
                title?: string | null
                restartOnError?: boolean
                versions?: unknown[]
                pricingInfos?: (
                  | ({
                      apifyMarginPercentage: number
                      createdAt: string
                      startedAt: string
                      notifiedAboutFutureChangeAt?: string | null
                      notifiedAboutChangeAt?: string | null
                      notifiedAboutRentalToPpePriceChangeAt?: string | null
                      reasonForChange?: string | null
                      isPriceChangeNotificationSuppressed?: boolean
                      forceContainsSignificantPriceChange?: boolean
                    } & {
                      pricingModel: 'PAY_PER_EVENT'
                      pricingPerEvent: {
                        actorChargeEvents?: {
                          [key: string]: {
                            eventTitle: string
                            eventDescription: string
                            eventPriceUsd?: number
                            eventTieredPricingUsd?: {
                              [key: string]: { tieredEventPriceUsd: number }
                            }
                            isPrimaryEvent?: boolean | null
                            isOneTimeEvent?: boolean | null
                          }
                        }
                      }
                      minimalMaxTotalChargeUsd?: number | null
                      isPPEPlatformUsagePaidByUser?: boolean | null
                    })
                  | {
                      pricingModel: 'PRICE_PER_DATASET_ITEM'
                      unitName: string
                      pricePerUnitUsd?: number
                      tieredPricing?: { [key: string]: { tieredPricePerUnitUsd: number } }
                    }
                  | {
                      pricingModel: 'FLAT_PRICE_PER_MONTH'
                      trialMinutes: number
                      pricePerUnitUsd: number
                    }
                  | { pricingModel: 'FREE' }
                )[]
                categories?: string[] | null
                defaultRunOptions?: unknown | null
                taggedBuilds?: { [key: string]: { buildId: string } | null } | null
                actorStandby?: unknown | null
                exampleRunInput?: unknown | null
                isDeprecated?: boolean | null
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { actorId: string } } & {
              json: {
                name?: string
                description?: string | null
                isPublic?: boolean
                actorPermissionLevel?: unknown
                seoTitle?: string | null
                seoDescription?: string | null
                title?: string | null
                restartOnError?: boolean
                versions?: unknown[]
                pricingInfos?: (
                  | ({
                      apifyMarginPercentage: number
                      createdAt: string
                      startedAt: string
                      notifiedAboutFutureChangeAt?: string | null
                      notifiedAboutChangeAt?: string | null
                      notifiedAboutRentalToPpePriceChangeAt?: string | null
                      reasonForChange?: string | null
                      isPriceChangeNotificationSuppressed?: boolean
                      forceContainsSignificantPriceChange?: boolean
                    } & {
                      pricingModel: 'PAY_PER_EVENT'
                      pricingPerEvent: {
                        actorChargeEvents?: {
                          [key: string]: {
                            eventTitle: string
                            eventDescription: string
                            eventPriceUsd?: number
                            eventTieredPricingUsd?: {
                              [key: string]: { tieredEventPriceUsd: number }
                            }
                            isPrimaryEvent?: boolean | null
                            isOneTimeEvent?: boolean | null
                          }
                        }
                      }
                      minimalMaxTotalChargeUsd?: number | null
                      isPPEPlatformUsagePaidByUser?: boolean | null
                    })
                  | {
                      pricingModel: 'PRICE_PER_DATASET_ITEM'
                      unitName: string
                      pricePerUnitUsd?: number
                      tieredPricing?: { [key: string]: { tieredPricePerUnitUsd: number } }
                    }
                  | {
                      pricingModel: 'FLAT_PRICE_PER_MONTH'
                      trialMinutes: number
                      pricePerUnitUsd: number
                    }
                  | { pricingModel: 'FREE' }
                )[]
                categories?: string[] | null
                defaultRunOptions?: unknown | null
                taggedBuilds?: { [key: string]: { buildId: string } | null } | null
                actorStandby?: unknown | null
                exampleRunInput?: unknown | null
                isDeprecated?: boolean | null
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { actorId: string } } & {
              json: {
                name?: string
                description?: string | null
                isPublic?: boolean
                actorPermissionLevel?: unknown
                seoTitle?: string | null
                seoDescription?: string | null
                title?: string | null
                restartOnError?: boolean
                versions?: unknown[]
                pricingInfos?: (
                  | ({
                      apifyMarginPercentage: number
                      createdAt: string
                      startedAt: string
                      notifiedAboutFutureChangeAt?: string | null
                      notifiedAboutChangeAt?: string | null
                      notifiedAboutRentalToPpePriceChangeAt?: string | null
                      reasonForChange?: string | null
                      isPriceChangeNotificationSuppressed?: boolean
                      forceContainsSignificantPriceChange?: boolean
                    } & {
                      pricingModel: 'PAY_PER_EVENT'
                      pricingPerEvent: {
                        actorChargeEvents?: {
                          [key: string]: {
                            eventTitle: string
                            eventDescription: string
                            eventPriceUsd?: number
                            eventTieredPricingUsd?: {
                              [key: string]: { tieredEventPriceUsd: number }
                            }
                            isPrimaryEvent?: boolean | null
                            isOneTimeEvent?: boolean | null
                          }
                        }
                      }
                      minimalMaxTotalChargeUsd?: number | null
                      isPPEPlatformUsagePaidByUser?: boolean | null
                    })
                  | {
                      pricingModel: 'PRICE_PER_DATASET_ITEM'
                      unitName: string
                      pricePerUnitUsd?: number
                      tieredPricing?: { [key: string]: { tieredPricePerUnitUsd: number } }
                    }
                  | {
                      pricingModel: 'FLAT_PRICE_PER_MONTH'
                      trialMinutes: number
                      pricePerUnitUsd: number
                    }
                  | { pricingModel: 'FREE' }
                )[]
                categories?: string[] | null
                defaultRunOptions?: unknown | null
                taggedBuilds?: { [key: string]: { buildId: string } | null } | null
                actorStandby?: unknown | null
                exampleRunInput?: unknown | null
                isDeprecated?: boolean | null
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { actorId: string } } & {
              json: {
                name?: string
                description?: string | null
                isPublic?: boolean
                actorPermissionLevel?: unknown
                seoTitle?: string | null
                seoDescription?: string | null
                title?: string | null
                restartOnError?: boolean
                versions?: unknown[]
                pricingInfos?: (
                  | ({
                      apifyMarginPercentage: number
                      createdAt: string
                      startedAt: string
                      notifiedAboutFutureChangeAt?: string | null
                      notifiedAboutChangeAt?: string | null
                      notifiedAboutRentalToPpePriceChangeAt?: string | null
                      reasonForChange?: string | null
                      isPriceChangeNotificationSuppressed?: boolean
                      forceContainsSignificantPriceChange?: boolean
                    } & {
                      pricingModel: 'PAY_PER_EVENT'
                      pricingPerEvent: {
                        actorChargeEvents?: {
                          [key: string]: {
                            eventTitle: string
                            eventDescription: string
                            eventPriceUsd?: number
                            eventTieredPricingUsd?: {
                              [key: string]: { tieredEventPriceUsd: number }
                            }
                            isPrimaryEvent?: boolean | null
                            isOneTimeEvent?: boolean | null
                          }
                        }
                      }
                      minimalMaxTotalChargeUsd?: number | null
                      isPPEPlatformUsagePaidByUser?: boolean | null
                    })
                  | {
                      pricingModel: 'PRICE_PER_DATASET_ITEM'
                      unitName: string
                      pricePerUnitUsd?: number
                      tieredPricing?: { [key: string]: { tieredPricePerUnitUsd: number } }
                    }
                  | {
                      pricingModel: 'FLAT_PRICE_PER_MONTH'
                      trialMinutes: number
                      pricePerUnitUsd: number
                    }
                  | { pricingModel: 'FREE' }
                )[]
                categories?: string[] | null
                defaultRunOptions?: unknown | null
                taggedBuilds?: { [key: string]: { buildId: string } | null } | null
                actorStandby?: unknown | null
                exampleRunInput?: unknown | null
                isDeprecated?: boolean | null
              }
            }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { actorId: string } } & {
              json: {
                name?: string
                description?: string | null
                isPublic?: boolean
                actorPermissionLevel?: unknown
                seoTitle?: string | null
                seoDescription?: string | null
                title?: string | null
                restartOnError?: boolean
                versions?: unknown[]
                pricingInfos?: (
                  | ({
                      apifyMarginPercentage: number
                      createdAt: string
                      startedAt: string
                      notifiedAboutFutureChangeAt?: string | null
                      notifiedAboutChangeAt?: string | null
                      notifiedAboutRentalToPpePriceChangeAt?: string | null
                      reasonForChange?: string | null
                      isPriceChangeNotificationSuppressed?: boolean
                      forceContainsSignificantPriceChange?: boolean
                    } & {
                      pricingModel: 'PAY_PER_EVENT'
                      pricingPerEvent: {
                        actorChargeEvents?: {
                          [key: string]: {
                            eventTitle: string
                            eventDescription: string
                            eventPriceUsd?: number
                            eventTieredPricingUsd?: {
                              [key: string]: { tieredEventPriceUsd: number }
                            }
                            isPrimaryEvent?: boolean | null
                            isOneTimeEvent?: boolean | null
                          }
                        }
                      }
                      minimalMaxTotalChargeUsd?: number | null
                      isPPEPlatformUsagePaidByUser?: boolean | null
                    })
                  | {
                      pricingModel: 'PRICE_PER_DATASET_ITEM'
                      unitName: string
                      pricePerUnitUsd?: number
                      tieredPricing?: { [key: string]: { tieredPricePerUnitUsd: number } }
                    }
                  | {
                      pricingModel: 'FLAT_PRICE_PER_MONTH'
                      trialMinutes: number
                      pricePerUnitUsd: number
                    }
                  | { pricingModel: 'FREE' }
                )[]
                categories?: string[] | null
                defaultRunOptions?: unknown | null
                taggedBuilds?: { [key: string]: { buildId: string } | null } | null
                actorStandby?: unknown | null
                exampleRunInput?: unknown | null
                isDeprecated?: boolean | null
              }
            }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { actorId: string } } & {
              json: {
                name?: string
                description?: string | null
                isPublic?: boolean
                actorPermissionLevel?: unknown
                seoTitle?: string | null
                seoDescription?: string | null
                title?: string | null
                restartOnError?: boolean
                versions?: unknown[]
                pricingInfos?: (
                  | ({
                      apifyMarginPercentage: number
                      createdAt: string
                      startedAt: string
                      notifiedAboutFutureChangeAt?: string | null
                      notifiedAboutChangeAt?: string | null
                      notifiedAboutRentalToPpePriceChangeAt?: string | null
                      reasonForChange?: string | null
                      isPriceChangeNotificationSuppressed?: boolean
                      forceContainsSignificantPriceChange?: boolean
                    } & {
                      pricingModel: 'PAY_PER_EVENT'
                      pricingPerEvent: {
                        actorChargeEvents?: {
                          [key: string]: {
                            eventTitle: string
                            eventDescription: string
                            eventPriceUsd?: number
                            eventTieredPricingUsd?: {
                              [key: string]: { tieredEventPriceUsd: number }
                            }
                            isPrimaryEvent?: boolean | null
                            isOneTimeEvent?: boolean | null
                          }
                        }
                      }
                      minimalMaxTotalChargeUsd?: number | null
                      isPPEPlatformUsagePaidByUser?: boolean | null
                    })
                  | {
                      pricingModel: 'PRICE_PER_DATASET_ITEM'
                      unitName: string
                      pricePerUnitUsd?: number
                      tieredPricing?: { [key: string]: { tieredPricePerUnitUsd: number } }
                    }
                  | {
                      pricingModel: 'FLAT_PRICE_PER_MONTH'
                      trialMinutes: number
                      pricePerUnitUsd: number
                    }
                  | { pricingModel: 'FREE' }
                )[]
                categories?: string[] | null
                defaultRunOptions?: unknown | null
                taggedBuilds?: { [key: string]: { buildId: string } | null } | null
                actorStandby?: unknown | null
                exampleRunInput?: unknown | null
                isDeprecated?: boolean | null
              }
            }
            output: {}
            outputFormat: string
            status: 415
          }
        | {
            input: { param: { actorId: string } } & {
              json: {
                name?: string
                description?: string | null
                isPublic?: boolean
                actorPermissionLevel?: unknown
                seoTitle?: string | null
                seoDescription?: string | null
                title?: string | null
                restartOnError?: boolean
                versions?: unknown[]
                pricingInfos?: (
                  | ({
                      apifyMarginPercentage: number
                      createdAt: string
                      startedAt: string
                      notifiedAboutFutureChangeAt?: string | null
                      notifiedAboutChangeAt?: string | null
                      notifiedAboutRentalToPpePriceChangeAt?: string | null
                      reasonForChange?: string | null
                      isPriceChangeNotificationSuppressed?: boolean
                      forceContainsSignificantPriceChange?: boolean
                    } & {
                      pricingModel: 'PAY_PER_EVENT'
                      pricingPerEvent: {
                        actorChargeEvents?: {
                          [key: string]: {
                            eventTitle: string
                            eventDescription: string
                            eventPriceUsd?: number
                            eventTieredPricingUsd?: {
                              [key: string]: { tieredEventPriceUsd: number }
                            }
                            isPrimaryEvent?: boolean | null
                            isOneTimeEvent?: boolean | null
                          }
                        }
                      }
                      minimalMaxTotalChargeUsd?: number | null
                      isPPEPlatformUsagePaidByUser?: boolean | null
                    })
                  | {
                      pricingModel: 'PRICE_PER_DATASET_ITEM'
                      unitName: string
                      pricePerUnitUsd?: number
                      tieredPricing?: { [key: string]: { tieredPricePerUnitUsd: number } }
                    }
                  | {
                      pricingModel: 'FLAT_PRICE_PER_MONTH'
                      trialMinutes: number
                      pricePerUnitUsd: number
                    }
                  | { pricingModel: 'FREE' }
                )[]
                categories?: string[] | null
                defaultRunOptions?: unknown | null
                taggedBuilds?: { [key: string]: { buildId: string } | null } | null
                actorStandby?: unknown | null
                exampleRunInput?: unknown | null
                isDeprecated?: boolean | null
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
      $delete:
        | {
            input: { param: { actorId: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 405 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 429 }
    }
  } & {
    '/v2/actors/:actorId/versions': {
      $get:
        | {
            input: { param: { actorId: string } }
            output: { data: { total: number; items: unknown[] } }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 405 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 429 }
      $post:
        | {
            input: { param: { actorId: string } } & {
              json: {
                versionNumber: string
                sourceType: unknown
                envVars?: unknown[]
                applyEnvVarsToBuild?: boolean | null
                buildTag?: string | null
                sourceFiles?: unknown
                gitRepoUrl?: string
                tarballUrl?: string
                gitHubGistUrl?: string
                actorPath?: string | null
              }
            }
            output: {
              data: {
                versionNumber: string
                sourceType: unknown | null
                envVars?: unknown[] | null
                applyEnvVarsToBuild?: boolean | null
                buildTag?: string | null
                sourceFiles?: unknown
                gitRepoUrl?: string | null
                tarballUrl?: string | null
                gitHubGistUrl?: string | null
                actorPath?: string | null
                githubWebhookId?: number | null
                gitlabWebhookId?: number | null
                bitbucketWebhookId?: string | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { actorId: string } } & {
              json: {
                versionNumber: string
                sourceType: unknown
                envVars?: unknown[]
                applyEnvVarsToBuild?: boolean | null
                buildTag?: string | null
                sourceFiles?: unknown
                gitRepoUrl?: string
                tarballUrl?: string
                gitHubGistUrl?: string
                actorPath?: string | null
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { actorId: string } } & {
              json: {
                versionNumber: string
                sourceType: unknown
                envVars?: unknown[]
                applyEnvVarsToBuild?: boolean | null
                buildTag?: string | null
                sourceFiles?: unknown
                gitRepoUrl?: string
                tarballUrl?: string
                gitHubGistUrl?: string
                actorPath?: string | null
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { actorId: string } } & {
              json: {
                versionNumber: string
                sourceType: unknown
                envVars?: unknown[]
                applyEnvVarsToBuild?: boolean | null
                buildTag?: string | null
                sourceFiles?: unknown
                gitRepoUrl?: string
                tarballUrl?: string
                gitHubGistUrl?: string
                actorPath?: string | null
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { actorId: string } } & {
              json: {
                versionNumber: string
                sourceType: unknown
                envVars?: unknown[]
                applyEnvVarsToBuild?: boolean | null
                buildTag?: string | null
                sourceFiles?: unknown
                gitRepoUrl?: string
                tarballUrl?: string
                gitHubGistUrl?: string
                actorPath?: string | null
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { actorId: string } } & {
              json: {
                versionNumber: string
                sourceType: unknown
                envVars?: unknown[]
                applyEnvVarsToBuild?: boolean | null
                buildTag?: string | null
                sourceFiles?: unknown
                gitRepoUrl?: string
                tarballUrl?: string
                gitHubGistUrl?: string
                actorPath?: string | null
              }
            }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { actorId: string } } & {
              json: {
                versionNumber: string
                sourceType: unknown
                envVars?: unknown[]
                applyEnvVarsToBuild?: boolean | null
                buildTag?: string | null
                sourceFiles?: unknown
                gitRepoUrl?: string
                tarballUrl?: string
                gitHubGistUrl?: string
                actorPath?: string | null
              }
            }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { actorId: string } } & {
              json: {
                versionNumber: string
                sourceType: unknown
                envVars?: unknown[]
                applyEnvVarsToBuild?: boolean | null
                buildTag?: string | null
                sourceFiles?: unknown
                gitRepoUrl?: string
                tarballUrl?: string
                gitHubGistUrl?: string
                actorPath?: string | null
              }
            }
            output: {}
            outputFormat: string
            status: 415
          }
        | {
            input: { param: { actorId: string } } & {
              json: {
                versionNumber: string
                sourceType: unknown
                envVars?: unknown[]
                applyEnvVarsToBuild?: boolean | null
                buildTag?: string | null
                sourceFiles?: unknown
                gitRepoUrl?: string
                tarballUrl?: string
                gitHubGistUrl?: string
                actorPath?: string | null
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/actors/:actorId/versions/:versionNumber': {
      $get:
        | {
            input: { param: { versionNumber: string; actorId: string } }
            output: unknown
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { versionNumber: string; actorId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { versionNumber: string; actorId: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { versionNumber: string; actorId: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { versionNumber: string; actorId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { versionNumber: string; actorId: string } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { versionNumber: string; actorId: string } }
            output: {}
            outputFormat: string
            status: 429
          }
      $delete:
        | {
            input: { param: { actorId: string; versionNumber: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { actorId: string; versionNumber: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { actorId: string; versionNumber: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { actorId: string; versionNumber: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { actorId: string; versionNumber: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { actorId: string; versionNumber: string } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { actorId: string; versionNumber: string } }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/actors/:actorId/versions/:versionNumber/build-on-push': {
      $put:
        | {
            input: { param: { actorId: string; versionNumber: string } } & {
              json: { providerId: string; enabled: boolean }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { actorId: string; versionNumber: string } } & {
              json: { providerId: string; enabled: boolean }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { actorId: string; versionNumber: string } } & {
              json: { providerId: string; enabled: boolean }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { actorId: string; versionNumber: string } } & {
              json: { providerId: string; enabled: boolean }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { actorId: string; versionNumber: string } } & {
              json: { providerId: string; enabled: boolean }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { actorId: string; versionNumber: string } } & {
              json: { providerId: string; enabled: boolean }
            }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { actorId: string; versionNumber: string } } & {
              json: { providerId: string; enabled: boolean }
            }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { actorId: string; versionNumber: string } } & {
              json: { providerId: string; enabled: boolean }
            }
            output: {}
            outputFormat: string
            status: 415
          }
        | {
            input: { param: { actorId: string; versionNumber: string } } & {
              json: { providerId: string; enabled: boolean }
            }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/actors/:actorId/versions/:versionNumber/env-vars': {
      $get:
        | {
            input: { param: { actorId: string; versionNumber: string } }
            output: { data: { total: number; items: unknown[] } }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { actorId: string; versionNumber: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { actorId: string; versionNumber: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { actorId: string; versionNumber: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { actorId: string; versionNumber: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { actorId: string; versionNumber: string } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { actorId: string; versionNumber: string } }
            output: {}
            outputFormat: string
            status: 429
          }
      $post:
        | {
            input: { param: { actorId: string; versionNumber: string } } & {
              json: { name: string; value: string; isSecret?: boolean | null }
            }
            output: {
              data: { name: string; value?: string; isSecret?: boolean | null; valueHash?: string }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { actorId: string; versionNumber: string } } & {
              json: { name: string; value: string; isSecret?: boolean | null }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { actorId: string; versionNumber: string } } & {
              json: { name: string; value: string; isSecret?: boolean | null }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { actorId: string; versionNumber: string } } & {
              json: { name: string; value: string; isSecret?: boolean | null }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { actorId: string; versionNumber: string } } & {
              json: { name: string; value: string; isSecret?: boolean | null }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { actorId: string; versionNumber: string } } & {
              json: { name: string; value: string; isSecret?: boolean | null }
            }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { actorId: string; versionNumber: string } } & {
              json: { name: string; value: string; isSecret?: boolean | null }
            }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { actorId: string; versionNumber: string } } & {
              json: { name: string; value: string; isSecret?: boolean | null }
            }
            output: {}
            outputFormat: string
            status: 415
          }
        | {
            input: { param: { actorId: string; versionNumber: string } } & {
              json: { name: string; value: string; isSecret?: boolean | null }
            }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/actors/:actorId/versions/:versionNumber/env-vars/:envVarName': {
      $get:
        | {
            input: { param: { envVarName: string; actorId: string; versionNumber: string } }
            output: unknown
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { envVarName: string; actorId: string; versionNumber: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { envVarName: string; actorId: string; versionNumber: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { envVarName: string; actorId: string; versionNumber: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { envVarName: string; actorId: string; versionNumber: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { envVarName: string; actorId: string; versionNumber: string } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { envVarName: string; actorId: string; versionNumber: string } }
            output: {}
            outputFormat: string
            status: 429
          }
      $delete:
        | {
            input: { param: { envVarName: string; actorId: string; versionNumber: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { envVarName: string; actorId: string; versionNumber: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { envVarName: string; actorId: string; versionNumber: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { envVarName: string; actorId: string; versionNumber: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { envVarName: string; actorId: string; versionNumber: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { envVarName: string; actorId: string; versionNumber: string } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { envVarName: string; actorId: string; versionNumber: string } }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/actors/:actorId/webhooks': {
      $get:
        | {
            input: { param: { actorId: string } }
            output: { data: { items: unknown[] } }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 405 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 429 }
    }
  } & {
    '/v2/actors/:actorId/oauth-connections': {
      $get:
        | {
            input: { param: { actorId: string } }
            output: {
              data: {
                total: number
                items: {
                  _id: string
                  actorId: string
                  oAuthProviderType: 'CUSTOM' | 'GOOGLE'
                  createdAt: string
                  modifiedAt: string
                  credentials?: {
                    clientId?: string
                    scope?: string
                    label?: string
                    imageUrl?: string
                  }
                }[]
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 405 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 429 }
    }
  } & {
    '/v2/actors/:actorId/builds': {
      $get:
        | {
            input: { param: { actorId: string } }
            output: unknown
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 405 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 429 }
      $post:
        | {
            input: { param: { actorId: string } } & {
              query: { version: string; useCache?: string; betaPackages?: string; tag?: string }
            }
            output: {
              data: {
                id: string
                actId: string
                userId: string
                startedAt: string
                finishedAt?: string | null
                status:
                  | 'READY'
                  | 'RUNNING'
                  | 'SUCCEEDED'
                  | 'FAILED'
                  | 'TIMING-OUT'
                  | 'TIMED-OUT'
                  | 'ABORTING'
                  | 'ABORTED'
                meta: {
                  origin: unknown
                  clientIp?: string
                  userAgent?: string
                  githubActionsRunUrl?: string
                  actorRunId?: string
                  webhookDispatchId?: string
                }
                stats?: {
                  durationMillis?: number
                  runTimeSecs?: number
                  computeUnits?: number
                  imageSizeBytes?: number | null
                } | null
                options?: {
                  useCache?: boolean | null
                  betaPackages?: boolean | null
                  memoryMbytes?: number | null
                  diskMbytes?: number | null
                  tag?: string | null
                  debug?: boolean | null
                } | null
                usage?: { ACTOR_COMPUTE_UNITS?: number | null } | null
                usageTotalUsd?: number | null
                usageUsd?: unknown | null
                inputSchema?: string | null
                readme?: string | null
                changelog?: string | null
                exitCode?: number | null
                gitCommitId?: string
                gitBranchName?: string
                createdByOrganizationMemberUserId?: string
                buildNumber: string
                imageDigest?: string | null
                actVersion?: {
                  sourceType?:
                    | 'SOURCE_FILES'
                    | 'GIT_REPO'
                    | 'TARBALL'
                    | 'GITHUB_GIST'
                    | 'SOURCE_CODE'
                  buildTag?: string | null
                  versionNumber?: string
                  gitRepoUrl?: string
                  sourceFiles?: {
                    format?: 'BASE64' | 'TEXT'
                    content?: string | null
                    name: string
                  }[]
                  gitHubGistUrl?: string
                  tarballUrl?: string
                  actorPath?: string | null
                }
                actorDefinition?: {
                  actorSpecification?: 1
                  name?: string
                  title?: string
                  description?: string
                  version?: string
                  buildTag?: string
                  meta?: { templateId?: string; generatedBy?: string }
                  environmentVariables?: { [key: string]: string }
                  dockerfile?: string
                  dockerContextDir?: string
                  readme?: string | null
                  input?: { [key: string]: unknown } | null
                  output?: { [key: string]: unknown } | null
                  changelog?: string | null
                  storages?: {
                    dataset?: { [key: string]: unknown }
                    datasets?: { [key: string]: { [key: string]: unknown } }
                    keyValueStore?: { [key: string]: unknown }
                  }
                  defaultMemoryMbytes?: string | number
                  minMemoryMbytes?: number
                  maxMemoryMbytes?: number
                  usesStandbyMode?: boolean
                  webServerSchema?: { [key: string]: unknown }
                  webServerMcpPath?: string
                } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { actorId: string } } & {
              query: { version: string; useCache?: string; betaPackages?: string; tag?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { actorId: string } } & {
              query: { version: string; useCache?: string; betaPackages?: string; tag?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { actorId: string } } & {
              query: { version: string; useCache?: string; betaPackages?: string; tag?: string }
            }
            output: {}
            outputFormat: string
            status: 402
          }
        | {
            input: { param: { actorId: string } } & {
              query: { version: string; useCache?: string; betaPackages?: string; tag?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { actorId: string } } & {
              query: { version: string; useCache?: string; betaPackages?: string; tag?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { actorId: string } } & {
              query: { version: string; useCache?: string; betaPackages?: string; tag?: string }
            }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { actorId: string } } & {
              query: { version: string; useCache?: string; betaPackages?: string; tag?: string }
            }
            output: {}
            outputFormat: string
            status: 408
          }
        | {
            input: { param: { actorId: string } } & {
              query: { version: string; useCache?: string; betaPackages?: string; tag?: string }
            }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/actors/:actorId/builds/default': {
      $get:
        | {
            input: { param: { actorId: string } }
            output: unknown
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 405 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 408 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 429 }
    }
  } & {
    '/v2/actors/:actorId/builds/:buildId/openapi.json': {
      $get:
        | {
            input: { param: { actorId: string; buildId: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { actorId: string; buildId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { actorId: string; buildId: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { actorId: string; buildId: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { actorId: string; buildId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { actorId: string; buildId: string } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { actorId: string; buildId: string } }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/actors/:actorId/builds/:buildId': {
      $get:
        | {
            input: { param: { actorId: string; buildId: string } }
            output: unknown
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { actorId: string; buildId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { actorId: string; buildId: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { actorId: string; buildId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { actorId: string; buildId: string } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { actorId: string; buildId: string } }
            output: {}
            outputFormat: string
            status: 408
          }
        | {
            input: { param: { actorId: string; buildId: string } }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/actors/:actorId/builds/:buildId/abort': {
      $post:
        | {
            input: { param: { actorId: string; buildId: string } }
            output: unknown
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { actorId: string; buildId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { actorId: string; buildId: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { actorId: string; buildId: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { actorId: string; buildId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { actorId: string; buildId: string } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { actorId: string; buildId: string } }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/actors/:actorId/runs': {
      $get:
        | {
            input: { param: { actorId: string } }
            output: { data: { items: unknown[] } }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 405 }
        | { input: { param: { actorId: string } }; output: {}; outputFormat: string; status: 429 }
      $post:
        | {
            input: { param: { actorId: string } } & {
              query: {
                timeout?: unknown
                memory?: unknown
                maxItems?: unknown
                maxTotalChargeUsd?: unknown
                restartOnError?: string
                build?: string
                webhooks?: string
                forcePermissionLevel?: 'LIMITED_PERMISSIONS' | 'FULL_PERMISSIONS'
              }
            } & { json: { [key: string]: unknown } }
            output: unknown
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { actorId: string } } & {
              query: {
                timeout?: unknown
                memory?: unknown
                maxItems?: unknown
                maxTotalChargeUsd?: unknown
                restartOnError?: string
                build?: string
                webhooks?: string
                forcePermissionLevel?: 'LIMITED_PERMISSIONS' | 'FULL_PERMISSIONS'
              }
            } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { actorId: string } } & {
              query: {
                timeout?: unknown
                memory?: unknown
                maxItems?: unknown
                maxTotalChargeUsd?: unknown
                restartOnError?: string
                build?: string
                webhooks?: string
                forcePermissionLevel?: 'LIMITED_PERMISSIONS' | 'FULL_PERMISSIONS'
              }
            } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { actorId: string } } & {
              query: {
                timeout?: unknown
                memory?: unknown
                maxItems?: unknown
                maxTotalChargeUsd?: unknown
                restartOnError?: string
                build?: string
                webhooks?: string
                forcePermissionLevel?: 'LIMITED_PERMISSIONS' | 'FULL_PERMISSIONS'
              }
            } & { json: { [key: string]: unknown } }
            output: unknown
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { actorId: string } } & {
              query: {
                timeout?: unknown
                memory?: unknown
                maxItems?: unknown
                maxTotalChargeUsd?: unknown
                restartOnError?: string
                build?: string
                webhooks?: string
                forcePermissionLevel?: 'LIMITED_PERMISSIONS' | 'FULL_PERMISSIONS'
              }
            } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { actorId: string } } & {
              query: {
                timeout?: unknown
                memory?: unknown
                maxItems?: unknown
                maxTotalChargeUsd?: unknown
                restartOnError?: string
                build?: string
                webhooks?: string
                forcePermissionLevel?: 'LIMITED_PERMISSIONS' | 'FULL_PERMISSIONS'
              }
            } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { actorId: string } } & {
              query: {
                timeout?: unknown
                memory?: unknown
                maxItems?: unknown
                maxTotalChargeUsd?: unknown
                restartOnError?: string
                build?: string
                webhooks?: string
                forcePermissionLevel?: 'LIMITED_PERMISSIONS' | 'FULL_PERMISSIONS'
              }
            } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { actorId: string } } & {
              query: {
                timeout?: unknown
                memory?: unknown
                maxItems?: unknown
                maxTotalChargeUsd?: unknown
                restartOnError?: string
                build?: string
                webhooks?: string
                forcePermissionLevel?: 'LIMITED_PERMISSIONS' | 'FULL_PERMISSIONS'
              }
            } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 408
          }
        | {
            input: { param: { actorId: string } } & {
              query: {
                timeout?: unknown
                memory?: unknown
                maxItems?: unknown
                maxTotalChargeUsd?: unknown
                restartOnError?: string
                build?: string
                webhooks?: string
                forcePermissionLevel?: 'LIMITED_PERMISSIONS' | 'FULL_PERMISSIONS'
              }
            } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { actorId: string } } & {
              query: {
                timeout?: unknown
                memory?: unknown
                maxItems?: unknown
                maxTotalChargeUsd?: unknown
                restartOnError?: string
                build?: string
                webhooks?: string
                forcePermissionLevel?: 'LIMITED_PERMISSIONS' | 'FULL_PERMISSIONS'
              }
            } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 415
          }
        | {
            input: { param: { actorId: string } } & {
              query: {
                timeout?: unknown
                memory?: unknown
                maxItems?: unknown
                maxTotalChargeUsd?: unknown
                restartOnError?: string
                build?: string
                webhooks?: string
                forcePermissionLevel?: 'LIMITED_PERMISSIONS' | 'FULL_PERMISSIONS'
              }
            } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/actors/:actorId/run-sync': {
      $post:
        | {
            input: { param: { actorId: string } } & { json: { [key: string]: unknown } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { actorId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { actorId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { actorId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 402
          }
        | {
            input: { param: { actorId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { actorId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { actorId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 408
          }
        | {
            input: { param: { actorId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 415
          }
        | {
            input: { param: { actorId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 429
          }
      $get:
        | {
            input: { param: { actorId: string } } & { query: { outputRecordKey?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { actorId: string } } & { query: { outputRecordKey?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { actorId: string } } & { query: { outputRecordKey?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { actorId: string } } & { query: { outputRecordKey?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { actorId: string } } & { query: { outputRecordKey?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { actorId: string } } & { query: { outputRecordKey?: string } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { actorId: string } } & { query: { outputRecordKey?: string } }
            output: {}
            outputFormat: string
            status: 408
          }
        | {
            input: { param: { actorId: string } } & { query: { outputRecordKey?: string } }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/actors/:actorId/run-sync-get-dataset-items': {
      $post:
        | {
            input: { param: { actorId: string } } & { json: { [key: string]: unknown } }
            output: { [key: string]: unknown }[]
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { actorId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { actorId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { actorId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 402
          }
        | {
            input: { param: { actorId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { actorId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { actorId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 408
          }
        | {
            input: { param: { actorId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 429
          }
      $get:
        | {
            input: { param: { actorId: string } } & {
              query: {
                format?: string
                clean?: string
                limit?: unknown
                fields?: string
                outputFields?: string
                omit?: string
                unwind?: string
                flatten?: string
                desc?: string
                attachment?: string
                delimiter?: string
                bom?: string
                xmlRoot?: string
                xmlRow?: string
                skipHeaderRow?: string
                skipHidden?: string
                skipEmpty?: string
                simplified?: string
                view?: string
                skipFailedPages?: string
                feedTitle?: string
                feedDescription?: string
              }
            }
            output: { [key: string]: unknown }[]
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { actorId: string } } & {
              query: {
                format?: string
                clean?: string
                limit?: unknown
                fields?: string
                outputFields?: string
                omit?: string
                unwind?: string
                flatten?: string
                desc?: string
                attachment?: string
                delimiter?: string
                bom?: string
                xmlRoot?: string
                xmlRow?: string
                skipHeaderRow?: string
                skipHidden?: string
                skipEmpty?: string
                simplified?: string
                view?: string
                skipFailedPages?: string
                feedTitle?: string
                feedDescription?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { actorId: string } } & {
              query: {
                format?: string
                clean?: string
                limit?: unknown
                fields?: string
                outputFields?: string
                omit?: string
                unwind?: string
                flatten?: string
                desc?: string
                attachment?: string
                delimiter?: string
                bom?: string
                xmlRoot?: string
                xmlRow?: string
                skipHeaderRow?: string
                skipHidden?: string
                skipEmpty?: string
                simplified?: string
                view?: string
                skipFailedPages?: string
                feedTitle?: string
                feedDescription?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { actorId: string } } & {
              query: {
                format?: string
                clean?: string
                limit?: unknown
                fields?: string
                outputFields?: string
                omit?: string
                unwind?: string
                flatten?: string
                desc?: string
                attachment?: string
                delimiter?: string
                bom?: string
                xmlRoot?: string
                xmlRow?: string
                skipHeaderRow?: string
                skipHidden?: string
                skipEmpty?: string
                simplified?: string
                view?: string
                skipFailedPages?: string
                feedTitle?: string
                feedDescription?: string
              }
            }
            output: {}
            outputFormat: string
            status: 402
          }
        | {
            input: { param: { actorId: string } } & {
              query: {
                format?: string
                clean?: string
                limit?: unknown
                fields?: string
                outputFields?: string
                omit?: string
                unwind?: string
                flatten?: string
                desc?: string
                attachment?: string
                delimiter?: string
                bom?: string
                xmlRoot?: string
                xmlRow?: string
                skipHeaderRow?: string
                skipHidden?: string
                skipEmpty?: string
                simplified?: string
                view?: string
                skipFailedPages?: string
                feedTitle?: string
                feedDescription?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { actorId: string } } & {
              query: {
                format?: string
                clean?: string
                limit?: unknown
                fields?: string
                outputFields?: string
                omit?: string
                unwind?: string
                flatten?: string
                desc?: string
                attachment?: string
                delimiter?: string
                bom?: string
                xmlRoot?: string
                xmlRow?: string
                skipHeaderRow?: string
                skipHidden?: string
                skipEmpty?: string
                simplified?: string
                view?: string
                skipFailedPages?: string
                feedTitle?: string
                feedDescription?: string
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { actorId: string } } & {
              query: {
                format?: string
                clean?: string
                limit?: unknown
                fields?: string
                outputFields?: string
                omit?: string
                unwind?: string
                flatten?: string
                desc?: string
                attachment?: string
                delimiter?: string
                bom?: string
                xmlRoot?: string
                xmlRow?: string
                skipHeaderRow?: string
                skipHidden?: string
                skipEmpty?: string
                simplified?: string
                view?: string
                skipFailedPages?: string
                feedTitle?: string
                feedDescription?: string
              }
            }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { actorId: string } } & {
              query: {
                format?: string
                clean?: string
                limit?: unknown
                fields?: string
                outputFields?: string
                omit?: string
                unwind?: string
                flatten?: string
                desc?: string
                attachment?: string
                delimiter?: string
                bom?: string
                xmlRoot?: string
                xmlRow?: string
                skipHeaderRow?: string
                skipHidden?: string
                skipEmpty?: string
                simplified?: string
                view?: string
                skipFailedPages?: string
                feedTitle?: string
                feedDescription?: string
              }
            }
            output: {}
            outputFormat: string
            status: 408
          }
        | {
            input: { param: { actorId: string } } & {
              query: {
                format?: string
                clean?: string
                limit?: unknown
                fields?: string
                outputFields?: string
                omit?: string
                unwind?: string
                flatten?: string
                desc?: string
                attachment?: string
                delimiter?: string
                bom?: string
                xmlRoot?: string
                xmlRow?: string
                skipHeaderRow?: string
                skipHidden?: string
                skipEmpty?: string
                simplified?: string
                view?: string
                skipFailedPages?: string
                feedTitle?: string
                feedDescription?: string
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/actors/:actorId/validate-input': {
      $post:
        | {
            input: { param: { actorId: string } } & { query: { build?: string } } & {
              json: { [key: string]: unknown }
            }
            output: { valid: boolean }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { actorId: string } } & { query: { build?: string } } & {
              json: { [key: string]: unknown }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { actorId: string } } & { query: { build?: string } } & {
              json: { [key: string]: unknown }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { actorId: string } } & { query: { build?: string } } & {
              json: { [key: string]: unknown }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { actorId: string } } & { query: { build?: string } } & {
              json: { [key: string]: unknown }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { actorId: string } } & { query: { build?: string } } & {
              json: { [key: string]: unknown }
            }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { actorId: string } } & { query: { build?: string } } & {
              json: { [key: string]: unknown }
            }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { actorId: string } } & { query: { build?: string } } & {
              json: { [key: string]: unknown }
            }
            output: {}
            outputFormat: string
            status: 415
          }
        | {
            input: { param: { actorId: string } } & { query: { build?: string } } & {
              json: { [key: string]: unknown }
            }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/actors/:actorId/runs/last': {
      $get:
        | {
            input: { param: { actorId: string } } & {
              query: {
                status?: string
                origin?:
                  | 'DEVELOPMENT'
                  | 'WEB'
                  | 'API'
                  | 'SCHEDULER'
                  | 'TEST'
                  | 'WEBHOOK'
                  | 'ACTOR'
                  | 'CLI'
                  | 'CI'
                  | 'STANDBY'
                  | 'MCP'
                  | 'APIFY_AI'
              }
            }
            output: unknown
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { actorId: string } } & {
              query: {
                status?: string
                origin?:
                  | 'DEVELOPMENT'
                  | 'WEB'
                  | 'API'
                  | 'SCHEDULER'
                  | 'TEST'
                  | 'WEBHOOK'
                  | 'ACTOR'
                  | 'CLI'
                  | 'CI'
                  | 'STANDBY'
                  | 'MCP'
                  | 'APIFY_AI'
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { actorId: string } } & {
              query: {
                status?: string
                origin?:
                  | 'DEVELOPMENT'
                  | 'WEB'
                  | 'API'
                  | 'SCHEDULER'
                  | 'TEST'
                  | 'WEBHOOK'
                  | 'ACTOR'
                  | 'CLI'
                  | 'CI'
                  | 'STANDBY'
                  | 'MCP'
                  | 'APIFY_AI'
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { actorId: string } } & {
              query: {
                status?: string
                origin?:
                  | 'DEVELOPMENT'
                  | 'WEB'
                  | 'API'
                  | 'SCHEDULER'
                  | 'TEST'
                  | 'WEBHOOK'
                  | 'ACTOR'
                  | 'CLI'
                  | 'CI'
                  | 'STANDBY'
                  | 'MCP'
                  | 'APIFY_AI'
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { actorId: string } } & {
              query: {
                status?: string
                origin?:
                  | 'DEVELOPMENT'
                  | 'WEB'
                  | 'API'
                  | 'SCHEDULER'
                  | 'TEST'
                  | 'WEBHOOK'
                  | 'ACTOR'
                  | 'CLI'
                  | 'CI'
                  | 'STANDBY'
                  | 'MCP'
                  | 'APIFY_AI'
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { actorId: string } } & {
              query: {
                status?: string
                origin?:
                  | 'DEVELOPMENT'
                  | 'WEB'
                  | 'API'
                  | 'SCHEDULER'
                  | 'TEST'
                  | 'WEBHOOK'
                  | 'ACTOR'
                  | 'CLI'
                  | 'CI'
                  | 'STANDBY'
                  | 'MCP'
                  | 'APIFY_AI'
              }
            }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { actorId: string } } & {
              query: {
                status?: string
                origin?:
                  | 'DEVELOPMENT'
                  | 'WEB'
                  | 'API'
                  | 'SCHEDULER'
                  | 'TEST'
                  | 'WEBHOOK'
                  | 'ACTOR'
                  | 'CLI'
                  | 'CI'
                  | 'STANDBY'
                  | 'MCP'
                  | 'APIFY_AI'
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/actors/:actorId/runs/:runId': {
      $get:
        | {
            input: { param: { actorId: string; runId: string } }
            output: unknown
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { actorId: string; runId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { actorId: string; runId: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { actorId: string; runId: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { actorId: string; runId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { actorId: string; runId: string } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { actorId: string; runId: string } }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/actor-tasks': {
      $get:
        | {
            input: {}
            output: {
              data: {
                items: {
                  id: string
                  userId: string
                  actId: string
                  actName?: string | null
                  name: string
                  title?: string | null
                  username?: string | null
                  actUsername?: string | null
                  createdAt: string
                  modifiedAt: string
                  stats?: unknown | null
                  isPublic?: boolean
                }[]
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 405 }
        | { input: {}; output: {}; outputFormat: string; status: 429 }
      $post:
        | {
            input: {
              json: {
                actId: string
                name?: string
                options?: unknown | null
                input?: unknown | unknown[] | null
                title?: string | null
                description?: string | null
                actorStandby?: unknown | null
                publicConfig?: unknown
              }
            }
            output: { data: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                actId: string
                name?: string
                options?: unknown | null
                input?: unknown | unknown[] | null
                title?: string | null
                description?: string | null
                actorStandby?: unknown | null
                publicConfig?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                actId: string
                name?: string
                options?: unknown | null
                input?: unknown | unknown[] | null
                title?: string | null
                description?: string | null
                actorStandby?: unknown | null
                publicConfig?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                actId: string
                name?: string
                options?: unknown | null
                input?: unknown | unknown[] | null
                title?: string | null
                description?: string | null
                actorStandby?: unknown | null
                publicConfig?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                actId: string
                name?: string
                options?: unknown | null
                input?: unknown | unknown[] | null
                title?: string | null
                description?: string | null
                actorStandby?: unknown | null
                publicConfig?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: {
              json: {
                actId: string
                name?: string
                options?: unknown | null
                input?: unknown | unknown[] | null
                title?: string | null
                description?: string | null
                actorStandby?: unknown | null
                publicConfig?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: {
              json: {
                actId: string
                name?: string
                options?: unknown | null
                input?: unknown | unknown[] | null
                title?: string | null
                description?: string | null
                actorStandby?: unknown | null
                publicConfig?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 409
          }
        | {
            input: {
              json: {
                actId: string
                name?: string
                options?: unknown | null
                input?: unknown | unknown[] | null
                title?: string | null
                description?: string | null
                actorStandby?: unknown | null
                publicConfig?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: {
              json: {
                actId: string
                name?: string
                options?: unknown | null
                input?: unknown | unknown[] | null
                title?: string | null
                description?: string | null
                actorStandby?: unknown | null
                publicConfig?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 415
          }
        | {
            input: {
              json: {
                actId: string
                name?: string
                options?: unknown | null
                input?: unknown | unknown[] | null
                title?: string | null
                description?: string | null
                actorStandby?: unknown | null
                publicConfig?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/actor-tasks/:actorTaskId': {
      $get:
        | {
            input: { param: { actorTaskId: string } }
            output: {
              data: {
                id: string
                userId: string
                actId: string
                name: string
                nameLowerCase?: string
                username?: string | null
                createdAt: string
                modifiedAt: string
                removedAt?: string | null
                stats?: { totalRuns?: number; lastRunStartedAt?: string | null } | null
                options?: unknown | null
                input?: unknown | unknown[] | null
                title?: string | null
                description?: string | null
                actorStandby?: unknown | null
                standbyUrl?: string | null
                isPublic?: boolean
                publicConfig?: {
                  publishedAt?: string | null
                  seoTitle?: string | null
                  seoDescription?: string | null
                  inputSchemaFields?: string[] | null
                  datasetName?: string | null
                  datasetView?: string | null
                  categorization?: string | null
                  highlightedFields?: string[] | null
                  faq?: { question: string; answer: string }[] | null
                } | null
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 429
          }
      $put:
        | {
            input: { param: { actorTaskId: string } } & {
              json: {
                name?: string
                options?: {
                  build?: string | null
                  timeoutSecs?: number | null
                  memoryMbytes?: number | null
                  maxItems?: number | null
                  maxTotalChargeUsd?: number | null
                  restartOnError?: boolean | null
                  isMaxTotalChargeUsdSetByUser?: boolean | null
                  forcePermissionLevel?: unknown | null
                } | null
                input?: { [key: string]: unknown } | unknown[] | null
                title?: string | null
                description?: string | null
                actorStandby?: unknown | null
                publicConfig?: unknown
                isPublic?: boolean
              }
            }
            output: { data: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { actorTaskId: string } } & {
              json: {
                name?: string
                options?: {
                  build?: string | null
                  timeoutSecs?: number | null
                  memoryMbytes?: number | null
                  maxItems?: number | null
                  maxTotalChargeUsd?: number | null
                  restartOnError?: boolean | null
                  isMaxTotalChargeUsdSetByUser?: boolean | null
                  forcePermissionLevel?: unknown | null
                } | null
                input?: { [key: string]: unknown } | unknown[] | null
                title?: string | null
                description?: string | null
                actorStandby?: unknown | null
                publicConfig?: unknown
                isPublic?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { actorTaskId: string } } & {
              json: {
                name?: string
                options?: {
                  build?: string | null
                  timeoutSecs?: number | null
                  memoryMbytes?: number | null
                  maxItems?: number | null
                  maxTotalChargeUsd?: number | null
                  restartOnError?: boolean | null
                  isMaxTotalChargeUsdSetByUser?: boolean | null
                  forcePermissionLevel?: unknown | null
                } | null
                input?: { [key: string]: unknown } | unknown[] | null
                title?: string | null
                description?: string | null
                actorStandby?: unknown | null
                publicConfig?: unknown
                isPublic?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { actorTaskId: string } } & {
              json: {
                name?: string
                options?: {
                  build?: string | null
                  timeoutSecs?: number | null
                  memoryMbytes?: number | null
                  maxItems?: number | null
                  maxTotalChargeUsd?: number | null
                  restartOnError?: boolean | null
                  isMaxTotalChargeUsdSetByUser?: boolean | null
                  forcePermissionLevel?: unknown | null
                } | null
                input?: { [key: string]: unknown } | unknown[] | null
                title?: string | null
                description?: string | null
                actorStandby?: unknown | null
                publicConfig?: unknown
                isPublic?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { actorTaskId: string } } & {
              json: {
                name?: string
                options?: {
                  build?: string | null
                  timeoutSecs?: number | null
                  memoryMbytes?: number | null
                  maxItems?: number | null
                  maxTotalChargeUsd?: number | null
                  restartOnError?: boolean | null
                  isMaxTotalChargeUsdSetByUser?: boolean | null
                  forcePermissionLevel?: unknown | null
                } | null
                input?: { [key: string]: unknown } | unknown[] | null
                title?: string | null
                description?: string | null
                actorStandby?: unknown | null
                publicConfig?: unknown
                isPublic?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { actorTaskId: string } } & {
              json: {
                name?: string
                options?: {
                  build?: string | null
                  timeoutSecs?: number | null
                  memoryMbytes?: number | null
                  maxItems?: number | null
                  maxTotalChargeUsd?: number | null
                  restartOnError?: boolean | null
                  isMaxTotalChargeUsdSetByUser?: boolean | null
                  forcePermissionLevel?: unknown | null
                } | null
                input?: { [key: string]: unknown } | unknown[] | null
                title?: string | null
                description?: string | null
                actorStandby?: unknown | null
                publicConfig?: unknown
                isPublic?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { actorTaskId: string } } & {
              json: {
                name?: string
                options?: {
                  build?: string | null
                  timeoutSecs?: number | null
                  memoryMbytes?: number | null
                  maxItems?: number | null
                  maxTotalChargeUsd?: number | null
                  restartOnError?: boolean | null
                  isMaxTotalChargeUsdSetByUser?: boolean | null
                  forcePermissionLevel?: unknown | null
                } | null
                input?: { [key: string]: unknown } | unknown[] | null
                title?: string | null
                description?: string | null
                actorStandby?: unknown | null
                publicConfig?: unknown
                isPublic?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 409
          }
        | {
            input: { param: { actorTaskId: string } } & {
              json: {
                name?: string
                options?: {
                  build?: string | null
                  timeoutSecs?: number | null
                  memoryMbytes?: number | null
                  maxItems?: number | null
                  maxTotalChargeUsd?: number | null
                  restartOnError?: boolean | null
                  isMaxTotalChargeUsdSetByUser?: boolean | null
                  forcePermissionLevel?: unknown | null
                } | null
                input?: { [key: string]: unknown } | unknown[] | null
                title?: string | null
                description?: string | null
                actorStandby?: unknown | null
                publicConfig?: unknown
                isPublic?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { actorTaskId: string } } & {
              json: {
                name?: string
                options?: {
                  build?: string | null
                  timeoutSecs?: number | null
                  memoryMbytes?: number | null
                  maxItems?: number | null
                  maxTotalChargeUsd?: number | null
                  restartOnError?: boolean | null
                  isMaxTotalChargeUsdSetByUser?: boolean | null
                  forcePermissionLevel?: unknown | null
                } | null
                input?: { [key: string]: unknown } | unknown[] | null
                title?: string | null
                description?: string | null
                actorStandby?: unknown | null
                publicConfig?: unknown
                isPublic?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 415
          }
        | {
            input: { param: { actorTaskId: string } } & {
              json: {
                name?: string
                options?: {
                  build?: string | null
                  timeoutSecs?: number | null
                  memoryMbytes?: number | null
                  maxItems?: number | null
                  maxTotalChargeUsd?: number | null
                  restartOnError?: boolean | null
                  isMaxTotalChargeUsdSetByUser?: boolean | null
                  forcePermissionLevel?: unknown | null
                } | null
                input?: { [key: string]: unknown } | unknown[] | null
                title?: string | null
                description?: string | null
                actorStandby?: unknown | null
                publicConfig?: unknown
                isPublic?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
      $delete:
        | {
            input: { param: { actorTaskId: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/actor-tasks/:actorTaskId/input': {
      $get:
        | {
            input: { param: { actorTaskId: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 429
          }
      $put:
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 415
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/actor-tasks/:actorTaskId/webhooks': {
      $get:
        | {
            input: { param: { actorTaskId: string } }
            output: {
              data: {
                items: {
                  id: string
                  createdAt: string
                  modifiedAt: string
                  userId: string
                  isAdHoc?: boolean | null
                  isEnabled?: boolean
                  actionType?: string
                  isApifyIntegration?: boolean | null
                  shouldInterpolateStrings?: boolean | null
                  eventTypes: unknown[]
                  condition: unknown
                  ignoreSslErrors: boolean
                  doNotRetry?: boolean | null
                  requestUrl?: string | null
                  payloadTemplate?: string | null
                  headersTemplate?: string | null
                  title?: string | null
                  description?: string | null
                  slackMessage?: {
                    userIntegrationId?: string
                    channelId?: string
                    messageTemplate?: string
                  }
                  googleMail?: {
                    userIntegrationId?: string
                    emailTo?: string[]
                    subject?: string
                    body?: string
                    attachmentFormat?: string | null
                    attachmentTransformation?: unknown
                  }
                  googleDrive?: {
                    userIntegrationId?: string
                    filename?: string
                    format?: string | null
                    transformation?: { fields?: string[]; omit?: string[] }
                  }
                  githubIssue?: {
                    userIntegrationId?: string
                    repository?: string
                    title?: string
                    body?: string
                  }
                  lastDispatch?: {
                    status: unknown
                    finishedAt?: string | null
                    removedAt?: string | null
                  } | null
                  stats?: { totalDispatches?: number } | null
                }[]
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/actor-tasks/:actorTaskId/runs': {
      $get:
        | {
            input: { param: { actorTaskId: string } }
            output: {
              data: {
                total: number
                offset: number
                limit: number
                desc: boolean
                count: number
              } & {
                items: {
                  id: string
                  actId: string
                  userId?: string
                  actorTaskId?: string | null
                  status: unknown
                  startedAt: string
                  finishedAt?: string | null
                  buildId: string
                  buildNumber?: string
                  buildNumberInt?: number
                  meta: {
                    origin: unknown
                    clientIp?: string | null
                    userAgent?: string | null
                    scheduleId?: string | null
                    scheduledAt?: string | null
                    actorRunId?: string
                    webhookDispatchId?: string
                    scheduledAct2Id?: string
                    scheduledActorTaskId?: string
                  }
                  usageTotalUsd: number
                  defaultKeyValueStoreId: string
                  defaultDatasetId: string
                  defaultRequestQueueId: string
                  standby?: unknown | null
                }[]
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 429
          }
      $post:
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {
              data: {
                id: string
                actId: string
                userId: string
                actorTaskId?: string | null
                startedAt: string
                finishedAt?: string | null
                status: unknown
                statusMessage?: string | null
                isStatusMessageTerminal?: boolean | null
                meta: unknown
                pricingInfo?: unknown
                stats: {
                  inputBodyLen?: number | null
                  migrationCount?: number
                  rebootCount?: number
                  restartCount?: number
                  resurrectCount?: number
                  memAvgBytes?: number
                  memMaxBytes?: number
                  memCurrentBytes?: number
                  cpuAvgUsage?: number
                  cpuMaxUsage?: number
                  cpuCurrentUsage?: number
                  netRxBytes?: number
                  netTxBytes?: number
                  durationMillis?: number
                  runTimeSecs?: number
                  metamorph?: number
                  computeUnits?: number
                }
                chargedEventCounts?: { [key: string]: number }
                accountedChargedEventCounts?: { [key: string]: number } | null
                eventUsage?: { [key: string]: { eventTotalUsd: number; eventTitle: string } }
                externalChargedTotalUsd?: number
                standby?: {
                  deployment:
                    | 'SINGLE_TENANT'
                    | 'MULTI_TENANT_OWNER_PAID'
                    | 'MULTI_TENANT_FREE_USERS'
                    | 'MULTI_TENANT_PAYING_USERS'
                } | null
                integrationTracking?: unknown
                createdByOrganizationMemberUserId?: string
                consoleUrl?: string
                output?: { [key: string]: string }
                options: {
                  build: string
                  timeoutSecs: number
                  memoryMbytes: number
                  diskMbytes: number
                  restartOnError?: boolean | null
                  maxItems?: number | null
                  maxTotalChargeUsd?: number | null
                  isMaxTotalChargeUsdSetByUser?: boolean
                }
                buildId: string
                exitCode?: number | null
                generalAccess?: unknown | null
                defaultKeyValueStoreId: string
                defaultDatasetId: string
                defaultRequestQueueId: string
                storageIds?: {
                  datasets?: { default?: string }
                  keyValueStores?: { default?: string }
                  requestQueues?: { default?: string }
                }
                buildNumber?: string | null
                containerUrl?: string
                isContainerServerReady?: boolean | null
                gitBranchName?: string | null
                usage?: {
                  ACTOR_COMPUTE_UNITS?: number | null
                  DATASET_READS?: number | null
                  DATASET_WRITES?: number | null
                  KEY_VALUE_STORE_READS?: number | null
                  KEY_VALUE_STORE_WRITES?: number | null
                  KEY_VALUE_STORE_LISTS?: number | null
                  REQUEST_QUEUE_READS?: number | null
                  REQUEST_QUEUE_WRITES?: number | null
                  DATA_TRANSFER_INTERNAL_GBYTES?: number | null
                  DATA_TRANSFER_EXTERNAL_GBYTES?: number | null
                  PROXY_RESIDENTIAL_TRANSFER_GBYTES?: number | null
                  PROXY_SERPS?: number | null
                  PROXY_UNBLOCKER_UNITS?: number | null
                } | null
                usageTotalUsd?: number | null
                usageUsd?: {
                  ACTOR_COMPUTE_UNITS?: number | null
                  DATASET_READS?: number | null
                  DATASET_WRITES?: number | null
                  KEY_VALUE_STORE_READS?: number | null
                  KEY_VALUE_STORE_WRITES?: number | null
                  KEY_VALUE_STORE_LISTS?: number | null
                  REQUEST_QUEUE_READS?: number | null
                  REQUEST_QUEUE_WRITES?: number | null
                  DATA_TRANSFER_INTERNAL_GBYTES?: number | null
                  DATA_TRANSFER_EXTERNAL_GBYTES?: number | null
                  PROXY_RESIDENTIAL_TRANSFER_GBYTES?: number | null
                  PROXY_SERPS?: number | null
                  PROXY_UNBLOCKER_UNITS?: number | null
                } | null
                metamorphs?:
                  | {
                      createdAt: string
                      actorId: string
                      buildId: string
                      inputKey?: string | null
                      buildTags?: string[]
                    }[]
                  | null
                platformUsageBillingModel?: string
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 402
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 415
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/actor-tasks/:actorTaskId/run-sync': {
      $get:
        | {
            input: { param: { actorTaskId: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 408
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 429
          }
      $post:
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 402
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 408
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 415
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/actor-tasks/:actorTaskId/run-sync-get-dataset-items': {
      $get:
        | {
            input: { param: { actorTaskId: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 402
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 408
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 429
          }
      $post:
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 402
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 408
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 415
          }
        | {
            input: { param: { actorTaskId: string } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/actor-tasks/:actorTaskId/runs/last': {
      $get:
        | {
            input: { param: { actorTaskId: string } }
            output: { data: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { actorTaskId: string } }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/actor-runs': {
      $get:
        | {
            input: {
              query: {
                status?: unknown
                startedAfter?: string
                startedBefore?: string
                deployment?: unknown
              }
            }
            output: unknown
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                status?: unknown
                startedAfter?: string
                startedBefore?: string
                deployment?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                status?: unknown
                startedAfter?: string
                startedBefore?: string
                deployment?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                status?: unknown
                startedAfter?: string
                startedBefore?: string
                deployment?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: {
                status?: unknown
                startedAfter?: string
                startedBefore?: string
                deployment?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: {
              query: {
                status?: unknown
                startedAfter?: string
                startedBefore?: string
                deployment?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/actor-runs/:runId': {
      $get:
        | {
            input: { param: { runId: string } } & { query: { waitForFinish?: unknown } }
            output: unknown
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { runId: string } } & { query: { waitForFinish?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { runId: string } } & { query: { waitForFinish?: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { runId: string } } & { query: { waitForFinish?: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { runId: string } } & { query: { waitForFinish?: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { runId: string } } & { query: { waitForFinish?: unknown } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { runId: string } } & { query: { waitForFinish?: unknown } }
            output: unknown
            outputFormat: 'json'
            status: 408
          }
        | {
            input: { param: { runId: string } } & { query: { waitForFinish?: unknown } }
            output: {}
            outputFormat: string
            status: 429
          }
      $put:
        | {
            input: { param: { runId: string } } & {
              json: {
                runId?: string
                statusMessage?: string
                isStatusMessageTerminal?: boolean
                generalAccess?:
                  | 'ANYONE_WITH_ID_CAN_READ'
                  | 'ANYONE_WITH_NAME_CAN_READ'
                  | 'FOLLOW_USER_SETTING'
                  | 'RESTRICTED'
              }
            }
            output: { data: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { runId: string } } & {
              json: {
                runId?: string
                statusMessage?: string
                isStatusMessageTerminal?: boolean
                generalAccess?:
                  | 'ANYONE_WITH_ID_CAN_READ'
                  | 'ANYONE_WITH_NAME_CAN_READ'
                  | 'FOLLOW_USER_SETTING'
                  | 'RESTRICTED'
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { runId: string } } & {
              json: {
                runId?: string
                statusMessage?: string
                isStatusMessageTerminal?: boolean
                generalAccess?:
                  | 'ANYONE_WITH_ID_CAN_READ'
                  | 'ANYONE_WITH_NAME_CAN_READ'
                  | 'FOLLOW_USER_SETTING'
                  | 'RESTRICTED'
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { runId: string } } & {
              json: {
                runId?: string
                statusMessage?: string
                isStatusMessageTerminal?: boolean
                generalAccess?:
                  | 'ANYONE_WITH_ID_CAN_READ'
                  | 'ANYONE_WITH_NAME_CAN_READ'
                  | 'FOLLOW_USER_SETTING'
                  | 'RESTRICTED'
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { runId: string } } & {
              json: {
                runId?: string
                statusMessage?: string
                isStatusMessageTerminal?: boolean
                generalAccess?:
                  | 'ANYONE_WITH_ID_CAN_READ'
                  | 'ANYONE_WITH_NAME_CAN_READ'
                  | 'FOLLOW_USER_SETTING'
                  | 'RESTRICTED'
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { runId: string } } & {
              json: {
                runId?: string
                statusMessage?: string
                isStatusMessageTerminal?: boolean
                generalAccess?:
                  | 'ANYONE_WITH_ID_CAN_READ'
                  | 'ANYONE_WITH_NAME_CAN_READ'
                  | 'FOLLOW_USER_SETTING'
                  | 'RESTRICTED'
              }
            }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { runId: string } } & {
              json: {
                runId?: string
                statusMessage?: string
                isStatusMessageTerminal?: boolean
                generalAccess?:
                  | 'ANYONE_WITH_ID_CAN_READ'
                  | 'ANYONE_WITH_NAME_CAN_READ'
                  | 'FOLLOW_USER_SETTING'
                  | 'RESTRICTED'
              }
            }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { runId: string } } & {
              json: {
                runId?: string
                statusMessage?: string
                isStatusMessageTerminal?: boolean
                generalAccess?:
                  | 'ANYONE_WITH_ID_CAN_READ'
                  | 'ANYONE_WITH_NAME_CAN_READ'
                  | 'FOLLOW_USER_SETTING'
                  | 'RESTRICTED'
              }
            }
            output: {}
            outputFormat: string
            status: 415
          }
        | {
            input: { param: { runId: string } } & {
              json: {
                runId?: string
                statusMessage?: string
                isStatusMessageTerminal?: boolean
                generalAccess?:
                  | 'ANYONE_WITH_ID_CAN_READ'
                  | 'ANYONE_WITH_NAME_CAN_READ'
                  | 'FOLLOW_USER_SETTING'
                  | 'RESTRICTED'
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
      $delete:
        | { input: { param: { runId: string } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { runId: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { runId: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { runId: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { runId: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { runId: string } }; output: {}; outputFormat: string; status: 405 }
        | { input: { param: { runId: string } }; output: {}; outputFormat: string; status: 429 }
    }
  } & {
    '/v2/actor-runs/:runId/charge': {
      $post:
        | {
            input: { param: { runId: string } } & { header: { 'idempotency-key': string } } & {
              json: { eventName: string; count: number; requestId?: string }
            }
            output: {}
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { runId: string } } & { header: { 'idempotency-key': string } } & {
              json: { eventName: string; count: number; requestId?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { runId: string } } & { header: { 'idempotency-key': string } } & {
              json: { eventName: string; count: number; requestId?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { runId: string } } & { header: { 'idempotency-key': string } } & {
              json: { eventName: string; count: number; requestId?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { runId: string } } & { header: { 'idempotency-key': string } } & {
              json: { eventName: string; count: number; requestId?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { runId: string } } & { header: { 'idempotency-key': string } } & {
              json: { eventName: string; count: number; requestId?: string }
            }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { runId: string } } & { header: { 'idempotency-key': string } } & {
              json: { eventName: string; count: number; requestId?: string }
            }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { runId: string } } & { header: { 'idempotency-key': string } } & {
              json: { eventName: string; count: number; requestId?: string }
            }
            output: {}
            outputFormat: string
            status: 415
          }
        | {
            input: { param: { runId: string } } & { header: { 'idempotency-key': string } } & {
              json: { eventName: string; count: number; requestId?: string }
            }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/actor-builds': {
      $get:
        | {
            input: {}
            output: {
              data: {
                items: {
                  id: string
                  actId?: string
                  userId?: string
                  status: unknown
                  startedAt: string
                  finishedAt?: string | null
                  usageTotalUsd?: number
                  buildNumber: string
                  buildNumberInt?: number
                  meta?: unknown
                }[]
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 405 }
        | { input: {}; output: {}; outputFormat: string; status: 429 }
    }
  } & {
    '/v2/actor-builds/:buildId': {
      $get:
        | {
            input: { param: { buildId: string } } & { query: { waitForFinish?: unknown } }
            output: unknown
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { buildId: string } } & { query: { waitForFinish?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { buildId: string } } & { query: { waitForFinish?: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { buildId: string } } & { query: { waitForFinish?: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { buildId: string } } & { query: { waitForFinish?: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { buildId: string } } & { query: { waitForFinish?: unknown } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { buildId: string } } & { query: { waitForFinish?: unknown } }
            output: {}
            outputFormat: string
            status: 408
          }
        | {
            input: { param: { buildId: string } } & { query: { waitForFinish?: unknown } }
            output: {}
            outputFormat: string
            status: 429
          }
      $delete:
        | { input: { param: { buildId: string } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { buildId: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { buildId: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { buildId: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { buildId: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { buildId: string } }; output: {}; outputFormat: string; status: 405 }
        | { input: { param: { buildId: string } }; output: {}; outputFormat: string; status: 429 }
    }
  } & {
    '/v2/actor-builds/:buildId/abort': {
      $post:
        | {
            input: { param: { buildId: string } }
            output: unknown
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { buildId: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { buildId: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { buildId: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { buildId: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { buildId: string } }; output: {}; outputFormat: string; status: 405 }
        | { input: { param: { buildId: string } }; output: {}; outputFormat: string; status: 429 }
    }
  } & {
    '/v2/actor-builds/:buildId/openapi.json': {
      $get:
        | {
            input: { param: { buildId: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { buildId: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { buildId: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { buildId: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { buildId: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { buildId: string } }; output: {}; outputFormat: string; status: 405 }
        | { input: { param: { buildId: string } }; output: {}; outputFormat: string; status: 429 }
    }
  } & {
    '/v2/actor-oauth-accounts/:connectionId/accounts': {
      $get:
        | {
            input: { param: { connectionId: string } }
            output: { data: { total: number; items: unknown[] } }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { connectionId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { connectionId: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { connectionId: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { connectionId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { connectionId: string } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { connectionId: string } }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/actor-oauth-accounts/:accountId': {
      $get:
        | {
            input: { param: { accountId: string } }
            output: {
              data: {
                _id: string
                userId: string
                connectionId: string
                createdAt: string
                modifiedAt: string
                authorizedAt?: string | null
                description?: string | null
                data: { [key: string]: unknown }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { accountId: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { accountId: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { accountId: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { accountId: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { accountId: string } }; output: {}; outputFormat: string; status: 405 }
        | { input: { param: { accountId: string } }; output: {}; outputFormat: string; status: 429 }
    }
  } & {
    '/v2/key-value-stores': {
      $get:
        | {
            input: { query: { ownership?: unknown } }
            output: {
              data: {
                unnamed?: boolean
                items: {
                  id: string
                  name?: string | null
                  title?: string | null
                  userId?: string | null
                  username?: string | null
                  createdAt: string
                  modifiedAt: string
                  accessedAt: string
                  actId?: string | null
                  actRunId?: string | null
                  schema?: { [key: string]: unknown } | string | null
                  generalAccess?: unknown | null
                  stats?: {
                    readCount?: number
                    writeCount?: number
                    deleteCount?: number
                    listCount?: number
                    s3StorageBytes?: number
                  }
                }[]
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { ownership?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { ownership?: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { ownership?: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { ownership?: unknown } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { query: { ownership?: unknown } }
            output: {}
            outputFormat: string
            status: 429
          }
      $post:
        | {
            input: { query: { name?: string } }
            output: {
              data: {
                id: string
                name?: string | null
                title?: string | null
                userId?: string | null
                username?: string | null
                createdAt: string
                modifiedAt: string
                accessedAt: string
                actId?: string | null
                actRunId?: string | null
                consoleUrl?: string
                keysPublicUrl?: string
                recordsPublicUrl?: string
                schema?: { [key: string]: unknown } | null
                urlSigningSecretKey?: string | null
                generalAccess?: unknown | null
                stats?: {
                  readCount?: number
                  writeCount?: number
                  deleteCount?: number
                  listCount?: number
                  s3StorageBytes?: number
                  storageBytes?: number
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { name?: string } }
            output: unknown
            outputFormat: 'json'
            status: 201
          }
        | { input: { query: { name?: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { query: { name?: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { query: { name?: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { query: { name?: string } }; output: {}; outputFormat: string; status: 405 }
        | { input: { query: { name?: string } }; output: {}; outputFormat: string; status: 429 }
    }
  } & {
    '/v2/key-value-stores/:storeId/records/:recordKey': {
      $head: {
        input: { param: { storeId: string; recordKey: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/v2/datasets': {
      $get:
        | {
            input: { query: { unnamed?: string; ownership?: 'ownedByMe' | 'sharedWithMe' } }
            output: {
              data: {
                unnamed?: boolean
                items: {
                  id: string
                  name?: string | null
                  userId: string
                  createdAt: string
                  modifiedAt: string
                  accessedAt: string
                  itemCount: number
                  cleanItemCount: number
                  actId?: string | null
                  actRunId?: string | null
                  title?: string | null
                  username?: string
                  generalAccess?: unknown | null
                  stats?: unknown
                }[]
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { unnamed?: string; ownership?: 'ownedByMe' | 'sharedWithMe' } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { unnamed?: string; ownership?: 'ownedByMe' | 'sharedWithMe' } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { unnamed?: string; ownership?: 'ownedByMe' | 'sharedWithMe' } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { unnamed?: string; ownership?: 'ownedByMe' | 'sharedWithMe' } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { query: { unnamed?: string; ownership?: 'ownedByMe' | 'sharedWithMe' } }
            output: {}
            outputFormat: string
            status: 429
          }
      $post:
        | {
            input: { query: { name?: string } }
            output: {
              data: {
                id: string
                name?: string | null
                title?: string | null
                userId: string
                createdAt: string
                modifiedAt: string
                accessedAt: string
                itemCount: number
                cleanItemCount: number
                actId?: string | null
                actRunId?: string | null
                fields?: string[] | null
                schema?: { [key: string]: unknown } | null
                consoleUrl: string
                itemsPublicUrl?: string
                urlSigningSecretKey?: string | null
                generalAccess?: unknown | null
                stats?: {
                  readCount?: number
                  writeCount?: number
                  storageBytes?: number
                  inflatedBytes?: number
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { name?: string } }
            output: unknown
            outputFormat: 'json'
            status: 201
          }
        | { input: { query: { name?: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { query: { name?: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { query: { name?: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { query: { name?: string } }; output: {}; outputFormat: string; status: 405 }
        | { input: { query: { name?: string } }; output: {}; outputFormat: string; status: 429 }
    }
  } & {
    '/v2/datasets/:datasetId/items': {
      $head:
        | { input: { param: { datasetId: string } }; output: {}; outputFormat: string; status: 200 }
        | { input: { param: { datasetId: string } }; output: {}; outputFormat: string; status: 400 }
    }
  } & {
    '/v2/request-queues': {
      $get:
        | {
            input: { query: { ownership?: unknown } }
            output: {
              data: {
                unnamed?: boolean
                items: {
                  id: unknown
                  name?: string | null
                  title?: string | null
                  userId: unknown
                  username?: string
                  createdAt: unknown
                  modifiedAt: unknown
                  accessedAt: unknown
                  expireAt?: string
                  totalRequestCount: unknown
                  handledRequestCount: unknown
                  pendingRequestCount: unknown
                  actId?: string | null
                  actRunId?: string | null
                  hadMultipleClients: unknown
                  generalAccess?: unknown | null
                  stats?: {
                    deleteCount?: number
                    headItemReadCount?: number
                    readCount?: number
                    writeCount?: number
                    s3StorageBytes?: number
                    dynamodbStorageBytes?: number
                  }
                }[]
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { ownership?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { ownership?: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { ownership?: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { ownership?: unknown } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { query: { ownership?: unknown } }
            output: {}
            outputFormat: string
            status: 429
          }
      $post:
        | {
            input: { query: { name?: string } }
            output: {
              data: {
                id: string
                name?: string | null
                title?: string | null
                userId: string
                actId?: string | null
                actRunId?: string | null
                createdAt: string
                modifiedAt: string
                accessedAt: string
                totalRequestCount: number
                handledRequestCount: number
                pendingRequestCount: number
                hadMultipleClients: boolean
                consoleUrl: string
                stats?: {
                  deleteCount?: number
                  headItemReadCount?: number
                  readCount?: number
                  storageBytes?: number
                  writeCount?: number
                }
                generalAccess?: unknown | null
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { name?: string } }
            output: unknown
            outputFormat: 'json'
            status: 201
          }
        | { input: { query: { name?: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { query: { name?: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { query: { name?: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { query: { name?: string } }; output: {}; outputFormat: string; status: 405 }
        | { input: { query: { name?: string } }; output: {}; outputFormat: string; status: 429 }
    }
  } & {
    '/v2/webhooks': {
      $get:
        | {
            input: {}
            output: {
              data: {
                items: {
                  id: string
                  createdAt: string
                  modifiedAt: string
                  userId: string
                  isAdHoc?: boolean | null
                  isApifyIntegration?: boolean
                  isEnabled?: boolean
                  actionType?: string
                  shouldInterpolateStrings?: boolean | null
                  eventTypes: unknown[]
                  condition: unknown
                  ignoreSslErrors: boolean
                  doNotRetry: boolean
                  requestUrl?: string | null
                  headersTemplate?: string | null
                  title?: string | null
                  description?: string | null
                  slackMessage?: unknown
                  googleMail?: unknown
                  googleDrive?: unknown
                  githubIssue?: unknown
                  lastDispatch?: unknown | null
                  stats?: unknown | null
                }[]
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 405 }
        | { input: {}; output: {}; outputFormat: string; status: 429 }
      $post:
        | {
            input: {
              json: {
                isAdHoc?: boolean | null
                eventTypes: (
                  | 'ACTOR.BUILD.ABORTED'
                  | 'ACTOR.BUILD.CREATED'
                  | 'ACTOR.BUILD.FAILED'
                  | 'ACTOR.BUILD.SUCCEEDED'
                  | 'ACTOR.BUILD.TIMED_OUT'
                  | 'ACTOR.RUN.ABORTED'
                  | 'ACTOR.RUN.CREATED'
                  | 'ACTOR.RUN.FAILED'
                  | 'ACTOR.RUN.RESURRECTED'
                  | 'ACTOR.RUN.SUCCEEDED'
                  | 'ACTOR.RUN.TIMED_OUT'
                  | 'TEST'
                )[]
                condition: {
                  actorId?: string | null
                  actorTaskId?: string | null
                  actorRunId?: string | null
                }
                idempotencyKey?: string | null
                ignoreSslErrors?: boolean | null
                doNotRetry?: boolean | null
                requestUrl: string
                payloadTemplate?: string | null
                headersTemplate?: string | null
                description?: string | null
                shouldInterpolateStrings?: boolean | null
              }
            }
            output: { data: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                isAdHoc?: boolean | null
                eventTypes: (
                  | 'ACTOR.BUILD.ABORTED'
                  | 'ACTOR.BUILD.CREATED'
                  | 'ACTOR.BUILD.FAILED'
                  | 'ACTOR.BUILD.SUCCEEDED'
                  | 'ACTOR.BUILD.TIMED_OUT'
                  | 'ACTOR.RUN.ABORTED'
                  | 'ACTOR.RUN.CREATED'
                  | 'ACTOR.RUN.FAILED'
                  | 'ACTOR.RUN.RESURRECTED'
                  | 'ACTOR.RUN.SUCCEEDED'
                  | 'ACTOR.RUN.TIMED_OUT'
                  | 'TEST'
                )[]
                condition: {
                  actorId?: string | null
                  actorTaskId?: string | null
                  actorRunId?: string | null
                }
                idempotencyKey?: string | null
                ignoreSslErrors?: boolean | null
                doNotRetry?: boolean | null
                requestUrl: string
                payloadTemplate?: string | null
                headersTemplate?: string | null
                description?: string | null
                shouldInterpolateStrings?: boolean | null
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                isAdHoc?: boolean | null
                eventTypes: (
                  | 'ACTOR.BUILD.ABORTED'
                  | 'ACTOR.BUILD.CREATED'
                  | 'ACTOR.BUILD.FAILED'
                  | 'ACTOR.BUILD.SUCCEEDED'
                  | 'ACTOR.BUILD.TIMED_OUT'
                  | 'ACTOR.RUN.ABORTED'
                  | 'ACTOR.RUN.CREATED'
                  | 'ACTOR.RUN.FAILED'
                  | 'ACTOR.RUN.RESURRECTED'
                  | 'ACTOR.RUN.SUCCEEDED'
                  | 'ACTOR.RUN.TIMED_OUT'
                  | 'TEST'
                )[]
                condition: {
                  actorId?: string | null
                  actorTaskId?: string | null
                  actorRunId?: string | null
                }
                idempotencyKey?: string | null
                ignoreSslErrors?: boolean | null
                doNotRetry?: boolean | null
                requestUrl: string
                payloadTemplate?: string | null
                headersTemplate?: string | null
                description?: string | null
                shouldInterpolateStrings?: boolean | null
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                isAdHoc?: boolean | null
                eventTypes: (
                  | 'ACTOR.BUILD.ABORTED'
                  | 'ACTOR.BUILD.CREATED'
                  | 'ACTOR.BUILD.FAILED'
                  | 'ACTOR.BUILD.SUCCEEDED'
                  | 'ACTOR.BUILD.TIMED_OUT'
                  | 'ACTOR.RUN.ABORTED'
                  | 'ACTOR.RUN.CREATED'
                  | 'ACTOR.RUN.FAILED'
                  | 'ACTOR.RUN.RESURRECTED'
                  | 'ACTOR.RUN.SUCCEEDED'
                  | 'ACTOR.RUN.TIMED_OUT'
                  | 'TEST'
                )[]
                condition: {
                  actorId?: string | null
                  actorTaskId?: string | null
                  actorRunId?: string | null
                }
                idempotencyKey?: string | null
                ignoreSslErrors?: boolean | null
                doNotRetry?: boolean | null
                requestUrl: string
                payloadTemplate?: string | null
                headersTemplate?: string | null
                description?: string | null
                shouldInterpolateStrings?: boolean | null
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                isAdHoc?: boolean | null
                eventTypes: (
                  | 'ACTOR.BUILD.ABORTED'
                  | 'ACTOR.BUILD.CREATED'
                  | 'ACTOR.BUILD.FAILED'
                  | 'ACTOR.BUILD.SUCCEEDED'
                  | 'ACTOR.BUILD.TIMED_OUT'
                  | 'ACTOR.RUN.ABORTED'
                  | 'ACTOR.RUN.CREATED'
                  | 'ACTOR.RUN.FAILED'
                  | 'ACTOR.RUN.RESURRECTED'
                  | 'ACTOR.RUN.SUCCEEDED'
                  | 'ACTOR.RUN.TIMED_OUT'
                  | 'TEST'
                )[]
                condition: {
                  actorId?: string | null
                  actorTaskId?: string | null
                  actorRunId?: string | null
                }
                idempotencyKey?: string | null
                ignoreSslErrors?: boolean | null
                doNotRetry?: boolean | null
                requestUrl: string
                payloadTemplate?: string | null
                headersTemplate?: string | null
                description?: string | null
                shouldInterpolateStrings?: boolean | null
              }
            }
            output: unknown
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              json: {
                isAdHoc?: boolean | null
                eventTypes: (
                  | 'ACTOR.BUILD.ABORTED'
                  | 'ACTOR.BUILD.CREATED'
                  | 'ACTOR.BUILD.FAILED'
                  | 'ACTOR.BUILD.SUCCEEDED'
                  | 'ACTOR.BUILD.TIMED_OUT'
                  | 'ACTOR.RUN.ABORTED'
                  | 'ACTOR.RUN.CREATED'
                  | 'ACTOR.RUN.FAILED'
                  | 'ACTOR.RUN.RESURRECTED'
                  | 'ACTOR.RUN.SUCCEEDED'
                  | 'ACTOR.RUN.TIMED_OUT'
                  | 'TEST'
                )[]
                condition: {
                  actorId?: string | null
                  actorTaskId?: string | null
                  actorRunId?: string | null
                }
                idempotencyKey?: string | null
                ignoreSslErrors?: boolean | null
                doNotRetry?: boolean | null
                requestUrl: string
                payloadTemplate?: string | null
                headersTemplate?: string | null
                description?: string | null
                shouldInterpolateStrings?: boolean | null
              }
            }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: {
              json: {
                isAdHoc?: boolean | null
                eventTypes: (
                  | 'ACTOR.BUILD.ABORTED'
                  | 'ACTOR.BUILD.CREATED'
                  | 'ACTOR.BUILD.FAILED'
                  | 'ACTOR.BUILD.SUCCEEDED'
                  | 'ACTOR.BUILD.TIMED_OUT'
                  | 'ACTOR.RUN.ABORTED'
                  | 'ACTOR.RUN.CREATED'
                  | 'ACTOR.RUN.FAILED'
                  | 'ACTOR.RUN.RESURRECTED'
                  | 'ACTOR.RUN.SUCCEEDED'
                  | 'ACTOR.RUN.TIMED_OUT'
                  | 'TEST'
                )[]
                condition: {
                  actorId?: string | null
                  actorTaskId?: string | null
                  actorRunId?: string | null
                }
                idempotencyKey?: string | null
                ignoreSslErrors?: boolean | null
                doNotRetry?: boolean | null
                requestUrl: string
                payloadTemplate?: string | null
                headersTemplate?: string | null
                description?: string | null
                shouldInterpolateStrings?: boolean | null
              }
            }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: {
              json: {
                isAdHoc?: boolean | null
                eventTypes: (
                  | 'ACTOR.BUILD.ABORTED'
                  | 'ACTOR.BUILD.CREATED'
                  | 'ACTOR.BUILD.FAILED'
                  | 'ACTOR.BUILD.SUCCEEDED'
                  | 'ACTOR.BUILD.TIMED_OUT'
                  | 'ACTOR.RUN.ABORTED'
                  | 'ACTOR.RUN.CREATED'
                  | 'ACTOR.RUN.FAILED'
                  | 'ACTOR.RUN.RESURRECTED'
                  | 'ACTOR.RUN.SUCCEEDED'
                  | 'ACTOR.RUN.TIMED_OUT'
                  | 'TEST'
                )[]
                condition: {
                  actorId?: string | null
                  actorTaskId?: string | null
                  actorRunId?: string | null
                }
                idempotencyKey?: string | null
                ignoreSslErrors?: boolean | null
                doNotRetry?: boolean | null
                requestUrl: string
                payloadTemplate?: string | null
                headersTemplate?: string | null
                description?: string | null
                shouldInterpolateStrings?: boolean | null
              }
            }
            output: {}
            outputFormat: string
            status: 415
          }
        | {
            input: {
              json: {
                isAdHoc?: boolean | null
                eventTypes: (
                  | 'ACTOR.BUILD.ABORTED'
                  | 'ACTOR.BUILD.CREATED'
                  | 'ACTOR.BUILD.FAILED'
                  | 'ACTOR.BUILD.SUCCEEDED'
                  | 'ACTOR.BUILD.TIMED_OUT'
                  | 'ACTOR.RUN.ABORTED'
                  | 'ACTOR.RUN.CREATED'
                  | 'ACTOR.RUN.FAILED'
                  | 'ACTOR.RUN.RESURRECTED'
                  | 'ACTOR.RUN.SUCCEEDED'
                  | 'ACTOR.RUN.TIMED_OUT'
                  | 'TEST'
                )[]
                condition: {
                  actorId?: string | null
                  actorTaskId?: string | null
                  actorRunId?: string | null
                }
                idempotencyKey?: string | null
                ignoreSslErrors?: boolean | null
                doNotRetry?: boolean | null
                requestUrl: string
                payloadTemplate?: string | null
                headersTemplate?: string | null
                description?: string | null
                shouldInterpolateStrings?: boolean | null
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/webhooks/:webhookId': {
      $get:
        | {
            input: { param: { webhookId: string } }
            output: unknown
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { webhookId: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { webhookId: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { webhookId: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { webhookId: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { webhookId: string } }; output: {}; outputFormat: string; status: 405 }
        | { input: { param: { webhookId: string } }; output: {}; outputFormat: string; status: 429 }
      $put:
        | {
            input: { param: { webhookId: string } } & {
              json: {
                isAdHoc?: boolean | null
                eventTypes?: unknown[] | null
                condition?: unknown | null
                ignoreSslErrors?: boolean | null
                doNotRetry?: boolean | null
                requestUrl?: string | null
                payloadTemplate?: string | null
                headersTemplate?: string | null
                description?: string | null
                shouldInterpolateStrings?: boolean | null
              }
            }
            output: unknown
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { webhookId: string } } & {
              json: {
                isAdHoc?: boolean | null
                eventTypes?: unknown[] | null
                condition?: unknown | null
                ignoreSslErrors?: boolean | null
                doNotRetry?: boolean | null
                requestUrl?: string | null
                payloadTemplate?: string | null
                headersTemplate?: string | null
                description?: string | null
                shouldInterpolateStrings?: boolean | null
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { webhookId: string } } & {
              json: {
                isAdHoc?: boolean | null
                eventTypes?: unknown[] | null
                condition?: unknown | null
                ignoreSslErrors?: boolean | null
                doNotRetry?: boolean | null
                requestUrl?: string | null
                payloadTemplate?: string | null
                headersTemplate?: string | null
                description?: string | null
                shouldInterpolateStrings?: boolean | null
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { webhookId: string } } & {
              json: {
                isAdHoc?: boolean | null
                eventTypes?: unknown[] | null
                condition?: unknown | null
                ignoreSslErrors?: boolean | null
                doNotRetry?: boolean | null
                requestUrl?: string | null
                payloadTemplate?: string | null
                headersTemplate?: string | null
                description?: string | null
                shouldInterpolateStrings?: boolean | null
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { webhookId: string } } & {
              json: {
                isAdHoc?: boolean | null
                eventTypes?: unknown[] | null
                condition?: unknown | null
                ignoreSslErrors?: boolean | null
                doNotRetry?: boolean | null
                requestUrl?: string | null
                payloadTemplate?: string | null
                headersTemplate?: string | null
                description?: string | null
                shouldInterpolateStrings?: boolean | null
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { webhookId: string } } & {
              json: {
                isAdHoc?: boolean | null
                eventTypes?: unknown[] | null
                condition?: unknown | null
                ignoreSslErrors?: boolean | null
                doNotRetry?: boolean | null
                requestUrl?: string | null
                payloadTemplate?: string | null
                headersTemplate?: string | null
                description?: string | null
                shouldInterpolateStrings?: boolean | null
              }
            }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { webhookId: string } } & {
              json: {
                isAdHoc?: boolean | null
                eventTypes?: unknown[] | null
                condition?: unknown | null
                ignoreSslErrors?: boolean | null
                doNotRetry?: boolean | null
                requestUrl?: string | null
                payloadTemplate?: string | null
                headersTemplate?: string | null
                description?: string | null
                shouldInterpolateStrings?: boolean | null
              }
            }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { webhookId: string } } & {
              json: {
                isAdHoc?: boolean | null
                eventTypes?: unknown[] | null
                condition?: unknown | null
                ignoreSslErrors?: boolean | null
                doNotRetry?: boolean | null
                requestUrl?: string | null
                payloadTemplate?: string | null
                headersTemplate?: string | null
                description?: string | null
                shouldInterpolateStrings?: boolean | null
              }
            }
            output: {}
            outputFormat: string
            status: 415
          }
        | {
            input: { param: { webhookId: string } } & {
              json: {
                isAdHoc?: boolean | null
                eventTypes?: unknown[] | null
                condition?: unknown | null
                ignoreSslErrors?: boolean | null
                doNotRetry?: boolean | null
                requestUrl?: string | null
                payloadTemplate?: string | null
                headersTemplate?: string | null
                description?: string | null
                shouldInterpolateStrings?: boolean | null
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
      $delete:
        | {
            input: { param: { webhookId: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | { input: { param: { webhookId: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { webhookId: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { webhookId: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { webhookId: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { webhookId: string } }; output: {}; outputFormat: string; status: 405 }
        | { input: { param: { webhookId: string } }; output: {}; outputFormat: string; status: 429 }
    }
  } & {
    '/v2/webhooks/:webhookId/test': {
      $post:
        | {
            input: { param: { webhookId: string } }
            output: {
              data: {
                id: string
                userId: string
                webhookId: string
                createdAt: string
                status: 'ACTIVE' | 'SUCCEEDED' | 'FAILED'
                eventType: unknown
                eventData?: {
                  actorId: string
                  actorRunId?: string
                  actorBuildId?: string
                  actorTaskId?: string | null
                } | null
                webhook?: {
                  _id?: string
                  actionType?: string
                  condition?: unknown
                  requestUrl?: string | null
                  isAdHoc?: boolean
                  isApifyIntegration?: boolean | null
                  slackMessage?: unknown
                  googleMail?: unknown
                  googleDrive?: unknown
                  githubIssue?: unknown
                } | null
                calls?: {
                  startedAt?: string | null
                  finishedAt?: string | null
                  errorMessage?: string | null
                  responseStatus?: number | null
                  responseBody?: string | null
                  debugPostMessage?: { [key: string]: unknown }
                }[]
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | { input: { param: { webhookId: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { webhookId: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { webhookId: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { webhookId: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { webhookId: string } }; output: {}; outputFormat: string; status: 405 }
        | { input: { param: { webhookId: string } }; output: {}; outputFormat: string; status: 429 }
    }
  } & {
    '/v2/webhooks/:webhookId/dispatches': {
      $get:
        | {
            input: { param: { webhookId: string } }
            output: unknown
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { webhookId: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { webhookId: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { webhookId: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { webhookId: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { webhookId: string } }; output: {}; outputFormat: string; status: 405 }
        | { input: { param: { webhookId: string } }; output: {}; outputFormat: string; status: 429 }
    }
  } & {
    '/v2/webhook-dispatches': {
      $get:
        | { input: {}; output: { data: { items: unknown[] } }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 405 }
        | { input: {}; output: {}; outputFormat: string; status: 429 }
    }
  } & {
    '/v2/webhook-dispatches/:dispatchId': {
      $get:
        | {
            input: { param: { dispatchId: string } }
            output: unknown
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dispatchId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { dispatchId: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { dispatchId: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { dispatchId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { dispatchId: string } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { dispatchId: string } }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/schedules': {
      $get:
        | {
            input: {}
            output: {
              data: {
                items: {
                  title?: string | null
                  notifications?: unknown
                  integrationTracking?: unknown
                  actions: (
                    | { id: string; type: 'RUN_ACTOR'; actorId: string }
                    | { id: string; type: 'RUN_ACTOR_TASK'; actorTaskId: string }
                  )[]
                }[]
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 405 }
        | { input: {}; output: {}; outputFormat: string; status: 429 }
      $post:
        | {
            input: {
              json: {
                name?: string | null
                isEnabled?: boolean | null
                isExclusive?: boolean | null
                cronExpression?: string | null
                timezone?: string | null
                description?: string | null
                title?: string | null
                notifications?: { email?: boolean }
                actions?:
                  | (
                      | {
                          type: 'RUN_ACTOR'
                          actorId: string
                          runInput?: { body?: string | null; contentType?: string | null } | null
                          runOptions?: unknown | null
                        }
                      | {
                          type: 'RUN_ACTOR_TASK'
                          actorTaskId: string
                          input?: { [key: string]: unknown } | null
                        }
                    )[]
                  | null
              }
            }
            output: {
              data: {
                id: string
                userId: string
                name: string
                cronExpression: string
                timezone: string
                isEnabled: boolean
                isExclusive: boolean
                createdAt: string
                modifiedAt: string
                nextRunAt?: string | null
                lastRunAt?: string | null
              } & {
                description?: string | null
                title?: string | null
                notifications?: unknown
                uiState?: {
                  version?: number
                  data?: { cronExpression?: string; timezone?: string }
                } | null
                integrationTracking?: {
                  platform?: string | null
                  appId?: string | null
                  isAiTool?: boolean
                }
                actions: (
                  | {
                      id: string
                      type: 'RUN_ACTOR'
                      actorId: string
                      runInput?: unknown | null
                      runOptions?: unknown | null
                    }
                  | {
                      id: string
                      type: 'RUN_ACTOR_TASK'
                      actorTaskId: string
                      input?: { [key: string]: unknown } | null
                    }
                )[]
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                name?: string | null
                isEnabled?: boolean | null
                isExclusive?: boolean | null
                cronExpression?: string | null
                timezone?: string | null
                description?: string | null
                title?: string | null
                notifications?: { email?: boolean }
                actions?:
                  | (
                      | {
                          type: 'RUN_ACTOR'
                          actorId: string
                          runInput?: { body?: string | null; contentType?: string | null } | null
                          runOptions?: unknown | null
                        }
                      | {
                          type: 'RUN_ACTOR_TASK'
                          actorTaskId: string
                          input?: { [key: string]: unknown } | null
                        }
                    )[]
                  | null
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                name?: string | null
                isEnabled?: boolean | null
                isExclusive?: boolean | null
                cronExpression?: string | null
                timezone?: string | null
                description?: string | null
                title?: string | null
                notifications?: { email?: boolean }
                actions?:
                  | (
                      | {
                          type: 'RUN_ACTOR'
                          actorId: string
                          runInput?: { body?: string | null; contentType?: string | null } | null
                          runOptions?: unknown | null
                        }
                      | {
                          type: 'RUN_ACTOR_TASK'
                          actorTaskId: string
                          input?: { [key: string]: unknown } | null
                        }
                    )[]
                  | null
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                name?: string | null
                isEnabled?: boolean | null
                isExclusive?: boolean | null
                cronExpression?: string | null
                timezone?: string | null
                description?: string | null
                title?: string | null
                notifications?: { email?: boolean }
                actions?:
                  | (
                      | {
                          type: 'RUN_ACTOR'
                          actorId: string
                          runInput?: { body?: string | null; contentType?: string | null } | null
                          runOptions?: unknown | null
                        }
                      | {
                          type: 'RUN_ACTOR_TASK'
                          actorTaskId: string
                          input?: { [key: string]: unknown } | null
                        }
                    )[]
                  | null
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                name?: string | null
                isEnabled?: boolean | null
                isExclusive?: boolean | null
                cronExpression?: string | null
                timezone?: string | null
                description?: string | null
                title?: string | null
                notifications?: { email?: boolean }
                actions?:
                  | (
                      | {
                          type: 'RUN_ACTOR'
                          actorId: string
                          runInput?: { body?: string | null; contentType?: string | null } | null
                          runOptions?: unknown | null
                        }
                      | {
                          type: 'RUN_ACTOR_TASK'
                          actorTaskId: string
                          input?: { [key: string]: unknown } | null
                        }
                    )[]
                  | null
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: {
              json: {
                name?: string | null
                isEnabled?: boolean | null
                isExclusive?: boolean | null
                cronExpression?: string | null
                timezone?: string | null
                description?: string | null
                title?: string | null
                notifications?: { email?: boolean }
                actions?:
                  | (
                      | {
                          type: 'RUN_ACTOR'
                          actorId: string
                          runInput?: { body?: string | null; contentType?: string | null } | null
                          runOptions?: unknown | null
                        }
                      | {
                          type: 'RUN_ACTOR_TASK'
                          actorTaskId: string
                          input?: { [key: string]: unknown } | null
                        }
                    )[]
                  | null
              }
            }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: {
              json: {
                name?: string | null
                isEnabled?: boolean | null
                isExclusive?: boolean | null
                cronExpression?: string | null
                timezone?: string | null
                description?: string | null
                title?: string | null
                notifications?: { email?: boolean }
                actions?:
                  | (
                      | {
                          type: 'RUN_ACTOR'
                          actorId: string
                          runInput?: { body?: string | null; contentType?: string | null } | null
                          runOptions?: unknown | null
                        }
                      | {
                          type: 'RUN_ACTOR_TASK'
                          actorTaskId: string
                          input?: { [key: string]: unknown } | null
                        }
                    )[]
                  | null
              }
            }
            output: {}
            outputFormat: string
            status: 409
          }
        | {
            input: {
              json: {
                name?: string | null
                isEnabled?: boolean | null
                isExclusive?: boolean | null
                cronExpression?: string | null
                timezone?: string | null
                description?: string | null
                title?: string | null
                notifications?: { email?: boolean }
                actions?:
                  | (
                      | {
                          type: 'RUN_ACTOR'
                          actorId: string
                          runInput?: { body?: string | null; contentType?: string | null } | null
                          runOptions?: unknown | null
                        }
                      | {
                          type: 'RUN_ACTOR_TASK'
                          actorTaskId: string
                          input?: { [key: string]: unknown } | null
                        }
                    )[]
                  | null
              }
            }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: {
              json: {
                name?: string | null
                isEnabled?: boolean | null
                isExclusive?: boolean | null
                cronExpression?: string | null
                timezone?: string | null
                description?: string | null
                title?: string | null
                notifications?: { email?: boolean }
                actions?:
                  | (
                      | {
                          type: 'RUN_ACTOR'
                          actorId: string
                          runInput?: { body?: string | null; contentType?: string | null } | null
                          runOptions?: unknown | null
                        }
                      | {
                          type: 'RUN_ACTOR_TASK'
                          actorTaskId: string
                          input?: { [key: string]: unknown } | null
                        }
                    )[]
                  | null
              }
            }
            output: {}
            outputFormat: string
            status: 415
          }
        | {
            input: {
              json: {
                name?: string | null
                isEnabled?: boolean | null
                isExclusive?: boolean | null
                cronExpression?: string | null
                timezone?: string | null
                description?: string | null
                title?: string | null
                notifications?: { email?: boolean }
                actions?:
                  | (
                      | {
                          type: 'RUN_ACTOR'
                          actorId: string
                          runInput?: { body?: string | null; contentType?: string | null } | null
                          runOptions?: unknown | null
                        }
                      | {
                          type: 'RUN_ACTOR_TASK'
                          actorTaskId: string
                          input?: { [key: string]: unknown } | null
                        }
                    )[]
                  | null
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/schedules/:scheduleId': {
      $get:
        | {
            input: { param: { scheduleId: string } }
            output: unknown
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { scheduleId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { scheduleId: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { scheduleId: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { scheduleId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { scheduleId: string } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { scheduleId: string } }
            output: {}
            outputFormat: string
            status: 429
          }
      $put:
        | {
            input: { param: { scheduleId: string } } & { json: unknown }
            output: unknown
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { scheduleId: string } } & { json: unknown }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { scheduleId: string } } & { json: unknown }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { scheduleId: string } } & { json: unknown }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { scheduleId: string } } & { json: unknown }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { scheduleId: string } } & { json: unknown }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { scheduleId: string } } & { json: unknown }
            output: {}
            outputFormat: string
            status: 409
          }
        | {
            input: { param: { scheduleId: string } } & { json: unknown }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { scheduleId: string } } & { json: unknown }
            output: {}
            outputFormat: string
            status: 415
          }
        | {
            input: { param: { scheduleId: string } } & { json: unknown }
            output: {}
            outputFormat: string
            status: 429
          }
      $delete:
        | {
            input: { param: { scheduleId: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { scheduleId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { scheduleId: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { scheduleId: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { scheduleId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { scheduleId: string } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { scheduleId: string } }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/schedules/:scheduleId/invoke': {
      $post:
        | {
            input: { param: { scheduleId: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { scheduleId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { scheduleId: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { scheduleId: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { scheduleId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { scheduleId: string } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { scheduleId: string } }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/schedules/:scheduleId/log': {
      $get:
        | {
            input: { param: { scheduleId: string } }
            output: { data: { message: string; level: string; createdAt: string }[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { scheduleId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { scheduleId: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { scheduleId: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { scheduleId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { scheduleId: string } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { scheduleId: string } }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/store': {
      $get:
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                search?: string
                sortBy?: string
                category?: string
                username?: string
                pricingModel?: 'FREE' | 'PRICE_PER_DATASET_ITEM' | 'PAY_PER_EVENT'
                responseFormat?: 'full' | 'agent'
                includeUnrunnableActors?: string
                includeInputSchema?: string
              }
            }
            output: {
              data: {
                items: {
                  id: string
                  title: string
                  name: string
                  username: string
                  userFullName?: string | null
                  description?: string | null
                  categories?: string[] | null
                  notice?: unknown
                  pictureUrl?: string | null
                  userPictureUrl?: string | null
                  url?: string | null
                  stats: {
                    totalUsers: number
                    totalRuns?: number
                    totalUsers7Days?: number
                    totalUsers30Days?: number
                    totalUsers90Days?: number
                    actorReviewRating: number
                    actorReviewCount: number
                  }
                  currentPricingInfo?: {
                    pricingModel: string
                    apifyMarginPercentage?: number
                    createdAt?: string
                    startedAt?: string
                    notifiedAboutChangeAt?: string | null
                    notifiedAboutFutureChangeAt?: string | null
                    isPriceChangeNotificationSuppressed?: boolean
                    forceContainsSignificantPriceChange?: boolean
                    isPPEPlatformUsagePaidByUser?: boolean
                    reasonForChange?: string | null
                    minimalMaxTotalChargeUsd?: number | null
                    pricingPerEvent?: { [key: string]: unknown } | null
                    pricePerUnitUsd?: number
                    trialMinutes?: number | null
                    unitName?: string
                    tieredPricing?: { [key: string]: { tieredPricePerUnitUsd?: number } }
                    notifiedAboutRentalToPpePriceChangeAt?: string | null
                  }
                  isVerified?: boolean
                  badge?: string | null
                  readmeSummary?: string
                  inputSchema?: {
                    type: string
                    properties: { [key: string]: { type?: string | string[] } }
                    required?: string[]
                  }
                }[]
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                search?: string
                sortBy?: string
                category?: string
                username?: string
                pricingModel?: 'FREE' | 'PRICE_PER_DATASET_ITEM' | 'PAY_PER_EVENT'
                responseFormat?: 'full' | 'agent'
                includeUnrunnableActors?: string
                includeInputSchema?: string
              }
            }
            output: {
              error: {
                type?:
                  | '3d-secure-auth-failed'
                  | 'access-right-already-exists'
                  | 'action-not-found'
                  | 'actor-already-rented'
                  | 'actor-can-not-be-rented'
                  | 'actor-disabled'
                  | 'actor-is-not-rented'
                  | 'actor-memory-limit-exceeded'
                  | 'actor-name-exists-new-owner'
                  | 'actor-name-not-unique'
                  | 'actor-not-found'
                  | 'actor-not-github-actor'
                  | 'actor-not-public'
                  | 'actor-review-already-exists'
                  | 'actor-run-failed'
                  | 'actor-task-name-not-unique'
                  | 'airtable-webhook-deprecated'
                  | 'already-subscribed-to-paid-actor'
                  | 'apify-plan-required-to-use-paid-actor'
                  | 'apify-signup-not-allowed'
                  | 'auth-method-not-supported'
                  | 'authorization-server-not-found'
                  | 'auto-issue-date-invalid'
                  | 'background-check-required'
                  | 'billing-system-error'
                  | 'black-friday-plan-expired'
                  | 'braintree-error'
                  | 'braintree-not-linked'
                  | 'braintree-operation-timed-out'
                  | 'braintree-unsupported-currency'
                  | 'build-not-found'
                  | 'build-outdated'
                  | 'cannot-add-apify-events-to-ppe-actor'
                  | 'cannot-add-multiple-pricing-infos'
                  | 'cannot-add-pricing-info-that-alters-past'
                  | 'cannot-add-second-future-pricing-info'
                  | 'cannot-build-actor-from-webhook'
                  | 'cannot-change-billing-interval'
                  | 'cannot-change-owner'
                  | 'cannot-charge-apify-event'
                  | 'cannot-charge-non-pay-per-event-actor'
                  | 'cannot-comment-as-other-user'
                  | 'cannot-copy-actor-task'
                  | 'cannot-create-payout'
                  | 'cannot-create-public-actor'
                  | 'cannot-create-tax-transaction'
                  | 'cannot-delete-critical-actor'
                  | 'cannot-delete-invoice'
                  | 'cannot-delete-paid-actor'
                  | 'cannot-disable-one-time-event-for-apify-start-event'
                  | 'cannot-disable-organization-with-enabled-members'
                  | 'cannot-disable-user-with-subscription'
                  | 'cannot-link-oauth-to-unverified-email'
                  | 'cannot-metamorph-to-pay-per-result-actor'
                  | 'cannot-modify-actor-pricing-too-frequently'
                  | 'cannot-modify-actor-pricing-with-immediate-effect'
                  | 'cannot-monetize-without-payout-billing-info'
                  | 'cannot-override-paid-actor-trial'
                  | 'cannot-permanently-delete-subscription'
                  | 'cannot-publish-actor'
                  | 'cannot-publish-actor-task'
                  | 'cannot-reduce-last-full-token'
                  | 'cannot-reimburse-more-than-original-charge'
                  | 'cannot-reimburse-non-rental-charge'
                  | 'cannot-remove-own-actor-from-recently-used'
                  | 'cannot-remove-payment-method'
                  | 'cannot-remove-pricing-info'
                  | 'cannot-remove-running-run'
                  | 'cannot-remove-user-with-public-actors'
                  | 'cannot-remove-user-with-subscription'
                  | 'cannot-remove-user-with-unpaid-invoice'
                  | 'cannot-rename-env-var'
                  | 'cannot-rent-paid-actor'
                  | 'cannot-review-own-actor'
                  | 'cannot-set-access-rights-for-owner'
                  | 'cannot-set-is-status-message-terminal'
                  | 'cannot-unpublish-critical-actor'
                  | 'cannot-unpublish-paid-actor'
                  | 'cannot-unpublish-profile'
                  | 'cannot-update-invoice-field'
                  | 'concurrent-runs-limit-exceeded'
                  | 'concurrent-update-detected'
                  | 'conference-token-not-found'
                  | 'content-encoding-forbidden-for-html'
                  | 'coupon-already-redeemed'
                  | 'coupon-expired'
                  | 'coupon-for-new-customers'
                  | 'coupon-for-subscribed-users'
                  | 'coupon-limits-are-in-conflict-with-current-limits'
                  | 'coupon-max-number-of-redemptions-reached'
                  | 'coupon-not-found'
                  | 'coupon-not-unique'
                  | 'coupons-disabled'
                  | 'create-github-issue-not-allowed'
                  | 'creator-plan-not-available'
                  | 'cron-expression-invalid'
                  | 'daily-ai-token-limit-exceeded'
                  | 'daily-publication-limit-exceeded'
                  | 'dataset-does-not-have-fields-schema'
                  | 'dataset-does-not-have-schema'
                  | 'dataset-locked'
                  | 'dataset-schema-invalid'
                  | 'dcr-not-supported'
                  | 'default-dataset-not-found'
                  | 'deleting-default-build'
                  | 'deleting-unfinished-build'
                  | 'email-already-taken'
                  | 'email-already-taken-removed-user'
                  | 'email-domain-not-allowed-for-coupon'
                  | 'email-invalid'
                  | 'email-not-allowed'
                  | 'email-not-valid'
                  | 'email-update-too-soon'
                  | 'elevated-permissions-needed'
                  | 'env-var-already-exists'
                  | 'exchange-rate-fetch-failed'
                  | 'expired-conference-token'
                  | 'failed-to-charge-user'
                  | 'final-invoice-negative'
                  | 'full-permission-actor-blocked-for-admin'
                  | 'full-permission-actor-not-approved'
                  | 'full-permissions-require-verified-owner'
                  | 'github-branch-empty'
                  | 'github-issue-already-exists'
                  | 'github-public-key-not-found'
                  | 'github-repository-not-found'
                  | 'github-signature-does-not-match-payload'
                  | 'github-user-not-authorized-for-issues'
                  | 'gmail-not-allowed'
                  | 'id-does-not-match'
                  | 'incompatible-billing-interval'
                  | 'incomplete-payout-billing-info'
                  | 'inconsistent-currencies'
                  | 'incorrect-pricing-modifier-prefix'
                  | 'input-json-invalid-characters'
                  | 'input-json-not-object'
                  | 'input-json-too-long'
                  | 'input-update-collision'
                  | 'input-validation-timed-out'
                  | 'insufficient-permissions'
                  | 'insufficient-permissions-to-change-field'
                  | 'insufficient-security-measures'
                  | 'insufficient-tax-country-evidence'
                  | 'integration-auth-error'
                  | 'internal-server-error'
                  | 'invalid-billing-info'
                  | 'invalid-billing-period-for-payout'
                  | 'invalid-build'
                  | 'invalid-client-key'
                  | 'invalid-collection'
                  | 'invalid-conference-login-password'
                  | 'invalid-content-type-header'
                  | 'invalid-credentials'
                  | 'invalid-git-auth-token'
                  | 'invalid-github-issue-url'
                  | 'invalid-header'
                  | 'invalid-id'
                  | 'invalid-idempotency-key'
                  | 'invalid-input'
                  | 'invalid-input-schema'
                  | 'invalid-invoice'
                  | 'invalid-invoice-type'
                  | 'invalid-issue-date'
                  | 'invalid-label-params'
                  | 'invalid-main-account-user-id'
                  | 'invalid-oauth-app'
                  | 'invalid-oauth-scope'
                  | 'invalid-one-time-invoice'
                  | 'invalid-parameter'
                  | 'invalid-payout-status'
                  | 'invalid-picture-url'
                  | 'invalid-record-key'
                  | 'invalid-request'
                  | 'invalid-resource-type'
                  | 'invalid-signature'
                  | 'invalid-subscription-plan'
                  | 'invalid-tax-number'
                  | 'invalid-tax-number-format'
                  | 'invalid-token'
                  | 'invalid-token-type'
                  | 'invalid-two-factor-code'
                  | 'invalid-two-factor-code-or-recovery-code'
                  | 'invalid-two-factor-recovery-code'
                  | 'invalid-username'
                  | 'invalid-value'
                  | 'invitation-invalid-resource-type'
                  | 'invitation-no-longer-valid'
                  | 'invoice-canceled'
                  | 'invoice-cannot-be-refunded-due-to-too-high-amount'
                  | 'invoice-incomplete'
                  | 'invoice-is-draft'
                  | 'invoice-locked'
                  | 'invoice-must-be-buffer'
                  | 'invoice-not-canceled'
                  | 'invoice-not-draft'
                  | 'invoice-not-found'
                  | 'invoice-outdated'
                  | 'invoice-paid-already'
                  | 'issue-already-connected-to-github'
                  | 'issue-not-found'
                  | 'issues-bad-request'
                  | 'issuer-not-registered'
                  | 'job-finished'
                  | 'label-already-linked'
                  | 'last-api-token'
                  | 'limit-reached'
                  | 'max-items-must-be-greater-than-zero'
                  | 'max-metamorphs-exceeded'
                  | 'max-total-charge-usd-below-minimum'
                  | 'max-total-charge-usd-must-be-greater-than-zero'
                  | 'mcp-connector-actor-not-allowed'
                  | 'method-not-allowed'
                  | 'migration-disabled'
                  | 'missing-actor-rights'
                  | 'missing-api-token'
                  | 'missing-billing-info'
                  | 'missing-line-items'
                  | 'missing-payment-date'
                  | 'missing-payout-billing-info'
                  | 'missing-proxy-password'
                  | 'missing-reporting-fields'
                  | 'missing-resource-name'
                  | 'missing-settings'
                  | 'missing-username'
                  | 'monthly-usage-limit-too-low'
                  | 'more-public-actors-require-verified-owner'
                  | 'more-than-one-update-not-allowed'
                  | 'multiple-records-found'
                  | 'must-be-admin'
                  | 'name-not-unique'
                  | 'next-runtime-computation-failed'
                  | 'no-columns-in-exported-dataset'
                  | 'no-payment-attempt-for-refund-found'
                  | 'no-payment-method-available'
                  | 'no-team-account-seats-available'
                  | 'non-temporary-email'
                  | 'not-enough-usage-to-run-paid-actor'
                  | 'not-implemented'
                  | 'not-supported-currencies'
                  | 'o-auth-service-already-connected'
                  | 'o-auth-service-not-connected'
                  | 'oauth-resource-access-failed'
                  | 'one-time-invoice-already-marked-paid'
                  | 'only-drafts-can-be-deleted'
                  | 'operation-canceled'
                  | 'operation-not-allowed'
                  | 'operation-timed-out'
                  | 'organization-cannot-own-itself'
                  | 'organization-role-not-found'
                  | 'overlapping-payout-billing-periods'
                  | 'own-token-required'
                  | 'page-not-found'
                  | 'param-not-one-of'
                  | 'parameter-required'
                  | 'parameters-mismatched'
                  | 'password-reset-email-already-sent'
                  | 'password-reset-token-expired'
                  | 'pay-as-you-go-without-monthly-interval'
                  | 'payment-attempt-status-message-required'
                  | 'payout-already-paid'
                  | 'payout-canceled'
                  | 'payout-invalid-state'
                  | 'payout-must-be-approved-to-be-marked-paid'
                  | 'payout-not-found'
                  | 'payout-number-already-exists'
                  | 'phone-number-invalid'
                  | 'phone-number-landline'
                  | 'phone-number-opted-out'
                  | 'phone-verification-disabled'
                  | 'platform-feature-disabled'
                  | 'price-overrides-validation-failed'
                  | 'pricing-model-not-supported'
                  | 'promotional-plan-not-available'
                  | 'proxy-auth-ip-not-unique'
                  | 'public-actor-disabled'
                  | 'query-timeout'
                  | 'quoted-price-outdated'
                  | 'rate-limit-exceeded'
                  | 'readme-required'
                  | 'recaptcha-invalid'
                  | 'recaptcha-required'
                  | 'record-not-found'
                  | 'record-not-public'
                  | 'record-or-token-not-found'
                  | 'record-too-large'
                  | 'redirect-uri-mismatch'
                  | 'reduced-plan-not-available'
                  | 'rental-charge-already-reimbursed'
                  | 'rental-not-allowed'
                  | 'request-aborted-prematurely'
                  | 'request-handled-or-locked'
                  | 'request-id-invalid'
                  | 'request-queue-duplicate-requests'
                  | 'request-too-large'
                  | 'requested-dataset-view-does-not-exist'
                  | 'resume-token-expired'
                  | 'run-failed'
                  | 'run-input-body-not-valid-json'
                  | 'run-timeout-exceeded'
                  | 'russia-is-evil'
                  | 'same-user'
                  | 'schedule-actor-not-found'
                  | 'schedule-actor-task-not-found'
                  | 'schedule-name-not-unique'
                  | 'schema-validation'
                  | 'schema-validation-error'
                  | 'schema-validation-failed'
                  | 'schemas-required'
                  | 'service-worker-registration-not-allowed'
                  | 'sign-up-method-not-allowed'
                  | 'slack-integration-not-custom'
                  | 'socket-closed'
                  | 'socket-destroyed'
                  | 'standby-deployment-invalid'
                  | 'store-schema-invalid'
                  | 'store-terms-not-accepted'
                  | 'stripe-enabled'
                  | 'stripe-generic-decline'
                  | 'stripe-not-enabled'
                  | 'stripe-not-enabled-for-user'
                  | 'tagged-build-required'
                  | 'tax-country-invalid'
                  | 'tax-number-invalid'
                  | 'tax-number-validation-failed'
                  | 'taxamo-call-failed'
                  | 'taxamo-request-failed'
                  | 'testing-error'
                  | 'token-not-provided'
                  | 'too-few-versions'
                  | 'too-many-actor-tasks'
                  | 'too-many-actors'
                  | 'too-many-labels-on-resource'
                  | 'too-many-mcp-connectors'
                  | 'too-many-o-auth-apps'
                  | 'too-many-organizations'
                  | 'too-many-public-actor-tasks-per-account'
                  | 'too-many-public-actor-tasks-per-actor'
                  | 'too-many-requests'
                  | 'too-many-schedules'
                  | 'too-many-ui-access-keys'
                  | 'too-many-user-labels'
                  | 'too-many-values'
                  | 'too-many-versions'
                  | 'too-many-webhooks'
                  | 'unexpected-route'
                  | 'unknown-build-tag'
                  | 'unknown-payment-provider'
                  | 'unsubscribe-token-invalid'
                  | 'unsupported-content-encoding'
                  | 'unsupported-file-type-for-issue'
                  | 'unsupported-file-type-image-expected'
                  | 'unsupported-file-type-text-or-json-expected'
                  | 'unsupported-permission'
                  | 'upcoming-subscription-bill-not-up-to-date'
                  | 'user-already-exists'
                  | 'user-already-verified'
                  | 'user-creates-organizations-too-fast'
                  | 'user-disabled'
                  | 'user-email-is-disposable'
                  | 'user-email-not-set'
                  | 'user-email-not-verified'
                  | 'user-has-no-subscription'
                  | 'user-integration-not-found'
                  | 'user-is-already-invited'
                  | 'user-is-already-organization-member'
                  | 'user-is-not-member-of-organization'
                  | 'user-is-not-organization'
                  | 'user-is-organization'
                  | 'user-is-organization-owner'
                  | 'user-is-removed'
                  | 'user-not-found'
                  | 'user-not-logged-in'
                  | 'user-not-verified'
                  | 'user-or-token-not-found'
                  | 'user-plan-not-allowed-for-coupon'
                  | 'user-problem-with-card'
                  | 'user-record-not-found'
                  | 'username-already-taken'
                  | 'username-missing'
                  | 'username-not-allowed'
                  | 'username-removal-forbidden'
                  | 'username-required'
                  | 'verification-email-already-sent'
                  | 'verification-token-expired'
                  | 'version-already-exists'
                  | 'versions-size-exceeded'
                  | 'weak-password'
                  | 'zero-invoice'
                message?: string
                data?: { [key: string]: unknown }
              }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                search?: string
                sortBy?: string
                category?: string
                username?: string
                pricingModel?: 'FREE' | 'PRICE_PER_DATASET_ITEM' | 'PAY_PER_EVENT'
                responseFormat?: 'full' | 'agent'
                includeUnrunnableActors?: string
                includeInputSchema?: string
              }
            }
            output: unknown
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                search?: string
                sortBy?: string
                category?: string
                username?: string
                pricingModel?: 'FREE' | 'PRICE_PER_DATASET_ITEM' | 'PAY_PER_EVENT'
                responseFormat?: 'full' | 'agent'
                includeUnrunnableActors?: string
                includeInputSchema?: string
              }
            }
            output: unknown
            outputFormat: 'json'
            status: 405
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                search?: string
                sortBy?: string
                category?: string
                username?: string
                pricingModel?: 'FREE' | 'PRICE_PER_DATASET_ITEM' | 'PAY_PER_EVENT'
                responseFormat?: 'full' | 'agent'
                includeUnrunnableActors?: string
                includeInputSchema?: string
              }
            }
            output: unknown
            outputFormat: 'json'
            status: 429
          }
    }
  } & {
    '/v2/users/:userId': {
      $get:
        | {
            input: { param: { userId: string } }
            output: { data: { username: string; profile?: unknown } } | unknown | unknown
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { userId: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { userId: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { userId: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { userId: string } }; output: {}; outputFormat: string; status: 405 }
        | { input: { param: { userId: string } }; output: {}; outputFormat: string; status: 429 }
    }
  } & {
    '/v2/users/me': {
      $get:
        | {
            input: {}
            output:
              | {
                  data: {
                    id?: string
                    username: string
                    profile?: {
                      bio?: string | null
                      readme?: string | null
                      name?: string
                      pictureUrl?: string | null
                      githubUsername?: string | null
                      websiteUrl?: string | null
                      twitterUsername?: string | null
                    }
                    email?: string | null
                    proxy?: {
                      password?: string | null
                      groups: {
                        id?: string
                        name: string
                        description: string | null
                        availableCount?: number
                      }[]
                    }
                    plan?: {
                      id?: string
                      description?: string
                      isEnabled?: boolean
                      monthlyBasePriceUsd?: number
                      monthlyUsageCreditsUsd?: number
                      usageDiscountPercent?: number
                      enabledPlatformFeatures?: string[]
                      maxMonthlyUsageUsd?: number
                      maxActorMemoryGbytes?: number
                      maxMonthlyActorComputeUnits?: number
                      maxMonthlyResidentialProxyGbytes?: number
                      maxMonthlyProxySerps?: number
                      maxMonthlyExternalDataTransferGbytes?: number
                      maxActorCount?: number
                      maxActorTaskCount?: number
                      dataRetentionDays?: number
                      availableProxyGroups: unknown
                      teamAccountSeatCount?: number
                      supportLevel?: string
                      availableAddOns?: string[]
                      tier?: string
                      apiRateLimitBoosts?: number
                      maxScheduleCount?: number
                      maxConcurrentActorRuns?: number
                      planPricing?: { [key: string]: unknown }
                      planVersion?: number
                      legacyPlanId?: string
                      planTags?: string[]
                      overageThresholdUsd?: number
                      maxMonthlyUnblockerUnits?: number
                      maxPublicActorTaskCount?: number
                      maxPublicActorTaskCountPerActor?: number
                      forceBillingInterval?: string
                      personalizedSupport?: string | null
                      monitoringLevel?: 'STANDARD' | null
                      isPayingCustomer?: boolean
                    }
                    effectivePlatformFeatures?: {
                      ACTORS: unknown
                      STORAGE: unknown
                      SCHEDULER: unknown
                      PROXY: {
                        isEnabled: boolean
                        disabledReason: string | null
                        disabledReasonType: string | null
                        isTrial: boolean
                        trialExpirationAt: string | null
                      }
                      PROXY_EXTERNAL_ACCESS: unknown
                      PROXY_RESIDENTIAL: unknown
                      PROXY_SERPS: unknown
                      WEBHOOKS: unknown
                      ACTORS_PUBLIC_ALL: unknown
                      ACTORS_PUBLIC_DEVELOPER: unknown
                    }
                    createdAt?: string
                    isPaying?: boolean
                    organizationOwnerUserId?: string | null
                  }
                }
              | {
                  data: {
                    plan: { availableProxyGroups: { [key: string]: number } }
                    effectivePlatformFeatures: unknown
                    isPaying: boolean
                  }
                }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 405 }
        | { input: {}; output: {}; outputFormat: string; status: 429 }
    }
  } & {
    '/v2/users/me/usage/monthly': {
      $get:
        | {
            input: { query: { date?: string } }
            output: {
              data: {
                usageCycle: unknown
                monthlyServiceUsage: {
                  [key: string]: {
                    quantity: number
                    baseAmountUsd: number
                    baseUnitPriceUsd?: number
                    amountAfterVolumeDiscountUsd?: number
                    priceTiers?: {
                      quantityAbove: number
                      discountPercent: number
                      tierQuantity: number
                      unitPriceUsd: number
                      priceUsd: number
                    }[]
                  }
                }
                dailyServiceUsages: {
                  date: string
                  serviceUsage: { [key: string]: unknown }
                  totalUsageCreditsUsd: number
                }[]
                totalUsageCreditsUsdBeforeVolumeDiscount: number
                totalUsageCreditsUsdAfterVolumeDiscount: number
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: { query: { date?: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { query: { date?: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { query: { date?: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { query: { date?: string } }; output: {}; outputFormat: string; status: 405 }
        | { input: { query: { date?: string } }; output: {}; outputFormat: string; status: 429 }
    }
  } & {
    '/v2/users/me/limits': {
      $get:
        | {
            input: {}
            output: {
              data: {
                monthlyUsageCycle: { startAt: string; endAt: string }
                limits: {
                  maxMonthlyUsageUsd: number
                  maxMonthlyActorComputeUnits: number
                  maxMonthlyExternalDataTransferGbytes: number
                  maxMonthlyProxySerps: number
                  maxMonthlyResidentialProxyGbytes: number
                  maxActorMemoryGbytes: number
                  maxActorCount: number
                  maxActorTaskCount: number
                  maxConcurrentActorJobs: number
                  maxTeamAccountSeatCount: number
                  dataRetentionDays: number
                  maxScheduleCount?: number
                  maxMonthlyUnblockerUnits?: number
                }
                current: {
                  monthlyUsageUsd: number
                  monthlyActorComputeUnits: number
                  monthlyExternalDataTransferGbytes: number
                  monthlyProxySerps: number
                  monthlyResidentialProxyGbytes: number
                  actorMemoryGbytes: number
                  actorCount: number
                  actorTaskCount: number
                  activeActorJobCount: number
                  teamAccountSeatCount: number
                  scheduleCount?: number
                  monthlyUnblockerUnits?: number
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 405 }
        | { input: {}; output: {}; outputFormat: string; status: 429 }
      $put:
        | {
            input: { json: { maxMonthlyUsageUsd?: number; dataRetentionDays?: number } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { maxMonthlyUsageUsd?: number; dataRetentionDays?: number } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: { maxMonthlyUsageUsd?: number; dataRetentionDays?: number } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: { maxMonthlyUsageUsd?: number; dataRetentionDays?: number } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: { maxMonthlyUsageUsd?: number; dataRetentionDays?: number } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { json: { maxMonthlyUsageUsd?: number; dataRetentionDays?: number } }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { json: { maxMonthlyUsageUsd?: number; dataRetentionDays?: number } }
            output: {}
            outputFormat: string
            status: 415
          }
        | {
            input: { json: { maxMonthlyUsageUsd?: number; dataRetentionDays?: number } }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/users/:userId/usage/monthly': {
      $get:
        | {
            input: { param: { userId: string } } & { query: { date?: string } }
            output: unknown
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string } } & { query: { date?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { userId: string } } & { query: { date?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { userId: string } } & { query: { date?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { userId: string } } & { query: { date?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { userId: string } } & { query: { date?: string } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { userId: string } } & { query: { date?: string } }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/users/:userId/limits': {
      $get:
        | {
            input: { param: { userId: string } }
            output: unknown
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { userId: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { userId: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { userId: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { userId: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { userId: string } }; output: {}; outputFormat: string; status: 405 }
        | { input: { param: { userId: string } }; output: {}; outputFormat: string; status: 429 }
      $put:
        | {
            input: { param: { userId: string } } & { json: unknown }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { userId: string } } & { json: unknown }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { userId: string } } & { json: unknown }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { userId: string } } & { json: unknown }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { userId: string } } & { json: unknown }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { userId: string } } & { json: unknown }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { userId: string } } & { json: unknown }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { userId: string } } & { json: unknown }
            output: {}
            outputFormat: string
            status: 415
          }
        | {
            input: { param: { userId: string } } & { json: unknown }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/integrations/git': {
      $get:
        | {
            input: {}
            output: {
              data: {
                id: string
                provider: 'github' | 'gitlab' | 'bitbucket'
                workspaces: { id: string; label: string }[]
                addWorkspaceUrl?: string
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 405 }
        | { input: {}; output: {}; outputFormat: string; status: 429 }
    }
  } & {
    '/v2/integrations/git/:providerId/create-repo': {
      $post:
        | {
            input: { param: { providerId: string } } & {
              json: {
                workspace: string
                repoName: string
                isPrivate: boolean
                files?: { path: string; content: string; encoding: 'utf-8' | 'base64' }[]
                templateArchiveUrl?: string
              }
            }
            output: { data: { sshUrl: string; httpsUrl: string; htmlUrl: string } }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { providerId: string } } & {
              json: {
                workspace: string
                repoName: string
                isPrivate: boolean
                files?: { path: string; content: string; encoding: 'utf-8' | 'base64' }[]
                templateArchiveUrl?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { providerId: string } } & {
              json: {
                workspace: string
                repoName: string
                isPrivate: boolean
                files?: { path: string; content: string; encoding: 'utf-8' | 'base64' }[]
                templateArchiveUrl?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { providerId: string } } & {
              json: {
                workspace: string
                repoName: string
                isPrivate: boolean
                files?: { path: string; content: string; encoding: 'utf-8' | 'base64' }[]
                templateArchiveUrl?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { providerId: string } } & {
              json: {
                workspace: string
                repoName: string
                isPrivate: boolean
                files?: { path: string; content: string; encoding: 'utf-8' | 'base64' }[]
                templateArchiveUrl?: string
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { providerId: string } } & {
              json: {
                workspace: string
                repoName: string
                isPrivate: boolean
                files?: { path: string; content: string; encoding: 'utf-8' | 'base64' }[]
                templateArchiveUrl?: string
              }
            }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { providerId: string } } & {
              json: {
                workspace: string
                repoName: string
                isPrivate: boolean
                files?: { path: string; content: string; encoding: 'utf-8' | 'base64' }[]
                templateArchiveUrl?: string
              }
            }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { providerId: string } } & {
              json: {
                workspace: string
                repoName: string
                isPrivate: boolean
                files?: { path: string; content: string; encoding: 'utf-8' | 'base64' }[]
                templateArchiveUrl?: string
              }
            }
            output: {}
            outputFormat: string
            status: 415
          }
        | {
            input: { param: { providerId: string } } & {
              json: {
                workspace: string
                repoName: string
                isPrivate: boolean
                files?: { path: string; content: string; encoding: 'utf-8' | 'base64' }[]
                templateArchiveUrl?: string
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/integrations/git/:providerId/register-deployment-key': {
      $post:
        | {
            input: { param: { providerId: string } } & {
              json: { actorId: string; repoName: string }
            }
            output: { data: { repoName: string } }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { providerId: string } } & {
              json: { actorId: string; repoName: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { providerId: string } } & {
              json: { actorId: string; repoName: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { providerId: string } } & {
              json: { actorId: string; repoName: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { providerId: string } } & {
              json: { actorId: string; repoName: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { providerId: string } } & {
              json: { actorId: string; repoName: string }
            }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { providerId: string } } & {
              json: { actorId: string; repoName: string }
            }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { providerId: string } } & {
              json: { actorId: string; repoName: string }
            }
            output: {}
            outputFormat: string
            status: 415
          }
        | {
            input: { param: { providerId: string } } & {
              json: { actorId: string; repoName: string }
            }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/tools/encode-and-sign': {
      $post:
        | {
            input: { json: { [key: string]: unknown } }
            output: { data: { encoded: string } }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 415
          }
        | {
            input: { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/v2/tools/decode-and-verify': {
      $post:
        | {
            input: { json: { encoded: string } }
            output: {
              data: { decoded: any; encodedByUserId: string | null; isVerifiedUser: boolean }
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: { encoded: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: { encoded: string } }; output: {}; outputFormat: string; status: 405 }
        | { input: { json: { encoded: string } }; output: {}; outputFormat: string; status: 413 }
        | { input: { json: { encoded: string } }; output: {}; outputFormat: string; status: 415 }
        | { input: { json: { encoded: string } }; output: {}; outputFormat: string; status: 429 }
    }
  },
  '/'
>
export default routes
