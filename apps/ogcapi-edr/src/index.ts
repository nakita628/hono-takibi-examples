import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getRoute,
  getConformanceRoute,
  getCollectionsRoute,
  getCollectionsCollectionIdRoute,
  getCollectionsCollectionIdPositionRoute,
  postCollectionsCollectionIdPositionRoute,
  getCollectionsCollectionIdRadiusRoute,
  postCollectionsCollectionIdRadiusRoute,
  getCollectionsCollectionIdAreaRoute,
  postCollectionsCollectionIdAreaRoute,
  getCollectionsCollectionIdCubeRoute,
  postCollectionsCollectionIdCubeRoute,
  getCollectionsCollectionIdTrajectoryRoute,
  postCollectionsCollectionIdTrajectoryRoute,
  getCollectionsCollectionIdCorridorRoute,
  postCollectionsCollectionIdCorridorRoute,
  getCollectionsCollectionIdItemsRoute,
  postCollectionsCollectionIdItemsRoute,
  getCollectionsCollectionIdItemsItemIdRoute,
  postCollectionsCollectionIdItemsItemIdRoute,
  getCollectionsCollectionIdInstancesRoute,
  getCollectionsCollectionIdInstancesInstanceIdPositionRoute,
  postCollectionsCollectionIdInstancesInstanceIdPositionRoute,
  getCollectionsCollectionIdInstancesInstanceIdRadiusRoute,
  postCollectionsCollectionIdInstancesInstanceIdRadiusRoute,
  getCollectionsCollectionIdInstancesInstanceIdAreaRoute,
  postCollectionsCollectionIdInstancesInstanceIdAreaRoute,
  getCollectionsCollectionIdInstancesInstanceIdCubeRoute,
  postCollectionsCollectionIdInstancesInstanceIdCubeRoute,
  getCollectionsCollectionIdInstancesInstanceIdTrajectoryRoute,
  postCollectionsCollectionIdInstancesInstanceIdTrajectoryRoute,
  getCollectionsCollectionIdInstancesInstanceIdCorridorRoute,
  postCollectionsCollectionIdInstancesInstanceIdCorridorRoute,
  getCollectionsCollectionIdLocationsRoute,
  postCollectionsCollectionIdLocationsRoute,
  getCollectionsCollectionIdLocationsLocationIdRoute,
  postCollectionsCollectionIdLocationsLocationIdRoute,
  getCollectionsCollectionIdInstancesInstanceIdLocationsRoute,
  postCollectionsCollectionIdInstancesInstanceIdLocationsRoute,
  getCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdRoute,
  postCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdRoute,
} from './routes'
import {
  getRouteHandler,
  getConformanceRouteHandler,
  getCollectionsRouteHandler,
  getCollectionsCollectionIdRouteHandler,
  getCollectionsCollectionIdPositionRouteHandler,
  postCollectionsCollectionIdPositionRouteHandler,
  getCollectionsCollectionIdRadiusRouteHandler,
  postCollectionsCollectionIdRadiusRouteHandler,
  getCollectionsCollectionIdAreaRouteHandler,
  postCollectionsCollectionIdAreaRouteHandler,
  getCollectionsCollectionIdCubeRouteHandler,
  postCollectionsCollectionIdCubeRouteHandler,
  getCollectionsCollectionIdTrajectoryRouteHandler,
  postCollectionsCollectionIdTrajectoryRouteHandler,
  getCollectionsCollectionIdCorridorRouteHandler,
  postCollectionsCollectionIdCorridorRouteHandler,
  getCollectionsCollectionIdItemsRouteHandler,
  postCollectionsCollectionIdItemsRouteHandler,
  getCollectionsCollectionIdItemsItemIdRouteHandler,
  postCollectionsCollectionIdItemsItemIdRouteHandler,
  getCollectionsCollectionIdInstancesRouteHandler,
  getCollectionsCollectionIdInstancesInstanceIdPositionRouteHandler,
  postCollectionsCollectionIdInstancesInstanceIdPositionRouteHandler,
  getCollectionsCollectionIdInstancesInstanceIdRadiusRouteHandler,
  postCollectionsCollectionIdInstancesInstanceIdRadiusRouteHandler,
  getCollectionsCollectionIdInstancesInstanceIdAreaRouteHandler,
  postCollectionsCollectionIdInstancesInstanceIdAreaRouteHandler,
  getCollectionsCollectionIdInstancesInstanceIdCubeRouteHandler,
  postCollectionsCollectionIdInstancesInstanceIdCubeRouteHandler,
  getCollectionsCollectionIdInstancesInstanceIdTrajectoryRouteHandler,
  postCollectionsCollectionIdInstancesInstanceIdTrajectoryRouteHandler,
  getCollectionsCollectionIdInstancesInstanceIdCorridorRouteHandler,
  postCollectionsCollectionIdInstancesInstanceIdCorridorRouteHandler,
  getCollectionsCollectionIdLocationsRouteHandler,
  postCollectionsCollectionIdLocationsRouteHandler,
  getCollectionsCollectionIdLocationsLocationIdRouteHandler,
  postCollectionsCollectionIdLocationsLocationIdRouteHandler,
  getCollectionsCollectionIdInstancesInstanceIdLocationsRouteHandler,
  postCollectionsCollectionIdInstancesInstanceIdLocationsRouteHandler,
  getCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdRouteHandler,
  postCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getRoute, getRouteHandler)
  .openapi(getConformanceRoute, getConformanceRouteHandler)
  .openapi(getCollectionsRoute, getCollectionsRouteHandler)
  .openapi(getCollectionsCollectionIdRoute, getCollectionsCollectionIdRouteHandler)
  .openapi(getCollectionsCollectionIdPositionRoute, getCollectionsCollectionIdPositionRouteHandler)
  .openapi(
    postCollectionsCollectionIdPositionRoute,
    postCollectionsCollectionIdPositionRouteHandler,
  )
  .openapi(getCollectionsCollectionIdRadiusRoute, getCollectionsCollectionIdRadiusRouteHandler)
  .openapi(postCollectionsCollectionIdRadiusRoute, postCollectionsCollectionIdRadiusRouteHandler)
  .openapi(getCollectionsCollectionIdAreaRoute, getCollectionsCollectionIdAreaRouteHandler)
  .openapi(postCollectionsCollectionIdAreaRoute, postCollectionsCollectionIdAreaRouteHandler)
  .openapi(getCollectionsCollectionIdCubeRoute, getCollectionsCollectionIdCubeRouteHandler)
  .openapi(postCollectionsCollectionIdCubeRoute, postCollectionsCollectionIdCubeRouteHandler)
  .openapi(
    getCollectionsCollectionIdTrajectoryRoute,
    getCollectionsCollectionIdTrajectoryRouteHandler,
  )
  .openapi(
    postCollectionsCollectionIdTrajectoryRoute,
    postCollectionsCollectionIdTrajectoryRouteHandler,
  )
  .openapi(getCollectionsCollectionIdCorridorRoute, getCollectionsCollectionIdCorridorRouteHandler)
  .openapi(
    postCollectionsCollectionIdCorridorRoute,
    postCollectionsCollectionIdCorridorRouteHandler,
  )
  .openapi(getCollectionsCollectionIdItemsRoute, getCollectionsCollectionIdItemsRouteHandler)
  .openapi(postCollectionsCollectionIdItemsRoute, postCollectionsCollectionIdItemsRouteHandler)
  .openapi(
    getCollectionsCollectionIdItemsItemIdRoute,
    getCollectionsCollectionIdItemsItemIdRouteHandler,
  )
  .openapi(
    postCollectionsCollectionIdItemsItemIdRoute,
    postCollectionsCollectionIdItemsItemIdRouteHandler,
  )
  .openapi(
    getCollectionsCollectionIdInstancesRoute,
    getCollectionsCollectionIdInstancesRouteHandler,
  )
  .openapi(
    getCollectionsCollectionIdInstancesInstanceIdPositionRoute,
    getCollectionsCollectionIdInstancesInstanceIdPositionRouteHandler,
  )
  .openapi(
    postCollectionsCollectionIdInstancesInstanceIdPositionRoute,
    postCollectionsCollectionIdInstancesInstanceIdPositionRouteHandler,
  )
  .openapi(
    getCollectionsCollectionIdInstancesInstanceIdRadiusRoute,
    getCollectionsCollectionIdInstancesInstanceIdRadiusRouteHandler,
  )
  .openapi(
    postCollectionsCollectionIdInstancesInstanceIdRadiusRoute,
    postCollectionsCollectionIdInstancesInstanceIdRadiusRouteHandler,
  )
  .openapi(
    getCollectionsCollectionIdInstancesInstanceIdAreaRoute,
    getCollectionsCollectionIdInstancesInstanceIdAreaRouteHandler,
  )
  .openapi(
    postCollectionsCollectionIdInstancesInstanceIdAreaRoute,
    postCollectionsCollectionIdInstancesInstanceIdAreaRouteHandler,
  )
  .openapi(
    getCollectionsCollectionIdInstancesInstanceIdCubeRoute,
    getCollectionsCollectionIdInstancesInstanceIdCubeRouteHandler,
  )
  .openapi(
    postCollectionsCollectionIdInstancesInstanceIdCubeRoute,
    postCollectionsCollectionIdInstancesInstanceIdCubeRouteHandler,
  )
  .openapi(
    getCollectionsCollectionIdInstancesInstanceIdTrajectoryRoute,
    getCollectionsCollectionIdInstancesInstanceIdTrajectoryRouteHandler,
  )
  .openapi(
    postCollectionsCollectionIdInstancesInstanceIdTrajectoryRoute,
    postCollectionsCollectionIdInstancesInstanceIdTrajectoryRouteHandler,
  )
  .openapi(
    getCollectionsCollectionIdInstancesInstanceIdCorridorRoute,
    getCollectionsCollectionIdInstancesInstanceIdCorridorRouteHandler,
  )
  .openapi(
    postCollectionsCollectionIdInstancesInstanceIdCorridorRoute,
    postCollectionsCollectionIdInstancesInstanceIdCorridorRouteHandler,
  )
  .openapi(
    getCollectionsCollectionIdLocationsRoute,
    getCollectionsCollectionIdLocationsRouteHandler,
  )
  .openapi(
    postCollectionsCollectionIdLocationsRoute,
    postCollectionsCollectionIdLocationsRouteHandler,
  )
  .openapi(
    getCollectionsCollectionIdLocationsLocationIdRoute,
    getCollectionsCollectionIdLocationsLocationIdRouteHandler,
  )
  .openapi(
    postCollectionsCollectionIdLocationsLocationIdRoute,
    postCollectionsCollectionIdLocationsLocationIdRouteHandler,
  )
  .openapi(
    getCollectionsCollectionIdInstancesInstanceIdLocationsRoute,
    getCollectionsCollectionIdInstancesInstanceIdLocationsRouteHandler,
  )
  .openapi(
    postCollectionsCollectionIdInstancesInstanceIdLocationsRoute,
    postCollectionsCollectionIdInstancesInstanceIdLocationsRouteHandler,
  )
  .openapi(
    getCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdRoute,
    getCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdRouteHandler,
  )
  .openapi(
    postCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdRoute,
    postCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdRouteHandler,
  )

export default app
