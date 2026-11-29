import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getCredentialsGoogleSheetsConsentUrlRoute,
  getCredentialsGoogleSheetsCallbackRoute,
} from '../routes'

export const getCredentialsGoogleSheetsConsentUrlRouteHandler: RouteHandler<
  typeof getCredentialsGoogleSheetsConsentUrlRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getCredentialsGoogleSheetsCallbackRouteHandler: RouteHandler<
  typeof getCredentialsGoogleSheetsCallbackRoute
> = async (c) => {
  throw new Error('Not implemented')
}
