type AgentThinkModelsV1ResponseModelsItemsDiscriminatorMappingOpenAiId =
  | 'gpt-5'
  | 'gpt-5-mini'
  | 'gpt-5-nano'
  | 'gpt-4.1'
  | 'gpt-4.1-mini'
  | 'gpt-4.1-nano'
  | 'gpt-4o'
  | 'gpt-4o-mini'
type AgentThinkModelsV1ResponseModelsItemsDiscriminatorMappingAnthropicId =
  | 'claude-3-5-haiku-latest'
  | 'claude-sonnet-4-20250514'
type AgentThinkModelsV1ResponseModelsItemsDiscriminatorMappingGoogleId =
  | 'gemini-2.5-flash'
  | 'gemini-2.0-flash'
  | 'gemini-2.0-flash-lite'
type AgentThinkModelsV1ResponseModelsItemsDiscriminatorMappingGroqId = 'openai/gpt-oss-20b'
type AgentThinkModelsV1ResponseModelsItemsDiscriminatorMappingDeepgramId =
  | 'think-fast'
  | 'phonellm-mini-alpha-2-fp8'
type AgentThinkModelsV1ResponseModelsItems =
  | {
      provider: 'open_ai'
      id: AgentThinkModelsV1ResponseModelsItemsDiscriminatorMappingOpenAiId
      name: string
    }
  | {
      provider: 'anthropic'
      id: AgentThinkModelsV1ResponseModelsItemsDiscriminatorMappingAnthropicId
      name: string
    }
  | {
      provider: 'google'
      id: AgentThinkModelsV1ResponseModelsItemsDiscriminatorMappingGoogleId
      name: string
    }
  | {
      provider: 'groq'
      id: AgentThinkModelsV1ResponseModelsItemsDiscriminatorMappingGroqId
      name: string
    }
  | { provider: 'aws_bedrock'; id: string; name: string }
  | { provider: 'nvidia'; id: string; name: string }
  | {
      provider: 'deepgram'
      id: AgentThinkModelsV1ResponseModelsItemsDiscriminatorMappingDeepgramId
      name: string
    }
type AgentThinkModelsV1Response = { models: AgentThinkModelsV1ResponseModelsItems[] }
type ErrorResponseTextError = string
type ErrorResponseLegacyError = { err_code?: string; err_msg?: string; request_id?: string }
type ErrorResponseModernError = {
  category?: string
  message?: string
  details?: string
  request_id?: string
}
type ErrorResponse = ErrorResponseTextError | ErrorResponseLegacyError | ErrorResponseModernError
type CreateAgentConfigurationV1Request = {
  config: string
  metadata?: { [key: string]: string }
  api_version?: number
}
type CreateAgentConfigurationV1ResponseConfig = { [key: string]: unknown }
type CreateAgentConfigurationV1Response = {
  agent_id: string
  config: CreateAgentConfigurationV1ResponseConfig
  metadata?: { [key: string]: string }
}
type AgentConfigurationV1Config = { [key: string]: unknown }
type AgentConfigurationV1 = {
  agent_id: string
  config: AgentConfigurationV1Config
  metadata?: { [key: string]: string }
  created_at?: string
  updated_at?: string
}
type ListAgentConfigurationsV1Response = { agents?: AgentConfigurationV1[] }
type UpdateAgentMetadataV1Request = { metadata: { [key: string]: string } }
type DeleteAgentConfigurationV1Response = { [key: string]: unknown }
type CreateAgentVariableV1Request = { key: string; value: any; api_version?: number }
type AgentVariableV1 = {
  variable_id: string
  key: string
  value: any
  created_at?: string
  updated_at?: string
}
type ListAgentVariablesV1Response = { variables?: AgentVariableV1[] }
type UpdateAgentVariableV1Request = { value: any }
type DeleteAgentVariableV1Response = { [key: string]: unknown }
type V1ListenPostParametersCallbackMethod = 'POST' | 'PUT'
type V1ListenPostParametersExtra = string | string[]
type V1ListenPostParametersTag = string | string[]
type V1ListenPostParametersCustomTopic = string | string[]
type V1ListenPostParametersCustomTopicMode = 'extended' | 'strict'
type V1ListenPostParametersCustomIntent = string | string[]
type V1ListenPostParametersCustomIntentMode = 'extended' | 'strict'
type V1ListenPostParametersDetectLanguage = boolean | string[]
type V1ListenPostParametersDiarizeModel = 'latest' | 'v1' | 'v2'
type V1ListenPostParametersEncoding =
  | 'linear16'
  | 'flac'
  | 'mulaw'
  | 'amr-nb'
  | 'amr-wb'
  | 'opus'
  | 'speex'
  | 'g729'
type V1ListenPostParametersKeywords = string | string[]
type V1ListenPostParametersLanguageHint = string | string[]
type V1ListenPostParametersModel0 =
  | 'nova-3'
  | 'nova-3-general'
  | 'nova-3-medical'
  | 'nova-2'
  | 'nova-2-general'
  | 'nova-2-meeting'
  | 'nova-2-finance'
  | 'nova-2-conversationalai'
  | 'nova-2-voicemail'
  | 'nova-2-video'
  | 'nova-2-medical'
  | 'nova-2-drivethru'
  | 'nova-2-automotive'
  | 'nova'
  | 'nova-general'
  | 'nova-phonecall'
  | 'nova-medical'
  | 'enhanced'
  | 'enhanced-general'
  | 'enhanced-meeting'
  | 'enhanced-phonecall'
  | 'enhanced-finance'
  | 'base'
  | 'meeting'
  | 'phonecall'
  | 'finance'
  | 'conversationalai'
  | 'voicemail'
  | 'video'
type V1ListenPostParametersModel = V1ListenPostParametersModel0 | string
type V1ListenPostParametersRedactSchemaOneOf1Items = 'pci' | 'pii' | 'numbers'
type V1ListenPostParametersRedact1 = V1ListenPostParametersRedactSchemaOneOf1Items[]
type V1ListenPostParametersRedact = string | V1ListenPostParametersRedact1
type V1ListenPostParametersReplace = string | string[]
type V1ListenPostParametersSearch = string | string[]
type V1ListenPostParametersVersion0 = 'latest'
type V1ListenPostParametersVersion = V1ListenPostParametersVersion0 | string
type ListenV1RequestUrl = { url: string }
type ListenV1ResponseMetadataModelInfo = { [key: string]: unknown }
type ListenV1ResponseMetadataDiarizeInfo = { model_uuid: string; arch: string }
type ListenV1ResponseMetadataSummaryInfo = {
  model_uuid?: string
  input_tokens?: number
  output_tokens?: number
}
type ListenV1ResponseMetadataSentimentInfo = {
  model_uuid?: string
  input_tokens?: number
  output_tokens?: number
}
type ListenV1ResponseMetadataTopicsInfo = {
  model_uuid?: string
  input_tokens?: number
  output_tokens?: number
}
type ListenV1ResponseMetadataIntentsInfo = {
  model_uuid?: string
  input_tokens?: number
  output_tokens?: number
}
type ListenV1ResponseMetadata = {
  transaction_key?: string
  request_id: string
  sha256: string
  created: string
  duration: number
  channels: number
  models: string[]
  model_info: ListenV1ResponseMetadataModelInfo
  diarize_info?: ListenV1ResponseMetadataDiarizeInfo
  summary_info?: ListenV1ResponseMetadataSummaryInfo
  sentiment_info?: ListenV1ResponseMetadataSentimentInfo
  topics_info?: ListenV1ResponseMetadataTopicsInfo
  intents_info?: ListenV1ResponseMetadataIntentsInfo
  tags?: string[]
}
type ListenV1ResponseResultsChannelsItemsSearchItemsHitsItems = {
  confidence?: string
  start?: string
  end?: string
  snippet?: string
}
type ListenV1ResponseResultsChannelsItemsSearchItems = {
  query?: string
  hits?: ListenV1ResponseResultsChannelsItemsSearchItemsHitsItems[]
}
type ListenV1ResponseResultsChannelsItemsAlternativesItemsWordsItems = {
  word?: string
  start?: string
  end?: string
  confidence?: string
  language?: string
  speaker?: number
  speaker_confidence?: string
}
type ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSentencesItems =
  { text?: string; start?: string; end?: string }
type ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItems = {
  sentences?: ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSentencesItems[]
  speaker?: number
  num_words?: number
  start?: string
  end?: string
}
type ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphs = {
  transcript?: string
  paragraphs?: ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItems[]
}
type ListenV1ResponseResultsChannelsItemsAlternativesItemsEntitiesItems = {
  label?: string
  value?: string
  raw_value?: string
  confidence?: string
  start_word?: string
  end_word?: string
}
type ListenV1ResponseResultsChannelsItemsAlternativesItemsSummariesItems = {
  summary?: string
  start_word?: string
  end_word?: string
}
type ListenV1ResponseResultsChannelsItemsAlternativesItemsTopicsItems = {
  text?: string
  start_word?: string
  end_word?: string
  topics?: string[]
}
type ListenV1ResponseResultsChannelsItemsAlternativesItems = {
  transcript?: string
  confidence?: string
  languages?: string[]
  languages_hinted?: string[]
  words?: ListenV1ResponseResultsChannelsItemsAlternativesItemsWordsItems[]
  paragraphs?: ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphs
  entities?: ListenV1ResponseResultsChannelsItemsAlternativesItemsEntitiesItems[]
  summaries?: ListenV1ResponseResultsChannelsItemsAlternativesItemsSummariesItems[]
  topics?: ListenV1ResponseResultsChannelsItemsAlternativesItemsTopicsItems[]
}
type ListenV1ResponseResultsChannelsItems = {
  search?: ListenV1ResponseResultsChannelsItemsSearchItems[]
  alternatives?: ListenV1ResponseResultsChannelsItemsAlternativesItems[]
  detected_language?: string
}
type ListenV1ResponseResultsChannels = ListenV1ResponseResultsChannelsItems[]
type ListenV1ResponseResultsUtterancesItemsWordsItems = {
  word?: string
  start?: string
  end?: string
  confidence?: string
  language?: string
  speaker?: number
  speaker_confidence?: string
  punctuated_word?: string
}
type ListenV1ResponseResultsUtterancesItems = {
  start?: string
  end?: string
  confidence?: string
  channel?: number
  transcript?: string
  languages?: string[]
  words?: ListenV1ResponseResultsUtterancesItemsWordsItems[]
  speaker?: number
  id?: string
}
type ListenV1ResponseResultsUtterances = ListenV1ResponseResultsUtterancesItems[]
type ListenV1ResponseResultsSummary = { result?: string; short?: string }
type SharedTopicsSegmentsItemsTopicsItems = { topic?: string; confidence_score?: string }
type SharedTopicsSegmentsItems = {
  text?: string
  start_word?: number
  end_word?: number
  topics?: SharedTopicsSegmentsItemsTopicsItems[]
}
type SharedTopics = { segments?: SharedTopicsSegmentsItems[] }
type SharedIntentsSegmentsItemsIntentsItems = { intent?: string; confidence_score?: string }
type SharedIntentsSegmentsItems = {
  text?: string
  start_word?: number
  end_word?: number
  intents?: SharedIntentsSegmentsItemsIntentsItems[]
}
type SharedIntents = { segments?: SharedIntentsSegmentsItems[] }
type SharedSentimentsSegmentsItems = {
  text?: string
  start_word?: number
  end_word?: number
  sentiment?: string
  sentiment_score?: number
}
type SharedSentimentsAverage = { sentiment?: string; sentiment_score?: number }
type SharedSentiments = {
  segments?: SharedSentimentsSegmentsItems[]
  average?: SharedSentimentsAverage
}
type ListenV1ResponseResults = {
  channels: ListenV1ResponseResultsChannels
  utterances?: ListenV1ResponseResultsUtterances
  summary?: ListenV1ResponseResultsSummary
  topics?: SharedTopics
  intents?: SharedIntents
  sentiments?: SharedSentiments
}
type ListenV1Response = { metadata: ListenV1ResponseMetadata; results: ListenV1ResponseResults }
type ListenV1AcceptedResponse = { request_id: string }
type ListenV1MediaTranscribeResponse_200 = ListenV1Response | ListenV1AcceptedResponse
type V1SpeakPostParametersCallbackMethod = 'POST' | 'PUT'
type V1SpeakPostParametersTag = string | string[]
type V1SpeakPostParametersContainer0 = 'none'
type V1SpeakPostParametersContainer1 = 'wav'
type V1SpeakPostParametersContainer2 = 'wav'
type V1SpeakPostParametersContainer3 = 'wav'
type V1SpeakPostParametersContainer4 = 'ogg'
type V1SpeakPostParametersContainer =
  | V1SpeakPostParametersContainer0
  | V1SpeakPostParametersContainer1
  | V1SpeakPostParametersContainer2
  | V1SpeakPostParametersContainer3
  | V1SpeakPostParametersContainer4
type V1SpeakPostParametersEncoding0 = 'linear16'
type V1SpeakPostParametersEncoding1 = 'flac'
type V1SpeakPostParametersEncoding2 = 'mulaw'
type V1SpeakPostParametersEncoding3 = 'alaw'
type V1SpeakPostParametersEncoding4 = 'mp3'
type V1SpeakPostParametersEncoding5 = 'opus'
type V1SpeakPostParametersEncoding6 = 'aac'
type V1SpeakPostParametersEncoding =
  | V1SpeakPostParametersEncoding0
  | V1SpeakPostParametersEncoding1
  | V1SpeakPostParametersEncoding2
  | V1SpeakPostParametersEncoding3
  | V1SpeakPostParametersEncoding4
  | V1SpeakPostParametersEncoding5
  | V1SpeakPostParametersEncoding6
type V1SpeakPostParametersModel =
  | 'aura-angus-en'
  | 'aura-arcas-en'
  | 'aura-asteria-en'
  | 'aura-athena-en'
  | 'aura-helios-en'
  | 'aura-hera-en'
  | 'aura-luna-en'
  | 'aura-orion-en'
  | 'aura-orpheus-en'
  | 'aura-perseus-en'
  | 'aura-stella-en'
  | 'aura-zeus-en'
  | 'aura-2-amalthea-en'
  | 'aura-2-andromeda-en'
  | 'aura-2-apollo-en'
  | 'aura-2-arcas-en'
  | 'aura-2-aries-en'
  | 'aura-2-asteria-en'
  | 'aura-2-athena-en'
  | 'aura-2-atlas-en'
  | 'aura-2-aurora-en'
  | 'aura-2-callista-en'
  | 'aura-2-cora-en'
  | 'aura-2-cordelia-en'
  | 'aura-2-delia-en'
  | 'aura-2-draco-en'
  | 'aura-2-electra-en'
  | 'aura-2-harmonia-en'
  | 'aura-2-helena-en'
  | 'aura-2-hera-en'
  | 'aura-2-hermes-en'
  | 'aura-2-hyperion-en'
  | 'aura-2-iris-en'
  | 'aura-2-janus-en'
  | 'aura-2-juno-en'
  | 'aura-2-jupiter-en'
  | 'aura-2-luna-en'
  | 'aura-2-mars-en'
  | 'aura-2-minerva-en'
  | 'aura-2-neptune-en'
  | 'aura-2-odysseus-en'
  | 'aura-2-ophelia-en'
  | 'aura-2-orion-en'
  | 'aura-2-orpheus-en'
  | 'aura-2-pandora-en'
  | 'aura-2-phoebe-en'
  | 'aura-2-pluto-en'
  | 'aura-2-saturn-en'
  | 'aura-2-selene-en'
  | 'aura-2-thalia-en'
  | 'aura-2-theia-en'
  | 'aura-2-vesta-en'
  | 'aura-2-zeus-en'
  | 'aura-2-agustina-es'
  | 'aura-2-alvaro-es'
  | 'aura-2-antonia-es'
  | 'aura-2-aquila-es'
  | 'aura-2-carina-es'
  | 'aura-2-celeste-es'
  | 'aura-2-diana-es'
  | 'aura-2-estrella-es'
  | 'aura-2-gloria-es'
  | 'aura-2-javier-es'
  | 'aura-2-luciano-es'
  | 'aura-2-nestor-es'
  | 'aura-2-olivia-es'
  | 'aura-2-selena-es'
  | 'aura-2-silvia-es'
  | 'aura-2-sirio-es'
  | 'aura-2-valerio-es'
  | 'aura-2-aurelia-de'
  | 'aura-2-elara-de'
  | 'aura-2-fabian-de'
  | 'aura-2-julius-de'
  | 'aura-2-kara-de'
  | 'aura-2-lara-de'
  | 'aura-2-viktoria-de'
  | 'aura-2-beatrix-nl'
  | 'aura-2-cornelia-nl'
  | 'aura-2-daphne-nl'
  | 'aura-2-hestia-nl'
  | 'aura-2-lars-nl'
  | 'aura-2-leda-nl'
  | 'aura-2-rhea-nl'
  | 'aura-2-roman-nl'
  | 'aura-2-sander-nl'
  | 'aura-2-agathe-fr'
  | 'aura-2-hector-fr'
  | 'aura-2-cesare-it'
  | 'aura-2-cinzia-it'
  | 'aura-2-demetra-it'
  | 'aura-2-dionisio-it'
  | 'aura-2-elio-it'
  | 'aura-2-flavio-it'
  | 'aura-2-livia-it'
  | 'aura-2-maia-it'
  | 'aura-2-melia-it'
  | 'aura-2-ama-ja'
  | 'aura-2-ebisu-ja'
  | 'aura-2-fujin-ja'
  | 'aura-2-izanami-ja'
  | 'aura-2-uzume-ja'
type V1SpeakPostParametersSampleRate0 = '8000' | '16000' | '24000' | '32000' | '48000'
type V1SpeakPostParametersSampleRate1 = '8000' | '16000'
type V1SpeakPostParametersSampleRate2 = '8000' | '16000'
type V1SpeakPostParametersSampleRate3 = '22050'
type V1SpeakPostParametersSampleRate4 = '48000'
type V1SpeakPostParametersSampleRate =
  | V1SpeakPostParametersSampleRate0
  | V1SpeakPostParametersSampleRate1
  | V1SpeakPostParametersSampleRate2
  | V1SpeakPostParametersSampleRate3
  | V1SpeakPostParametersSampleRate4
type SpeakV1Request = { text: string }
type SpeakV1AudioGenerateResponse_200 = { [key: string]: unknown }
type V1ReadPostParametersCallbackMethod = 'POST' | 'PUT'
type V1ReadPostParametersTag = string | string[]
type V1ReadPostParametersCustomTopic = string | string[]
type V1ReadPostParametersCustomTopicMode = 'extended' | 'strict'
type V1ReadPostParametersCustomIntent = string | string[]
type V1ReadPostParametersCustomIntentMode = 'extended' | 'strict'
type ReadV1RequestUrl = { url: string }
type ReadV1RequestText = { text: string }
type ReadV1Request = ReadV1RequestUrl | ReadV1RequestText
type ReadV1ResponseMetadataMetadataSummaryInfo = {
  model_uuid?: string
  input_tokens?: number
  output_tokens?: number
}
type ReadV1ResponseMetadataMetadataSentimentInfo = {
  model_uuid?: string
  input_tokens?: number
  output_tokens?: number
}
type ReadV1ResponseMetadataMetadataTopicsInfo = {
  model_uuid?: string
  input_tokens?: number
  output_tokens?: number
}
type ReadV1ResponseMetadataMetadataIntentsInfo = {
  model_uuid?: string
  input_tokens?: number
  output_tokens?: number
}
type ReadV1ResponseMetadataMetadata = {
  request_id?: string
  created?: string
  language?: string
  summary_info?: ReadV1ResponseMetadataMetadataSummaryInfo
  sentiment_info?: ReadV1ResponseMetadataMetadataSentimentInfo
  topics_info?: ReadV1ResponseMetadataMetadataTopicsInfo
  intents_info?: ReadV1ResponseMetadataMetadataIntentsInfo
}
type ReadV1ResponseMetadata = { metadata?: ReadV1ResponseMetadataMetadata }
type ReadV1ResponseResultsSummaryResultsSummary = { text?: string }
type ReadV1ResponseResultsSummaryResults = { summary?: ReadV1ResponseResultsSummaryResultsSummary }
type ReadV1ResponseResultsSummary = { results?: ReadV1ResponseResultsSummaryResults }
type ReadV1ResponseResults = {
  summary?: ReadV1ResponseResultsSummary
  topics?: SharedTopics
  intents?: SharedIntents
  sentiments?: SharedSentiments
}
type ReadV1Response = { metadata: ReadV1ResponseMetadata; results: ReadV1ResponseResults }
type ListProjectsV1ResponseProjectsItems = { project_id?: string; name?: string }
type ListProjectsV1Response = { projects?: ListProjectsV1ResponseProjectsItems[] }
type GetProjectV1Response = { project_id?: string; mip_opt_out?: boolean; name?: string }
type UpdateProjectV1Request = { name?: string }
type UpdateProjectV1Response = { message?: string }
type DeleteProjectV1Response = { message?: string }
type LeaveProjectV1Response = { message?: string }
type ListModelsV1ResponseSttModels = {
  name?: string
  canonical_name?: string
  architecture?: string
  languages?: string[]
  version?: string
  uuid?: string
  batch?: boolean
  streaming?: boolean
  formatted_output?: boolean
}
type ListModelsV1ResponseTtsModelsMetadata = {
  accent?: string
  age?: string
  color?: string
  image?: string
  sample?: string
  tags?: string[]
  use_cases?: string[]
}
type ListModelsV1ResponseTtsModels = {
  name?: string
  canonical_name?: string
  architecture?: string
  languages?: string[]
  version?: string
  uuid?: string
  metadata?: ListModelsV1ResponseTtsModelsMetadata
}
type ListModelsV1Response = {
  stt?: ListModelsV1ResponseSttModels[]
  tts?: ListModelsV1ResponseTtsModels[]
}
type GetModelV1Response0 = {
  name?: string
  canonical_name?: string
  architecture?: string
  languages?: string[]
  version?: string
  uuid?: string
  batch?: boolean
  streaming?: boolean
  formatted_output?: boolean
}
type GetModelV1ResponseOneOf1Metadata = {
  accent?: string
  age?: string
  color?: string
  image?: string
  sample?: string
  tags?: string[]
  use_cases?: string[]
}
type GetModelV1Response1 = {
  name?: string
  canonical_name?: string
  architecture?: string
  languages?: string[]
  version?: string
  uuid?: string
  metadata?: GetModelV1ResponseOneOf1Metadata
}
type GetModelV1Response = GetModelV1Response0 | GetModelV1Response1
type V1ProjectsProjectIdKeysGetParametersStatus = 'active' | 'expired'
type ListProjectKeysV1ResponseApiKeysItemsMember = { member_id?: string; email?: string }
type ListProjectKeysV1ResponseApiKeysItemsApiKey = {
  api_key_id?: string
  comment?: string
  scopes?: string[]
  created?: string
}
type ListProjectKeysV1ResponseApiKeysItems = {
  member?: ListProjectKeysV1ResponseApiKeysItemsMember
  api_key?: ListProjectKeysV1ResponseApiKeysItemsApiKey
}
type ListProjectKeysV1Response = { api_keys?: ListProjectKeysV1ResponseApiKeysItems[] }
type CreateKeyV1Request = {
  comment: string
  scopes: string[]
  tags?: string[]
  expiration_date?: string
  time_to_live_in_seconds?: number
}
type CreateKeyV1Response = {
  api_key_id?: string
  key?: string
  comment?: string
  scopes?: string[]
  tags?: string[]
  expiration_date?: string
}
type GetProjectKeyV1ResponseItemMemberApiKey = {
  api_key_id?: string
  comment?: string
  scopes?: string[]
  tags?: string[]
  expiration_date?: string
  created?: string
}
type GetProjectKeyV1ResponseItemMember = {
  member_id?: string
  email?: string
  first_name?: string
  last_name?: string
  api_key?: GetProjectKeyV1ResponseItemMemberApiKey
}
type GetProjectKeyV1ResponseItem = { member?: GetProjectKeyV1ResponseItemMember }
type GetProjectKeyV1Response = { item?: GetProjectKeyV1ResponseItem }
type DeleteProjectKeyV1Response = { message?: string }
type ListProjectMembersV1ResponseMembersItems = {
  member_id?: string
  scopes?: string[]
  email?: string
  first_name?: string
  last_name?: string
}
type ListProjectMembersV1Response = { members?: ListProjectMembersV1ResponseMembersItems[] }
type DeleteProjectMemberV1Response = { message?: string }
type ListProjectMemberScopesV1Response = { scopes?: string[] }
type UpdateProjectMemberScopesV1Request = { scope: string }
type UpdateProjectMemberScopesV1Response = { message?: string }
type ListProjectInvitesV1ResponseInvitesItems = { email?: string; scope?: string }
type ListProjectInvitesV1Response = { invites?: ListProjectInvitesV1ResponseInvitesItems[] }
type CreateProjectInviteV1Request = { email: string; scope: string }
type CreateProjectInviteV1Response = { message?: string }
type DeleteProjectInviteV1Response = { message?: string }
type V1ProjectsProjectIdRequestsGetParametersDeployment = 'hosted' | 'beta' | 'self-hosted'
type V1ProjectsProjectIdRequestsGetParametersEndpoint = 'listen' | 'read' | 'speak' | 'agent'
type V1ProjectsProjectIdRequestsGetParametersMethod = 'sync' | 'async' | 'streaming'
type V1ProjectsProjectIdRequestsGetParametersStatus = 'succeeded' | 'failed'
type ProjectRequestResponseResponse = { [key: string]: unknown }
type ProjectRequestResponse = {
  request_id?: string
  project_uuid?: string
  created?: string
  path?: string
  api_key_id?: string
  response?: ProjectRequestResponseResponse
  code?: number
  deployment?: string
  callback?: string
}
type ListProjectRequestsV1Response = {
  page?: number
  limit?: number
  requests?: ProjectRequestResponse[]
}
type GetProjectRequestV1Response = { request?: ProjectRequestResponse }
type V1ProjectsProjectIdUsageGetParametersDeployment = 'hosted' | 'beta' | 'self-hosted'
type V1ProjectsProjectIdUsageGetParametersEndpoint = 'listen' | 'read' | 'speak' | 'agent'
type V1ProjectsProjectIdUsageGetParametersMethod = 'sync' | 'async' | 'streaming'
type UsageV1ResponseResolution = { units?: string; amount?: number }
type UsageV1Response = { start?: string; end?: string; resolution?: UsageV1ResponseResolution }
type UsageFieldsV1ResponseModelsItems = {
  name?: string
  language?: string
  version?: string
  model_id?: string
}
type UsageFieldsV1Response = {
  tags?: string[]
  models?: UsageFieldsV1ResponseModelsItems[]
  processing_methods?: string[]
  features?: string[]
}
type V1ProjectsProjectIdUsageBreakdownGetParametersGrouping =
  | 'accessor'
  | 'endpoint'
  | 'feature_set'
  | 'models'
  | 'method'
  | 'tags'
  | 'deployment'
type V1ProjectsProjectIdUsageBreakdownGetParametersDeployment = 'hosted' | 'beta' | 'self-hosted'
type V1ProjectsProjectIdUsageBreakdownGetParametersEndpoint = 'listen' | 'read' | 'speak' | 'agent'
type V1ProjectsProjectIdUsageBreakdownGetParametersMethod = 'sync' | 'async' | 'streaming'
type UsageBreakdownV1ResponseResolution = { units: string; amount: number }
type UsageBreakdownV1ResponseResultsItemsGrouping = {
  start?: string
  end?: string
  accessor?: string | null
  endpoint?: string | null
  feature_set?: string | null
  models?: string[]
  method?: string | null
  tags?: string[] | null
  deployment?: string | null
}
type UsageBreakdownV1ResponseResultsItems = {
  hours: string
  total_hours: string
  agent_hours: string
  tokens_in: number
  tokens_out: number
  tts_characters: number
  requests: number
  grouping: UsageBreakdownV1ResponseResultsItemsGrouping
}
type UsageBreakdownV1Response = {
  start: string
  end: string
  resolution: UsageBreakdownV1ResponseResolution
  results: UsageBreakdownV1ResponseResultsItems[]
}
type ListProjectBalancesV1ResponseBalancesItems = {
  balance_id?: string
  amount?: number
  units?: string
  purchase_order_id?: string
}
type ListProjectBalancesV1Response = { balances?: ListProjectBalancesV1ResponseBalancesItems[] }
type GetProjectBalanceV1Response = {
  balance_id?: string
  amount?: number
  units?: string
  purchase_order_id?: string
}
type V1ProjectsProjectIdBillingBreakdownGetParametersDeployment = 'hosted' | 'beta' | 'self-hosted'
type BillingBreakdownV1ResponseResolution = { units: string; amount: number }
type BillingBreakdownV1ResponseResultsItemsGrouping = {
  start?: string
  end?: string
  accessor?: string | null
  deployment?: string | null
  line_item?: string | null
  tags?: string[] | null
}
type BillingBreakdownV1ResponseResultsItems = {
  dollars: string
  grouping: BillingBreakdownV1ResponseResultsItemsGrouping
}
type BillingBreakdownV1Response = {
  start: string
  end: string
  resolution: BillingBreakdownV1ResponseResolution
  results: BillingBreakdownV1ResponseResultsItems[]
}
type ListBillingFieldsV1ResponseDeploymentsItems = 'hosted' | 'beta' | 'self-hosted' | 'dedicated'
type ListBillingFieldsV1Response = {
  accessors?: string[]
  deployments?: ListBillingFieldsV1ResponseDeploymentsItems[]
  tags?: string[]
  line_items?: { [key: string]: string }
}
type ListProjectPurchasesV1ResponseOrdersItems = {
  order_id?: string
  expiration?: string
  created?: string
  amount?: string
  units?: string
  order_type?: string
}
type ListProjectPurchasesV1Response = { orders?: ListProjectPurchasesV1ResponseOrdersItems[] }
type ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsMember = {
  member_id: string
  email: string
}
type ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsDistributionCredentials =
  {
    distribution_credentials_id: string
    provider: string
    comment?: string
    scopes: string[]
    created: string
  }
type ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItems = {
  member: ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsMember
  distribution_credentials: ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsDistributionCredentials
}
type ListProjectDistributionCredentialsV1Response = {
  distribution_credentials?: ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItems[]
}
type V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProvider = 'quay'
type CreateProjectDistributionCredentialsV1Request = { comment?: string }
type CreateProjectDistributionCredentialsV1ResponseMember = { member_id: string; email: string }
type CreateProjectDistributionCredentialsV1ResponseDistributionCredentials = {
  distribution_credentials_id: string
  provider: string
  comment?: string
  scopes: string[]
  created: string
}
type CreateProjectDistributionCredentialsV1Response = {
  member: CreateProjectDistributionCredentialsV1ResponseMember
  distribution_credentials: CreateProjectDistributionCredentialsV1ResponseDistributionCredentials
}
type GetProjectDistributionCredentialsV1ResponseMember = { member_id: string; email: string }
type GetProjectDistributionCredentialsV1ResponseDistributionCredentials = {
  distribution_credentials_id: string
  provider: string
  comment?: string
  scopes: string[]
  created: string
}
type GetProjectDistributionCredentialsV1Response = {
  member: GetProjectDistributionCredentialsV1ResponseMember
  distribution_credentials: GetProjectDistributionCredentialsV1ResponseDistributionCredentials
}
type GrantV1Request = { ttl_seconds?: number }
type GrantV1Response = { access_token: string; expires_in?: number }
type V2SpeakPostParametersCallbackMethod = 'POST' | 'PUT'
type V2SpeakPostParametersTag = string | string[]
type V2SpeakPostParametersContainer0 = 'none'
type V2SpeakPostParametersContainer1 = 'wav'
type V2SpeakPostParametersContainer2 = 'wav'
type V2SpeakPostParametersContainer3 = 'wav'
type V2SpeakPostParametersContainer4 = 'ogg'
type V2SpeakPostParametersContainer =
  | V2SpeakPostParametersContainer0
  | V2SpeakPostParametersContainer1
  | V2SpeakPostParametersContainer2
  | V2SpeakPostParametersContainer3
  | V2SpeakPostParametersContainer4
type V2SpeakPostParametersEncoding0 = 'linear16'
type V2SpeakPostParametersEncoding1 = 'flac'
type V2SpeakPostParametersEncoding2 = 'mulaw'
type V2SpeakPostParametersEncoding3 = 'alaw'
type V2SpeakPostParametersEncoding4 = 'mp3'
type V2SpeakPostParametersEncoding5 = 'opus'
type V2SpeakPostParametersEncoding6 = 'aac'
type V2SpeakPostParametersEncoding =
  | V2SpeakPostParametersEncoding0
  | V2SpeakPostParametersEncoding1
  | V2SpeakPostParametersEncoding2
  | V2SpeakPostParametersEncoding3
  | V2SpeakPostParametersEncoding4
  | V2SpeakPostParametersEncoding5
  | V2SpeakPostParametersEncoding6
type V2SpeakPostParametersExpressivity = '-2' | '-1' | '0' | '1' | '2'
type V2SpeakPostParametersSampleRate0 = '8000' | '16000' | '24000' | '32000' | '44100' | '48000'
type V2SpeakPostParametersSampleRate1 = '8000' | '16000'
type V2SpeakPostParametersSampleRate2 = '8000' | '16000'
type V2SpeakPostParametersSampleRate3 = '8000' | '16000' | '22050' | '32000' | '48000'
type V2SpeakPostParametersSampleRate =
  | V2SpeakPostParametersSampleRate0
  | V2SpeakPostParametersSampleRate1
  | V2SpeakPostParametersSampleRate2
  | V2SpeakPostParametersSampleRate3
type V2SpeakPostParametersPriority = 'low'
type SpeakV2Request = { text: string }
type SpeakV2AcceptedResponse = { request_id: string }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/v1/agent/settings/think/models': {
      $get:
        | { input: {}; output: AgentThinkModelsV1Response; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 400 }
    }
  } & {
    '/v1/projects/:project_id/agents': {
      $post:
        | {
            input: { param: { project_id: string } } & { json: CreateAgentConfigurationV1Request }
            output: CreateAgentConfigurationV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } } & { json: CreateAgentConfigurationV1Request }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
      $get:
        | {
            input: { param: { project_id: string } }
            output: ListAgentConfigurationsV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/projects/:project_id/agents/:agent_id': {
      $get:
        | {
            input: { param: { project_id: string; agent_id: string } }
            output: AgentConfigurationV1
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string; agent_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
      $put:
        | {
            input: { param: { project_id: string; agent_id: string } } & {
              json: UpdateAgentMetadataV1Request
            }
            output: AgentConfigurationV1
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string; agent_id: string } } & {
              json: UpdateAgentMetadataV1Request
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
      $delete:
        | {
            input: { param: { project_id: string; agent_id: string } }
            output: DeleteAgentConfigurationV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string; agent_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/projects/:project_id/agent-variables': {
      $post:
        | {
            input: { param: { project_id: string } } & { json: CreateAgentVariableV1Request }
            output: AgentVariableV1
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } } & { json: CreateAgentVariableV1Request }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
      $get:
        | {
            input: { param: { project_id: string } }
            output: ListAgentVariablesV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/projects/:project_id/agent-variables/:variable_id': {
      $get:
        | {
            input: { param: { project_id: string; variable_id: string } }
            output: AgentVariableV1
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string; variable_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
      $patch:
        | {
            input: { param: { project_id: string; variable_id: string } } & {
              json: UpdateAgentVariableV1Request
            }
            output: AgentVariableV1
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string; variable_id: string } } & {
              json: UpdateAgentVariableV1Request
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
      $delete:
        | {
            input: { param: { project_id: string; variable_id: string } }
            output: DeleteAgentVariableV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string; variable_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/listen': {
      $post:
        | {
            input: {
              query: {
                callback?: string
                callback_method?: V1ListenPostParametersCallbackMethod
                extra?: V1ListenPostParametersExtra
                sentiment?: string
                summarize?: unknown
                tag?: V1ListenPostParametersTag
                topics?: string
                custom_topic?: V1ListenPostParametersCustomTopic
                custom_topic_mode?: V1ListenPostParametersCustomTopicMode
                intents?: string
                custom_intent?: V1ListenPostParametersCustomIntent
                custom_intent_mode?: V1ListenPostParametersCustomIntentMode
                detect_entities?: string
                detect_language?: V1ListenPostParametersDetectLanguage
                diarize?: string
                diarize_model?: V1ListenPostParametersDiarizeModel
                dictation?: string
                encoding?: V1ListenPostParametersEncoding
                filler_words?: string
                keyterm?: unknown
                keywords?: V1ListenPostParametersKeywords
                language?: string
                language_hint?: V1ListenPostParametersLanguageHint
                measurements?: string
                model?: V1ListenPostParametersModel
                multichannel?: string
                numerals?: string
                paragraphs?: string
                profanity_filter?: string
                punctuate?: string
                redact?: V1ListenPostParametersRedact
                redact_usage?: string
                replace?: V1ListenPostParametersReplace
                search?: V1ListenPostParametersSearch
                smart_format?: string
                utterances?: string
                utt_split?: unknown
                version?: V1ListenPostParametersVersion
                mip_opt_out?: string
              }
            } & { json: ListenV1RequestUrl }
            output: ListenV1MediaTranscribeResponse_200
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                callback?: string
                callback_method?: V1ListenPostParametersCallbackMethod
                extra?: V1ListenPostParametersExtra
                sentiment?: string
                summarize?: unknown
                tag?: V1ListenPostParametersTag
                topics?: string
                custom_topic?: V1ListenPostParametersCustomTopic
                custom_topic_mode?: V1ListenPostParametersCustomTopicMode
                intents?: string
                custom_intent?: V1ListenPostParametersCustomIntent
                custom_intent_mode?: V1ListenPostParametersCustomIntentMode
                detect_entities?: string
                detect_language?: V1ListenPostParametersDetectLanguage
                diarize?: string
                diarize_model?: V1ListenPostParametersDiarizeModel
                dictation?: string
                encoding?: V1ListenPostParametersEncoding
                filler_words?: string
                keyterm?: unknown
                keywords?: V1ListenPostParametersKeywords
                language?: string
                language_hint?: V1ListenPostParametersLanguageHint
                measurements?: string
                model?: V1ListenPostParametersModel
                multichannel?: string
                numerals?: string
                paragraphs?: string
                profanity_filter?: string
                punctuate?: string
                redact?: V1ListenPostParametersRedact
                redact_usage?: string
                replace?: V1ListenPostParametersReplace
                search?: V1ListenPostParametersSearch
                smart_format?: string
                utterances?: string
                utt_split?: unknown
                version?: V1ListenPostParametersVersion
                mip_opt_out?: string
              }
            } & { json: ListenV1RequestUrl }
            output: ListenV1Response
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/speak': {
      $post:
        | {
            input: {
              query: {
                callback?: string
                callback_method?: V1SpeakPostParametersCallbackMethod
                mip_opt_out?: string
                tag?: V1SpeakPostParametersTag
                bit_rate?: unknown
                container?: V1SpeakPostParametersContainer
                encoding?: V1SpeakPostParametersEncoding
                model?: V1SpeakPostParametersModel
                sample_rate?: V1SpeakPostParametersSampleRate
                speed?: unknown
              }
            } & { json: SpeakV1Request }
            output: SpeakV1AudioGenerateResponse_200
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                callback?: string
                callback_method?: V1SpeakPostParametersCallbackMethod
                mip_opt_out?: string
                tag?: V1SpeakPostParametersTag
                bit_rate?: unknown
                container?: V1SpeakPostParametersContainer
                encoding?: V1SpeakPostParametersEncoding
                model?: V1SpeakPostParametersModel
                sample_rate?: V1SpeakPostParametersSampleRate
                speed?: unknown
              }
            } & { json: SpeakV1Request }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/read': {
      $post:
        | {
            input: {
              query: {
                callback?: string
                callback_method?: V1ReadPostParametersCallbackMethod
                sentiment?: string
                summarize?: unknown
                tag?: V1ReadPostParametersTag
                topics?: string
                custom_topic?: V1ReadPostParametersCustomTopic
                custom_topic_mode?: V1ReadPostParametersCustomTopicMode
                intents?: string
                custom_intent?: V1ReadPostParametersCustomIntent
                custom_intent_mode?: V1ReadPostParametersCustomIntentMode
                language?: string
              }
            } & { json: ReadV1Request }
            output: ReadV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                callback?: string
                callback_method?: V1ReadPostParametersCallbackMethod
                sentiment?: string
                summarize?: unknown
                tag?: V1ReadPostParametersTag
                topics?: string
                custom_topic?: V1ReadPostParametersCustomTopic
                custom_topic_mode?: V1ReadPostParametersCustomTopicMode
                intents?: string
                custom_intent?: V1ReadPostParametersCustomIntent
                custom_intent_mode?: V1ReadPostParametersCustomIntentMode
                language?: string
              }
            } & { json: ReadV1Request }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/projects': {
      $get:
        | { input: {}; output: ListProjectsV1Response; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 400 }
    }
  } & {
    '/v1/projects/:project_id': {
      $get:
        | {
            input: { param: { project_id: string } } & {
              query: { limit?: unknown; page?: unknown }
            }
            output: GetProjectV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } } & {
              query: { limit?: unknown; page?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
      $patch:
        | {
            input: { param: { project_id: string } } & { json: UpdateProjectV1Request }
            output: UpdateProjectV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } } & { json: UpdateProjectV1Request }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
      $delete:
        | {
            input: { param: { project_id: string } }
            output: DeleteProjectV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/projects/:project_id/leave': {
      $delete:
        | {
            input: { param: { project_id: string } }
            output: LeaveProjectV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/projects/:project_id/models': {
      $get:
        | {
            input: { param: { project_id: string } } & { query: { include_outdated?: string } }
            output: ListModelsV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } } & { query: { include_outdated?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/projects/:project_id/models/:model_id': {
      $get:
        | {
            input: { param: { project_id: string; model_id: string } }
            output: GetModelV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string; model_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/models': {
      $get:
        | {
            input: { query: { include_outdated?: string } }
            output: ListModelsV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { include_outdated?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/models/:model_id': {
      $get:
        | {
            input: { param: { model_id: string } }
            output: GetModelV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { model_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/projects/:project_id/keys': {
      $get:
        | {
            input: { param: { project_id: string } } & {
              query: { status?: V1ProjectsProjectIdKeysGetParametersStatus }
            }
            output: ListProjectKeysV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } } & {
              query: { status?: V1ProjectsProjectIdKeysGetParametersStatus }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
      $post:
        | {
            input: { param: { project_id: string } } & { json: CreateKeyV1Request }
            output: CreateKeyV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } } & { json: CreateKeyV1Request }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/projects/:project_id/keys/:key_id': {
      $get:
        | {
            input: { param: { project_id: string; key_id: string } }
            output: GetProjectKeyV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string; key_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
      $delete:
        | {
            input: { param: { project_id: string; key_id: string } }
            output: DeleteProjectKeyV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string; key_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/projects/:project_id/members': {
      $get:
        | {
            input: { param: { project_id: string } }
            output: ListProjectMembersV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/projects/:project_id/members/:member_id': {
      $delete:
        | {
            input: { param: { project_id: string; member_id: string } }
            output: DeleteProjectMemberV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string; member_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/projects/:project_id/members/:member_id/scopes': {
      $get:
        | {
            input: { param: { project_id: string; member_id: string } }
            output: ListProjectMemberScopesV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string; member_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
      $put:
        | {
            input: { param: { project_id: string; member_id: string } } & {
              json: UpdateProjectMemberScopesV1Request
            }
            output: UpdateProjectMemberScopesV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string; member_id: string } } & {
              json: UpdateProjectMemberScopesV1Request
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/projects/:project_id/invites': {
      $get:
        | {
            input: { param: { project_id: string } }
            output: ListProjectInvitesV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
      $post:
        | {
            input: { param: { project_id: string } } & { json: CreateProjectInviteV1Request }
            output: CreateProjectInviteV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } } & { json: CreateProjectInviteV1Request }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/projects/:project_id/invites/:email': {
      $delete:
        | {
            input: { param: { project_id: string; email: string } }
            output: DeleteProjectInviteV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string; email: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/projects/:project_id/requests': {
      $get:
        | {
            input: { param: { project_id: string } } & {
              query: {
                start?: string
                end?: string
                limit?: unknown
                page?: unknown
                accessor?: string
                request_id?: string
                deployment?: V1ProjectsProjectIdRequestsGetParametersDeployment
                endpoint?: V1ProjectsProjectIdRequestsGetParametersEndpoint
                method?: V1ProjectsProjectIdRequestsGetParametersMethod
                status?: V1ProjectsProjectIdRequestsGetParametersStatus
              }
            }
            output: ListProjectRequestsV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } } & {
              query: {
                start?: string
                end?: string
                limit?: unknown
                page?: unknown
                accessor?: string
                request_id?: string
                deployment?: V1ProjectsProjectIdRequestsGetParametersDeployment
                endpoint?: V1ProjectsProjectIdRequestsGetParametersEndpoint
                method?: V1ProjectsProjectIdRequestsGetParametersMethod
                status?: V1ProjectsProjectIdRequestsGetParametersStatus
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/projects/:project_id/requests/:request_id': {
      $get:
        | {
            input: { param: { project_id: string; request_id: string } }
            output: GetProjectRequestV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string; request_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/projects/:project_id/usage': {
      $get:
        | {
            input: { param: { project_id: string } } & {
              query: {
                start?: string
                end?: string
                accessor?: string
                alternatives?: string
                callback_method?: string
                callback?: string
                channels?: string
                custom_intent_mode?: string
                custom_intent?: string
                custom_topic_mode?: string
                custom_topic?: string
                deployment?: V1ProjectsProjectIdUsageGetParametersDeployment
                detect_entities?: string
                detect_language?: string
                diarize?: string
                dictation?: string
                encoding?: string
                endpoint?: V1ProjectsProjectIdUsageGetParametersEndpoint
                extra?: string
                filler_words?: string
                intents?: string
                keyterm?: string
                keywords?: string
                language?: string
                measurements?: string
                method?: V1ProjectsProjectIdUsageGetParametersMethod
                model?: string
                multichannel?: string
                numerals?: string
                paragraphs?: string
                profanity_filter?: string
                punctuate?: string
                redact?: string
                replace?: string
                sample_rate?: string
                search?: string
                sentiment?: string
                smart_format?: string
                summarize?: string
                tag?: string
                topics?: string
                utt_split?: string
                utterances?: string
                version?: string
              }
            }
            output: UsageV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } } & {
              query: {
                start?: string
                end?: string
                accessor?: string
                alternatives?: string
                callback_method?: string
                callback?: string
                channels?: string
                custom_intent_mode?: string
                custom_intent?: string
                custom_topic_mode?: string
                custom_topic?: string
                deployment?: V1ProjectsProjectIdUsageGetParametersDeployment
                detect_entities?: string
                detect_language?: string
                diarize?: string
                dictation?: string
                encoding?: string
                endpoint?: V1ProjectsProjectIdUsageGetParametersEndpoint
                extra?: string
                filler_words?: string
                intents?: string
                keyterm?: string
                keywords?: string
                language?: string
                measurements?: string
                method?: V1ProjectsProjectIdUsageGetParametersMethod
                model?: string
                multichannel?: string
                numerals?: string
                paragraphs?: string
                profanity_filter?: string
                punctuate?: string
                redact?: string
                replace?: string
                sample_rate?: string
                search?: string
                sentiment?: string
                smart_format?: string
                summarize?: string
                tag?: string
                topics?: string
                utt_split?: string
                utterances?: string
                version?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/projects/:project_id/usage/fields': {
      $get:
        | {
            input: { param: { project_id: string } } & { query: { start?: string; end?: string } }
            output: UsageFieldsV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } } & { query: { start?: string; end?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/projects/:project_id/usage/breakdown': {
      $get:
        | {
            input: { param: { project_id: string } } & {
              query: {
                start?: string
                end?: string
                grouping?: V1ProjectsProjectIdUsageBreakdownGetParametersGrouping
                accessor?: string
                alternatives?: string
                callback_method?: string
                callback?: string
                channels?: string
                custom_intent_mode?: string
                custom_intent?: string
                custom_topic_mode?: string
                custom_topic?: string
                deployment?: V1ProjectsProjectIdUsageBreakdownGetParametersDeployment
                detect_entities?: string
                detect_language?: string
                diarize?: string
                dictation?: string
                encoding?: string
                endpoint?: V1ProjectsProjectIdUsageBreakdownGetParametersEndpoint
                extra?: string
                filler_words?: string
                intents?: string
                keyterm?: string
                keywords?: string
                language?: string
                measurements?: string
                method?: V1ProjectsProjectIdUsageBreakdownGetParametersMethod
                model?: string
                multichannel?: string
                numerals?: string
                paragraphs?: string
                profanity_filter?: string
                punctuate?: string
                redact?: string
                replace?: string
                sample_rate?: string
                search?: string
                sentiment?: string
                smart_format?: string
                summarize?: string
                tag?: string
                topics?: string
                utt_split?: string
                utterances?: string
                version?: string
              }
            }
            output: UsageBreakdownV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } } & {
              query: {
                start?: string
                end?: string
                grouping?: V1ProjectsProjectIdUsageBreakdownGetParametersGrouping
                accessor?: string
                alternatives?: string
                callback_method?: string
                callback?: string
                channels?: string
                custom_intent_mode?: string
                custom_intent?: string
                custom_topic_mode?: string
                custom_topic?: string
                deployment?: V1ProjectsProjectIdUsageBreakdownGetParametersDeployment
                detect_entities?: string
                detect_language?: string
                diarize?: string
                dictation?: string
                encoding?: string
                endpoint?: V1ProjectsProjectIdUsageBreakdownGetParametersEndpoint
                extra?: string
                filler_words?: string
                intents?: string
                keyterm?: string
                keywords?: string
                language?: string
                measurements?: string
                method?: V1ProjectsProjectIdUsageBreakdownGetParametersMethod
                model?: string
                multichannel?: string
                numerals?: string
                paragraphs?: string
                profanity_filter?: string
                punctuate?: string
                redact?: string
                replace?: string
                sample_rate?: string
                search?: string
                sentiment?: string
                smart_format?: string
                summarize?: string
                tag?: string
                topics?: string
                utt_split?: string
                utterances?: string
                version?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/projects/:project_id/balances': {
      $get:
        | {
            input: { param: { project_id: string } }
            output: ListProjectBalancesV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/projects/:project_id/balances/:balance_id': {
      $get:
        | {
            input: { param: { project_id: string; balance_id: string } }
            output: GetProjectBalanceV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string; balance_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/projects/:project_id/billing/breakdown': {
      $get:
        | {
            input: { param: { project_id: string } } & {
              query: {
                start?: string
                end?: string
                accessor?: string
                deployment?: V1ProjectsProjectIdBillingBreakdownGetParametersDeployment
                tag?: string
                line_item?: string
                grouping?: unknown
              }
            }
            output: BillingBreakdownV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } } & {
              query: {
                start?: string
                end?: string
                accessor?: string
                deployment?: V1ProjectsProjectIdBillingBreakdownGetParametersDeployment
                tag?: string
                line_item?: string
                grouping?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/projects/:project_id/billing/fields': {
      $get:
        | {
            input: { param: { project_id: string } } & { query: { start?: string; end?: string } }
            output: ListBillingFieldsV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } } & { query: { start?: string; end?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/projects/:project_id/purchases': {
      $get:
        | {
            input: { param: { project_id: string } } & { query: { limit?: unknown } }
            output: ListProjectPurchasesV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } } & { query: { limit?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/projects/:project_id/self-hosted/distribution/credentials': {
      $get:
        | {
            input: { param: { project_id: string } }
            output: ListProjectDistributionCredentialsV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
      $post:
        | {
            input: { param: { project_id: string } } & {
              query: {
                scopes?: unknown
                provider?: V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProvider
              }
            } & { json: CreateProjectDistributionCredentialsV1Request }
            output: CreateProjectDistributionCredentialsV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } } & {
              query: {
                scopes?: unknown
                provider?: V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProvider
              }
            } & { json: CreateProjectDistributionCredentialsV1Request }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/projects/:project_id/self-hosted/distribution/credentials/:distribution_credentials_id': {
      $get:
        | {
            input: { param: { project_id: string; distribution_credentials_id: string } }
            output: GetProjectDistributionCredentialsV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string; distribution_credentials_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
      $delete:
        | {
            input: { param: { project_id: string; distribution_credentials_id: string } }
            output: GetProjectDistributionCredentialsV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string; distribution_credentials_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/auth/grant': {
      $post:
        | {
            input: { json: GrantV1Request }
            output: GrantV1Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: GrantV1Request }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v2/speak': {
      $post:
        | {
            input: {
              query: {
                callback?: string
                callback_method?: V2SpeakPostParametersCallbackMethod
                mip_opt_out?: string
                tag?: V2SpeakPostParametersTag
                bit_rate?: unknown
                container?: V2SpeakPostParametersContainer
                encoding?: V2SpeakPostParametersEncoding
                expressivity?: V2SpeakPostParametersExpressivity
                model: string
                normalize_volume?: string
                sample_rate?: V2SpeakPostParametersSampleRate
                speed?: unknown
                priority?: V2SpeakPostParametersPriority
              }
            } & { json: SpeakV2Request }
            output: SpeakV2AcceptedResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                callback?: string
                callback_method?: V2SpeakPostParametersCallbackMethod
                mip_opt_out?: string
                tag?: V2SpeakPostParametersTag
                bit_rate?: unknown
                container?: V2SpeakPostParametersContainer
                encoding?: V2SpeakPostParametersEncoding
                expressivity?: V2SpeakPostParametersExpressivity
                model: string
                normalize_volume?: string
                sample_rate?: V2SpeakPostParametersSampleRate
                speed?: unknown
                priority?: V2SpeakPostParametersPriority
              }
            } & { json: SpeakV2Request }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  },
  '/'
>
export default routes
