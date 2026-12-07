declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/discourse-post-event/events.json': {
      $get: {
        input: {
          query: {
            include_details?: 'true' | 'false'
            include_card?: 'true' | 'false'
            category_id?: unknown
            include_subcategories?: 'true' | 'false'
            post_id?: unknown
            attending_user?: string
            before?: string
            after?: string
            order?: 'asc' | 'desc'
            limit?: unknown
            tags?: unknown
            search?: string
            status?: 'public' | 'private' | 'standalone'
          }
        }
        output: {
          events: {
            id: number
            category_id: number | null
            name?: string | null
            recurrence?: string | null
            recurrence_until?: string | null
            starts_at: string | null
            ends_at: string | null
            rrule?: string
            show_local_time: boolean
            timezone: string | null
            duration?: string
            all_day?: boolean
            custom_fields?: { [key: string]: unknown } | null
            post: {
              id: number
              post_number: number
              url: string
              category_slug: string
              topic: {
                id: number
                title: string
                tags: string[]
                tags_descriptions: { [key: string]: unknown }
                slug: string
              }
            }
            occurrences: { starts_at: string | null; ends_at: string | null }[]
            can_act_on_discourse_post_event: boolean | null
            can_update_attendance: boolean | null
            creator?: {
              id: number
              username: string
              name?: string | null
              avatar_template: string
            }
            hosts?: {
              id: number
              username: string
              name?: string | null
              avatar_template: string
              title?: string | null
            }[]
            is_closed: boolean
            is_expired: boolean
            is_ongoing: boolean
            is_private: boolean
            is_public: boolean
            is_standalone: boolean
            minimal?: boolean | null
            raw_invitees?: string[] | null
            reminders?: { value: number; unit: string; period: 'before' | 'after'; type: string }[]
            sample_invitees?: { [key: string]: unknown }[]
            should_display_invitees: boolean
            stats?: { [key: string]: unknown }
            status: 'public' | 'private' | 'standalone'
            url?: string
            description?: string | null
            description_html?: string | null
            location?: string | null
            url_restates_location?: boolean
            watching_invitee?: { [key: string]: unknown } | null
            chat_enabled?: boolean | null
            channel?: { [key: string]: unknown }
            livestream?: boolean
            allow_anonymous_livestream: boolean
            livestream_onebox?: string | null
            is_zoom_livestream?: boolean
            recording_url?: string
            recording_onebox?: string | null
            max_attendees?: number | null
            at_capacity: boolean
            image_upload?: { [key: string]: unknown } | null
          }[]
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/discourse-post-event/events.ics': {
      $get: {
        input: {
          query: {
            category_id?: unknown
            include_subcategories?: 'true' | 'false'
            attending_user?: string
            before?: string
            after?: string
            order?: 'asc' | 'desc'
            limit?: unknown
          }
        }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/admin/backups.json': {
      $get: {
        input: {}
        output: { filename: string; size: number; last_modified: string }[]
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { json: { with_uploads: boolean } }
        output: { success: string }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/admin/backups/:filename': {
      $put: {
        input: { param: { filename: string } }
        output: {}
        outputFormat: string
        status: 200
      }
      $get: {
        input: { param: { filename: string } } & { query: { token: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/admin/badges.json': {
      $get: {
        input: {}
        output: {
          badges: {
            id: number
            name: string
            description: string
            grant_count: number
            allow_title: boolean
            multiple_grant: boolean
            icon: string
            image_url: string | null
            listable: boolean
            enabled: boolean
            badge_grouping_id: number
            system: boolean
            long_description: string
            slug: string
            manually_grantable: boolean
            query: string | null
            trigger: number | null
            target_posts: boolean
            auto_revoke: boolean
            show_posts: boolean
            i18n_name?: string | null
            image_upload_id: number | null
            badge_type_id: number
            show_in_post_header: boolean
          }[]
          badge_types: { id: number; name: string; sort_order: number }[]
          badge_groupings: {
            id: number
            name: string
            description: string | null
            position: number
            system: boolean
          }[]
          admin_badges: {
            protected_system_fields: any[]
            triggers: {
              user_change: number
              none: number
              post_revision: number
              trust_level_change: number
              post_action: number
            }
            badge_ids: any[]
            badge_grouping_ids: any[]
            badge_type_ids: any[]
          }
        }
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { json: { name: string; badge_type_id: number } }
        output: {
          badge_types: { id: number; name: string; sort_order: number }[]
          badge: {
            id: number
            name: string
            description: string
            grant_count: number
            allow_title: boolean
            multiple_grant: boolean
            icon: string
            image_url: string | null
            image_upload_id: number | null
            listable: boolean
            enabled: boolean
            badge_grouping_id: number
            system: boolean
            long_description: string
            slug: string
            manually_grantable: boolean
            query: string | null
            trigger: string | null
            target_posts: boolean
            auto_revoke: boolean
            show_posts: boolean
            badge_type_id: number
            show_in_post_header: boolean
          }
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/admin/badges/:id.json': {
      $put: {
        input: { param: { id: unknown } } & { json: { name: string; badge_type_id: number } }
        output: {
          badge_types: { id: number; name: string; sort_order: number }[]
          badge: {
            id: number
            name: string
            description: string
            grant_count: number
            allow_title: boolean
            multiple_grant: boolean
            icon: string
            image_url: string | null
            image_upload_id: number | null
            listable: boolean
            enabled: boolean
            badge_grouping_id: number
            system: boolean
            long_description: string
            slug: string
            manually_grantable: boolean
            query: string | null
            trigger: string | null
            target_posts: boolean
            auto_revoke: boolean
            show_posts: boolean
            badge_type_id: number
            show_in_post_header: boolean
          }
        }
        outputFormat: 'json'
        status: 200
      }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/categories.json': {
      $post: {
        input: {
          json: {
            name: string
            color?: string
            text_color?: string
            style_type?: string
            emoji?: string
            icon?: string
            parent_category_id?: number
            allow_badges?: boolean
            slug?: string
            topic_featured_links_allowed?: boolean
            permissions?: { everyone?: number; staff?: number }
            search_priority?: number
            form_template_ids?: any[]
            category_localizations?: {
              id?: number
              locale: string
              name: string
              description?: string
            }[]
          }
        }
        output: {
          category: {
            id: number
            name: string
            color: string
            text_color: string
            style_type: string
            emoji: string | null
            icon: string | null
            slug: string
            locale?: string | null
            topic_count: number
            post_count: number
            position: number
            description: string | null
            description_text: string | null
            description_excerpt: string | null
            topic_url: string | null
            read_restricted: boolean
            permission: number | null
            notification_level: number
            can_edit: boolean
            topic_template: string | null
            topic_title_placeholder: string | null
            form_template_ids?: any[]
            has_children: boolean | null
            subcategory_count: number | null
            sort_order: string | null
            sort_ascending: string | null
            show_subcategory_list: boolean
            num_featured_topics: number
            default_view: string | null
            subcategory_list_style: string
            default_top_period: string
            default_list_filter: string
            minimum_required_tags: number
            navigate_to_first_post_after_read: boolean
            custom_fields: {}
            allowed_tags?: any[]
            allowed_tag_groups?: any[]
            allow_global_tags?: boolean
            required_tag_groups: { name: string; min_count: number }[]
            category_setting?: {
              auto_bump_cooldown_days?: number
              num_auto_bump_daily?: number | null
              require_reply_approval?: boolean | null
              require_topic_approval?: boolean | null
              nested_replies_default?: boolean | null
              topic_posting_review_mode?: string
              reply_posting_review_mode?: string
            }
            category_localizations?: any[]
            read_only_banner: string | null
            permission_groups?: { id: number; name: string }[]
            available_groups: any[]
            auto_close_hours: string | null
            auto_close_based_on_last_post: boolean
            allow_unlimited_owner_edits_on_first_post: boolean
            default_slow_mode_seconds: string | null
            group_permissions: { permission_type: number; group_name: string; group_id: number }[]
            email_in: string | null
            email_in_allow_strangers: boolean
            mailinglist_mirror: boolean
            all_topics_wiki: boolean
            can_delete: boolean
            allow_badges: boolean
            topic_featured_link_allowed: boolean
            search_priority: number
            topic_posting_review_group_ids: number[]
            reply_posting_review_group_ids: number[]
            uploaded_logo: string | null
            uploaded_logo_dark: string | null
            uploaded_background: string | null
            uploaded_background_dark: string | null
            category_types?: { [key: string]: unknown }
            category_type_settings?: { [key: string]: unknown }
            available_category_types?: {
              id: string
              name: string
              title: string
              description: string
              icon: string
              svg_icon: string | null
              available: boolean
              visible: boolean
              configuration_schema: { [key: string]: unknown }
            }[]
          }
        }
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { query: { include_subcategories?: string } }
        output: {
          category_list: {
            can_create_category: boolean
            can_create_topic: boolean
            categories: {
              id: number
              name: string
              color: string
              text_color: string
              style_type: string
              emoji: string | null
              icon: string | null
              slug: string
              topic_count: number
              post_count: number
              position: number
              description: string | null
              description_text: string | null
              description_excerpt: string | null
              topic_url: string | null
              read_restricted: boolean
              permission: number
              notification_level: number
              can_edit: boolean
              topic_template: string | null
              topic_title_placeholder: string | null
              has_children: boolean
              subcategory_count: number | null
              sort_order: string | null
              sort_ascending: string | null
              show_subcategory_list: boolean
              num_featured_topics: number
              default_view: string | null
              subcategory_list_style: string
              default_top_period: string
              default_list_filter: string
              minimum_required_tags: number
              navigate_to_first_post_after_read: boolean
              topics_day: number
              topics_week: number
              topics_month: number
              topics_year: number
              topics_all_time: number
              is_uncategorized?: boolean
              subcategory_ids: any[]
              subcategory_list?: any[] | null
              uploaded_logo: string | null
              uploaded_logo_dark: string | null
              uploaded_background: string | null
              uploaded_background_dark: string | null
            }[]
          }
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/categories/:id.json': {
      $put: {
        input: { param: { id: unknown } } & {
          json: {
            name: string
            color?: string
            text_color?: string
            style_type?: string
            emoji?: string
            icon?: string
            parent_category_id?: number
            allow_badges?: boolean
            slug?: string
            topic_featured_links_allowed?: boolean
            permissions?: { everyone?: number; staff?: number }
            search_priority?: number
            form_template_ids?: any[]
            category_localizations?: {
              id?: number
              locale: string
              name: string
              description?: string
            }[]
          }
        }
        output: {
          success: string
          category: {
            id: number
            name: string
            color: string
            text_color: string
            style_type?: string
            emoji?: string | null
            icon?: string | null
            slug: string
            locale?: string | null
            topic_count: number
            post_count: number
            position: number
            description: string | null
            description_text: string | null
            description_excerpt: string | null
            topic_url: string | null
            read_restricted: boolean
            permission: number | null
            notification_level: number
            can_edit: boolean
            topic_template: string | null
            topic_title_placeholder: string | null
            form_template_ids: any[]
            has_children: boolean | null
            subcategory_count: number | null
            sort_order: string | null
            sort_ascending: string | null
            show_subcategory_list: boolean
            num_featured_topics: number
            default_view: string | null
            subcategory_list_style: string
            default_top_period: string
            default_list_filter: string
            minimum_required_tags: number
            navigate_to_first_post_after_read: boolean
            custom_fields: {}
            allowed_tags?: any[]
            allowed_tag_groups?: any[]
            allow_global_tags?: boolean
            required_tag_groups: { name: string; min_count: number }[]
            category_setting?: {
              auto_bump_cooldown_days?: number
              num_auto_bump_daily?: number | null
              require_reply_approval?: boolean | null
              require_topic_approval?: boolean | null
              nested_replies_default?: boolean | null
              topic_posting_review_mode?: string
              reply_posting_review_mode?: string
            }
            category_localizations?: any[]
            read_only_banner: string | null
            permission_groups?: { id: number; name: string }[]
            available_groups: any[]
            auto_close_hours: string | null
            auto_close_based_on_last_post: boolean
            allow_unlimited_owner_edits_on_first_post: boolean
            default_slow_mode_seconds: string | null
            group_permissions: { permission_type: number; group_name: string; group_id: number }[]
            email_in: string | null
            email_in_allow_strangers: boolean
            mailinglist_mirror: boolean
            all_topics_wiki: boolean
            can_delete: boolean
            allow_badges: boolean
            topic_featured_link_allowed: boolean
            search_priority: number
            topic_posting_review_group_ids: number[]
            reply_posting_review_group_ids: number[]
            uploaded_logo: string | null
            uploaded_logo_dark: string | null
            uploaded_background: string | null
            uploaded_background_dark: string | null
            category_types?: { [key: string]: unknown }
            category_type_settings?: { [key: string]: unknown }
            available_category_types?: {
              id: string
              name: string
              title: string
              description: string
              icon: string
              svg_icon: string | null
              available: boolean
              visible: boolean
              configuration_schema: { [key: string]: unknown }
            }[]
          }
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/c/:slug/:id.json': {
      $get: {
        input: { param: { slug: string; id: unknown } }
        output: {
          users?: { id: number; username: string; name: string; avatar_template: string }[]
          primary_groups?: any[]
          topic_list: {
            filter?: string
            can_create_topic: boolean
            per_page: number
            top_tags?: { id: number; name: string; slug: string }[]
            topics: {
              id: number
              title: string
              fancy_title: string
              slug: string
              posts_count: number
              reply_count: number
              highest_post_number: number
              image_url: string | null
              created_at: string
              last_posted_at: string
              bumped: boolean
              bumped_at: string
              archetype: string
              unseen: boolean
              pinned: boolean
              unpinned: string | null
              excerpt: string
              visible: boolean
              closed: boolean
              archived: boolean
              bookmarked: string | null
              liked: string | null
              views: number
              like_count: number
              has_summary: boolean
              last_poster_username: string
              category_id: number
              pinned_globally: boolean
              featured_link: string | null
              posters: {
                extras: string
                description: string
                user_id: number
                primary_group_id: number | null
              }[]
            }[]
          }
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/c/:id/show.json': {
      $get: {
        input: { param: { id: unknown } }
        output: {
          category: {
            id: number
            name: string
            color: string
            text_color: string
            style_type: string
            emoji: string | null
            icon: string | null
            slug: string
            locale?: string | null
            topic_count: number
            post_count: number
            position: number
            description: string | null
            description_text: string | null
            description_excerpt: string | null
            topic_url: string | null
            read_restricted: boolean
            permission: number | null
            notification_level: number
            can_edit: boolean
            topic_template: string | null
            topic_title_placeholder: string | null
            form_template_ids?: any[]
            has_children: boolean | null
            subcategory_count: number | null
            sort_order: string | null
            sort_ascending: string | null
            show_subcategory_list: boolean
            num_featured_topics: number
            default_view: string | null
            subcategory_list_style: string
            default_top_period: string
            default_list_filter: string
            minimum_required_tags: number
            navigate_to_first_post_after_read: boolean
            custom_fields: {}
            allowed_tags?: any[]
            allowed_tag_groups?: any[]
            allow_global_tags?: boolean
            required_tag_groups: { name: string; min_count: number }[]
            category_setting?: {
              auto_bump_cooldown_days?: number
              num_auto_bump_daily?: number | null
              require_reply_approval?: boolean | null
              require_topic_approval?: boolean | null
              nested_replies_default?: boolean | null
              topic_posting_review_mode?: string
              reply_posting_review_mode?: string
            }
            category_localizations?: any[]
            read_only_banner: string | null
            permission_groups?: { id: number; name: string }[]
            available_groups: any[]
            auto_close_hours: string | null
            auto_close_based_on_last_post: boolean
            allow_unlimited_owner_edits_on_first_post: boolean
            default_slow_mode_seconds: string | null
            group_permissions: { permission_type: number; group_name: string; group_id: number }[]
            email_in: string | null
            email_in_allow_strangers: boolean
            mailinglist_mirror: boolean
            all_topics_wiki: boolean
            can_delete: boolean
            allow_badges: boolean
            topic_featured_link_allowed: boolean
            search_priority: number
            topic_posting_review_group_ids: number[]
            reply_posting_review_group_ids: number[]
            uploaded_logo: string | null
            uploaded_logo_dark: string | null
            uploaded_background: string | null
            uploaded_background_dark: string | null
            category_types?: { [key: string]: unknown }
            category_type_settings?: { [key: string]: unknown }
            available_category_types?: {
              id: string
              name: string
              title: string
              description: string
              icon: string
              svg_icon: string | null
              available: boolean
              visible: boolean
              configuration_schema: { [key: string]: unknown }
            }[]
          }
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/admin/groups.json': {
      $post: {
        input: {
          json: {
            group: {
              name: string
              full_name?: string
              bio_raw?: string
              usernames?: string
              owner_usernames?: string
              automatic_membership_email_domains?: string
              visibility_level?: number
              primary_group?: boolean
              flair_icon?: string
              flair_upload_id?: number
              flair_bg_color?: string
              public_admission?: boolean
              public_exit?: boolean
              default_notification_level?: number
              muted_category_ids?: number[]
              regular_category_ids?: number[]
              watching_category_ids?: number[]
              tracking_category_ids?: number[]
              watching_first_post_category_ids?: number[]
            }
          }
        }
        output: {
          basic_group: {
            id: number
            automatic: boolean
            name: string
            user_count: number
            mentionable_level: number
            messageable_level: number
            visibility_level: number
            primary_group: boolean
            title: string | null
            grant_trust_level: string | null
            incoming_email: string | null
            has_messages: boolean
            flair_url: string | null
            flair_bg_color: string | null
            flair_color: string | null
            bio_raw: string | null
            bio_cooked: string | null
            bio_excerpt: string | null
            public_admission: boolean
            public_exit: boolean
            allow_membership_requests: boolean
            full_name: string | null
            default_notification_level: number
            membership_request_template: string | null
            members_visibility_level: number
            can_see_members: boolean
            can_admin_group: boolean
            can_edit_group?: boolean
            publish_read_state: boolean
          }
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/admin/groups/:id.json': {
      $delete: {
        input: { param: { id: unknown } }
        output: { success: string }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/groups/:name.json': {
      $get: {
        input: { param: { name: string } }
        output: {
          group: {
            id: number
            automatic: boolean
            name: string
            user_count?: number
            mentionable_level: number
            messageable_level: number
            visibility_level: number
            primary_group: boolean
            title: string | null
            grant_trust_level: string | null
            incoming_email: string | null
            has_messages: boolean
            flair_url: string | null
            flair_bg_color: string | null
            flair_color: string | null
            bio_raw: string | null
            bio_cooked: string | null
            bio_excerpt: string | null
            public_admission: boolean
            public_exit: boolean
            allow_membership_requests: boolean
            full_name: string | null
            default_notification_level: number
            membership_request_template: string | null
            is_group_user: boolean
            members_visibility_level: number
            can_see_members: boolean
            can_admin_group: boolean
            can_edit_group?: boolean
            publish_read_state: boolean
            is_group_owner_display: boolean
            mentionable: boolean
            messageable: boolean
            automatic_membership_email_domains: string | null
            smtp_updated_at?: string | null
            smtp_updated_by?: { [key: string]: unknown } | null
            smtp_enabled?: boolean
            smtp_server: string | null
            smtp_port: string | null
            smtp_ssl_mode: number | null
            email_username: string | null
            email_from_alias?: string | null
            email_password: string | null
            message_count: number
            allow_unknown_sender_topic_replies: boolean
            associated_group_ids?: any[]
            watching_category_ids: any[]
            tracking_category_ids: any[]
            watching_first_post_category_ids: any[]
            regular_category_ids: any[]
            muted_category_ids: any[]
            watching_tags?: any[]
            watching_first_post_tags?: any[]
            tracking_tags?: any[]
            regular_tags?: any[]
            muted_tags?: any[]
          }
          extras: { visible_group_names: any[] }
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/groups/:id.json': {
      $put: {
        input: { param: { id: unknown } } & {
          json: {
            group: {
              name: string
              full_name?: string
              bio_raw?: string
              usernames?: string
              owner_usernames?: string
              automatic_membership_email_domains?: string
              visibility_level?: number
              primary_group?: boolean
              flair_icon?: string
              flair_upload_id?: number
              flair_bg_color?: string
              public_admission?: boolean
              public_exit?: boolean
              default_notification_level?: number
              muted_category_ids?: number[]
              regular_category_ids?: number[]
              watching_category_ids?: number[]
              tracking_category_ids?: number[]
              watching_first_post_category_ids?: number[]
            }
          }
        }
        output: {
          success: string
          flair_url: string | null
          flair_type: 'icon' | 'image' | null
          flair_icon: string | null
          flair_upload_id: number | null
          flair_bg_color: string | null
          flair_color: string | null
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/groups/by-id/:id.json': {
      $get: {
        input: { param: { id: string } }
        output: {
          group: {
            id: number
            automatic: boolean
            name: string
            user_count?: number
            mentionable_level: number
            messageable_level: number
            visibility_level: number
            primary_group: boolean
            title: string | null
            grant_trust_level: string | null
            incoming_email: string | null
            has_messages: boolean
            flair_url: string | null
            flair_bg_color: string | null
            flair_color: string | null
            bio_raw: string | null
            bio_cooked: string | null
            bio_excerpt: string | null
            public_admission: boolean
            public_exit: boolean
            allow_membership_requests: boolean
            full_name: string | null
            default_notification_level: number
            membership_request_template: string | null
            is_group_user: boolean
            members_visibility_level: number
            can_see_members: boolean
            can_admin_group: boolean
            can_edit_group?: boolean
            publish_read_state: boolean
            is_group_owner_display: boolean
            mentionable: boolean
            messageable: boolean
            automatic_membership_email_domains: string | null
            smtp_updated_at?: string | null
            smtp_updated_by?: { [key: string]: unknown } | null
            smtp_enabled?: boolean
            smtp_server: string | null
            smtp_port: string | null
            smtp_ssl_mode: number | null
            email_username: string | null
            email_from_alias?: string | null
            email_password: string | null
            message_count: number
            allow_unknown_sender_topic_replies: boolean
            associated_group_ids?: any[]
            watching_category_ids: any[]
            tracking_category_ids: any[]
            watching_first_post_category_ids: any[]
            regular_category_ids: any[]
            muted_category_ids: any[]
            watching_tags?: any[]
            watching_first_post_tags?: any[]
            tracking_tags?: any[]
            regular_tags?: any[]
            muted_tags?: any[]
          }
          extras: { visible_group_names: any[] }
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/groups/:name/members.json': {
      $get: {
        input: { param: { name: string } }
        output: {
          members: {
            id: number
            username: string
            name: string | null
            avatar_template: string
            title: string | null
            last_posted_at: string
            last_seen_at: string
            added_at: string
            timezone: string
          }[]
          owners: {
            id: number
            username: string
            name: string | null
            avatar_template: string
            title: string | null
            last_posted_at: string
            last_seen_at: string
            added_at: string
            timezone: string
          }[]
          meta: { total: number; limit: number; offset: number }
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/groups/:id/members.json': {
      $put: {
        input: { param: { id: unknown } } & { json: { usernames?: string } }
        output: { success: string; usernames: any[]; emails: any[] }
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { id: unknown } } & { json: { usernames?: string } }
        output: { success: string; usernames: any[]; skipped_usernames: any[] }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/groups.json': {
      $get: {
        input: {}
        output: {
          groups: {
            id: number
            automatic: boolean
            name: string
            display_name: string
            user_count?: number
            mentionable_level: number
            messageable_level: number
            visibility_level: number
            primary_group: boolean
            title: string | null
            grant_trust_level: string | null
            incoming_email: string | null
            has_messages: boolean
            flair_url: string | null
            flair_bg_color: string | null
            flair_color: string | null
            bio_raw: string | null
            bio_cooked: string | null
            bio_excerpt: string | null
            public_admission: boolean
            public_exit: boolean
            allow_membership_requests: boolean
            full_name: string | null
            default_notification_level: number
            membership_request_template: string | null
            is_group_user?: boolean
            is_group_owner?: boolean
            members_visibility_level: number
            can_see_members: boolean
            can_admin_group: boolean
            can_edit_group?: boolean
            publish_read_state: boolean
          }[]
          extras: { type_filters: any[] }
          total_rows_groups: number
          load_more_groups: string
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/invites.json': {
      $post: {
        input: { header: { 'Api-Key': string; 'Api-Username': string } } & {
          json: {
            email?: string
            skip_email?: boolean
            custom_message?: string
            max_redemptions_allowed?: number
            topic_id?: number
            group_ids?: string
            group_names?: string
            expires_at?: string
          }
        }
        output: {
          id: number
          invite_key: string
          link: string
          description: string | null
          email: string
          domain: string | null
          emailed: boolean
          can_delete_invite: boolean
          custom_message: string | null
          created_at: string
          updated_at: string
          expires_at: string
          expired: boolean
          grants_admin: boolean
          grants_moderator: boolean
          topics: { [key: string]: unknown }[]
          groups: { [key: string]: unknown }[]
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/invites/create-multiple.json': {
      $post: {
        input: { header: { 'Api-Key': string; 'Api-Username': string } } & {
          json: {
            email?: string
            skip_email?: boolean
            custom_message?: string
            max_redemptions_allowed?: number
            topic_id?: number
            group_ids?: string
            group_names?: string
            expires_at?: string
          }
        }
        output: {
          num_successfully_created_invitations?: number
          num_failed_invitations?: number
          failed_invitations?: any[]
          successful_invitations?: any[]
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/notifications.json': {
      $get: {
        input: {}
        output: {
          notifications?: {
            id?: number
            user_id?: number
            notification_type?: number
            read?: boolean
            created_at?: string
            post_number?: number | null
            topic_id?: number | null
            slug?: string | null
            data?: {
              badge_id?: number
              badge_name?: string
              badge_slug?: string
              badge_title?: boolean
              username?: string
            }
          }[]
          seen_notification_id?: number
          load_more_notifications?: string
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/notifications/mark-read.json': {
      $put: {
        input: { json: { id?: number } }
        output: { success?: string }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/posts.json': {
      $get: {
        input: { query: { before?: unknown } }
        output: {
          latest_posts: {
            id: number
            name: string | null
            username: string
            avatar_template: string
            created_at: string
            cooked: string
            post_number: number
            post_type: number
            posts_count: number
            updated_at: string
            reply_count: number
            reply_to_post_number: string | null
            quote_count: number
            incoming_link_count: number
            reads: number
            readers_count: number
            score: number
            yours: boolean
            topic_id: number
            topic_slug: string
            topic_title: string
            topic_html_title: string
            category_id: number
            display_username: string | null
            primary_group_name: string | null
            flair_name: string | null
            flair_url: string | null
            flair_bg_color: string | null
            flair_color: string | null
            flair_group_id: string | null
            badges_granted: any[]
            version: number
            can_edit: boolean
            can_delete: boolean
            can_recover: boolean
            can_see_hidden_post: boolean
            can_wiki: boolean
            user_title: string | null
            bookmarked: boolean
            raw: string
            actions_summary: { id: number; can_act: boolean }[]
            moderator: boolean
            admin: boolean
            staff: boolean
            user_id: number
            hidden: boolean
            trust_level: number
            deleted_at: string | null
            user_deleted: boolean
            edit_reason: string | null
            can_view_edit_history: boolean
            wiki: boolean
            excerpt: string
            truncated: boolean
            reviewable_id: string | null
            reviewable_score_count: number
            reviewable_score_pending_count: number
            post_url: string
          }[]
        }
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: {
          json: {
            title?: string
            raw: string
            topic_id?: number
            category?: number
            target_recipients?: string
            target_usernames?: string
            archetype?: string
            created_at?: string
            reply_to_post_number?: number
            embed_url?: string
            external_id?: string
            auto_track?: boolean
          }
        }
        output: {
          id: number
          name: string | null
          username: string
          avatar_template: string
          created_at: string
          raw?: string
          cooked: string
          post_number: number
          post_type: number
          posts_count: number
          updated_at: string
          reply_count: number
          reply_to_post_number: string | null
          quote_count: number
          incoming_link_count: number
          reads: number
          readers_count: number
          score: number
          yours: boolean
          topic_id: number
          topic_slug: string
          display_username: string | null
          primary_group_name: string | null
          flair_name: string | null
          flair_url: string | null
          flair_bg_color: string | null
          flair_color: string | null
          flair_group_id?: number | null
          badges_granted?: any[]
          version: number
          can_edit: boolean
          can_delete: boolean
          can_recover: boolean
          can_see_hidden_post?: boolean
          can_wiki: boolean
          user_title: string | null
          bookmarked: boolean
          actions_summary: { id: number; can_act: boolean }[]
          moderator: boolean
          admin: boolean
          staff: boolean
          user_id: number
          draft_sequence: number
          hidden: boolean
          trust_level: number
          deleted_at: string | null
          user_deleted: boolean
          edit_reason: string | null
          can_view_edit_history: boolean
          wiki: boolean
          reviewable_id: number | null
          reviewable_score_count: number
          reviewable_score_pending_count: number
          post_url: string
          post_localizations?: any[]
          mentioned_users?: any[]
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/posts/:id.json': {
      $get: {
        input: { param: { id: string } }
        output: {
          id: number
          username: string
          avatar_template: string
          created_at: string
          cooked: string
          post_number: number
          post_type: number
          posts_count: number
          updated_at: string
          reply_count: number
          reply_to_post_number: string | null
          quote_count: number
          incoming_link_count: number
          reads: number
          readers_count: number
          score: number
          yours: boolean
          topic_id: number
          topic_slug: string
          primary_group_name: string | null
          flair_name: string | null
          flair_url: string | null
          flair_bg_color: string | null
          flair_color: string | null
          flair_group_id?: number | null
          version: number
          can_edit: boolean
          can_delete: boolean
          can_recover: boolean
          can_see_hidden_post?: boolean
          can_wiki: boolean
          user_title: string | null
          bookmarked: boolean
          raw: string
          actions_summary: {
            id: number
            count?: number
            acted?: boolean
            can_undo?: boolean
            can_act?: boolean
          }[]
          moderator: boolean
          admin: boolean
          staff: boolean
          user_id: number
          hidden: boolean
          trust_level: number
          deleted_at: string | null
          user_deleted: boolean
          edit_reason: string | null
          can_view_edit_history: boolean
          wiki: boolean
          reviewable_id: number | null
          reviewable_score_count: number
          reviewable_score_pending_count: number
          post_url: string
          mentioned_users?: any[]
          name?: string | null
          display_username?: string | null
        }
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { id: string } } & {
          json: { post?: { raw: string; edit_reason?: string }; bypass_bump?: boolean }
        }
        output: {
          post: {
            id: number
            username: string
            avatar_template: string
            created_at: string
            cooked: string
            post_number: number
            post_type: number
            posts_count: number
            updated_at: string
            reply_count: number
            reply_to_post_number: string | null
            quote_count: number
            incoming_link_count: number
            reads: number
            readers_count: number
            score: number
            yours: boolean
            topic_id: number
            topic_slug: string
            primary_group_name: string | null
            flair_name: string | null
            flair_url: string | null
            flair_bg_color: string | null
            flair_color: string | null
            flair_group_id?: number | null
            badges_granted?: any[]
            version: number
            can_edit: boolean
            can_delete: boolean
            can_recover: boolean
            can_see_hidden_post?: boolean
            can_wiki: boolean
            user_title: string | null
            bookmarked: boolean
            raw: string
            actions_summary: { id: number; can_act: boolean }[]
            moderator: boolean
            admin: boolean
            staff: boolean
            user_id: number
            draft_sequence: number
            hidden: boolean
            trust_level: number
            deleted_at: string | null
            user_deleted: boolean
            edit_reason: string | null
            can_view_edit_history: boolean
            wiki: boolean
            reviewable_id: number | null
            reviewable_score_count: number
            reviewable_score_pending_count: number
            post_url: string
            post_localizations?: any[]
            mentioned_users?: any[]
            name?: string | null
            display_username?: string | null
          }
        }
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { id: unknown } } & { json: { force_destroy?: boolean } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/posts/:id/replies.json': {
      $get: {
        input: { param: { id: string } }
        output: {
          id: number
          name: string | null
          username: string
          avatar_template: string
          created_at: string
          cooked: string
          post_number: number
          post_type: number
          posts_count: number
          updated_at: string
          reply_count: number
          reply_to_post_number: number
          quote_count: number
          incoming_link_count: number
          reads: number
          readers_count: number
          score: number
          yours: boolean
          topic_id: number
          topic_slug: string
          display_username: string | null
          primary_group_name: string | null
          flair_name: string | null
          flair_url: string | null
          flair_bg_color: string | null
          flair_color: string | null
          flair_group_id?: number | null
          version: number
          can_edit: boolean
          can_delete: boolean
          can_recover: boolean
          can_see_hidden_post: boolean
          can_wiki: boolean
          user_title: string | null
          reply_to_user: { id?: number; username: string; name?: string; avatar_template: string }
          bookmarked: boolean
          actions_summary: { id: number; can_act: boolean }[]
          moderator: boolean
          admin: boolean
          staff: boolean
          user_id: number
          hidden: boolean
          trust_level: number
          deleted_at: string | null
          user_deleted: boolean
          edit_reason: string | null
          can_view_edit_history: boolean
          wiki: boolean
          reviewable_id: number | null
          reviewable_score_count: number
          reviewable_score_pending_count: number
          post_url: string
        }[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/posts/:id/locked.json': {
      $put: {
        input: { param: { id: string } } & {
          header: { 'Api-Key': string; 'Api-Username': string }
        } & { json: { locked: string } }
        output: { locked: boolean }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/post_actions.json': {
      $post: {
        input: { header: { 'Api-Key': string; 'Api-Username': string } } & {
          json: { id: number; post_action_type_id: number; flag_topic?: boolean }
        }
        output: {
          id: number
          name: string
          username: string
          avatar_template: string
          created_at: string
          cooked: string
          post_number: number
          post_type: number
          posts_count: number
          updated_at: string
          reply_count: number
          reply_to_post_number: string | null
          quote_count: number
          incoming_link_count: number
          reads: number
          readers_count: number
          score: number
          yours: boolean
          topic_id: number
          topic_slug: string
          display_username: string
          primary_group_name: string | null
          flair_name: string | null
          flair_url: string | null
          flair_bg_color: string | null
          flair_color: string | null
          flair_group_id: number | null
          badges_granted: any[]
          version: number
          can_edit: boolean
          can_delete: boolean
          can_recover: boolean
          can_see_hidden_post: boolean
          can_wiki: boolean
          user_title: string | null
          bookmarked: boolean
          actions_summary: {
            id?: number
            count?: number
            acted?: boolean
            can_undo?: boolean
            can_act?: boolean
          }[]
          moderator: boolean
          admin: boolean
          staff: boolean
          user_id: number
          hidden: boolean
          trust_level: number
          deleted_at: string | null
          user_deleted: boolean
          edit_reason: string | null
          can_view_edit_history: boolean
          wiki: boolean
          reviewable_id: number | null
          reviewable_score_count: number
          reviewable_score_pending_count: number
          post_url: string
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/topics/private-messages/:username.json': {
      $get: {
        input: { param: { username: string } }
        output: {
          users?: { id?: number; username?: string; name?: string; avatar_template?: string }[]
          primary_groups?: any[]
          topic_list?: {
            can_create_topic?: boolean
            draft?: string | null
            draft_key?: string
            draft_sequence?: number
            per_page?: number
            topics?: {
              id?: number
              title?: string
              fancy_title?: string
              slug?: string
              posts_count?: number
              reply_count?: number
              highest_post_number?: number
              image_url?: string | null
              created_at?: string
              last_posted_at?: string
              bumped?: boolean
              bumped_at?: string
              archetype?: string
              unseen?: boolean
              last_read_post_number?: number
              unread_posts?: number
              pinned?: boolean
              unpinned?: string | null
              visible?: boolean
              closed?: boolean
              archived?: boolean
              notification_level?: number
              bookmarked?: boolean
              liked?: boolean
              views?: number
              like_count?: number
              has_summary?: boolean
              last_poster_username?: string
              category_id?: string | null
              pinned_globally?: boolean
              featured_link?: string | null
              allowed_user_count?: number
              posters?: {
                extras?: string
                description?: string
                user_id?: number
                primary_group_id?: number | null
              }[]
              participants?: {
                extras?: string
                description?: string | null
                user_id?: number
                primary_group_id?: number | null
              }[]
            }[]
          }
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/topics/private-messages-sent/:username.json': {
      $get: {
        input: { param: { username: string } }
        output: {
          users?: {
            id?: number
            username?: string
            name?: string | null
            avatar_template?: string
          }[]
          primary_groups?: any[]
          topic_list?: {
            can_create_topic?: boolean
            draft?: string | null
            draft_key?: string
            draft_sequence?: number
            per_page?: number
            topics?: {
              id?: number
              title?: string
              fancy_title?: string
              slug?: string
              posts_count?: number
              reply_count?: number
              highest_post_number?: number
              image_url?: string | null
              created_at?: string
              last_posted_at?: string
              bumped?: boolean
              bumped_at?: string
              archetype?: string
              unseen?: boolean
              last_read_post_number?: number
              unread_posts?: number
              pinned?: boolean
              unpinned?: string | null
              visible?: boolean
              closed?: boolean
              archived?: boolean
              notification_level?: number
              bookmarked?: boolean
              liked?: boolean
              views?: number
              like_count?: number
              has_summary?: boolean
              last_poster_username?: string
              category_id?: string | null
              pinned_globally?: boolean
              featured_link?: string | null
              allowed_user_count?: number
              posters?: {
                extras?: string
                description?: string
                user_id?: number
                primary_group_id?: number | null
              }[]
              participants?: any[]
            }[]
          }
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/search.json': {
      $get: {
        input: { query: { q?: string; page?: unknown } }
        output: {
          posts: any[]
          users: any[]
          categories: any[]
          tags: { id: number; name: string; slug: string }[]
          groups: any[]
          grouped_search_result: {
            more_posts: string | null
            more_users: string | null
            more_categories: string | null
            term: string
            search_log_id: number
            more_full_page_results: string | null
            can_create_topic: boolean
            error: string | null
            extra?: { categories?: any[] | null }
            post_ids: any[]
            user_ids: any[]
            category_ids: any[]
            tag_ids: any[]
            group_ids: any[]
          }
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/site.json': {
      $get: {
        input: {}
        output: {
          tos_url?: string
          privacy_policy_url?: string
          default_archetype: string
          notification_types: {
            mentioned: number
            replied: number
            quoted: number
            edited: number
            liked: number
            private_message: number
            invited_to_private_message: number
            invitee_accepted: number
            posted: number
            watching_category_or_tag: number
            new_features?: number
            admin_problems?: number
            moved_post: number
            linked: number
            granted_badge: number
            invited_to_topic: number
            custom: number
            group_mentioned: number
            group_message_summary: number
            watching_first_post: number
            topic_reminder: number
            liked_consolidated: number
            linked_consolidated: number
            post_approved: number
            code_review_commit_approved: number
            membership_request_accepted: number
            membership_request_consolidated: number
            bookmark_reminder: number
            reaction: number
            votes_released: number
            event_reminder: number
            event_invitation: number
            chat_mention: number
            chat_message: number
            chat_invitation: number
            chat_group_mention: number
            chat_quoted?: number
            chat_watched_thread?: number
            upcoming_change_available?: number
            upcoming_change_automatically_promoted?: number
            assigned?: number
            question_answer_user_commented?: number
            following?: number
            following_created_topic?: number
            following_replied?: number
            circles_activity?: number
            boost?: number
            suggested_edit_created?: number
            suggested_edit_accepted?: number
            live_invitation?: number
          }
          post_types: {
            regular: number
            moderator_action: number
            small_action: number
            whisper: number
          }
          trust_levels: {
            newuser: number
            basic: number
            member: number
            regular: number
            leader: number
          }
          user_tips?: {
            first_notification: number
            topic_timeline: number
            post_menu: number
            topic_notification_levels: number
            suggested_topics: number
          }
          groups: {
            id: number
            name: string
            full_name?: string
            display_name?: string
            flair_url: string | null
            flair_bg_color: string | null
            flair_color: string | null
            automatic: boolean
          }[]
          filters: any[]
          anonymous_list_filters: any[]
          homepage_choices: any[]
          homepage_options: { id: string; path: string; server_side: boolean }[]
          periods: any[]
          top_menu_items: any[]
          anonymous_top_menu_items: any[]
          uncategorized_category_id: number
          user_field_max_length: number
          post_action_types: {
            id: number | null
            name_key: string | null
            name: string
            description: string
            short_description: string
            is_flag: boolean
            require_message: boolean
            enabled: boolean
            applies_to: any[]
            is_used: boolean
            position?: number
            auto_action_type: boolean
            system?: boolean
          }[]
          topic_flag_types: {
            id: number | null
            name_key: string | null
            name: string
            description: string
            short_description: string
            is_flag: boolean
            require_message: boolean
            enabled: boolean
            applies_to: any[]
            is_used: boolean
            position?: number
            auto_action_type: boolean
            system?: boolean
          }[]
          can_create_tag: boolean
          can_search: boolean
          can_tag_topics: boolean
          can_tag_pms: boolean
          tags_filter_regexp: string
          top_tags: { id: number; name: string; slug: string }[]
          wizard_required?: boolean
          can_associate_groups?: boolean
          email_configured: boolean
          upcoming_changes_with_css?: string[]
          topic_featured_link_allowed_category_ids: any[]
          user_themes: {
            theme_id: number
            name: string
            default: boolean
            color_scheme_id: number | null
            dark_color_scheme_id?: number | null
            only_theme_color_schemes?: boolean
          }[]
          user_color_schemes: {
            id: number
            name: string
            is_dark: boolean
            theme_id?: number | null
            colors: any[]
          }[]
          default_light_color_scheme: { [key: string]: unknown } | null
          default_dark_color_scheme: { [key: string]: unknown } | null
          censored_regexp: { [key: string]: unknown }[]
          custom_emoji_translation: {}
          watched_words_replace: string | null
          watched_words_link: string | null
          markdown_additional_options?: { [key: string]: unknown }
          hashtag_configurations?: { [key: string]: unknown }
          hashtag_icons?: { [key: string]: unknown }
          displayed_about_plugin_stat_groups?: any[]
          categories: {
            id: number
            name: string
            color: string
            text_color: string
            style_type?: string
            emoji?: string | null
            icon?: string | null
            slug: string
            topic_count: number
            post_count: number
            position: number
            description?: string | null
            description_text?: string | null
            description_excerpt?: string | null
            topic_url: string
            read_restricted: boolean
            permission: number
            notification_level: number
            topic_template: string | null
            topic_title_placeholder: string | null
            has_children: boolean
            subcategory_count: number | null
            sort_order: string | null
            sort_ascending: string | null
            show_subcategory_list: boolean
            num_featured_topics: number
            default_view: string | null
            subcategory_list_style: string
            default_top_period: string
            default_list_filter: string
            minimum_required_tags: number
            navigate_to_first_post_after_read: boolean
            allow_global_tags: boolean
            required_tag_groups: { min_count: number }[]
            read_only_banner: string | null
            uploaded_logo: string | null
            uploaded_logo_dark: string | null
            uploaded_background: string | null
            uploaded_background_dark: string | null
            can_edit: boolean
            custom_fields?: { [key: string]: unknown } | null
            parent_category_id?: number
            form_template_ids?: any[]
            category_types?: { [key: string]: unknown }
          }[]
          archetypes: { id: string; name: string; options: any[] }[]
          user_fields: any[]
          auth_providers: any[]
          whispers_allowed_groups_names?: any[]
          denied_emojis?: any[]
          valid_flag_applies_to_types?: any[]
          navigation_menu_site_top_tags?: any[]
          full_name_required_for_signup: boolean
          full_name_visible_in_signup: boolean
          admin_config_login_routes?: any[]
          access_control?: {
            mandatory_acl: { [key: string]: unknown }
            banned_acl: { [key: string]: unknown }
          }
          permanent_upcoming_change_names?: string[]
          category_types?: {
            id: string
            name: string
            title: string
            description: string
            icon: string
            svg_icon: string | null
            available: boolean
            visible: boolean
            configuration_schema: { [key: string]: unknown }
          }[]
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/site/basic-info.json': {
      $get: {
        input: {}
        output: {
          logo_url: string
          logo_small_url: string
          apple_touch_icon_url: string
          favicon_url: string
          title: string
          description: string
          header_primary_color: string
          header_background_color: string
          login_required: boolean
          locale: string
          include_in_discourse_discover: boolean
          mobile_logo_url: string
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/tag_groups.json': {
      $get: {
        input: {}
        output: {
          tag_groups: {
            id: number
            name: string
            tags: { id: number; name: string; slug: string }[]
            parent_tag: { id: number; name: string; slug: string }[]
            one_per_topic: boolean
            permissions: { [key: string]: number }
          }[]
        }
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { json: { name: string } }
        output: {
          tag_group: {
            id: number
            name: string
            tags: { id: number; name: string; slug: string }[]
            parent_tag: { id: number; name: string; slug: string }[]
            one_per_topic: boolean
            permissions: { [key: string]: unknown }
          }
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/tag_groups/:id.json': {
      $get: {
        input: { param: { id: string } }
        output: {
          tag_group?: {
            id?: number
            name?: string
            tag_names?: any[]
            parent_tag_name?: any[]
            one_per_topic?: boolean
            permissions?: { everyone?: number }
          }
        }
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { id: string } } & { json: { name?: string } }
        output: {
          success?: string
          tag_group?: {
            id?: number
            name?: string
            tag_names?: any[]
            parent_tag_name?: any[]
            one_per_topic?: boolean
            permissions?: { everyone?: number }
          }
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/tags.json': {
      $get: {
        input: {}
        output: {
          tags?: {
            id?: number
            text?: string
            name?: string
            count?: number
            pm_count?: number
            target_tag?: string | null
          }[]
          extras?: { categories?: any[] }
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/tag/:name.json': {
      $get: {
        input: { param: { name: string } }
        output: {
          users?: {
            id?: number
            username?: string
            name?: string | null
            avatar_template?: string
          }[]
          primary_groups?: any[]
          topic_list?: {
            can_create_topic?: boolean
            draft?: string | null
            draft_key?: string
            draft_sequence?: number
            per_page?: number
            tags?: { id?: number; name?: string; topic_count?: number; staff?: boolean }[]
            topics?: {
              id?: number
              title?: string
              fancy_title?: string
              slug?: string
              posts_count?: number
              reply_count?: number
              highest_post_number?: number
              image_url?: string | null
              created_at?: string
              last_posted_at?: string
              bumped?: boolean
              bumped_at?: string
              archetype?: string
              unseen?: boolean
              last_read_post_number?: number
              unread_posts?: number
              pinned?: boolean
              unpinned?: string | null
              visible?: boolean
              closed?: boolean
              archived?: boolean
              notification_level?: number
              bookmarked?: boolean
              liked?: boolean
              tags?: any[]
              views?: number
              like_count?: number
              has_summary?: boolean
              last_poster_username?: string
              category_id?: number
              pinned_globally?: boolean
              featured_link?: string | null
              posters?: {
                extras?: string
                description?: string
                user_id?: number
                primary_group_id?: number | null
              }[]
            }[]
          }
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/t/:id/posts.json': {
      $get: {
        input: { param: { id: string } } & {
          header: { 'Api-Key': string; 'Api-Username': string }
        } & { json: { 'post_ids[]': number } }
        output: {
          post_stream?: {
            posts?: {
              id?: number
              name?: string | null
              username?: string
              avatar_template?: string
              created_at?: string
              cooked?: string
              post_number?: number
              post_type?: number
              updated_at?: string
              reply_count?: number
              reply_to_post_number?: string | null
              quote_count?: number
              incoming_link_count?: number
              reads?: number
              readers_count?: number
              score?: number
              yours?: boolean
              topic_id?: number
              topic_slug?: string
              display_username?: string | null
              primary_group_name?: string | null
              flair_name?: string | null
              flair_url?: string | null
              flair_bg_color?: string | null
              flair_color?: string | null
              version?: number
              can_edit?: boolean
              can_delete?: boolean
              can_recover?: boolean
              can_wiki?: boolean
              read?: boolean
              user_title?: string | null
              actions_summary?: { id?: number; can_act?: boolean }[]
              moderator?: boolean
              admin?: boolean
              staff?: boolean
              user_id?: number
              hidden?: boolean
              trust_level?: number
              deleted_at?: string | null
              user_deleted?: boolean
              edit_reason?: string | null
              can_view_edit_history?: boolean
              wiki?: boolean
              reviewable_id?: number
              reviewable_score_count?: number
              reviewable_score_pending_count?: number
            }[]
          }
          id?: number
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/t/:id.json': {
      $get: {
        input: { param: { id: string } } & { header: { 'Api-Key': string; 'Api-Username': string } }
        output: {
          post_stream: {
            posts: {
              id: number
              name: string
              username: string
              avatar_template: string
              created_at: string
              cooked: string
              post_number: number
              post_type: number
              updated_at: string
              reply_count: number
              reply_to_post_number: string | null
              quote_count: number
              incoming_link_count: number
              reads: number
              readers_count: number
              score: number
              yours: boolean
              topic_id: number
              topic_slug: string
              display_username: string
              primary_group_name: string | null
              flair_name: string | null
              flair_url: string | null
              flair_bg_color: string | null
              flair_color: string | null
              version: number
              can_edit: boolean
              can_delete: boolean
              can_recover: boolean
              can_see_hidden_post?: boolean
              can_wiki: boolean
              link_counts: {
                url: string
                internal: boolean
                reflection: boolean
                title: string
                clicks: number
              }[]
              read: boolean
              user_title: string | null
              bookmarked: boolean
              actions_summary: { id: number; can_act: boolean }[]
              moderator: boolean
              admin: boolean
              staff: boolean
              user_id: number
              hidden: boolean
              trust_level: number
              deleted_at: string | null
              user_deleted: boolean
              edit_reason: string | null
              can_view_edit_history: boolean
              wiki: boolean
              reviewable_id: number
              reviewable_score_count: number
              reviewable_score_pending_count: number
            }[]
            stream: any[]
          }
          timeline_lookup: any[]
          suggested_topics: {
            id: number
            title: string
            fancy_title: string
            slug: string
            posts_count: number
            reply_count: number
            highest_post_number: number
            image_url: string | null
            created_at: string
            last_posted_at: string | null
            bumped: boolean
            bumped_at: string
            archetype: string
            unseen: boolean
            pinned: boolean
            unpinned: string | null
            excerpt: string
            visible: boolean
            closed: boolean
            archived: boolean
            bookmarked: string | null
            liked: string | null
            tags: { id: number; name: string; slug: string }[]
            tags_descriptions: {}
            like_count: number
            views: number
            category_id: number
            featured_link: string | null
            posters: {
              extras: string
              description: string
              user: { id: number; username: string; name: string; avatar_template: string }
            }[]
          }[]
          tags: { id: number; name: string; slug: string }[]
          tags_descriptions: {}
          id: number
          title: string
          fancy_title: string
          posts_count: number
          created_at: string
          views: number
          reply_count: number
          like_count: number
          last_posted_at: string | null
          visible: boolean
          closed: boolean
          archived: boolean
          has_summary: boolean
          archetype: string
          slug: string
          category_id: number
          word_count: number | null
          deleted_at: string | null
          user_id: number
          featured_link: string | null
          pinned_globally: boolean
          pinned_at: string | null
          pinned_until: string | null
          image_url: string | null
          slow_mode_seconds: number
          draft: string | null
          draft_key: string
          draft_sequence: number
          unpinned: string | null
          pinned: boolean
          current_post_number?: number
          highest_post_number: number | null
          deleted_by: string | null
          has_deleted: boolean
          actions_summary: { id: number; count: number; hidden: boolean; can_act: boolean }[]
          chunk_size: number
          bookmarked: boolean
          bookmarks: any[]
          topic_timer: string | null
          message_bus_last_id: number
          participant_count: number
          show_read_indicator: boolean
          thumbnails: string | null
          slow_mode_enabled_until: string | null
          details: {
            can_edit: boolean
            notification_level: number
            can_move_posts: boolean
            can_delete: boolean
            can_remove_allowed_users: boolean
            can_create_post: boolean
            can_reply_as_new_topic: boolean
            can_invite_to?: boolean
            can_invite_via_email?: boolean
            can_flag_topic?: boolean
            can_convert_topic: boolean
            can_review_topic: boolean
            can_close_topic: boolean
            can_archive_topic: boolean
            can_split_merge_topic: boolean
            can_edit_staff_notes: boolean
            can_toggle_topic_visibility: boolean
            can_pin_unpin_topic: boolean
            can_banner_topic?: boolean
            can_moderate_category: boolean
            can_remove_self_id: number
            participants?: {
              id: number
              username: string
              name: string
              avatar_template: string
              post_count: number
              primary_group_name: string | null
              flair_name: string | null
              flair_url: string | null
              flair_color: string | null
              flair_bg_color: string | null
              flair_group_id?: number | null
              admin: boolean
              moderator: boolean
              trust_level: number
            }[]
            created_by: { id: number; username: string; name: string; avatar_template: string }
            last_poster: { id: number; username: string; name: string; avatar_template: string }
          }
        }
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { id: string } } & { header: { 'Api-Key': string; 'Api-Username': string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/t/-/:id.json': {
      $put: {
        input: { param: { id: string } } & {
          header: { 'Api-Key': string; 'Api-Username': string }
        } & { json: { topic?: { title?: string; category_id?: number } } }
        output: {
          basic_topic?: {
            id?: number
            title?: string
            fancy_title?: string
            slug?: string
            posts_count?: number
          }
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/t/:id/invite.json': {
      $post: {
        input: { param: { id: string } } & {
          header: { 'Api-Key': string; 'Api-Username': string }
        } & { json: { user?: string; email?: string } }
        output: {
          user?: { id?: number; username?: string; name?: string; avatar_template?: string }
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/t/:id/invite-group.json': {
      $post: {
        input: { param: { id: string } } & {
          header: { 'Api-Key': string; 'Api-Username': string }
        } & { json: { group?: string; should_notify?: boolean } }
        output: { group?: { id?: number; name?: string } }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/t/:id/bookmark.json': {
      $put: {
        input: { param: { id: string } } & { header: { 'Api-Key': string; 'Api-Username': string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/t/:id/status.json': {
      $put: {
        input: { param: { id: string } } & {
          header: { 'Api-Key': string; 'Api-Username': string }
        } & {
          json: {
            status: 'closed' | 'pinned' | 'pinned_globally' | 'archived' | 'visible'
            enabled: 'true' | 'false'
            until?: string
          }
        }
        output: { success?: string; topic_status_update?: string | null }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/latest.json': {
      $get: {
        input: { query: { order?: string; ascending?: string; per_page?: unknown } } & {
          header: { 'Api-Key': string; 'Api-Username': string }
        }
        output: {
          users?: {
            id?: number
            username?: string
            name?: string | null
            avatar_template?: string
          }[]
          primary_groups?: any[]
          topic_list?: {
            can_create_topic?: boolean
            draft?: string | null
            draft_key?: string
            draft_sequence?: number
            per_page?: number
            topics?: {
              id?: number
              title?: string
              fancy_title?: string
              slug?: string
              posts_count?: number
              reply_count?: number
              highest_post_number?: number
              image_url?: string
              created_at?: string
              last_posted_at?: string
              bumped?: boolean
              bumped_at?: string
              archetype?: string
              unseen?: boolean
              last_read_post_number?: number
              unread_posts?: number
              pinned?: boolean
              unpinned?: string | null
              visible?: boolean
              closed?: boolean
              archived?: boolean
              notification_level?: number
              bookmarked?: boolean
              liked?: boolean
              views?: number
              like_count?: number
              has_summary?: boolean
              last_poster_username?: string
              category_id?: number
              op_like_count?: number
              pinned_globally?: boolean
              featured_link?: string | null
              posters?: {
                extras?: string
                description?: string
                user_id?: number
                primary_group_id?: number | null
              }[]
            }[]
          }
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/top.json': {
      $get: {
        input: { query: { period?: string; per_page?: unknown } } & {
          header: { 'Api-Key': string; 'Api-Username': string }
        }
        output: {
          users?: { id?: number; username?: string; name?: string; avatar_template?: string }[]
          primary_groups?: any[]
          topic_list?: {
            can_create_topic?: boolean
            draft?: string | null
            draft_key?: string
            draft_sequence?: number
            for_period?: string
            per_page?: number
            topics?: {
              id?: number
              title?: string
              fancy_title?: string
              slug?: string
              posts_count?: number
              reply_count?: number
              highest_post_number?: number
              image_url?: string | null
              created_at?: string
              last_posted_at?: string
              bumped?: boolean
              bumped_at?: string
              archetype?: string
              unseen?: boolean
              last_read_post_number?: number
              unread_posts?: number
              pinned?: boolean
              unpinned?: boolean
              visible?: boolean
              closed?: boolean
              archived?: boolean
              notification_level?: number
              bookmarked?: boolean
              liked?: boolean
              views?: number
              like_count?: number
              has_summary?: boolean
              last_poster_username?: string
              category_id?: number
              op_like_count?: number
              pinned_globally?: boolean
              featured_link?: string | null
              posters?: {
                extras?: string | null
                description?: string
                user_id?: number
                primary_group_id?: number | null
              }[]
            }[]
          }
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/t/:id/notifications.json': {
      $post: {
        input: { param: { id: string } } & {
          header: { 'Api-Key': string; 'Api-Username': string }
        } & { json: { notification_level: '0' | '1' | '2' | '3' } }
        output: { success?: string }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/t/:id/change-timestamp.json': {
      $put: {
        input: { param: { id: string } } & {
          header: { 'Api-Key': string; 'Api-Username': string }
        } & { json: { timestamp: string } }
        output: { success?: string }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/t/:id/timer.json': {
      $post: {
        input: { param: { id: string } } & {
          header: { 'Api-Key': string; 'Api-Username': string }
        } & {
          json: {
            time?: string
            status_type?: string
            based_on_last_post?: boolean
            category_id?: number
          }
        }
        output: {
          success?: string
          execute_at?: string
          duration?: string | null
          based_on_last_post?: boolean
          closed?: boolean
          category_id?: number | null
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/t/external_id/:external_id.json': {
      $get: {
        input: { param: { external_id: string } }
        output: {}
        outputFormat: string
        status: 301
      }
    }
  } & {
    '/uploads.json': {
      $post: {
        input: {
          form: {
            upload_type:
              | 'avatar'
              | 'profile_background'
              | 'card_background'
              | 'custom_emoji'
              | 'composer'
            user_id?: number
            synchronous?: boolean
            file?: File
          }
        }
        output: {
          id: number
          url: string
          original_filename: string
          filesize: number
          width: number
          height: number
          thumbnail_width: number
          thumbnail_height: number
          extension: string
          short_url: string
          short_path: string
          retain_hours: string | null
          human_filesize: string
          dominant_color?: string | null
          thumbnail?: {
            id?: number
            upload_id?: number
            url?: string
            extension?: string
            width?: number
            height?: number
            filesize?: number
          } | null
          optimized_video?: {
            id?: number
            upload_id?: number
            url?: string
            extension?: string
            filesize?: number
            sha1?: string
            original_filename?: string
          } | null
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/uploads/generate-presigned-put.json': {
      $post: {
        input: {
          json: {
            type: 'avatar' | 'profile_background' | 'card_background' | 'custom_emoji' | 'composer'
            file_name: string
            file_size: number
            metadata?: { 'sha1-checksum'?: string }
          }
        }
        output: {
          key?: string
          url?: string
          signed_headers?: { [key: string]: unknown }
          unique_identifier?: string
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/uploads/complete-external-upload.json': {
      $post: {
        input: {
          json: {
            unique_identifier: string
            for_private_message?: string
            for_site_setting?: string
            pasted?: string
          }
        }
        output: {
          id: number
          url: string
          original_filename: string
          filesize: number
          width: number
          height: number
          thumbnail_width: number
          thumbnail_height: number
          extension: string
          short_url: string
          short_path: string
          retain_hours: string | null
          human_filesize: string
          dominant_color?: string | null
          thumbnail?: {
            id?: number
            upload_id?: number
            url?: string
            extension?: string
            width?: number
            height?: number
            filesize?: number
          } | null
          optimized_video?: {
            id?: number
            upload_id?: number
            url?: string
            extension?: string
            filesize?: number
            sha1?: string
            original_filename?: string
          } | null
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/uploads/create-multipart.json': {
      $post: {
        input: {
          json: {
            upload_type:
              | 'avatar'
              | 'profile_background'
              | 'card_background'
              | 'custom_emoji'
              | 'composer'
            file_name: string
            file_size: number
            metadata?: { 'sha1-checksum'?: string }
          }
        }
        output: { key: string; external_upload_identifier: string; unique_identifier: string }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/uploads/batch-presign-multipart-parts.json': {
      $post: {
        input: { json: { part_numbers: any[]; unique_identifier: string } }
        output: { presigned_urls: { [key: string]: unknown } }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/uploads/abort-multipart.json': {
      $post: {
        input: { json: { external_upload_identifier: string } }
        output: { success: string }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/uploads/complete-multipart.json': {
      $post: {
        input: { json: { unique_identifier: string; parts: any[] } }
        output: {
          id: number
          url: string
          original_filename: string
          filesize: number
          width: number
          height: number
          thumbnail_width: number
          thumbnail_height: number
          extension: string
          short_url: string
          short_path: string
          retain_hours: string | null
          human_filesize: string
          dominant_color?: string | null
          thumbnail?: {
            id?: number
            upload_id?: number
            url?: string
            extension?: string
            width?: number
            height?: number
            filesize?: number
          } | null
          optimized_video?: {
            id?: number
            upload_id?: number
            url?: string
            extension?: string
            filesize?: number
            sha1?: string
            original_filename?: string
          } | null
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/user_badges.json': {
      $post: { input: { json: unknown | unknown }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/user-badges/:username.json': {
      $get: {
        input: { param: { username: string } }
        output: {
          badges?: {
            id: number
            name: string
            description: string
            grant_count: number
            allow_title: boolean
            multiple_grant: boolean
            icon: string
            image_url: string | null
            listable: boolean
            enabled: boolean
            badge_grouping_id: number
            system: boolean
            slug: string
            manually_grantable: boolean
            badge_type_id: number
          }[]
          badge_types?: { id: number; name: string; sort_order: number }[]
          granted_bies?: {
            id: number
            username: string
            name: string
            avatar_template: string
            flair_name: string | null
            admin: boolean
            moderator: boolean
            trust_level: number
          }[]
          user_badges: {
            id: number
            granted_at: string
            grouping_position: number
            is_favorite: string | null
            can_favorite: boolean
            badge_id: number
            granted_by_id: number
          }[]
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/users.json': {
      $post: {
        input: { header: { 'Api-Key': string; 'Api-Username': string } } & {
          json: {
            name: string
            email: string
            password: string
            username: string
            active?: boolean
            approved?: boolean
            user_fields?: { '1'?: boolean }
            external_ids?: { [key: string]: unknown }
          }
        }
        output: { success: boolean; active: boolean; message: string; user_id?: number }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/u/:username.json': {
      $get: {
        input: { param: { username: string } } & {
          header: { 'Api-Key': string; 'Api-Username': string }
        }
        output: {
          user_badges: any[]
          user: {
            id: number
            username: string
            name: string
            avatar_template: string
            last_posted_at: string | null
            last_seen_at: string | null
            created_at: string
            ignored: boolean
            muted: boolean
            available_profile_flag_ids?: number[]
            pending_profile_flag_id?: number
            pending_profile_report_id?: number
            pending_profile_report_flag_count?: number
            can_report_profile_by_email?: boolean
            can_submit_profile_dsa_notice?: boolean
            can_ignore_user: boolean
            can_ignore_users?: boolean
            can_mute_user: boolean
            can_mute_users?: boolean
            can_send_private_messages: boolean
            can_send_private_message_to_user: boolean
            trust_level: number
            moderator: boolean
            admin: boolean
            title: string | null
            badge_count: number
            second_factor_backup_enabled?: boolean
            user_fields?: { '1': string | null; '2': string | null }
            custom_fields: { first_name?: string | null }
            time_read: number
            recent_time_read: number
            primary_group_id: number | null
            primary_group_name: string | null
            flair_group_id: number | null
            flair_name: string | null
            flair_url: string | null
            flair_bg_color: string | null
            flair_color: string | null
            featured_topic: {
              id: number
              title: string
              fancy_title: string
              slug: string
              posts_count: number
            }
            staged: boolean
            can_edit: boolean
            can_edit_avatar: boolean
            can_upload_avatar: boolean
            can_edit_username: boolean
            can_edit_email: boolean
            can_edit_name: boolean
            uploaded_avatar_id: number | null
            has_title_badges: boolean
            pending_count: number
            pending_posts_count?: number
            profile_view_count: number
            second_factor_enabled: boolean
            can_upload_profile_header: boolean
            can_upload_user_card_background: boolean
            post_count: number
            topic_count: number
            can_be_deleted: boolean
            can_delete_all_posts: boolean
            staff_only_settings?: string[]
            locale: string | null
            muted_category_ids: any[]
            regular_category_ids: any[]
            watched_tags: any[]
            watching_first_post_tags: any[]
            tracked_tags: any[]
            muted_tags: any[]
            tracked_category_ids: any[]
            watched_category_ids: any[]
            watched_first_post_category_ids: any[]
            system_avatar_upload_id: string | null
            system_avatar_template: string
            associated_account_avatars: {
              id: number
              name: string
              upload_id: number
              avatar_template: string
            }[]
            selected_user_associated_account_id: number | null
            muted_usernames: any[]
            ignored_usernames: any[]
            allowed_pm_usernames: any[]
            mailing_list_posts_per_day: number
            can_change_bio: boolean
            can_change_location: boolean
            can_change_website: boolean
            can_change_tracking_preferences: boolean
            user_api_keys: string | null
            user_passkeys?: any[]
            sidebar_tags?: any[]
            sidebar_category_ids?: any[]
            display_sidebar_tags?: boolean
            can_pick_theme_with_custom_homepage?: boolean
            user_auth_tokens: {
              id: number
              client_ip: string
              location: string
              browser: string
              device: string
              os: string
              icon: string
              created_at: string
              seen_at: string
              is_active: boolean
            }[]
            user_notification_schedule: {
              enabled: boolean
              day_0_start_time: number
              day_0_end_time: number
              day_1_start_time: number
              day_1_end_time: number
              day_2_start_time: number
              day_2_end_time: number
              day_3_start_time: number
              day_3_end_time: number
              day_4_start_time: number
              day_4_end_time: number
              day_5_start_time: number
              day_5_end_time: number
              day_6_start_time: number
              day_6_end_time: number
            }
            use_logo_small_as_avatar: boolean
            featured_user_badge_ids: any[]
            invited_by: string | null
            groups: {
              id: number
              automatic: boolean
              name: string
              display_name: string
              user_count: number
              mentionable_level: number
              messageable_level: number
              visibility_level: number
              primary_group: boolean
              title: string | null
              grant_trust_level: string | null
              incoming_email: string | null
              has_messages: boolean
              flair_url: string | null
              flair_bg_color: string | null
              flair_color: string | null
              bio_raw: string | null
              bio_cooked: string | null
              bio_excerpt: string | null
              public_admission: boolean
              public_exit: boolean
              allow_membership_requests: boolean
              full_name: string | null
              default_notification_level: number
              membership_request_template: string | null
              members_visibility_level: number
              can_see_members: boolean
              can_admin_group: boolean
              publish_read_state: boolean
            }[]
            group_users: {
              group_id: number
              user_id: number
              notification_level: number
              owner?: boolean
            }[]
            user_option: {
              user_id: number
              mailing_list_mode: boolean
              mailing_list_mode_frequency: number
              email_digests: boolean
              email_level: number
              email_messages_level: number
              external_links_in_new_tab: boolean
              bookmark_auto_delete_preference?: number
              color_scheme_id: string | null
              dark_scheme_id: string | null
              dynamic_favicon: boolean
              enable_quoting: boolean
              enable_smart_lists: boolean
              enable_markdown_monospace_font: boolean
              digest_after_minutes: number
              automatically_unpin_topics: boolean
              auto_track_topics_after_msecs: number
              notification_level_when_replying: number
              new_topic_duration_minutes: number
              email_previous_replies: number
              email_in_reply_to: boolean
              like_notification_frequency: number
              notify_on_linked_posts: boolean
              push_notification_level: string
              enable_upcoming_change_available_notifications: boolean
              include_tl0_in_digests: boolean
              theme_ids: any[]
              theme_key_seq: number
              allow_private_messages: boolean
              enable_allowed_pm_users: boolean
              homepage_id: string | null
              hide_profile_and_presence: boolean
              hide_profile: boolean
              hide_presence: boolean
              text_size: string
              text_size_seq: number
              title_count_mode: string
              timezone: string | null
              skip_new_user_tips: boolean
              default_calendar?: string
              oldest_search_log_date?: string | null
              sidebar_link_to_filtered_list?: boolean
              sidebar_show_count_of_new_items?: boolean
              watched_precedence_over_muted?: boolean
              seen_popups?: any[] | null
              composition_mode?: number
              interface_color_mode: number
              automatically_translate: boolean
              understood_languages: string[]
              hidden_composer_toolbar_buttons: string[]
              show_original_content: boolean
              send_shortcut: string
            }
          }
        }
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { username: string } } & {
          header: { 'Api-Key': string; 'Api-Username': string }
        } & { json: { name?: string; external_ids?: { [key: string]: unknown } } }
        output: { success: string; user: { [key: string]: unknown } }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/u/by-external/:external_id.json': {
      $get: {
        input: { param: { external_id: string } } & {
          header: { 'Api-Key': string; 'Api-Username': string }
        }
        output: {
          user_badges: any[]
          user: {
            id: number
            username: string
            name: string
            avatar_template: string
            last_posted_at: string | null
            last_seen_at: string | null
            created_at: string
            ignored: boolean
            muted: boolean
            available_profile_flag_ids?: number[]
            pending_profile_flag_id?: number
            pending_profile_report_id?: number
            pending_profile_report_flag_count?: number
            can_report_profile_by_email?: boolean
            can_submit_profile_dsa_notice?: boolean
            can_ignore_user: boolean
            can_ignore_users?: boolean
            can_mute_user: boolean
            can_mute_users?: boolean
            can_send_private_messages: boolean
            can_send_private_message_to_user: boolean
            trust_level: number
            moderator: boolean
            admin: boolean
            title: string | null
            badge_count: number
            second_factor_backup_enabled?: boolean
            user_fields?: { '1': string | null; '2': string | null }
            custom_fields: { first_name?: string | null }
            time_read: number
            recent_time_read: number
            primary_group_id: number | null
            primary_group_name: string | null
            flair_group_id: number | null
            flair_name: string | null
            flair_url: string | null
            flair_bg_color: string | null
            flair_color: string | null
            featured_topic: {
              id: number
              title: string
              fancy_title: string
              slug: string
              posts_count: number
            }
            staged: boolean
            can_edit: boolean
            can_edit_avatar: boolean
            can_upload_avatar: boolean
            can_edit_username: boolean
            can_edit_email: boolean
            can_edit_name: boolean
            uploaded_avatar_id: number | null
            has_title_badges: boolean
            pending_count: number
            pending_posts_count?: number
            profile_view_count: number
            second_factor_enabled: boolean
            can_upload_profile_header: boolean
            can_upload_user_card_background: boolean
            post_count: number
            topic_count: number
            can_be_deleted: boolean
            can_delete_all_posts: boolean
            staff_only_settings?: string[]
            locale: string | null
            muted_category_ids: any[]
            regular_category_ids: any[]
            watched_tags: any[]
            watching_first_post_tags: any[]
            tracked_tags: any[]
            muted_tags: any[]
            tracked_category_ids: any[]
            watched_category_ids: any[]
            watched_first_post_category_ids: any[]
            system_avatar_upload_id: string | null
            system_avatar_template: string
            associated_account_avatars: {
              id: number
              name: string
              upload_id: number
              avatar_template: string
            }[]
            selected_user_associated_account_id: number | null
            muted_usernames: any[]
            ignored_usernames: any[]
            allowed_pm_usernames: any[]
            mailing_list_posts_per_day: number
            can_change_bio: boolean
            can_change_location: boolean
            can_change_website: boolean
            can_change_tracking_preferences: boolean
            user_api_keys: string | null
            user_passkeys?: any[]
            sidebar_tags?: any[]
            sidebar_category_ids?: any[]
            display_sidebar_tags?: boolean
            can_pick_theme_with_custom_homepage?: boolean
            user_auth_tokens: {
              id: number
              client_ip: string
              location: string
              browser: string
              device: string
              os: string
              icon: string
              created_at: string
              seen_at: string
              is_active: boolean
            }[]
            user_notification_schedule: {
              enabled: boolean
              day_0_start_time: number
              day_0_end_time: number
              day_1_start_time: number
              day_1_end_time: number
              day_2_start_time: number
              day_2_end_time: number
              day_3_start_time: number
              day_3_end_time: number
              day_4_start_time: number
              day_4_end_time: number
              day_5_start_time: number
              day_5_end_time: number
              day_6_start_time: number
              day_6_end_time: number
            }
            use_logo_small_as_avatar: boolean
            featured_user_badge_ids: any[]
            invited_by: string | null
            groups: {
              id: number
              automatic: boolean
              name: string
              display_name: string
              user_count: number
              mentionable_level: number
              messageable_level: number
              visibility_level: number
              primary_group: boolean
              title: string | null
              grant_trust_level: string | null
              incoming_email: string | null
              has_messages: boolean
              flair_url: string | null
              flair_bg_color: string | null
              flair_color: string | null
              bio_raw: string | null
              bio_cooked: string | null
              bio_excerpt: string | null
              public_admission: boolean
              public_exit: boolean
              allow_membership_requests: boolean
              full_name: string | null
              default_notification_level: number
              membership_request_template: string | null
              members_visibility_level: number
              can_see_members: boolean
              can_admin_group: boolean
              publish_read_state: boolean
            }[]
            group_users: {
              group_id: number
              user_id: number
              notification_level: number
              owner?: boolean
            }[]
            user_option: {
              user_id: number
              mailing_list_mode: boolean
              mailing_list_mode_frequency: number
              email_digests: boolean
              email_level: number
              email_messages_level: number
              external_links_in_new_tab: boolean
              bookmark_auto_delete_preference?: number
              color_scheme_id: string | null
              dark_scheme_id: string | null
              dynamic_favicon: boolean
              enable_quoting: boolean
              enable_smart_lists: boolean
              enable_markdown_monospace_font: boolean
              digest_after_minutes: number
              automatically_unpin_topics: boolean
              auto_track_topics_after_msecs: number
              notification_level_when_replying: number
              new_topic_duration_minutes: number
              email_previous_replies: number
              email_in_reply_to: boolean
              like_notification_frequency: number
              notify_on_linked_posts: boolean
              push_notification_level: string
              enable_upcoming_change_available_notifications: boolean
              include_tl0_in_digests: boolean
              theme_ids: any[]
              theme_key_seq: number
              allow_private_messages: boolean
              enable_allowed_pm_users: boolean
              homepage_id: string | null
              hide_profile_and_presence: boolean
              hide_profile: boolean
              hide_presence: boolean
              text_size: string
              text_size_seq: number
              title_count_mode: string
              timezone: string | null
              skip_new_user_tips: boolean
              default_calendar?: string
              oldest_search_log_date?: string | null
              sidebar_link_to_filtered_list?: boolean
              sidebar_show_count_of_new_items?: boolean
              watched_precedence_over_muted?: boolean
              seen_popups?: any[] | null
              composition_mode?: number
              interface_color_mode: number
              automatically_translate: boolean
              understood_languages: string[]
              hidden_composer_toolbar_buttons: string[]
              show_original_content: boolean
              send_shortcut: string
            }
          }
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/u/by-external/:provider/:external_id.json': {
      $get: {
        input: { param: { provider: string; external_id: string } } & {
          header: { 'Api-Key': string; 'Api-Username': string }
        }
        output: {
          user_badges: any[]
          user: {
            id: number
            username: string
            name: string
            avatar_template: string
            last_posted_at: string | null
            last_seen_at: string | null
            created_at: string
            ignored: boolean
            muted: boolean
            available_profile_flag_ids?: number[]
            pending_profile_flag_id?: number
            pending_profile_report_id?: number
            pending_profile_report_flag_count?: number
            can_report_profile_by_email?: boolean
            can_submit_profile_dsa_notice?: boolean
            can_ignore_user: boolean
            can_ignore_users?: boolean
            can_mute_user: boolean
            can_mute_users?: boolean
            can_send_private_messages: boolean
            can_send_private_message_to_user: boolean
            trust_level: number
            moderator: boolean
            admin: boolean
            title: string | null
            badge_count: number
            second_factor_backup_enabled?: boolean
            user_fields?: { '1': string | null; '2': string | null }
            custom_fields: { first_name?: string | null }
            time_read: number
            recent_time_read: number
            primary_group_id: number | null
            primary_group_name: string | null
            flair_group_id: number | null
            flair_name: string | null
            flair_url: string | null
            flair_bg_color: string | null
            flair_color: string | null
            featured_topic: {
              id: number
              title: string
              fancy_title: string
              slug: string
              posts_count: number
            }
            staged: boolean
            can_edit: boolean
            can_edit_avatar: boolean
            can_upload_avatar: boolean
            can_edit_username: boolean
            can_edit_email: boolean
            can_edit_name: boolean
            uploaded_avatar_id: number | null
            has_title_badges: boolean
            pending_count: number
            pending_posts_count?: number
            profile_view_count: number
            second_factor_enabled: boolean
            can_upload_profile_header: boolean
            can_upload_user_card_background: boolean
            post_count: number
            topic_count: number
            can_be_deleted: boolean
            can_delete_all_posts: boolean
            staff_only_settings?: string[]
            locale: string | null
            muted_category_ids: any[]
            regular_category_ids: any[]
            watched_tags: any[]
            watching_first_post_tags: any[]
            tracked_tags: any[]
            muted_tags: any[]
            tracked_category_ids: any[]
            watched_category_ids: any[]
            watched_first_post_category_ids: any[]
            system_avatar_upload_id: string | null
            system_avatar_template: string
            associated_account_avatars: {
              id: number
              name: string
              upload_id: number
              avatar_template: string
            }[]
            selected_user_associated_account_id: number | null
            muted_usernames: any[]
            ignored_usernames: any[]
            allowed_pm_usernames: any[]
            mailing_list_posts_per_day: number
            can_change_bio: boolean
            can_change_location: boolean
            can_change_website: boolean
            can_change_tracking_preferences: boolean
            user_api_keys: string | null
            user_passkeys?: any[]
            sidebar_tags?: any[]
            sidebar_category_ids?: any[]
            display_sidebar_tags?: boolean
            can_pick_theme_with_custom_homepage?: boolean
            user_auth_tokens: {
              id: number
              client_ip: string
              location: string
              browser: string
              device: string
              os: string
              icon: string
              created_at: string
              seen_at: string
              is_active: boolean
            }[]
            user_notification_schedule: {
              enabled: boolean
              day_0_start_time: number
              day_0_end_time: number
              day_1_start_time: number
              day_1_end_time: number
              day_2_start_time: number
              day_2_end_time: number
              day_3_start_time: number
              day_3_end_time: number
              day_4_start_time: number
              day_4_end_time: number
              day_5_start_time: number
              day_5_end_time: number
              day_6_start_time: number
              day_6_end_time: number
            }
            use_logo_small_as_avatar: boolean
            featured_user_badge_ids: any[]
            invited_by: string | null
            groups: {
              id: number
              automatic: boolean
              name: string
              display_name: string
              user_count: number
              mentionable_level: number
              messageable_level: number
              visibility_level: number
              primary_group: boolean
              title: string | null
              grant_trust_level: string | null
              incoming_email: string | null
              has_messages: boolean
              flair_url: string | null
              flair_bg_color: string | null
              flair_color: string | null
              bio_raw: string | null
              bio_cooked: string | null
              bio_excerpt: string | null
              public_admission: boolean
              public_exit: boolean
              allow_membership_requests: boolean
              full_name: string | null
              default_notification_level: number
              membership_request_template: string | null
              members_visibility_level: number
              can_see_members: boolean
              can_admin_group: boolean
              publish_read_state: boolean
            }[]
            group_users: {
              group_id: number
              user_id: number
              notification_level: number
              owner?: boolean
            }[]
            user_option: {
              user_id: number
              mailing_list_mode: boolean
              mailing_list_mode_frequency: number
              email_digests: boolean
              email_level: number
              email_messages_level: number
              external_links_in_new_tab: boolean
              bookmark_auto_delete_preference?: number
              color_scheme_id: string | null
              dark_scheme_id: string | null
              dynamic_favicon: boolean
              enable_quoting: boolean
              enable_smart_lists: boolean
              enable_markdown_monospace_font: boolean
              digest_after_minutes: number
              automatically_unpin_topics: boolean
              auto_track_topics_after_msecs: number
              notification_level_when_replying: number
              new_topic_duration_minutes: number
              email_previous_replies: number
              email_in_reply_to: boolean
              like_notification_frequency: number
              notify_on_linked_posts: boolean
              push_notification_level: string
              enable_upcoming_change_available_notifications: boolean
              include_tl0_in_digests: boolean
              theme_ids: any[]
              theme_key_seq: number
              allow_private_messages: boolean
              enable_allowed_pm_users: boolean
              homepage_id: string | null
              hide_profile_and_presence: boolean
              hide_profile: boolean
              hide_presence: boolean
              text_size: string
              text_size_seq: number
              title_count_mode: string
              timezone: string | null
              skip_new_user_tips: boolean
              default_calendar?: string
              oldest_search_log_date?: string | null
              sidebar_link_to_filtered_list?: boolean
              sidebar_show_count_of_new_items?: boolean
              watched_precedence_over_muted?: boolean
              seen_popups?: any[] | null
              composition_mode?: number
              interface_color_mode: number
              automatically_translate: boolean
              understood_languages: string[]
              hidden_composer_toolbar_buttons: string[]
              show_original_content: boolean
              send_shortcut: string
            }
          }
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/u/:username/preferences/avatar/pick.json': {
      $put: {
        input: { param: { username: string } } & {
          json:
            | { type?: 'uploaded' | 'custom' | 'gravatar' | 'current' }
            | { type?: 'associated_account' }
            | { type?: 'system' }
        }
        output: { success: string }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/u/:username/preferences/email.json': {
      $put: {
        input: { param: { username: string } } & { json: { email: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/u/:username/preferences/username.json': {
      $put: {
        input: { param: { username: string } } & { json: { new_username: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/directory_items.json': {
      $get: {
        input: {
          query: {
            period: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'yearly' | 'all'
            order:
              | 'likes_received'
              | 'likes_given'
              | 'topic_count'
              | 'post_count'
              | 'topics_entered'
              | 'posts_read'
              | 'days_visited'
            asc?: 'true'
            page?: unknown
          }
        }
        output: {
          directory_items: {
            id: number
            likes_received: number
            likes_given: number
            topics_entered: number
            topic_count: number
            post_count: number
            posts_read: number
            days_visited: number
            user: {
              id: number
              username: string
              name: string | null
              avatar_template: string
              title: string | null
            }
          }[]
          meta: {
            last_updated_at: string | null
            total_rows_directory_items: number
            load_more_directory_items: string
          }
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/admin/users/:id.json': {
      $get: {
        input: { param: { id: unknown } }
        output: {
          id: number
          username: string
          name: string | null
          avatar_template: string
          active: boolean
          admin: boolean
          interactive_bot?: boolean
          moderator: boolean
          last_seen_at: string | null
          last_emailed_at: string | null
          created_at: string
          last_seen_age: number | null
          last_emailed_age: number | null
          created_at_age: number | null
          trust_level: number
          manual_locked_trust_level: string | null
          title: string | null
          time_read: number
          staged: boolean
          days_visited: number
          posts_read_count: number
          topics_entered: number
          post_count: number
          associated_accounts?: any[]
          can_send_activation_email: boolean
          can_activate: boolean
          can_deactivate: boolean
          can_change_trust_level?: boolean
          ip_address: string
          registration_ip_address: string | null
          can_grant_admin: boolean
          can_revoke_admin: boolean
          can_grant_moderation: boolean
          can_revoke_moderation: boolean
          can_impersonate: boolean
          like_count: number
          like_given_count: number
          topic_count: number
          flags_given_count: number
          flags_received_count: number
          private_topics_count: number
          can_delete_all_posts: boolean
          can_be_deleted?: boolean
          can_be_anonymized: boolean
          can_be_merged: boolean
          full_suspend_reason: string | null
          latest_export?: { [key: string]: unknown } | null
          full_silence_reason?: string | null
          silence_reason?: string | null
          post_edits_count?: number | null
          primary_group_id: number | null
          badge_count: number
          warnings_received_count: number
          bounce_score: number | null
          reset_bounce_score_after: string | null
          can_view_action_logs: boolean
          can_disable_second_factor: boolean
          can_delete_sso_record: boolean
          api_key_count: number
          similar_users_count?: number
          single_sign_on_record: string | null
          approved_by: {
            id: number
            username: string
            name: string
            avatar_template: string
          } | null
          suspended_by: string | null
          silenced_by: string | null
          penalty_counts?: { silenced: number; suspended: number }
          next_penalty?: string
          tl3_requirements?: {
            time_period: number
            requirements_met: boolean
            requirements_lost: boolean
            trust_level_locked: boolean
            on_grace_period: boolean
            days_visited: number
            min_days_visited: number
            num_topics_replied_to: number
            min_topics_replied_to: number
            topics_viewed: number
            min_topics_viewed: number
            posts_read: number
            min_posts_read: number
            topics_viewed_all_time: number
            min_topics_viewed_all_time: number
            posts_read_all_time: number
            min_posts_read_all_time: number
            num_flagged_posts: number
            max_flagged_posts: number
            num_flagged_by_users: number
            max_flagged_by_users: number
            num_likes_given: number
            min_likes_given: number
            num_likes_received: number
            min_likes_received: number
            num_likes_received_days: number
            min_likes_received_days: number
            num_likes_received_users: number
            min_likes_received_users: number
            penalty_counts: { silenced: number; suspended: number; total: number }
          }
          groups: {
            id: number
            automatic: boolean
            name: string
            display_name: string
            user_count: number
            mentionable_level: number
            messageable_level: number
            visibility_level: number
            primary_group: boolean
            title: string | null
            grant_trust_level: string | null
            incoming_email: string | null
            has_messages: boolean
            flair_url: string | null
            flair_bg_color: string | null
            flair_color: string | null
            flair_group_id?: number | null
            bio_raw: string | null
            bio_cooked: string | null
            bio_excerpt: string | null
            public_admission: boolean
            public_exit: boolean
            allow_membership_requests: boolean
            full_name: string | null
            default_notification_level: number
            membership_request_template: string | null
            members_visibility_level: number
            can_see_members: boolean
            can_admin_group: boolean
            publish_read_state: boolean
          }[]
          external_ids: { [key: string]: unknown }
          include_ip: boolean
          upcoming_changes_stats?: {
            name: string
            humanized_name: string
            description: string
            enabled: boolean
            specific_groups: string[]
            reason:
              | 'enabled_for_everyone'
              | 'enabled_for_no_one'
              | 'in_specific_groups'
              | 'not_in_specific_groups'
          }[]
        }
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { id: unknown } } & {
          json: {
            delete_posts?: boolean
            block_email?: boolean
            block_urls?: boolean
            block_ip?: boolean
          }
        }
        output: { deleted: boolean }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/admin/users/:id/activate.json': {
      $put: {
        input: { param: { id: unknown } }
        output: { success: string }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/admin/users/:id/deactivate.json': {
      $put: {
        input: { param: { id: unknown } }
        output: { success: string }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/admin/users/:id/suspend.json': {
      $put: {
        input: { param: { id: unknown } } & {
          json: { suspend_until: string; reason: string; message?: string; post_action?: string }
        }
        output: {
          suspension: {
            suspend_reason: string
            full_suspend_reason: string
            suspended_till: string
            suspended_at: string
            suspended_by: { id: number; username: string; name: string; avatar_template: string }
          }
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/admin/users/:id/silence.json': {
      $put: {
        input: { param: { id: unknown } } & {
          json: { silenced_till: string; reason: string; message?: string; post_action?: string }
        }
        output: {
          silence: {
            silenced: boolean
            silence_reason: string
            full_silence_reason: string
            silenced_till: string
            silenced_at: string
            silenced_by: { id: number; username: string; name: string; avatar_template: string }
          }
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/admin/users/:id/anonymize.json': {
      $put: {
        input: { param: { id: unknown } }
        output: { success: string; username: string }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/admin/users/:id/merge.json': {
      $post: {
        input: { param: { id: unknown } } & {
          header: { 'Api-Key': string; 'Api-Username': string }
        } & { json: { target_username: string } }
        output: { success: string }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/admin/users/:id/log_out.json': {
      $post: {
        input: { param: { id: unknown } }
        output: { success: string }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/user_avatar/:username/refresh_gravatar.json': {
      $post: {
        input: { param: { username: string } }
        output: { gravatar_upload_id: number | null; gravatar_avatar_template: string | null }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/admin/users.json': {
      $get: {
        input: {
          query: {
            order?:
              | 'created'
              | 'last_emailed'
              | 'seen'
              | 'username'
              | 'email'
              | 'trust_level'
              | 'days_visited'
              | 'posts_read'
              | 'topics_viewed'
              | 'posts'
              | 'read_time'
            asc?: 'true'
            page?: unknown
            show_emails?: string
            stats?: string
            email?: string
            ip?: string
          }
        }
        output: {
          id: number
          username: string
          name: string | null
          avatar_template: string
          email?: string
          secondary_emails?: any[]
          active: boolean
          admin: boolean
          moderator: boolean
          last_seen_at: string | null
          last_emailed_at: string | null
          created_at: string
          last_seen_age: number | null
          last_emailed_age: number | null
          created_at_age: number | null
          trust_level: number
          manual_locked_trust_level: string | null
          title: string | null
          time_read: number
          staged: boolean
          days_visited: number
          posts_read_count: number
          topics_entered: number
          post_count: number
        }[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/admin/users/list/:flag.json': {
      $get: {
        input: {
          param: { flag: 'active' | 'new' | 'staff' | 'suspended' | 'blocked' | 'suspect' }
        } & {
          query: {
            order?:
              | 'created'
              | 'last_emailed'
              | 'seen'
              | 'username'
              | 'email'
              | 'trust_level'
              | 'days_visited'
              | 'posts_read'
              | 'topics_viewed'
              | 'posts'
              | 'read_time'
            asc?: 'true'
            page?: unknown
            show_emails?: string
            stats?: string
            email?: string
            ip?: string
          }
        }
        output: {
          id: number
          username: string
          name: string | null
          avatar_template: string
          email?: string
          secondary_emails?: any[]
          active: boolean
          admin: boolean
          moderator: boolean
          last_seen_at: string | null
          last_emailed_at: string | null
          created_at: string
          last_seen_age: number | null
          last_emailed_age: number | null
          created_at_age: number | null
          trust_level: number
          manual_locked_trust_level: string | null
          title: string | null
          time_read: number
          staged: boolean
          days_visited: number
          posts_read_count: number
          topics_entered: number
          post_count: number
        }[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/user_actions.json': {
      $get: {
        input: { query: { offset: unknown; username: string; filter: string } }
        output: {
          user_actions: {
            excerpt: string
            action_type: number
            created_at: string
            avatar_template: string
            acting_avatar_template: string
            slug: string
            topic_id: number
            target_user_id: number
            target_name: string | null
            target_username: string
            post_number: number
            post_id: string | null
            username: string
            name: string | null
            user_id: number
            acting_username: string
            acting_name: string | null
            acting_user_id: number
            title: string
            deleted: boolean
            hidden: string | null
            post_type: string | null
            action_code: string | null
            category_id: number
            closed: boolean
            archived: boolean
          }[]
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/session/forgot_password.json': {
      $post: {
        input: { json: { login: string } }
        output: { success: string; user_found: boolean }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/users/password-reset/:token.json': {
      $put: {
        input: { param: { token: string } } & { json: { username: string; password: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/u/:username/emails.json': {
      $get: {
        input: { param: { username: string } }
        output: {
          email: string
          secondary_emails: any[]
          unconfirmed_emails: any[]
          associated_accounts: any[]
        }
        outputFormat: 'json'
        status: 200
      }
    }
  },
  '/'
>
export default routes
