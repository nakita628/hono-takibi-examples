import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getV1DocsIndexRoute,
  getV1IndexRoute,
  getV1NamesIndexRoute,
  getV1ListsIndexRoute,
  getV1SwatchIndexRoute,
} from '../routes'

export const getV1DocsIndexRouteHandler: RouteHandler<typeof getV1DocsIndexRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1IndexRouteHandler: RouteHandler<typeof getV1IndexRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1NamesIndexRouteHandler: RouteHandler<typeof getV1NamesIndexRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ListsIndexRouteHandler: RouteHandler<typeof getV1ListsIndexRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1SwatchIndexRouteHandler: RouteHandler<typeof getV1SwatchIndexRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}
