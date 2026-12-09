type Field = {
  name: string
  type: string
  optional?: boolean
  facet?: boolean
  index?: boolean
  locale?: string
  sort?: boolean
  infix?: boolean
  reference?: string
  async_reference?: boolean
  cascade_delete?: boolean
  num_dim?: number
  hnsw_params?: { ef_construction?: number; M?: number }
  drop?: boolean
  store?: boolean
  vec_dist?: string
  range_index?: boolean
  stem?: boolean
  stem_dictionary?: string
  truncate_len?: number
  token_separators?: string[]
  symbols_to_index?: string[]
  embed?: {
    from: string[]
    model_config: {
      model_name: string
      api_key?: string
      url?: string
      access_token?: string
      refresh_token?: string
      client_id?: string
      client_secret?: string
      project_id?: string
      region?: string
      service_account?: { client_email: string; private_key: string; token_uri?: string }
      document_task?: string
      query_task?: string
      indexing_prefix?: string
      query_prefix?: string
    }
  }
}
type VoiceQueryModelCollectionConfig = { model_name?: string }
type CollectionSchema = {
  name: string
  fields: Field[]
  default_sorting_field?: string
  token_separators?: string[]
  synonym_sets?: string[]
  enable_nested_fields?: boolean
  symbols_to_index?: string[]
  curation_sets?: string[]
  voice_query_model?: VoiceQueryModelCollectionConfig
  metadata?: { [key: string]: unknown }
}
type CollectionResponse = CollectionSchema & { num_documents: bigint; created_at: bigint }
type ApiResponse = { message: string }
type CollectionUpdateSchema = {
  fields?: Field[]
  synonym_sets?: string[]
  curation_sets?: string[]
  metadata?: { [key: string]: unknown }
}
type IndexAction = 'create' | 'update' | 'upsert' | 'emplace'
type DirtyValues = 'coerce_or_reject' | 'coerce_or_drop' | 'drop' | 'reject'
type DropTokensMode = 'right_to_left' | 'left_to_right' | 'both_sides:3'
type SearchParameters = {
  q?: string
  query_by?: string
  validate_field_names?: boolean
  nl_query?: boolean
  nl_model_id?: string
  nl_query_prompt_cache_ttl?: number
  query_by_weights?: string
  text_match_type?: string
  prefix?: string
  infix?: string
  max_extra_prefix?: number
  max_extra_suffix?: number
  filter_by?: string
  enable_lazy_filter?: boolean
  max_filter_by_candidates?: number
  sort_by?: string
  facet_by?: string
  max_facet_values?: number
  facet_query?: string
  facet_query_num_typos?: number
  num_typos?: string
  page?: number
  per_page?: number
  limit?: number
  offset?: number
  group_by?: string
  group_limit?: number
  group_missing_values?: boolean
  group_max_candidates?: number
  include_fields?: string
  exclude_fields?: string
  highlight_full_fields?: string
  highlight_affix_num_tokens?: number
  highlight_start_tag?: string
  highlight_end_tag?: string
  enable_highlight_v1?: boolean
  enable_analytics?: boolean
  analytics_tag?: string
  snippet_threshold?: number
  synonym_sets?: string
  drop_tokens_threshold?: number
  drop_tokens_mode?: DropTokensMode
  typo_tokens_threshold?: number
  enable_typos_for_alpha_numerical_tokens?: boolean
  filter_curated_hits?: boolean
  enable_synonyms?: boolean
  synonym_prefix?: boolean
  demote_synonym_match?: boolean
  synonym_num_typos?: number
  pinned_hits?: string
  hidden_hits?: string
  curation_tags?: string
  highlight_fields?: string
  rerank_hybrid_matches?: boolean
  split_join_tokens?: string
  pre_segmented_query?: boolean
  preset?: string
  enable_curations?: boolean
  prioritize_exact_match?: boolean
  max_candidates?: number
  prioritize_token_position?: boolean
  prioritize_num_matching_fields?: boolean
  enable_typos_for_numerical_tokens?: boolean
  exhaustive_search?: boolean
  search_cutoff_ms?: number
  limit_hits?: number
  use_cache?: boolean
  cache_ttl?: number
  min_len_1typo?: number
  min_len_2typo?: number
  vector_query?: string
  remote_embedding_timeout_ms?: number
  remote_embedding_num_tries?: number
  facet_strategy?: string
  stopwords?: string
  facet_return_parent?: string
  facet_sample_percent?: number
  facet_sample_threshold?: number
  facet_sample_slope?: number
  voice_query?: string
  conversation?: boolean
  conversation_model_id?: string
  conversation_id?: string
  diversity_lambda?: number
}
type FacetCounts = {
  counts?: {
    count?: number
    highlighted?: string
    value?: string
    parent?: { [key: string]: unknown }
  }[]
  field_name?: string
  sampled?: boolean
  stats?: { max?: number; min?: number; sum?: number; total_values?: number; avg?: number }
}
type SearchHighlight = {
  field?: string
  snippet?: string
  snippets?: string[]
  value?: string
  values?: string[]
  indices?: number[]
  matched_tokens?: { [key: string]: unknown }[]
}
type SearchResultHit = {
  highlights?: SearchHighlight[]
  highlight?: { [key: string]: unknown }
  document?: { [key: string]: { [key: string]: unknown } }
  text_match?: bigint
  text_match_info?: {
    best_field_score?: string
    best_field_weight?: number
    fields_matched?: number
    num_tokens_dropped?: bigint
    score?: string
    tokens_matched?: number
    typo_prefix_score?: number
  }
  geo_distance_meters?: { [key: string]: number }
  vector_distance?: number
  hybrid_search_info?: { rank_fusion_score?: number }
  search_index?: number
}
type SearchGroupedHit = { found?: number; group_key: any[]; hits: SearchResultHit[] }
type SearchRequestParams = {
  collection_name: string
  first_q?: string
  q: string
  per_page: number
  voice_query?: { transcribed_query?: string }
}
type SearchResultConversation = {
  answer: string
  conversation_history: { [key: string]: unknown }[]
  conversation_id: string
  query: string
}
type SearchResult = {
  facet_counts?: FacetCounts[]
  found?: number
  found_docs?: number
  search_time_ms?: number
  out_of?: number
  search_cutoff?: boolean
  page?: number
  grouped_hits?: SearchGroupedHit[]
  hits?: SearchResultHit[]
  request_params?: SearchRequestParams
  conversation?: SearchResultConversation
  union_request_params?: SearchRequestParams[]
  metadata?: { [key: string]: unknown }
}
type SynonymItemUpsertSchema = {
  synonyms: string[]
  root?: string
  locale?: string
  symbols_to_index?: string[]
}
type SynonymItemSchema = { id: string } & SynonymItemUpsertSchema
type SynonymSetCreateSchema = { items: SynonymItemSchema[] }
type SynonymSetSchema = SynonymSetCreateSchema & { name: string }
type SynonymSetDeleteSchema = { name: string }
type SynonymItemDeleteSchema = { id: string }
type CurationRule = {
  tags?: string[]
  query?: string
  match?: 'exact' | 'contains'
  filter_by?: string
  synonyms?: boolean
  stem?: boolean
  stemming_dictionary?: string
}
type CurationInclude = { id: string; position: number }
type CurationExclude = { id: string }
type CurationItemCreateSchema = {
  rule: CurationRule
  includes?: CurationInclude[]
  excludes?: CurationExclude[]
  filter_by?: string
  remove_matched_tokens?: boolean
  metadata?: { [key: string]: unknown }
  sort_by?: string
  replace_query?: string
  filter_curated_hits?: boolean
  effective_from_ts?: number
  effective_to_ts?: number
  stop_processing?: boolean
  id?: string
  diversity?: {
    similarity_metric?: {
      field: string
      method: 'equality' | 'jaccard' | 'vector_distance'
      weight?: number
    }[]
  }
}
type CurationSetCreateSchema = { items: CurationItemCreateSchema[]; description?: string }
type CurationSetSchema = CurationSetCreateSchema & { name: string }
type CurationSetDeleteSchema = { name: string }
type CurationItemSchema = CurationItemCreateSchema & { id: string }
type CurationItemDeleteSchema = { id: string }
type ConversationModelUpdateSchema = {
  id?: string
  model_name?: string
  api_key?: string
  history_collection?: string
  account_id?: string
  system_prompt?: string
  ttl?: number
  max_bytes?: number
  vllm_url?: string
  openai_url?: string
  openai_path?: string
  url?: string
}
type ConversationModelCreateSchema = ConversationModelUpdateSchema & {
  model_name: string
  max_bytes: number
  history_collection: string
}
type ConversationModelSchema = ConversationModelCreateSchema & { id: string }
type ApiKeySchema = {
  value?: string
  description: string
  actions: string[]
  collections: string[]
  expires_at?: bigint
  autodelete?: boolean
}
type ApiKey = ApiKeySchema & { id?: bigint; value_prefix?: string }
type ApiKeysResponse = { keys: ApiKey[] }
type ApiKeyDeleteResponse = { id: bigint }
type CollectionAlias = { name: string; collection_name: string }
type CollectionAliasesResponse = { aliases: CollectionAlias[] }
type CollectionAliasSchema = { collection_name: string }
type HealthStatus = { ok: boolean }
type SchemaChangeStatus = { collection?: string; validated_docs?: number; altered_docs?: number }
type SuccessStatus = { success: boolean }
type MultiSearchParameters = {
  q?: string
  query_by?: string
  nl_query?: boolean
  nl_model_id?: string
  nl_query_prompt_cache_ttl?: number
  query_by_weights?: string
  text_match_type?: string
  prefix?: string
  infix?: string
  max_extra_prefix?: number
  max_extra_suffix?: number
  filter_by?: string
  enable_lazy_filter?: boolean
  max_filter_by_candidates?: number
  sort_by?: string
  facet_by?: string
  max_facet_values?: number
  facet_query?: string
  facet_query_num_typos?: number
  num_typos?: string
  page?: number
  per_page?: number
  limit?: number
  offset?: number
  group_by?: string
  group_limit?: number
  group_missing_values?: boolean
  group_max_candidates?: number
  include_fields?: string
  exclude_fields?: string
  highlight_full_fields?: string
  highlight_affix_num_tokens?: number
  highlight_start_tag?: string
  highlight_end_tag?: string
  enable_highlight_v1?: boolean
  snippet_threshold?: number
  drop_tokens_threshold?: number
  drop_tokens_mode?: DropTokensMode
  typo_tokens_threshold?: number
  enable_typos_for_alpha_numerical_tokens?: boolean
  filter_curated_hits?: boolean
  enable_synonyms?: boolean
  synonym_sets?: string
  enable_analytics?: boolean
  analytics_tag?: string
  synonym_prefix?: boolean
  demote_synonym_match?: boolean
  synonym_num_typos?: number
  pinned_hits?: string
  hidden_hits?: string
  curation_tags?: string
  highlight_fields?: string
  rerank_hybrid_matches?: boolean
  split_join_tokens?: string
  pre_segmented_query?: boolean
  preset?: string
  enable_curations?: boolean
  prioritize_exact_match?: boolean
  max_candidates?: number
  prioritize_token_position?: boolean
  prioritize_num_matching_fields?: boolean
  enable_typos_for_numerical_tokens?: boolean
  exhaustive_search?: boolean
  search_cutoff_ms?: number
  limit_hits?: number
  use_cache?: boolean
  cache_ttl?: number
  min_len_1typo?: number
  min_len_2typo?: number
  vector_query?: string
  remote_embedding_timeout_ms?: number
  remote_embedding_num_tries?: number
  facet_strategy?: string
  stopwords?: string
  facet_return_parent?: string
  facet_sample_percent?: number
  facet_sample_threshold?: number
  facet_sample_slope?: number
  voice_query?: string
  conversation?: boolean
  conversation_model_id?: string
  conversation_id?: string
  conversation_stream?: boolean
  collection?: string
  limit_multi_searches?: number
  validate_field_names?: boolean
  diversity_lambda?: number
}
type MultiSearchCollectionParameters = MultiSearchParameters & { 'x-typesense-api-key'?: string }
type MultiSearchSearchesParameter = {
  union?: boolean
  remove_duplicates?: boolean
  searches: MultiSearchCollectionParameters[]
}
type MultiSearchResultItem = SearchResult & { code?: bigint; error?: string }
type MultiSearchResult = {
  results: MultiSearchResultItem[]
  conversation?: SearchResultConversation
}
type AnalyticsEvent = {
  name: string
  event_type: string
  data: {
    user_id?: string
    doc_id?: string
    doc_ids?: string[]
    q?: string
    analytics_tag?: string
  }
}
type AnalyticsEventCreateResponse = { ok: boolean }
type AnalyticsEventsResponse = {
  events: {
    name?: string
    event_type?: string
    collection?: string
    timestamp?: bigint
    user_id?: string
    doc_id?: string
    doc_ids?: string[]
    query?: string
  }[]
}
type AnalyticsStatus = {
  popular_prefix_queries?: number
  nohits_prefix_queries?: number
  log_prefix_queries?: number
  query_log_events?: number
  query_counter_events?: number
  doc_log_events?: number
  doc_counter_events?: number
}
type AnalyticsRuleType = 'popular_queries' | 'nohits_queries' | 'counter' | 'log'
type AnalyticsRuleCreate = {
  name: string
  type: AnalyticsRuleType
  collection: string
  event_type: string
  rule_tag?: string
  params?: {
    destination_collection?: string
    limit?: number
    capture_search_requests?: boolean
    meta_fields?: string[]
    expand_query?: boolean
    counter_field?: string
    weight?: number
  }
}
type AnalyticsRule = AnalyticsRuleCreate & { [key: string]: unknown }
type AnalyticsRuleUpdate = {
  name?: string
  type?: AnalyticsRuleType
  collection?: string
  event_type?: string
  rule_tag?: string
  params?: {
    destination_collection?: string
    limit?: number
    capture_search_requests?: boolean
    meta_fields?: string[]
    expand_query?: boolean
    counter_field?: string
    weight?: number
  }
}
type APIStatsResponse = {
  delete_latency_ms?: number
  delete_requests_per_second?: number
  import_latency_ms?: number
  import_requests_per_second?: number
  latency_ms?: { [key: string]: unknown }
  overloaded_requests_per_second?: number
  pending_write_batches?: number
  requests_per_second?: { [key: string]: unknown }
  search_latency_ms?: number
  search_requests_per_second?: number
  total_requests_per_second?: number
  write_latency_ms?: number
  write_requests_per_second?: number
}
type StopwordsSetSchema = { id: string; stopwords: string[]; locale?: string }
type StopwordsSetsRetrieveAllSchema = { stopwords: StopwordsSetSchema[] }
type StopwordsSetUpsertSchema = { stopwords: string[]; locale?: string }
type StopwordsSetRetrieveSchema = { stopwords: StopwordsSetSchema }
type PresetUpsertSchema = { value: SearchParameters | MultiSearchSearchesParameter }
type PresetSchema = PresetUpsertSchema & { name: string }
type PresetsRetrieveSchema = { presets: PresetSchema[] }
type PresetDeleteSchema = { name: string }
type StemmingDictionary = { id: string; words: { word: string; root: string }[] }
type NLSearchModelBase = {
  model_name?: string
  api_key?: string
  api_url?: string
  url?: string
  max_bytes?: number
  temperature?: number
  system_prompt?: string
  top_p?: number
  top_k?: number
  stop_sequences?: string[]
  api_version?: string
  project_id?: string
  access_token?: string
  refresh_token?: string
  client_id?: string
  client_secret?: string
  service_account?: { client_email: string; private_key: string; token_uri?: string }
  region?: string
  max_output_tokens?: number
  account_id?: string
}
type NLSearchModelCreateSchema = NLSearchModelBase & { id?: string }
type NLSearchModelSchema = NLSearchModelCreateSchema & { id: string }
type NLSearchModelDeleteSchema = { id: string }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/collections': {
      $get: {
        input: {
          query: {
            getCollectionsParameters?: { exclude_fields?: string; limit?: number; offset?: number }
          }
        }
        output: CollectionResponse[]
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { query: { src_name?: string; copy_documents?: string } } & {
              json: CollectionSchema
            }
            output: CollectionResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { src_name?: string; copy_documents?: string } } & {
              json: CollectionSchema
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { src_name?: string; copy_documents?: string } } & {
              json: CollectionSchema
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/collections/:collectionName': {
      $get:
        | {
            input: { param: { collectionName: string } }
            output: CollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { collectionName: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
      $patch:
        | {
            input: { param: { collectionName: string } } & { json: CollectionUpdateSchema }
            output: CollectionUpdateSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { collectionName: string } } & { json: CollectionUpdateSchema }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { collectionName: string } } & { json: CollectionUpdateSchema }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { collectionName: string } } & { query: { compact_store?: string } }
            output: CollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { collectionName: string } } & { query: { compact_store?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/collections/:collectionName/documents': {
      $post:
        | {
            input: { param: { collectionName: string } } & {
              query: {
                action?: IndexAction
                dirty_values?: DirtyValues
                remote_embedding_timeout_ms?: unknown
                remote_embedding_num_tries?: unknown
              }
            } & { json: { [key: string]: unknown } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { collectionName: string } } & {
              query: {
                action?: IndexAction
                dirty_values?: DirtyValues
                remote_embedding_timeout_ms?: unknown
                remote_embedding_num_tries?: unknown
              }
            } & { json: { [key: string]: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
      $patch:
        | {
            input: { param: { collectionName: string } } & {
              query: { updateDocumentsParameters?: { filter_by?: string } }
            } & { json: { [key: string]: unknown } }
            output: { num_updated: number }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { collectionName: string } } & {
              query: { updateDocumentsParameters?: { filter_by?: string } }
            } & { json: { [key: string]: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { collectionName: string } } & {
              query: { updateDocumentsParameters?: { filter_by?: string } }
            } & { json: { [key: string]: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { collectionName: string } } & {
              query: {
                deleteDocumentsParameters?: {
                  filter_by: string
                  batch_size?: number
                  ignore_not_found?: boolean
                  truncate?: boolean
                }
              }
            }
            output: { num_deleted: number }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { collectionName: string } } & {
              query: {
                deleteDocumentsParameters?: {
                  filter_by: string
                  batch_size?: number
                  ignore_not_found?: boolean
                  truncate?: boolean
                }
              }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/collections/:collectionName/documents/search': {
      $get:
        | {
            input: { param: { collectionName: string } } & {
              query: { searchParameters: SearchParameters }
            }
            output: SearchResult
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { collectionName: string } } & {
              query: { searchParameters: SearchParameters }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { collectionName: string } } & {
              query: { searchParameters: SearchParameters }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/synonym_sets': {
      $get: { input: {}; output: SynonymSetSchema[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/synonym_sets/:synonymSetName': {
      $get:
        | {
            input: { param: { synonymSetName: string } }
            output: SynonymSetSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { synonymSetName: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { synonymSetName: string } } & { json: SynonymSetCreateSchema }
            output: SynonymSetSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { synonymSetName: string } } & { json: SynonymSetCreateSchema }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
      $delete:
        | {
            input: { param: { synonymSetName: string } }
            output: SynonymSetDeleteSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { synonymSetName: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/synonym_sets/:synonymSetName/items': {
      $get:
        | {
            input: { param: { synonymSetName: string } }
            output: SynonymItemSchema[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { synonymSetName: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/synonym_sets/:synonymSetName/items/:itemId': {
      $get:
        | {
            input: { param: { synonymSetName: string; itemId: string } }
            output: SynonymItemSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { synonymSetName: string; itemId: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { synonymSetName: string; itemId: string } } & {
              json: SynonymItemUpsertSchema
            }
            output: SynonymItemSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { synonymSetName: string; itemId: string } } & {
              json: SynonymItemUpsertSchema
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
      $delete:
        | {
            input: { param: { synonymSetName: string; itemId: string } }
            output: SynonymItemDeleteSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { synonymSetName: string; itemId: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/curation_sets': {
      $get: { input: {}; output: CurationSetSchema[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/curation_sets/:curationSetName': {
      $get:
        | {
            input: { param: { curationSetName: string } }
            output: CurationSetSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { curationSetName: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { curationSetName: string } } & { json: CurationSetCreateSchema }
            output: CurationSetSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { curationSetName: string } } & { json: CurationSetCreateSchema }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
      $delete:
        | {
            input: { param: { curationSetName: string } }
            output: CurationSetDeleteSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { curationSetName: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/curation_sets/:curationSetName/items': {
      $get:
        | {
            input: { param: { curationSetName: string } }
            output: CurationItemSchema[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { curationSetName: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/curation_sets/:curationSetName/items/:itemId': {
      $get:
        | {
            input: { param: { curationSetName: string; itemId: string } }
            output: CurationItemSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { curationSetName: string; itemId: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { curationSetName: string; itemId: string } } & {
              json: CurationItemCreateSchema
            }
            output: CurationItemSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { curationSetName: string; itemId: string } } & {
              json: CurationItemCreateSchema
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
      $delete:
        | {
            input: { param: { curationSetName: string; itemId: string } }
            output: CurationItemDeleteSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { curationSetName: string; itemId: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/collections/:collectionName/documents/export': {
      $get:
        | {
            input: { param: { collectionName: string } } & {
              query: {
                exportDocumentsParameters?: {
                  filter_by?: string
                  include_fields?: string
                  exclude_fields?: string
                }
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionName: string } } & {
              query: {
                exportDocumentsParameters?: {
                  filter_by?: string
                  include_fields?: string
                  exclude_fields?: string
                }
              }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/collections/:collectionName/documents/import': {
      $post:
        | {
            input: { param: { collectionName: string } } & {
              query: {
                importDocumentsParameters?: {
                  batch_size?: number
                  return_id?: boolean
                  remote_embedding_batch_size?: number
                  remote_embedding_timeout_ms?: number
                  remote_embedding_num_tries?: number
                  return_doc?: boolean
                  action?: IndexAction
                  dirty_values?: DirtyValues
                }
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionName: string } } & {
              query: {
                importDocumentsParameters?: {
                  batch_size?: number
                  return_id?: boolean
                  remote_embedding_batch_size?: number
                  remote_embedding_timeout_ms?: number
                  remote_embedding_num_tries?: number
                  return_doc?: boolean
                  action?: IndexAction
                  dirty_values?: DirtyValues
                }
              }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { collectionName: string } } & {
              query: {
                importDocumentsParameters?: {
                  batch_size?: number
                  return_id?: boolean
                  remote_embedding_batch_size?: number
                  remote_embedding_timeout_ms?: number
                  remote_embedding_num_tries?: number
                  return_doc?: boolean
                  action?: IndexAction
                  dirty_values?: DirtyValues
                }
              }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/collections/:collectionName/documents/:documentId': {
      $get:
        | {
            input: { param: { collectionName: string; documentId: string } } & {
              query: { include_fields?: string; exclude_fields?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { collectionName: string; documentId: string } } & {
              query: { include_fields?: string; exclude_fields?: string }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
      $patch:
        | {
            input: { param: { collectionName: string; documentId: string } } & {
              query: { dirty_values?: DirtyValues }
            } & { json: { [key: string]: unknown } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { collectionName: string; documentId: string } } & {
              query: { dirty_values?: DirtyValues }
            } & { json: { [key: string]: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { collectionName: string; documentId: string } } & {
              query: { ignore_not_found?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { collectionName: string; documentId: string } } & {
              query: { ignore_not_found?: string }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/conversations/models': {
      $get: { input: {}; output: ConversationModelSchema[]; outputFormat: 'json'; status: 200 }
      $post:
        | {
            input: { json: ConversationModelCreateSchema }
            output: ConversationModelSchema
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: ConversationModelCreateSchema }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/conversations/models/:modelId': {
      $get: {
        input: { param: { modelId: string } }
        output: ConversationModelSchema
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { modelId: string } } & { json: ConversationModelUpdateSchema }
        output: ConversationModelSchema
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { modelId: string } }
        output: ConversationModelSchema
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/keys': {
      $get: { input: {}; output: ApiKeysResponse; outputFormat: 'json'; status: 200 }
      $post:
        | { input: { json: ApiKeySchema }; output: ApiKey; outputFormat: 'json'; status: 201 }
        | { input: { json: ApiKeySchema }; output: ApiResponse; outputFormat: 'json'; status: 400 }
        | { input: { json: ApiKeySchema }; output: ApiResponse; outputFormat: 'json'; status: 409 }
    }
  } & {
    '/keys/:keyId': {
      $get:
        | {
            input: { param: { keyId: unknown } }
            output: ApiKey
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { keyId: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { keyId: unknown } }
            output: ApiKeyDeleteResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { keyId: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { keyId: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/aliases': {
      $get: { input: {}; output: CollectionAliasesResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/aliases/:aliasName': {
      $put:
        | {
            input: { param: { aliasName: string } } & { json: CollectionAliasSchema }
            output: CollectionAlias
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { aliasName: string } } & { json: CollectionAliasSchema }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { aliasName: string } } & { json: CollectionAliasSchema }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { aliasName: string } }
            output: CollectionAlias
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { aliasName: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { aliasName: string } }
            output: CollectionAlias
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { aliasName: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/debug': {
      $get: { input: {}; output: { version?: string }; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/health': { $get: { input: {}; output: HealthStatus; outputFormat: 'json'; status: 200 } }
  } & {
    '/operations/schema_changes': {
      $get: { input: {}; output: SchemaChangeStatus[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/operations/snapshot': {
      $post: {
        input: { query: { snapshot_path: string } }
        output: SuccessStatus
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/operations/vote': {
      $post: { input: {}; output: SuccessStatus; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/operations/cache/clear': {
      $post: { input: {}; output: SuccessStatus; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/operations/db/compact': {
      $post: { input: {}; output: SuccessStatus; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/config': {
      $post: {
        input: { json: { 'log-slow-requests-time-ms': number } }
        output: SuccessStatus
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/multi_search': {
      $post:
        | {
            input: { query: { multiSearchParameters: MultiSearchParameters } } & {
              json: MultiSearchSearchesParameter
            }
            output: MultiSearchResult
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { multiSearchParameters: MultiSearchParameters } } & {
              json: MultiSearchSearchesParameter
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/analytics/events': {
      $post:
        | {
            input: { json: AnalyticsEvent }
            output: AnalyticsEventCreateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: AnalyticsEvent }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
      $get:
        | {
            input: { query: { user_id: string; name: string; n: unknown } }
            output: AnalyticsEventsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { user_id: string; name: string; n: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/analytics/flush': {
      $post: { input: {}; output: AnalyticsEventCreateResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/analytics/status': {
      $get: { input: {}; output: AnalyticsStatus; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/analytics/rules': {
      $post:
        | {
            input: { json: AnalyticsRuleCreate | AnalyticsRuleCreate[] }
            output: AnalyticsRule | (AnalyticsRule | { error?: string })[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: AnalyticsRuleCreate | AnalyticsRuleCreate[] }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
      $get: {
        input: { query: { rule_tag?: string } }
        output: AnalyticsRule[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/analytics/rules/:ruleName': {
      $put:
        | {
            input: { param: { ruleName: string } } & { json: AnalyticsRuleUpdate }
            output: AnalyticsRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { ruleName: string } } & { json: AnalyticsRuleUpdate }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
      $get:
        | {
            input: { param: { ruleName: string } }
            output: AnalyticsRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { ruleName: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { ruleName: string } }
            output: AnalyticsRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { ruleName: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/metrics.json': {
      $get: { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/stats.json': {
      $get: { input: {}; output: APIStatsResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/stopwords': {
      $get: { input: {}; output: StopwordsSetsRetrieveAllSchema; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/stopwords/:setId': {
      $put:
        | {
            input: { param: { setId: string } } & { json: StopwordsSetUpsertSchema }
            output: StopwordsSetSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { setId: string } } & { json: StopwordsSetUpsertSchema }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
      $get:
        | {
            input: { param: { setId: string } }
            output: StopwordsSetRetrieveSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { setId: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { setId: string } }
            output: { id: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { setId: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/presets': {
      $get: { input: {}; output: PresetsRetrieveSchema; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/presets/:presetId': {
      $get:
        | {
            input: { param: { presetId: string } }
            output: PresetSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { presetId: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { presetId: string } } & { json: PresetUpsertSchema }
            output: PresetSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { presetId: string } } & { json: PresetUpsertSchema }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
      $delete:
        | {
            input: { param: { presetId: string } }
            output: PresetDeleteSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { presetId: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/stemming/dictionaries': {
      $get: { input: {}; output: { dictionaries?: string[] }; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/stemming/dictionaries/:dictionaryId': {
      $get:
        | {
            input: { param: { dictionaryId: string } }
            output: StemmingDictionary
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dictionaryId: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/stemming/dictionaries/import': {
      $post:
        | {
            input: { query: { id: string } } & { json: string }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { query: { id: string } } & { json: string }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/nl_search_models': {
      $get: { input: {}; output: NLSearchModelSchema[]; outputFormat: 'json'; status: 200 }
      $post:
        | {
            input: { json: NLSearchModelCreateSchema }
            output: NLSearchModelSchema
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: NLSearchModelCreateSchema }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/nl_search_models/:modelId': {
      $get:
        | {
            input: { param: { modelId: string } }
            output: NLSearchModelSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { modelId: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { modelId: string } } & { json: NLSearchModelCreateSchema }
            output: NLSearchModelSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { modelId: string } } & { json: NLSearchModelCreateSchema }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { modelId: string } } & { json: NLSearchModelCreateSchema }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { modelId: string } }
            output: NLSearchModelDeleteSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { modelId: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
    }
  },
  '/'
>
export default routes
