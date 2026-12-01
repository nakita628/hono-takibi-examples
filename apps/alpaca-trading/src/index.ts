import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getV1LocatesRoute,
  postV1LocatesRoute,
  getV1LocatesLocateIdRoute,
  getV1LocatesQuotesRoute,
  getV2beta1EventsActivitiesRoute,
  getV2AccountRoute,
  getV2AccountActivitiesRoute,
  getV2AccountActivitiesActivityTypeRoute,
  getV2AccountConfigurationsRoute,
  patchV2AccountConfigurationsRoute,
  getV2AccountPortfolioHistoryRoute,
  getV2AssetsRoute,
  getV2AssetsSymbolOrAssetIdRoute,
  getV2CalendarRoute,
  getV2ClockRoute,
  getV2CorporateActionsAnnouncementsRoute,
  getV2CorporateActionsAnnouncementsIdRoute,
  getV2OptionsContractsRoute,
  getV2OptionsContractsSymbolOrIdRoute,
  deleteV2OrdersRoute,
  getV2OrdersRoute,
  postV2OrdersRoute,
  deleteV2OrdersOrderIdRoute,
  getV2OrdersOrderIdRoute,
  patchV2OrdersOrderIdRoute,
  getV2OrdersByClientOrderIdRoute,
  deleteV2PositionsRoute,
  getV2PositionsRoute,
  deleteV2PositionsSymbolOrAssetIdRoute,
  getV2PositionsSymbolOrAssetIdRoute,
  postV2PositionsSymbolOrContractIdDoNotExerciseRoute,
  postV2PositionsSymbolOrContractIdExerciseRoute,
  postV2TokenizationMintRoute,
  getV2TokenizationRequestsRoute,
  getV2TokenizationRequestsTokenizationRequestIdRoute,
  getV2TokenizationRequestsByClientRequestIdRoute,
  getV2WalletsRoute,
  getV2WalletsFeesEstimateRoute,
  getV2WalletsTransfersRoute,
  getV2WalletsTransfersTransferIdRoute,
  getV2WalletsTravelRuleVaspsRoute,
  getV2WalletsWhitelistsRoute,
  postV2WalletsWhitelistsRoute,
  deleteV2WalletsWhitelistsWhitelistedAddressIdRoute,
  patchV2WalletsWhitelistsWhitelistedAddressIdTravelRuleInfoRoute,
  getV2WatchlistsRoute,
  postV2WatchlistsRoute,
  deleteV2WatchlistsWatchlistIdRoute,
  getV2WatchlistsWatchlistIdRoute,
  postV2WatchlistsWatchlistIdRoute,
  putV2WatchlistsWatchlistIdRoute,
  deleteV2WatchlistsWatchlistIdSymbolRoute,
  deleteV2WatchlistsByNameRoute,
  getV2WatchlistsByNameRoute,
  postV2WatchlistsByNameRoute,
  putV2WatchlistsByNameRoute,
  getV3CalendarMarketRoute,
  getV3ClockRoute,
} from './routes'
import {
  getV1LocatesRouteHandler,
  postV1LocatesRouteHandler,
  getV1LocatesLocateIdRouteHandler,
  getV1LocatesQuotesRouteHandler,
  getV2beta1EventsActivitiesRouteHandler,
  getV2AccountRouteHandler,
  getV2AccountActivitiesRouteHandler,
  getV2AccountActivitiesActivityTypeRouteHandler,
  getV2AccountConfigurationsRouteHandler,
  patchV2AccountConfigurationsRouteHandler,
  getV2AccountPortfolioHistoryRouteHandler,
  getV2AssetsRouteHandler,
  getV2AssetsSymbolOrAssetIdRouteHandler,
  getV2CalendarRouteHandler,
  getV2ClockRouteHandler,
  getV2CorporateActionsAnnouncementsRouteHandler,
  getV2CorporateActionsAnnouncementsIdRouteHandler,
  getV2OptionsContractsRouteHandler,
  getV2OptionsContractsSymbolOrIdRouteHandler,
  deleteV2OrdersRouteHandler,
  getV2OrdersRouteHandler,
  postV2OrdersRouteHandler,
  deleteV2OrdersOrderIdRouteHandler,
  getV2OrdersOrderIdRouteHandler,
  patchV2OrdersOrderIdRouteHandler,
  getV2OrdersByClientOrderIdRouteHandler,
  deleteV2PositionsRouteHandler,
  getV2PositionsRouteHandler,
  deleteV2PositionsSymbolOrAssetIdRouteHandler,
  getV2PositionsSymbolOrAssetIdRouteHandler,
  postV2PositionsSymbolOrContractIdDoNotExerciseRouteHandler,
  postV2PositionsSymbolOrContractIdExerciseRouteHandler,
  postV2TokenizationMintRouteHandler,
  getV2TokenizationRequestsRouteHandler,
  getV2TokenizationRequestsTokenizationRequestIdRouteHandler,
  getV2TokenizationRequestsByClientRequestIdRouteHandler,
  getV2WalletsRouteHandler,
  getV2WalletsFeesEstimateRouteHandler,
  getV2WalletsTransfersRouteHandler,
  getV2WalletsTransfersTransferIdRouteHandler,
  getV2WalletsTravelRuleVaspsRouteHandler,
  getV2WalletsWhitelistsRouteHandler,
  postV2WalletsWhitelistsRouteHandler,
  deleteV2WalletsWhitelistsWhitelistedAddressIdRouteHandler,
  patchV2WalletsWhitelistsWhitelistedAddressIdTravelRuleInfoRouteHandler,
  getV2WatchlistsRouteHandler,
  postV2WatchlistsRouteHandler,
  deleteV2WatchlistsWatchlistIdRouteHandler,
  getV2WatchlistsWatchlistIdRouteHandler,
  postV2WatchlistsWatchlistIdRouteHandler,
  putV2WatchlistsWatchlistIdRouteHandler,
  deleteV2WatchlistsWatchlistIdSymbolRouteHandler,
  deleteV2WatchlistsByNameRouteHandler,
  getV2WatchlistsByNameRouteHandler,
  postV2WatchlistsByNameRouteHandler,
  putV2WatchlistsByNameRouteHandler,
  getV3CalendarMarketRouteHandler,
  getV3ClockRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getV1LocatesRoute, getV1LocatesRouteHandler)
  .openapi(postV1LocatesRoute, postV1LocatesRouteHandler)
  .openapi(getV1LocatesLocateIdRoute, getV1LocatesLocateIdRouteHandler)
  .openapi(getV1LocatesQuotesRoute, getV1LocatesQuotesRouteHandler)
  .openapi(getV2beta1EventsActivitiesRoute, getV2beta1EventsActivitiesRouteHandler)
  .openapi(getV2AccountRoute, getV2AccountRouteHandler)
  .openapi(getV2AccountActivitiesRoute, getV2AccountActivitiesRouteHandler)
  .openapi(getV2AccountActivitiesActivityTypeRoute, getV2AccountActivitiesActivityTypeRouteHandler)
  .openapi(getV2AccountConfigurationsRoute, getV2AccountConfigurationsRouteHandler)
  .openapi(patchV2AccountConfigurationsRoute, patchV2AccountConfigurationsRouteHandler)
  .openapi(getV2AccountPortfolioHistoryRoute, getV2AccountPortfolioHistoryRouteHandler)
  .openapi(getV2AssetsRoute, getV2AssetsRouteHandler)
  .openapi(getV2AssetsSymbolOrAssetIdRoute, getV2AssetsSymbolOrAssetIdRouteHandler)
  .openapi(getV2CalendarRoute, getV2CalendarRouteHandler)
  .openapi(getV2ClockRoute, getV2ClockRouteHandler)
  .openapi(getV2CorporateActionsAnnouncementsRoute, getV2CorporateActionsAnnouncementsRouteHandler)
  .openapi(
    getV2CorporateActionsAnnouncementsIdRoute,
    getV2CorporateActionsAnnouncementsIdRouteHandler,
  )
  .openapi(getV2OptionsContractsRoute, getV2OptionsContractsRouteHandler)
  .openapi(getV2OptionsContractsSymbolOrIdRoute, getV2OptionsContractsSymbolOrIdRouteHandler)
  .openapi(deleteV2OrdersRoute, deleteV2OrdersRouteHandler)
  .openapi(getV2OrdersRoute, getV2OrdersRouteHandler)
  .openapi(postV2OrdersRoute, postV2OrdersRouteHandler)
  .openapi(deleteV2OrdersOrderIdRoute, deleteV2OrdersOrderIdRouteHandler)
  .openapi(getV2OrdersOrderIdRoute, getV2OrdersOrderIdRouteHandler)
  .openapi(patchV2OrdersOrderIdRoute, patchV2OrdersOrderIdRouteHandler)
  .openapi(getV2OrdersByClientOrderIdRoute, getV2OrdersByClientOrderIdRouteHandler)
  .openapi(deleteV2PositionsRoute, deleteV2PositionsRouteHandler)
  .openapi(getV2PositionsRoute, getV2PositionsRouteHandler)
  .openapi(deleteV2PositionsSymbolOrAssetIdRoute, deleteV2PositionsSymbolOrAssetIdRouteHandler)
  .openapi(getV2PositionsSymbolOrAssetIdRoute, getV2PositionsSymbolOrAssetIdRouteHandler)
  .openapi(
    postV2PositionsSymbolOrContractIdDoNotExerciseRoute,
    postV2PositionsSymbolOrContractIdDoNotExerciseRouteHandler,
  )
  .openapi(
    postV2PositionsSymbolOrContractIdExerciseRoute,
    postV2PositionsSymbolOrContractIdExerciseRouteHandler,
  )
  .openapi(postV2TokenizationMintRoute, postV2TokenizationMintRouteHandler)
  .openapi(getV2TokenizationRequestsRoute, getV2TokenizationRequestsRouteHandler)
  .openapi(
    getV2TokenizationRequestsTokenizationRequestIdRoute,
    getV2TokenizationRequestsTokenizationRequestIdRouteHandler,
  )
  .openapi(
    getV2TokenizationRequestsByClientRequestIdRoute,
    getV2TokenizationRequestsByClientRequestIdRouteHandler,
  )
  .openapi(getV2WalletsRoute, getV2WalletsRouteHandler)
  .openapi(getV2WalletsFeesEstimateRoute, getV2WalletsFeesEstimateRouteHandler)
  .openapi(getV2WalletsTransfersRoute, getV2WalletsTransfersRouteHandler)
  .openapi(getV2WalletsTransfersTransferIdRoute, getV2WalletsTransfersTransferIdRouteHandler)
  .openapi(getV2WalletsTravelRuleVaspsRoute, getV2WalletsTravelRuleVaspsRouteHandler)
  .openapi(getV2WalletsWhitelistsRoute, getV2WalletsWhitelistsRouteHandler)
  .openapi(postV2WalletsWhitelistsRoute, postV2WalletsWhitelistsRouteHandler)
  .openapi(
    deleteV2WalletsWhitelistsWhitelistedAddressIdRoute,
    deleteV2WalletsWhitelistsWhitelistedAddressIdRouteHandler,
  )
  .openapi(
    patchV2WalletsWhitelistsWhitelistedAddressIdTravelRuleInfoRoute,
    patchV2WalletsWhitelistsWhitelistedAddressIdTravelRuleInfoRouteHandler,
  )
  .openapi(getV2WatchlistsRoute, getV2WatchlistsRouteHandler)
  .openapi(postV2WatchlistsRoute, postV2WatchlistsRouteHandler)
  .openapi(deleteV2WatchlistsWatchlistIdRoute, deleteV2WatchlistsWatchlistIdRouteHandler)
  .openapi(getV2WatchlistsWatchlistIdRoute, getV2WatchlistsWatchlistIdRouteHandler)
  .openapi(postV2WatchlistsWatchlistIdRoute, postV2WatchlistsWatchlistIdRouteHandler)
  .openapi(putV2WatchlistsWatchlistIdRoute, putV2WatchlistsWatchlistIdRouteHandler)
  .openapi(
    deleteV2WatchlistsWatchlistIdSymbolRoute,
    deleteV2WatchlistsWatchlistIdSymbolRouteHandler,
  )
  .openapi(deleteV2WatchlistsByNameRoute, deleteV2WatchlistsByNameRouteHandler)
  .openapi(getV2WatchlistsByNameRoute, getV2WatchlistsByNameRouteHandler)
  .openapi(postV2WatchlistsByNameRoute, postV2WatchlistsByNameRouteHandler)
  .openapi(putV2WatchlistsByNameRoute, putV2WatchlistsByNameRouteHandler)
  .openapi(getV3CalendarMarketRoute, getV3CalendarMarketRouteHandler)
  .openapi(getV3ClockRoute, getV3ClockRouteHandler)

export default app
