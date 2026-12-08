import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getSubscriptionsSubscriptionIdRoute,
  postSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecordsRoute,
  putSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecordsUsageRecordIdRoute,
  getSubscriptionsSubscriptionIdUsageRecordsRoute,
} from './routes'
import {
  getSubscriptionsSubscriptionIdRouteHandler,
  postSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecordsRouteHandler,
  putSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecordsUsageRecordIdRouteHandler,
  getSubscriptionsSubscriptionIdUsageRecordsRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getSubscriptionsSubscriptionIdRoute, getSubscriptionsSubscriptionIdRouteHandler)
  .openapi(
    postSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecordsRoute,
    postSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecordsRouteHandler,
  )
  .openapi(
    putSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecordsUsageRecordIdRoute,
    putSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecordsUsageRecordIdRouteHandler,
  )
  .openapi(
    getSubscriptionsSubscriptionIdUsageRecordsRoute,
    getSubscriptionsSubscriptionIdUsageRecordsRouteHandler,
  )

export default app
