import { createRoute, z } from '@hono/zod-openapi'

const ImageUrlSchema = z
  .object({ url: z.url() })
  .openapi({
    description:
      "An image hosted by this Forem, usable in body_markdown or as an article's main_image",
    required: ['url'],
  })
  .openapi('ImageUrl')

const ArticleFlareTagSchema = z
  .object({
    name: z.string().exactOptional(),
    bg_color_hex: z
      .string()
      .nullable()
      .exactOptional()
      .openapi({ description: 'Background color (hexadecimal)' }),
    text_color_hex: z
      .string()
      .nullable()
      .exactOptional()
      .openapi({ description: 'Text color (hexadecimal)' }),
  })
  .openapi({ description: 'Flare tag of the article', required: [] })
  .openapi('ArticleFlareTag')

const SharedUserSchema = z
  .object({
    name: z.string().exactOptional(),
    username: z.string().exactOptional(),
    twitter_username: z.string().nullable().exactOptional(),
    github_username: z.string().nullable().exactOptional(),
    website_url: z.url().nullable().exactOptional(),
    profile_image: z.string().exactOptional().openapi({ description: 'Profile image (640x640)' }),
    profile_image_90: z.string().exactOptional().openapi({ description: 'Profile image (90x90)' }),
  })
  .openapi({ description: 'The resource creator', required: [] })
  .openapi('SharedUser')

const SharedOrganizationSchema = z
  .object({
    name: z.string().exactOptional(),
    username: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    profile_image: z.url().exactOptional().openapi({ description: 'Profile image (640x640)' }),
    profile_image_90: z.url().exactOptional().openapi({ description: 'Profile image (90x90)' }),
  })
  .openapi({ description: 'The organization the resource belongs to', required: [] })
  .openapi('SharedOrganization')

const ArticleIndexSchema = z
  .object({
    type_of: z.string(),
    id: z.int32(),
    title: z.string(),
    description: z.string(),
    cover_image: z.url().nullable(),
    readable_publish_date: z.string(),
    social_image: z.url(),
    tag_list: z.array(z.string()),
    tags: z.string(),
    slug: z.string(),
    path: z.string(),
    url: z.url(),
    canonical_url: z.url(),
    positive_reactions_count: z.int32(),
    public_reactions_count: z.int32(),
    created_at: z.iso.datetime({ offset: true }),
    edited_at: z.iso.datetime({ offset: true }).nullable(),
    crossposted_at: z.iso.datetime({ offset: true }).nullable(),
    published_at: z.iso.datetime({ offset: true }),
    last_comment_at: z.iso.datetime({ offset: true }),
    published_timestamp: z.iso
      .datetime({ offset: true })
      .openapi({ description: 'Crossposting or published date time' }),
    reading_time_minutes: z.int32().openapi({ description: 'Reading time, in minutes' }),
    ai_disclosure_level: z
      .enum(['not_disclosed', 'no_ai', 'some_ai', 'fully_autonomous'])
      .exactOptional()
      .openapi({ description: 'Level of AI tooling usage disclosure' }),
    ai_disclosure_label: z
      .string()
      .exactOptional()
      .openapi({ description: 'Human-readable label of AI disclosure' }),
    user: SharedUserSchema,
    flare_tag: ArticleFlareTagSchema.exactOptional(),
    organization: SharedOrganizationSchema.exactOptional(),
  })
  .openapi({
    description: 'Representation of an article or post returned in a list',
    required: [
      'type_of',
      'id',
      'title',
      'description',
      'cover_image',
      'readable_publish_date',
      'social_image',
      'tag_list',
      'tags',
      'slug',
      'path',
      'url',
      'canonical_url',
      'comments_count',
      'positive_reactions_count',
      'public_reactions_count',
      'created_at',
      'edited_at',
      'crossposted_at',
      'published_at',
      'last_comment_at',
      'published_timestamp',
      'user',
      'reading_time_minutes',
    ],
  })
  .openapi('ArticleIndex')

const VideoArticleSchema = z
  .object({
    type_of: z.string().exactOptional(),
    id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({ type: 'integer', format: 'int64' }),
    path: z.string().exactOptional(),
    cloudinary_video_url: z.string().exactOptional(),
    title: z.string().exactOptional(),
    user_id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({ type: 'integer', format: 'int64' }),
    video_duration_in_minutes: z.string().exactOptional(),
    video_source_url: z.string().exactOptional(),
    user: z
      .object({ name: z.string().exactOptional() })
      .exactOptional()
      .openapi({ description: 'Author of the article', required: [] }),
  })
  .openapi({ description: 'Representation of an Article with video', required: [] })
  .openapi('VideoArticle')

const ArticleSchema = z
  .object({
    article: z
      .object({
        title: z.string().exactOptional(),
        body_markdown: z.string().exactOptional(),
        published: z.boolean().default(false).exactOptional(),
        series: z.string().nullable().exactOptional(),
        main_image: z.string().nullable().exactOptional(),
        canonical_url: z.string().nullable().exactOptional(),
        description: z.string().exactOptional(),
        tags: z
          .array(z.string())
          .exactOptional()
          .openapi({ description: 'Up to 4 tags, as an array of strings' }),
        organization_id: z.int().nullable().exactOptional(),
        ai_disclosure_level: z
          .enum(['not_disclosed', 'no_ai', 'some_ai', 'fully_autonomous'])
          .exactOptional()
          .openapi({ description: 'Level of AI tooling usage disclosure' }),
      })
      .exactOptional()
      .openapi({ required: [] }),
  })
  .openapi({ description: 'Representation of an Article to be created/updated', required: [] })
  .openapi('Article')

const OrganizationSchema = z
  .object({
    type_of: z.string().exactOptional(),
    username: z.string().exactOptional(),
    name: z.string().exactOptional(),
    summary: z.string().exactOptional(),
    twitter_username: z.string().exactOptional(),
    github_username: z.string().exactOptional(),
    url: z.string().exactOptional(),
    location: z.string().exactOptional(),
    joined_at: z.string().exactOptional(),
    tech_stack: z.string().exactOptional(),
    tag_line: z.string().nullable().exactOptional(),
    story: z.string().nullable().exactOptional(),
  })
  .openapi({ description: 'Representation of an Organization', required: [] })
  .openapi('Organization')

const FollowedTagSchema = z
  .object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64', description: 'Tag id' }),
    name: z.string(),
    points: z.float32(),
  })
  .openapi({ description: 'Representation of a followed tag', required: ['id', 'name', 'points'] })
  .openapi('FollowedTag')

const TagSchema = z
  .object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({ type: 'integer', format: 'int64', description: 'Tag id' }),
    name: z.string().exactOptional(),
    bg_color_hex: z.string().nullable().exactOptional(),
    text_color_hex: z.string().nullable().exactOptional(),
    short_summary: z.string().nullable().exactOptional(),
  })
  .openapi({ description: 'Representation of a tag', required: [] })
  .openapi('Tag')

const ExtendedTagSchema = z
  .object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64', description: 'Tag id' }),
    name: z.string(),
    pretty_name: z.string().nullable(),
    short_summary: z.string().nullable(),
    supported: z.boolean(),
    wiki_body_markdown: z.string().nullable(),
    context_note_instructions: z.string().nullable(),
    bg_color_hex: z.string().nullable(),
    text_color_hex: z.string().nullable(),
  })
  .openapi({
    description: 'Representation of a tag with its editable fields, returned when a tag is updated',
    required: [
      'id',
      'name',
      'pretty_name',
      'short_summary',
      'supported',
      'wiki_body_markdown',
      'context_note_instructions',
      'bg_color_hex',
      'text_color_hex',
    ],
  })
  .openapi('ExtendedTag')

const PageSchema = z
  .object({
    title: z.string().openapi({ description: 'Title of the page' }),
    slug: z
      .string()
      .openapi({ description: 'Used to link to this page in URLs, must be unique and URL-safe' }),
    description: z
      .string()
      .openapi({ description: 'For internal use, helps similar pages from one another' }),
    body_markdown: z
      .string()
      .nullable()
      .exactOptional()
      .openapi({ description: 'The text (in markdown) of the ad (required)' }),
    body_json: z
      .string()
      .nullable()
      .exactOptional()
      .openapi({ description: 'For JSON pages, the JSON body' }),
    body_html: z
      .string()
      .nullable()
      .exactOptional()
      .openapi({
        description: 'Raw HTML. For embed_html organization pages, the sandboxed HTML document',
      }),
    is_top_level_path: z
      .boolean()
      .exactOptional()
      .openapi({
        description:
          "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
      }),
    social_image: z.looseObject({}).nullable().exactOptional(),
    organization_id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .nullable()
      .exactOptional()
      .openapi({
        type: ['integer', 'null'],
        format: 'int64',
        description: 'The ID of the organization the page belongs to, if any',
      }),
    event_id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .nullable()
      .exactOptional()
      .openapi({
        type: ['integer', 'null'],
        format: 'int64',
        description: 'The ID of the event the page belongs to, if any',
      }),
    position: z
      .int32()
      .exactOptional()
      .openapi({ description: 'Display order position for organization pages' }),
    show_in_navigation: z
      .boolean()
      .default(true)
      .exactOptional()
      .openapi({
        description:
          'Whether the page appears in organization tabs. Defaults to true. Only non-Showcase organization pages can set false. Hidden pages remain public at their URL and through the API.',
      }),
    template: z
      .enum([
        'contained',
        'full_within_layout',
        'nav_bar_included',
        'json',
        'css',
        'txt',
        'embed_html',
      ])
      .default('contained')
      .openapi({ description: 'Controls what kind of layout the page is rendered in' }),
  })
  .openapi({
    description: 'Representation of a page object',
    required: ['title', 'slug', 'description', 'template'],
  })
  .openapi('Page')

const SharedPodcastSchema = z
  .object({
    title: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    image_url: z.url().exactOptional().openapi({ description: 'Podcast image url' }),
  })
  .openapi({ description: 'The podcast that the resource belongs to', required: [] })
  .openapi('SharedPodcast')

const PodcastEpisodeIndexSchema = z
  .object({
    type_of: z.string(),
    id: z.int32(),
    class_name: z.string(),
    path: z.string(),
    title: z.string(),
    image_url: z.url().openapi({ description: 'Podcast episode image url or podcast image url' }),
    podcast: SharedPodcastSchema,
  })
  .openapi({
    description: 'Representation of a podcast episode returned in a list',
    required: ['type_of', 'class_name', 'id', 'path', 'title', 'image_url', 'podcast'],
  })
  .openapi('PodcastEpisodeIndex')

const ProfileImageSchema = z
  .object({
    type_of: z.string().exactOptional().openapi({ description: 'Return profile_image' }),
    image_of: z
      .string()
      .exactOptional()
      .openapi({
        description: 'Determines the type of the profile image owner (user or organization)',
      }),
    profile_image: z.string().exactOptional().openapi({ description: 'Profile image (640x640)' }),
    profile_image_90: z.string().exactOptional().openapi({ description: 'Profile image (90x90)' }),
  })
  .openapi({ description: 'A profile image object', required: [] })
  .openapi('ProfileImage')

const UserSchema = z
  .object({
    type_of: z.string().exactOptional(),
    id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({ type: 'integer', format: 'int64' }),
    username: z.string().exactOptional(),
    name: z.string().exactOptional(),
    summary: z.string().nullable().exactOptional(),
    twitter_username: z.string().exactOptional(),
    github_username: z.string().exactOptional(),
    website_url: z.string().nullable().exactOptional(),
    location: z.string().nullable().exactOptional(),
    joined_at: z.string().exactOptional(),
    profile_image: z.string().exactOptional(),
  })
  .openapi({ description: 'The representation of a user returned in a list', required: [] })
  .openapi('User')

const ExtendedUserSchema = z
  .object({
    type_of: z.string().exactOptional(),
    id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({ type: 'integer', format: 'int64' }),
    username: z.string().exactOptional(),
    name: z.string().exactOptional(),
    summary: z.string().nullable().exactOptional(),
    twitter_username: z.string().exactOptional(),
    github_username: z.string().exactOptional(),
    email: z
      .string()
      .nullable()
      .exactOptional()
      .openapi({
        description:
          'Email (requires authentication and if user allows displaying email on their profile) or nil',
      }),
    website_url: z.string().nullable().exactOptional(),
    location: z.string().nullable().exactOptional(),
    joined_at: z.string().exactOptional(),
    profile_image: z.string().exactOptional(),
    badge_ids: z
      .array(z.int())
      .exactOptional()
      .openapi({ description: 'ids of the badges awarded to the user' }),
  })
  .openapi({ description: 'The representation of a user', required: [] })
  .openapi('ExtendedUser')

const MyUserSchema = z
  .object({
    type_of: z.string().exactOptional(),
    id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({ type: 'integer', format: 'int64' }),
    username: z.string().exactOptional(),
    name: z.string().exactOptional(),
    summary: z.string().nullable().exactOptional(),
    twitter_username: z.string().exactOptional(),
    github_username: z.string().exactOptional(),
    email: z
      .string()
      .nullable()
      .exactOptional()
      .openapi({
        description:
          "Authenticated user's own email address, always returned regardless of display_email_on_profile setting",
      }),
    website_url: z.string().nullable().exactOptional(),
    location: z.string().nullable().exactOptional(),
    joined_at: z.string().exactOptional(),
    profile_image: z.string().exactOptional(),
    badge_ids: z
      .array(z.int())
      .exactOptional()
      .openapi({ description: 'ids of the badges awarded to the user' }),
    followers_count: z.int().exactOptional(),
  })
  .openapi({
    description: 'The representation of a user when accessed by themselves',
    required: [],
  })
  .openapi('MyUser')

const CommentSchema = z
  .object({
    type_of: z.string().exactOptional(),
    id_code: z.string().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    image_url: z.url().exactOptional().openapi({ description: 'Podcast image url' }),
    ai_disclosure_level: z
      .enum(['not_disclosed', 'no_ai', 'some_ai', 'fully_autonomous'])
      .exactOptional()
      .openapi({ description: 'Level of AI tooling usage disclosure' }),
    ai_disclosure_label: z
      .string()
      .exactOptional()
      .openapi({ description: 'Human-readable label of AI disclosure' }),
  })
  .openapi({ description: 'A Comment on an Article or Podcast Episode', required: [] })
  .openapi('Comment')

const UserInviteParamSchema = z
  .object({ email: z.string().exactOptional(), name: z.string().nullable().exactOptional() })
  .openapi({ description: 'User invite parameters', required: [] })
  .openapi('UserInviteParam')

const BillboardSchema = z
  .object({
    id: z.int().exactOptional().openapi({ description: 'The ID of the Billboard' }),
    name: z
      .string()
      .openapi({ description: 'For internal use, helps distinguish ads from one another' }),
    body_markdown: z
      .string()
      .openapi({ description: 'The text (in markdown) of the ad (required)' }),
    approved: z
      .boolean()
      .exactOptional()
      .openapi({ description: 'Ad must be both published and approved to be in rotation' }),
    published: z
      .boolean()
      .exactOptional()
      .openapi({ description: 'Ad must be both published and approved to be in rotation' }),
    expires_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .exactOptional()
      .openapi({
        description:
          'Timestamp when the billboard expires. After this time, the billboard will automatically be marked as not approved.',
      }),
    organization_id: z
      .int()
      .nullable()
      .exactOptional()
      .openapi({ description: 'Identifies the organization to which the ad belongs' }),
    creator_id: z
      .int()
      .nullable()
      .exactOptional()
      .openapi({ description: 'Identifies the user who created the ad.' }),
    placement_area: z
      .enum([
        'sidebar_left',
        'sidebar_left_2',
        'sidebar_right',
        'sidebar_right_second',
        'sidebar_right_third',
        'feed_first',
        'feed_second',
        'feed_third',
        'home_hero',
        'footer',
        'page_fixed_bottom',
        'post_fixed_bottom',
        'post_body_bottom',
        'post_body_bottom_secondary',
        'post_sidebar',
        'post_sidebar_secondary',
        'post_comments',
        'post_comments_secondary',
        'post_comments_mid',
        'digest_first',
        'digest_second',
        'external_feed',
        'agent_post',
        'agent_page',
      ])
      .openapi({ description: 'Identifies which area of site layout the ad can appear in' }),
    tag_list: z
      .string()
      .exactOptional()
      .openapi({ description: 'Tags on which this ad can be displayed (blank is all/any tags)' }),
    exclude_article_ids: z
      .string()
      .nullable()
      .exactOptional()
      .openapi({
        description:
          'Articles this ad should *not* appear on (blank means no articles are disallowed, and this ad can appear next to any/all articles). Comma-separated list of integer Article IDs',
      }),
    audience_segment_id: z
      .int()
      .exactOptional()
      .openapi({
        description: 'Specifies a specific audience segment who will see this billboard',
      }),
    audience_segment_type: z
      .enum([
        'manual',
        'trusted',
        'posted',
        'no_posts_yet',
        'dark_theme',
        'light_theme',
        'no_experience',
        'experience1',
        'experience2',
        'experience3',
        'experience4',
        'experience5',
      ])
      .exactOptional()
      .openapi({
        description:
          'Specifies a group of users who will see this billboard (must match audience_segment_id if both provided)',
      }),
    target_geolocations: z
      .array(z.string())
      .exactOptional()
      .openapi({
        description:
          'Locations to show this billboard in (blank means it will be shown in all locations). Specified as a comma-separated list or array of ISO 3166-2 country and optionally region codes)',
      }),
    display_to: z
      .enum(['all', 'logged_in', 'logged_out'])
      .default('all')
      .exactOptional()
      .openapi({ description: 'Potentially limits visitors to whom the ad is visible' }),
    render_mode: z
      .enum(['forem_markdown', 'raw'])
      .default('forem_markdown')
      .exactOptional()
      .openapi({
        description: 'Controls whether body_markdown is rendered as Forem Markdown or raw HTML',
      }),
    isolate_content: z
      .boolean()
      .default(false)
      .exactOptional()
      .openapi({
        description:
          'When true for raw billboards, wraps content in an open Shadow DOM and scoped JS sandbox',
      }),
    type_of: z
      .enum(['in_house', 'community', 'external'])
      .default('in_house')
      .exactOptional()
      .openapi({
        description:
          "Types of the billboards:\nin_house (created by admins),\ncommunity (created by an entity, appears on entity's content),\nexternal ( created by an entity, or a non-entity, can appear everywhere)\n",
      }),
  })
  .openapi({
    description: 'Billboard, aka Widget, ex. Display Ad',
    required: ['name', 'body_markdown', 'placement_area'],
  })
  .openapi('Billboard')

const BillboardCampaignSchema = z
  .object({
    id: z.int().exactOptional().openapi({ description: 'The ID of the BillboardCampaign' }),
    name: z.string().openapi({ description: 'The campaign name (required)' }),
    organization_id: z
      .int()
      .nullable()
      .exactOptional()
      .openapi({ description: 'Optional organization that owns the campaign' }),
    expires_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .exactOptional()
      .openapi({
        description: 'Timestamp when the campaign expires and its billboards are taken down',
      }),
    max_impressions_count: z
      .int()
      .exactOptional()
      .openapi({
        description: "Total impression cap across the campaign's billboards (0 means no cap)",
      }),
    max_clicks_count: z
      .int()
      .exactOptional()
      .openapi({
        description: "Total click cap across the campaign's billboards (0 means no cap)",
      }),
    ideal_daily_impressions: z
      .int()
      .exactOptional()
      .openapi({
        description:
          'Target daily impressions for automated 10-minute titration (0 disables pacing)',
      }),
    delivery_throttle_rate: z
      .number()
      .exactOptional()
      .openapi({
        description:
          'Current automated pass-through delivery rate (0.0 to 1.0) managed by the titration worker',
      }),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .openapi({
    description:
      'Groups billboards that share delivery caps, an end date, and ideal daily impression pacing',
    required: ['name'],
  })
  .openapi('BillboardCampaign')

const SegmentSchema = z
  .object({
    id: z.int().exactOptional().openapi({ description: 'The ID of the segment' }),
    type_of: z
      .literal('manual')
      .default('manual')
      .exactOptional()
      .openapi({ description: 'Marks the segment as manually managed (other types are internal)' }),
    user_count: z
      .int()
      .exactOptional()
      .openapi({ description: 'The current number of users in the segment' }),
  })
  .openapi({ description: 'A manually managed audience segment', required: [] })
  .openapi('Segment')

const SegmentUserIdsSchema = z
  .object({ user_ids: z.array(z.int()).max(10000).exactOptional() })
  .openapi({ required: [] })
  .openapi('SegmentUserIds')

const AgentSessionIndexSchema = z
  .object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64' }),
    slug: z.string(),
    title: z.string(),
    tool_name: z
      .string()
      .openapi({ description: 'Tool that produced the session (e.g. claude_code, codex)' }),
    total_messages: z.int32(),
    published: z.boolean(),
    created_at: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    url: z.url(),
  })
  .openapi({
    description: 'Representation of an agent session returned in a list or after creation',
    required: [
      'id',
      'slug',
      'title',
      'tool_name',
      'total_messages',
      'published',
      'created_at',
      'url',
    ],
  })
  .openapi('AgentSessionIndex')

const AgentSessionShowSchema = z
  .object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64' }),
    slug: z.string(),
    title: z.string(),
    tool_name: z
      .string()
      .openapi({ description: 'Tool that produced the session (e.g. claude_code, codex)' }),
    total_messages: z.int32(),
    curated_count: z
      .int32()
      .openapi({ description: 'Number of curated messages selected for display' }),
    published: z.boolean(),
    metadata: z
      .looseObject({})
      .nullable()
      .exactOptional()
      .openapi({ description: 'Session metadata (tool-specific)' }),
    messages: z
      .array(z.looseObject({}))
      .openapi({ description: 'All normalized messages in the session' }),
    slices: z
      .array(z.looseObject({}))
      .openapi({ description: 'Named slices grouping message ranges' }),
    created_at: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }),
    url: z.url(),
  })
  .openapi({
    description: 'Full representation of an agent session including messages and curation data',
    required: [
      'id',
      'slug',
      'title',
      'tool_name',
      'total_messages',
      'curated_count',
      'published',
      'messages',
      'slices',
      'created_at',
      'updated_at',
      'url',
    ],
  })
  .openapi('AgentSessionShow')

const PollOptionSchema = z
  .object({
    type_of: z.literal('poll_option').openapi({ description: 'Resource discriminator' }),
    id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64' }),
    markdown: z.string().nullable().openapi({ description: 'Option text in markdown' }),
    processed_html: z.string().nullable().openapi({ description: 'Option text rendered as HTML' }),
    position: z.int32().openapi({ description: 'Display order within the poll' }),
    poll_votes_count: z.int32().openapi({ description: 'Number of votes for this option' }),
    supplementary_text: z
      .string()
      .nullable()
      .exactOptional()
      .openapi({ description: 'Additional descriptive text for the option' }),
  })
  .openapi({
    description: 'A single option within a poll',
    required: ['type_of', 'id', 'markdown', 'processed_html', 'position', 'poll_votes_count'],
  })
  .openapi('PollOption')

const PollSchema = z
  .object({
    type_of: z.literal('poll').openapi({ description: 'Resource discriminator' }),
    id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64' }),
    prompt_markdown: z.string().nullable().openapi({ description: 'Question text in markdown' }),
    prompt_html: z.string().nullable().openapi({ description: 'Question text rendered as HTML' }),
    poll_type_of: z
      .enum(['single_choice', 'multiple_choice', 'scale', 'text_input'])
      .openapi({
        description: 'Poll question type: single_choice, multiple_choice, scale, or text_input',
      }),
    position: z.int32().openapi({ description: 'Display order within the survey' }),
    poll_votes_count: z
      .int32()
      .openapi({ description: 'Total number of votes across all options' }),
    poll_skips_count: z.int32().openapi({ description: 'Number of users who skipped this poll' }),
    poll_options_count: z.int32().openapi({ description: 'Number of options in this poll' }),
    scale_min: z
      .int32()
      .nullable()
      .exactOptional()
      .openapi({ description: 'Minimum value for scale polls' }),
    scale_max: z
      .int32()
      .nullable()
      .exactOptional()
      .openapi({ description: 'Maximum value for scale polls' }),
    created_at: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }),
    poll_options: z
      .array(PollOptionSchema)
      .openapi({ description: 'The available options for this poll' }),
  })
  .openapi({
    description: 'A poll (question) belonging to a survey or article',
    required: [
      'type_of',
      'id',
      'prompt_markdown',
      'prompt_html',
      'poll_type_of',
      'position',
      'poll_votes_count',
      'poll_skips_count',
      'poll_options_count',
      'created_at',
      'updated_at',
      'poll_options',
    ],
  })
  .openapi('Poll')

const SurveySchema = z
  .object({
    type_of: z.literal('survey').openapi({ description: 'Resource discriminator' }),
    id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64' }),
    title: z.string(),
    slug: z.string(),
    survey_type_of: z
      .enum(['community_pulse', 'industry', 'fun', 'beta_testing'])
      .openapi({ description: 'Survey category' }),
    active: z
      .boolean()
      .nullable()
      .exactOptional()
      .openapi({ description: 'Whether the survey is currently active' }),
    display_title: z.boolean().openapi({ description: 'Whether to show the title to respondents' }),
    allow_resubmission: z
      .boolean()
      .openapi({ description: 'Whether users can submit multiple times' }),
    daily_email_distributions: z
      .int32()
      .exactOptional()
      .openapi({ description: 'Daily email distributions count' }),
    extra_email_context_paragraph: z
      .string()
      .nullable()
      .exactOptional()
      .openapi({ description: 'Optional context paragraph for emails' }),
    target_response_count: z
      .int32()
      .exactOptional()
      .openapi({ description: 'Target response count' }),
    target_completion_date: z.iso
      .datetime({ offset: true })
      .nullable()
      .exactOptional()
      .openapi({ description: 'Target completion date in the future' }),
    created_at: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .openapi({
    description: 'Representation of a survey',
    required: [
      'type_of',
      'id',
      'title',
      'slug',
      'survey_type_of',
      'display_title',
      'allow_resubmission',
      'created_at',
      'updated_at',
    ],
  })
  .openapi('Survey')

const SurveyWithPollsSchema = SurveySchema.and(
  z
    .object({
      polls: z
        .array(PollSchema)
        .openapi({ description: 'All polls in the survey, ordered by position' }),
    })
    .openapi({ required: ['polls'] }),
)
  .openapi({ description: 'Representation of a survey including its polls and poll options' })
  .openapi('SurveyWithPolls')

const SurveyInputSchema = z
  .object({
    survey: z
      .object({
        title: z.string().exactOptional().openapi({ description: 'Title of the survey' }),
        survey_type_of: z
          .enum(['community_pulse', 'industry', 'fun', 'beta_testing'])
          .exactOptional()
          .openapi({ description: 'Survey category' }),
        type_of: z
          .enum(['community_pulse', 'industry', 'fun', 'beta_testing'])
          .exactOptional()
          .openapi({ description: 'Survey category (alias of survey_type_of)' }),
        active: z
          .boolean()
          .exactOptional()
          .openapi({ description: 'Whether the survey is active' }),
        display_title: z
          .boolean()
          .exactOptional()
          .openapi({ description: 'Whether to show the title to respondents' }),
        allow_resubmission: z
          .boolean()
          .exactOptional()
          .openapi({ description: 'Whether users can submit multiple times' }),
        daily_email_distributions: z
          .int32()
          .exactOptional()
          .openapi({ description: 'Daily email distributions count' }),
        extra_email_context_paragraph: z
          .string()
          .nullable()
          .exactOptional()
          .openapi({ description: 'Optional context paragraph for emails' }),
        target_response_count: z
          .int32()
          .exactOptional()
          .openapi({ description: 'Target response count' }),
        target_completion_date: z.iso
          .datetime({ offset: true })
          .nullable()
          .exactOptional()
          .openapi({ description: 'Target completion date in the future' }),
        polls: z
          .array(
            z
              .object({
                id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'number' && Number.isSafeInteger(val)
                        ? BigInt(val)
                        : typeof val === 'string' && /^-?\d+$/.test(val)
                          ? BigInt(val)
                          : val,
                    z.int64(),
                  )
                  .exactOptional()
                  .openapi({
                    type: 'integer',
                    format: 'int64',
                    description: 'ID of the poll to update, omit for new polls',
                  }),
                prompt_markdown: z
                  .string()
                  .exactOptional()
                  .openapi({ description: 'Question text in markdown' }),
                poll_type_of: z
                  .enum(['single_choice', 'multiple_choice', 'scale', 'text_input'])
                  .exactOptional()
                  .openapi({ description: 'Poll type' }),
                type_of: z
                  .enum(['single_choice', 'multiple_choice', 'scale', 'text_input'])
                  .exactOptional()
                  .openapi({ description: 'Poll type (alias of poll_type_of)' }),
                position: z
                  .int32()
                  .exactOptional()
                  .openapi({ description: 'Display order within survey' }),
                scale_min: z
                  .int32()
                  .exactOptional()
                  .openapi({ description: 'Minimum value for scale polls' }),
                scale_max: z
                  .int32()
                  .exactOptional()
                  .openapi({ description: 'Maximum value for scale polls' }),
                _destroy: z
                  .boolean()
                  .exactOptional()
                  .openapi({ description: 'Set to true to destroy this poll' }),
                poll_options: z
                  .array(
                    z
                      .object({
                        id: z
                          .preprocess(
                            (val) =>
                              typeof val === 'number' && Number.isSafeInteger(val)
                                ? BigInt(val)
                                : typeof val === 'string' && /^-?\d+$/.test(val)
                                  ? BigInt(val)
                                  : val,
                            z.int64(),
                          )
                          .exactOptional()
                          .openapi({
                            type: 'integer',
                            format: 'int64',
                            description: 'ID of the option to update, omit for new options',
                          }),
                        markdown: z
                          .string()
                          .exactOptional()
                          .openapi({ description: 'Option markdown text' }),
                        supplementary_text: z
                          .string()
                          .exactOptional()
                          .openapi({ description: 'Optional supplementary text' }),
                        position: z
                          .int32()
                          .exactOptional()
                          .openapi({ description: 'Display order within poll' }),
                        _destroy: z
                          .boolean()
                          .exactOptional()
                          .openapi({ description: 'Set to true to destroy this option' }),
                      })
                      .openapi({ required: [] }),
                  )
                  .exactOptional(),
              })
              .openapi({ required: [] }),
          )
          .exactOptional(),
      })
      .openapi({ required: [] }),
  })
  .openapi({ description: 'Parameters for creating or updating a survey', required: ['survey'] })
  .openapi('SurveyInput')

const PollVoteSchema = z
  .object({
    type_of: z.literal('poll_vote').openapi({ description: 'Resource discriminator' }),
    id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64' }),
    poll_id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64' }),
    poll_option_id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64' }),
    user_id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64' }),
    user_email: z.email(),
    session_start: z.int32(),
    created_at: z.iso.datetime({ offset: true }),
  })
  .openapi({
    description: 'Representation of a single poll vote cast by a user',
    required: [
      'type_of',
      'id',
      'poll_id',
      'poll_option_id',
      'user_id',
      'user_email',
      'session_start',
      'created_at',
    ],
  })
  .openapi('PollVote')

const PollTextResponseSchema = z
  .object({
    type_of: z.literal('poll_text_response').openapi({ description: 'Resource discriminator' }),
    id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64' }),
    poll_id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64' }),
    user_id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64' }),
    user_email: z.email(),
    text_content: z.string(),
    session_start: z.int32(),
    created_at: z.iso.datetime({ offset: true }),
  })
  .openapi({
    description: 'Representation of a free-text response to a text-input poll',
    required: [
      'type_of',
      'id',
      'poll_id',
      'user_id',
      'user_email',
      'text_content',
      'session_start',
      'created_at',
    ],
  })
  .openapi('PollTextResponse')

const TrendSchema = z
  .object({
    type_of: z.string(),
    id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64' }),
    name: z.string(),
    slug: z.string(),
    description: z.string().nullable().exactOptional(),
    key_questions: z.array(z.string()),
    score: z.float32(),
    articles_count: z.int32(),
    cover_image: z.url().nullable().exactOptional(),
    first_observed_at: z.iso.datetime({ offset: true }),
    last_observed_at: z.iso.datetime({ offset: true }),
    created_at: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .openapi({
    description: 'Representation of a trend',
    required: [
      'type_of',
      'id',
      'name',
      'slug',
      'key_questions',
      'score',
      'articles_count',
      'first_observed_at',
      'last_observed_at',
      'created_at',
      'updated_at',
    ],
  })
  .openapi('Trend')

const ConceptDailyMetricSchema = z
  .object({
    date: z.iso.date(),
    articles_count: z.int(),
    comments_count: z.int(),
    page_views: z.int(),
    reactions_count: z.int(),
    popularity_score: z.float32(),
  })
  .openapi({
    description: 'Representation of daily metrics for a concept',
    required: [
      'date',
      'articles_count',
      'comments_count',
      'page_views',
      'reactions_count',
      'popularity_score',
    ],
  })
  .openapi('ConceptDailyMetric')

const ConceptSchema = z
  .object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64' }),
    name: z.string(),
    slug: z.string(),
    description: z.string().nullable().exactOptional(),
    parent_id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .nullable()
      .exactOptional()
      .openapi({ type: ['integer', 'null'], format: 'int64' }),
    score: z.float32().exactOptional(),
    similarity_threshold: z.float32().nullable().exactOptional(),
    created_at: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }),
    daily_metrics: z.array(ConceptDailyMetricSchema).exactOptional(),
    top_articles: z
      .array(
        z
          .object({
            id: z
              .preprocess(
                (val) =>
                  typeof val === 'number' && Number.isSafeInteger(val)
                    ? BigInt(val)
                    : typeof val === 'string' && /^-?\d+$/.test(val)
                      ? BigInt(val)
                      : val,
                z.int64(),
              )
              .exactOptional()
              .openapi({ type: 'integer', format: 'int64' }),
            title: z.string().exactOptional(),
            slug: z.string().exactOptional(),
            score: z.float32().exactOptional(),
            published_at: z.iso.datetime({ offset: true }).exactOptional(),
          })
          .openapi({ required: [] }),
      )
      .exactOptional(),
  })
  .openapi({
    description: 'Representation of a concept',
    required: ['id', 'name', 'slug', 'created_at', 'updated_at'],
  })
  .openapi('Concept')

const RequestRedirectSchema = z
  .object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64' }),
    original_url: z.string(),
    destination_url: z.string(),
    request_domain: z.string(),
    created_at: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .openapi({
    description: 'Representation of a request redirect',
    required: [
      'id',
      'original_url',
      'destination_url',
      'request_domain',
      'created_at',
      'updated_at',
    ],
  })
  .openapi('RequestRedirect')

const BadgeSchema = z
  .object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64' }),
    title: z.string(),
    slug: z.string(),
    description: z.string(),
    badge_image: z
      .object({ url: z.string().exactOptional() })
      .nullable()
      .exactOptional()
      .openapi({ required: [] }),
    credits_awarded: z.int().exactOptional(),
    allow_multiple_awards: z.boolean().exactOptional(),
    created_at: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .openapi({
    description: 'Representation of a badge',
    required: ['id', 'title', 'slug', 'description', 'created_at', 'updated_at'],
  })
  .openapi('Badge')

const BadgeAchievementSchema = z
  .object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64' }),
    user_id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64' }),
    badge_id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64' }),
    rewarding_context_message_markdown: z.string().nullable().exactOptional(),
    include_default_description: z.boolean().exactOptional(),
    metadata: z
      .looseObject({})
      .exactOptional()
      .openapi({ description: 'Key/value data supplied for context' }),
    created_at: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .openapi({
    description: 'Representation of a badge achievement',
    required: ['id', 'user_id', 'badge_id', 'created_at', 'updated_at'],
  })
  .openapi('BadgeAchievement')

const RecommendedArticlesListSchema = z
  .object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64' }),
    name: z.string(),
    placement_area: z.string(),
    expires_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    user_id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64' }),
    article_ids: z.array(z.int()),
    created_at: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .openapi({
    description: 'Representation of a recommended articles list',
    required: [
      'id',
      'name',
      'placement_area',
      'user_id',
      'article_ids',
      'created_at',
      'updated_at',
    ],
  })
  .openapi('RecommendedArticlesList')

const SubforemSchema = z
  .object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64' }),
    domain: z.string(),
    root: z.boolean(),
    name: z.string(),
    description: z.string(),
    logo_image_url: z.string(),
    cover_image_url: z.string(),
  })
  .openapi({
    description: 'Representation of a subforem',
    required: ['id', 'domain', 'root', 'name', 'description', 'logo_image_url', 'cover_image_url'],
  })
  .openapi('Subforem')

const EventSummarySchema = z
  .object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64' }),
    membership_id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({ type: 'integer', format: 'int64' }),
    title: z.string(),
    event_name_slug: z.string(),
    event_variation_slug: z.string(),
    path: z.string(),
    description: z.string().nullable().exactOptional(),
    type_of: z.enum(['live_stream', 'takeover', 'other', 'challenge', 'meetup', 'conference']),
    start_time: z.iso.datetime({ offset: true }),
    end_time: z.iso.datetime({ offset: true }),
    published: z.boolean(),
    primary_stream_url: z.string().nullable().exactOptional(),
    bg_color_hex: z.string().nullable().exactOptional(),
    cover_image_url: z.string().nullable().exactOptional(),
    banner_image_url: z.string().nullable().exactOptional(),
    status: z.enum(['live', 'upcoming', 'ended']),
    position: z.int().exactOptional(),
    role: z.string().nullable().exactOptional(),
    featured: z.boolean().exactOptional(),
  })
  .openapi({
    description: 'Compact event summary with hierarchy membership metadata',
    required: [
      'id',
      'title',
      'event_name_slug',
      'event_variation_slug',
      'path',
      'type_of',
      'start_time',
      'end_time',
      'published',
      'status',
    ],
  })
  .openapi('EventSummary')

const EventScheduleSummarySchema = z
  .object({
    hero_state: z.enum(['live', 'upcoming', 'past', 'empty']),
    hero_sub_event: EventSummarySchema.nullable().exactOptional(),
    live_count: z.int(),
    upcoming_count: z.int(),
    past_count: z.int(),
    total_count: z.int(),
  })
  .openapi({
    description: 'Live and upcoming sub-event schedule summary for a parent event',
    required: ['hero_state', 'live_count', 'upcoming_count', 'past_count', 'total_count'],
  })
  .openapi('EventScheduleSummary')

const EventMembershipSchema = z
  .object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64' }),
    parent_event_id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64' }),
    child_event_id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64' }),
    position: z.int(),
    role: z.string().nullable().exactOptional(),
    featured: z.boolean(),
    created_at: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }),
    child_event: z
      .object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'number' && Number.isSafeInteger(val)
                ? BigInt(val)
                : typeof val === 'string' && /^-?\d+$/.test(val)
                  ? BigInt(val)
                  : val,
            z.int64(),
          )
          .exactOptional()
          .openapi({ type: 'integer', format: 'int64' }),
        title: z.string().exactOptional(),
        event_name_slug: z.string().exactOptional(),
        event_variation_slug: z.string().exactOptional(),
        path: z.string().exactOptional(),
        description: z.string().nullable().exactOptional(),
        type_of: z
          .enum(['live_stream', 'takeover', 'other', 'challenge', 'meetup', 'conference'])
          .exactOptional(),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        published: z.boolean().exactOptional(),
        primary_stream_url: z.string().nullable().exactOptional(),
        bg_color_hex: z.string().nullable().exactOptional(),
        cover_image_url: z.string().nullable().exactOptional(),
        banner_image_url: z.string().nullable().exactOptional(),
        status: z.enum(['live', 'upcoming', 'ended']).exactOptional(),
      })
      .nullable()
      .exactOptional()
      .openapi({ required: [] }),
  })
  .openapi({
    description: 'Many-to-many parent/child relationship between two events',
    required: [
      'id',
      'parent_event_id',
      'child_event_id',
      'position',
      'featured',
      'created_at',
      'updated_at',
    ],
  })
  .openapi('EventMembership')

const EventMembershipInputSchema = z
  .object({
    event_membership: z
      .object({
        child_event_id: z
          .preprocess(
            (val) =>
              typeof val === 'number' && Number.isSafeInteger(val)
                ? BigInt(val)
                : typeof val === 'string' && /^-?\d+$/.test(val)
                  ? BigInt(val)
                  : val,
            z.int64(),
          )
          .exactOptional()
          .openapi({ type: 'integer', format: 'int64' }),
        position: z
          .int()
          .exactOptional()
          .openapi({
            description:
              'Ordering index within the parent event. On POST, omitting position appends after existing sub-events; on PATCH, omitting position preserves the existing order.',
          }),
        role: z.string().max(64).nullable().exactOptional(),
        featured: z.boolean().default(false).exactOptional(),
      })
      .openapi({ required: [] }),
  })
  .openapi({
    description: 'Parameters to attach or update a sub-event membership',
    required: ['event_membership'],
  })
  .openapi('EventMembershipInput')

const EventMembershipsResponseSchema = z
  .object({
    event_id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64' }),
    hero_state: z.enum(['live', 'upcoming', 'past', 'empty']),
    hero_sub_event: EventSummarySchema.nullable().exactOptional(),
    live_sub_events: z.array(EventSummarySchema),
    upcoming_sub_events: z.array(EventSummarySchema),
    past_sub_events: z.array(EventSummarySchema),
    sub_events: z.array(EventSummarySchema),
    parent_events: z.array(EventSummarySchema),
  })
  .openapi({
    description: 'Full hierarchy and categorized sub-event schedule for an event',
    required: [
      'event_id',
      'hero_state',
      'live_sub_events',
      'upcoming_sub_events',
      'past_sub_events',
      'sub_events',
      'parent_events',
    ],
  })
  .openapi('EventMembershipsResponse')

const EventSchema = z
  .object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64' }),
    title: z.string(),
    event_name_slug: z.string(),
    event_variation_slug: z.string(),
    description: z.string().nullable().exactOptional(),
    full_details: z
      .string()
      .nullable()
      .exactOptional()
      .openapi({
        description: 'Full text dump of all event details, intended for agent and API consumption.',
      }),
    type_of: z.enum(['live_stream', 'takeover', 'other', 'challenge', 'meetup', 'conference']),
    start_time: z.iso.datetime({ offset: true }),
    end_time: z.iso.datetime({ offset: true }),
    published: z.boolean(),
    elevated: z.boolean().exactOptional(),
    priority_elevation: z.boolean().exactOptional(),
    allow_articles: z.boolean().exactOptional(),
    primary_stream_url: z.string().nullable().exactOptional(),
    bg_color_hex: z.string().nullable().exactOptional(),
    banner_image_url: z
      .string()
      .nullable()
      .exactOptional()
      .openapi({ description: 'Wide page banner image URL (1600x320, 5:1).' }),
    social_image_url: z
      .string()
      .nullable()
      .exactOptional()
      .openapi({
        description: 'Social sharing (og:image) and event card image URL (1200x630, 1.91:1).',
      }),
    broadcast_config: z
      .enum(['no_broadcast', 'tagged_broadcast', 'global_broadcast'])
      .exactOptional(),
    broadcast_ended_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    user_id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .nullable()
      .exactOptional()
      .openapi({ type: ['integer', 'null'], format: 'int64' }),
    organization_id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .nullable()
      .exactOptional()
      .openapi({ type: ['integer', 'null'], format: 'int64' }),
    page_id: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .nullable()
      .exactOptional()
      .openapi({ type: ['integer', 'null'], format: 'int64' }),
    data: z.looseObject({}).nullable().exactOptional(),
    tags_array: z.array(z.string()).exactOptional(),
    cached_tag_list: z.string().nullable().exactOptional(),
    parent_event_ids: z
      .array(
        z
          .preprocess(
            (val) =>
              typeof val === 'number' && Number.isSafeInteger(val)
                ? BigInt(val)
                : typeof val === 'string' && /^-?\d+$/.test(val)
                  ? BigInt(val)
                  : val,
            z.int64(),
          )
          .openapi({ type: 'integer', format: 'int64' }),
      )
      .exactOptional(),
    sub_event_ids: z
      .array(
        z
          .preprocess(
            (val) =>
              typeof val === 'number' && Number.isSafeInteger(val)
                ? BigInt(val)
                : typeof val === 'string' && /^-?\d+$/.test(val)
                  ? BigInt(val)
                  : val,
            z.int64(),
          )
          .openapi({ type: 'integer', format: 'int64' }),
      )
      .exactOptional(),
    parent_events: z.array(EventSummarySchema).exactOptional(),
    sub_events: z.array(EventSummarySchema).exactOptional(),
    schedule: EventScheduleSummarySchema.exactOptional(),
    created_at: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .openapi({
    description: 'Representation of an event',
    required: [
      'id',
      'title',
      'event_name_slug',
      'event_variation_slug',
      'type_of',
      'start_time',
      'end_time',
      'published',
      'created_at',
      'updated_at',
    ],
  })
  .openapi('Event')

const EventInputSchema = z
  .object({
    event: z
      .object({
        title: z.string(),
        event_name_slug: z.string(),
        event_variation_slug: z.string(),
        description: z.string().nullable().exactOptional(),
        body_markdown: z.string().nullable().exactOptional(),
        full_details: z
          .string()
          .nullable()
          .exactOptional()
          .openapi({ description: 'Full text dump of all event details.' }),
        primary_stream_url: z.string().nullable().exactOptional(),
        published: z.boolean().default(false).exactOptional(),
        elevated: z.boolean().default(false).exactOptional(),
        priority_elevation: z
          .boolean()
          .default(false)
          .exactOptional()
          .openapi({
            description:
              'Prioritize this event first (chronologically) in the elevated homepage sidebar section. Setting this to true also marks the event as elevated.',
          }),
        allow_articles: z.boolean().default(false).exactOptional(),
        bg_color_hex: z.string().nullable().exactOptional(),
        start_time: z.iso.datetime({ offset: true }),
        end_time: z.iso.datetime({ offset: true }),
        type_of: z
          .enum(['live_stream', 'takeover', 'other', 'challenge', 'meetup', 'conference'])
          .exactOptional(),
        organization_id: z.int().nullable().exactOptional(),
        cover_image: z
          .file()
          .nullable()
          .exactOptional()
          .openapi({
            type: ['string', 'null'],
            format: 'binary',
            description:
              'Social sharing (og:image) and event card image upload (1200x630, 1.91:1; multipart/form-data).',
          }),
        banner_image: z
          .file()
          .nullable()
          .exactOptional()
          .openapi({
            type: ['string', 'null'],
            format: 'binary',
            description: 'Wide page banner image upload (1600x320, 5:1; multipart/form-data).',
          }),
        tag_list: z.string().nullable().exactOptional(),
        parent_event_ids: z
          .array(
            z
              .preprocess(
                (val) =>
                  typeof val === 'number' && Number.isSafeInteger(val)
                    ? BigInt(val)
                    : typeof val === 'string' && /^-?\d+$/.test(val)
                      ? BigInt(val)
                      : val,
                z.int64(),
              )
              .openapi({ type: 'integer', format: 'int64' }),
          )
          .exactOptional(),
        sub_event_ids: z
          .array(
            z
              .preprocess(
                (val) =>
                  typeof val === 'number' && Number.isSafeInteger(val)
                    ? BigInt(val)
                    : typeof val === 'string' && /^-?\d+$/.test(val)
                      ? BigInt(val)
                      : val,
                z.int64(),
              )
              .openapi({ type: 'integer', format: 'int64' }),
          )
          .exactOptional(),
        sub_event_memberships: z
          .array(
            z
              .object({
                child_event_id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'number' && Number.isSafeInteger(val)
                        ? BigInt(val)
                        : typeof val === 'string' && /^-?\d+$/.test(val)
                          ? BigInt(val)
                          : val,
                    z.int64(),
                  )
                  .openapi({ type: 'integer', format: 'int64' }),
                position: z.int().exactOptional(),
                role: z.string().nullable().exactOptional(),
                featured: z.boolean().exactOptional(),
              })
              .openapi({ required: ['child_event_id'] }),
          )
          .exactOptional(),
        data: z.looseObject({}).nullable().exactOptional(),
      })
      .openapi({
        required: ['title', 'event_name_slug', 'event_variation_slug', 'start_time', 'end_time'],
      }),
  })
  .openapi({ description: 'Representation of an Event to be created/updated', required: ['event'] })
  .openapi('EventInput')

const PageParamParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' &&
      /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
      (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
        ? Number(val)
        : val,
    z.int32().min(1),
  )
  .default(1)
  .exactOptional()
  .openapi({
    param: {
      in: 'query',
      name: 'page',
      required: false,
      description: 'Pagination page',
      schema: { type: 'integer', format: 'int32', minimum: 1, default: 1 },
    },
  })

const PerPageParam10to1000ParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' &&
      /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
      (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
        ? Number(val)
        : val,
    z.int32().min(1).max(1000),
  )
  .default(10)
  .exactOptional()
  .openapi({
    param: {
      in: 'query',
      name: 'per_page',
      required: false,
      description:
        'Page size (the number of items to return per page). The default maximum value can be overridden by "API_PER_PAGE_MAX" environment variable.',
      schema: { type: 'integer', format: 'int32', minimum: 1, maximum: 1000, default: 10 },
    },
  })

const PerPageParam24to1000ParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' &&
      /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
      (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
        ? Number(val)
        : val,
    z.int32().min(1).max(1000),
  )
  .default(24)
  .exactOptional()
  .openapi({
    param: {
      in: 'query',
      name: 'per_page',
      required: false,
      description:
        'Page size (the number of items to return per page). The default maximum value can be overridden by "API_PER_PAGE_MAX" environment variable.',
      schema: { type: 'integer', format: 'int32', minimum: 1, maximum: 1000, default: 24 },
    },
  })

const PerPageParam30to1000ParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' &&
      /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
      (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
        ? Number(val)
        : val,
    z.int32().min(1).max(1000),
  )
  .default(30)
  .exactOptional()
  .openapi({
    param: {
      in: 'query',
      name: 'per_page',
      required: false,
      description:
        'Page size (the number of items to return per page). The default maximum value can be overridden by "API_PER_PAGE_MAX" environment variable.',
      schema: { type: 'integer', format: 'int32', minimum: 1, maximum: 1000, default: 30 },
    },
  })

const PerPageParam30to100ParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' &&
      /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
      (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
        ? Number(val)
        : val,
    z.int32().min(1).max(100),
  )
  .default(30)
  .exactOptional()
  .openapi({
    param: {
      in: 'query',
      name: 'per_page',
      required: false,
      description:
        'Page size (the number of items to return per page). The default maximum value can be overridden by "API_PER_PAGE_MAX" environment variable.',
      schema: { type: 'integer', format: 'int32', minimum: 1, maximum: 100, default: 30 },
    },
  })

const PerPageParam80to1000ParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' &&
      /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
      (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
        ? Number(val)
        : val,
    z.int32().min(1).max(1000),
  )
  .default(80)
  .exactOptional()
  .openapi({
    param: {
      in: 'query',
      name: 'per_page',
      required: false,
      description:
        'Page size (the number of items to return per page). The default maximum value can be overridden by "API_PER_PAGE_MAX" environment variable.',
      schema: { type: 'integer', format: 'int32', minimum: 1, maximum: 1000, default: 80 },
    },
  })

const ListingCategoryParamParamsSchema = z
  .string()
  .exactOptional()
  .openapi({
    param: {
      name: 'category',
      in: 'query',
      description:
        'Using this parameter will return listings belonging to the\n              requested category.',
      schema: { type: 'string' },
      example: 'cfp',
      required: false,
    },
  })

const ApiKeySecurityScheme = {
  type: 'apiKey',
  name: 'api-key',
  in: 'header',
  description:
    'API Key authentication.\n\nAuthentication for some endpoints, like write operations on the\nArticles API require a DEV API key.\n\nAll authenticated endpoints are CORS disabled, the API key is intended for non-browser scripts.\n\n### Getting an API key\n\nTo obtain one, please follow these steps:\n\n  - visit https://dev.to/settings/extensions\n  - in the "DEV API Keys" section create a new key by adding a\n    description and clicking on "Generate API Key"\n\n    ![obtain a DEV API Key](https://user-images.githubusercontent.com/37842/172718105-bd93664e-76e0-477d-99c4-265dda0b06c5.png)\n\n  - You\'ll see the newly generated key in the same view\n    ![generated DEV API Key](https://user-images.githubusercontent.com/37842/172718151-e7fe26a0-9937-42e8-96c6-333acdab9e49.png)',
}

const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'JWT',
  description:
    'Short-lived RS256 RFC 9068 access token issued by the configured delegation service and verified against its configured JWKS. The issuer authorizes the client and requested operation before minting the token; Forem validates the token and resolves its subject and owner to a local user. An invalid token returns 401; an unavailable trust dependency with no usable cached key returns 503.',
}

export const getApiAgentSessionsRoute = createRoute({
  method: 'get',
  path: '/api/agent_sessions',
  tags: ['agent_sessions'],
  summary: "list the authenticated user's agent sessions",
  description:
    "Retrieve a list of the authenticated user's agent sessions.\n\n### Agent Sessions Overview:\n- Agent sessions represent coding conversation transcripts uploaded from CLI tools (like Claude Code).\n- Used by the developer portal to render interactive walkthroughs or session summaries.\n- Requires authentication.",
  operationId: 'getAgentSessions',
  responses: {
    200: {
      description: 'successful',
      content: { 'application/json': { schema: z.array(AgentSessionIndexSchema) } },
    },
    401: { description: 'unauthorized' },
  },
})

export const postApiAgentSessionsRoute = createRoute({
  method: 'post',
  path: '/api/agent_sessions',
  tags: ['agent_sessions'],
  summary: 'upload a new agent session',
  description:
    'Upload a new agent session.\n\n### S3 Upload Workflow:\n1. Call the S3 presign endpoint to obtain a direct upload URL for the raw session transcript file.\n2. Upload the raw transcript to S3 with a PUT to `presigned_url`, sending exactly the returned `headers`.\n3. Send a POST request to this endpoint with the S3 key (`s3_key`) and the pre-parsed, curated JSON payload (`curated_data`).',
  operationId: 'createAgentSession',
  request: {
    body: {
      description: 'Agent session upload parameters.',
      content: {
        'application/json': {
          schema: z
            .object({
              title: z
                .string()
                .exactOptional()
                .openapi({ description: 'Title for the session (auto-generated if omitted)' }),
              curated_data: z
                .string()
                .openapi({
                  description:
                    'JSON string of curated session data with messages array and metadata.',
                }),
              s3_key: z
                .string()
                .exactOptional()
                .openapi({ description: 'S3 object key from presign endpoint (optional).' }),
              tool_name: z
                .enum([
                  'antigravity_cli',
                  'claude_code',
                  'codex',
                  'gemini_cli',
                  'github_copilot',
                  'opencode',
                  'pi',
                ])
                .exactOptional()
                .openapi({
                  description: 'Tool that produced the session (e.g. claude_code, codex).',
                }),
            })
            .openapi({ required: ['curated_data'] }),
        },
      },
    },
  },
  responses: {
    201: {
      description: 'created',
      content: { 'application/json': { schema: AgentSessionIndexSchema } },
    },
    401: { description: 'unauthorized' },
    422: { description: 'unprocessable' },
  },
})

export const getApiAgentSessionsIdRoute = createRoute({
  method: 'get',
  path: '/api/agent_sessions/{id}',
  tags: ['agent_sessions'],
  summary: 'show details for an agent session',
  description:
    'Retrieve details for a single agent session by unique slug or ID.\n\n### Integration Tip:\n- Returns the complete session structure including parsed message logs, token counts, slices, and tool execution metadata.',
  operationId: 'getAgentSessionById',
  request: {
    params: z.object({
      id: z
        .string()
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'The unique slug or ID of the agent session.',
            schema: { type: 'string' },
            example: 'my-session-abc123',
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'successful',
      content: { 'application/json': { schema: AgentSessionShowSchema } },
    },
    401: { description: 'unauthorized' },
    404: { description: 'not found' },
  },
})

export const postApiAgentSessionsPresignRoute = createRoute({
  method: 'post',
  path: '/api/agent_sessions/presign',
  tags: ['agent_sessions'],
  summary: 'request a presigned URL to upload raw session transcript to S3',
  description:
    'Generate an S3 presigned PUT URL and object key for uploading raw session transcripts directly to S3.\n\n### Upload Rules:\n- Declare the exact size of the file in bytes as `content_length`. The maximum is 10485760 bytes (10MB), the same limit applied to curated session data.\n- PUT the file to `presigned_url` within 15 minutes, sending exactly the returned `headers`. The size is part of the signature, so S3 rejects a body of any other length.\n- Rate limited per user to a configurable number of URLs per configurable window (by default 20 per hour), counted whether or not a session is later created. Exceeding it returns `429` with a `Retry-After` header. Forem admins can change both values, or set the limit to 0 to disable uploads.',
  operationId: 'presignAgentSession',
  request: {
    body: {
      description: 'Size of the file to upload.',
      content: {
        'application/json': {
          schema: z
            .object({
              content_length: z
                .int()
                .min(1)
                .max(10485760)
                .openapi({ description: 'Exact size of the raw transcript in bytes.' }),
            })
            .openapi({ required: ['content_length'] }),
        },
      },
    },
  },
  responses: {
    200: {
      description: 'successful',
      content: {
        'application/json': {
          schema: z
            .object({
              s3_key: z.string(),
              presigned_url: z.string(),
              headers: z
                .object({
                  'Content-Type': z.string(),
                  'Content-Length': z.string(),
                  'x-amz-acl': z.string(),
                })
                .openapi({
                  description:
                    'Headers to send with the PUT to presigned_url. Each is part of the signature.',
                  required: ['Content-Type', 'Content-Length', 'x-amz-acl'],
                }),
            })
            .openapi({ required: ['s3_key', 'presigned_url', 'headers'] }),
        },
      },
    },
    401: { description: 'unauthorized' },
    422: { description: 'missing or too large content_length' },
    429: { description: 'too many requests' },
    503: { description: 'service unavailable' },
  },
})

export const getApiAgentSessionsIdRawUrlRoute = createRoute({
  method: 'get',
  path: '/api/agent_sessions/{id}/raw_url',
  tags: ['agent_sessions'],
  summary: 'request a presigned S3 GET URL to download the raw session transcript',
  description:
    'Retrieve a temporary presigned GET URL to download the original raw transcript file from S3.',
  operationId: 'getAgentSessionRawUrl',
  request: {
    params: z.object({
      id: z
        .string()
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'The unique slug or ID of the agent session.',
            schema: { type: 'string' },
            example: 'my-session-abc123',
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'successful',
      content: {
        'application/json': {
          schema: z.object({ raw_url: z.string() }).openapi({ required: ['raw_url'] }),
        },
      },
    },
    401: { description: 'unauthorized' },
    404: { description: 'not found' },
  },
})

export const getApiAnalyticsTotalsRoute = createRoute({
  method: 'get',
  path: '/api/analytics/totals',
  tags: ['analytics'],
  summary: 'Retrieve analytics totals',
  description:
    "Retrieve aggregated lifetime stats (views, reactions, comments) for articles.\n\n### Scope Control:\n- Specify `article_id` to query a single post's metrics.\n- Specify `organization_id` to retrieve metrics across all articles owned by the target organization.",
  request: {
    query: z.object({
      article_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'article_id',
            in: 'query',
            required: false,
            description: 'Optional ID to limit totals to a single article.',
            schema: { type: 'integer' },
          },
        }),
      organization_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'organization_id',
            in: 'query',
            required: false,
            description: "Optional ID to limit totals to an organization's articles.",
            schema: { type: 'integer' },
          },
        }),
    }),
  },
  responses: { 200: { description: 'successful' } },
})

export const getApiAnalyticsHistoricalRoute = createRoute({
  method: 'get',
  path: '/api/analytics/historical',
  tags: ['analytics'],
  summary: 'Retrieve historical analytics',
  description:
    'Retrieve historical analytics data graphed over a time range.\n\n### Time Range Formats:\n- **start**: Start date (e.g. `2024-01-01`). Required.\n- **end**: End date (e.g. `2024-01-31`). Defaults to current date if omitted.',
  request: {
    query: z.object({
      start: z
        .string()
        .openapi({
          param: {
            name: 'start',
            in: 'query',
            required: true,
            description: 'Start date (YYYY-MM-DD format).',
            schema: { type: 'string' },
            example: '2024-01-01',
          },
        }),
      end: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'end',
            in: 'query',
            required: false,
            description: 'End date (YYYY-MM-DD format).',
            schema: { type: 'string' },
            example: '2024-01-31',
          },
        }),
      article_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'article_id',
            in: 'query',
            required: false,
            description: 'Limit stats to a single article.',
            schema: { type: 'integer' },
          },
        }),
      organization_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'organization_id',
            in: 'query',
            required: false,
            description: "Limit stats to an organization's articles.",
            schema: { type: 'integer' },
          },
        }),
    }),
  },
  responses: { 200: { description: 'successful' } },
})

export const getApiAnalyticsPastDayRoute = createRoute({
  method: 'get',
  path: '/api/analytics/past_day',
  tags: ['analytics'],
  summary: 'Retrieve analytics for the past day',
  description:
    'Retrieve real-time hourly analytics statistics for the last 24 hours. Used for live graphs.',
  request: {
    query: z.object({
      article_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: { name: 'article_id', in: 'query', required: false, schema: { type: 'integer' } },
        }),
      organization_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'organization_id',
            in: 'query',
            required: false,
            schema: { type: 'integer' },
          },
        }),
    }),
  },
  responses: { 200: { description: 'successful' } },
})

export const getApiAnalyticsReferrersRoute = createRoute({
  method: 'get',
  path: '/api/analytics/referrers',
  tags: ['analytics'],
  summary: 'Retrieve referrer analytics',
  description: 'Retrieve traffic referring domains and URL source tracking metrics for articles.',
  request: {
    query: z.object({
      start: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'start',
            in: 'query',
            required: false,
            schema: { type: 'string' },
            example: '2024-01-01',
          },
        }),
      end: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'end',
            in: 'query',
            required: false,
            schema: { type: 'string' },
            example: '2024-01-31',
          },
        }),
      article_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: { name: 'article_id', in: 'query', required: false, schema: { type: 'integer' } },
        }),
      organization_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'organization_id',
            in: 'query',
            required: false,
            schema: { type: 'integer' },
          },
        }),
    }),
  },
  responses: { 200: { description: 'successful' } },
})

export const getApiAnalyticsTopContributorsRoute = createRoute({
  method: 'get',
  path: '/api/analytics/top_contributors',
  tags: ['analytics'],
  summary: 'Retrieve top contributors analytics',
  description: 'Retrieve top organization contributors ordered by article engagement scores.',
  request: {
    query: z.object({
      start: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'start',
            in: 'query',
            required: false,
            schema: { type: 'string' },
            example: '2024-01-01',
          },
        }),
      end: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'end',
            in: 'query',
            required: false,
            schema: { type: 'string' },
            example: '2024-01-31',
          },
        }),
      article_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: { name: 'article_id', in: 'query', required: false, schema: { type: 'integer' } },
        }),
      organization_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'organization_id',
            in: 'query',
            required: false,
            schema: { type: 'integer' },
          },
        }),
    }),
  },
  responses: { 200: { description: 'successful' } },
})

export const getApiAnalyticsFollowerEngagementRoute = createRoute({
  method: 'get',
  path: '/api/analytics/follower_engagement',
  tags: ['analytics'],
  summary: 'Retrieve follower engagement analytics',
  description: 'Retrieve stats detailing new follower growth and engagement over time.',
  request: {
    query: z.object({
      start: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'start',
            in: 'query',
            required: false,
            schema: { type: 'string' },
            example: '2024-01-01',
          },
        }),
      end: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'end',
            in: 'query',
            required: false,
            schema: { type: 'string' },
            example: '2024-01-31',
          },
        }),
    }),
  },
  responses: { 200: { description: 'successful' } },
})

export const getApiAnalyticsDashboardRoute = createRoute({
  method: 'get',
  path: '/api/analytics/dashboard',
  tags: ['analytics'],
  summary: 'Retrieve dashboard analytics bundle',
  description:
    'Retrieve a complete bundled metrics package (totals, history, top posts) for rendering dashboard landing pages.',
  request: {
    query: z.object({
      start: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'start',
            in: 'query',
            required: false,
            schema: { type: 'string' },
            example: '2024-01-01',
          },
        }),
      end: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'end',
            in: 'query',
            required: false,
            schema: { type: 'string' },
            example: '2024-01-31',
          },
        }),
      article_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: { name: 'article_id', in: 'query', required: false, schema: { type: 'integer' } },
        }),
      organization_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'organization_id',
            in: 'query',
            required: false,
            schema: { type: 'integer' },
          },
        }),
    }),
  },
  responses: { 200: { description: 'successful' } },
})

export const getApiAnalyticsHeatmapRoute = createRoute({
  method: 'get',
  path: '/api/analytics/heatmap',
  tags: ['analytics'],
  summary: 'Retrieve heatmap activity',
  description:
    'Retrieve user activity heatmap metrics (commits, posts, reactions) grouped by weekdays and hours.',
  request: {
    query: z.object({
      end: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'end',
            in: 'query',
            required: false,
            schema: { type: 'string' },
            example: '2024-12-31',
          },
        }),
    }),
  },
  responses: { 200: { description: 'successful' } },
})

export const getApiArticlesRoute = createRoute({
  method: 'get',
  path: '/api/articles',
  tags: ['articles'],
  summary: 'Published articles',
  description:
    'This endpoint allows the client to retrieve a list of articles.\n\n"Articles" are all the posts that users create on DEV/Forem that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but are referred to as articles within the code.\n\nBy default it will return featured, published articles ordered by descending popularity.\n\nIt supports pagination, each page will contain `30` articles by default.\n\n### Query Parameter Usage Tips:\n- **Filtering by Tags**:\n  - Use `tag` to filter articles containing a single exact tag (e.g. `tag=discuss`).\n  - Use `tags` to retrieve articles containing *any* of the comma-separated list of tags (e.g. `tags=javascript,css`).\n  - Use `tags_exclude` to filter out articles containing any of the comma-separated list of tags (e.g. `tags_exclude=node,java`).\n- **Filtering by User / Organization**:\n  - Use `username` to retrieve articles belonging to a specific User or Organization. Articles are returned in reverse chronological publication order.\n- **State Options**:\n  - Use `state=fresh` to fetch fresh articles.\n  - Use `state=rising` to fetch rising/trending articles.\n  - Combine `state=all` with `username` to fetch up to `1000` articles (both published and unpublished) from that user/organization in a single page.\n- **Top / Popularity**:\n  - Use `top=N` to return the most popular articles published in the last `N` days (e.g. `top=7` for top articles of the week, `top=30` for top of the month). This parameter can be combined with `tag` to find top articles in a specific niche.\n- **Collections**:\n  - Use `collection_id` to retrieve articles belonging to a specific collection/series, sorted chronologically.\n- **Pagination Limits**:\n  - Unauthenticated requests are limited to `page <= 1000` and a maximum pagination offset (`(page - 1) * per_page`) of `30000`. Provide a valid `api-key` header to paginate deeper.',
  operationId: 'getArticles',
  request: {
    query: z.object({
      page: PageParamParamsSchema,
      per_page: PerPageParam30to1000ParamsSchema,
      tag: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'tag',
            in: 'query',
            required: false,
            description:
              'Using this parameter will retrieve articles that contain the requested tag. Articles\nwill be ordered by descending popularity.This parameter can be used in conjuction with `top`.',
            schema: { type: 'string' },
            example: 'discuss',
          },
        }),
      tags: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'tags',
            in: 'query',
            required: false,
            description:
              'Using this parameter will retrieve articles with any of the comma-separated tags.\nArticles will be ordered by descending popularity.',
            schema: { type: 'string' },
            example: 'javascript, css',
          },
        }),
      tags_exclude: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'tags_exclude',
            in: 'query',
            required: false,
            description:
              'Using this parameter will retrieve articles that do _not_ contain _any_\nof comma-separated tags. Articles will be ordered by descending popularity.',
            schema: { type: 'string' },
            example: 'node, java',
          },
        }),
      username: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'username',
            in: 'query',
            required: false,
            description:
              'Using this parameter will retrieve articles belonging\n            to a User or Organization ordered by descending publication date.\n            If `state=all` the number of items returned will be `1000` instead of the default `30`.\n            This parameter can be used in conjuction with `state`.',
            schema: { type: 'string' },
            example: 'ben',
          },
        }),
      state: z
        .enum(['fresh', 'rising', 'all'])
        .exactOptional()
        .openapi({
          param: {
            name: 'state',
            in: 'query',
            required: false,
            description:
              'Using this parameter will allow the client to check which articles are fresh or rising.\n            If `state=fresh` the server will return fresh articles.\n            If `state=rising` the server will return rising articles.\n            This param can be used in conjuction with `username`, only if set to `all`.',
            schema: { type: 'string', enum: ['fresh', 'rising', 'all'] },
            example: 'fresh',
          },
        }),
      top: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1).max(730),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'top',
            in: 'query',
            required: false,
            description:
              'Using this parameter will allow the client to return the most popular articles\nin the last `N` days (clamped to a maximum of `730` days).\n`top` indicates the number of days since publication of the articles returned.\nThis param can be used in conjuction with `tag`.',
            schema: { type: 'integer', format: 'int32', minimum: 1, maximum: 730 },
            example: 2,
          },
        }),
      collection_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32(),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'collection_id',
            in: 'query',
            required: false,
            description:
              'Adding this will allow the client to return the list of articles\nbelonging to the requested collection, ordered by ascending publication date.',
            schema: { type: 'integer', format: 'int32' },
            example: 99,
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'A List of Articles',
      content: { 'application/json': { schema: z.array(ArticleIndexSchema) } },
    },
  },
  security: [],
})

export const postApiArticlesRoute = createRoute({
  method: 'post',
  path: '/api/articles',
  tags: ['articles'],
  summary: 'Publish article',
  description:
    "This endpoint allows the client to create a new article.\n\n\"Articles\" are all the posts that users create on DEV/Forem that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but are referred to as articles within the code.\n\n### Body Parameter Tips:\n- **title**: A compelling and descriptive title for the article.\n- **body_markdown**: The main text of the article in Markdown format. You can use standard Markdown as well as Forem-specific Liquid tags (e.g., `{% embed ... %}`). You can also include YAML front matter at the very beginning of the markdown to specify metadata such as tags, series, and cover image.\n- **published**: Set to `true` to immediately publish the article and make it visible in feeds. Set to `false` (default) to save it as a draft.\n- **tags**: An array of up to 4 tag strings, e.g. `['ruby', 'rails']`. Tags help categorize your post and improve discoverability.\n- **series**: Group articles together by specifying a series name. If the series does not exist, it will be created.\n- **main_image**: Absolute URL of the cover image for the article. Use `POST /api/images` to upload an image, or `POST /api/images/generate` to generate one, and get back a URL to use here or in `body_markdown`.\n- **canonical_url**: If this post was originally published elsewhere, specify the canonical URL to maintain SEO integrity.\n- **description**: A short summary of the article used for previews and SEO meta description.\n- **ai_disclosure_level**: AI tooling usage disclosure (`not_disclosed`, `no_ai`, `some_ai`, `fully_autonomous`). Omitting it records `not_disclosed`; an unrecognized value returns `422`. Ignored when the Forem has AI disclosure turned off.",
  operationId: 'createArticle',
  request: {
    body: {
      description: 'Representation of Article to be created',
      content: { 'application/json': { schema: ArticleSchema } },
    },
  },
  responses: {
    201: { description: 'An Article' },
    401: { description: 'Unauthorized' },
    422: { description: 'Unprocessable Entity' },
  },
})

export const getApiArticlesSearchRoute = createRoute({
  method: 'get',
  path: '/api/articles/search',
  tags: ['articles'],
  summary: 'Search for articles',
  description:
    'This endpoint allows the client to search for articles.\n\n### Search Guidance:\n- **q**: The search query term. Matches against article titles, tags, and body content.\n- **top**: Restricts search results to articles published within the last `N` days.\n- **page** & **per_page**: Standard pagination support. Unauthenticated requests are limited to `page <= 1000` and a maximum pagination offset (`(page - 1) * per_page`) of `30000`; provide a valid `api-key` header to paginate deeper.',
  operationId: 'searchArticles',
  request: {
    query: z.object({
      q: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'q',
            in: 'query',
            required: false,
            description:
              'The search query term. Matches against article titles, tags, and body content.',
            schema: { type: 'string' },
          },
        }),
      top: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int().min(1).max(730),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'top',
            in: 'query',
            required: false,
            description:
              'Restricts search results to articles published within the last `N` days (clamped to a maximum of `730` days).',
            schema: { type: 'integer', minimum: 1, maximum: 730 },
          },
        }),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'page',
            in: 'query',
            required: false,
            description: 'Pagination page index.',
            schema: { type: 'integer' },
          },
        }),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'per_page',
            in: 'query',
            required: false,
            description: 'The number of items to return per page.',
            schema: { type: 'integer' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'A List of Articles',
      content: { 'application/json': { schema: z.array(ArticleIndexSchema) } },
    },
  },
  security: [],
})

export const getApiArticlesLatestRoute = createRoute({
  method: 'get',
  path: '/api/articles/latest',
  tags: ['articles'],
  summary: 'Published articles sorted by published date',
  description:
    'This endpoint allows the client to retrieve a list of articles ordered strictly by descending publication date.\n\n### Usage Tips:\n- Bypasses all Forem/DEV feed personalization and popularity algorithms.\n- Ideal for building RSS feeds, chronological timelines, or "latest posts" widgets.\n- Supports standard `page` and `per_page` query parameters. Unauthenticated requests are limited to `page <= 1000` and a maximum pagination offset (`(page - 1) * per_page`) of `30000`; provide a valid `api-key` header to paginate deeper.',
  operationId: 'getLatestArticles',
  request: {
    query: z.object({ page: PageParamParamsSchema, per_page: PerPageParam30to1000ParamsSchema }),
  },
  responses: {
    200: {
      description: 'A List of Articles',
      content: { 'application/json': { schema: z.array(ArticleIndexSchema) } },
    },
  },
  security: [],
})

export const getApiArticlesIdRoute = createRoute({
  method: 'get',
  path: '/api/articles/{id}',
  tags: ['articles'],
  summary: 'Published article by id',
  description:
    'This endpoint allows the client to retrieve a single published article given its unique numerical `id`.\n\n### Integration Tip:\n- Returns the complete serialized article object including its HTML/markdown representation, tags, and author profile details.\n- To retrieve an article using its URL path structure instead of its numeric ID, use the `/api/articles/{username}/{slug}` endpoint.',
  operationId: 'getArticleById',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'The unique numerical ID of the published article.',
            schema: { type: 'integer' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'An Article',
      content: { 'application/json': { schema: z.looseObject({}) } },
    },
    404: { description: 'Article Not Found' },
  },
  security: [],
})

export const putApiArticlesIdRoute = createRoute({
  method: 'put',
  path: '/api/articles/{id}',
  tags: ['articles'],
  summary: 'Update an article by id',
  description:
    "This endpoint allows the client to update an existing article by its unique numerical `id`.\n\n### Authorization Constraints:\n- The API key provided must belong to the author of the article, an admin of the article's organization, or a site admin.\n- Edits by anyone other than the author are recorded in the audit log.\n- Returns `404` if the article does not exist or the API key's user may not edit it.\n- Supports updating individual fields such as `title`, `body_markdown`, `published`, `tags`, `ai_disclosure_level`, etc.\n- An unrecognized `ai_disclosure_level` returns `422` (allowed: `not_disclosed`, `no_ai`, `some_ai`, `fully_autonomous`).\n- Setting `published: false` on an already published article will revert it to draft status.",
  operationId: 'updateArticle',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'The unique numerical ID of the article to update.',
            schema: { type: 'integer', format: 'int32', minimum: 1 },
            example: 123,
          },
        }),
    }),
    body: {
      description: 'Representation of Article to be updated',
      content: { 'application/json': { schema: ArticleSchema } },
    },
  },
  responses: {
    200: { description: 'An Article' },
    401: { description: 'Unauthorized' },
    404: { description: 'Article Not Found' },
    422: { description: 'Unprocessable Entity' },
  },
})

export const getApiArticlesUsernameSlugRoute = createRoute({
  method: 'get',
  path: '/api/articles/{username}/{slug}',
  tags: ['articles'],
  summary: 'Published article by path',
  description:
    'This endpoint allows the client to retrieve a single published article given its `username` and `slug` (the URL-friendly path identifier).\n\n### Usage Tip:\n- Handy for resolving absolute Forem/DEV article URLs (e.g., `https://dev.to/username/slug`) into their corresponding API data models.',
  operationId: 'getArticleByPath',
  request: {
    params: z.object({
      username: z
        .string()
        .openapi({
          param: {
            name: 'username',
            in: 'path',
            required: true,
            description: "The username of the article's author or organization.",
            schema: { type: 'string' },
          },
        }),
      slug: z
        .string()
        .openapi({
          param: {
            name: 'slug',
            in: 'path',
            required: true,
            description: 'The URL-friendly slug of the article (e.g. `my-first-post-1234`).',
            schema: { type: 'string' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'An Article',
      content: { 'application/json': { schema: z.looseObject({}) } },
    },
    404: { description: 'Article Not Found' },
  },
  security: [],
})

export const getApiArticlesMeRoute = createRoute({
  method: 'get',
  path: '/api/articles/me',
  tags: ['articles', 'users'],
  summary: "User's articles",
  description:
    'This endpoint allows the client to retrieve a list of published articles on behalf of an authenticated user.\n\n"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.\n\nPublished articles will be in reverse chronological publication order.\n\nIt will return published articles with pagination. By default a page will contain 30 articles.',
  operationId: 'getUserArticles',
  request: {
    query: z.object({ page: PageParamParamsSchema, per_page: PerPageParam30to1000ParamsSchema }),
  },
  responses: {
    200: {
      description: "A List of the authenticated user's Articles",
      content: { 'application/json': { schema: z.array(ArticleIndexSchema) } },
    },
    401: { description: 'Unauthorized' },
  },
})

export const getApiArticlesMePublishedRoute = createRoute({
  method: 'get',
  path: '/api/articles/me/published',
  tags: ['articles', 'users'],
  summary: "User's published articles",
  description:
    'This endpoint allows the client to retrieve a list of published articles on behalf of an authenticated user.\n\n"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.\n\nPublished articles will be in reverse chronological publication order.\n\nIt will return published articles with pagination. By default a page will contain 30 articles.',
  operationId: 'getUserPublishedArticles',
  request: {
    query: z.object({ page: PageParamParamsSchema, per_page: PerPageParam30to1000ParamsSchema }),
  },
  responses: {
    200: {
      description: "A List of the authenticated user's Articles",
      content: { 'application/json': { schema: z.array(ArticleIndexSchema) } },
    },
    401: { description: 'Unauthorized' },
  },
})

export const getApiArticlesMeUnpublishedRoute = createRoute({
  method: 'get',
  path: '/api/articles/me/unpublished',
  tags: ['articles', 'users'],
  summary: "User's unpublished articles",
  description:
    'This endpoint allows the client to retrieve a list of unpublished articles on behalf of an authenticated user.\n\n"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.\n\nUnpublished articles will be in reverse chronological creation order.\n\nIt will return unpublished articles with pagination. By default a page will contain 30 articles.',
  operationId: 'getUserUnpublishedArticles',
  request: {
    query: z.object({ page: PageParamParamsSchema, per_page: PerPageParam30to1000ParamsSchema }),
  },
  responses: {
    200: {
      description: "A List of the authenticated user's Articles",
      content: { 'application/json': { schema: z.array(ArticleIndexSchema) } },
    },
    401: { description: 'Unauthorized' },
  },
})

export const getApiArticlesMeAllRoute = createRoute({
  method: 'get',
  path: '/api/articles/me/all',
  tags: ['articles', 'users'],
  summary: "User's all articles",
  description:
    'This endpoint allows the client to retrieve a list of all articles on behalf of an authenticated user.\n\n"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.\n\nIt will return both published and unpublished articles with pagination.\n\nUnpublished articles will be at the top of the list in reverse chronological creation order. Published articles will follow in reverse chronological publication order.\n\nBy default a page will contain 30 articles.',
  operationId: 'getUserAllArticles',
  request: {
    query: z.object({ page: PageParamParamsSchema, per_page: PerPageParam30to1000ParamsSchema }),
  },
  responses: {
    200: {
      description: "A List of the authenticated user's Articles",
      content: { 'application/json': { schema: z.array(ArticleIndexSchema) } },
    },
    401: { description: 'Unauthorized' },
  },
})

export const putApiArticlesIdUnpublishRoute = createRoute({
  method: 'put',
  path: '/api/articles/{id}/unpublish',
  tags: ['articles'],
  summary: 'Unpublish an article',
  description:
    "This endpoint allows the client to unpublish an article.\n\nThe user associated with the API key must have any 'admin' or 'moderator' role.\n\nThe article will be unpublished and will no longer be visible to the public. It will remain\nin the database and will set back to draft status on the author's posts dashboard. Any\nnotifications associated with the article will be deleted. Any comments on the article\nwill remain.",
  operationId: 'unpublishArticle',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'The ID of the article to unpublish.',
            schema: { type: 'integer', format: 'int32', minimum: 1 },
            example: 1,
          },
        }),
    }),
    query: z.object({
      note: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'note',
            in: 'query',
            required: false,
            description: "Content for the note that's created along with unpublishing",
            schema: { type: 'string' },
            example: 'Admin requested unpublishing all articles via API',
          },
        }),
    }),
  },
  responses: {
    204: { description: 'Article successfully unpublished' },
    401: { description: 'Unauthorized' },
    404: { description: 'Article Not Found' },
  },
})

export const getApiArticlesSemanticSearchRoute = createRoute({
  method: 'get',
  path: '/api/articles/semantic_search',
  tags: ['articles'],
  summary: 'Perform a semantic fuzzy search on articles',
  description:
    "Allows authenticated clients to search articles using Forem's hybrid lexical (Algolia/database) and semantic embeddings search pipeline, with optional Jev shortlist re-ranking.",
  request: {
    query: z.object({
      q: z
        .string()
        .openapi({
          param: {
            name: 'q',
            in: 'query',
            required: true,
            description: 'The search query term to match semantically.',
            schema: { type: 'string' },
          },
        }),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'per_page',
            in: 'query',
            required: false,
            description: 'Limit of articles returned (default 30, max 100).',
            schema: { type: 'integer' },
          },
        }),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'page',
            in: 'query',
            required: false,
            description: 'Pagination page index.',
            schema: { type: 'integer' },
          },
        }),
      threshold: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'threshold',
            in: 'query',
            required: false,
            description:
              'Optional cosine distance threshold (between 0.0 and 2.0) to filter results.',
            schema: { type: 'number' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'successful',
      content: {
        'application/json': {
          schema: z.array(
            z
              .object({
                id: z.int().exactOptional(),
                title: z.string().exactOptional(),
                description: z.string().nullable().exactOptional(),
                cover_image: z.string().nullable().exactOptional(),
                slug: z.string().exactOptional(),
                path: z.string().exactOptional(),
                url: z.string().exactOptional(),
                comments_count: z.int().exactOptional(),
                public_reactions_count: z.int().exactOptional(),
                published_at: z.string().exactOptional(),
                distance: z.number().exactOptional(),
                similarity: z.number().exactOptional(),
              })
              .openapi({ required: [] }),
          ),
        },
      },
    },
    400: { description: 'bad request' },
    401: { description: 'unauthorized' },
  },
})

export const postApiArticlesPreviewRoute = createRoute({
  method: 'post',
  path: '/api/articles/preview',
  tags: ['articles'],
  summary: 'Preview an article',
  description:
    "This endpoint allows the client to preview an article's rendered HTML and parsed front matter without saving it to the database.",
  operationId: 'previewArticle',
  request: {
    body: {
      description: 'Article markdown and optional attributes to preview',
      content: { 'application/json': { schema: ArticleSchema } },
    },
  },
  responses: {
    200: {
      description: 'Rendered Article Preview',
      content: {
        'application/json': {
          schema: z
            .object({
              processed_html: z.string().exactOptional(),
              body_html: z.string().exactOptional(),
              title: z.string().nullable().exactOptional(),
              description: z.string().nullable().exactOptional(),
              tags: z.array(z.string()).nullable().exactOptional(),
              cover_image: z.string().nullable().exactOptional(),
              reading_time_minutes: z.int().exactOptional(),
              ai_disclosure_level: z.string().nullable().exactOptional(),
            })
            .openapi({ required: [] }),
        },
      },
    },
    401: { description: 'Unauthorized' },
    422: { description: 'Unprocessable Entity' },
  },
})

export const getApiSegmentsRoute = createRoute({
  method: 'get',
  path: '/api/segments',
  tags: ['segments'],
  summary: 'Manually managed audience segments',
  description:
    'Retrieve a list of manually managed audience segments.\n\n### Audience Segments Overview:\n- Audience Segments are cohorts of users grouped together for targeting announcements, features, or promotional campaign banners (Billboards).\n- This endpoint lists manual cohorts created and maintained by site administrators.\n- Requires administrator privileges.\n\nThe endpoint supports pagination, and each page will contain `30` segments by default.',
  operationId: 'getSegments',
  request: { query: z.object({ per_page: PerPageParam30to1000ParamsSchema }) },
  responses: {
    200: {
      description: 'A List of manually managed audience segments',
      content: { 'application/json': { schema: z.array(SegmentSchema) } },
    },
    401: { description: 'Unauthorized' },
  },
})

export const postApiSegmentsRoute = createRoute({
  method: 'post',
  path: '/api/segments',
  tags: ['segments'],
  summary: 'Create a manually managed audience segment',
  description:
    'Create a new manually managed audience segment.\n\n### Usage Guidance:\n- Used by administrators to define a new target cohort group.\n- Users can be added or removed in bulk later via segment member endpoints.',
  operationId: 'createSegment',
  responses: {
    201: { description: 'A manually managed audience segment' },
    401: { description: 'Unauthorized' },
  },
})

export const getApiSegmentsIdRoute = createRoute({
  method: 'get',
  path: '/api/segments/{id}',
  tags: ['segments'],
  summary: 'A manually managed audience segment',
  description:
    'Retrieve details of a single manually-managed audience segment specified by ID.\n\n### Integration Tip:\n- Includes segment type (`manual`), configuration, and metadata.\n- Automatic/system-generated segments cannot be queried or updated via this endpoint.',
  operationId: 'getSegment',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'Unique segment numerical ID.',
            schema: { type: 'integer', format: 'int32', minimum: 1 },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'The audience segment',
      content: { 'application/json': { schema: z.looseObject({}) } },
    },
    401: { description: 'Unauthorized' },
    404: { description: 'Audience Segment Not Found' },
  },
})

export const deleteApiSegmentsIdRoute = createRoute({
  method: 'delete',
  path: '/api/segments/{id}',
  tags: ['segments'],
  summary: 'Delete a manually managed audience segment',
  description:
    'Delete an audience segment specified by ID.\n\n### Constraints:\n- Audience segments cannot be deleted if they are currently assigned to any active or pending Billboards.',
  operationId: 'deleteSegment',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'Unique segment numerical ID.',
            schema: { type: 'integer', format: 'int32', minimum: 1 },
          },
        }),
    }),
  },
  responses: {
    200: { description: 'The deleted audience segment' },
    401: { description: 'Unauthorized' },
    404: { description: 'Audience Segment Not Found' },
    409: { description: 'Audience segment could not be deleted' },
  },
})

export const getApiSegmentsIdUsersRoute = createRoute({
  method: 'get',
  path: '/api/segments/{id}/users',
  tags: ['segments'],
  summary: 'Users in a manually managed audience segment',
  description:
    'Retrieve a paginated list of users enrolled in the specified manual audience segment.\n\n### Pagination Guidance:\n- Supports standard `page` and `per_page` controls, returning 30 users per page by default.',
  operationId: 'getUsersInSegment',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'Unique segment numerical ID.',
            schema: { type: 'integer', format: 'int32', minimum: 1 },
          },
        }),
    }),
    query: z.object({ per_page: PerPageParam30to1000ParamsSchema }),
  },
  responses: {
    200: {
      description: 'A List of users in the audience segment',
      content: { 'application/json': { schema: z.array(UserSchema) } },
    },
    401: { description: 'Unauthorized' },
    404: { description: 'Audience Segment Not Found' },
  },
})

export const putApiSegmentsIdAddUsersRoute = createRoute({
  method: 'put',
  path: '/api/segments/{id}/add_users',
  tags: ['segments'],
  summary: 'Add users to a manually managed audience segment',
  description:
    'Add users in bulk to the specified manual audience segment.\n\n### Bulk Update Behavior:\n- Accepts a JSON array of `user_ids` in the request body.\n- Returns a list of successes and failures. Successful additions include users already present in the segment.',
  operationId: 'addUsersToSegment',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'Unique segment numerical ID.',
            schema: { type: 'integer', format: 'int32', minimum: 1 },
          },
        }),
    }),
    body: {
      description: 'Map containing user IDs to enroll in the segment.',
      content: { 'application/json': { schema: SegmentUserIdsSchema } },
    },
  },
  responses: {
    200: { description: 'Result of adding the users to the segment.' },
    401: { description: 'Unauthorized' },
    404: { description: 'Audience Segment Not Found' },
    422: { description: 'Unprocessable Entity' },
  },
})

export const putApiSegmentsIdRemoveUsersRoute = createRoute({
  method: 'put',
  path: '/api/segments/{id}/remove_users',
  tags: ['segments'],
  summary: 'Remove users from a manually managed audience segment',
  description:
    'Remove users in bulk from the specified manual audience segment.\n\n### Bulk Update Behavior:\n- Accepts a JSON array of `user_ids` in the request body.\n- Returns successes (users successfully removed) and failures (users who were not members of the segment).',
  operationId: 'removeUsersFromSegment',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'Unique segment numerical ID.',
            schema: { type: 'integer', format: 'int32', minimum: 1 },
          },
        }),
    }),
    body: {
      description: 'Map containing user IDs to remove from the segment.',
      content: { 'application/json': { schema: SegmentUserIdsSchema } },
    },
  },
  responses: {
    200: { description: 'Result of removing the users to the segment.' },
    401: { description: 'Unauthorized' },
    404: { description: 'Audience Segment Not Found' },
    422: { description: 'Unprocessable Entity' },
  },
})

export const getApiBadgeAchievementsRoute = createRoute({
  method: 'get',
  path: '/api/badge_achievements',
  tags: ['badge_achievements'],
  summary: 'Retrieve all badge achievements',
  description:
    'Retrieve a list of all badge achievements (awarded badges) in the system. Requires administrator privileges.',
  request: {
    query: z.object({
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'page',
            in: 'query',
            required: false,
            description: 'Pagination page index.',
            schema: { type: 'integer' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'successful',
      content: { 'application/json': { schema: z.array(BadgeAchievementSchema) } },
    },
  },
})

export const postApiBadgeAchievementsRoute = createRoute({
  method: 'post',
  path: '/api/badge_achievements',
  tags: ['badge_achievements'],
  summary: 'Create a badge achievement',
  description:
    'Award a badge to a user. Requires administrator privileges.  Successful writes log `api_badge_achievement_create` with the actor and target ids in the admin API audit log.\n\n### Integration Tips:\n- **user_id**: The numeric ID of the user receiving the badge.\n- **badge_id**: The numeric ID of the badge being awarded.\n- **rewarding_context_message_markdown**: Optional personalized message shown in the notification or profile feed to explain why the user was awarded the badge.\n- **metadata**: Optional key/value data stored with the achievement for context.\n- If the badge cannot be awarded more than once and the user already holds it, the request is rejected with `409 Conflict`, and the conflicting `achievement_id` is included in the response. A `422` is returned for other request errors.',
  request: {
    body: {
      description: 'Badge achievement details.',
      content: {
        'application/json': {
          schema: z
            .object({
              badge_achievement: z
                .object({
                  user_id: z.int(),
                  badge_id: z.int(),
                  rewarding_context_message_markdown: z.string().exactOptional(),
                  include_default_description: z.boolean().exactOptional(),
                  metadata: z.looseObject({}).exactOptional(),
                })
                .exactOptional()
                .openapi({ required: ['user_id', 'badge_id'] }),
            })
            .openapi({ required: [] }),
        },
      },
    },
  },
  responses: {
    201: {
      description: 'created',
      content: { 'application/json': { schema: BadgeAchievementSchema } },
    },
    409: {
      description: 'conflict',
      content: {
        'application/json': {
          schema: z
            .object({
              errors: z.array(z.string()),
              achievement_id: z
                .int()
                .openapi({
                  description: 'ID of the conflicting achievement awarding the badge to the user.',
                }),
            })
            .openapi({ required: ['errors', 'achievement_id'] }),
        },
      },
    },
    422: { description: 'unprocessable' },
  },
})

export const getApiBadgeAchievementsIdRoute = createRoute({
  method: 'get',
  path: '/api/badge_achievements/{id}',
  tags: ['badge_achievements'],
  summary: "Retrieve a badge achievement's details",
  description: 'Retrieve details of a specific badge award/achievement by ID.',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'Badge achievement unique ID.',
            schema: { type: 'integer' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'successful',
      content: { 'application/json': { schema: BadgeAchievementSchema } },
    },
  },
})

export const deleteApiBadgeAchievementsIdRoute = createRoute({
  method: 'delete',
  path: '/api/badge_achievements/{id}',
  tags: ['badge_achievements'],
  summary: 'Delete a badge achievement',
  description:
    'Revoke a badge award by deleting the badge achievement. Requires administrator privileges.  Successful writes log `api_badge_achievement_destroy` with the actor and target ids in the admin API audit log.',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'Badge achievement unique ID to delete.',
            schema: { type: 'integer' },
          },
        }),
    }),
  },
  responses: { 204: { description: 'no content' } },
})

export const getApiBadgesRoute = createRoute({
  method: 'get',
  path: '/api/badges',
  tags: ['badges'],
  summary: 'Retrieve all badges',
  description:
    'Retrieve a list of all badges available on the platform.\n\n### Badges Overview:\n- Badges recognize achievements (e.g., "Top Writer", "Beloved Community Member", or anniversary milestones).\n- Publicly visible on user profiles.',
  request: {
    query: z.object({
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'page',
            in: 'query',
            required: false,
            description: 'Pagination page index.',
            schema: { type: 'integer' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'successful',
      content: { 'application/json': { schema: z.array(BadgeSchema) } },
    },
  },
})

export const postApiBadgesRoute = createRoute({
  method: 'post',
  path: '/api/badges',
  tags: ['badges'],
  summary: 'Create a badge',
  description:
    'Create a new badge. Requires administrator privileges.  Successful writes log `api_badge_create` with the actor and target ids in the admin API audit log.\n\n### Body Parameter Guidelines:\n- **title**: Unique name for the badge.\n- **description**: Text explanation of the achievement.\n- **remote_badge_image_url**: Public URL to an image asset (PNG, GIF, or SVG) representing the badge icon.\n- **allow_multiple_awards**: Set to `true` if a user can earn the same badge multiple times (e.g. weekly challenges).',
  request: {
    body: {
      description: 'Badge properties to create.',
      content: {
        'application/json': {
          schema: z
            .object({
              badge: z
                .object({
                  title: z.string(),
                  description: z.string(),
                  remote_badge_image_url: z.string(),
                  credits_awarded: z.int().exactOptional(),
                  allow_multiple_awards: z.boolean().exactOptional(),
                })
                .exactOptional()
                .openapi({ required: ['title', 'description', 'remote_badge_image_url'] }),
            })
            .openapi({ required: [] }),
        },
      },
    },
  },
  responses: {
    201: { description: 'created', content: { 'application/json': { schema: BadgeSchema } } },
  },
})

export const getApiBadgesIdRoute = createRoute({
  method: 'get',
  path: '/api/badges/{id}',
  tags: ['badges'],
  summary: "Retrieve a badge's details",
  description: 'Retrieve details of a single badge by unique numeric ID.',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'Unique badge ID.',
            schema: { type: 'integer' },
          },
        }),
    }),
  },
  responses: {
    200: { description: 'successful', content: { 'application/json': { schema: BadgeSchema } } },
  },
})

export const deleteApiBadgesIdRoute = createRoute({
  method: 'delete',
  path: '/api/badges/{id}',
  tags: ['badges'],
  summary: 'Delete a badge',
  description:
    'Delete a badge configuration from the system by ID. Requires administrator privileges.  Successful writes log `api_badge_destroy` with the actor and target ids in the admin API audit log.',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'Unique badge ID to delete.',
            schema: { type: 'integer' },
          },
        }),
    }),
  },
  responses: { 204: { description: 'no content' } },
})

export const patchApiBadgesIdRoute = createRoute({
  method: 'patch',
  path: '/api/badges/{id}',
  tags: ['badges'],
  summary: 'Update a badge',
  description:
    'Update badge details (title, description, credits awarded, etc.) by unique ID. Requires administrator privileges.  Successful writes log `api_badge_update` with the actor and target ids in the admin API audit log.',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'Unique badge ID to update.',
            schema: { type: 'integer' },
          },
        }),
    }),
    body: {
      description: 'Badge properties to update.',
      content: {
        'application/json': {
          schema: z
            .object({
              badge: z
                .object({
                  title: z.string().exactOptional(),
                  description: z.string().exactOptional(),
                  credits_awarded: z.int().exactOptional(),
                  allow_multiple_awards: z.boolean().exactOptional(),
                })
                .exactOptional()
                .openapi({ required: [] }),
            })
            .openapi({ required: [] }),
        },
      },
    },
  },
  responses: {
    200: { description: 'successful', content: { 'application/json': { schema: BadgeSchema } } },
  },
})

export const getApiBillboardCampaignsRoute = createRoute({
  method: 'get',
  path: '/api/billboard_campaigns',
  tags: ['billboard_campaigns'],
  summary: 'Billboard campaigns',
  description:
    'Retrieve a paginated list of billboard campaigns. Requires Billboard admin privileges.',
  responses: {
    200: {
      description: 'successful',
      content: { 'application/json': { schema: z.array(BillboardCampaignSchema) } },
    },
    401: { description: 'unauthorized' },
  },
})

export const postApiBillboardCampaignsRoute = createRoute({
  method: 'post',
  path: '/api/billboard_campaigns',
  tags: ['billboard_campaigns'],
  summary: 'Create a billboard campaign',
  description:
    'Create a billboard campaign to group billboards under shared delivery caps, an optional end date,\n        and an automated `ideal_daily_impressions` titration target.',
  request: {
    body: {
      description: 'Billboard campaign parameters.',
      content: { 'application/json': { schema: BillboardCampaignSchema } },
    },
  },
  responses: {
    201: {
      description: 'A billboard campaign',
      content: { 'application/json': { schema: BillboardCampaignSchema } },
    },
    401: { description: 'unauthorized' },
    422: { description: 'unprocessable' },
  },
})

export const getApiBillboardCampaignsIdRoute = createRoute({
  method: 'get',
  path: '/api/billboard_campaigns/{id}',
  tags: ['billboard_campaigns'],
  summary: 'A billboard campaign',
  description: 'Retrieve a single billboard campaign by ID. Requires Billboard admin privileges.',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            description: 'The ID of the billboard campaign.',
            required: true,
            schema: { type: 'integer' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'successful',
      content: { 'application/json': { schema: BillboardCampaignSchema } },
    },
    401: { description: 'unauthorized' },
    404: { description: 'not found' },
  },
})

export const putApiBillboardCampaignsIdRoute = createRoute({
  method: 'put',
  path: '/api/billboard_campaigns/{id}',
  tags: ['billboard_campaigns'],
  summary: 'Update a billboard campaign',
  description:
    "Update a billboard campaign's name, caps, end date, or `ideal_daily_impressions` titration target.\n        Modifying a campaign that governs an approved or Event-owned billboard requires the `modify_approved`\n        Billboard sub-permission. Saving an already-expired `expires_at` or a cap already reached by the\n        campaign's billboards immediately unapproves all approved member billboards and purges affected caches.",
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            description: 'The ID of the billboard campaign.',
            required: true,
            schema: { type: 'integer' },
          },
        }),
    }),
    body: {
      description: 'Billboard campaign parameters.',
      content: { 'application/json': { schema: BillboardCampaignSchema } },
    },
  },
  responses: {
    200: {
      description: 'successful',
      content: { 'application/json': { schema: BillboardCampaignSchema } },
    },
    401: { description: 'unauthorized' },
    403: { description: 'missing sub-permissions' },
  },
})

export const getApiBillboardsRoute = createRoute({
  method: 'get',
  path: '/api/billboards',
  tags: ['billboards'],
  summary: 'Billboards',
  description:
    'Retrieve a list of all billboards configured in the system.\n\n        ### Billboards Overview:\n        - Billboards are custom promotional ads, notification banners, or call-to-actions shown on the Forem website.\n        - Requires administrative privileges.\n        - Returned objects include layout code, scheduling parameters, geo-targeting configurations, and custom target audience segment associations.',
  responses: {
    200: {
      description: 'successful',
      content: { 'application/json': { schema: z.array(BillboardSchema) } },
    },
    401: { description: 'unauthorized' },
  },
})

export const postApiBillboardsRoute = createRoute({
  method: 'post',
  path: '/api/billboards',
  tags: ['billboards'],
  summary: 'Create a billboard',
  description:
    'Create a new billboard.  Successful writes log `api_billboard_create` with the actor and target ids in the admin API audit log.\n\n        ### Parameter Options & Tips:\n        - **body_markdown**: The HTML/Markdown advertisement copy.\n        - **placement_area**: Target region in layouts (e.g. `post_comments` below comments, `sidebar` in sidebars, `home_feed` between posts).\n        - **display_to**: Cohort target rules (e.g. `all` for everyone, `logged_in`, `guests`, or customized segments).\n        - **target_geolocations**: Comma-separated ISO codes for country/region targeting.\n        - **approved** & **published**: Set to `true` to activate billboard rotation instantly.\n\n        ### Restricted Billboard admins:\n        A Billboard admin whose grant has restricted sub-permissions gets a 403 naming what is missing when the\n        request would approve or publish a billboard without the `approve` or `publish` sub-permission.',
  request: {
    body: {
      description: 'Billboard parameters.',
      content: { 'application/json': { schema: z.looseObject({}) } },
    },
  },
  responses: {
    201: {
      description: 'A billboard',
      content: { 'application/json': { schema: z.looseObject({}) } },
    },
    401: { description: 'unauthorized' },
    403: { description: 'missing sub-permissions' },
    422: { description: 'unprocessable' },
  },
})

export const getApiBillboardsIdRoute = createRoute({
  method: 'get',
  path: '/api/billboards/{id}',
  tags: ['billboards'],
  summary: 'A billboard (by id)',
  description:
    'Retrieve full configurations of a single billboard by ID. Requires admin credentials.',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'The ID of the billboard.',
            schema: { type: 'integer', format: 'int32', minimum: 1 },
            example: 123,
          },
        }),
    }),
  },
  responses: {
    200: { description: 'successful' },
    401: { description: 'unauthorized' },
    404: { description: 'Unknown Billboard ID' },
  },
})

export const putApiBillboardsIdRoute = createRoute({
  method: 'put',
  path: '/api/billboards/{id}',
  tags: ['billboards'],
  summary: 'Update a billboard by ID',
  description:
    "Update an existing billboard's configurations.  Successful writes log `api_billboard_update` with the actor and target ids in the admin API audit log.\n\n        ### Integration Guidance:\n        - Allows changing placement area, geolocations, target segments, or text copy.\n        - Updating an active billboard takes effect instantly in the layout delivery cache.\n\n        ### Restricted Billboard admins:\n        A Billboard admin whose grant has restricted sub-permissions gets a 403 naming what is missing when the\n        update would approve or publish the billboard, or change one that is already approved, without the\n        matching sub-permission (`approve`, `publish` or `modify_approved`). Unpublishing or unapproving a\n        billboard never needs a sub-permission.",
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'The ID of the billboard to update.',
            schema: { type: 'integer', format: 'int32', minimum: 1 },
            example: 123,
          },
        }),
    }),
    body: {
      description: 'Billboard updated attributes.',
      content: { 'application/json': { schema: z.looseObject({}) } },
    },
  },
  responses: {
    200: {
      description: 'successful',
      content: { 'application/json': { schema: z.looseObject({}) } },
    },
    401: { description: 'unauthorized' },
    403: { description: 'missing sub-permissions' },
    404: { description: 'not found' },
  },
})

export const putApiBillboardsIdUnpublishRoute = createRoute({
  method: 'put',
  path: '/api/billboards/{id}/unpublish',
  tags: ['billboards'],
  summary: 'Unpublish a billboard',
  description:
    'Remove a billboard from active rotation by unpublishing it.  Successful writes log `api_billboard_unpublish` with the actor and target ids in the admin API audit log.\n\n        ### Usage:\n        - Instantly disables display across all pages while keeping the configuration stored in the database for later reactivations or historical reporting.',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'The ID of the billboard to unpublish.',
            schema: { type: 'integer', format: 'int32', minimum: 1 },
            example: 123,
          },
        }),
    }),
  },
  responses: {
    204: { description: 'no content' },
    401: { description: 'unauthorized' },
    404: { description: 'not found' },
  },
})

export const postApiBillboardsPreviewRoute = createRoute({
  method: 'post',
  path: '/api/billboards/preview',
  tags: ['billboards'],
  summary: 'Preview a billboard',
  description:
    "Render a billboard's Markdown/HTML copy into `processed_html` and `minimized_processed_html` without saving it.",
  operationId: 'previewBillboard',
  request: {
    body: {
      description: 'Billboard markdown and rendering parameters to preview.',
      content: {
        'application/json': {
          schema: z
            .object({
              body_markdown: z
                .string()
                .exactOptional()
                .openapi({ description: 'The text (in markdown or raw HTML) of the ad' }),
              minimized_body_markdown: z
                .string()
                .nullable()
                .exactOptional()
                .openapi({ description: 'Optional minimized markdown copy' }),
              placement_area: z
                .enum([
                  'sidebar_left',
                  'sidebar_left_2',
                  'sidebar_right',
                  'sidebar_right_second',
                  'sidebar_right_third',
                  'feed_first',
                  'feed_second',
                  'feed_third',
                  'home_hero',
                  'footer',
                  'page_fixed_bottom',
                  'post_fixed_bottom',
                  'post_body_bottom',
                  'post_body_bottom_secondary',
                  'post_sidebar',
                  'post_sidebar_secondary',
                  'post_comments',
                  'post_comments_secondary',
                  'post_comments_mid',
                  'digest_first',
                  'digest_second',
                  'external_feed',
                  'agent_post',
                  'agent_page',
                ])
                .nullable()
                .exactOptional(),
              render_mode: z
                .enum(['forem_markdown', 'raw'])
                .default('forem_markdown')
                .exactOptional(),
            })
            .openapi({ required: [] }),
        },
      },
    },
  },
  responses: {
    200: {
      description: 'successful',
      content: {
        'application/json': {
          schema: z
            .object({
              processed_html: z.string().nullable().exactOptional(),
              minimized_processed_html: z.string().nullable().exactOptional(),
            })
            .openapi({ required: [] }),
        },
      },
    },
    401: { description: 'unauthorized' },
    422: { description: 'unprocessable' },
  },
})

export const getApiCommentsRoute = createRoute({
  method: 'get',
  path: '/api/comments',
  tags: ['comments'],
  summary: 'Comments',
  description:
    'This endpoint allows the client to retrieve all comments belonging to an article or podcast episode as threaded conversations.\n\n### Threaded Structure & Pagination Tips:\n- **Threaded Format**: Comments are returned as a tree structure (nested arrays of replies). Each top-level comment contains its nested child comments recursively.\n- **Query Constraints**: You must provide either `a_id` (Article ID) OR `p_id` (Podcast Episode ID) to fetch comments. Specifying both is not supported.\n- **Pagination**: When paginating, the `page` parameter filters the *top-level* comments only. All replies to those top-level comments are returned nested inline, regardless of page index.\n- If the `page` parameter is omitted, the response returns the full comment tree in a single payload.',
  operationId: 'getCommentsByArticleId',
  request: {
    query: z.object({
      page: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'page',
            in: 'query',
            required: false,
            description: 'Pagination page index for top-level comments.',
            schema: { type: 'string' },
            example: '321',
          },
        }),
      per_page: PerPageParam30to1000ParamsSchema,
      a_id: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'a_id',
            in: 'query',
            required: false,
            description:
              'Article identifier. Provide this to fetch comments belonging to a specific article.',
            schema: { type: 'string' },
            example: '321',
          },
        }),
      p_id: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'p_id',
            in: 'query',
            required: false,
            description:
              'Podcast Episode identifier. Provide this to fetch comments belonging to a specific podcast episode.',
            schema: { type: 'string' },
            example: '321',
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'A List of Comments',
      content: { 'application/json': { schema: z.array(CommentSchema) } },
    },
    404: { description: 'Resource Not Found' },
  },
  security: [],
})

export const getApiCommentsIdRoute = createRoute({
  method: 'get',
  path: '/api/comments/{id}',
  tags: ['comments'],
  summary: 'Comment by id',
  description:
    'This endpoint allows the client to retrieve a specific comment and all of its nested descendant replies.\n\n### Integration Tip:\n- Handy for linking directly to a deep comment thread or loading individual comment replies on demand.',
  operationId: 'getCommentById',
  request: {
    params: z.object({
      id: z
        .string()
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'Comment identifier (the unique alpha-numeric `id_code` of the comment).',
            schema: { type: 'string' },
            example: '321',
          },
        }),
    }),
  },
  responses: {
    200: { description: 'A List of the Comments' },
    404: { description: 'Comment Not Found' },
  },
  security: [],
})

export const postApiCommentsPreviewRoute = createRoute({
  method: 'post',
  path: '/api/comments/preview',
  tags: ['comments'],
  summary: 'Preview a comment',
  description:
    "This endpoint allows the client to preview a comment's rendered HTML from Markdown without saving it.",
  operationId: 'previewComment',
  request: {
    body: {
      description: 'Comment markdown to preview',
      content: {
        'application/json': {
          schema: z
            .object({
              body_markdown: z
                .string()
                .exactOptional()
                .openapi({ description: 'The comment body in Markdown format' }),
            })
            .openapi({ required: [] }),
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Rendered Comment Preview',
      content: {
        'application/json': {
          schema: z
            .object({ processed_html: z.string().exactOptional() })
            .openapi({ required: [] }),
        },
      },
    },
    401: { description: 'Unauthorized' },
    422: { description: 'Unprocessable Entity' },
  },
})

export const getApiConceptsRoute = createRoute({
  method: 'get',
  path: '/api/concepts',
  tags: ['concepts'],
  summary: 'Retrieve all accessible concepts',
  description:
    'Retrieve all accessible concepts in the system.\n\n### Concepts Overview:\n- Concepts are semantic tags generated automatically by analyzing article text using ML embeddings (`gemini-embedding-2`), rather than explicit user tags.\n- Primarily used for advanced semantic categorization, automated feeds, and interest mapping.',
  request: {
    query: z.object({
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'page',
            in: 'query',
            required: false,
            description: 'Pagination page index.',
            schema: { type: 'integer' },
          },
        }),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'per_page',
            in: 'query',
            required: false,
            description: 'Number of items to return per page.',
            schema: { type: 'integer' },
          },
        }),
      days: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'days',
            in: 'query',
            required: false,
            description:
              'Number of days of activity to aggregate for computing the concept popularity/trend score (default is 7 days).',
            schema: { type: 'integer' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'successful',
      content: { 'application/json': { schema: z.array(ConceptSchema) } },
    },
    401: { description: 'unauthorized' },
  },
})

export const getApiConceptsIdRoute = createRoute({
  method: 'get',
  path: '/api/concepts/{id}',
  tags: ['concepts'],
  summary: 'Retrieve details of a concept',
  description:
    'Retrieve details, settings, and popularity metrics of a single concept by ID.\n\n### Integration Tip:\n- Includes the semantic description, similarity thresholds, parent concept mappings, and scores.',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'Unique concept numerical ID.',
            schema: { type: 'integer' },
          },
        }),
    }),
    query: z.object({
      days: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'days',
            in: 'query',
            required: false,
            description:
              'Number of days of activity to aggregate for the concept popularity/trend score.',
            schema: { type: 'integer' },
          },
        }),
    }),
  },
  responses: {
    200: { description: 'successful', content: { 'application/json': { schema: ConceptSchema } } },
    401: { description: 'unauthorized' },
  },
})

export const patchApiConceptsIdRoute = createRoute({
  method: 'patch',
  path: '/api/concepts/{id}',
  tags: ['concepts'],
  summary: "Update a concept's metadata",
  description:
    "Update concept metadata such as description, similarity threshold, and custom score.\n\n### Parameter Guidelines:\n- **similarity_threshold**: Cosine distance threshold (range 0.0 to 1.0) determining how closely an article's embedding must align with the concept's anchor embedding to be classified under it.",
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'Unique concept numerical ID.',
            schema: { type: 'integer' },
          },
        }),
    }),
    body: {
      content: {
        'application/json': {
          schema: z
            .object({
              concept: z
                .object({
                  score: z.number().exactOptional(),
                  description: z.string().exactOptional(),
                  similarity_threshold: z.number().exactOptional(),
                })
                .exactOptional()
                .openapi({ required: [] }),
            })
            .openapi({ required: [] }),
        },
      },
    },
  },
  responses: {
    200: { description: 'successful', content: { 'application/json': { schema: ConceptSchema } } },
  },
})

export const getApiConceptsIdArticlesRoute = createRoute({
  method: 'get',
  path: '/api/concepts/{id}/articles',
  tags: ['concepts'],
  summary: 'Retrieve articles mapped to a concept',
  description:
    'Retrieve articles classified under this concept.\n\n### Parameter Guidelines:\n- **sort**: Set to `score` to sort articles by article popularity score descending. If omitted or set to any other value, sorting defaults to cosine similarity (closest first) secondary sorted by article score.',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'Unique concept numerical ID.',
            schema: { type: 'integer' },
          },
        }),
    }),
    query: z.object({
      sort: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'sort',
            in: 'query',
            required: false,
            description: 'Sorting criteria: `score` or default.',
            schema: { type: 'string' },
          },
        }),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'page',
            in: 'query',
            required: false,
            description: 'Pagination page index.',
            schema: { type: 'integer' },
          },
        }),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'per_page',
            in: 'query',
            required: false,
            description: 'Number of items to return per page.',
            schema: { type: 'integer' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'successful',
      content: { 'application/json': { schema: z.array(ArticleIndexSchema) } },
    },
  },
})

export const getApiAdminConceptsRoute = createRoute({
  method: 'get',
  path: '/api/admin/concepts',
  tags: ['concepts', 'admin'],
  summary: 'Retrieve all concepts (Admin)',
  description:
    'Retrieve all concepts in the system including system and draft concepts. Admin credentials required.',
  request: {
    query: z.object({
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: { name: 'page', in: 'query', required: false, schema: { type: 'integer' } },
        }),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: { name: 'per_page', in: 'query', required: false, schema: { type: 'integer' } },
        }),
    }),
  },
  responses: {
    200: {
      description: 'successful',
      content: { 'application/json': { schema: z.array(ConceptSchema) } },
    },
  },
})

export const postApiAdminConceptsRoute = createRoute({
  method: 'post',
  path: '/api/admin/concepts',
  tags: ['concepts', 'admin'],
  summary: 'Create a concept (Admin)',
  description:
    'Create a new Concept.\n\n### Parameters:\n- **name**: Human readable label for the concept.\n- **description**: Detailed semantic definition used to generate the anchor embedding.\n- **similarity_threshold**: Target similarity threshold for categorizing articles under this concept.\n- **parent_id**: ID of parent concept, if establishing a hierarchy.',
  request: {
    body: {
      content: {
        'application/json': {
          schema: z
            .object({
              concept: z
                .object({
                  name: z.string(),
                  description: z.string().exactOptional(),
                  parent_id: z.int().nullable().exactOptional(),
                  similarity_threshold: z.number().exactOptional(),
                  score: z.number().exactOptional(),
                })
                .exactOptional()
                .openapi({ required: ['name'] }),
            })
            .openapi({ required: [] }),
        },
      },
    },
  },
  responses: {
    201: { description: 'created', content: { 'application/json': { schema: ConceptSchema } } },
  },
})

export const getApiAdminConceptsIdRoute = createRoute({
  method: 'get',
  path: '/api/admin/concepts/{id}',
  tags: ['concepts', 'admin'],
  summary: 'Retrieve concept detail (Admin)',
  description: 'Retrieve full details of a specific concept by ID. Admin credentials required.',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: { name: 'id', in: 'path', required: true, schema: { type: 'integer' } },
        }),
    }),
  },
  responses: {
    200: { description: 'successful', content: { 'application/json': { schema: ConceptSchema } } },
  },
})

export const deleteApiAdminConceptsIdRoute = createRoute({
  method: 'delete',
  path: '/api/admin/concepts/{id}',
  tags: ['concepts', 'admin'],
  summary: 'Delete a concept (Admin)',
  description: 'Permanently delete a concept by ID. Admin credentials required.',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: { name: 'id', in: 'path', required: true, schema: { type: 'integer' } },
        }),
    }),
  },
  responses: { 204: { description: 'no content' } },
})

export const patchApiAdminConceptsIdRoute = createRoute({
  method: 'patch',
  path: '/api/admin/concepts/{id}',
  tags: ['concepts', 'admin'],
  summary: 'Update a concept (Admin)',
  description: 'Update concept properties. Admin credentials required.',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: { name: 'id', in: 'path', required: true, schema: { type: 'integer' } },
        }),
    }),
    body: {
      content: {
        'application/json': {
          schema: z
            .object({
              concept: z
                .object({
                  name: z.string().exactOptional(),
                  description: z.string().exactOptional(),
                  parent_id: z.int().nullable().exactOptional(),
                  similarity_threshold: z.number().exactOptional(),
                  score: z.number().exactOptional(),
                })
                .exactOptional()
                .openapi({ required: [] }),
            })
            .openapi({ required: [] }),
        },
      },
    },
  },
  responses: {
    200: { description: 'successful', content: { 'application/json': { schema: ConceptSchema } } },
  },
})

export const postApiAdminConceptsIdTriggerLookbackRoute = createRoute({
  method: 'post',
  path: '/api/admin/concepts/{id}/trigger_lookback',
  tags: ['concepts', 'admin'],
  summary: 'Trigger concept lookback backfill (Admin)',
  description:
    'Trigger a background backfill worker to scan historical articles published in the last `N` days and evaluate them against this concept.',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: { name: 'id', in: 'path', required: true, schema: { type: 'integer' } },
        }),
    }),
    body: {
      content: {
        'application/json': { schema: z.object({ days: z.int() }).openapi({ required: ['days'] }) },
      },
    },
  },
  responses: { 200: { description: 'successful' } },
})

export const getApiConceptsSearchRoute = createRoute({
  method: 'get',
  path: '/api/concepts/search',
  tags: ['concepts'],
  summary: 'Perform a semantic fuzzy search on concepts',
  description:
    "Allows authenticated clients to search concepts using Forem's semantic embeddings database.",
  request: {
    query: z.object({
      q: z
        .string()
        .openapi({
          param: {
            name: 'q',
            in: 'query',
            required: true,
            description: 'The search query term to match semantically.',
            schema: { type: 'string' },
          },
        }),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'per_page',
            in: 'query',
            required: false,
            description: 'Limit of concepts returned (default 10, max 50).',
            schema: { type: 'integer' },
          },
        }),
      threshold: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'threshold',
            in: 'query',
            required: false,
            description:
              'Optional cosine distance threshold (between 0.0 and 2.0) to filter results.',
            schema: { type: 'number' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'successful',
      content: {
        'application/json': {
          schema: z.array(
            z
              .object({
                id: z.int().exactOptional(),
                name: z.string().exactOptional(),
                slug: z.string().exactOptional(),
                description: z.string().nullable().exactOptional(),
                parent_id: z.int().nullable().exactOptional(),
                score: z.number().exactOptional(),
                similarity_threshold: z.number().nullable().exactOptional(),
                created_at: z.string().exactOptional(),
                updated_at: z.string().exactOptional(),
                distance: z.number().exactOptional(),
                similarity: z.number().exactOptional(),
              })
              .openapi({ required: [] }),
          ),
        },
      },
    },
    400: { description: 'bad request' },
    401: { description: 'unauthorized' },
  },
})

export const getApiEventsRoute = createRoute({
  method: 'get',
  path: '/api/events',
  tags: ['events'],
  summary: 'Retrieve events',
  description:
    'Retrieve a list of events on the platform.\n\n### Query Parameters:\n- **type_of**: Filter events by their type (`live_stream`, `takeover`, `other`, `challenge`, `meetup`, `conference`).\n- **scope**: Set to `top_level` to exclude sub-events that belong to a parent event.\n- **members**: Set to `true` to expand `parent_events`, `sub_events`, and `schedule` metadata inline.\n- **parent_event_id**: Filter to sub-events belonging to a specific parent event ID.\n- **child_event_id**: Filter to parent events containing a specific child event ID.',
  operationId: 'getEvents',
  request: {
    query: z.object({
      type_of: z
        .enum(['live_stream', 'takeover', 'other', 'challenge', 'meetup', 'conference'])
        .exactOptional()
        .openapi({
          param: {
            name: 'type_of',
            in: 'query',
            required: false,
            description: 'Filter events by type.',
            schema: {
              type: 'string',
              enum: ['live_stream', 'takeover', 'other', 'challenge', 'meetup', 'conference'],
            },
          },
        }),
      scope: z
        .literal('top_level')
        .exactOptional()
        .openapi({
          param: {
            name: 'scope',
            in: 'query',
            required: false,
            description: 'Set to `top_level` to return only root events.',
            schema: { type: 'string', enum: ['top_level'] },
          },
        }),
      members: z
        .stringbool()
        .exactOptional()
        .openapi({
          param: {
            name: 'members',
            in: 'query',
            required: false,
            description: 'Set to `true` to expand `sub_events`, `parent_events`, and `schedule`.',
            schema: { type: 'boolean' },
          },
        }),
      parent_event_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'parent_event_id',
            in: 'query',
            required: false,
            description: 'Filter to sub-events belonging to the given parent event ID.',
            schema: { type: 'integer' },
          },
        }),
      child_event_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'child_event_id',
            in: 'query',
            required: false,
            description: 'Filter to parent events containing the given sub-event ID.',
            schema: { type: 'integer' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'A list of events',
      content: { 'application/json': { schema: z.array(EventSchema) } },
    },
  },
  security: [],
})

export const postApiEventsRoute = createRoute({
  method: 'post',
  path: '/api/events',
  tags: ['events'],
  summary: 'Create an event',
  description:
    'Create a new event. Requires administrator privileges.\nOptionally pass `parent_event_ids`, `sub_event_ids`, or `sub_event_memberships` to link hierarchy relationships atomically.\n\nSuccessful writes log `api_event_create` with the actor and target ids in the admin API audit log.',
  operationId: 'createEvent',
  request: {
    body: {
      description: 'Event parameters to create.',
      content: { 'application/json': { schema: EventInputSchema } },
    },
  },
  responses: {
    201: { description: 'Event created', content: { 'application/json': { schema: EventSchema } } },
  },
})

export const getApiEventsIdRoute = createRoute({
  method: 'get',
  path: '/api/events/{id}',
  tags: ['events'],
  summary: 'Retrieve an event',
  description:
    'Retrieve a single event by ID with visible `parent_events`, `sub_events`, and `schedule`.',
  operationId: 'getEventById',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'ID of the event.',
            schema: { type: 'integer' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'The requested event',
      content: { 'application/json': { schema: EventSchema } },
    },
  },
  security: [],
})

export const deleteApiEventsIdRoute = createRoute({
  method: 'delete',
  path: '/api/events/{id}',
  tags: ['events'],
  summary: 'Delete an event',
  description:
    'Delete an event. Requires administrator privileges.\n\nSuccessful writes log `api_event_destroy` with the actor and target ids in the admin API audit log.',
  operationId: 'deleteEvent',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'ID of the event to delete.',
            schema: { type: 'integer' },
          },
        }),
    }),
  },
  responses: { 204: { description: 'Event deleted' } },
})

export const patchApiEventsIdRoute = createRoute({
  method: 'patch',
  path: '/api/events/{id}',
  tags: ['events'],
  summary: 'Update an event',
  description:
    'Update an existing event. Requires administrator privileges.\nOptionally pass `parent_event_ids`, `sub_event_ids`, or `sub_event_memberships` to synchronize hierarchy relationships atomically.\n\nSuccessful writes log `api_event_update` with the actor and target ids in the admin API audit log.',
  operationId: 'updateEvent',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'ID of the event to update.',
            schema: { type: 'integer' },
          },
        }),
    }),
    body: {
      description: 'Event parameters to update.',
      content: { 'application/json': { schema: EventInputSchema } },
    },
  },
  responses: {
    200: { description: 'Event updated', content: { 'application/json': { schema: EventSchema } } },
  },
})

export const getApiEventsEventIdMembershipsRoute = createRoute({
  method: 'get',
  path: '/api/events/{event_id}/memberships',
  tags: ['events'],
  summary: 'Retrieve event hierarchy memberships and schedule',
  description:
    "Retrieve an event's parent events, sub-events, and live/upcoming/past schedule hero resolution.",
  operationId: 'getEventMemberships',
  request: {
    params: z.object({
      event_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'event_id',
            in: 'path',
            required: true,
            description: 'ID of the event.',
            schema: { type: 'integer' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'Event hierarchy memberships',
      content: { 'application/json': { schema: EventMembershipsResponseSchema } },
    },
  },
  security: [],
})

export const postApiEventsEventIdMembershipsRoute = createRoute({
  method: 'post',
  path: '/api/events/{event_id}/memberships',
  tags: ['events'],
  summary: 'Attach a sub-event to a parent event',
  description:
    'Attach an existing event as a sub-event of the given parent event. Requires administrator privileges.\nEnforces self-reference, duplicate, cycle, and maximum depth safeguards.\n\nSuccessful writes log `api_event_membership_create` in the admin API audit log.',
  operationId: 'createEventMembership',
  request: {
    params: z.object({
      event_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'event_id',
            in: 'path',
            required: true,
            description: 'ID of the parent event.',
            schema: { type: 'integer' },
          },
        }),
    }),
    body: {
      description: 'Sub-event membership attributes.',
      content: { 'application/json': { schema: EventMembershipInputSchema } },
    },
  },
  responses: {
    201: {
      description: 'Event membership created',
      content: { 'application/json': { schema: EventMembershipSchema } },
    },
  },
})

export const deleteApiEventsEventIdMembershipsIdRoute = createRoute({
  method: 'delete',
  path: '/api/events/{event_id}/memberships/{id}',
  tags: ['events'],
  summary: 'Detach a sub-event from a parent event',
  description:
    'Remove the membership link between a parent event and a sub-event without deleting either event. Requires administrator privileges.\n\nSuccessful writes log `api_event_membership_destroy` in the admin API audit log.',
  operationId: 'deleteEventMembership',
  request: {
    params: z.object({
      event_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'event_id',
            in: 'path',
            required: true,
            description: 'ID of the parent event.',
            schema: { type: 'integer' },
          },
        }),
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'ID of the event membership.',
            schema: { type: 'integer' },
          },
        }),
    }),
  },
  responses: { 204: { description: 'Event membership deleted' } },
})

export const patchApiEventsEventIdMembershipsIdRoute = createRoute({
  method: 'patch',
  path: '/api/events/{event_id}/memberships/{id}',
  tags: ['events'],
  summary: 'Update a sub-event membership',
  description:
    'Update ordering, track/role label, or featured flag on a sub-event membership. Requires administrator privileges.\n\nSuccessful writes log `api_event_membership_update` in the admin API audit log.',
  operationId: 'updateEventMembership',
  request: {
    params: z.object({
      event_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'event_id',
            in: 'path',
            required: true,
            description: 'ID of the parent event.',
            schema: { type: 'integer' },
          },
        }),
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'ID of the event membership.',
            schema: { type: 'integer' },
          },
        }),
    }),
    body: {
      description: 'Updated membership attributes.',
      content: { 'application/json': { schema: EventMembershipInputSchema } },
    },
  },
  responses: {
    200: {
      description: 'Event membership updated',
      content: { 'application/json': { schema: EventMembershipSchema } },
    },
  },
})

export const patchApiFeedbackMessagesIdRoute = createRoute({
  method: 'patch',
  path: '/api/feedback_messages/{id}',
  tags: ['feedback_messages', 'admin'],
  summary: "Update a feedback message's status (Admin)",
  description:
    'Update the status of a user feedback message or report.\n\n### Feedback Messages Overview:\n- Feedback messages are submitted by users via support forms or content abuse reporting modals.\n- Requires Administrator privileges.\n- Used to track moderation/resolution workflows (e.g. marking a spam report as `Resolved`, `Spam`, or `Ignored`).',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'Unique feedback message ID.',
            schema: { type: 'integer' },
          },
        }),
    }),
    body: {
      description: 'Feedback parameters containing the status updates.',
      content: {
        'application/json': {
          schema: z
            .object({
              feedback_message: z
                .object({ status: z.string() })
                .exactOptional()
                .openapi({ required: ['status'] }),
            })
            .openapi({ required: [] }),
        },
      },
    },
  },
  responses: { 200: { description: 'successful' } },
})

export const getApiFollowsTagsRoute = createRoute({
  method: 'get',
  path: '/api/follows/tags',
  tags: ['followed_tags', 'tags'],
  summary: 'Followed Tags',
  description:
    "Retrieve the list of tags followed by the authenticated user.\n\n        ### Integration & Personalization Guidance:\n        - Requires authentication.\n        - Returns tags in ascending/popularity order based on user interactions.\n        - Useful for customizing the home feed interface, constructing personalized sidebar navigation, or displaying a user's customized topic preferences in a dashboard.",
  operationId: 'getFollowedTags',
  responses: {
    200: {
      description: 'A List of followed tags',
      content: { 'application/json': { schema: z.array(FollowedTagSchema) } },
    },
    401: { description: 'unauthorized' },
  },
})

export const getApiFollowersUsersRoute = createRoute({
  method: 'get',
  path: '/api/followers/users',
  tags: ['followers'],
  summary: 'Followers',
  description:
    'This endpoint allows the client to retrieve a list of the followers they have.\n\n        ### Integration & Pagination Guidance:\n        - "Followers" are other users registered on the platform who follow the authenticated user.\n        - Supports pagination, defaulting to 80 followers per page.\n        - The `sort` query parameter determines the sorting order based on when the follow relationship was established.',
  operationId: 'getFollowers',
  request: {
    query: z.object({
      page: PageParamParamsSchema,
      per_page: PerPageParam30to1000ParamsSchema,
      sort: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'sort',
            in: 'query',
            required: false,
            description:
              'Specifies the sort order for the follow relationship created_at field. Use `created_at` for chronological (oldest first) or `-created_at` for reverse chronological (newest first).',
            schema: { type: 'string' },
            example: 'created_at',
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'A List of followers',
      content: {
        'application/json': {
          schema: z.array(
            z
              .object({
                type_of: z
                  .string()
                  .exactOptional()
                  .openapi({ description: 'user_follower by default' }),
                id: z.int32().exactOptional(),
                user_id: z
                  .int32()
                  .exactOptional()
                  .openapi({ description: "The follower's user id" }),
                name: z.string().exactOptional().openapi({ description: "The follower's name" }),
                path: z
                  .string()
                  .exactOptional()
                  .openapi({ description: "A path to the follower's profile" }),
                profile_image: z
                  .string()
                  .exactOptional()
                  .openapi({ description: 'Profile image (640x640)' }),
              })
              .openapi({ description: 'A follower', required: [] }),
          ),
        },
      },
    },
    401: { description: 'unauthorized' },
  },
})

export const postApiFollowsRoute = createRoute({
  method: 'post',
  path: '/api/follows',
  tags: ['follows'],
  summary: 'Follow users or organizations',
  description:
    'Follow users or organizations in bulk on behalf of the authenticated user.\n\n### Bulk Update Behavior:\n- Accepts arrays of `user_ids` and `organization_ids` in the request body.\n- Performs follow actions for all provided identifiers.\n- Highly efficient for onboarding flows or importing social connections.',
  request: {
    body: {
      description: 'Map containing lists of user and organization IDs to follow.',
      content: {
        'application/json': {
          schema: z
            .object({
              user_ids: z.array(z.int()).exactOptional(),
              organization_ids: z.array(z.int()).exactOptional(),
            })
            .openapi({ required: [] }),
        },
      },
    },
  },
  responses: {
    200: {
      description: 'successful',
      content: {
        'application/json': {
          schema: z.object({ outcome: z.string().exactOptional() }).openapi({ required: [] }),
        },
      },
    },
  },
})

export const getApiHealthChecksAppRoute = createRoute({
  method: 'get',
  path: '/api/health_checks/app',
  tags: ['health_checks'],
  summary: 'Check app health',
  description:
    'Basic application liveness check.\n\n### Usage Guidance:\n- Verifies that the Rails application process is running and responding to requests.\n- Does not check database or cache connectivity.\n- Typically used by load balancers, container orchestrators (like Kubernetes), or uptime checkers to verify container health.',
  request: {
    headers: z.object({
      'health-check-token': z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'health-check-token',
            in: 'header',
            required: false,
            description:
              'Access token required if token-based security is enabled in settings for health checks.',
            schema: { type: 'string' },
          },
        }),
    }),
  },
  responses: { 200: { description: 'successful' } },
  security: [],
})

export const getApiHealthChecksDatabaseRoute = createRoute({
  method: 'get',
  path: '/api/health_checks/database',
  tags: ['health_checks'],
  summary: 'Check database connection',
  description:
    'Database connection health check.\n\n### Usage Guidance:\n- Verifies that the application can successfully query the primary PostgreSQL database.\n- Used to monitor database pool status and connection health.',
  request: {
    headers: z.object({
      'health-check-token': z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'health-check-token',
            in: 'header',
            required: false,
            description:
              'Access token required if token-based security is enabled in settings for health checks.',
            schema: { type: 'string' },
          },
        }),
    }),
  },
  responses: { 200: { description: 'successful' } },
  security: [],
})

export const getApiHealthChecksCacheRoute = createRoute({
  method: 'get',
  path: '/api/health_checks/cache',
  tags: ['health_checks'],
  summary: 'Check cache connection',
  description:
    'Cache connection health check.\n\n### Usage Guidance:\n- Verifies that the application can successfully ping the Redis cache instance.\n- Used to monitor cache and background worker queue connection health.',
  request: {
    headers: z.object({
      'health-check-token': z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'health-check-token',
            in: 'header',
            required: false,
            description:
              'Access token required if token-based security is enabled in settings for health checks.',
            schema: { type: 'string' },
          },
        }),
    }),
  },
  responses: { 200: { description: 'successful' } },
  security: [],
})

export const postApiImagesRoute = createRoute({
  method: 'post',
  path: '/api/images',
  tags: ['images'],
  summary: 'upload an image',
  description:
    "Upload an image and get back a URL hosted by this Forem.\n\n### Using the URL:\n- Embed it in an article's `body_markdown`, e.g. `![A description](URL)`.\n- Set it as an article's cover image by passing it as `main_image` when creating or updating an article.\n\n### Limits:\n- One image per request, sent as `multipart/form-data` in the `image` field.\n- Allowed types: jpg, jpeg, jpe, gif, png, ico, bmp, dng, webp. Max 25MB.\n- Rate limited per user to a configurable number of uploads per configurable window (by default 10 per hour). Exceeding it returns `429` with a `Retry-After` header. Forem admins can change both values, or set the limit to 0 to disable this endpoint.",
  operationId: 'uploadImage',
  request: {
    body: {
      content: {
        'multipart/form-data': {
          schema: z
            .object({
              image: z
                .file()
                .openapi({
                  type: 'string',
                  format: 'binary',
                  description: 'The image file to upload.',
                }),
            })
            .openapi({ required: ['image'] }),
        },
      },
      required: true,
    },
  },
  responses: {
    201: { description: 'created', content: { 'application/json': { schema: ImageUrlSchema } } },
    401: { description: 'unauthorized' },
    422: { description: 'unprocessable' },
    429: { description: 'too many requests' },
  },
})

export const postApiImagesGenerateRoute = createRoute({
  method: 'post',
  path: '/api/images/generate',
  tags: ['images'],
  summary: 'generate an image with AI',
  description:
    "Generate an image from a text prompt and get back a URL hosted by this Forem.\n\nThe image follows this Forem's cover image style and, unless `aspect_ratio` is given, is sized for its cover images. Use the URL in `body_markdown` or as an article's `main_image`, just like an uploaded image.\n\n### Limits:\n- `prompt` is required and may be up to 1000 characters.\n- Rate limited per user to a configurable number of generations per configurable window (by default 3 per day). Every attempt counts, including failed ones. Exceeding it returns `429` with a `Retry-After` header. Forem admins can change both values, or set the limit to 0 to disable this endpoint.\n- Returns `503` if AI image generation is not configured on this Forem.",
  operationId: 'generateImage',
  request: {
    body: {
      content: {
        'application/json': {
          schema: z
            .object({
              prompt: z
                .string()
                .max(1000)
                .openapi({ description: 'A description of the image to generate.' }),
              aspect_ratio: z
                .enum(['1:1', '2:3', '3:2', '3:4', '4:3', '4:5', '5:4', '9:16', '16:9', '21:9'])
                .exactOptional()
                .openapi({
                  description:
                    "Aspect ratio of the image. Defaults to this Forem's cover image shape.",
                }),
            })
            .openapi({ required: ['prompt'] }),
        },
      },
    },
  },
  responses: {
    201: { description: 'created', content: { 'application/json': { schema: ImageUrlSchema } } },
    401: { description: 'unauthorized' },
    422: { description: 'unprocessable' },
    429: { description: 'too many requests' },
    503: { description: 'AI image generation unavailable' },
  },
})

export const getApiInstanceRoute = createRoute({
  method: 'get',
  path: '/api/instance',
  tags: ['instance'],
  summary: 'Retrieve instance configuration details',
  description:
    'Retrieve configuration details for the current Forem instance.\n\n### Instance Metadata:\n- Bypasses authentication.\n- Returns public Forem version, branding parameters, community guidelines references, and supported features configurations.',
  responses: { 200: { description: 'successful' } },
  security: [],
})

export const getApiV1OpenapiJsonRoute = createRoute({
  method: 'get',
  path: '/api/v1/openapi.json',
  tags: ['openapi'],
  summary: 'OpenAPI description',
  description:
    'Retrieve the machine-readable OpenAPI contract for this Forem instance.\n\nAutomated clients should use this document instead of inferring endpoint schemas from responses or errors.',
  operationId: 'getOpenAPIDescription',
  responses: {
    200: {
      description: 'The OpenAPI description',
      content: {
        'application/json': {
          schema: z
            .object({ openapi: z.string(), info: z.looseObject({}), paths: z.looseObject({}) })
            .openapi({ required: ['openapi', 'info', 'paths'] }),
        },
      },
    },
  },
  security: [],
})

export const getApiOrganizationsOrganizationIdArticleAnalyticsRoute = createRoute({
  method: 'get',
  path: '/api/organizations/{organization_id}/article_analytics',
  tags: ['analytics'],
  summary: 'Export article analytics for an organization',
  description:
    'Requires the org_article_analytics organization feature and active membership. Members and admins can export published organization posts with stored lifetime counters. This includes article identifiers, URLs, page views, public reactions and comments. Counters are eventual lifetime totals. updated_at describes the article and is not a cursor for metric changes. Results use the current subforem and ID order. Page size is capped at 100 and page depth at 1000. Pass start and end together (YYYY-MM-DD, UTC, inclusive, at most 90 days) to add a daily series to each article with page views, comments and reactions by category, including reading list saves (counts only). reactions.total includes saves, as in the historical analytics endpoint. Days without activity are returned with zero counts. Daily values come from eventual rollups, so recent days may still be revised. An article whose rollup has not been built yet returns zeros for every day even if it had activity, and its past days can change once the rollup is first populated. Independent posts that mention the organization are excluded. Responses are never cached.',
  operationId: 'getOrganizationArticleAnalytics',
  request: {
    params: z.object({
      organization_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'organization_id',
            in: 'path',
            required: true,
            schema: { type: 'integer' },
          },
        }),
    }),
    query: z.object({
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int().min(1).max(1000),
        )
        .default(1)
        .exactOptional()
        .openapi({
          param: {
            name: 'page',
            in: 'query',
            required: false,
            schema: { type: 'integer', minimum: 1, maximum: 1000, default: 1 },
          },
        }),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int().min(1).max(100),
        )
        .default(30)
        .exactOptional()
        .openapi({
          param: {
            name: 'per_page',
            in: 'query',
            required: false,
            schema: { type: 'integer', minimum: 1, maximum: 100, default: 30 },
          },
        }),
      start: z.iso
        .date()
        .exactOptional()
        .openapi({
          param: {
            name: 'start',
            in: 'query',
            required: false,
            description: 'First day of the daily series (YYYY-MM-DD). Requires end.',
            schema: { type: 'string', format: 'date' },
            example: '2026-03-01',
          },
        }),
      end: z.iso
        .date()
        .exactOptional()
        .openapi({
          param: {
            name: 'end',
            in: 'query',
            required: false,
            description:
              'Last day of the daily series (YYYY-MM-DD), at most 89 days after start. Requires start.',
            schema: { type: 'string', format: 'date' },
            example: '2026-03-31',
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'Organization article metrics',
      content: {
        'application/json': {
          schema: z.array(
            z
              .object({
                id: z.int(),
                title: z.string(),
                path: z.string(),
                url: z.string(),
                user_id: z.int(),
                organization_id: z.int(),
                published_at: z.iso.datetime({ offset: true }),
                updated_at: z.iso.datetime({ offset: true }),
                page_views_count: z.int(),
                public_reactions_count: z.int(),
                comments_count: z.int(),
                daily: z
                  .array(
                    z
                      .object({
                        date: z.iso.date(),
                        page_views: z.int(),
                        comments: z.int(),
                        reactions: z
                          .object({
                            total: z.int(),
                            like: z.int(),
                            readinglist: z.int(),
                            unicorn: z.int(),
                            exploding_head: z.int(),
                            raised_hands: z.int(),
                            fire: z.int(),
                          })
                          .openapi({
                            required: [
                              'total',
                              'like',
                              'readinglist',
                              'unicorn',
                              'exploding_head',
                              'raised_hands',
                              'fire',
                            ],
                          }),
                      })
                      .openapi({ required: ['date', 'page_views', 'comments', 'reactions'] }),
                  )
                  .exactOptional()
                  .openapi({ description: 'Present only when start and end are given.' }),
              })
              .openapi({
                required: [
                  'id',
                  'title',
                  'path',
                  'url',
                  'user_id',
                  'organization_id',
                  'published_at',
                  'updated_at',
                  'page_views_count',
                  'public_reactions_count',
                  'comments_count',
                ],
              }),
          ),
        },
      },
    },
    401: { description: 'Organization membership or feature access required' },
    404: { description: 'Organization not found' },
    422: {
      description: 'Invalid date range',
      content: {
        'application/json': {
          schema: z
            .object({ error: z.string(), status: z.int().openapi({ example: 422 }) })
            .openapi({ required: ['error', 'status'] }),
        },
      },
    },
  },
})

export const getApiOrganizationsOrganizationIdArticleReactionsRoute = createRoute({
  method: 'get',
  path: '/api/organizations/{organization_id}/article_reactions',
  tags: ['organizations'],
  summary: "List reactions on an organization's articles",
  description:
    "Requires the org_article_reactions organization feature and organization admin access. Lists public reactions on the organization's published articles in the current subforem, newest first (created_at, then id). Reading list saves and privileged moderation reactions are never included. Results reflect current reactions, not an event log: removed reactions and reactions from deleted users disappear. Page size is capped at 100 (blank or non-positive values use 30); pages past 1000 return an empty array. Responses are never cached.",
  operationId: 'getOrganizationArticleReactions',
  request: {
    params: z.object({
      organization_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'organization_id',
            in: 'path',
            required: true,
            schema: { type: 'integer' },
          },
        }),
    }),
    query: z.object({
      article_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'article_id',
            in: 'query',
            required: false,
            schema: { type: 'integer' },
            description:
              'Only reactions on this article; must be a positive integer, otherwise 422. Articles outside the organization return no results.',
          },
        }),
      since: z.iso
        .datetime({ offset: true })
        .exactOptional()
        .openapi({
          param: {
            name: 'since',
            in: 'query',
            required: false,
            schema: { type: 'string', format: 'date-time' },
            description:
              'Only reactions created at or after this RFC 3339 timestamp, which must include a UTC offset (for example 2026-11-18T00:00:00Z).',
          },
        }),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int().min(1).max(1000),
        )
        .default(1)
        .exactOptional()
        .openapi({
          param: {
            name: 'page',
            in: 'query',
            required: false,
            schema: { type: 'integer', minimum: 1, maximum: 1000, default: 1 },
          },
        }),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int().min(1).max(100),
        )
        .default(30)
        .exactOptional()
        .openapi({
          param: {
            name: 'per_page',
            in: 'query',
            required: false,
            schema: { type: 'integer', minimum: 1, maximum: 100, default: 30 },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'Article reactions',
      content: {
        'application/json': {
          schema: z.array(
            z
              .object({
                article_id: z.int(),
                category: z.string(),
                created_at: z.iso.datetime({ offset: true }),
                user: z
                  .object({
                    user_id: z.int(),
                    username: z.string(),
                    name: z.string(),
                    github_username: z.string().nullable(),
                    twitter_username: z.string().nullable(),
                  })
                  .openapi({
                    required: [
                      'user_id',
                      'username',
                      'name',
                      'github_username',
                      'twitter_username',
                    ],
                  }),
              })
              .openapi({ required: ['article_id', 'category', 'created_at', 'user'] }),
          ),
        },
      },
    },
    401: { description: 'Organization admin access or feature access required' },
    404: { description: 'Organization not found' },
    422: { description: 'Invalid since timestamp or article_id' },
  },
})

export const getApiOrganizationsUsernameRoute = createRoute({
  method: 'get',
  path: '/api/organizations/{username}',
  tags: ['organizations'],
  summary: 'An organization (by username)',
  description:
    'Retrieve public profile information for a single organization by its username.\n\n### Integration Tip:\n- Bypasses authentication.\n- Returns details like Tech Stack, Tagline, Story, website URLs, and joined date.',
  operationId: 'getOrganization',
  request: {
    params: z.object({
      username: z
        .string()
        .openapi({
          param: {
            name: 'username',
            in: 'path',
            required: true,
            description: 'The unique slugified username of the organization (e.g. `github`).',
            schema: { type: 'string' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'An Organization',
      content: { 'application/json': { schema: z.looseObject({}) } },
    },
    404: { description: 'Not Found' },
  },
  security: [],
})

export const getApiOrganizationsOrganizationIdOrUsernameUsersRoute = createRoute({
  method: 'get',
  path: '/api/organizations/{organization_id_or_username}/users',
  tags: ['organizations', 'users'],
  summary: "Organization's users",
  description:
    "Retrieve a list of public user profiles associated with the organization.\n\n### Path Parameter Options:\n- **organization_id_or_username**: Supports either the organization's unique numerical ID OR its string username (slug).\n- Ideal for displaying team member directory lists on organization/brand pages.",
  operationId: 'getOrgUsers',
  request: {
    params: z.object({
      organization_id_or_username: z
        .string()
        .openapi({
          param: {
            name: 'organization_id_or_username',
            in: 'path',
            required: true,
            description: "The organization's numerical ID or string username.",
            schema: { type: 'string' },
          },
        }),
    }),
    query: z.object({ page: PageParamParamsSchema, per_page: PerPageParam30to1000ParamsSchema }),
  },
  responses: {
    200: {
      description: "An Organization's users (with ID)",
      content: { 'application/json': { schema: z.array(UserSchema) } },
    },
    404: { description: 'Not Found' },
  },
  security: [],
})

export const getApiOrganizationsOrganizationIdOrUsernameListingsRoute = createRoute({
  method: 'get',
  path: '/api/organizations/{organization_id_or_username}/listings',
  tags: ['organizations', 'listings'],
  summary: "Organization's listings",
  description:
    "This endpoint has been retired and always returns an empty array for an existing organization.\n\n### Path Parameter Options:\n- **organization_id_or_username**: Supports either the organization's numerical ID or its string username (slug).",
  operationId: 'getOrgListings',
  request: {
    params: z.object({
      organization_id_or_username: z
        .string()
        .openapi({
          param: {
            name: 'organization_id_or_username',
            in: 'path',
            required: true,
            description: "The organization's numerical ID or string username.",
            schema: { type: 'string' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: "An Organization's listings (with ID)",
      content: { 'application/json': { schema: z.array(z.looseObject({})) } },
    },
    404: { description: 'Not Found' },
  },
  security: [],
})

export const getApiOrganizationsOrganizationIdOrUsernameArticlesRoute = createRoute({
  method: 'get',
  path: '/api/organizations/{organization_id_or_username}/articles',
  tags: ['organizations', 'articles'],
  summary: "Organization's Articles",
  description:
    "Retrieve a list of articles published by the organization.\n\n### Path Parameter Options:\n- **organization_id_or_username**: Supports either the organization's unique numerical ID OR its string username (slug).\n- Returns articles in reverse chronological publication order.\n- Ideal for populating an organization's custom blog feed or publication listing.",
  operationId: 'getOrgArticles',
  request: {
    params: z.object({
      organization_id_or_username: z
        .string()
        .openapi({
          param: {
            name: 'organization_id_or_username',
            in: 'path',
            required: true,
            description: "The organization's numerical ID or string username.",
            schema: { type: 'string' },
          },
        }),
    }),
    query: z.object({ page: PageParamParamsSchema, per_page: PerPageParam30to1000ParamsSchema }),
  },
  responses: {
    200: {
      description: "An Organization's Articles (with ID)",
      content: { 'application/json': { schema: z.array(ArticleIndexSchema) } },
    },
    404: { description: 'Not Found' },
  },
  security: [],
})

export const getApiOrganizationsRoute = createRoute({
  method: 'get',
  path: '/api/organizations',
  tags: ['organizations'],
  summary: 'Organizations',
  description:
    'This endpoint allows the client to retrieve a list of Dev organizations.\n\n  It supports pagination, each page will contain 10 tags by default.',
  operationId: 'getOrganizations',
  request: {
    query: z.object({ page: PageParamParamsSchema, per_page: PerPageParam10to1000ParamsSchema }),
  },
  responses: {
    200: {
      description: 'A list of all organizations',
      content: { 'application/json': { schema: z.array(OrganizationSchema) } },
    },
  },
  security: [],
})

export const postApiOrganizationsRoute = createRoute({
  method: 'post',
  path: '/api/organizations',
  tags: ['organizations'],
  summary: 'Create an Organization',
  description:
    'This endpoint allows the client to create an organization with the provided parameters.\n        It requires a token from a user with `admin` privileges.',
  operationId: 'createOrganization',
  request: {
    body: {
      description: 'Representation of Organization to be created',
      content: { 'application/json': { schema: OrganizationSchema } },
    },
  },
  responses: {
    201: { description: 'Successful' },
    401: { description: 'Unauthorized' },
    422: { description: 'Unprocessable Entity' },
  },
})

export const getApiOrganizationsIdRoute = createRoute({
  method: 'get',
  path: '/api/organizations/{id}',
  tags: ['organizations'],
  summary: 'An organization (by id)',
  description: 'This endpoint allows the client to retrieve a single organization by their id',
  operationId: 'getOrganizationById',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: { name: 'id', in: 'path', required: true, schema: { type: 'integer' } },
        }),
    }),
  },
  responses: {
    200: {
      description: 'An Organization',
      content: { 'application/json': { schema: z.looseObject({}) } },
    },
    404: { description: 'Not Found' },
  },
  security: [],
})

export const putApiOrganizationsIdRoute = createRoute({
  method: 'put',
  path: '/api/organizations/{id}',
  tags: ['organizations'],
  summary: 'Update an organization by id',
  description: 'This endpoint allows the client to update an existing organization.',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'The ID of the organization to update.',
            schema: { type: 'integer', format: 'int32', minimum: 1 },
            example: 123,
          },
        }),
    }),
    body: {
      description: 'Representation of Organization to be updated',
      content: { 'application/json': { schema: OrganizationSchema } },
    },
  },
  responses: {
    200: { description: 'An Organization' },
    401: { description: 'Unauthorized' },
    404: { description: 'organization Not Found' },
    422: { description: 'Unprocessable Entity' },
  },
})

export const deleteApiOrganizationsIdRoute = createRoute({
  method: 'delete',
  path: '/api/organizations/{id}',
  tags: ['organizations'],
  summary: 'Delete an Organization by id',
  description: 'This endpoint allows the client to delete a single organization, specified by id',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'The ID of the organization.',
            schema: { type: 'integer', format: 'int32', minimum: 1 },
            example: 1,
          },
        }),
    }),
  },
  responses: { 200: { description: 'successful' }, 401: { description: 'unauthorized' } },
})

export const getApiPagesRoute = createRoute({
  method: 'get',
  path: '/api/pages',
  tags: ['pages'],
  summary: 'show details for all pages',
  description:
    'Retrieve details for all Page objects in the system.\n\n        ### Pages Overview:\n        - Pages are custom static or dynamic views hosted on the Forem instance.\n        - Publicly visible unless restricted; pages belonging to unpublished events require page or event admin authentication.\n        - Helpful for building custom menus, rendering site policies, or embedding custom forms.\n        - Embed-only HTML pages (`template: "embed_html"`) are never included in this listing.\n\n        ### Organization embed pages:\n        Pass `kind=embed` with `organization_id` to list that organization\'s embed-only HTML pages instead, ordered by creation and including `body_html`, so a client can compare content before updating. This requires authentication as a site page admin, or, when the organization pages feature is enabled for the organization, as one of its admins or a holder of the `Resource Admin: OrganizationPageManagement` role. Other callers receive `401`, and responses are sent with `Cache-Control: private, no-store`.',
  request: {
    query: z.object({
      organization_id: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .exactOptional()
        .openapi({
          param: {
            name: 'organization_id',
            in: 'query',
            required: false,
            description:
              'Filter pages belonging to a specific organization ID, ordered by position.',
            schema: { type: 'integer', format: 'int64' },
          },
        }),
      event_id: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .exactOptional()
        .openapi({
          param: {
            name: 'event_id',
            in: 'query',
            required: false,
            description: 'Filter pages belonging to a specific event ID, ordered by position.',
            schema: { type: 'integer', format: 'int64' },
          },
        }),
      kind: z
        .literal('embed')
        .exactOptional()
        .openapi({
          param: {
            name: 'kind',
            in: 'query',
            required: false,
            description:
              "Set to `embed` with `organization_id` to list the organization's embed-only HTML pages. Requires authorization.",
            schema: { type: 'string', enum: ['embed'] },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'successful',
      content: { 'application/json': { schema: z.array(PageSchema) } },
    },
    401: { description: 'unauthorized embed page listing' },
  },
  security: [],
})

export const postApiPagesRoute = createRoute({
  method: 'post',
  path: '/api/pages',
  tags: ['pages'],
  summary: 'pages',
  description:
    'Create a new custom page. Requires site administrative privileges, or organization admin privileges for the specified `organization_id` (when the organization pages feature is enabled). Holders of the `Resource Admin: OrganizationPageManagement` role can also create pages of any organization with the organization pages feature enabled, without being a member; those writes add `via` and `organization_id` to the audit log entry.  Successful writes log `api_page_create` with the actor and target ids in the admin API audit log.\n\n        ### Body Parameter Guidelines:\n        - **title**: Heading displayed at the top of the page.\n        - **slug**: URL path identifier. Must be unique and URL-safe. For organization pages, scoped under `{org_slug}/{suffix}` (with the first page defaulting to `{org_slug}/readme`). For event pages, scoped under `events/{event_name_slug}/{event_variation_slug}/{suffix}` (with `.../readme` acting as the optional Showcase/README landing view).\n        - **body_markdown**: Content written in Markdown format.\n        - **body_json**: Optional JSON payload for API-consumed/structured data pages.\n        - **is_top_level_path**: Set to `true` to serve the page directly at the root (e.g. `/{slug}`) instead of under the default namespace `/page/{slug}`. Use with caution to avoid namespace collisions with core Forem paths.\n        - **template**: Layout styling options (`contained` or custom layouts). Organization Markdown pages always use `full_within_layout`; send `embed_html` to create an organization embed page (see below).\n        - **organization_id**: Optional ID of the organization this page belongs to.\n        - **event_id**: Optional ID of the event this page belongs to.\n        - **position**: Optional display order position for organization or event pages.\n        - **show_in_navigation**: Whether the page appears in organization or event tabs. Defaults to true. Only non-Showcase organization or event pages can set false. Hidden pages remain public at their URL and through the API.\n\n        ### Organization embed pages:\n        Send `template: "embed_html"` with `organization_id` to create an embed-only HTML page, served only inside sandboxed iframes through `{% embed %}`. The same callers who manage the organization\'s pages can create one, and site page admins must supply `organization_id` too.\n        - Only `title`, `description`, `body_html` and `slug` (or `slug_suffix`) are used. The slug is always `{org_slug}/embed/{suffix}`, and either the suffix or the full slug is accepted.\n        - `body_html` is stored as is and never rendered as Markdown or Liquid. It must be at most 256 KB and stay within the HTML nesting depth and element count limits.\n        - An organization can have at most 50 embed pages.\n        - The template is fixed at creation: an embed page can never become a Markdown page, and a Markdown page can never become an embed page.',
  request: {
    body: {
      description: 'Page parameters.',
      content: {
        'application/json': {
          schema: z
            .object({
              title: z.string().exactOptional().openapi({ description: 'Title of the page' }),
              slug: z
                .string()
                .exactOptional()
                .openapi({
                  description: 'Used to link to this page in URLs, must be unique and URL-safe',
                }),
              description: z
                .string()
                .exactOptional()
                .openapi({ description: 'For internal use, helps similar pages from one another' }),
              body_markdown: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'The text (in markdown) of the page (required unless the template is embed_html)',
                }),
              body_html: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'For embed_html organization pages, the HTML document (required for them)',
                }),
              slug_suffix: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'For organization pages, the part of the slug after the organization prefix',
                }),
              body_json: z
                .string()
                .exactOptional()
                .openapi({ description: 'For JSON pages, the JSON body' }),
              is_top_level_path: z
                .boolean()
                .exactOptional()
                .openapi({
                  description:
                    "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
                }),
              organization_id: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  description: 'The ID of the organization the page belongs to',
                }),
              event_id: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  description: 'The ID of the event the page belongs to',
                }),
              position: z
                .int32()
                .exactOptional()
                .openapi({ description: 'Display order position for organization pages' }),
              show_in_navigation: z
                .boolean()
                .default(true)
                .exactOptional()
                .openapi({
                  description:
                    'Whether the page appears in organization tabs. Defaults to true. Only non-Showcase organization pages can set false. Hidden pages remain public at their URL and through the API.',
                }),
              template: z
                .enum([
                  'contained',
                  'full_within_layout',
                  'nav_bar_included',
                  'json',
                  'css',
                  'txt',
                  'embed_html',
                ])
                .default('contained')
                .exactOptional()
                .openapi({ description: 'Controls what kind of layout the page is rendered in' }),
            })
            .openapi({ required: [] }),
        },
      },
    },
  },
  responses: {
    200: { description: 'successful' },
    401: { description: 'unauthorized' },
    422: { description: 'unprocessable' },
  },
})

export const getApiPagesIdRoute = createRoute({
  method: 'get',
  path: '/api/pages/{id}',
  tags: ['pages'],
  summary: 'show details for a page',
  description:
    'Retrieve details for a single Page object specified by ID. Embed-only HTML pages (`template: "embed_html"`) return `404` unless the caller is authenticated and may manage the organization\'s pages (see `GET /api/pages` with `kind=embed`).',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'The unique ID of the page.',
            schema: { type: 'integer', format: 'int32', minimum: 1 },
            example: 1,
          },
        }),
    }),
  },
  responses: {
    200: { description: 'successful', content: { 'application/json': { schema: PageSchema } } },
  },
  security: [],
})

export const putApiPagesIdRoute = createRoute({
  method: 'put',
  path: '/api/pages/{id}',
  tags: ['pages'],
  summary: 'update details for a page',
  description:
    "Update an existing page's details by ID. `show_in_navigation` controls organization tabs only. Hidden pages remain public at their URL and through the API. Only non-Showcase organization pages can set it to false. Requires site administrative privileges, or organization admin privileges for pages belonging to an organization. Holders of the `Resource Admin: OrganizationPageManagement` role can also update pages of any organization with the organization pages feature enabled, without being a member; those writes add `via` and `organization_id` to the audit log entry. For embed-only HTML pages, only `title`, `description`, `body_html` and `slug` (or `slug_suffix`) are used, the slug stays under `{org_slug}/embed/`, and changing `template` returns `422`; callers who cannot manage the organization's pages receive `404`.  Successful writes log `api_page_update` with the actor and target ids in the admin API audit log.",
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'The ID of the page to update.',
            schema: { type: 'integer', format: 'int32', minimum: 1 },
            example: 1,
          },
        }),
    }),
    body: {
      description: 'Representation of Page to be updated',
      content: { 'application/json': { schema: PageSchema } },
    },
  },
  responses: {
    200: { description: 'successful', content: { 'application/json': { schema: PageSchema } } },
    401: { description: 'unauthorized' },
    422: { description: 'unprocessable' },
  },
})

export const deleteApiPagesIdRoute = createRoute({
  method: 'delete',
  path: '/api/pages/{id}',
  tags: ['pages'],
  summary: 'remove a page',
  description:
    'Delete a custom page from the system by ID, including organization embed-only HTML pages. Requires site administrative privileges, or organization admin privileges for pages belonging to an organization. The `Resource Admin: OrganizationPageManagement` role cannot delete pages.  Successful writes log `api_page_destroy` with the actor and target ids in the admin API audit log.',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'The ID of the page to delete.',
            schema: { type: 'integer', format: 'int32', minimum: 1 },
            example: 1,
          },
        }),
    }),
  },
  responses: {
    200: { description: 'successful', content: { 'application/json': { schema: PageSchema } } },
    401: { description: 'unauthorized' },
    422: { description: 'unprocessable' },
  },
})

export const postApiPagesPreviewRoute = createRoute({
  method: 'post',
  path: '/api/pages/preview',
  tags: ['pages'],
  summary: 'preview a page',
  description:
    "Render a page's Markdown (including organization Liquid tags when `organization_id` is supplied) into HTML without saving it. Requires site administrative privileges, or, for the supplied `organization_id` when the organization pages feature is enabled, organization admin privileges or the `Resource Admin: OrganizationPageManagement` role.",
  operationId: 'previewPage',
  request: {
    body: {
      description: 'Page content to preview.',
      content: {
        'application/json': {
          schema: z
            .object({
              body_markdown: z
                .string()
                .exactOptional()
                .openapi({ description: 'The text (in markdown) of the page' }),
              body_html: z
                .string()
                .nullable()
                .exactOptional()
                .openapi({
                  description: 'Raw HTML for site admin pages when body_markdown is omitted',
                }),
              organization_id: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .nullable()
                .exactOptional()
                .openapi({
                  type: ['integer', 'null'],
                  format: 'int64',
                  description:
                    'The ID of the organization the page belongs to, if previewing an organization page',
                }),
            })
            .openapi({ required: [] }),
        },
      },
    },
  },
  responses: {
    200: {
      description: 'successful',
      content: {
        'application/json': {
          schema: z
            .object({ processed_html: z.string().exactOptional() })
            .openapi({ required: [] }),
        },
      },
    },
    401: { description: 'unauthorized' },
    422: { description: 'unprocessable' },
  },
})

export const getApiPodcastEpisodesRoute = createRoute({
  method: 'get',
  path: '/api/podcast_episodes',
  tags: ['podcast_episodes'],
  summary: 'Podcast Episodes',
  description:
    'Retrieve a list of podcast episodes published on the platform.\n\n        ### Integration Guidance:\n        - Bypasses authentication (can be accessed publicly).\n        - Only returns active episodes belonging to published/reachable podcasts.\n        - Episodes are returned in reverse chronological order based on their publication date.\n        - The `username` query parameter is the unique slug of the podcast channel (e.g. `codenewbie`).\n\n        It supports pagination, each page will contain 30 episodes by default.',
  operationId: 'getPodcastEpisodes',
  request: {
    query: z.object({
      page: PageParamParamsSchema,
      per_page: PerPageParam30to1000ParamsSchema,
      username: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'username',
            in: 'query',
            required: false,
            description:
              "Filters episodes by the unique slug (username) of the podcast (e.g. 'codenewbie').",
            schema: { type: 'string' },
            example: 'codenewbie',
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'A List of Podcast episodes filtered by username',
      content: { 'application/json': { schema: z.array(PodcastEpisodeIndexSchema) } },
    },
    404: { description: 'Unknown Podcast username' },
  },
  security: [],
})

export const getApiProfileImagesUsernameRoute = createRoute({
  method: 'get',
  path: '/api/profile_images/{username}',
  tags: ['profile images'],
  summary: 'A Users or organizations profile image',
  description:
    'Retrieve the profile image URL and configuration for a user or organization by username.\n\n        ### Integration Details:\n        - Bypasses authentication.\n        - Convenient for quickly displaying avatars/icons in comments lists, headers, or sidebar elements without requesting the full user profile model.',
  operationId: 'getProfileImage',
  request: {
    params: z.object({
      username: z
        .string()
        .openapi({
          param: {
            name: 'username',
            in: 'path',
            required: true,
            description: 'The unique username of the target user or organization.',
            schema: { type: 'string' },
            example: 'janedoe',
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'An object containing profile image details',
      content: { 'application/json': { schema: z.looseObject({}) } },
    },
    404: { description: 'Resource Not Found' },
  },
})

export const postApiReactionsToggleRoute = createRoute({
  method: 'post',
  path: '/api/reactions/toggle',
  tags: ['reactions'],
  summary: 'toggle reaction',
  description:
    'Toggle a reaction on a target resource (Article, Comment, or User) on behalf of the authenticated user.\n\n        ### Toggle Logic:\n        - **First Request**: Creates a new reaction of the specified category on the reactable target.\n        - **Second Request (with same parameters)**: Deletes the existing reaction.\n        - Particularly useful for simple, interactive UI buttons like "Like", "Unicorn", or "Save" where clicking toggles the active state.',
  request: {
    query: z.object({
      category: z
        .enum(['like', 'unicorn', 'exploding_head', 'raised_hands', 'fire'])
        .openapi({
          param: {
            name: 'category',
            in: 'query',
            required: true,
            description:
              'The type of reaction (e.g. `like` for standard likes, `unicorn` for outstanding posts, `save` for bookmarking to the reading list).',
            schema: {
              type: 'string',
              enum: ['like', 'unicorn', 'exploding_head', 'raised_hands', 'fire'],
            },
          },
        }),
      reactable_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32(),
        )
        .openapi({
          param: {
            name: 'reactable_id',
            in: 'query',
            required: true,
            description:
              'The unique numerical ID of the target resource (Article, Comment, or User) being reacted to.',
            schema: { type: 'integer', format: 'int32' },
          },
        }),
      reactable_type: z
        .enum(['Comment', 'Article', 'User'])
        .openapi({
          param: {
            name: 'reactable_type',
            in: 'query',
            required: true,
            description:
              'The class name of the target resource being reacted to (e.g. `Article`, `Comment`, `User`).',
            schema: { type: 'string', enum: ['Comment', 'Article', 'User'] },
          },
        }),
    }),
  },
  responses: { 200: { description: 'successful' }, 401: { description: 'unauthorized' } },
})

export const postApiReactionsRoute = createRoute({
  method: 'post',
  path: '/api/reactions',
  tags: ['reactions'],
  summary: 'create reaction',
  description:
    'Create a reaction on a target resource (Article, Comment, or User) on behalf of the authenticated user.\n\n        ### Usage Details:\n        - Unlike the toggle endpoint, this endpoint is idempotent: multiple requests to react with the same category to the same target will return the existing reaction without deleting it.',
  request: {
    query: z.object({
      category: z
        .enum(['like', 'unicorn', 'exploding_head', 'raised_hands', 'fire'])
        .openapi({
          param: {
            name: 'category',
            in: 'query',
            required: true,
            description:
              'The type of reaction (e.g. `like` for standard likes, `unicorn` for outstanding posts, `save` for bookmarking to the reading list).',
            schema: {
              type: 'string',
              enum: ['like', 'unicorn', 'exploding_head', 'raised_hands', 'fire'],
            },
          },
        }),
      reactable_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32(),
        )
        .openapi({
          param: {
            name: 'reactable_id',
            in: 'query',
            required: true,
            description:
              'The unique numerical ID of the target resource (Article, Comment, or User) being reacted to.',
            schema: { type: 'integer', format: 'int32' },
          },
        }),
      reactable_type: z
        .enum(['Comment', 'Article', 'User'])
        .openapi({
          param: {
            name: 'reactable_type',
            in: 'query',
            required: true,
            description:
              'The class name of the target resource being reacted to (e.g. `Article`, `Comment`, `User`).',
            schema: { type: 'string', enum: ['Comment', 'Article', 'User'] },
          },
        }),
    }),
  },
  responses: { 200: { description: 'successful' }, 401: { description: 'unauthorized' } },
})

export const getApiReadinglistRoute = createRoute({
  method: 'get',
  path: '/api/readinglist',
  tags: ['readinglist'],
  summary: 'Readinglist',
  description:
    'Retrieve the list of articles saved to the authenticated user\'s reading list.\n\n        ### Integration Guidance:\n        - Requires authentication.\n        - Under the hood, this endpoint retrieves articles that the user has reacted to with the `"save"` reaction category.\n        - Supports pagination, defaulting to 30 articles per page.\n        - Returned objects conform to the standard `ArticleIndex` schema.',
  operationId: 'getReadinglist',
  request: {
    query: z.object({ page: PageParamParamsSchema, per_page: PerPageParam30to1000ParamsSchema }),
  },
  responses: {
    200: {
      description: 'A list of articles in the users readinglist',
      content: { 'application/json': { schema: z.array(ArticleIndexSchema) } },
    },
    401: { description: 'Unauthorized' },
  },
})

export const getApiRecommendedArticlesListsRoute = createRoute({
  method: 'get',
  path: '/api/recommended_articles_lists',
  tags: ['recommended_articles_lists'],
  summary: 'Retrieve all recommended articles lists',
  description:
    'Retrieve a list of all recommended articles lists configured in the system.\n\n### Overview:\n- Recommended Articles Lists are curated selections of articles pinned or recommended in layout regions (e.g. `main_feed` or `sidebar`).\n- Supports search by list name and standard query pagination.\n- Requires Administrator privileges.',
  request: {
    query: z.object({
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'page',
            in: 'query',
            required: false,
            description: 'Pagination page index.',
            schema: { type: 'integer' },
          },
        }),
      search: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'search',
            in: 'query',
            required: false,
            description: 'Search term to match against recommended list names.',
            schema: { type: 'string' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'successful',
      content: { 'application/json': { schema: z.array(RecommendedArticlesListSchema) } },
    },
  },
})

export const postApiRecommendedArticlesListsRoute = createRoute({
  method: 'post',
  path: '/api/recommended_articles_lists',
  tags: ['recommended_articles_lists'],
  summary: 'Create or update a recommended articles list',
  description:
    'Create a new recommended articles list or update an existing one. Requires Administrator privileges.\n\n### Body Parameter Guidelines:\n- **name**: Curated list title or label (e.g. "Editor\'s Choice").\n- **placement_area**: Target UI layout region (e.g. `main_feed`, `sidebar_top`, `onboarding`).\n- **expires_at**: ISO 8601 timestamp after which the list recommendation automatically expires.\n- **user_id**: Owner/curator numeric user ID.\n- **article_ids**: Staged array of numeric article IDs to include in the recommendation sequence.',
  request: {
    body: {
      description: 'Curated recommended list details.',
      content: {
        'application/json': {
          schema: z
            .object({
              name: z.string().exactOptional(),
              placement_area: z.string(),
              expires_at: z.iso.datetime({ offset: true }).exactOptional(),
              user_id: z.int(),
              article_ids: z.array(z.int()).exactOptional(),
            })
            .openapi({ required: ['user_id', 'placement_area'] }),
        },
      },
    },
  },
  responses: {
    201: {
      description: 'created',
      content: { 'application/json': { schema: RecommendedArticlesListSchema } },
    },
  },
})

export const getApiRecommendedArticlesListsIdRoute = createRoute({
  method: 'get',
  path: '/api/recommended_articles_lists/{id}',
  tags: ['recommended_articles_lists'],
  summary: 'Retrieve details of a recommended articles list',
  description:
    'Retrieve full details and nested article lists for a specific recommended articles list by ID. Requires Admin credentials.',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'Unique list numeric ID.',
            schema: { type: 'integer' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'successful',
      content: { 'application/json': { schema: RecommendedArticlesListSchema } },
    },
  },
})

export const patchApiRecommendedArticlesListsIdRoute = createRoute({
  method: 'patch',
  path: '/api/recommended_articles_lists/{id}',
  tags: ['recommended_articles_lists'],
  summary: 'Update a recommended articles list',
  description: 'Update an existing recommended articles list by ID. Requires Admin credentials.',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'Unique list numeric ID.',
            schema: { type: 'integer' },
          },
        }),
    }),
    body: {
      description: 'Updated list parameters.',
      content: {
        'application/json': {
          schema: z
            .object({
              name: z.string().exactOptional(),
              placement_area: z.string().exactOptional(),
              expires_at: z.iso.datetime({ offset: true }).exactOptional(),
              user_id: z.int().exactOptional(),
              article_ids: z.array(z.int()).exactOptional(),
            })
            .openapi({ required: [] }),
        },
      },
    },
  },
  responses: {
    200: {
      description: 'successful',
      content: { 'application/json': { schema: RecommendedArticlesListSchema } },
    },
  },
})

export const getApiRelatedArticlesRoute = createRoute({
  method: 'get',
  path: '/api/related_articles',
  tags: ['articles'],
  summary: 'Discover public community articles',
  description:
    'Requires active membership and the org_related_articles feature for organization_id. Query supports up to five comma-separated alternative names and date bounds. In keyword matching, a name of several words matches those words next to each other; hybrid semantic candidates are not phrase-filtered and need not contain the phrase. Page size is capped at 100, page at 1000. Keyword mode sorts newest first unless sort=relevance. Each result carries discovery_rank, a relevance score comparable within one response but not across responses. Hybrid mode fuses at most 100 keyword and 100 semantic candidates using reciprocal rank fusion; it is not an exhaustive export. Semantic candidates require cosine distance <= 0.4. Query embeddings are cached for one hour. Missing vectors remain eligible for keyword matches; provider failures fall back to keyword. X-Discovery-Mode reports the effective mode; hybrid also returns X-Discovery-Candidate-Limit: 200 and X-Discovery-Exhaustive: false. discovery_match identifies keyword/semantic sources. Visibility, community, score and publication-date filters apply before candidate limits. Keyword matches include author/org metadata and are not literal body-mention counts.',
  operationId: 'getRelatedArticles',
  request: {
    query: z.object({
      organization_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'organization_id',
            in: 'query',
            required: true,
            schema: { type: 'integer' },
            description: 'Organization granting discovery access; caller must be an active member.',
          },
        }),
      mode: z
        .enum(['keyword', 'hybrid'])
        .default('keyword')
        .exactOptional()
        .openapi({
          param: {
            name: 'mode',
            in: 'query',
            required: false,
            schema: { type: 'string', enum: ['keyword', 'hybrid'], default: 'keyword' },
          },
        }),
      q: z
        .string()
        .max(500)
        .openapi({
          param: {
            name: 'q',
            in: 'query',
            required: true,
            schema: { type: 'string', maxLength: 500 },
            description:
              'Technology names, for example PostgreSQL,Postgres. Up to five comma-separated searches. In keyword matching, a search of several words matches those words next to each other, so Tiger Data matches that phrase rather than mentions of tiger and data separately; hybrid semantic candidates are not phrase-filtered and need not contain the phrase.',
          },
        }),
      sort: z
        .enum(['recent', 'relevance'])
        .default('recent')
        .exactOptional()
        .openapi({
          param: {
            name: 'sort',
            in: 'query',
            required: false,
            schema: { type: 'string', enum: ['recent', 'relevance'], default: 'recent' },
            description:
              'recent returns newest first. relevance ranks by match strength, which accounts for how often a term occurs and whether it appears in the title rather than the body.',
          },
        }),
      start: z.iso
        .date()
        .exactOptional()
        .openapi({
          param: {
            name: 'start',
            in: 'query',
            required: false,
            schema: { type: 'string', format: 'date' },
            description: 'Inclusive publication date (YYYY-MM-DD).',
          },
        }),
      end: z.iso
        .date()
        .exactOptional()
        .openapi({
          param: {
            name: 'end',
            in: 'query',
            required: false,
            schema: { type: 'string', format: 'date' },
            description: 'Inclusive publication date (YYYY-MM-DD).',
          },
        }),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int().min(1).max(1000),
        )
        .default(1)
        .exactOptional()
        .openapi({
          param: {
            name: 'page',
            in: 'query',
            required: false,
            schema: { type: 'integer', minimum: 1, maximum: 1000, default: 1 },
          },
        }),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int().min(1).max(100),
        )
        .default(30)
        .exactOptional()
        .openapi({
          param: {
            name: 'per_page',
            in: 'query',
            required: false,
            schema: { type: 'integer', minimum: 1, maximum: 100, default: 30 },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'Public articles',
      content: {
        'application/json': {
          schema: z.array(
            ArticleIndexSchema.and(
              z
                .object({
                  discovery_match: z.array(z.enum(['keyword', 'semantic'])),
                  discovery_rank: z
                    .number()
                    .exactOptional()
                    .openapi({
                      description: 'Relevance score, comparable within one response only.',
                    }),
                })
                .openapi({ required: ['discovery_match'] }),
            ),
          ),
        },
      },
    },
    401: { description: 'Authentication required' },
    404: { description: 'Organization not found' },
    422: { description: 'Invalid query or date interval' },
  },
})

export const getApiAdminRequestRedirectsRoute = createRoute({
  method: 'get',
  path: '/api/admin/request_redirects',
  tags: ['request_redirects', 'admin'],
  summary: 'Retrieve all request redirects (Admin)',
  description:
    'Retrieve a list of all request redirects configured on the platform.\n\n### Redirects Overview:\n- Redirects map incoming HTTP request paths or domains to specific target destination URLs (301 or 302 redirects).\n- Primarily used for managing vanity URLs, legacy path support, or domain migrations.\n- Requires Administrator privileges.',
  request: {
    query: z.object({
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'page',
            in: 'query',
            required: false,
            description: 'Pagination page index.',
            schema: { type: 'integer' },
          },
        }),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'per_page',
            in: 'query',
            required: false,
            description: 'Number of items to return per page.',
            schema: { type: 'integer' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'successful',
      content: { 'application/json': { schema: z.array(RequestRedirectSchema) } },
    },
  },
})

export const postApiAdminRequestRedirectsRoute = createRoute({
  method: 'post',
  path: '/api/admin/request_redirects',
  tags: ['request_redirects', 'admin'],
  summary: 'Create a request redirect (Admin)',
  description:
    'Create a new request redirect route. Requires Administrator privileges.\n\n### Body Parameter Guidelines:\n- **original_url**: The source path (e.g. `/old-page`) to intercept.\n- **destination_url**: The target destination (e.g. `https://myforem.com/new-page`) to redirect users to.\n- **request_domain**: The domain scope (e.g. `dev.to`) where this redirect rule applies.',
  request: {
    body: {
      description: 'Redirect routing parameters.',
      content: {
        'application/json': {
          schema: z
            .object({
              request_redirect: z
                .object({
                  original_url: z.string(),
                  destination_url: z.string(),
                  request_domain: z.string(),
                })
                .exactOptional()
                .openapi({ required: ['original_url', 'destination_url', 'request_domain'] }),
            })
            .openapi({ required: [] }),
        },
      },
    },
  },
  responses: {
    201: {
      description: 'created',
      content: { 'application/json': { schema: RequestRedirectSchema } },
    },
  },
})

export const getApiAdminRequestRedirectsIdRoute = createRoute({
  method: 'get',
  path: '/api/admin/request_redirects/{id}',
  tags: ['request_redirects', 'admin'],
  summary: "Retrieve a request redirect's details (Admin)",
  description:
    'Retrieve details of a single request redirect route by ID. Requires Admin credentials.',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'Unique redirect ID.',
            schema: { type: 'integer' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'successful',
      content: { 'application/json': { schema: RequestRedirectSchema } },
    },
  },
})

export const deleteApiAdminRequestRedirectsIdRoute = createRoute({
  method: 'delete',
  path: '/api/admin/request_redirects/{id}',
  tags: ['request_redirects', 'admin'],
  summary: 'Delete a request redirect (Admin)',
  description:
    'Delete a request redirect route, disabling the routing intercept immediately. Requires Admin credentials.',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'Unique redirect ID to delete.',
            schema: { type: 'integer' },
          },
        }),
    }),
  },
  responses: { 204: { description: 'no content' } },
})

export const patchApiAdminRequestRedirectsIdRoute = createRoute({
  method: 'patch',
  path: '/api/admin/request_redirects/{id}',
  tags: ['request_redirects', 'admin'],
  summary: 'Update a request redirect (Admin)',
  description:
    'Update details (paths or domain scope) of an existing redirect route by ID. Requires Admin credentials.',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'Unique redirect ID to update.',
            schema: { type: 'integer' },
          },
        }),
    }),
    body: {
      description: 'Updated redirect routing parameters.',
      content: {
        'application/json': {
          schema: z
            .object({
              request_redirect: z
                .object({
                  original_url: z.string().exactOptional(),
                  destination_url: z.string().exactOptional(),
                  request_domain: z.string().exactOptional(),
                })
                .exactOptional()
                .openapi({ required: [] }),
            })
            .openapi({ required: [] }),
        },
      },
    },
  },
  responses: {
    200: {
      description: 'successful',
      content: { 'application/json': { schema: RequestRedirectSchema } },
    },
  },
})

export const getApiSubforemsRoute = createRoute({
  method: 'get',
  path: '/api/subforems',
  tags: ['subforems'],
  summary: 'Retrieve all discoverable subforems',
  description:
    'Retrieve a list of all discoverable subforems/communities.\n\n### Subforems Overview:\n- Subforems represent distinct sub-communities or specialized sections hosted within the Forem instance.\n- Bypasses authentication (can be accessed publicly).\n- Returns list of names, slugs, color schemes, and target interests.',
  responses: {
    200: {
      description: 'successful',
      content: { 'application/json': { schema: z.array(SubforemSchema) } },
    },
  },
  security: [],
})

export const getApiSurveysRoute = createRoute({
  method: 'get',
  path: '/api/surveys',
  tags: ['surveys'],
  summary: 'List surveys',
  description:
    'Retrieve a list of surveys configured on the platform.\n\n### Surveys Overview:\n- Surveys are admin-defined questionnaires consisting of multiple choice or text polls.\n- Requires Administrator authorization.\n- Supports standard pagination controls and active status filtering.',
  operationId: 'getSurveys',
  request: {
    query: z.object({
      page: PageParamParamsSchema,
      per_page: PerPageParam30to1000ParamsSchema,
      active: z
        .stringbool()
        .exactOptional()
        .openapi({
          param: {
            name: 'active',
            in: 'query',
            required: false,
            description: 'Filter by active status. Omit to return all surveys.',
            schema: { type: 'boolean' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'A list of surveys',
      content: { 'application/json': { schema: z.array(SurveySchema) } },
    },
    401: { description: 'Unauthorized' },
  },
})

export const postApiSurveysRoute = createRoute({
  method: 'post',
  path: '/api/surveys',
  tags: ['surveys'],
  summary: 'Create a survey',
  description:
    'Create a new survey with optional nested polls and poll options. Requires Administrator privileges.',
  request: {
    body: {
      description: 'Survey properties to create.',
      content: { 'application/json': { schema: SurveyInputSchema } },
    },
  },
  responses: {
    201: {
      description: 'Created',
      content: { 'application/json': { schema: SurveyWithPollsSchema } },
    },
    401: { description: 'Unauthorized' },
    422: { description: 'Unprocessable Entity' },
  },
})

export const getApiSurveysIdOrSlugRoute = createRoute({
  method: 'get',
  path: '/api/surveys/{id_or_slug}',
  tags: ['surveys'],
  summary: 'A survey with polls',
  description:
    'Retrieve a single survey (by ID or slug) with its nested structure.\n\n### Nested Format Details:\n- Returns the target Survey object including all associated Polls, multiple choice options, and configuration states.\n- Requires Administrator authorization.',
  operationId: 'getSurveyByIdOrSlug',
  request: {
    params: z.object({
      id_or_slug: z
        .string()
        .openapi({
          param: {
            name: 'id_or_slug',
            in: 'path',
            required: true,
            description: 'The ID or slug of the survey.',
            schema: { type: 'string' },
            example: 'community-pulse-2026',
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'A survey with nested polls and options',
      content: { 'application/json': { schema: SurveyWithPollsSchema } },
    },
    401: { description: 'Unauthorized' },
    404: { description: 'Not found' },
  },
})

export const deleteApiSurveysIdOrSlugRoute = createRoute({
  method: 'delete',
  path: '/api/surveys/{id_or_slug}',
  tags: ['surveys'],
  summary: 'Delete a survey',
  description: 'Delete an existing survey. Requires Administrator privileges.',
  request: {
    params: z.object({
      id_or_slug: z
        .string()
        .openapi({
          param: {
            name: 'id_or_slug',
            in: 'path',
            required: true,
            description: 'The ID or slug of the survey.',
            schema: { type: 'string' },
          },
        }),
    }),
  },
  responses: {
    204: { description: 'No Content' },
    401: { description: 'Unauthorized' },
    404: { description: 'Not Found' },
    422: { description: 'Unprocessable Entity' },
  },
})

export const patchApiSurveysIdOrSlugRoute = createRoute({
  method: 'patch',
  path: '/api/surveys/{id_or_slug}',
  tags: ['surveys'],
  summary: 'Update a survey',
  description:
    'Update an existing survey, including its polls and options. Requires Administrator privileges.',
  request: {
    params: z.object({
      id_or_slug: z
        .string()
        .openapi({
          param: {
            name: 'id_or_slug',
            in: 'path',
            required: true,
            description: 'The ID or slug of the survey.',
            schema: { type: 'string' },
          },
        }),
    }),
    body: {
      description: 'Survey properties to update.',
      content: { 'application/json': { schema: SurveyInputSchema } },
    },
  },
  responses: {
    200: {
      description: 'Successful',
      content: { 'application/json': { schema: SurveyWithPollsSchema } },
    },
    401: { description: 'Unauthorized' },
    404: { description: 'Not Found' },
    422: { description: 'Unprocessable Entity' },
  },
})

export const getApiSurveysIdOrSlugPollVotesRoute = createRoute({
  method: 'get',
  path: '/api/surveys/{id_or_slug}/poll_votes',
  tags: ['surveys'],
  summary: 'Survey poll votes',
  description:
    'Retrieve multiple-choice poll votes for a specific survey.\n\n### Cursor Pagination Tip:\n- Uses cursor-based pagination to safely stream high volumes of voting records.\n- Specify the `after` query parameter with the last retrieved record ID to get the next page.\n- Requires Administrator authorization.',
  operationId: 'getSurveyPollVotes',
  request: {
    params: z.object({
      id_or_slug: z
        .string()
        .openapi({
          param: {
            name: 'id_or_slug',
            in: 'path',
            required: true,
            description: 'The ID or slug of the survey.',
            schema: { type: 'string' },
          },
        }),
    }),
    query: z.object({
      per_page: PerPageParam30to1000ParamsSchema,
      after: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'after',
            in: 'query',
            required: false,
            description: 'Return only votes with an ID greater than this value.',
            schema: { type: 'integer' },
            example: 42,
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'Poll votes',
      content: { 'application/json': { schema: z.array(PollVoteSchema) } },
    },
    401: { description: 'Unauthorized' },
    404: { description: 'Not found' },
  },
})

export const getApiSurveysIdOrSlugPollTextResponsesRoute = createRoute({
  method: 'get',
  path: '/api/surveys/{id_or_slug}/poll_text_responses',
  tags: ['surveys'],
  summary: 'Survey poll text responses',
  description:
    'Retrieve free-text poll responses for a specific survey.\n\n### Integration & Cursor Tip:\n- Fetches written user answers for text-input questions.\n- Uses cursor-based pagination (`after` query param) to stream responses.\n- Requires Administrator authorization.',
  operationId: 'getSurveyPollTextResponses',
  request: {
    params: z.object({
      id_or_slug: z
        .string()
        .openapi({
          param: {
            name: 'id_or_slug',
            in: 'path',
            required: true,
            description: 'The ID or slug of the survey.',
            schema: { type: 'string' },
          },
        }),
    }),
    query: z.object({
      per_page: PerPageParam30to1000ParamsSchema,
      after: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'after',
            in: 'query',
            required: false,
            description: 'Return only text responses with an ID greater than this value.',
            schema: { type: 'integer' },
            example: 42,
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'Poll text responses',
      content: { 'application/json': { schema: z.array(PollTextResponseSchema) } },
    },
    401: { description: 'Unauthorized' },
    404: { description: 'Not found' },
  },
})

export const getApiTagsRoute = createRoute({
  method: 'get',
  path: '/api/tags',
  tags: ['tags'],
  summary: 'Tags',
  description:
    'Retrieve a list of tags used on the platform, ordered by popularity.\n\n### Integration Tips:\n- Bypasses authentication (can be accessed publicly).\n- Ordered by overall popularity/usage metrics on the platform.\n- Useful for autocomplete inputs in article editors and tag selection screens in settings.\n- Supports global navigation and explore lists.\n- Pass `name` to look up one tag by its exact name, for example to find its ID.\n  The lookup also finds tags that are not supported.\n\nIt supports pagination, each page will contain 10 tags by default.',
  operationId: 'getTags',
  request: {
    query: z.object({
      page: PageParamParamsSchema,
      per_page: PerPageParam10to1000ParamsSchema,
      name: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'name',
            in: 'query',
            required: false,
            description:
              'Return only the tag with this exact name (case-insensitive).  The result is an empty list if there is no such tag.',
            schema: { type: 'string' },
            example: 'javascript',
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'A List of all tags',
      content: { 'application/json': { schema: z.array(TagSchema) } },
    },
  },
  security: [],
})

export const postApiTagsRoute = createRoute({
  method: 'post',
  path: '/api/tags',
  tags: ['tags'],
  summary: 'Create a tag',
  description:
    "Create a tag before it appears on an article.\n\nRequires an API key for an admin, super admin, or single resource admin on Tag.  Each successful creation writes an admin API audit entry.\nAccepts a required alphanumeric name of at most 30 characters, plus the optional fields accepted by tag update.\nReturns the same fields as tag update.  A duplicate name returns 422 with an error and the existing tag's id, without changing that tag.",
  operationId: 'createTag',
  request: {
    body: {
      description: 'Tag name and optional display fields',
      content: {
        'application/json': {
          schema: z
            .object({
              name: z.string().max(30).openapi({ example: 'javascript' }),
              pretty_name: z.string().nullable().exactOptional(),
              short_summary: z.string().nullable().exactOptional(),
              wiki_body_markdown: z.string().nullable().exactOptional(),
              supported: z.boolean().exactOptional(),
              bg_color_hex: z.string().nullable().exactOptional().openapi({ example: '#1E90FF' }),
              text_color_hex: z.string().nullable().exactOptional().openapi({ example: '#FFFFFF' }),
              context_note_instructions: z.string().nullable().exactOptional(),
            })
            .openapi({ required: ['name'] }),
        },
      },
      required: true,
    },
  },
  responses: {
    201: {
      description: 'The created tag',
      content: { 'application/json': { schema: ExtendedTagSchema } },
    },
    401: { description: 'Unauthorized' },
    422: {
      description: 'Invalid tag or duplicate name',
      content: {
        'application/json': {
          schema: z
            .object({
              error: z.string(),
              status: z.int().openapi({ example: 422 }),
              id: z
                .int()
                .exactOptional()
                .openapi({ description: 'Existing tag id, present only for duplicate names' }),
            })
            .openapi({ required: ['error', 'status'] }),
        },
      },
    },
  },
})

export const getApiTagsSupportedRoute = createRoute({
  method: 'get',
  path: '/api/tags/supported',
  tags: ['tags'],
  summary: 'Supported tags',
  description:
    "Retrieve every tag supported on the platform (or current subforem), ordered by popularity.\n\n### Integration Tips:\n- Bypasses authentication (can be accessed publicly).\n- Not paginated: returns the complete list of supported tags in a single response.\n- Edge cached; changes to a tag's supported status are purged from the cache automatically.",
  operationId: 'getSupportedTags',
  responses: {
    200: {
      description: 'A List of all supported tags',
      content: { 'application/json': { schema: z.array(TagSchema) } },
    },
  },
  security: [],
})

export const putApiTagsIdRoute = createRoute({
  method: 'put',
  path: '/api/tags/{id}',
  tags: ['tags'],
  summary: 'Update a tag',
  description:
    "Update a tag's display details and wiki by ID.\n\nRequires an API key that belongs to a super admin, an admin, or a user with the `single_resource_admin` role on Tag. Each update is written to the admin API audit log.\n\n### Body Parameter Guidelines:\n- All fields are optional; only the fields you send are changed.\n- **pretty_name**: Display name for the tag, e.g. `JavaScript` for `javascript`.\n- **short_summary**: Short description shown with the tag.\n- **wiki_body_markdown**: Markdown body of the tag's wiki.\n- **supported**: Whether the tag is supported on the platform.\n- **bg_color_hex** / **text_color_hex**: Tag colors as hexadecimal values, e.g. `#1E90FF`.\n- **context_note_instructions**: Instructions shown to people who add a context note to a post with this tag.\n\nThe tag's `name` cannot be changed. The response has the fields of an item in `GET /api/tags` plus every editable field, so callers can confirm the edit.",
  operationId: 'updateTag',
  request: {
    params: z.object({
      id: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64().min(1n))
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'The ID of the tag to update.',
            schema: { type: 'integer', format: 'int64', minimum: 1 },
            example: 1,
          },
        }),
    }),
    body: {
      description: 'Tag fields to update',
      content: {
        'application/json': {
          schema: z
            .object({
              pretty_name: z.string().nullable().exactOptional(),
              short_summary: z.string().nullable().exactOptional(),
              wiki_body_markdown: z.string().nullable().exactOptional(),
              supported: z.boolean().exactOptional(),
              bg_color_hex: z.string().nullable().exactOptional().openapi({ example: '#1E90FF' }),
              text_color_hex: z.string().nullable().exactOptional().openapi({ example: '#FFFFFF' }),
              context_note_instructions: z.string().nullable().exactOptional(),
            })
            .openapi({ required: [] }),
        },
      },
      required: true,
    },
  },
  responses: {
    200: {
      description: 'The updated tag',
      content: { 'application/json': { schema: ExtendedTagSchema } },
    },
    401: { description: 'Unauthorized' },
    404: { description: 'Tag not found' },
    422: { description: 'Unprocessable entity' },
  },
})

export const postApiTagsIdModeratorsRoute = createRoute({
  method: 'post',
  path: '/api/tags/{id}/moderators',
  tags: ['tags'],
  summary: 'Add a tag moderator',
  description:
    'Make a user a moderator of a tag, with the same effects as adding them on the admin tag page: the tag moderator role, the trusted role, tag moderator newsletter emails, a confirmation email, and the tag marked as supported.\n\nRequires an API key for an admin, super admin, or single resource admin on Tag.  Each successful change writes an admin API audit entry.\nReturns 422 if the user is already a moderator of the tag.',
  operationId: 'addTagModerator',
  request: {
    params: z.object({
      id: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64().min(1n))
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'The ID of the tag.',
            schema: { type: 'integer', format: 'int64', minimum: 1 },
            example: 1,
          },
        }),
    }),
    body: {
      description: 'The user, by `user_id` or `username`.  `user_id` is used if both are sent.',
      content: {
        'application/json': {
          schema: z
            .object({
              user_id: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({ type: 'integer', format: 'int64', example: 1 }),
              username: z.string().exactOptional().openapi({ example: 'ben' }),
            })
            .openapi({ required: [] }),
        },
      },
      required: true,
    },
  },
  responses: {
    201: {
      description: 'The moderator was added',
      content: {
        'application/json': {
          schema: z
            .object({
              tag_id: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .openapi({ type: 'integer', format: 'int64' }),
              tag_name: z.string(),
              user_id: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .openapi({ type: 'integer', format: 'int64' }),
              username: z.string(),
            })
            .openapi({ required: ['tag_id', 'tag_name', 'user_id', 'username'] }),
        },
      },
    },
    401: { description: 'Unauthorized' },
    404: { description: 'Tag or user not found' },
    422: { description: 'The user is already a moderator of the tag' },
  },
})

export const deleteApiTagsIdModeratorsRoute = createRoute({
  method: 'delete',
  path: '/api/tags/{id}/moderators',
  tags: ['tags'],
  summary: 'Remove a tag moderator',
  description:
    "Remove a user's moderator role on a tag, with the same effects as removing them on the admin tag page.\n\nRequires an API key for an admin, super admin, or single resource admin on Tag.  Each successful change writes an admin API audit entry.\nReturns 422 if the user is not a moderator of the tag.",
  operationId: 'removeTagModerator',
  request: {
    params: z.object({
      id: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64().min(1n))
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'The ID of the tag.',
            schema: { type: 'integer', format: 'int64', minimum: 1 },
            example: 1,
          },
        }),
    }),
    body: {
      description: 'The user, by `user_id` or `username`.  `user_id` is used if both are sent.',
      content: {
        'application/json': {
          schema: z
            .object({
              user_id: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({ type: 'integer', format: 'int64', example: 1 }),
              username: z.string().exactOptional().openapi({ example: 'ben' }),
            })
            .openapi({ required: [] }),
        },
      },
      required: true,
    },
  },
  responses: {
    200: {
      description: 'The moderator was removed',
      content: {
        'application/json': {
          schema: z
            .object({
              tag_id: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .openapi({ type: 'integer', format: 'int64' }),
              tag_name: z.string(),
              user_id: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .openapi({ type: 'integer', format: 'int64' }),
              username: z.string(),
            })
            .openapi({ required: ['tag_id', 'tag_name', 'user_id', 'username'] }),
        },
      },
    },
    401: { description: 'Unauthorized' },
    404: { description: 'Tag or user not found' },
    422: { description: 'The user is not a moderator of the tag' },
  },
})

export const getApiTrendsRoute = createRoute({
  method: 'get',
  path: '/api/trends',
  tags: ['trends'],
  summary: 'Trends',
  description:
    'Retrieve a list of active trends.\n\n### Trends Overview & Score Calculation:\n- Trends represent hot topics or semantic themes currently being heavily discussed in the community.\n- They are computed by clustering semantic concept embeddings of recently published articles.\n- The `score` reflects the volume and engagement (views, comments, reactions) of articles associated with the trend.\n- Returned trends are ordered by score and recency.\n- Publicly accessible without authentication.\n\nIt supports pagination, each page will contain 10 trends by default.',
  operationId: 'getTrends',
  request: {
    query: z.object({ page: PageParamParamsSchema, per_page: PerPageParam10to1000ParamsSchema }),
  },
  responses: {
    200: {
      description: 'A List of Trends',
      content: { 'application/json': { schema: z.array(TrendSchema) } },
    },
  },
  security: [],
})

export const getApiTrendsIdOrSlugRoute = createRoute({
  method: 'get',
  path: '/api/trends/{id_or_slug}',
  tags: ['trends'],
  summary: 'A Trend',
  description:
    'Retrieve details of a single trend using either its numeric ID or unique slug.\n\n### Usage Guidance:\n- Useful for loading details of a trending topic (description, score, and slug details) to render header sections on trending tag or topic pages.',
  operationId: 'getTrend',
  request: {
    params: z.object({
      id_or_slug: z
        .string()
        .openapi({
          param: {
            name: 'id_or_slug',
            in: 'path',
            required: true,
            description: 'The ID or slug of the trend to retrieve.',
            example: 'ruby-3-4-release',
            schema: { type: 'string' },
          },
        }),
    }),
  },
  responses: {
    200: { description: 'A Trend', content: { 'application/json': { schema: z.looseObject({}) } } },
    404: { description: 'Trend Not Found' },
  },
  security: [],
})

export const getApiTrendsTrendIdOrSlugArticlesRoute = createRoute({
  method: 'get',
  path: '/api/trends/{trend_id_or_slug}/articles',
  tags: ['trends'],
  summary: 'Articles in a Trend',
  description:
    "Retrieve a list of published articles belonging to a trend.\n\n### Article Ordering & Proximity:\n- Articles are mapped to trends based on their embedding distance to the trend's centroid.\n- Returned articles are ordered by proximity/similarity (distance) first (most relevant posts first), and then by overall article engagement score.\n- Supports pagination, each page will contain 10 articles by default.",
  operationId: 'getTrendArticles',
  request: {
    params: z.object({
      trend_id_or_slug: z
        .string()
        .openapi({
          param: {
            name: 'trend_id_or_slug',
            in: 'path',
            required: true,
            description: 'The ID or slug of the trend to retrieve articles for.',
            example: 'ruby-3-4-release',
            schema: { type: 'string' },
          },
        }),
    }),
    query: z.object({ page: PageParamParamsSchema, per_page: PerPageParam10to1000ParamsSchema }),
  },
  responses: {
    200: {
      description: 'A List of Articles in the Trend',
      content: { 'application/json': { schema: z.array(ArticleIndexSchema) } },
    },
    404: { description: 'Trend Not Found' },
  },
  security: [],
})

export const putApiUsersIdSuspendRoute = createRoute({
  method: 'put',
  path: '/api/users/{id}/suspend',
  tags: ['users'],
  summary: 'Suspend a User',
  description:
    "Suspend a user's account.\n\n### Suspension Details:\n- The user associated with the API key must have an `admin` or `moderator` role.\n- Assigns the `suspended` role to the user, preventing them from posting new content (articles or comments) while suspended.\n- Existing content is not deleted.\n- Suspended users are not notified in the UI; if you want them to know, you must notify them explicitly.",
  operationId: 'suspendUser',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'The unique ID of the user to suspend.',
            schema: { type: 'integer', format: 'int32', minimum: 1 },
            example: 1,
          },
        }),
    }),
  },
  responses: {
    204: { description: 'User successfully unpublished' },
    401: { description: 'Unauthorized' },
    404: { description: 'Unknown User ID' },
  },
})

export const putApiUsersIdLimitedRoute = createRoute({
  method: 'put',
  path: '/api/users/{id}/limited',
  tags: ['users'],
  summary: 'Add limited role for a User',
  description:
    "Limit a user's account permissions.\n\n### Limited Details:\n- Requires `admin` or `moderator` privileges.\n- Assigns the `limited` role, which rate-limits notifications generated by their actions (such as publishing new posts or comments).\n- Does not restrict content creation or delete content.",
  operationId: 'limitUser',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'The ID of the user to limit.',
            schema: { type: 'integer', format: 'int32', minimum: 1 },
            example: 1,
          },
        }),
    }),
  },
  responses: {
    204: { description: 'User successfully limited' },
    401: { description: 'Unauthorized' },
    404: { description: 'Unknown User ID' },
  },
})

export const deleteApiUsersIdLimitedRoute = createRoute({
  method: 'delete',
  path: '/api/users/{id}/limited',
  tags: ['users'],
  summary: 'Remove limited for a User',
  description:
    'Remove the limited role, restoring the user to general privileges. Requires `admin` or `moderator` role.',
  operationId: 'unLimitUser',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'The ID of the user to un-limit.',
            schema: { type: 'integer', format: 'int32', minimum: 1 },
            example: 1,
          },
        }),
    }),
  },
  responses: {
    204: { description: 'User successfully un-limited' },
    401: { description: 'Unauthorized' },
    404: { description: 'Unknown User ID' },
  },
})

export const putApiUsersIdSpamRoute = createRoute({
  method: 'put',
  path: '/api/users/{id}/spam',
  tags: ['users'],
  summary: 'Add spam role for a User',
  description:
    'Flag a user as spammer.\n\n### Spam Role Details:\n- Requires `admin` or `moderator` privileges.\n- Stops the user from creating new posts or comments, acting as a shadowban or block on activity.\n- Existing content remains but is hidden from search/feeds.',
  operationId: 'spamUser',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'The ID of the user to assign the spam role.',
            schema: { type: 'integer', format: 'int32', minimum: 1 },
            example: 1,
          },
        }),
    }),
  },
  responses: {
    204: { description: 'Spam role assigned to the user successfully' },
    401: { description: 'Unauthorized' },
    404: { description: 'Unknown User ID' },
  },
})

export const deleteApiUsersIdSpamRoute = createRoute({
  method: 'delete',
  path: '/api/users/{id}/spam',
  tags: ['users'],
  summary: 'Remove spam role from a User',
  description:
    'Unflag a user as spammer, restoring general permissions. Requires `admin` or `moderator` role.',
  operationId: 'unSpamUser',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'The ID of the user to remove the spam role from.',
            schema: { type: 'integer', format: 'int32', minimum: 1 },
            example: 1,
          },
        }),
    }),
  },
  responses: {
    204: { description: 'Successfully removed the spam role from a user' },
    401: { description: 'Unauthorized' },
    404: { description: 'Unknown User ID' },
  },
})

export const putApiUsersIdTrustedRoute = createRoute({
  method: 'put',
  path: '/api/users/{id}/trusted',
  tags: ['users'],
  summary: 'Add trusted role for a User',
  description:
    'Assign the trusted role to a user.\n\n### Trusted Role Details:\n- Requires `admin` or `moderator` privileges.\n- Trusted users gain privileges like casting flag votes on inappropriate content or participating in priority review queues.\n- Triggers a system notification and an email to the user.',
  operationId: 'trustUser',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'The ID of the user to assign the trusted role.',
            schema: { type: 'integer', format: 'int32', minimum: 1 },
            example: 1,
          },
        }),
    }),
  },
  responses: {
    204: { description: 'Trusted role assigned to the user successfully' },
    401: { description: 'Unauthorized' },
    404: { description: 'Unknown User ID' },
  },
})

export const deleteApiUsersIdTrustedRoute = createRoute({
  method: 'delete',
  path: '/api/users/{id}/trusted',
  tags: ['users'],
  summary: 'Remove trusted role from a User',
  description:
    'Revoke the trusted role, returning the user to general status. Requires `admin` or `moderator` role.',
  operationId: 'unTrustUser',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'The ID of the user to remove the trusted role from.',
            schema: { type: 'integer', format: 'int32', minimum: 1 },
            example: 1,
          },
        }),
    }),
  },
  responses: {
    204: { description: 'Successfully removed the trusted role from a user' },
    401: { description: 'Unauthorized' },
    404: { description: 'Unknown User ID' },
  },
})

export const putApiUsersIdBaseSubscriberRoute = createRoute({
  method: 'put',
  path: '/api/users/{id}/base_subscriber',
  tags: ['users'],
  summary: 'Add base_subscriber role for a User',
  description:
    'Assign the base_subscriber role to a user.\n\n### Base Subscriber Details:\n- Requires an admin role or the `super_moderator` role.\n- Uses the same path as granting "Base Subscriber" in the admin UI: adds the role, adds a note to the user, and sends the user the base subscriber email.\n- Idempotent: if the user already has the role, nothing changes (no note, no email) and the response is still 204.',
  operationId: 'addBaseSubscriber',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'The ID of the user to assign the base_subscriber role.',
            schema: { type: 'integer', format: 'int32', minimum: 1 },
            example: 1,
          },
        }),
    }),
  },
  responses: {
    204: { description: 'base_subscriber role assigned to the user successfully' },
    401: { description: 'Unauthorized' },
    404: { description: 'Unknown User ID' },
  },
})

export const deleteApiUsersIdBaseSubscriberRoute = createRoute({
  method: 'delete',
  path: '/api/users/{id}/base_subscriber',
  tags: ['users'],
  summary: 'Remove base_subscriber role from a User',
  description:
    'Remove the base_subscriber role from a user. Other roles are not changed. Requires an admin role or the `super_moderator` role.',
  operationId: 'removeBaseSubscriber',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'The ID of the user to remove the base_subscriber role from.',
            schema: { type: 'integer', format: 'int32', minimum: 1 },
            example: 1,
          },
        }),
    }),
  },
  responses: {
    204: { description: 'Successfully removed the base_subscriber role from a user' },
    401: { description: 'Unauthorized' },
    404: { description: 'Unknown User ID' },
  },
})

export const getApiUsersMeRoute = createRoute({
  method: 'get',
  path: '/api/users/me',
  tags: ['users'],
  summary: 'The authenticated user',
  description:
    'Returned only for delegated Bearer tokens, on any Bearer-capable endpoint, when the configured JWKS endpoint cannot be reached or returns an unusable key set and no cached keys remain. Invalid tokens are 401, never 503.',
  operationId: 'getUserMe',
  responses: {
    200: {
      description: 'successful',
      content: { 'application/json': { schema: z.looseObject({}) } },
    },
    401: { description: 'Unauthorized' },
    503: { description: 'Delegated access unavailable' },
  },
})

export const getApiUsersIdRoute = createRoute({
  method: 'get',
  path: '/api/users/{id}',
  tags: ['users'],
  summary: 'A User',
  description:
    "This endpoint allows the client to retrieve a single user, either by id or by the user's username.\n\n### Path Parameter Options:\n- **id**: Can be either the user's unique numerical ID (e.g. `123`) OR the user's string username (e.g. `ben`).\n- Note that the returned user object schema (`ExtendedUser`) includes extended profile statistics and social link details.",
  operationId: 'getUser',
  request: {
    params: z.object({
      id: z
        .string()
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: "The user's unique numerical ID or string username.",
            schema: { type: 'string' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'successful',
      content: { 'application/json': { schema: z.looseObject({}) } },
    },
  },
  security: [],
})

export const getApiUsersSearchRoute = createRoute({
  method: 'get',
  path: '/api/users/search',
  tags: ['users'],
  summary: 'Search for users',
  description:
    'Search for a user by email address.\n\n### Permissions & Context:\n- Requires administrative privileges (`api-key` of an administrator).\n- Used to verify account existence or map email addresses to platform usernames.',
  operationId: 'searchUsers',
  request: {
    query: z.object({
      email: z
        .string()
        .openapi({
          param: {
            name: 'email',
            in: 'query',
            required: true,
            description: 'The exact email address of the user to search for.',
            schema: { type: 'string' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'successful',
      content: { 'application/json': { schema: ExtendedUserSchema } },
    },
  },
})

export const putApiUsersIdUnpublishRoute = createRoute({
  method: 'put',
  path: '/api/users/{id}/unpublish',
  tags: ['users'],
  summary: "Unpublish a User's Articles and Comments",
  description:
    'This endpoint allows the client to unpublish all of the articles and comments created by a user.\n\n### Administrative Action:\n- Requires the authenticated user to be an Administrator.\n- This is a destructive administrative action that immediately unpublishes all posts/comments from public feeds.\n- Ideal for handling spam accounts or cleanup operations.',
  operationId: 'unpublishUser',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'The unique numerical ID of the user whose content will be unpublished.',
            schema: { type: 'integer', format: 'int32', minimum: 1 },
            example: 1,
          },
        }),
    }),
  },
  responses: { 204: { description: "User's articles and comments successfully unpublished" } },
})

export const getApiAdminUsersRoute = createRoute({
  method: 'get',
  path: '/api/admin/users',
  tags: ['users', 'admin'],
  summary: 'List all users (Admin)',
  description:
    'Retrieve a list of all users registered on the platform.\n\n### Permissions & Filters:\n- Requires Super Admin privileges.\n- Allows filtering by exact `email` or `username`.\n- Returns paginated list of extended user objects containing email addresses, registration dates, roles, and administrative statuses.',
  request: {
    query: z.object({
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'page',
            in: 'query',
            required: false,
            description: 'Pagination page index.',
            schema: { type: 'integer' },
          },
        }),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'per_page',
            in: 'query',
            required: false,
            description: 'Number of items to return per page.',
            schema: { type: 'integer' },
          },
        }),
      email: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'email',
            in: 'query',
            required: false,
            description: 'Optional email search filter.',
            schema: { type: 'string' },
          },
        }),
      username: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'username',
            in: 'query',
            required: false,
            description: 'Optional username search filter.',
            schema: { type: 'string' },
          },
        }),
    }),
  },
  responses: { 200: { description: 'successful' } },
})

export const postApiAdminUsersRoute = createRoute({
  method: 'post',
  path: '/api/admin/users',
  tags: ['users', 'admin'],
  summary: 'Invite a User',
  description:
    'Invite a new user to join the platform by email.\n\n### Super Admin Action:\n- Requires Super Admin privileges.\n- Triggers a system invitation flow and sends an invitation email containing a sign-up link.\n- Handy for invite-only platforms or private enterprise instances.',
  operationId: 'postAdminUsersCreate',
  request: {
    body: {
      description: 'User invite params',
      content: { 'application/json': { schema: UserInviteParamSchema } },
    },
  },
  responses: { 200: { description: 'Successful' } },
})

export const getApiAdminUsersIdRoute = createRoute({
  method: 'get',
  path: '/api/admin/users/{id}',
  tags: ['users', 'admin'],
  summary: 'Get user detail (Admin)',
  description:
    'Retrieve details of a single user by numerical ID.\n\n### Super Admin Action:\n- Requires Super Admin privileges.\n- Includes administrative settings, audit notes, email newsletter preferences, and OAuth login identity states.',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'Unique user numeric ID.',
            schema: { type: 'integer' },
          },
        }),
    }),
  },
  responses: { 200: { description: 'successful' } },
})

export const patchApiAdminUsersIdRoute = createRoute({
  method: 'patch',
  path: '/api/admin/users/{id}',
  tags: ['users', 'admin'],
  summary: 'Update user profile (Admin)',
  description:
    "Update a user's public profile fields (name, location, bio summary, website) on their behalf. Requires Super Admin credentials.",
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'Unique user ID to update.',
            schema: { type: 'integer' },
          },
        }),
    }),
    body: {
      description: 'User profile updated fields.',
      content: {
        'application/json': {
          schema: z
            .object({
              name: z.string().exactOptional(),
              username: z.string().exactOptional(),
              summary: z.string().exactOptional(),
              location: z.string().exactOptional(),
              website_url: z.string().exactOptional(),
            })
            .openapi({ required: [] }),
        },
      },
    },
  },
  responses: { 200: { description: 'successful' } },
})

export const putApiAdminUsersIdEmailRoute = createRoute({
  method: 'put',
  path: '/api/admin/users/{id}/email',
  tags: ['users', 'admin'],
  summary: 'Update user email (Admin)',
  description:
    "Update a user's primary registration email address. Requires Super Admin credentials.",
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'Unique user ID to update email for.',
            schema: { type: 'integer' },
          },
        }),
    }),
    body: {
      description: 'Email parameters.',
      content: {
        'application/json': {
          schema: z.object({ email: z.string() }).openapi({ required: ['email'] }),
        },
      },
    },
  },
  responses: { 200: { description: 'successful' } },
})

export const putApiAdminUsersIdStatusRoute = createRoute({
  method: 'put',
  path: '/api/admin/users/{id}/status',
  tags: ['users', 'admin'],
  summary: 'Update user moderation status (Admin)',
  description:
    "Manually update a user's moderation status.\n\n### Status Details:\n- **status**: Allowed target states (e.g. `active`, `suspended`, `banned`).\n- **note**: Required reason text recorded in the user's moderation log audit history.\n- Requires Super Admin privileges.",
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'Unique user ID.',
            schema: { type: 'integer' },
          },
        }),
    }),
    body: {
      description: 'Status parameters.',
      content: {
        'application/json': {
          schema: z
            .object({ status: z.string(), note: z.string().exactOptional() })
            .openapi({ required: ['status'] }),
        },
      },
    },
  },
  responses: { 200: { description: 'successful' } },
})

export const putApiAdminUsersIdNotificationSettingsRoute = createRoute({
  method: 'put',
  path: '/api/admin/users/{id}/notification_settings',
  tags: ['users', 'admin'],
  summary: 'Update user notification settings (Admin)',
  description:
    "Update a user's email notification preferences (e.g., unsubscribing them from the system newsletter or the periodic digest). Any subset of the listed properties may be supplied; at least one is required. Requires Super Admin credentials.",
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'Unique user ID.',
            schema: { type: 'integer' },
          },
        }),
    }),
    body: {
      description: 'Settings parameters.',
      content: {
        'application/json': {
          schema: z
            .object({
              notification_setting: z
                .object({
                  email_newsletter: z.boolean().exactOptional(),
                  email_digest_periodic: z.boolean().exactOptional(),
                  email_comment_notifications: z.boolean().exactOptional(),
                  email_follower_notifications: z.boolean().exactOptional(),
                  email_mention_notifications: z.boolean().exactOptional(),
                  email_unread_notifications: z.boolean().exactOptional(),
                  email_badge_notifications: z.boolean().exactOptional(),
                })
                .openapi({ required: [] }),
            })
            .openapi({ required: ['notification_setting'] }),
        },
      },
    },
  },
  responses: { 200: { description: 'successful' } },
})

export const postApiAdminUsersIdMergeRoute = createRoute({
  method: 'post',
  path: '/api/admin/users/{id}/merge',
  tags: ['users', 'admin'],
  summary: 'Merge user into another (Admin)',
  description:
    'Merge a duplicate user account into a target main account.\n\n### Account Merging Behavior:\n- Transfers all comments, articles, reactions, and follows to the target user (`merge_user_id`).\n- Deletes/destroys the source user account in the background once its content has been transferred, so it may still exist briefly after this request returns.\n- High risk! Action is permanent and irreversible.\n- Requires Super Admin credentials.',
  request: {
    params: z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'The duplicate user ID that will be deleted after contents merge.',
            schema: { type: 'integer' },
          },
        }),
    }),
    body: {
      description: 'Merge parameters containing the target account ID.',
      content: {
        'application/json': {
          schema: z.object({ merge_user_id: z.int() }).openapi({ required: ['merge_user_id'] }),
        },
      },
    },
  },
  responses: { 200: { description: 'successful' } },
})

export const getApiAdminUsersUserIdNotesRoute = createRoute({
  method: 'get',
  path: '/api/admin/users/{user_id}/notes',
  tags: ['users', 'admin'],
  summary: 'List notes for a user (Admin)',
  description:
    'Retrieve all moderator/administrator audit log notes appended to a user. Requires Super Admin credentials.',
  request: {
    params: z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'user_id',
            in: 'path',
            required: true,
            description: 'User ID to fetch notes for.',
            schema: { type: 'integer' },
          },
        }),
    }),
  },
  responses: { 200: { description: 'successful' } },
})

export const postApiAdminUsersUserIdNotesRoute = createRoute({
  method: 'post',
  path: '/api/admin/users/{user_id}/notes',
  tags: ['users', 'admin'],
  summary: 'Add a note to a user (Admin)',
  description:
    'Add a new moderation/audit note to a user.\n\n### Audit Logging Guidelines:\n- **content**: Plaintext description of behavior, infraction, or actions taken.\n- **reason**: Categorized classification (e.g. `spam`, `abuse`, `harassment`, `administrative`).\n- Requires Super Admin credentials.',
  request: {
    params: z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'user_id',
            in: 'path',
            required: true,
            description: 'User ID to append the note to.',
            schema: { type: 'integer' },
          },
        }),
    }),
    body: {
      description: 'Note attributes.',
      content: {
        'application/json': {
          schema: z
            .object({ content: z.string(), reason: z.string().exactOptional() })
            .openapi({ required: ['content'] }),
        },
      },
    },
  },
  responses: { 201: { description: 'created' } },
})

export const getApiAdminUsersUserIdIdentitiesRoute = createRoute({
  method: 'get',
  path: '/api/admin/users/{user_id}/identities',
  tags: ['users', 'admin'],
  summary: 'List identities for a user (Admin)',
  description:
    'Retrieve all linked OAuth identities (e.g., GitHub, Twitter, Apple) for a user. Requires Super Admin credentials.',
  request: {
    params: z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'user_id',
            in: 'path',
            required: true,
            description: 'User ID to fetch linked identities for.',
            schema: { type: 'integer' },
          },
        }),
    }),
  },
  responses: { 200: { description: 'successful' } },
})

export const postApiAdminUsersUserIdIdentitiesRoute = createRoute({
  method: 'post',
  path: '/api/admin/users/{user_id}/identities',
  tags: ['users', 'admin'],
  summary: 'Link an identity to a user (Admin)',
  description:
    "Manually link an OAuth provider identity to a user. Requires Super Admin credentials.\n\n### Identity Binding:\n- **provider**: The login provider name (e.g. `github`, `twitter`).\n- **uid**: The provider's unique user identifier.\n- **username**: The user's username on the provider's service.",
  request: {
    params: z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'user_id',
            in: 'path',
            required: true,
            description: 'User ID to bind identity to.',
            schema: { type: 'integer' },
          },
        }),
    }),
    body: {
      description: 'OAuth credentials and identities.',
      content: {
        'application/json': {
          schema: z
            .object({ provider: z.string(), uid: z.string(), username: z.string().exactOptional() })
            .openapi({ required: ['provider', 'uid'] }),
        },
      },
    },
  },
  responses: { 201: { description: 'created' } },
})

export const deleteApiAdminUsersUserIdIdentitiesIdRoute = createRoute({
  method: 'delete',
  path: '/api/admin/users/{user_id}/identities/{id}',
  tags: ['users', 'admin'],
  summary: 'Unlink an identity from a user (Admin)',
  description:
    'Unlink a specific OAuth login provider identity from a user by identity ID. Requires Super Admin credentials.',
  request: {
    params: z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'user_id',
            in: 'path',
            required: true,
            description: 'User ID.',
            schema: { type: 'integer' },
          },
        }),
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int(),
        )
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'Identity ID to unlink.',
            schema: { type: 'integer' },
          },
        }),
    }),
  },
  responses: { 204: { description: 'no content' } },
})

export const postApiAdminUsersIdentitiesBulkRoute = createRoute({
  method: 'post',
  path: '/api/admin/users/identities/bulk',
  tags: ['users', 'admin'],
  summary: 'Bulk link identities (Admin)',
  description:
    'Bulk link OAuth identities across multiple users. Requires Super Admin credentials.',
  request: {
    body: {
      description: 'Bulk identity params.',
      content: {
        'application/json': {
          schema: z
            .object({
              provider: z.string(),
              identities: z.array(
                z
                  .object({ user_id: z.int(), uid: z.string() })
                  .openapi({ required: ['user_id', 'uid'] }),
              ),
            })
            .openapi({ required: ['provider', 'identities'] }),
        },
      },
    },
  },
  responses: { 200: { description: 'successful' } },
})

export const getApiVideosRoute = createRoute({
  method: 'get',
  path: '/api/videos',
  tags: ['videos', 'articles'],
  summary: 'Articles with a video',
  description:
    'Retrieve a list of articles that contain uploaded videos.\n\n### Videos Overview:\n- Bypasses authentication (can be accessed publicly).\n- Returns articles that are published and include a video asset.\n- Articles are ordered by descending popularity (views, watch time, and reactions).\n- By default, returns 24 video articles per page.',
  operationId: 'videos',
  request: {
    query: z.object({ page: PageParamParamsSchema, per_page: PerPageParam24to1000ParamsSchema }),
  },
  responses: {
    200: {
      description: 'A List of all articles with videos',
      content: { 'application/json': { schema: z.array(VideoArticleSchema) } },
    },
  },
  security: [],
})
