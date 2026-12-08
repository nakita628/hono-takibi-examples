import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getCrmExtensionsVideoconferencing202609SettingsAppIdRoute,
  putCrmExtensionsVideoconferencing202609SettingsAppIdRoute,
  deleteCrmExtensionsVideoconferencing202609SettingsAppIdRoute,
} from './routes'
import {
  getCrmExtensionsVideoconferencing202609SettingsAppIdRouteHandler,
  putCrmExtensionsVideoconferencing202609SettingsAppIdRouteHandler,
  deleteCrmExtensionsVideoconferencing202609SettingsAppIdRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(
    getCrmExtensionsVideoconferencing202609SettingsAppIdRoute,
    getCrmExtensionsVideoconferencing202609SettingsAppIdRouteHandler,
  )
  .openapi(
    putCrmExtensionsVideoconferencing202609SettingsAppIdRoute,
    putCrmExtensionsVideoconferencing202609SettingsAppIdRouteHandler,
  )
  .openapi(
    deleteCrmExtensionsVideoconferencing202609SettingsAppIdRoute,
    deleteCrmExtensionsVideoconferencing202609SettingsAppIdRouteHandler,
  )

export default app
