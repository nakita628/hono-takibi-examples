import type { RouteHandler } from '@hono/zod-openapi'
import type {
  postOrganizationRoute,
  getOrganizationOrgSlugOrIdRoute,
  deleteOrganizationOrgSlugOrIdRoute,
  postOrganizationOrgSlugOrIdProjectRoute,
  getOrganizationOrgSlugOrIdUrlOrbAllowListRoute,
  postOrganizationOrgSlugOrIdUrlOrbAllowListRoute,
  deleteOrganizationOrgSlugOrIdUrlOrbAllowListAllowListEntryIdRoute,
} from '../routes'

export const postOrganizationRouteHandler: RouteHandler<typeof postOrganizationRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getOrganizationOrgSlugOrIdRouteHandler: RouteHandler<
  typeof getOrganizationOrgSlugOrIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteOrganizationOrgSlugOrIdRouteHandler: RouteHandler<
  typeof deleteOrganizationOrgSlugOrIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postOrganizationOrgSlugOrIdProjectRouteHandler: RouteHandler<
  typeof postOrganizationOrgSlugOrIdProjectRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getOrganizationOrgSlugOrIdUrlOrbAllowListRouteHandler: RouteHandler<
  typeof getOrganizationOrgSlugOrIdUrlOrbAllowListRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postOrganizationOrgSlugOrIdUrlOrbAllowListRouteHandler: RouteHandler<
  typeof postOrganizationOrgSlugOrIdUrlOrbAllowListRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteOrganizationOrgSlugOrIdUrlOrbAllowListAllowListEntryIdRouteHandler: RouteHandler<
  typeof deleteOrganizationOrgSlugOrIdUrlOrbAllowListAllowListEntryIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}
