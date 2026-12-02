import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getEthV1KeystoresRoute,
  postEthV1KeystoresRoute,
  deleteEthV1KeystoresRoute,
  getEthV1RemotekeysRoute,
  postEthV1RemotekeysRoute,
  deleteEthV1RemotekeysRoute,
  getEthV1ValidatorPubkeyBuilderConfigRoute,
  postEthV1ValidatorPubkeyBuilderConfigRoute,
  deleteEthV1ValidatorPubkeyBuilderConfigRoute,
  getEthV1ValidatorPubkeyFeerecipientRoute,
  postEthV1ValidatorPubkeyFeerecipientRoute,
  deleteEthV1ValidatorPubkeyFeerecipientRoute,
  getEthV1ValidatorPubkeyGasLimitRoute,
  postEthV1ValidatorPubkeyGasLimitRoute,
  deleteEthV1ValidatorPubkeyGasLimitRoute,
  getEthV1ValidatorPubkeyGraffitiRoute,
  postEthV1ValidatorPubkeyGraffitiRoute,
  deleteEthV1ValidatorPubkeyGraffitiRoute,
  postEthV1ValidatorPubkeyVoluntaryExitRoute,
} from './routes'
import {
  getEthV1KeystoresRouteHandler,
  postEthV1KeystoresRouteHandler,
  deleteEthV1KeystoresRouteHandler,
  getEthV1RemotekeysRouteHandler,
  postEthV1RemotekeysRouteHandler,
  deleteEthV1RemotekeysRouteHandler,
  getEthV1ValidatorPubkeyBuilderConfigRouteHandler,
  postEthV1ValidatorPubkeyBuilderConfigRouteHandler,
  deleteEthV1ValidatorPubkeyBuilderConfigRouteHandler,
  getEthV1ValidatorPubkeyFeerecipientRouteHandler,
  postEthV1ValidatorPubkeyFeerecipientRouteHandler,
  deleteEthV1ValidatorPubkeyFeerecipientRouteHandler,
  getEthV1ValidatorPubkeyGasLimitRouteHandler,
  postEthV1ValidatorPubkeyGasLimitRouteHandler,
  deleteEthV1ValidatorPubkeyGasLimitRouteHandler,
  getEthV1ValidatorPubkeyGraffitiRouteHandler,
  postEthV1ValidatorPubkeyGraffitiRouteHandler,
  deleteEthV1ValidatorPubkeyGraffitiRouteHandler,
  postEthV1ValidatorPubkeyVoluntaryExitRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getEthV1KeystoresRoute, getEthV1KeystoresRouteHandler)
  .openapi(postEthV1KeystoresRoute, postEthV1KeystoresRouteHandler)
  .openapi(deleteEthV1KeystoresRoute, deleteEthV1KeystoresRouteHandler)
  .openapi(getEthV1RemotekeysRoute, getEthV1RemotekeysRouteHandler)
  .openapi(postEthV1RemotekeysRoute, postEthV1RemotekeysRouteHandler)
  .openapi(deleteEthV1RemotekeysRoute, deleteEthV1RemotekeysRouteHandler)
  .openapi(
    getEthV1ValidatorPubkeyBuilderConfigRoute,
    getEthV1ValidatorPubkeyBuilderConfigRouteHandler,
  )
  .openapi(
    postEthV1ValidatorPubkeyBuilderConfigRoute,
    postEthV1ValidatorPubkeyBuilderConfigRouteHandler,
  )
  .openapi(
    deleteEthV1ValidatorPubkeyBuilderConfigRoute,
    deleteEthV1ValidatorPubkeyBuilderConfigRouteHandler,
  )
  .openapi(
    getEthV1ValidatorPubkeyFeerecipientRoute,
    getEthV1ValidatorPubkeyFeerecipientRouteHandler,
  )
  .openapi(
    postEthV1ValidatorPubkeyFeerecipientRoute,
    postEthV1ValidatorPubkeyFeerecipientRouteHandler,
  )
  .openapi(
    deleteEthV1ValidatorPubkeyFeerecipientRoute,
    deleteEthV1ValidatorPubkeyFeerecipientRouteHandler,
  )
  .openapi(getEthV1ValidatorPubkeyGasLimitRoute, getEthV1ValidatorPubkeyGasLimitRouteHandler)
  .openapi(postEthV1ValidatorPubkeyGasLimitRoute, postEthV1ValidatorPubkeyGasLimitRouteHandler)
  .openapi(deleteEthV1ValidatorPubkeyGasLimitRoute, deleteEthV1ValidatorPubkeyGasLimitRouteHandler)
  .openapi(getEthV1ValidatorPubkeyGraffitiRoute, getEthV1ValidatorPubkeyGraffitiRouteHandler)
  .openapi(postEthV1ValidatorPubkeyGraffitiRoute, postEthV1ValidatorPubkeyGraffitiRouteHandler)
  .openapi(deleteEthV1ValidatorPubkeyGraffitiRoute, deleteEthV1ValidatorPubkeyGraffitiRouteHandler)
  .openapi(
    postEthV1ValidatorPubkeyVoluntaryExitRoute,
    postEthV1ValidatorPubkeyVoluntaryExitRouteHandler,
  )

export default app
