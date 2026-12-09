import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getApiStatusRoute,
  getApiIndexRoute,
  getApiV2BlockIndexHeightRoute,
  getApiV2BlockBlockIdRoute,
  getApiV2RawblockBlockIdRoute,
  getApiV2BlockFiltersIndexRoute,
  getApiV2TxTxidRoute,
  getApiV2TxSpecificTxidRoute,
  getApiRawtxTxidRoute,
  getApiV2SendtxHexRoute,
  postApiV2SendtxIndexRoute,
  getApiV2AddressAddressRoute,
  getApiV2XpubXpubRoute,
  getApiV2UtxoDescriptorRoute,
  getApiV2BalancehistoryDescriptorRoute,
  getApiV2ContractContractRoute,
  getApiV2EstimatefeeBlocksRoute,
  getApiV2FeestatsBlockIdRoute,
  getApiV2TickersIndexRoute,
  getApiV2MultiTickersIndexRoute,
  getApiV2TickersListIndexRoute,
  getApiV1BlockIndexHeightRoute,
  getApiV1TxTxidRoute,
  getApiV1AddressAddressRoute,
  getApiV1UtxoAddressRoute,
  getApiV1BlockBlockIdRoute,
  getApiV1EstimatefeeBlocksRoute,
  getApiV1SendtxHexRoute,
  postApiV1SendtxIndexRoute,
  getWebsocketRoute,
} from './routes'
import {
  getApiStatusRouteHandler,
  getApiIndexRouteHandler,
  getApiV2BlockIndexHeightRouteHandler,
  getApiV2BlockBlockIdRouteHandler,
  getApiV2RawblockBlockIdRouteHandler,
  getApiV2BlockFiltersIndexRouteHandler,
  getApiV2TxTxidRouteHandler,
  getApiV2TxSpecificTxidRouteHandler,
  getApiRawtxTxidRouteHandler,
  getApiV2SendtxHexRouteHandler,
  postApiV2SendtxIndexRouteHandler,
  getApiV2AddressAddressRouteHandler,
  getApiV2XpubXpubRouteHandler,
  getApiV2UtxoDescriptorRouteHandler,
  getApiV2BalancehistoryDescriptorRouteHandler,
  getApiV2ContractContractRouteHandler,
  getApiV2EstimatefeeBlocksRouteHandler,
  getApiV2FeestatsBlockIdRouteHandler,
  getApiV2TickersIndexRouteHandler,
  getApiV2MultiTickersIndexRouteHandler,
  getApiV2TickersListIndexRouteHandler,
  getApiV1BlockIndexHeightRouteHandler,
  getApiV1TxTxidRouteHandler,
  getApiV1AddressAddressRouteHandler,
  getApiV1UtxoAddressRouteHandler,
  getApiV1BlockBlockIdRouteHandler,
  getApiV1EstimatefeeBlocksRouteHandler,
  getApiV1SendtxHexRouteHandler,
  postApiV1SendtxIndexRouteHandler,
  getWebsocketRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getApiStatusRoute, getApiStatusRouteHandler)
  .openapi(getApiIndexRoute, getApiIndexRouteHandler)
  .openapi(getApiV2BlockIndexHeightRoute, getApiV2BlockIndexHeightRouteHandler)
  .openapi(getApiV2BlockBlockIdRoute, getApiV2BlockBlockIdRouteHandler)
  .openapi(getApiV2RawblockBlockIdRoute, getApiV2RawblockBlockIdRouteHandler)
  .openapi(getApiV2BlockFiltersIndexRoute, getApiV2BlockFiltersIndexRouteHandler)
  .openapi(getApiV2TxTxidRoute, getApiV2TxTxidRouteHandler)
  .openapi(getApiV2TxSpecificTxidRoute, getApiV2TxSpecificTxidRouteHandler)
  .openapi(getApiRawtxTxidRoute, getApiRawtxTxidRouteHandler)
  .openapi(getApiV2SendtxHexRoute, getApiV2SendtxHexRouteHandler)
  .openapi(postApiV2SendtxIndexRoute, postApiV2SendtxIndexRouteHandler)
  .openapi(getApiV2AddressAddressRoute, getApiV2AddressAddressRouteHandler)
  .openapi(getApiV2XpubXpubRoute, getApiV2XpubXpubRouteHandler)
  .openapi(getApiV2UtxoDescriptorRoute, getApiV2UtxoDescriptorRouteHandler)
  .openapi(getApiV2BalancehistoryDescriptorRoute, getApiV2BalancehistoryDescriptorRouteHandler)
  .openapi(getApiV2ContractContractRoute, getApiV2ContractContractRouteHandler)
  .openapi(getApiV2EstimatefeeBlocksRoute, getApiV2EstimatefeeBlocksRouteHandler)
  .openapi(getApiV2FeestatsBlockIdRoute, getApiV2FeestatsBlockIdRouteHandler)
  .openapi(getApiV2TickersIndexRoute, getApiV2TickersIndexRouteHandler)
  .openapi(getApiV2MultiTickersIndexRoute, getApiV2MultiTickersIndexRouteHandler)
  .openapi(getApiV2TickersListIndexRoute, getApiV2TickersListIndexRouteHandler)
  .openapi(getApiV1BlockIndexHeightRoute, getApiV1BlockIndexHeightRouteHandler)
  .openapi(getApiV1TxTxidRoute, getApiV1TxTxidRouteHandler)
  .openapi(getApiV1AddressAddressRoute, getApiV1AddressAddressRouteHandler)
  .openapi(getApiV1UtxoAddressRoute, getApiV1UtxoAddressRouteHandler)
  .openapi(getApiV1BlockBlockIdRoute, getApiV1BlockBlockIdRouteHandler)
  .openapi(getApiV1EstimatefeeBlocksRoute, getApiV1EstimatefeeBlocksRouteHandler)
  .openapi(getApiV1SendtxHexRoute, getApiV1SendtxHexRouteHandler)
  .openapi(postApiV1SendtxIndexRoute, postApiV1SendtxIndexRouteHandler)
  .openapi(getWebsocketRoute, getWebsocketRouteHandler)

export default app
