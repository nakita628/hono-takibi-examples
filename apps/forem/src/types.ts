type AgentSessionIndex = {
  id: bigint
  slug: string
  title: string
  tool_name: string
  total_messages: number
  published: boolean
  created_at: string
  updated_at?: string
  url: string
}
type AgentSessionShow = {
  id: bigint
  slug: string
  title: string
  tool_name: string
  total_messages: number
  curated_count: number
  published: boolean
  metadata?: { [key: string]: unknown } | null
  messages: { [key: string]: unknown }[]
  slices: { [key: string]: unknown }[]
  created_at: string
  updated_at: string
  url: string
}
type Article = {
  article?: {
    title?: string
    body_markdown?: string
    published?: boolean
    series?: string | null
    main_image?: string | null
    canonical_url?: string | null
    description?: string
    tags?: string[]
    organization_id?: number | null
    ai_disclosure_level?: 'not_disclosed' | 'no_ai' | 'some_ai' | 'fully_autonomous'
  }
}
type SharedUser = {
  name?: string
  username?: string
  twitter_username?: string | null
  github_username?: string | null
  website_url?: string | null
  profile_image?: string
  profile_image_90?: string
}
type ArticleFlareTag = {
  name?: string
  bg_color_hex?: string | null
  text_color_hex?: string | null
}
type SharedOrganization = {
  name?: string
  username?: string
  slug?: string
  profile_image?: string
  profile_image_90?: string
}
type ArticleIndex = {
  type_of: string
  id: number
  title: string
  description: string
  cover_image: string | null
  readable_publish_date: string
  social_image: string
  tag_list: string[]
  tags: string
  slug: string
  path: string
  url: string
  canonical_url: string
  positive_reactions_count: number
  public_reactions_count: number
  created_at: string
  edited_at: string | null
  crossposted_at: string | null
  published_at: string
  last_comment_at: string
  published_timestamp: string
  reading_time_minutes: number
  ai_disclosure_level?: 'not_disclosed' | 'no_ai' | 'some_ai' | 'fully_autonomous'
  ai_disclosure_label?: string
  user: SharedUser
  flare_tag?: ArticleFlareTag
  organization?: SharedOrganization
}
type Segment = { id?: number; type_of?: 'manual'; user_count?: number }
type User = {
  type_of?: string
  id?: bigint
  username?: string
  name?: string
  summary?: string | null
  twitter_username?: string
  github_username?: string
  website_url?: string | null
  location?: string | null
  joined_at?: string
  profile_image?: string
}
type SegmentUserIds = { user_ids?: number[] }
type BadgeAchievement = {
  id: bigint
  user_id: bigint
  badge_id: bigint
  rewarding_context_message_markdown?: string | null
  include_default_description?: boolean
  metadata?: { [key: string]: unknown }
  created_at: string
  updated_at: string
}
type Badge = {
  id: bigint
  title: string
  slug: string
  description: string
  badge_image?: { url?: string } | null
  credits_awarded?: number
  allow_multiple_awards?: boolean
  created_at: string
  updated_at: string
}
type BillboardCampaign = {
  id?: number
  name: string
  organization_id?: number | null
  expires_at?: string | null
  max_impressions_count?: number
  max_clicks_count?: number
  ideal_daily_impressions?: number
  delivery_throttle_rate?: number
  created_at?: string
  updated_at?: string
}
type Billboard = {
  id?: number
  name: string
  body_markdown: string
  approved?: boolean
  published?: boolean
  expires_at?: string | null
  organization_id?: number | null
  creator_id?: number | null
  placement_area:
    | 'sidebar_left'
    | 'sidebar_left_2'
    | 'sidebar_right'
    | 'sidebar_right_second'
    | 'sidebar_right_third'
    | 'feed_first'
    | 'feed_second'
    | 'feed_third'
    | 'home_hero'
    | 'footer'
    | 'page_fixed_bottom'
    | 'post_fixed_bottom'
    | 'post_body_bottom'
    | 'post_body_bottom_secondary'
    | 'post_sidebar'
    | 'post_sidebar_secondary'
    | 'post_comments'
    | 'post_comments_secondary'
    | 'post_comments_mid'
    | 'digest_first'
    | 'digest_second'
    | 'external_feed'
    | 'agent_post'
    | 'agent_page'
  tag_list?: string
  exclude_article_ids?: string | null
  audience_segment_id?: number
  audience_segment_type?:
    | 'manual'
    | 'trusted'
    | 'posted'
    | 'no_posts_yet'
    | 'dark_theme'
    | 'light_theme'
    | 'no_experience'
    | 'experience1'
    | 'experience2'
    | 'experience3'
    | 'experience4'
    | 'experience5'
  target_geolocations?: string[]
  display_to?: 'all' | 'logged_in' | 'logged_out'
  render_mode?: 'forem_markdown' | 'raw'
  isolate_content?: boolean
  type_of?: 'in_house' | 'community' | 'external'
}
type Comment = {
  type_of?: string
  id_code?: string
  created_at?: string
  image_url?: string
  ai_disclosure_level?: 'not_disclosed' | 'no_ai' | 'some_ai' | 'fully_autonomous'
  ai_disclosure_label?: string
}
type ConceptDailyMetric = {
  date: string
  articles_count: number
  comments_count: number
  page_views: number
  reactions_count: number
  popularity_score: number
}
type Concept = {
  id: bigint
  name: string
  slug: string
  description?: string | null
  parent_id?: bigint | null
  score?: number
  similarity_threshold?: number | null
  created_at: string
  updated_at: string
  daily_metrics?: ConceptDailyMetric[]
  top_articles?: {
    id?: bigint
    title?: string
    slug?: string
    score?: number
    published_at?: string
  }[]
}
type EventSummary = {
  id: bigint
  membership_id?: bigint
  title: string
  event_name_slug: string
  event_variation_slug: string
  path: string
  description?: string | null
  type_of: 'live_stream' | 'takeover' | 'other' | 'challenge' | 'meetup' | 'conference'
  start_time: string
  end_time: string
  published: boolean
  primary_stream_url?: string | null
  bg_color_hex?: string | null
  cover_image_url?: string | null
  banner_image_url?: string | null
  status: 'live' | 'upcoming' | 'ended'
  position?: number
  role?: string | null
  featured?: boolean
}
type EventScheduleSummary = {
  hero_state: 'live' | 'upcoming' | 'past' | 'empty'
  hero_sub_event?: EventSummary | null
  live_count: number
  upcoming_count: number
  past_count: number
  total_count: number
}
type Event = {
  id: bigint
  title: string
  event_name_slug: string
  event_variation_slug: string
  description?: string | null
  full_details?: string | null
  type_of: 'live_stream' | 'takeover' | 'other' | 'challenge' | 'meetup' | 'conference'
  start_time: string
  end_time: string
  published: boolean
  elevated?: boolean
  priority_elevation?: boolean
  allow_articles?: boolean
  primary_stream_url?: string | null
  bg_color_hex?: string | null
  banner_image_url?: string | null
  social_image_url?: string | null
  broadcast_config?: 'no_broadcast' | 'tagged_broadcast' | 'global_broadcast'
  broadcast_ended_at?: string | null
  user_id?: bigint | null
  organization_id?: bigint | null
  page_id?: bigint | null
  data?: { [key: string]: unknown } | null
  tags_array?: string[]
  cached_tag_list?: string | null
  parent_event_ids?: bigint[]
  sub_event_ids?: bigint[]
  parent_events?: EventSummary[]
  sub_events?: EventSummary[]
  schedule?: EventScheduleSummary
  created_at: string
  updated_at: string
}
type EventInput = {
  event: {
    title: string
    event_name_slug: string
    event_variation_slug: string
    description?: string | null
    body_markdown?: string | null
    full_details?: string | null
    primary_stream_url?: string | null
    published?: boolean
    elevated?: boolean
    priority_elevation?: boolean
    allow_articles?: boolean
    bg_color_hex?: string | null
    start_time: string
    end_time: string
    type_of?: 'live_stream' | 'takeover' | 'other' | 'challenge' | 'meetup' | 'conference'
    organization_id?: number | null
    cover_image?: File | null
    banner_image?: File | null
    tag_list?: string | null
    parent_event_ids?: bigint[]
    sub_event_ids?: bigint[]
    sub_event_memberships?: {
      child_event_id: bigint
      position?: number
      role?: string | null
      featured?: boolean
    }[]
    data?: { [key: string]: unknown } | null
  }
}
type EventMembershipsResponse = {
  event_id: bigint
  hero_state: 'live' | 'upcoming' | 'past' | 'empty'
  hero_sub_event?: EventSummary | null
  live_sub_events: EventSummary[]
  upcoming_sub_events: EventSummary[]
  past_sub_events: EventSummary[]
  sub_events: EventSummary[]
  parent_events: EventSummary[]
}
type EventMembershipInput = {
  event_membership: {
    child_event_id?: bigint
    position?: number
    role?: string | null
    featured?: boolean
  }
}
type EventMembership = {
  id: bigint
  parent_event_id: bigint
  child_event_id: bigint
  position: number
  role?: string | null
  featured: boolean
  created_at: string
  updated_at: string
  child_event?: {
    id?: bigint
    title?: string
    event_name_slug?: string
    event_variation_slug?: string
    path?: string
    description?: string | null
    type_of?: 'live_stream' | 'takeover' | 'other' | 'challenge' | 'meetup' | 'conference'
    start_time?: string
    end_time?: string
    published?: boolean
    primary_stream_url?: string | null
    bg_color_hex?: string | null
    cover_image_url?: string | null
    banner_image_url?: string | null
    status?: 'live' | 'upcoming' | 'ended'
  } | null
}
type FollowedTag = { id: bigint; name: string; points: number }
type ImageUrl = { url: string }
type Organization = {
  type_of?: string
  username?: string
  name?: string
  summary?: string
  twitter_username?: string
  github_username?: string
  url?: string
  location?: string
  joined_at?: string
  tech_stack?: string
  tag_line?: string | null
  story?: string | null
}
type Page = {
  title: string
  slug: string
  description: string
  body_markdown?: string | null
  body_json?: string | null
  body_html?: string | null
  is_top_level_path?: boolean
  social_image?: { [key: string]: unknown } | null
  organization_id?: bigint | null
  event_id?: bigint | null
  position?: number
  show_in_navigation?: boolean
  template:
    | 'contained'
    | 'full_within_layout'
    | 'nav_bar_included'
    | 'json'
    | 'css'
    | 'txt'
    | 'embed_html'
}
type SharedPodcast = { title?: string; slug?: string; image_url?: string }
type PodcastEpisodeIndex = {
  type_of: string
  id: number
  class_name: string
  path: string
  title: string
  image_url: string
  podcast: SharedPodcast
}
type RecommendedArticlesList = {
  id: bigint
  name: string
  placement_area: string
  expires_at?: string | null
  user_id: bigint
  article_ids: number[]
  created_at: string
  updated_at: string
}
type RequestRedirect = {
  id: bigint
  original_url: string
  destination_url: string
  request_domain: string
  created_at: string
  updated_at: string
}
type Subforem = {
  id: bigint
  domain: string
  root: boolean
  name: string
  description: string
  logo_image_url: string
  cover_image_url: string
}
type Survey = {
  type_of: 'survey'
  id: bigint
  title: string
  slug: string
  survey_type_of: 'community_pulse' | 'industry' | 'fun' | 'beta_testing'
  active?: boolean | null
  display_title: boolean
  allow_resubmission: boolean
  daily_email_distributions?: number
  extra_email_context_paragraph?: string | null
  target_response_count?: number
  target_completion_date?: string | null
  created_at: string
  updated_at: string
}
type SurveyInput = {
  survey: {
    title?: string
    survey_type_of?: 'community_pulse' | 'industry' | 'fun' | 'beta_testing'
    type_of?: 'community_pulse' | 'industry' | 'fun' | 'beta_testing'
    active?: boolean
    display_title?: boolean
    allow_resubmission?: boolean
    daily_email_distributions?: number
    extra_email_context_paragraph?: string | null
    target_response_count?: number
    target_completion_date?: string | null
    polls?: {
      id?: bigint
      prompt_markdown?: string
      poll_type_of?: 'single_choice' | 'multiple_choice' | 'scale' | 'text_input'
      type_of?: 'single_choice' | 'multiple_choice' | 'scale' | 'text_input'
      position?: number
      scale_min?: number
      scale_max?: number
      _destroy?: boolean
      poll_options?: {
        id?: bigint
        markdown?: string
        supplementary_text?: string
        position?: number
        _destroy?: boolean
      }[]
    }[]
  }
}
type PollOption = {
  type_of: 'poll_option'
  id: bigint
  markdown: string | null
  processed_html: string | null
  position: number
  poll_votes_count: number
  supplementary_text?: string | null
}
type Poll = {
  type_of: 'poll'
  id: bigint
  prompt_markdown: string | null
  prompt_html: string | null
  poll_type_of: 'single_choice' | 'multiple_choice' | 'scale' | 'text_input'
  position: number
  poll_votes_count: number
  poll_skips_count: number
  poll_options_count: number
  scale_min?: number | null
  scale_max?: number | null
  created_at: string
  updated_at: string
  poll_options: PollOption[]
}
type SurveyWithPolls = Survey & { polls: Poll[] }
type PollVote = {
  type_of: 'poll_vote'
  id: bigint
  poll_id: bigint
  poll_option_id: bigint
  user_id: bigint
  user_email: string
  session_start: number
  created_at: string
}
type PollTextResponse = {
  type_of: 'poll_text_response'
  id: bigint
  poll_id: bigint
  user_id: bigint
  user_email: string
  text_content: string
  session_start: number
  created_at: string
}
type Tag = {
  id?: bigint
  name?: string
  bg_color_hex?: string | null
  text_color_hex?: string | null
  short_summary?: string | null
}
type ExtendedTag = {
  id: bigint
  name: string
  pretty_name: string | null
  short_summary: string | null
  supported: boolean
  wiki_body_markdown: string | null
  context_note_instructions: string | null
  bg_color_hex: string | null
  text_color_hex: string | null
}
type Trend = {
  type_of: string
  id: bigint
  name: string
  slug: string
  description?: string | null
  key_questions: string[]
  score: number
  articles_count: number
  cover_image?: string | null
  first_observed_at: string
  last_observed_at: string
  created_at: string
  updated_at: string
}
type ExtendedUser = {
  type_of?: string
  id?: bigint
  username?: string
  name?: string
  summary?: string | null
  twitter_username?: string
  github_username?: string
  email?: string | null
  website_url?: string | null
  location?: string | null
  joined_at?: string
  profile_image?: string
  badge_ids?: number[]
}
type UserInviteParam = { email?: string; name?: string | null }
type VideoArticle = {
  type_of?: string
  id?: bigint
  path?: string
  cloudinary_video_url?: string
  title?: string
  user_id?: bigint
  video_duration_in_minutes?: string
  video_source_url?: string
  user?: { name?: string }
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/api/agent_sessions': {
      $get:
        | { input: {}; output: AgentSessionIndex[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
      $post:
        | {
            input: {
              json: {
                title?: string
                curated_data: string
                s3_key?: string
                tool_name?:
                  | 'antigravity_cli'
                  | 'claude_code'
                  | 'codex'
                  | 'gemini_cli'
                  | 'github_copilot'
                  | 'opencode'
                  | 'pi'
              }
            }
            output: AgentSessionIndex
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                title?: string
                curated_data: string
                s3_key?: string
                tool_name?:
                  | 'antigravity_cli'
                  | 'claude_code'
                  | 'codex'
                  | 'gemini_cli'
                  | 'github_copilot'
                  | 'opencode'
                  | 'pi'
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                title?: string
                curated_data: string
                s3_key?: string
                tool_name?:
                  | 'antigravity_cli'
                  | 'claude_code'
                  | 'codex'
                  | 'gemini_cli'
                  | 'github_copilot'
                  | 'opencode'
                  | 'pi'
              }
            }
            output: {}
            outputFormat: string
            status: 422
          }
    }
  } & {
    '/api/agent_sessions/:id': {
      $get:
        | {
            input: { param: { id: string } }
            output: AgentSessionShow
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/agent_sessions/presign': {
      $post:
        | {
            input: { json: { content_length: number } }
            output: {
              s3_key: string
              presigned_url: string
              headers: { 'Content-Type': string; 'Content-Length': string; 'x-amz-acl': string }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { content_length: number } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: { content_length: number } }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: { json: { content_length: number } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { json: { content_length: number } }
            output: {}
            outputFormat: string
            status: 503
          }
    }
  } & {
    '/api/agent_sessions/:id/raw_url': {
      $get:
        | {
            input: { param: { id: string } }
            output: { raw_url: string }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/analytics/totals': {
      $get: {
        input: { query: { article_id?: unknown; organization_id?: unknown } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/analytics/historical': {
      $get: {
        input: {
          query: { start: string; end?: string; article_id?: unknown; organization_id?: unknown }
        }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/analytics/past_day': {
      $get: {
        input: { query: { article_id?: unknown; organization_id?: unknown } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/analytics/referrers': {
      $get: {
        input: {
          query: { start?: string; end?: string; article_id?: unknown; organization_id?: unknown }
        }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/analytics/top_contributors': {
      $get: {
        input: {
          query: { start?: string; end?: string; article_id?: unknown; organization_id?: unknown }
        }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/analytics/follower_engagement': {
      $get: {
        input: { query: { start?: string; end?: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/analytics/dashboard': {
      $get: {
        input: {
          query: { start?: string; end?: string; article_id?: unknown; organization_id?: unknown }
        }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/analytics/heatmap': {
      $get: { input: { query: { end?: string } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/articles': {
      $post:
        | { input: { json: Article }; output: {}; outputFormat: string; status: 201 }
        | { input: { json: Article }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: Article }; output: {}; outputFormat: string; status: 422 }
      $get: {
        input: {
          query: {
            page?: unknown
            per_page?: unknown
            tag?: string
            tags?: string
            tags_exclude?: string
            username?: string
            state?: 'fresh' | 'rising' | 'all'
            top?: unknown
            collection_id?: unknown
          }
        }
        output: ArticleIndex[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/articles/search': {
      $get: {
        input: { query: { q?: string; top?: unknown; page?: unknown; per_page?: unknown } }
        output: ArticleIndex[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/articles/latest': {
      $get: {
        input: { query: { page?: unknown; per_page?: unknown } }
        output: ArticleIndex[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/articles/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
      $put:
        | {
            input: { param: { id: unknown } } & { json: Article }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { json: Article }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { json: Article }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { id: unknown } } & { json: Article }
            output: {}
            outputFormat: string
            status: 422
          }
    }
  } & {
    '/api/articles/:username/:slug': {
      $get:
        | {
            input: { param: { username: string; slug: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string; slug: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/api/articles/me': {
      $get:
        | {
            input: { query: { page?: unknown; per_page?: unknown } }
            output: ArticleIndex[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { page?: unknown; per_page?: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/api/articles/me/published': {
      $get:
        | {
            input: { query: { page?: unknown; per_page?: unknown } }
            output: ArticleIndex[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { page?: unknown; per_page?: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/api/articles/me/unpublished': {
      $get:
        | {
            input: { query: { page?: unknown; per_page?: unknown } }
            output: ArticleIndex[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { page?: unknown; per_page?: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/api/articles/me/all': {
      $get:
        | {
            input: { query: { page?: unknown; per_page?: unknown } }
            output: ArticleIndex[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { page?: unknown; per_page?: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/api/articles/:id/unpublish': {
      $put:
        | {
            input: { param: { id: unknown } } & { query: { note?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: unknown } } & { query: { note?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { query: { note?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/api/articles/semantic_search': {
      $get:
        | {
            input: { query: { q: string; per_page?: unknown; page?: unknown; threshold?: unknown } }
            output: {
              id?: number
              title?: string
              description?: string | null
              cover_image?: string | null
              slug?: string
              path?: string
              url?: string
              comments_count?: number
              public_reactions_count?: number
              published_at?: string
              distance?: number
              similarity?: number
            }[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { q: string; per_page?: unknown; page?: unknown; threshold?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { q: string; per_page?: unknown; page?: unknown; threshold?: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/api/articles/preview': {
      $post:
        | {
            input: { json: Article }
            output: {
              processed_html?: string
              body_html?: string
              title?: string | null
              description?: string | null
              tags?: string[] | null
              cover_image?: string | null
              reading_time_minutes?: number
              ai_disclosure_level?: string | null
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: Article }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: Article }; output: {}; outputFormat: string; status: 422 }
    }
  } & {
    '/api/segments': {
      $get:
        | {
            input: { query: { per_page?: unknown } }
            output: Segment[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { per_page?: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
      $post:
        | { input: {}; output: {}; outputFormat: string; status: 201 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
    }
  } & {
    '/api/segments/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
      $delete:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 409 }
    }
  } & {
    '/api/segments/:id/users': {
      $get:
        | {
            input: { param: { id: unknown } } & { query: { per_page?: unknown } }
            output: User[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { query: { per_page?: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { query: { per_page?: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/api/segments/:id/add_users': {
      $put:
        | {
            input: { param: { id: unknown } } & { json: SegmentUserIds }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { json: SegmentUserIds }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { json: SegmentUserIds }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { id: unknown } } & { json: SegmentUserIds }
            output: {}
            outputFormat: string
            status: 422
          }
    }
  } & {
    '/api/segments/:id/remove_users': {
      $put:
        | {
            input: { param: { id: unknown } } & { json: SegmentUserIds }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { json: SegmentUserIds }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { json: SegmentUserIds }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { id: unknown } } & { json: SegmentUserIds }
            output: {}
            outputFormat: string
            status: 422
          }
    }
  } & {
    '/api/badge_achievements': {
      $get: {
        input: { query: { page?: unknown } }
        output: BadgeAchievement[]
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: {
              json: {
                badge_achievement?: {
                  user_id: number
                  badge_id: number
                  rewarding_context_message_markdown?: string
                  include_default_description?: boolean
                  metadata?: { [key: string]: unknown }
                }
              }
            }
            output: BadgeAchievement
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                badge_achievement?: {
                  user_id: number
                  badge_id: number
                  rewarding_context_message_markdown?: string
                  include_default_description?: boolean
                  metadata?: { [key: string]: unknown }
                }
              }
            }
            output: { errors: string[]; achievement_id: number }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              json: {
                badge_achievement?: {
                  user_id: number
                  badge_id: number
                  rewarding_context_message_markdown?: string
                  include_default_description?: boolean
                  metadata?: { [key: string]: unknown }
                }
              }
            }
            output: {}
            outputFormat: string
            status: 422
          }
    }
  } & {
    '/api/badge_achievements/:id': {
      $get: {
        input: { param: { id: unknown } }
        output: BadgeAchievement
        outputFormat: 'json'
        status: 200
      }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/api/badges': {
      $get: {
        input: { query: { page?: unknown } }
        output: Badge[]
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: {
          json: {
            badge?: {
              title: string
              description: string
              remote_badge_image_url: string
              credits_awarded?: number
              allow_multiple_awards?: boolean
            }
          }
        }
        output: Badge
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/badges/:id': {
      $get: { input: { param: { id: unknown } }; output: Badge; outputFormat: 'json'; status: 200 }
      $patch: {
        input: { param: { id: unknown } } & {
          json: {
            badge?: {
              title?: string
              description?: string
              credits_awarded?: number
              allow_multiple_awards?: boolean
            }
          }
        }
        output: Badge
        outputFormat: 'json'
        status: 200
      }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/api/billboard_campaigns': {
      $get:
        | { input: {}; output: BillboardCampaign[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
      $post:
        | {
            input: { json: BillboardCampaign }
            output: BillboardCampaign
            outputFormat: 'json'
            status: 201
          }
        | { input: { json: BillboardCampaign }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: BillboardCampaign }; output: {}; outputFormat: string; status: 422 }
    }
  } & {
    '/api/billboard_campaigns/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: BillboardCampaign
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
      $put:
        | {
            input: { param: { id: unknown } } & { json: BillboardCampaign }
            output: BillboardCampaign
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { json: BillboardCampaign }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { json: BillboardCampaign }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/api/billboards': {
      $get:
        | { input: {}; output: Billboard[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
      $post:
        | {
            input: { json: { [key: string]: unknown } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 422
          }
    }
  } & {
    '/api/billboards/:id': {
      $get:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
      $put:
        | {
            input: { param: { id: unknown } } & { json: { [key: string]: unknown } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: unknown } } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/api/billboards/:id/unpublish': {
      $put:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/billboards/preview': {
      $post:
        | {
            input: {
              json: {
                body_markdown?: string
                minimized_body_markdown?: string | null
                placement_area?:
                  | 'sidebar_left'
                  | 'sidebar_left_2'
                  | 'sidebar_right'
                  | 'sidebar_right_second'
                  | 'sidebar_right_third'
                  | 'feed_first'
                  | 'feed_second'
                  | 'feed_third'
                  | 'home_hero'
                  | 'footer'
                  | 'page_fixed_bottom'
                  | 'post_fixed_bottom'
                  | 'post_body_bottom'
                  | 'post_body_bottom_secondary'
                  | 'post_sidebar'
                  | 'post_sidebar_secondary'
                  | 'post_comments'
                  | 'post_comments_secondary'
                  | 'post_comments_mid'
                  | 'digest_first'
                  | 'digest_second'
                  | 'external_feed'
                  | 'agent_post'
                  | 'agent_page'
                  | null
                render_mode?: 'forem_markdown' | 'raw'
              }
            }
            output: { processed_html?: string | null; minimized_processed_html?: string | null }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                body_markdown?: string
                minimized_body_markdown?: string | null
                placement_area?:
                  | 'sidebar_left'
                  | 'sidebar_left_2'
                  | 'sidebar_right'
                  | 'sidebar_right_second'
                  | 'sidebar_right_third'
                  | 'feed_first'
                  | 'feed_second'
                  | 'feed_third'
                  | 'home_hero'
                  | 'footer'
                  | 'page_fixed_bottom'
                  | 'post_fixed_bottom'
                  | 'post_body_bottom'
                  | 'post_body_bottom_secondary'
                  | 'post_sidebar'
                  | 'post_sidebar_secondary'
                  | 'post_comments'
                  | 'post_comments_secondary'
                  | 'post_comments_mid'
                  | 'digest_first'
                  | 'digest_second'
                  | 'external_feed'
                  | 'agent_post'
                  | 'agent_page'
                  | null
                render_mode?: 'forem_markdown' | 'raw'
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                body_markdown?: string
                minimized_body_markdown?: string | null
                placement_area?:
                  | 'sidebar_left'
                  | 'sidebar_left_2'
                  | 'sidebar_right'
                  | 'sidebar_right_second'
                  | 'sidebar_right_third'
                  | 'feed_first'
                  | 'feed_second'
                  | 'feed_third'
                  | 'home_hero'
                  | 'footer'
                  | 'page_fixed_bottom'
                  | 'post_fixed_bottom'
                  | 'post_body_bottom'
                  | 'post_body_bottom_secondary'
                  | 'post_sidebar'
                  | 'post_sidebar_secondary'
                  | 'post_comments'
                  | 'post_comments_secondary'
                  | 'post_comments_mid'
                  | 'digest_first'
                  | 'digest_second'
                  | 'external_feed'
                  | 'agent_post'
                  | 'agent_page'
                  | null
                render_mode?: 'forem_markdown' | 'raw'
              }
            }
            output: {}
            outputFormat: string
            status: 422
          }
    }
  } & {
    '/api/comments': {
      $get:
        | {
            input: {
              query: {
                page?: unknown
                per_page?: unknown
                a_id?: string
                p_id?: string
                page?: string
              }
            }
            output: Comment[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                page?: unknown
                per_page?: unknown
                a_id?: string
                p_id?: string
                page?: string
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/api/comments/:id': {
      $get:
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 200 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/comments/preview': {
      $post:
        | {
            input: { json: { body_markdown?: string } }
            output: { processed_html?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { body_markdown?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: { body_markdown?: string } }
            output: {}
            outputFormat: string
            status: 422
          }
    }
  } & {
    '/api/concepts': {
      $get:
        | {
            input: { query: { page?: unknown; per_page?: unknown; days?: unknown } }
            output: Concept[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { page?: unknown; per_page?: unknown; days?: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/api/concepts/:id': {
      $get:
        | {
            input: { param: { id: unknown } } & { query: { days?: unknown } }
            output: Concept
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { query: { days?: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
      $patch: {
        input: { param: { id: unknown } } & {
          json: {
            concept?: { score?: number; description?: string; similarity_threshold?: number }
          }
        }
        output: Concept
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/concepts/:id/articles': {
      $get: {
        input: { param: { id: unknown } } & {
          query: { sort?: string; page?: unknown; per_page?: unknown }
        }
        output: ArticleIndex[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/admin/concepts': {
      $get: {
        input: { query: { page?: unknown; per_page?: unknown } }
        output: Concept[]
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: {
          json: {
            concept?: {
              name: string
              description?: string
              parent_id?: number | null
              similarity_threshold?: number
              score?: number
            }
          }
        }
        output: Concept
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/admin/concepts/:id': {
      $get: {
        input: { param: { id: unknown } }
        output: Concept
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { id: unknown } } & {
          json: {
            concept?: {
              name?: string
              description?: string
              parent_id?: number | null
              similarity_threshold?: number
              score?: number
            }
          }
        }
        output: Concept
        outputFormat: 'json'
        status: 200
      }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/api/admin/concepts/:id/trigger_lookback': {
      $post: {
        input: { param: { id: unknown } } & { json: { days: number } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/concepts/search': {
      $get:
        | {
            input: { query: { q: string; per_page?: unknown; threshold?: unknown } }
            output: {
              id?: number
              name?: string
              slug?: string
              description?: string | null
              parent_id?: number | null
              score?: number
              similarity_threshold?: number | null
              created_at?: string
              updated_at?: string
              distance?: number
              similarity?: number
            }[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { q: string; per_page?: unknown; threshold?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { q: string; per_page?: unknown; threshold?: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/api/events': {
      $get: {
        input: {
          query: {
            type_of?: 'live_stream' | 'takeover' | 'other' | 'challenge' | 'meetup' | 'conference'
            scope?: 'top_level'
            members?: string
            parent_event_id?: unknown
            child_event_id?: unknown
          }
        }
        output: Event[]
        outputFormat: 'json'
        status: 200
      }
      $post: { input: { json: EventInput }; output: Event; outputFormat: 'json'; status: 201 }
    }
  } & {
    '/api/events/:id': {
      $get: { input: { param: { id: unknown } }; output: Event; outputFormat: 'json'; status: 200 }
      $patch: {
        input: { param: { id: unknown } } & { json: EventInput }
        output: Event
        outputFormat: 'json'
        status: 200
      }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/api/events/:event_id/memberships': {
      $get: {
        input: { param: { event_id: unknown } }
        output: EventMembershipsResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { event_id: unknown } } & { json: EventMembershipInput }
        output: EventMembership
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/events/:event_id/memberships/:id': {
      $patch: {
        input: { param: { event_id: unknown; id: unknown } } & { json: EventMembershipInput }
        output: EventMembership
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { event_id: unknown; id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/feedback_messages/:id': {
      $patch: {
        input: { param: { id: unknown } } & { json: { feedback_message?: { status: string } } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/follows/tags': {
      $get:
        | { input: {}; output: FollowedTag[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
    }
  } & {
    '/api/followers/users': {
      $get:
        | {
            input: { query: { page?: unknown; per_page?: unknown; sort?: string } }
            output: {
              type_of?: string
              id?: number
              user_id?: number
              name?: string
              path?: string
              profile_image?: string
            }[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { page?: unknown; per_page?: unknown; sort?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/api/follows': {
      $post: {
        input: { json: { user_ids?: number[]; organization_ids?: number[] } }
        output: { outcome?: string }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/health_checks/app': {
      $get: {
        input: { header: { 'health-check-token'?: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/health_checks/database': {
      $get: {
        input: { header: { 'health-check-token'?: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/health_checks/cache': {
      $get: {
        input: { header: { 'health-check-token'?: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/images': {
      $post:
        | { input: { form: { image: File } }; output: ImageUrl; outputFormat: 'json'; status: 201 }
        | { input: { form: { image: File } }; output: {}; outputFormat: string; status: 401 }
        | { input: { form: { image: File } }; output: {}; outputFormat: string; status: 422 }
        | { input: { form: { image: File } }; output: {}; outputFormat: string; status: 429 }
    }
  } & {
    '/api/images/generate': {
      $post:
        | {
            input: {
              json: {
                prompt: string
                aspect_ratio?:
                  | '1:1'
                  | '2:3'
                  | '3:2'
                  | '3:4'
                  | '4:3'
                  | '4:5'
                  | '5:4'
                  | '9:16'
                  | '16:9'
                  | '21:9'
              }
            }
            output: ImageUrl
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                prompt: string
                aspect_ratio?:
                  | '1:1'
                  | '2:3'
                  | '3:2'
                  | '3:4'
                  | '4:3'
                  | '4:5'
                  | '5:4'
                  | '9:16'
                  | '16:9'
                  | '21:9'
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                prompt: string
                aspect_ratio?:
                  | '1:1'
                  | '2:3'
                  | '3:2'
                  | '3:4'
                  | '4:3'
                  | '4:5'
                  | '5:4'
                  | '9:16'
                  | '16:9'
                  | '21:9'
              }
            }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: {
              json: {
                prompt: string
                aspect_ratio?:
                  | '1:1'
                  | '2:3'
                  | '3:2'
                  | '3:4'
                  | '4:3'
                  | '4:5'
                  | '5:4'
                  | '9:16'
                  | '16:9'
                  | '21:9'
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: {
              json: {
                prompt: string
                aspect_ratio?:
                  | '1:1'
                  | '2:3'
                  | '3:2'
                  | '3:4'
                  | '4:3'
                  | '4:5'
                  | '5:4'
                  | '9:16'
                  | '16:9'
                  | '21:9'
              }
            }
            output: {}
            outputFormat: string
            status: 503
          }
    }
  } & {
    '/api/instance': { $get: { input: {}; output: {}; outputFormat: string; status: 200 } }
  } & {
    '/api/v1/openapi.json': {
      $get: {
        input: {}
        output: {
          openapi: string
          info: { [key: string]: unknown }
          paths: { [key: string]: unknown }
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/organizations/:organization_id/article_analytics': {
      $get:
        | {
            input: { param: { organization_id: unknown } } & {
              query: { page?: unknown; per_page?: unknown; start?: string; end?: string }
            }
            output: {
              id: number
              title: string
              path: string
              url: string
              user_id: number
              organization_id: number
              published_at: string
              updated_at: string
              page_views_count: number
              public_reactions_count: number
              comments_count: number
              daily?: {
                date: string
                page_views: number
                comments: number
                reactions: {
                  total: number
                  like: number
                  readinglist: number
                  unicorn: number
                  exploding_head: number
                  raised_hands: number
                  fire: number
                }
              }[]
            }[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: unknown } } & {
              query: { page?: unknown; per_page?: unknown; start?: string; end?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { organization_id: unknown } } & {
              query: { page?: unknown; per_page?: unknown; start?: string; end?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { organization_id: unknown } } & {
              query: { page?: unknown; per_page?: unknown; start?: string; end?: string }
            }
            output: { error: string; status: number }
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/organizations/:organization_id/article_reactions': {
      $get:
        | {
            input: { param: { organization_id: unknown } } & {
              query: { article_id?: unknown; since?: string; page?: unknown; per_page?: unknown }
            }
            output: {
              article_id: number
              category: string
              created_at: string
              user: {
                user_id: number
                username: string
                name: string
                github_username: string | null
                twitter_username: string | null
              }
            }[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: unknown } } & {
              query: { article_id?: unknown; since?: string; page?: unknown; per_page?: unknown }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { organization_id: unknown } } & {
              query: { article_id?: unknown; since?: string; page?: unknown; per_page?: unknown }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { organization_id: unknown } } & {
              query: { article_id?: unknown; since?: string; page?: unknown; per_page?: unknown }
            }
            output: {}
            outputFormat: string
            status: 422
          }
    }
  } & {
    '/api/organizations/:username': {
      $get:
        | {
            input: { param: { username: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { username: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/organizations/:organization_id_or_username/users': {
      $get:
        | {
            input: { param: { organization_id_or_username: string } } & {
              query: { page?: unknown; per_page?: unknown }
            }
            output: User[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id_or_username: string } } & {
              query: { page?: unknown; per_page?: unknown }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/api/organizations/:organization_id_or_username/listings': {
      $get:
        | {
            input: { param: { organization_id_or_username: string } }
            output: { [key: string]: unknown }[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id_or_username: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/api/organizations/:organization_id_or_username/articles': {
      $get:
        | {
            input: { param: { organization_id_or_username: string } } & {
              query: { page?: unknown; per_page?: unknown }
            }
            output: ArticleIndex[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id_or_username: string } } & {
              query: { page?: unknown; per_page?: unknown }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/api/organizations': {
      $get: {
        input: { query: { page?: unknown; per_page?: unknown } }
        output: Organization[]
        outputFormat: 'json'
        status: 200
      }
      $post:
        | { input: { json: Organization }; output: {}; outputFormat: string; status: 201 }
        | { input: { json: Organization }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: Organization }; output: {}; outputFormat: string; status: 422 }
    }
  } & {
    '/api/organizations/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
      $put:
        | {
            input: { param: { id: unknown } } & { json: Organization }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { json: Organization }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { json: Organization }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { id: unknown } } & { json: Organization }
            output: {}
            outputFormat: string
            status: 422
          }
      $delete:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
    }
  } & {
    '/api/pages': {
      $get:
        | {
            input: { query: { organization_id?: unknown; event_id?: unknown; kind?: 'embed' } }
            output: Page[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { organization_id?: unknown; event_id?: unknown; kind?: 'embed' } }
            output: {}
            outputFormat: string
            status: 401
          }
      $post:
        | {
            input: {
              json: {
                title?: string
                slug?: string
                description?: string
                body_markdown?: string
                body_html?: string
                slug_suffix?: string
                body_json?: string
                is_top_level_path?: boolean
                organization_id?: bigint
                event_id?: bigint
                position?: number
                show_in_navigation?: boolean
                template?:
                  | 'contained'
                  | 'full_within_layout'
                  | 'nav_bar_included'
                  | 'json'
                  | 'css'
                  | 'txt'
                  | 'embed_html'
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              json: {
                title?: string
                slug?: string
                description?: string
                body_markdown?: string
                body_html?: string
                slug_suffix?: string
                body_json?: string
                is_top_level_path?: boolean
                organization_id?: bigint
                event_id?: bigint
                position?: number
                show_in_navigation?: boolean
                template?:
                  | 'contained'
                  | 'full_within_layout'
                  | 'nav_bar_included'
                  | 'json'
                  | 'css'
                  | 'txt'
                  | 'embed_html'
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                title?: string
                slug?: string
                description?: string
                body_markdown?: string
                body_html?: string
                slug_suffix?: string
                body_json?: string
                is_top_level_path?: boolean
                organization_id?: bigint
                event_id?: bigint
                position?: number
                show_in_navigation?: boolean
                template?:
                  | 'contained'
                  | 'full_within_layout'
                  | 'nav_bar_included'
                  | 'json'
                  | 'css'
                  | 'txt'
                  | 'embed_html'
              }
            }
            output: {}
            outputFormat: string
            status: 422
          }
    }
  } & {
    '/api/pages/:id': {
      $get: { input: { param: { id: unknown } }; output: Page; outputFormat: 'json'; status: 200 }
      $put:
        | {
            input: { param: { id: unknown } } & { json: Page }
            output: Page
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { json: Page }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { json: Page }
            output: {}
            outputFormat: string
            status: 422
          }
      $delete:
        | { input: { param: { id: unknown } }; output: Page; outputFormat: 'json'; status: 200 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 422 }
    }
  } & {
    '/api/pages/preview': {
      $post:
        | {
            input: {
              json: {
                body_markdown?: string
                body_html?: string | null
                organization_id?: bigint | null
              }
            }
            output: { processed_html?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                body_markdown?: string
                body_html?: string | null
                organization_id?: bigint | null
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                body_markdown?: string
                body_html?: string | null
                organization_id?: bigint | null
              }
            }
            output: {}
            outputFormat: string
            status: 422
          }
    }
  } & {
    '/api/podcast_episodes': {
      $get:
        | {
            input: { query: { page?: unknown; per_page?: unknown; username?: string } }
            output: PodcastEpisodeIndex[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { page?: unknown; per_page?: unknown; username?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/api/profile_images/:username': {
      $get:
        | {
            input: { param: { username: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { username: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/reactions/toggle': {
      $post:
        | {
            input: {
              query: {
                category: 'like' | 'unicorn' | 'exploding_head' | 'raised_hands' | 'fire'
                reactable_id: unknown
                reactable_type: 'Comment' | 'Article' | 'User'
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              query: {
                category: 'like' | 'unicorn' | 'exploding_head' | 'raised_hands' | 'fire'
                reactable_id: unknown
                reactable_type: 'Comment' | 'Article' | 'User'
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/api/reactions': {
      $post:
        | {
            input: {
              query: {
                category: 'like' | 'unicorn' | 'exploding_head' | 'raised_hands' | 'fire'
                reactable_id: unknown
                reactable_type: 'Comment' | 'Article' | 'User'
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              query: {
                category: 'like' | 'unicorn' | 'exploding_head' | 'raised_hands' | 'fire'
                reactable_id: unknown
                reactable_type: 'Comment' | 'Article' | 'User'
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/api/readinglist': {
      $get:
        | {
            input: { query: { page?: unknown; per_page?: unknown } }
            output: ArticleIndex[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { page?: unknown; per_page?: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/api/recommended_articles_lists': {
      $get: {
        input: { query: { page?: unknown; search?: string } }
        output: RecommendedArticlesList[]
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: {
          json: {
            name?: string
            placement_area: string
            expires_at?: string
            user_id: number
            article_ids?: number[]
          }
        }
        output: RecommendedArticlesList
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/recommended_articles_lists/:id': {
      $get: {
        input: { param: { id: unknown } }
        output: RecommendedArticlesList
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { id: unknown } } & {
          json: {
            name?: string
            placement_area?: string
            expires_at?: string
            user_id?: number
            article_ids?: number[]
          }
        }
        output: RecommendedArticlesList
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/related_articles': {
      $get:
        | {
            input: {
              query: {
                organization_id: unknown
                mode?: 'keyword' | 'hybrid'
                q: string
                sort?: 'recent' | 'relevance'
                start?: string
                end?: string
                page?: unknown
                per_page?: unknown
              }
            }
            output: (ArticleIndex & {
              discovery_match: ('keyword' | 'semantic')[]
              discovery_rank?: number
            })[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                organization_id: unknown
                mode?: 'keyword' | 'hybrid'
                q: string
                sort?: 'recent' | 'relevance'
                start?: string
                end?: string
                page?: unknown
                per_page?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                organization_id: unknown
                mode?: 'keyword' | 'hybrid'
                q: string
                sort?: 'recent' | 'relevance'
                start?: string
                end?: string
                page?: unknown
                per_page?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: {
              query: {
                organization_id: unknown
                mode?: 'keyword' | 'hybrid'
                q: string
                sort?: 'recent' | 'relevance'
                start?: string
                end?: string
                page?: unknown
                per_page?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 422
          }
    }
  } & {
    '/api/admin/request_redirects': {
      $get: {
        input: { query: { page?: unknown; per_page?: unknown } }
        output: RequestRedirect[]
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: {
          json: {
            request_redirect?: {
              original_url: string
              destination_url: string
              request_domain: string
            }
          }
        }
        output: RequestRedirect
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/admin/request_redirects/:id': {
      $get: {
        input: { param: { id: unknown } }
        output: RequestRedirect
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { id: unknown } } & {
          json: {
            request_redirect?: {
              original_url?: string
              destination_url?: string
              request_domain?: string
            }
          }
        }
        output: RequestRedirect
        outputFormat: 'json'
        status: 200
      }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/api/subforems': { $get: { input: {}; output: Subforem[]; outputFormat: 'json'; status: 200 } }
  } & {
    '/api/surveys': {
      $get:
        | {
            input: { query: { page?: unknown; per_page?: unknown; active?: string } }
            output: Survey[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { page?: unknown; per_page?: unknown; active?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
      $post:
        | {
            input: { json: SurveyInput }
            output: SurveyWithPolls
            outputFormat: 'json'
            status: 201
          }
        | { input: { json: SurveyInput }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: SurveyInput }; output: {}; outputFormat: string; status: 422 }
    }
  } & {
    '/api/surveys/:id_or_slug': {
      $get:
        | {
            input: { param: { id_or_slug: string } }
            output: SurveyWithPolls
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id_or_slug: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id_or_slug: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $patch:
        | {
            input: { param: { id_or_slug: string } } & { json: SurveyInput }
            output: SurveyWithPolls
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id_or_slug: string } } & { json: SurveyInput }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id_or_slug: string } } & { json: SurveyInput }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { id_or_slug: string } } & { json: SurveyInput }
            output: {}
            outputFormat: string
            status: 422
          }
      $delete:
        | {
            input: { param: { id_or_slug: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id_or_slug: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id_or_slug: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { id_or_slug: string } }
            output: {}
            outputFormat: string
            status: 422
          }
    }
  } & {
    '/api/surveys/:id_or_slug/poll_votes': {
      $get:
        | {
            input: { param: { id_or_slug: string } } & {
              query: { per_page?: unknown; after?: unknown }
            }
            output: PollVote[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id_or_slug: string } } & {
              query: { per_page?: unknown; after?: unknown }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id_or_slug: string } } & {
              query: { per_page?: unknown; after?: unknown }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/api/surveys/:id_or_slug/poll_text_responses': {
      $get:
        | {
            input: { param: { id_or_slug: string } } & {
              query: { per_page?: unknown; after?: unknown }
            }
            output: PollTextResponse[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id_or_slug: string } } & {
              query: { per_page?: unknown; after?: unknown }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id_or_slug: string } } & {
              query: { per_page?: unknown; after?: unknown }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/api/tags': {
      $get: {
        input: { query: { page?: unknown; per_page?: unknown; name?: string } }
        output: Tag[]
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: {
              json: {
                name: string
                pretty_name?: string | null
                short_summary?: string | null
                wiki_body_markdown?: string | null
                supported?: boolean
                bg_color_hex?: string | null
                text_color_hex?: string | null
                context_note_instructions?: string | null
              }
            }
            output: ExtendedTag
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                name: string
                pretty_name?: string | null
                short_summary?: string | null
                wiki_body_markdown?: string | null
                supported?: boolean
                bg_color_hex?: string | null
                text_color_hex?: string | null
                context_note_instructions?: string | null
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                name: string
                pretty_name?: string | null
                short_summary?: string | null
                wiki_body_markdown?: string | null
                supported?: boolean
                bg_color_hex?: string | null
                text_color_hex?: string | null
                context_note_instructions?: string | null
              }
            }
            output: { error: string; status: number; id?: number }
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/tags/supported': { $get: { input: {}; output: Tag[]; outputFormat: 'json'; status: 200 } }
  } & {
    '/api/tags/:id': {
      $put:
        | {
            input: { param: { id: unknown } } & {
              json: {
                pretty_name?: string | null
                short_summary?: string | null
                wiki_body_markdown?: string | null
                supported?: boolean
                bg_color_hex?: string | null
                text_color_hex?: string | null
                context_note_instructions?: string | null
              }
            }
            output: ExtendedTag
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                pretty_name?: string | null
                short_summary?: string | null
                wiki_body_markdown?: string | null
                supported?: boolean
                bg_color_hex?: string | null
                text_color_hex?: string | null
                context_note_instructions?: string | null
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                pretty_name?: string | null
                short_summary?: string | null
                wiki_body_markdown?: string | null
                supported?: boolean
                bg_color_hex?: string | null
                text_color_hex?: string | null
                context_note_instructions?: string | null
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                pretty_name?: string | null
                short_summary?: string | null
                wiki_body_markdown?: string | null
                supported?: boolean
                bg_color_hex?: string | null
                text_color_hex?: string | null
                context_note_instructions?: string | null
              }
            }
            output: {}
            outputFormat: string
            status: 422
          }
    }
  } & {
    '/api/tags/:id/moderators': {
      $post:
        | {
            input: { param: { id: unknown } } & { json: { user_id?: bigint; username?: string } }
            output: { tag_id: bigint; tag_name: string; user_id: bigint; username: string }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & { json: { user_id?: bigint; username?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { json: { user_id?: bigint; username?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { id: unknown } } & { json: { user_id?: bigint; username?: string } }
            output: {}
            outputFormat: string
            status: 422
          }
      $delete:
        | {
            input: { param: { id: unknown } } & { json: { user_id?: bigint; username?: string } }
            output: { tag_id: bigint; tag_name: string; user_id: bigint; username: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { json: { user_id?: bigint; username?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { json: { user_id?: bigint; username?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { id: unknown } } & { json: { user_id?: bigint; username?: string } }
            output: {}
            outputFormat: string
            status: 422
          }
    }
  } & {
    '/api/trends': {
      $get: {
        input: { query: { page?: unknown; per_page?: unknown } }
        output: Trend[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/trends/:id_or_slug': {
      $get:
        | {
            input: { param: { id_or_slug: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id_or_slug: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/api/trends/:trend_id_or_slug/articles': {
      $get:
        | {
            input: { param: { trend_id_or_slug: string } } & {
              query: { page?: unknown; per_page?: unknown }
            }
            output: ArticleIndex[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { trend_id_or_slug: string } } & {
              query: { page?: unknown; per_page?: unknown }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/api/users/:id/suspend': {
      $put:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/users/:id/limited': {
      $put:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
      $delete:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/users/:id/spam': {
      $put:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
      $delete:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/users/:id/trusted': {
      $put:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
      $delete:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/users/:id/base_subscriber': {
      $put:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
      $delete:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/users/me': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 503 }
    }
  } & {
    '/api/users/:id': {
      $get: {
        input: { param: { id: string } }
        output: { [key: string]: unknown }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/users/search': {
      $get: {
        input: { query: { email: string } }
        output: ExtendedUser
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/users/:id/unpublish': {
      $put: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/api/admin/users': {
      $post: { input: { json: UserInviteParam }; output: {}; outputFormat: string; status: 200 }
      $get: {
        input: { query: { page?: unknown; per_page?: unknown; email?: string; username?: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/admin/users/:id': {
      $get: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
      $patch: {
        input: { param: { id: unknown } } & {
          json: {
            name?: string
            username?: string
            summary?: string
            location?: string
            website_url?: string
          }
        }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/admin/users/:id/email': {
      $put: {
        input: { param: { id: unknown } } & { json: { email: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/admin/users/:id/status': {
      $put: {
        input: { param: { id: unknown } } & { json: { status: string; note?: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/admin/users/:id/notification_settings': {
      $put: {
        input: { param: { id: unknown } } & {
          json: {
            notification_setting: {
              email_newsletter?: boolean
              email_digest_periodic?: boolean
              email_comment_notifications?: boolean
              email_follower_notifications?: boolean
              email_mention_notifications?: boolean
              email_unread_notifications?: boolean
              email_badge_notifications?: boolean
            }
          }
        }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/admin/users/:id/merge': {
      $post: {
        input: { param: { id: unknown } } & { json: { merge_user_id: number } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/admin/users/:user_id/notes': {
      $get: {
        input: { param: { user_id: unknown } }
        output: {}
        outputFormat: string
        status: 200
      }
      $post: {
        input: { param: { user_id: unknown } } & { json: { content: string; reason?: string } }
        output: {}
        outputFormat: string
        status: 201
      }
    }
  } & {
    '/api/admin/users/:user_id/identities': {
      $get: {
        input: { param: { user_id: unknown } }
        output: {}
        outputFormat: string
        status: 200
      }
      $post: {
        input: { param: { user_id: unknown } } & {
          json: { provider: string; uid: string; username?: string }
        }
        output: {}
        outputFormat: string
        status: 201
      }
    }
  } & {
    '/api/admin/users/:user_id/identities/:id': {
      $delete: {
        input: { param: { user_id: unknown; id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/admin/users/identities/bulk': {
      $post: {
        input: { json: { provider: string; identities: { user_id: number; uid: string }[] } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/videos': {
      $get: {
        input: { query: { page?: unknown; per_page?: unknown } }
        output: VideoArticle[]
        outputFormat: 'json'
        status: 200
      }
    }
  },
  '/'
>
export default routes
