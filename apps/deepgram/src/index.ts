import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getV1AgentSettingsThinkModelsRoute,
  postV1ProjectsProjectIdAgentsRoute,
  getV1ProjectsProjectIdAgentsRoute,
  getV1ProjectsProjectIdAgentsAgentIdRoute,
  putV1ProjectsProjectIdAgentsAgentIdRoute,
  deleteV1ProjectsProjectIdAgentsAgentIdRoute,
  postV1ProjectsProjectIdAgentVariablesRoute,
  getV1ProjectsProjectIdAgentVariablesRoute,
  getV1ProjectsProjectIdAgentVariablesVariableIdRoute,
  patchV1ProjectsProjectIdAgentVariablesVariableIdRoute,
  deleteV1ProjectsProjectIdAgentVariablesVariableIdRoute,
  postV1ListenRoute,
  postV1SpeakRoute,
  postV1ReadRoute,
  getV1ProjectsRoute,
  getV1ProjectsProjectIdRoute,
  patchV1ProjectsProjectIdRoute,
  deleteV1ProjectsProjectIdRoute,
  deleteV1ProjectsProjectIdLeaveRoute,
  getV1ProjectsProjectIdModelsRoute,
  getV1ProjectsProjectIdModelsModelIdRoute,
  getV1ModelsRoute,
  getV1ModelsModelIdRoute,
  getV1ProjectsProjectIdKeysRoute,
  postV1ProjectsProjectIdKeysRoute,
  getV1ProjectsProjectIdKeysKeyIdRoute,
  deleteV1ProjectsProjectIdKeysKeyIdRoute,
  getV1ProjectsProjectIdMembersRoute,
  deleteV1ProjectsProjectIdMembersMemberIdRoute,
  getV1ProjectsProjectIdMembersMemberIdScopesRoute,
  putV1ProjectsProjectIdMembersMemberIdScopesRoute,
  getV1ProjectsProjectIdInvitesRoute,
  postV1ProjectsProjectIdInvitesRoute,
  deleteV1ProjectsProjectIdInvitesEmailRoute,
  getV1ProjectsProjectIdRequestsRoute,
  getV1ProjectsProjectIdRequestsRequestIdRoute,
  getV1ProjectsProjectIdUsageRoute,
  getV1ProjectsProjectIdUsageFieldsRoute,
  getV1ProjectsProjectIdUsageBreakdownRoute,
  getV1ProjectsProjectIdBalancesRoute,
  getV1ProjectsProjectIdBalancesBalanceIdRoute,
  getV1ProjectsProjectIdBillingBreakdownRoute,
  getV1ProjectsProjectIdBillingFieldsRoute,
  getV1ProjectsProjectIdPurchasesRoute,
  getV1ProjectsProjectIdSelfHostedDistributionCredentialsRoute,
  postV1ProjectsProjectIdSelfHostedDistributionCredentialsRoute,
  getV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsIdRoute,
  deleteV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsIdRoute,
  postV1AuthGrantRoute,
  postV2SpeakRoute,
} from './routes'
import {
  getV1AgentSettingsThinkModelsRouteHandler,
  postV1ProjectsProjectIdAgentsRouteHandler,
  getV1ProjectsProjectIdAgentsRouteHandler,
  getV1ProjectsProjectIdAgentsAgentIdRouteHandler,
  putV1ProjectsProjectIdAgentsAgentIdRouteHandler,
  deleteV1ProjectsProjectIdAgentsAgentIdRouteHandler,
  postV1ProjectsProjectIdAgentVariablesRouteHandler,
  getV1ProjectsProjectIdAgentVariablesRouteHandler,
  getV1ProjectsProjectIdAgentVariablesVariableIdRouteHandler,
  patchV1ProjectsProjectIdAgentVariablesVariableIdRouteHandler,
  deleteV1ProjectsProjectIdAgentVariablesVariableIdRouteHandler,
  postV1ListenRouteHandler,
  postV1SpeakRouteHandler,
  postV1ReadRouteHandler,
  getV1ProjectsRouteHandler,
  getV1ProjectsProjectIdRouteHandler,
  patchV1ProjectsProjectIdRouteHandler,
  deleteV1ProjectsProjectIdRouteHandler,
  deleteV1ProjectsProjectIdLeaveRouteHandler,
  getV1ProjectsProjectIdModelsRouteHandler,
  getV1ProjectsProjectIdModelsModelIdRouteHandler,
  getV1ModelsRouteHandler,
  getV1ModelsModelIdRouteHandler,
  getV1ProjectsProjectIdKeysRouteHandler,
  postV1ProjectsProjectIdKeysRouteHandler,
  getV1ProjectsProjectIdKeysKeyIdRouteHandler,
  deleteV1ProjectsProjectIdKeysKeyIdRouteHandler,
  getV1ProjectsProjectIdMembersRouteHandler,
  deleteV1ProjectsProjectIdMembersMemberIdRouteHandler,
  getV1ProjectsProjectIdMembersMemberIdScopesRouteHandler,
  putV1ProjectsProjectIdMembersMemberIdScopesRouteHandler,
  getV1ProjectsProjectIdInvitesRouteHandler,
  postV1ProjectsProjectIdInvitesRouteHandler,
  deleteV1ProjectsProjectIdInvitesEmailRouteHandler,
  getV1ProjectsProjectIdRequestsRouteHandler,
  getV1ProjectsProjectIdRequestsRequestIdRouteHandler,
  getV1ProjectsProjectIdUsageRouteHandler,
  getV1ProjectsProjectIdUsageFieldsRouteHandler,
  getV1ProjectsProjectIdUsageBreakdownRouteHandler,
  getV1ProjectsProjectIdBalancesRouteHandler,
  getV1ProjectsProjectIdBalancesBalanceIdRouteHandler,
  getV1ProjectsProjectIdBillingBreakdownRouteHandler,
  getV1ProjectsProjectIdBillingFieldsRouteHandler,
  getV1ProjectsProjectIdPurchasesRouteHandler,
  getV1ProjectsProjectIdSelfHostedDistributionCredentialsRouteHandler,
  postV1ProjectsProjectIdSelfHostedDistributionCredentialsRouteHandler,
  getV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsIdRouteHandler,
  deleteV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsIdRouteHandler,
  postV1AuthGrantRouteHandler,
  postV2SpeakRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getV1AgentSettingsThinkModelsRoute, getV1AgentSettingsThinkModelsRouteHandler)
  .openapi(postV1ProjectsProjectIdAgentsRoute, postV1ProjectsProjectIdAgentsRouteHandler)
  .openapi(getV1ProjectsProjectIdAgentsRoute, getV1ProjectsProjectIdAgentsRouteHandler)
  .openapi(
    getV1ProjectsProjectIdAgentsAgentIdRoute,
    getV1ProjectsProjectIdAgentsAgentIdRouteHandler,
  )
  .openapi(
    putV1ProjectsProjectIdAgentsAgentIdRoute,
    putV1ProjectsProjectIdAgentsAgentIdRouteHandler,
  )
  .openapi(
    deleteV1ProjectsProjectIdAgentsAgentIdRoute,
    deleteV1ProjectsProjectIdAgentsAgentIdRouteHandler,
  )
  .openapi(
    postV1ProjectsProjectIdAgentVariablesRoute,
    postV1ProjectsProjectIdAgentVariablesRouteHandler,
  )
  .openapi(
    getV1ProjectsProjectIdAgentVariablesRoute,
    getV1ProjectsProjectIdAgentVariablesRouteHandler,
  )
  .openapi(
    getV1ProjectsProjectIdAgentVariablesVariableIdRoute,
    getV1ProjectsProjectIdAgentVariablesVariableIdRouteHandler,
  )
  .openapi(
    patchV1ProjectsProjectIdAgentVariablesVariableIdRoute,
    patchV1ProjectsProjectIdAgentVariablesVariableIdRouteHandler,
  )
  .openapi(
    deleteV1ProjectsProjectIdAgentVariablesVariableIdRoute,
    deleteV1ProjectsProjectIdAgentVariablesVariableIdRouteHandler,
  )
  .openapi(postV1ListenRoute, postV1ListenRouteHandler)
  .openapi(postV1SpeakRoute, postV1SpeakRouteHandler)
  .openapi(postV1ReadRoute, postV1ReadRouteHandler)
  .openapi(getV1ProjectsRoute, getV1ProjectsRouteHandler)
  .openapi(getV1ProjectsProjectIdRoute, getV1ProjectsProjectIdRouteHandler)
  .openapi(patchV1ProjectsProjectIdRoute, patchV1ProjectsProjectIdRouteHandler)
  .openapi(deleteV1ProjectsProjectIdRoute, deleteV1ProjectsProjectIdRouteHandler)
  .openapi(deleteV1ProjectsProjectIdLeaveRoute, deleteV1ProjectsProjectIdLeaveRouteHandler)
  .openapi(getV1ProjectsProjectIdModelsRoute, getV1ProjectsProjectIdModelsRouteHandler)
  .openapi(
    getV1ProjectsProjectIdModelsModelIdRoute,
    getV1ProjectsProjectIdModelsModelIdRouteHandler,
  )
  .openapi(getV1ModelsRoute, getV1ModelsRouteHandler)
  .openapi(getV1ModelsModelIdRoute, getV1ModelsModelIdRouteHandler)
  .openapi(getV1ProjectsProjectIdKeysRoute, getV1ProjectsProjectIdKeysRouteHandler)
  .openapi(postV1ProjectsProjectIdKeysRoute, postV1ProjectsProjectIdKeysRouteHandler)
  .openapi(getV1ProjectsProjectIdKeysKeyIdRoute, getV1ProjectsProjectIdKeysKeyIdRouteHandler)
  .openapi(deleteV1ProjectsProjectIdKeysKeyIdRoute, deleteV1ProjectsProjectIdKeysKeyIdRouteHandler)
  .openapi(getV1ProjectsProjectIdMembersRoute, getV1ProjectsProjectIdMembersRouteHandler)
  .openapi(
    deleteV1ProjectsProjectIdMembersMemberIdRoute,
    deleteV1ProjectsProjectIdMembersMemberIdRouteHandler,
  )
  .openapi(
    getV1ProjectsProjectIdMembersMemberIdScopesRoute,
    getV1ProjectsProjectIdMembersMemberIdScopesRouteHandler,
  )
  .openapi(
    putV1ProjectsProjectIdMembersMemberIdScopesRoute,
    putV1ProjectsProjectIdMembersMemberIdScopesRouteHandler,
  )
  .openapi(getV1ProjectsProjectIdInvitesRoute, getV1ProjectsProjectIdInvitesRouteHandler)
  .openapi(postV1ProjectsProjectIdInvitesRoute, postV1ProjectsProjectIdInvitesRouteHandler)
  .openapi(
    deleteV1ProjectsProjectIdInvitesEmailRoute,
    deleteV1ProjectsProjectIdInvitesEmailRouteHandler,
  )
  .openapi(getV1ProjectsProjectIdRequestsRoute, getV1ProjectsProjectIdRequestsRouteHandler)
  .openapi(
    getV1ProjectsProjectIdRequestsRequestIdRoute,
    getV1ProjectsProjectIdRequestsRequestIdRouteHandler,
  )
  .openapi(getV1ProjectsProjectIdUsageRoute, getV1ProjectsProjectIdUsageRouteHandler)
  .openapi(getV1ProjectsProjectIdUsageFieldsRoute, getV1ProjectsProjectIdUsageFieldsRouteHandler)
  .openapi(
    getV1ProjectsProjectIdUsageBreakdownRoute,
    getV1ProjectsProjectIdUsageBreakdownRouteHandler,
  )
  .openapi(getV1ProjectsProjectIdBalancesRoute, getV1ProjectsProjectIdBalancesRouteHandler)
  .openapi(
    getV1ProjectsProjectIdBalancesBalanceIdRoute,
    getV1ProjectsProjectIdBalancesBalanceIdRouteHandler,
  )
  .openapi(
    getV1ProjectsProjectIdBillingBreakdownRoute,
    getV1ProjectsProjectIdBillingBreakdownRouteHandler,
  )
  .openapi(
    getV1ProjectsProjectIdBillingFieldsRoute,
    getV1ProjectsProjectIdBillingFieldsRouteHandler,
  )
  .openapi(getV1ProjectsProjectIdPurchasesRoute, getV1ProjectsProjectIdPurchasesRouteHandler)
  .openapi(
    getV1ProjectsProjectIdSelfHostedDistributionCredentialsRoute,
    getV1ProjectsProjectIdSelfHostedDistributionCredentialsRouteHandler,
  )
  .openapi(
    postV1ProjectsProjectIdSelfHostedDistributionCredentialsRoute,
    postV1ProjectsProjectIdSelfHostedDistributionCredentialsRouteHandler,
  )
  .openapi(
    getV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsIdRoute,
    getV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsIdRouteHandler,
  )
  .openapi(
    deleteV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsIdRoute,
    deleteV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsIdRouteHandler,
  )
  .openapi(postV1AuthGrantRoute, postV1AuthGrantRouteHandler)
  .openapi(postV2SpeakRoute, postV2SpeakRouteHandler)

export default app
