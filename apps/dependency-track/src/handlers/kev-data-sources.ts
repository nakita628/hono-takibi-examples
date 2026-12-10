import type { RouteHandler } from '@hono/zod-openapi'
import type {
  postKevDataSourcesNameMirrorRunsRoute,
  getKevDataSourcesNameMirrorRunsLatestRoute,
} from '../routes'

export const postKevDataSourcesNameMirrorRunsRouteHandler: RouteHandler<
  typeof postKevDataSourcesNameMirrorRunsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getKevDataSourcesNameMirrorRunsLatestRouteHandler: RouteHandler<
  typeof getKevDataSourcesNameMirrorRunsLatestRoute
> = async (c) => {
  throw new Error('Not implemented')
}
