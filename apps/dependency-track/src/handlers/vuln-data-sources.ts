import type { RouteHandler } from '@hono/zod-openapi'
import type {
  postVulnDataSourcesNameMirrorRunsRoute,
  getVulnDataSourcesNameMirrorRunsLatestRoute,
} from '../routes'

export const postVulnDataSourcesNameMirrorRunsRouteHandler: RouteHandler<
  typeof postVulnDataSourcesNameMirrorRunsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getVulnDataSourcesNameMirrorRunsLatestRouteHandler: RouteHandler<
  typeof getVulnDataSourcesNameMirrorRunsLatestRoute
> = async (c) => {
  throw new Error('Not implemented')
}
