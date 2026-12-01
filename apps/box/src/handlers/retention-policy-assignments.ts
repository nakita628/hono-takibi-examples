import type { RouteHandler } from '@hono/zod-openapi'
import type {
  postRetentionPolicyAssignmentsRoute,
  getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdRoute,
  deleteRetentionPolicyAssignmentsRetentionPolicyAssignmentIdRoute,
  getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetentionRoute,
  getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetentionRoute,
} from '../routes'

export const postRetentionPolicyAssignmentsRouteHandler: RouteHandler<
  typeof postRetentionPolicyAssignmentsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdRouteHandler: RouteHandler<
  typeof getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteRetentionPolicyAssignmentsRetentionPolicyAssignmentIdRouteHandler: RouteHandler<
  typeof deleteRetentionPolicyAssignmentsRetentionPolicyAssignmentIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetentionRouteHandler: RouteHandler<
  typeof getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetentionRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetentionRouteHandler: RouteHandler<
  typeof getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetentionRoute
> = async (c) => {
  throw new Error('Not implemented')
}
