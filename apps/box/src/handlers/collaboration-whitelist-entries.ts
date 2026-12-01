import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getCollaborationWhitelistEntriesRoute,
  postCollaborationWhitelistEntriesRoute,
  getCollaborationWhitelistEntriesCollaborationWhitelistEntryIdRoute,
  deleteCollaborationWhitelistEntriesCollaborationWhitelistEntryIdRoute,
} from '../routes'

export const getCollaborationWhitelistEntriesRouteHandler: RouteHandler<
  typeof getCollaborationWhitelistEntriesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postCollaborationWhitelistEntriesRouteHandler: RouteHandler<
  typeof postCollaborationWhitelistEntriesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getCollaborationWhitelistEntriesCollaborationWhitelistEntryIdRouteHandler: RouteHandler<
  typeof getCollaborationWhitelistEntriesCollaborationWhitelistEntryIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteCollaborationWhitelistEntriesCollaborationWhitelistEntryIdRouteHandler: RouteHandler<
  typeof deleteCollaborationWhitelistEntriesCollaborationWhitelistEntryIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}
