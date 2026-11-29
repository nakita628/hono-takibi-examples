import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getSourceIdsRoute,
  getSourceIdsZXYRoute,
  deleteCacheSourceIdRoute,
  getCatalogRoute,
  getFontFontstackStartEndRoute,
  getHealthRoute,
  getOgcRoute,
  getOgcApiRoute,
  getOgcCollectionsRoute,
  getOgcCollectionsCollectionIdRoute,
  getOgcCollectionsCollectionIdMapRoute,
  getOgcCollectionsCollectionIdTilesRoute,
  getOgcCollectionsCollectionIdTilesTileMatrixSetIdRoute,
  getOgcCollectionsCollectionIdTilesTileMatrixSetIdTileMatrixTileRowTileColRoute,
  getOgcConformanceRoute,
  getOgcMapRoute,
  getOgcMapTilesRoute,
  getOgcMapTilesTileMatrixSetIdRoute,
  getOgcMapTilesTileMatrixSetIdTileMatrixTileRowTileColRoute,
  getOgcStylesRoute,
  getOgcStylesStyleIdRoute,
  getOgcStylesStyleIdMapRoute,
  getOgcStylesStyleIdMapTilesRoute,
  getOgcStylesStyleIdMapTilesTileMatrixSetIdRoute,
  getOgcStylesStyleIdMapTilesTileMatrixSetIdTileMatrixTileRowTileColRoute,
  getOgcTileMatrixSetsRoute,
  getOgcTileMatrixSetsTileMatrixSetIdRoute,
  getSdfSpriteSourceIdsJsonRoute,
  getSdfSpriteSourceIdsPngRoute,
  getSpriteSourceIdsJsonRoute,
  getSpriteSourceIdsPngRoute,
  getStyleStyleIdRoute,
  getStyleStyleIdZXYFormatRoute,
  getStyleStyleIdStaticCameraSizeFormatRoute,
  postStyleStyleIdStaticCameraSizeFormatRoute,
} from './routes'
import {
  getSourceIdsRouteHandler,
  getSourceIdsZXYRouteHandler,
  deleteCacheSourceIdRouteHandler,
  getCatalogRouteHandler,
  getFontFontstackStartEndRouteHandler,
  getHealthRouteHandler,
  getOgcRouteHandler,
  getOgcApiRouteHandler,
  getOgcCollectionsRouteHandler,
  getOgcCollectionsCollectionIdRouteHandler,
  getOgcCollectionsCollectionIdMapRouteHandler,
  getOgcCollectionsCollectionIdTilesRouteHandler,
  getOgcCollectionsCollectionIdTilesTileMatrixSetIdRouteHandler,
  getOgcCollectionsCollectionIdTilesTileMatrixSetIdTileMatrixTileRowTileColRouteHandler,
  getOgcConformanceRouteHandler,
  getOgcMapRouteHandler,
  getOgcMapTilesRouteHandler,
  getOgcMapTilesTileMatrixSetIdRouteHandler,
  getOgcMapTilesTileMatrixSetIdTileMatrixTileRowTileColRouteHandler,
  getOgcStylesRouteHandler,
  getOgcStylesStyleIdRouteHandler,
  getOgcStylesStyleIdMapRouteHandler,
  getOgcStylesStyleIdMapTilesRouteHandler,
  getOgcStylesStyleIdMapTilesTileMatrixSetIdRouteHandler,
  getOgcStylesStyleIdMapTilesTileMatrixSetIdTileMatrixTileRowTileColRouteHandler,
  getOgcTileMatrixSetsRouteHandler,
  getOgcTileMatrixSetsTileMatrixSetIdRouteHandler,
  getSdfSpriteSourceIdsJsonRouteHandler,
  getSdfSpriteSourceIdsPngRouteHandler,
  getSpriteSourceIdsJsonRouteHandler,
  getSpriteSourceIdsPngRouteHandler,
  getStyleStyleIdRouteHandler,
  getStyleStyleIdZXYFormatRouteHandler,
  getStyleStyleIdStaticCameraSizeFormatRouteHandler,
  postStyleStyleIdStaticCameraSizeFormatRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getSourceIdsRoute, getSourceIdsRouteHandler)
  .openapi(getSourceIdsZXYRoute, getSourceIdsZXYRouteHandler)
  .openapi(deleteCacheSourceIdRoute, deleteCacheSourceIdRouteHandler)
  .openapi(getCatalogRoute, getCatalogRouteHandler)
  .openapi(getFontFontstackStartEndRoute, getFontFontstackStartEndRouteHandler)
  .openapi(getHealthRoute, getHealthRouteHandler)
  .openapi(getOgcRoute, getOgcRouteHandler)
  .openapi(getOgcApiRoute, getOgcApiRouteHandler)
  .openapi(getOgcCollectionsRoute, getOgcCollectionsRouteHandler)
  .openapi(getOgcCollectionsCollectionIdRoute, getOgcCollectionsCollectionIdRouteHandler)
  .openapi(getOgcCollectionsCollectionIdMapRoute, getOgcCollectionsCollectionIdMapRouteHandler)
  .openapi(getOgcCollectionsCollectionIdTilesRoute, getOgcCollectionsCollectionIdTilesRouteHandler)
  .openapi(
    getOgcCollectionsCollectionIdTilesTileMatrixSetIdRoute,
    getOgcCollectionsCollectionIdTilesTileMatrixSetIdRouteHandler,
  )
  .openapi(
    getOgcCollectionsCollectionIdTilesTileMatrixSetIdTileMatrixTileRowTileColRoute,
    getOgcCollectionsCollectionIdTilesTileMatrixSetIdTileMatrixTileRowTileColRouteHandler,
  )
  .openapi(getOgcConformanceRoute, getOgcConformanceRouteHandler)
  .openapi(getOgcMapRoute, getOgcMapRouteHandler)
  .openapi(getOgcMapTilesRoute, getOgcMapTilesRouteHandler)
  .openapi(getOgcMapTilesTileMatrixSetIdRoute, getOgcMapTilesTileMatrixSetIdRouteHandler)
  .openapi(
    getOgcMapTilesTileMatrixSetIdTileMatrixTileRowTileColRoute,
    getOgcMapTilesTileMatrixSetIdTileMatrixTileRowTileColRouteHandler,
  )
  .openapi(getOgcStylesRoute, getOgcStylesRouteHandler)
  .openapi(getOgcStylesStyleIdRoute, getOgcStylesStyleIdRouteHandler)
  .openapi(getOgcStylesStyleIdMapRoute, getOgcStylesStyleIdMapRouteHandler)
  .openapi(getOgcStylesStyleIdMapTilesRoute, getOgcStylesStyleIdMapTilesRouteHandler)
  .openapi(
    getOgcStylesStyleIdMapTilesTileMatrixSetIdRoute,
    getOgcStylesStyleIdMapTilesTileMatrixSetIdRouteHandler,
  )
  .openapi(
    getOgcStylesStyleIdMapTilesTileMatrixSetIdTileMatrixTileRowTileColRoute,
    getOgcStylesStyleIdMapTilesTileMatrixSetIdTileMatrixTileRowTileColRouteHandler,
  )
  .openapi(getOgcTileMatrixSetsRoute, getOgcTileMatrixSetsRouteHandler)
  .openapi(
    getOgcTileMatrixSetsTileMatrixSetIdRoute,
    getOgcTileMatrixSetsTileMatrixSetIdRouteHandler,
  )
  .openapi(getSdfSpriteSourceIdsJsonRoute, getSdfSpriteSourceIdsJsonRouteHandler)
  .openapi(getSdfSpriteSourceIdsPngRoute, getSdfSpriteSourceIdsPngRouteHandler)
  .openapi(getSpriteSourceIdsJsonRoute, getSpriteSourceIdsJsonRouteHandler)
  .openapi(getSpriteSourceIdsPngRoute, getSpriteSourceIdsPngRouteHandler)
  .openapi(getStyleStyleIdRoute, getStyleStyleIdRouteHandler)
  .openapi(getStyleStyleIdZXYFormatRoute, getStyleStyleIdZXYFormatRouteHandler)
  .openapi(
    getStyleStyleIdStaticCameraSizeFormatRoute,
    getStyleStyleIdStaticCameraSizeFormatRouteHandler,
  )
  .openapi(
    postStyleStyleIdStaticCameraSizeFormatRoute,
    postStyleStyleIdStaticCameraSizeFormatRouteHandler,
  )

export default app
