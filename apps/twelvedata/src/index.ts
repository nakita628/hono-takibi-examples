import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getAdRoute,
  getAddRoute,
  getAdoscRoute,
  getAdxRoute,
  getAdxrRoute,
  getAnalystRatingsLightRoute,
  getAnalystRatingsUsEquitiesRoute,
  getApiUsageRoute,
  getApoRoute,
  getAroonRoute,
  getAroonoscRoute,
  getAtrRoute,
  getAvgRoute,
  getAvgpriceRoute,
  getBalanceSheetRoute,
  getBalanceSheetConsolidatedRoute,
  postBatchRoute,
  getBbandsRoute,
  getBetaRoute,
  getBondsRoute,
  getBopRoute,
  getCashFlowRoute,
  getCashFlowConsolidatedRoute,
  getCciRoute,
  getCeilRoute,
  getCmoRoute,
  getCommoditiesRoute,
  getCoppockRoute,
  getCorrelRoute,
  getCountriesRoute,
  getCrossListingsRoute,
  getCrsiRoute,
  getCryptocurrenciesRoute,
  getCryptocurrencyExchangesRoute,
  getCurrencyConversionRoute,
  getDemaRoute,
  getDirectHoldersRoute,
  getDivRoute,
  getDividendsRoute,
  getDividendsCalendarRoute,
  getDpoRoute,
  getDxRoute,
  getEarliestTimestampRoute,
  getEarningsRoute,
  getEarningsCalendarRoute,
  getEarningsEstimateRoute,
  getEdgarFilingsArchiveRoute,
  getEmaRoute,
  getEodRoute,
  getEpsRevisionsRoute,
  getEpsTrendRoute,
  getEtfsRoute,
  getEtfsFamilyRoute,
  getEtfsListRoute,
  getEtfsTypeRoute,
  getEtfsWorldRoute,
  getEtfsWorldCompositionRoute,
  getEtfsWorldPerformanceRoute,
  getEtfsWorldRiskRoute,
  getEtfsWorldSummaryRoute,
  getExchangeRateRoute,
  getExchangeScheduleRoute,
  getExchangesRoute,
  getExpRoute,
  getFloorRoute,
  getForexPairsRoute,
  getFundHoldersRoute,
  getFundsRoute,
  getGrowthEstimatesRoute,
  getHeikinashicandlesRoute,
  getHlc3Route,
  getHtDcperiodRoute,
  getHtDcphaseRoute,
  getHtPhasorRoute,
  getHtSineRoute,
  getHtTrendlineRoute,
  getHtTrendmodeRoute,
  getIchimokuRoute,
  getIncomeStatementRoute,
  getIncomeStatementConsolidatedRoute,
  getInsiderTransactionsRoute,
  getInstitutionalHoldersRoute,
  getInstrumentTypeRoute,
  getIntervalsRoute,
  getIpoCalendarRoute,
  getKamaRoute,
  getKeltnerRoute,
  getKeyExecutivesRoute,
  getKstRoute,
  getLastChangeEndpointRoute,
  getLinearregRoute,
  getLinearregangleRoute,
  getLinearreginterceptRoute,
  getLinearregslopeRoute,
  getLnRoute,
  getLog10Route,
  getLogoRoute,
  getMaRoute,
  getMacdRoute,
  getMacdSlopeRoute,
  getMacdextRoute,
  getMamaRoute,
  getMarketCapRoute,
  getMarketMoversMarketRoute,
  getMarketStateRoute,
  getMaxRoute,
  getMaxindexRoute,
  getMcginleyDynamicRoute,
  getMedpriceRoute,
  getMfiRoute,
  getMidpointRoute,
  getMidpriceRoute,
  getMinRoute,
  getMinindexRoute,
  getMinmaxRoute,
  getMinmaxindexRoute,
  getMinusDiRoute,
  getMinusDmRoute,
  getMomRoute,
  getMoneyMarketFundsListRoute,
  getMoneyMarketFundsWorldRoute,
  getMultRoute,
  getMutualFundsFamilyRoute,
  getMutualFundsListRoute,
  getMutualFundsTypeRoute,
  getMutualFundsWorldRoute,
  getMutualFundsWorldCompositionRoute,
  getMutualFundsWorldPerformanceRoute,
  getMutualFundsWorldPurchaseInfoRoute,
  getMutualFundsWorldRatingsRoute,
  getMutualFundsWorldRiskRoute,
  getMutualFundsWorldSummaryRoute,
  getMutualFundsWorldSustainabilityRoute,
  getNatrRoute,
  getObvRoute,
  getPercentBRoute,
  getPivotPointsHlRoute,
  getPlusDiRoute,
  getPlusDmRoute,
  getPpoRoute,
  getPressReleasesRoute,
  getPriceRoute,
  getPriceTargetRoute,
  getProfileRoute,
  getQuoteRoute,
  getRecommendationsRoute,
  getRevenueEstimateRoute,
  getRocRoute,
  getRocpRoute,
  getRocrRoute,
  getRocr100Route,
  getRsiRoute,
  getRvolRoute,
  getSanctionsSourceRoute,
  getSarRoute,
  getSarextRoute,
  getSmaRoute,
  getSplitsRoute,
  getSplitsCalendarRoute,
  getSqrtRoute,
  getStatisticsRoute,
  getStddevRoute,
  getStochRoute,
  getStochfRoute,
  getStochrsiRoute,
  getStocksRoute,
  getSubRoute,
  getSumRoute,
  getSupertrendRoute,
  getSupertrendHeikinashicandlesRoute,
  getSymbolSearchRoute,
  getT3maRoute,
  getTaxInfoRoute,
  getTechnicalIndicatorsRoute,
  getTemaRoute,
  getTimeSeriesRoute,
  getTimeSeriesCrossRoute,
  getTrangeRoute,
  getTrimaRoute,
  getTsfRoute,
  getTyppriceRoute,
  getUltoscRoute,
  getVarRoute,
  getVwapRoute,
  getWclpriceRoute,
  getWillrRoute,
  getWmaRoute,
} from './routes'
import {
  getAdRouteHandler,
  getAddRouteHandler,
  getAdoscRouteHandler,
  getAdxRouteHandler,
  getAdxrRouteHandler,
  getAnalystRatingsLightRouteHandler,
  getAnalystRatingsUsEquitiesRouteHandler,
  getApiUsageRouteHandler,
  getApoRouteHandler,
  getAroonRouteHandler,
  getAroonoscRouteHandler,
  getAtrRouteHandler,
  getAvgRouteHandler,
  getAvgpriceRouteHandler,
  getBalanceSheetRouteHandler,
  getBalanceSheetConsolidatedRouteHandler,
  postBatchRouteHandler,
  getBbandsRouteHandler,
  getBetaRouteHandler,
  getBondsRouteHandler,
  getBopRouteHandler,
  getCashFlowRouteHandler,
  getCashFlowConsolidatedRouteHandler,
  getCciRouteHandler,
  getCeilRouteHandler,
  getCmoRouteHandler,
  getCommoditiesRouteHandler,
  getCoppockRouteHandler,
  getCorrelRouteHandler,
  getCountriesRouteHandler,
  getCrossListingsRouteHandler,
  getCrsiRouteHandler,
  getCryptocurrenciesRouteHandler,
  getCryptocurrencyExchangesRouteHandler,
  getCurrencyConversionRouteHandler,
  getDemaRouteHandler,
  getDirectHoldersRouteHandler,
  getDivRouteHandler,
  getDividendsRouteHandler,
  getDividendsCalendarRouteHandler,
  getDpoRouteHandler,
  getDxRouteHandler,
  getEarliestTimestampRouteHandler,
  getEarningsRouteHandler,
  getEarningsCalendarRouteHandler,
  getEarningsEstimateRouteHandler,
  getEdgarFilingsArchiveRouteHandler,
  getEmaRouteHandler,
  getEodRouteHandler,
  getEpsRevisionsRouteHandler,
  getEpsTrendRouteHandler,
  getEtfsRouteHandler,
  getEtfsFamilyRouteHandler,
  getEtfsListRouteHandler,
  getEtfsTypeRouteHandler,
  getEtfsWorldRouteHandler,
  getEtfsWorldCompositionRouteHandler,
  getEtfsWorldPerformanceRouteHandler,
  getEtfsWorldRiskRouteHandler,
  getEtfsWorldSummaryRouteHandler,
  getExchangeRateRouteHandler,
  getExchangeScheduleRouteHandler,
  getExchangesRouteHandler,
  getExpRouteHandler,
  getFloorRouteHandler,
  getForexPairsRouteHandler,
  getFundHoldersRouteHandler,
  getFundsRouteHandler,
  getGrowthEstimatesRouteHandler,
  getHeikinashicandlesRouteHandler,
  getHlc3RouteHandler,
  getHtDcperiodRouteHandler,
  getHtDcphaseRouteHandler,
  getHtPhasorRouteHandler,
  getHtSineRouteHandler,
  getHtTrendlineRouteHandler,
  getHtTrendmodeRouteHandler,
  getIchimokuRouteHandler,
  getIncomeStatementRouteHandler,
  getIncomeStatementConsolidatedRouteHandler,
  getInsiderTransactionsRouteHandler,
  getInstitutionalHoldersRouteHandler,
  getInstrumentTypeRouteHandler,
  getIntervalsRouteHandler,
  getIpoCalendarRouteHandler,
  getKamaRouteHandler,
  getKeltnerRouteHandler,
  getKeyExecutivesRouteHandler,
  getKstRouteHandler,
  getLastChangeEndpointRouteHandler,
  getLinearregRouteHandler,
  getLinearregangleRouteHandler,
  getLinearreginterceptRouteHandler,
  getLinearregslopeRouteHandler,
  getLnRouteHandler,
  getLog10RouteHandler,
  getLogoRouteHandler,
  getMaRouteHandler,
  getMacdRouteHandler,
  getMacdSlopeRouteHandler,
  getMacdextRouteHandler,
  getMamaRouteHandler,
  getMarketCapRouteHandler,
  getMarketMoversMarketRouteHandler,
  getMarketStateRouteHandler,
  getMaxRouteHandler,
  getMaxindexRouteHandler,
  getMcginleyDynamicRouteHandler,
  getMedpriceRouteHandler,
  getMfiRouteHandler,
  getMidpointRouteHandler,
  getMidpriceRouteHandler,
  getMinRouteHandler,
  getMinindexRouteHandler,
  getMinmaxRouteHandler,
  getMinmaxindexRouteHandler,
  getMinusDiRouteHandler,
  getMinusDmRouteHandler,
  getMomRouteHandler,
  getMoneyMarketFundsListRouteHandler,
  getMoneyMarketFundsWorldRouteHandler,
  getMultRouteHandler,
  getMutualFundsFamilyRouteHandler,
  getMutualFundsListRouteHandler,
  getMutualFundsTypeRouteHandler,
  getMutualFundsWorldRouteHandler,
  getMutualFundsWorldCompositionRouteHandler,
  getMutualFundsWorldPerformanceRouteHandler,
  getMutualFundsWorldPurchaseInfoRouteHandler,
  getMutualFundsWorldRatingsRouteHandler,
  getMutualFundsWorldRiskRouteHandler,
  getMutualFundsWorldSummaryRouteHandler,
  getMutualFundsWorldSustainabilityRouteHandler,
  getNatrRouteHandler,
  getObvRouteHandler,
  getPercentBRouteHandler,
  getPivotPointsHlRouteHandler,
  getPlusDiRouteHandler,
  getPlusDmRouteHandler,
  getPpoRouteHandler,
  getPressReleasesRouteHandler,
  getPriceRouteHandler,
  getPriceTargetRouteHandler,
  getProfileRouteHandler,
  getQuoteRouteHandler,
  getRecommendationsRouteHandler,
  getRevenueEstimateRouteHandler,
  getRocRouteHandler,
  getRocpRouteHandler,
  getRocrRouteHandler,
  getRocr100RouteHandler,
  getRsiRouteHandler,
  getRvolRouteHandler,
  getSanctionsSourceRouteHandler,
  getSarRouteHandler,
  getSarextRouteHandler,
  getSmaRouteHandler,
  getSplitsRouteHandler,
  getSplitsCalendarRouteHandler,
  getSqrtRouteHandler,
  getStatisticsRouteHandler,
  getStddevRouteHandler,
  getStochRouteHandler,
  getStochfRouteHandler,
  getStochrsiRouteHandler,
  getStocksRouteHandler,
  getSubRouteHandler,
  getSumRouteHandler,
  getSupertrendRouteHandler,
  getSupertrendHeikinashicandlesRouteHandler,
  getSymbolSearchRouteHandler,
  getT3maRouteHandler,
  getTaxInfoRouteHandler,
  getTechnicalIndicatorsRouteHandler,
  getTemaRouteHandler,
  getTimeSeriesRouteHandler,
  getTimeSeriesCrossRouteHandler,
  getTrangeRouteHandler,
  getTrimaRouteHandler,
  getTsfRouteHandler,
  getTyppriceRouteHandler,
  getUltoscRouteHandler,
  getVarRouteHandler,
  getVwapRouteHandler,
  getWclpriceRouteHandler,
  getWillrRouteHandler,
  getWmaRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getAdRoute, getAdRouteHandler)
  .openapi(getAddRoute, getAddRouteHandler)
  .openapi(getAdoscRoute, getAdoscRouteHandler)
  .openapi(getAdxRoute, getAdxRouteHandler)
  .openapi(getAdxrRoute, getAdxrRouteHandler)
  .openapi(getAnalystRatingsLightRoute, getAnalystRatingsLightRouteHandler)
  .openapi(getAnalystRatingsUsEquitiesRoute, getAnalystRatingsUsEquitiesRouteHandler)
  .openapi(getApiUsageRoute, getApiUsageRouteHandler)
  .openapi(getApoRoute, getApoRouteHandler)
  .openapi(getAroonRoute, getAroonRouteHandler)
  .openapi(getAroonoscRoute, getAroonoscRouteHandler)
  .openapi(getAtrRoute, getAtrRouteHandler)
  .openapi(getAvgRoute, getAvgRouteHandler)
  .openapi(getAvgpriceRoute, getAvgpriceRouteHandler)
  .openapi(getBalanceSheetRoute, getBalanceSheetRouteHandler)
  .openapi(getBalanceSheetConsolidatedRoute, getBalanceSheetConsolidatedRouteHandler)
  .openapi(postBatchRoute, postBatchRouteHandler)
  .openapi(getBbandsRoute, getBbandsRouteHandler)
  .openapi(getBetaRoute, getBetaRouteHandler)
  .openapi(getBondsRoute, getBondsRouteHandler)
  .openapi(getBopRoute, getBopRouteHandler)
  .openapi(getCashFlowRoute, getCashFlowRouteHandler)
  .openapi(getCashFlowConsolidatedRoute, getCashFlowConsolidatedRouteHandler)
  .openapi(getCciRoute, getCciRouteHandler)
  .openapi(getCeilRoute, getCeilRouteHandler)
  .openapi(getCmoRoute, getCmoRouteHandler)
  .openapi(getCommoditiesRoute, getCommoditiesRouteHandler)
  .openapi(getCoppockRoute, getCoppockRouteHandler)
  .openapi(getCorrelRoute, getCorrelRouteHandler)
  .openapi(getCountriesRoute, getCountriesRouteHandler)
  .openapi(getCrossListingsRoute, getCrossListingsRouteHandler)
  .openapi(getCrsiRoute, getCrsiRouteHandler)
  .openapi(getCryptocurrenciesRoute, getCryptocurrenciesRouteHandler)
  .openapi(getCryptocurrencyExchangesRoute, getCryptocurrencyExchangesRouteHandler)
  .openapi(getCurrencyConversionRoute, getCurrencyConversionRouteHandler)
  .openapi(getDemaRoute, getDemaRouteHandler)
  .openapi(getDirectHoldersRoute, getDirectHoldersRouteHandler)
  .openapi(getDivRoute, getDivRouteHandler)
  .openapi(getDividendsRoute, getDividendsRouteHandler)
  .openapi(getDividendsCalendarRoute, getDividendsCalendarRouteHandler)
  .openapi(getDpoRoute, getDpoRouteHandler)
  .openapi(getDxRoute, getDxRouteHandler)
  .openapi(getEarliestTimestampRoute, getEarliestTimestampRouteHandler)
  .openapi(getEarningsRoute, getEarningsRouteHandler)
  .openapi(getEarningsCalendarRoute, getEarningsCalendarRouteHandler)
  .openapi(getEarningsEstimateRoute, getEarningsEstimateRouteHandler)
  .openapi(getEdgarFilingsArchiveRoute, getEdgarFilingsArchiveRouteHandler)
  .openapi(getEmaRoute, getEmaRouteHandler)
  .openapi(getEodRoute, getEodRouteHandler)
  .openapi(getEpsRevisionsRoute, getEpsRevisionsRouteHandler)
  .openapi(getEpsTrendRoute, getEpsTrendRouteHandler)
  .openapi(getEtfsRoute, getEtfsRouteHandler)
  .openapi(getEtfsFamilyRoute, getEtfsFamilyRouteHandler)
  .openapi(getEtfsListRoute, getEtfsListRouteHandler)
  .openapi(getEtfsTypeRoute, getEtfsTypeRouteHandler)
  .openapi(getEtfsWorldRoute, getEtfsWorldRouteHandler)
  .openapi(getEtfsWorldCompositionRoute, getEtfsWorldCompositionRouteHandler)
  .openapi(getEtfsWorldPerformanceRoute, getEtfsWorldPerformanceRouteHandler)
  .openapi(getEtfsWorldRiskRoute, getEtfsWorldRiskRouteHandler)
  .openapi(getEtfsWorldSummaryRoute, getEtfsWorldSummaryRouteHandler)
  .openapi(getExchangeRateRoute, getExchangeRateRouteHandler)
  .openapi(getExchangeScheduleRoute, getExchangeScheduleRouteHandler)
  .openapi(getExchangesRoute, getExchangesRouteHandler)
  .openapi(getExpRoute, getExpRouteHandler)
  .openapi(getFloorRoute, getFloorRouteHandler)
  .openapi(getForexPairsRoute, getForexPairsRouteHandler)
  .openapi(getFundHoldersRoute, getFundHoldersRouteHandler)
  .openapi(getFundsRoute, getFundsRouteHandler)
  .openapi(getGrowthEstimatesRoute, getGrowthEstimatesRouteHandler)
  .openapi(getHeikinashicandlesRoute, getHeikinashicandlesRouteHandler)
  .openapi(getHlc3Route, getHlc3RouteHandler)
  .openapi(getHtDcperiodRoute, getHtDcperiodRouteHandler)
  .openapi(getHtDcphaseRoute, getHtDcphaseRouteHandler)
  .openapi(getHtPhasorRoute, getHtPhasorRouteHandler)
  .openapi(getHtSineRoute, getHtSineRouteHandler)
  .openapi(getHtTrendlineRoute, getHtTrendlineRouteHandler)
  .openapi(getHtTrendmodeRoute, getHtTrendmodeRouteHandler)
  .openapi(getIchimokuRoute, getIchimokuRouteHandler)
  .openapi(getIncomeStatementRoute, getIncomeStatementRouteHandler)
  .openapi(getIncomeStatementConsolidatedRoute, getIncomeStatementConsolidatedRouteHandler)
  .openapi(getInsiderTransactionsRoute, getInsiderTransactionsRouteHandler)
  .openapi(getInstitutionalHoldersRoute, getInstitutionalHoldersRouteHandler)
  .openapi(getInstrumentTypeRoute, getInstrumentTypeRouteHandler)
  .openapi(getIntervalsRoute, getIntervalsRouteHandler)
  .openapi(getIpoCalendarRoute, getIpoCalendarRouteHandler)
  .openapi(getKamaRoute, getKamaRouteHandler)
  .openapi(getKeltnerRoute, getKeltnerRouteHandler)
  .openapi(getKeyExecutivesRoute, getKeyExecutivesRouteHandler)
  .openapi(getKstRoute, getKstRouteHandler)
  .openapi(getLastChangeEndpointRoute, getLastChangeEndpointRouteHandler)
  .openapi(getLinearregRoute, getLinearregRouteHandler)
  .openapi(getLinearregangleRoute, getLinearregangleRouteHandler)
  .openapi(getLinearreginterceptRoute, getLinearreginterceptRouteHandler)
  .openapi(getLinearregslopeRoute, getLinearregslopeRouteHandler)
  .openapi(getLnRoute, getLnRouteHandler)
  .openapi(getLog10Route, getLog10RouteHandler)
  .openapi(getLogoRoute, getLogoRouteHandler)
  .openapi(getMaRoute, getMaRouteHandler)
  .openapi(getMacdRoute, getMacdRouteHandler)
  .openapi(getMacdSlopeRoute, getMacdSlopeRouteHandler)
  .openapi(getMacdextRoute, getMacdextRouteHandler)
  .openapi(getMamaRoute, getMamaRouteHandler)
  .openapi(getMarketCapRoute, getMarketCapRouteHandler)
  .openapi(getMarketMoversMarketRoute, getMarketMoversMarketRouteHandler)
  .openapi(getMarketStateRoute, getMarketStateRouteHandler)
  .openapi(getMaxRoute, getMaxRouteHandler)
  .openapi(getMaxindexRoute, getMaxindexRouteHandler)
  .openapi(getMcginleyDynamicRoute, getMcginleyDynamicRouteHandler)
  .openapi(getMedpriceRoute, getMedpriceRouteHandler)
  .openapi(getMfiRoute, getMfiRouteHandler)
  .openapi(getMidpointRoute, getMidpointRouteHandler)
  .openapi(getMidpriceRoute, getMidpriceRouteHandler)
  .openapi(getMinRoute, getMinRouteHandler)
  .openapi(getMinindexRoute, getMinindexRouteHandler)
  .openapi(getMinmaxRoute, getMinmaxRouteHandler)
  .openapi(getMinmaxindexRoute, getMinmaxindexRouteHandler)
  .openapi(getMinusDiRoute, getMinusDiRouteHandler)
  .openapi(getMinusDmRoute, getMinusDmRouteHandler)
  .openapi(getMomRoute, getMomRouteHandler)
  .openapi(getMoneyMarketFundsListRoute, getMoneyMarketFundsListRouteHandler)
  .openapi(getMoneyMarketFundsWorldRoute, getMoneyMarketFundsWorldRouteHandler)
  .openapi(getMultRoute, getMultRouteHandler)
  .openapi(getMutualFundsFamilyRoute, getMutualFundsFamilyRouteHandler)
  .openapi(getMutualFundsListRoute, getMutualFundsListRouteHandler)
  .openapi(getMutualFundsTypeRoute, getMutualFundsTypeRouteHandler)
  .openapi(getMutualFundsWorldRoute, getMutualFundsWorldRouteHandler)
  .openapi(getMutualFundsWorldCompositionRoute, getMutualFundsWorldCompositionRouteHandler)
  .openapi(getMutualFundsWorldPerformanceRoute, getMutualFundsWorldPerformanceRouteHandler)
  .openapi(getMutualFundsWorldPurchaseInfoRoute, getMutualFundsWorldPurchaseInfoRouteHandler)
  .openapi(getMutualFundsWorldRatingsRoute, getMutualFundsWorldRatingsRouteHandler)
  .openapi(getMutualFundsWorldRiskRoute, getMutualFundsWorldRiskRouteHandler)
  .openapi(getMutualFundsWorldSummaryRoute, getMutualFundsWorldSummaryRouteHandler)
  .openapi(getMutualFundsWorldSustainabilityRoute, getMutualFundsWorldSustainabilityRouteHandler)
  .openapi(getNatrRoute, getNatrRouteHandler)
  .openapi(getObvRoute, getObvRouteHandler)
  .openapi(getPercentBRoute, getPercentBRouteHandler)
  .openapi(getPivotPointsHlRoute, getPivotPointsHlRouteHandler)
  .openapi(getPlusDiRoute, getPlusDiRouteHandler)
  .openapi(getPlusDmRoute, getPlusDmRouteHandler)
  .openapi(getPpoRoute, getPpoRouteHandler)
  .openapi(getPressReleasesRoute, getPressReleasesRouteHandler)
  .openapi(getPriceRoute, getPriceRouteHandler)
  .openapi(getPriceTargetRoute, getPriceTargetRouteHandler)
  .openapi(getProfileRoute, getProfileRouteHandler)
  .openapi(getQuoteRoute, getQuoteRouteHandler)
  .openapi(getRecommendationsRoute, getRecommendationsRouteHandler)
  .openapi(getRevenueEstimateRoute, getRevenueEstimateRouteHandler)
  .openapi(getRocRoute, getRocRouteHandler)
  .openapi(getRocpRoute, getRocpRouteHandler)
  .openapi(getRocrRoute, getRocrRouteHandler)
  .openapi(getRocr100Route, getRocr100RouteHandler)
  .openapi(getRsiRoute, getRsiRouteHandler)
  .openapi(getRvolRoute, getRvolRouteHandler)
  .openapi(getSanctionsSourceRoute, getSanctionsSourceRouteHandler)
  .openapi(getSarRoute, getSarRouteHandler)
  .openapi(getSarextRoute, getSarextRouteHandler)
  .openapi(getSmaRoute, getSmaRouteHandler)
  .openapi(getSplitsRoute, getSplitsRouteHandler)
  .openapi(getSplitsCalendarRoute, getSplitsCalendarRouteHandler)
  .openapi(getSqrtRoute, getSqrtRouteHandler)
  .openapi(getStatisticsRoute, getStatisticsRouteHandler)
  .openapi(getStddevRoute, getStddevRouteHandler)
  .openapi(getStochRoute, getStochRouteHandler)
  .openapi(getStochfRoute, getStochfRouteHandler)
  .openapi(getStochrsiRoute, getStochrsiRouteHandler)
  .openapi(getStocksRoute, getStocksRouteHandler)
  .openapi(getSubRoute, getSubRouteHandler)
  .openapi(getSumRoute, getSumRouteHandler)
  .openapi(getSupertrendRoute, getSupertrendRouteHandler)
  .openapi(getSupertrendHeikinashicandlesRoute, getSupertrendHeikinashicandlesRouteHandler)
  .openapi(getSymbolSearchRoute, getSymbolSearchRouteHandler)
  .openapi(getT3maRoute, getT3maRouteHandler)
  .openapi(getTaxInfoRoute, getTaxInfoRouteHandler)
  .openapi(getTechnicalIndicatorsRoute, getTechnicalIndicatorsRouteHandler)
  .openapi(getTemaRoute, getTemaRouteHandler)
  .openapi(getTimeSeriesRoute, getTimeSeriesRouteHandler)
  .openapi(getTimeSeriesCrossRoute, getTimeSeriesCrossRouteHandler)
  .openapi(getTrangeRoute, getTrangeRouteHandler)
  .openapi(getTrimaRoute, getTrimaRouteHandler)
  .openapi(getTsfRoute, getTsfRouteHandler)
  .openapi(getTyppriceRoute, getTyppriceRouteHandler)
  .openapi(getUltoscRoute, getUltoscRouteHandler)
  .openapi(getVarRoute, getVarRouteHandler)
  .openapi(getVwapRoute, getVwapRouteHandler)
  .openapi(getWclpriceRoute, getWclpriceRouteHandler)
  .openapi(getWillrRoute, getWillrRouteHandler)
  .openapi(getWmaRoute, getWmaRouteHandler)

export default app
