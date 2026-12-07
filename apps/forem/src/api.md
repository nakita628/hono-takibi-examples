<h1 id="forem-api-v1">Forem API V1 v1.0.0</h1>

> Scroll down for code samples, example requests and responses. Select a language for code samples from the tabs above or the mobile navigation menu.

Access Forem articles, users and other resources via API.
        For a real-world example of Forem in action, check out [DEV](https://www.dev.to).
        All endpoints can be accessed with the 'api-key' header and a accept header, but
        some of them are accessible publicly without authentication. Instances that
        enable delegated access additionally accept an `Authorization: Bearer` token
        issued by their configured delegation service on every endpoint that accepts
        an api-key.

        Dates and date times, unless otherwise specified, must be in
        the [RFC 3339](https://tools.ietf.org/html/rfc3339) format.

Base URLs:

* <a href="https://dev.to">https://dev.to</a> - Production server

# Authentication

* API Key (api-key)
    - Parameter Name: **api-key**, in: header. API Key authentication.

Authentication for some endpoints, like write operations on the
Articles API require a DEV API key.

All authenticated endpoints are CORS disabled, the API key is intended for non-browser scripts.

### Getting an API key

To obtain one, please follow these steps:

  - visit https://dev.to/settings/extensions
  - in the "DEV API Keys" section create a new key by adding a
    description and clicking on "Generate API Key"

    ![obtain a DEV API Key](https://user-images.githubusercontent.com/37842/172718105-bd93664e-76e0-477d-99c4-265dda0b06c5.png)

  - You'll see the newly generated key in the same view
    ![generated DEV API Key](https://user-images.githubusercontent.com/37842/172718151-e7fe26a0-9937-42e8-96c6-333acdab9e49.png)

- HTTP Authentication, scheme: bearer Short-lived RS256 RFC 9068 access token issued by the configured delegation service and verified against its configured JWKS. The issuer authorizes the client and requested operation before minting the token; Forem validates the token and resolves its subject and owner to a local user. An invalid token returns 401; an unavailable trust dependency with no usable cached key returns 503.

<h1 id="forem-api-v1-agentsessions">agent_sessions</h1>

## list the authenticated user's agent sessions

<a id="opIdgetAgentSessions"></a>

> Code samples

```bash
curl https://dev.to/api/agent_sessions \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/agent_sessions`

Retrieve a list of the authenticated user's agent sessions.

### Agent Sessions Overview:
- Agent sessions represent coding conversation transcripts uploaded from CLI tools (like Claude Code).
- Used by the developer portal to render interactive walkthroughs or session summaries.
- Requires authentication.

> Example responses

> 200 Response

```json
[
  {
    "id": 0,
    "slug": "string",
    "title": "string",
    "tool_name": "string",
    "total_messages": 0,
    "published": true,
    "created_at": "1970-01-01T00:00:00Z",
    "updated_at": "1970-01-01T00:00:00Z",
    "url": "http://example.com"
  }
]
```

<h3 id="list-the-authenticated-users-agent-sessions-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|Inline|
|401|Unauthorized|unauthorized|None|

<h3 id="list-the-authenticated-users-agent-sessions-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[AgentSessionIndex](#schemaagentsessionindex)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## upload a new agent session

<a id="opIdcreateAgentSession"></a>

> Code samples

```bash
curl https://dev.to/api/agent_sessions \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "title": "string",
    "curated_data": "string",
    "s3_key": "string",
    "tool_name": "antigravity_cli"
  }'
```

`POST /api/agent_sessions`

Upload a new agent session.

### S3 Upload Workflow:
1. Call the S3 presign endpoint to obtain a direct upload URL for the raw session transcript file.
2. Upload the raw transcript to S3 with a PUT to `presigned_url`, sending exactly the returned `headers`.
3. Send a POST request to this endpoint with the S3 key (`s3_key`) and the pre-parsed, curated JSON payload (`curated_data`).

> Body parameter

```json
{
  "title": "string",
  "curated_data": "string",
  "s3_key": "string",
  "tool_name": "antigravity_cli"
}
```

<h3 id="upload-a-new-agent-session-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|Agent session upload parameters.|
|» title|body|string|false|Title for the session (auto-generated if omitted)|
|» curated_data|body|string|true|JSON string of curated session data with messages array and metadata.|
|» s3_key|body|string|false|S3 object key from presign endpoint (optional).|
|» tool_name|body|string|false|Tool that produced the session (e.g. claude_code, codex).|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» tool_name|antigravity_cli|
|» tool_name|claude_code|
|» tool_name|codex|
|» tool_name|gemini_cli|
|» tool_name|github_copilot|
|» tool_name|opencode|
|» tool_name|pi|

> Example responses

> 201 Response

```json
{
  "id": 0,
  "slug": "string",
  "title": "string",
  "tool_name": "string",
  "total_messages": 0,
  "published": true,
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z",
  "url": "http://example.com"
}
```

<h3 id="upload-a-new-agent-session-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|created|[AgentSessionIndex](#schemaagentsessionindex)|
|401|Unauthorized|unauthorized|None|
|422|Unprocessable Entity|unprocessable|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## show details for an agent session

<a id="opIdgetAgentSessionById"></a>

> Code samples

```bash
curl https://dev.to/api/agent_sessions/my-session-abc123 \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/agent_sessions/{id}`

Retrieve details for a single agent session by unique slug or ID.

### Integration Tip:
- Returns the complete session structure including parsed message logs, token counts, slices, and tool execution metadata.

<h3 id="show-details-for-an-agent-session-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|string|true|The unique slug or ID of the agent session.|

> Example responses

> 200 Response

```json
{
  "id": 0,
  "slug": "string",
  "title": "string",
  "tool_name": "string",
  "total_messages": 0,
  "curated_count": 0,
  "published": true,
  "metadata": {},
  "messages": [
    {}
  ],
  "slices": [
    {}
  ],
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z",
  "url": "http://example.com"
}
```

<h3 id="show-details-for-an-agent-session-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|[AgentSessionShow](#schemaagentsessionshow)|
|401|Unauthorized|unauthorized|None|
|404|Not Found|not found|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## request a presigned URL to upload raw session transcript to S3

<a id="opIdpresignAgentSession"></a>

> Code samples

```bash
curl https://dev.to/api/agent_sessions/presign \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "content_length": 1
  }'
```

`POST /api/agent_sessions/presign`

Generate an S3 presigned PUT URL and object key for uploading raw session transcripts directly to S3.

### Upload Rules:
- Declare the exact size of the file in bytes as `content_length`. The maximum is 10485760 bytes (10MB), the same limit applied to curated session data.
- PUT the file to `presigned_url` within 15 minutes, sending exactly the returned `headers`. The size is part of the signature, so S3 rejects a body of any other length.
- Rate limited per user to a configurable number of URLs per configurable window (by default 20 per hour), counted whether or not a session is later created. Exceeding it returns `429` with a `Retry-After` header. Forem admins can change both values, or set the limit to 0 to disable uploads.

> Body parameter

```json
{
  "content_length": 1
}
```

<h3 id="request-a-presigned-url-to-upload-raw-session-transcript-to-s3-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|Size of the file to upload.|
|» content_length|body|integer|true|Exact size of the raw transcript in bytes.|

> Example responses

> 200 Response

```json
{
  "s3_key": "string",
  "presigned_url": "string",
  "headers": {
    "Content-Type": "string",
    "Content-Length": "string",
    "x-amz-acl": "string"
  }
}
```

<h3 id="request-a-presigned-url-to-upload-raw-session-transcript-to-s3-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|Inline|
|401|Unauthorized|unauthorized|None|
|422|Unprocessable Entity|missing or too large content_length|None|
|429|Too Many Requests|too many requests|None|
|503|Service Unavailable|service unavailable|None|

<h3 id="request-a-presigned-url-to-upload-raw-session-transcript-to-s3-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|s3_key|string|true|none|none|
|presigned_url|string|true|none|none|
|headers|object|true|none|Headers to send with the PUT to presigned_url. Each is part of the signature.|
|» Content-Type|string|true|none|none|
|» Content-Length|string|true|none|none|
|» x-amz-acl|string|true|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## request a presigned S3 GET URL to download the raw session transcript

<a id="opIdgetAgentSessionRawUrl"></a>

> Code samples

```bash
curl https://dev.to/api/agent_sessions/my-session-abc123/raw_url \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/agent_sessions/{id}/raw_url`

Retrieve a temporary presigned GET URL to download the original raw transcript file from S3.

<h3 id="request-a-presigned-s3-get-url-to-download-the-raw-session-transcript-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|string|true|The unique slug or ID of the agent session.|

> Example responses

> 200 Response

```json
{
  "raw_url": "string"
}
```

<h3 id="request-a-presigned-s3-get-url-to-download-the-raw-session-transcript-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|Inline|
|401|Unauthorized|unauthorized|None|
|404|Not Found|not found|None|

<h3 id="request-a-presigned-s3-get-url-to-download-the-raw-session-transcript-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|raw_url|string|true|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

<h1 id="forem-api-v1-analytics">analytics</h1>

## Retrieve analytics totals

> Code samples

```bash
curl https://dev.to/api/analytics/totals \
  -H "api-key: ${API_KEY}"
```

`GET /api/analytics/totals`

Retrieve aggregated lifetime stats (views, reactions, comments) for articles.

### Scope Control:
- Specify `article_id` to query a single post's metrics.
- Specify `organization_id` to retrieve metrics across all articles owned by the target organization.

<h3 id="retrieve-analytics-totals-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|article_id|query|integer|false|Optional ID to limit totals to a single article.|
|organization_id|query|integer|false|Optional ID to limit totals to an organization's articles.|

<h3 id="retrieve-analytics-totals-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Retrieve historical analytics

> Code samples

```bash
curl 'https://dev.to/api/analytics/historical?start=2024-01-01' \
  -H "api-key: ${API_KEY}"
```

`GET /api/analytics/historical`

Retrieve historical analytics data graphed over a time range.

### Time Range Formats:
- **start**: Start date (e.g. `2024-01-01`). Required.
- **end**: End date (e.g. `2024-01-31`). Defaults to current date if omitted.

<h3 id="retrieve-historical-analytics-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|start|query|string|true|Start date (YYYY-MM-DD format).|
|end|query|string|false|End date (YYYY-MM-DD format).|
|article_id|query|integer|false|Limit stats to a single article.|
|organization_id|query|integer|false|Limit stats to an organization's articles.|

<h3 id="retrieve-historical-analytics-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Retrieve analytics for the past day

> Code samples

```bash
curl https://dev.to/api/analytics/past_day \
  -H "api-key: ${API_KEY}"
```

`GET /api/analytics/past_day`

Retrieve real-time hourly analytics statistics for the last 24 hours. Used for live graphs.

<h3 id="retrieve-analytics-for-the-past-day-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|article_id|query|integer|false|none|
|organization_id|query|integer|false|none|

<h3 id="retrieve-analytics-for-the-past-day-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Retrieve referrer analytics

> Code samples

```bash
curl https://dev.to/api/analytics/referrers \
  -H "api-key: ${API_KEY}"
```

`GET /api/analytics/referrers`

Retrieve traffic referring domains and URL source tracking metrics for articles.

<h3 id="retrieve-referrer-analytics-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|start|query|string|false|none|
|end|query|string|false|none|
|article_id|query|integer|false|none|
|organization_id|query|integer|false|none|

<h3 id="retrieve-referrer-analytics-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Retrieve top contributors analytics

> Code samples

```bash
curl https://dev.to/api/analytics/top_contributors \
  -H "api-key: ${API_KEY}"
```

`GET /api/analytics/top_contributors`

Retrieve top organization contributors ordered by article engagement scores.

<h3 id="retrieve-top-contributors-analytics-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|start|query|string|false|none|
|end|query|string|false|none|
|article_id|query|integer|false|none|
|organization_id|query|integer|false|none|

<h3 id="retrieve-top-contributors-analytics-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Retrieve follower engagement analytics

> Code samples

```bash
curl https://dev.to/api/analytics/follower_engagement \
  -H "api-key: ${API_KEY}"
```

`GET /api/analytics/follower_engagement`

Retrieve stats detailing new follower growth and engagement over time.

<h3 id="retrieve-follower-engagement-analytics-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|start|query|string|false|none|
|end|query|string|false|none|

<h3 id="retrieve-follower-engagement-analytics-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Retrieve dashboard analytics bundle

> Code samples

```bash
curl https://dev.to/api/analytics/dashboard \
  -H "api-key: ${API_KEY}"
```

`GET /api/analytics/dashboard`

Retrieve a complete bundled metrics package (totals, history, top posts) for rendering dashboard landing pages.

<h3 id="retrieve-dashboard-analytics-bundle-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|start|query|string|false|none|
|end|query|string|false|none|
|article_id|query|integer|false|none|
|organization_id|query|integer|false|none|

<h3 id="retrieve-dashboard-analytics-bundle-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Retrieve heatmap activity

> Code samples

```bash
curl https://dev.to/api/analytics/heatmap \
  -H "api-key: ${API_KEY}"
```

`GET /api/analytics/heatmap`

Retrieve user activity heatmap metrics (commits, posts, reactions) grouped by weekdays and hours.

<h3 id="retrieve-heatmap-activity-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|end|query|string|false|none|

<h3 id="retrieve-heatmap-activity-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Export article analytics for an organization

<a id="opIdgetOrganizationArticleAnalytics"></a>

> Code samples

```bash
curl https://dev.to/api/organizations/0/article_analytics \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/organizations/{organization_id}/article_analytics`

Requires the org_article_analytics organization feature and active membership. Members and admins can export published organization posts with stored lifetime counters. This includes article identifiers, URLs, page views, public reactions and comments. Counters are eventual lifetime totals. updated_at describes the article and is not a cursor for metric changes. Results use the current subforem and ID order. Page size is capped at 100 and page depth at 1000. Pass start and end together (YYYY-MM-DD, UTC, inclusive, at most 90 days) to add a daily series to each article with page views, comments and reactions by category, including reading list saves (counts only). reactions.total includes saves, as in the historical analytics endpoint. Days without activity are returned with zero counts. Daily values come from eventual rollups, so recent days may still be revised. An article whose rollup has not been built yet returns zeros for every day even if it had activity, and its past days can change once the rollup is first populated. Independent posts that mention the organization are excluded. Responses are never cached.

<h3 id="export-article-analytics-for-an-organization-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|organization_id|path|integer|true|none|
|page|query|integer|false|none|
|per_page|query|integer|false|none|
|start|query|string(date)|false|First day of the daily series (YYYY-MM-DD). Requires end.|
|end|query|string(date)|false|Last day of the daily series (YYYY-MM-DD), at most 89 days after start. Requires start.|

> Example responses

> 200 Response

```json
[
  {
    "id": 0,
    "title": "string",
    "path": "string",
    "url": "string",
    "user_id": 0,
    "organization_id": 0,
    "published_at": "1970-01-01T00:00:00Z",
    "updated_at": "1970-01-01T00:00:00Z",
    "page_views_count": 0,
    "public_reactions_count": 0,
    "comments_count": 0,
    "daily": [
      {
        "date": "1970-01-01",
        "page_views": 0,
        "comments": 0,
        "reactions": {
          "total": 0,
          "like": 0,
          "readinglist": 0,
          "unicorn": 0,
          "exploding_head": 0,
          "raised_hands": 0,
          "fire": 0
        }
      }
    ]
  }
]
```

> 422 Response

```json
{
  "error": "string",
  "status": 422
}
```

<h3 id="export-article-analytics-for-an-organization-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Organization article metrics|Inline|
|401|Unauthorized|Organization membership or feature access required|None|
|404|Not Found|Organization not found|None|
|422|Unprocessable Entity|Invalid date range|Inline|

<h3 id="export-article-analytics-for-an-organization-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[object]|false|none|none|
|» id|integer|true|none|none|
|» title|string|true|none|none|
|» path|string|true|none|none|
|» url|string|true|none|none|
|» user_id|integer|true|none|none|
|» organization_id|integer|true|none|none|
|» published_at|string(date-time)|true|none|none|
|» updated_at|string(date-time)|true|none|none|
|» page_views_count|integer|true|none|none|
|» public_reactions_count|integer|true|none|none|
|» comments_count|integer|true|none|none|
|» daily|[object]|false|none|Present only when start and end are given.|
|» » date|string(date)|true|none|none|
|» » page_views|integer|true|none|none|
|» » comments|integer|true|none|none|
|» » reactions|object|true|none|none|
|» » » total|integer|true|none|none|
|» » » like|integer|true|none|none|
|» » » readinglist|integer|true|none|none|
|» » » unicorn|integer|true|none|none|
|» » » exploding_head|integer|true|none|none|
|» » » raised_hands|integer|true|none|none|
|» » » fire|integer|true|none|none|

Status Code **422**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|error|string|true|none|none|
|status|integer|true|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

<h1 id="forem-api-v1-articles">articles</h1>

## Published articles

<a id="opIdgetArticles"></a>

> Code samples

```bash
curl https://dev.to/api/articles \
  -H 'Accept: application/json'
```

`GET /api/articles`

This endpoint allows the client to retrieve a list of articles.

"Articles" are all the posts that users create on DEV/Forem that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but are referred to as articles within the code.

By default it will return featured, published articles ordered by descending popularity.

It supports pagination, each page will contain `30` articles by default.

### Query Parameter Usage Tips:
- **Filtering by Tags**:
  - Use `tag` to filter articles containing a single exact tag (e.g. `tag=discuss`).
  - Use `tags` to retrieve articles containing *any* of the comma-separated list of tags (e.g. `tags=javascript,css`).
  - Use `tags_exclude` to filter out articles containing any of the comma-separated list of tags (e.g. `tags_exclude=node,java`).
- **Filtering by User / Organization**:
  - Use `username` to retrieve articles belonging to a specific User or Organization. Articles are returned in reverse chronological publication order.
- **State Options**:
  - Use `state=fresh` to fetch fresh articles.
  - Use `state=rising` to fetch rising/trending articles.
  - Combine `state=all` with `username` to fetch up to `1000` articles (both published and unpublished) from that user/organization in a single page.
- **Top / Popularity**:
  - Use `top=N` to return the most popular articles published in the last `N` days (e.g. `top=7` for top articles of the week, `top=30` for top of the month). This parameter can be combined with `tag` to find top articles in a specific niche.
- **Collections**:
  - Use `collection_id` to retrieve articles belonging to a specific collection/series, sorted chronologically.
- **Pagination Limits**:
  - Unauthenticated requests are limited to `page <= 1000` and a maximum pagination offset (`(page - 1) * per_page`) of `30000`. Provide a valid `api-key` header to paginate deeper.

<h3 id="published-articles-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|page|query|integer(int32)|false|Pagination page|
|per_page|query|integer(int32)|false|Page size (the number of items to return per page). The default maximum value can be overridden by "API_PER_PAGE_MAX" environment variable.|
|tag|query|string|false|Using this parameter will retrieve articles that contain the requested tag. Articles<br>will be ordered by descending popularity.This parameter can be used in conjuction with `top`.|
|tags|query|string|false|Using this parameter will retrieve articles with any of the comma-separated tags.<br>Articles will be ordered by descending popularity.|
|tags_exclude|query|string|false|Using this parameter will retrieve articles that do _not_ contain _any_<br>of comma-separated tags. Articles will be ordered by descending popularity.|
|username|query|string|false|Using this parameter will retrieve articles belonging<br>            to a User or Organization ordered by descending publication date.<br>            If `state=all` the number of items returned will be `1000` instead of the default `30`.<br>            This parameter can be used in conjuction with `state`.|
|state|query|string|false|Using this parameter will allow the client to check which articles are fresh or rising.<br>            If `state=fresh` the server will return fresh articles.<br>            If `state=rising` the server will return rising articles.<br>            This param can be used in conjuction with `username`, only if set to `all`.|
|top|query|integer(int32)|false|Using this parameter will allow the client to return the most popular articles<br>in the last `N` days (clamped to a maximum of `730` days).<br>`top` indicates the number of days since publication of the articles returned.<br>This param can be used in conjuction with `tag`.|
|collection_id|query|integer(int32)|false|Adding this will allow the client to return the list of articles<br>belonging to the requested collection, ordered by ascending publication date.|

#### Enumerated Values

|Parameter|Value|
|---|---|
|state|fresh|
|state|rising|
|state|all|

> Example responses

> 200 Response

```json
[
  {
    "type_of": "string",
    "id": 0,
    "title": "string",
    "description": "string",
    "cover_image": "http://example.com",
    "readable_publish_date": "string",
    "social_image": "http://example.com",
    "tag_list": [
      "string"
    ],
    "tags": "string",
    "slug": "string",
    "path": "string",
    "url": "http://example.com",
    "canonical_url": "http://example.com",
    "positive_reactions_count": 0,
    "public_reactions_count": 0,
    "created_at": "1970-01-01T00:00:00Z",
    "edited_at": "1970-01-01T00:00:00Z",
    "crossposted_at": "1970-01-01T00:00:00Z",
    "published_at": "1970-01-01T00:00:00Z",
    "last_comment_at": "1970-01-01T00:00:00Z",
    "published_timestamp": "1970-01-01T00:00:00Z",
    "reading_time_minutes": 0,
    "ai_disclosure_level": "not_disclosed",
    "ai_disclosure_label": "string",
    "user": {
      "name": "string",
      "username": "string",
      "twitter_username": "string",
      "github_username": "string",
      "website_url": "http://example.com",
      "profile_image": "string",
      "profile_image_90": "string"
    },
    "flare_tag": {
      "name": "string",
      "bg_color_hex": "string",
      "text_color_hex": "string"
    },
    "organization": {
      "name": "string",
      "username": "string",
      "slug": "string",
      "profile_image": "http://example.com",
      "profile_image_90": "http://example.com"
    }
  }
]
```

<h3 id="published-articles-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A List of Articles|Inline|

<h3 id="published-articles-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[ArticleIndex](#schemaarticleindex)]|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Publish article

<a id="opIdcreateArticle"></a>

> Code samples

```bash
curl https://dev.to/api/articles \
  -X POST \
  -H 'Content-Type: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "article": {
      "title": "string",
      "body_markdown": "string",
      "published": false,
      "series": "string",
      "main_image": "string",
      "canonical_url": "string",
      "description": "string",
      "tags": [
        "string"
      ],
      "organization_id": 0,
      "ai_disclosure_level": "not_disclosed"
    }
  }'
```

`POST /api/articles`

This endpoint allows the client to create a new article.

"Articles" are all the posts that users create on DEV/Forem that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but are referred to as articles within the code.

### Body Parameter Tips:
- **title**: A compelling and descriptive title for the article.
- **body_markdown**: The main text of the article in Markdown format. You can use standard Markdown as well as Forem-specific Liquid tags (e.g., `{% embed ... %}`). You can also include YAML front matter at the very beginning of the markdown to specify metadata such as tags, series, and cover image.
- **published**: Set to `true` to immediately publish the article and make it visible in feeds. Set to `false` (default) to save it as a draft.
- **tags**: An array of up to 4 tag strings, e.g. `['ruby', 'rails']`. Tags help categorize your post and improve discoverability.
- **series**: Group articles together by specifying a series name. If the series does not exist, it will be created.
- **main_image**: Absolute URL of the cover image for the article. Use `POST /api/images` to upload an image, or `POST /api/images/generate` to generate one, and get back a URL to use here or in `body_markdown`.
- **canonical_url**: If this post was originally published elsewhere, specify the canonical URL to maintain SEO integrity.
- **description**: A short summary of the article used for previews and SEO meta description.
- **ai_disclosure_level**: AI tooling usage disclosure (`not_disclosed`, `no_ai`, `some_ai`, `fully_autonomous`). Omitting it records `not_disclosed`; an unrecognized value returns `422`. Ignored when the Forem has AI disclosure turned off.

> Body parameter

```json
{
  "article": {
    "title": "string",
    "body_markdown": "string",
    "published": false,
    "series": "string",
    "main_image": "string",
    "canonical_url": "string",
    "description": "string",
    "tags": [
      "string"
    ],
    "organization_id": 0,
    "ai_disclosure_level": "not_disclosed"
  }
}
```

<h3 id="publish-article-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[Article](#schemaarticle)|false|Representation of Article to be created|
|» article|body|object|false|none|
|» » title|body|string|false|none|
|» » body_markdown|body|string|false|none|
|» » published|body|boolean|false|none|
|» » series|body|string \| null|false|none|
|» » main_image|body|string \| null|false|none|
|» » canonical_url|body|string \| null|false|none|
|» » description|body|string|false|none|
|» » tags|body|[string]|false|Up to 4 tags, as an array of strings|
|» » organization_id|body|integer \| null|false|none|
|» » ai_disclosure_level|body|string|false|Level of AI tooling usage disclosure|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» » ai_disclosure_level|not_disclosed|
|» » ai_disclosure_level|no_ai|
|» » ai_disclosure_level|some_ai|
|» » ai_disclosure_level|fully_autonomous|

<h3 id="publish-article-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|An Article|None|
|401|Unauthorized|Unauthorized|None|
|422|Unprocessable Entity|Unprocessable Entity|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Search for articles

<a id="opIdsearchArticles"></a>

> Code samples

```bash
curl https://dev.to/api/articles/search \
  -H 'Accept: application/json'
```

`GET /api/articles/search`

This endpoint allows the client to search for articles.

### Search Guidance:
- **q**: The search query term. Matches against article titles, tags, and body content.
- **top**: Restricts search results to articles published within the last `N` days.
- **page** & **per_page**: Standard pagination support. Unauthenticated requests are limited to `page <= 1000` and a maximum pagination offset (`(page - 1) * per_page`) of `30000`; provide a valid `api-key` header to paginate deeper.

<h3 id="search-for-articles-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|q|query|string|false|The search query term. Matches against article titles, tags, and body content.|
|top|query|integer|false|Restricts search results to articles published within the last `N` days (clamped to a maximum of `730` days).|
|page|query|integer|false|Pagination page index.|
|per_page|query|integer|false|The number of items to return per page.|

> Example responses

> 200 Response

```json
[
  {
    "type_of": "string",
    "id": 0,
    "title": "string",
    "description": "string",
    "cover_image": "http://example.com",
    "readable_publish_date": "string",
    "social_image": "http://example.com",
    "tag_list": [
      "string"
    ],
    "tags": "string",
    "slug": "string",
    "path": "string",
    "url": "http://example.com",
    "canonical_url": "http://example.com",
    "positive_reactions_count": 0,
    "public_reactions_count": 0,
    "created_at": "1970-01-01T00:00:00Z",
    "edited_at": "1970-01-01T00:00:00Z",
    "crossposted_at": "1970-01-01T00:00:00Z",
    "published_at": "1970-01-01T00:00:00Z",
    "last_comment_at": "1970-01-01T00:00:00Z",
    "published_timestamp": "1970-01-01T00:00:00Z",
    "reading_time_minutes": 0,
    "ai_disclosure_level": "not_disclosed",
    "ai_disclosure_label": "string",
    "user": {
      "name": "string",
      "username": "string",
      "twitter_username": "string",
      "github_username": "string",
      "website_url": "http://example.com",
      "profile_image": "string",
      "profile_image_90": "string"
    },
    "flare_tag": {
      "name": "string",
      "bg_color_hex": "string",
      "text_color_hex": "string"
    },
    "organization": {
      "name": "string",
      "username": "string",
      "slug": "string",
      "profile_image": "http://example.com",
      "profile_image_90": "http://example.com"
    }
  }
]
```

<h3 id="search-for-articles-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A List of Articles|Inline|

<h3 id="search-for-articles-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[ArticleIndex](#schemaarticleindex)]|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Published articles sorted by published date

<a id="opIdgetLatestArticles"></a>

> Code samples

```bash
curl https://dev.to/api/articles/latest \
  -H 'Accept: application/json'
```

`GET /api/articles/latest`

This endpoint allows the client to retrieve a list of articles ordered strictly by descending publication date.

### Usage Tips:
- Bypasses all Forem/DEV feed personalization and popularity algorithms.
- Ideal for building RSS feeds, chronological timelines, or "latest posts" widgets.
- Supports standard `page` and `per_page` query parameters. Unauthenticated requests are limited to `page <= 1000` and a maximum pagination offset (`(page - 1) * per_page`) of `30000`; provide a valid `api-key` header to paginate deeper.

<h3 id="published-articles-sorted-by-published-date-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|page|query|integer(int32)|false|Pagination page|
|per_page|query|integer(int32)|false|Page size (the number of items to return per page). The default maximum value can be overridden by "API_PER_PAGE_MAX" environment variable.|

> Example responses

> 200 Response

```json
[
  {
    "type_of": "string",
    "id": 0,
    "title": "string",
    "description": "string",
    "cover_image": "http://example.com",
    "readable_publish_date": "string",
    "social_image": "http://example.com",
    "tag_list": [
      "string"
    ],
    "tags": "string",
    "slug": "string",
    "path": "string",
    "url": "http://example.com",
    "canonical_url": "http://example.com",
    "positive_reactions_count": 0,
    "public_reactions_count": 0,
    "created_at": "1970-01-01T00:00:00Z",
    "edited_at": "1970-01-01T00:00:00Z",
    "crossposted_at": "1970-01-01T00:00:00Z",
    "published_at": "1970-01-01T00:00:00Z",
    "last_comment_at": "1970-01-01T00:00:00Z",
    "published_timestamp": "1970-01-01T00:00:00Z",
    "reading_time_minutes": 0,
    "ai_disclosure_level": "not_disclosed",
    "ai_disclosure_label": "string",
    "user": {
      "name": "string",
      "username": "string",
      "twitter_username": "string",
      "github_username": "string",
      "website_url": "http://example.com",
      "profile_image": "string",
      "profile_image_90": "string"
    },
    "flare_tag": {
      "name": "string",
      "bg_color_hex": "string",
      "text_color_hex": "string"
    },
    "organization": {
      "name": "string",
      "username": "string",
      "slug": "string",
      "profile_image": "http://example.com",
      "profile_image_90": "http://example.com"
    }
  }
]
```

<h3 id="published-articles-sorted-by-published-date-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A List of Articles|Inline|

<h3 id="published-articles-sorted-by-published-date-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[ArticleIndex](#schemaarticleindex)]|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Published article by id

<a id="opIdgetArticleById"></a>

> Code samples

```bash
curl https://dev.to/api/articles/0 \
  -H 'Accept: application/json'
```

`GET /api/articles/{id}`

This endpoint allows the client to retrieve a single published article given its unique numerical `id`.

### Integration Tip:
- Returns the complete serialized article object including its HTML/markdown representation, tags, and author profile details.
- To retrieve an article using its URL path structure instead of its numeric ID, use the `/api/articles/{username}/{slug}` endpoint.

<h3 id="published-article-by-id-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer|true|The unique numerical ID of the published article.|

> Example responses

> 200 Response

```json
{}
```

<h3 id="published-article-by-id-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|An Article|Inline|
|404|Not Found|Article Not Found|None|

<aside class="success">
This operation does not require authentication
</aside>

## Update an article by id

<a id="opIdupdateArticle"></a>

> Code samples

```bash
curl https://dev.to/api/articles/123 \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "article": {
      "title": "string",
      "body_markdown": "string",
      "published": false,
      "series": "string",
      "main_image": "string",
      "canonical_url": "string",
      "description": "string",
      "tags": [
        "string"
      ],
      "organization_id": 0,
      "ai_disclosure_level": "not_disclosed"
    }
  }'
```

`PUT /api/articles/{id}`

This endpoint allows the client to update an existing article by its unique numerical `id`.

### Authorization Constraints:
- The API key provided must belong to the author of the article, an admin of the article's organization, or a site admin.
- Edits by anyone other than the author are recorded in the audit log.
- Returns `404` if the article does not exist or the API key's user may not edit it.
- Supports updating individual fields such as `title`, `body_markdown`, `published`, `tags`, `ai_disclosure_level`, etc.
- An unrecognized `ai_disclosure_level` returns `422` (allowed: `not_disclosed`, `no_ai`, `some_ai`, `fully_autonomous`).
- Setting `published: false` on an already published article will revert it to draft status.

> Body parameter

```json
{
  "article": {
    "title": "string",
    "body_markdown": "string",
    "published": false,
    "series": "string",
    "main_image": "string",
    "canonical_url": "string",
    "description": "string",
    "tags": [
      "string"
    ],
    "organization_id": 0,
    "ai_disclosure_level": "not_disclosed"
  }
}
```

<h3 id="update-an-article-by-id-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer(int32)|true|The unique numerical ID of the article to update.|
|body|body|[Article](#schemaarticle)|false|Representation of Article to be updated|
|» article|body|object|false|none|
|» » title|body|string|false|none|
|» » body_markdown|body|string|false|none|
|» » published|body|boolean|false|none|
|» » series|body|string \| null|false|none|
|» » main_image|body|string \| null|false|none|
|» » canonical_url|body|string \| null|false|none|
|» » description|body|string|false|none|
|» » tags|body|[string]|false|Up to 4 tags, as an array of strings|
|» » organization_id|body|integer \| null|false|none|
|» » ai_disclosure_level|body|string|false|Level of AI tooling usage disclosure|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» » ai_disclosure_level|not_disclosed|
|» » ai_disclosure_level|no_ai|
|» » ai_disclosure_level|some_ai|
|» » ai_disclosure_level|fully_autonomous|

<h3 id="update-an-article-by-id-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|An Article|None|
|401|Unauthorized|Unauthorized|None|
|404|Not Found|Article Not Found|None|
|422|Unprocessable Entity|Unprocessable Entity|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Published article by path

<a id="opIdgetArticleByPath"></a>

> Code samples

```bash
curl https://dev.to/api/articles/string/string \
  -H 'Accept: application/json'
```

`GET /api/articles/{username}/{slug}`

This endpoint allows the client to retrieve a single published article given its `username` and `slug` (the URL-friendly path identifier).

### Usage Tip:
- Handy for resolving absolute Forem/DEV article URLs (e.g., `https://dev.to/username/slug`) into their corresponding API data models.

<h3 id="published-article-by-path-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|username|path|string|true|The username of the article's author or organization.|
|slug|path|string|true|The URL-friendly slug of the article (e.g. `my-first-post-1234`).|

> Example responses

> 200 Response

```json
{}
```

<h3 id="published-article-by-path-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|An Article|Inline|
|404|Not Found|Article Not Found|None|

<aside class="success">
This operation does not require authentication
</aside>

## User's articles

<a id="opIdgetUserArticles"></a>

> Code samples

```bash
curl https://dev.to/api/articles/me \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/articles/me`

This endpoint allows the client to retrieve a list of published articles on behalf of an authenticated user.

"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.

Published articles will be in reverse chronological publication order.

It will return published articles with pagination. By default a page will contain 30 articles.

<h3 id="users-articles-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|page|query|integer(int32)|false|Pagination page|
|per_page|query|integer(int32)|false|Page size (the number of items to return per page). The default maximum value can be overridden by "API_PER_PAGE_MAX" environment variable.|

> Example responses

> 200 Response

```json
[
  {
    "type_of": "string",
    "id": 0,
    "title": "string",
    "description": "string",
    "cover_image": "http://example.com",
    "readable_publish_date": "string",
    "social_image": "http://example.com",
    "tag_list": [
      "string"
    ],
    "tags": "string",
    "slug": "string",
    "path": "string",
    "url": "http://example.com",
    "canonical_url": "http://example.com",
    "positive_reactions_count": 0,
    "public_reactions_count": 0,
    "created_at": "1970-01-01T00:00:00Z",
    "edited_at": "1970-01-01T00:00:00Z",
    "crossposted_at": "1970-01-01T00:00:00Z",
    "published_at": "1970-01-01T00:00:00Z",
    "last_comment_at": "1970-01-01T00:00:00Z",
    "published_timestamp": "1970-01-01T00:00:00Z",
    "reading_time_minutes": 0,
    "ai_disclosure_level": "not_disclosed",
    "ai_disclosure_label": "string",
    "user": {
      "name": "string",
      "username": "string",
      "twitter_username": "string",
      "github_username": "string",
      "website_url": "http://example.com",
      "profile_image": "string",
      "profile_image_90": "string"
    },
    "flare_tag": {
      "name": "string",
      "bg_color_hex": "string",
      "text_color_hex": "string"
    },
    "organization": {
      "name": "string",
      "username": "string",
      "slug": "string",
      "profile_image": "http://example.com",
      "profile_image_90": "http://example.com"
    }
  }
]
```

<h3 id="users-articles-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A List of the authenticated user's Articles|Inline|
|401|Unauthorized|Unauthorized|None|

<h3 id="users-articles-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[ArticleIndex](#schemaarticleindex)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## User's published articles

<a id="opIdgetUserPublishedArticles"></a>

> Code samples

```bash
curl https://dev.to/api/articles/me/published \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/articles/me/published`

This endpoint allows the client to retrieve a list of published articles on behalf of an authenticated user.

"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.

Published articles will be in reverse chronological publication order.

It will return published articles with pagination. By default a page will contain 30 articles.

<h3 id="users-published-articles-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|page|query|integer(int32)|false|Pagination page|
|per_page|query|integer(int32)|false|Page size (the number of items to return per page). The default maximum value can be overridden by "API_PER_PAGE_MAX" environment variable.|

> Example responses

> 200 Response

```json
[
  {
    "type_of": "string",
    "id": 0,
    "title": "string",
    "description": "string",
    "cover_image": "http://example.com",
    "readable_publish_date": "string",
    "social_image": "http://example.com",
    "tag_list": [
      "string"
    ],
    "tags": "string",
    "slug": "string",
    "path": "string",
    "url": "http://example.com",
    "canonical_url": "http://example.com",
    "positive_reactions_count": 0,
    "public_reactions_count": 0,
    "created_at": "1970-01-01T00:00:00Z",
    "edited_at": "1970-01-01T00:00:00Z",
    "crossposted_at": "1970-01-01T00:00:00Z",
    "published_at": "1970-01-01T00:00:00Z",
    "last_comment_at": "1970-01-01T00:00:00Z",
    "published_timestamp": "1970-01-01T00:00:00Z",
    "reading_time_minutes": 0,
    "ai_disclosure_level": "not_disclosed",
    "ai_disclosure_label": "string",
    "user": {
      "name": "string",
      "username": "string",
      "twitter_username": "string",
      "github_username": "string",
      "website_url": "http://example.com",
      "profile_image": "string",
      "profile_image_90": "string"
    },
    "flare_tag": {
      "name": "string",
      "bg_color_hex": "string",
      "text_color_hex": "string"
    },
    "organization": {
      "name": "string",
      "username": "string",
      "slug": "string",
      "profile_image": "http://example.com",
      "profile_image_90": "http://example.com"
    }
  }
]
```

<h3 id="users-published-articles-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A List of the authenticated user's Articles|Inline|
|401|Unauthorized|Unauthorized|None|

<h3 id="users-published-articles-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[ArticleIndex](#schemaarticleindex)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## User's unpublished articles

<a id="opIdgetUserUnpublishedArticles"></a>

> Code samples

```bash
curl https://dev.to/api/articles/me/unpublished \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/articles/me/unpublished`

This endpoint allows the client to retrieve a list of unpublished articles on behalf of an authenticated user.

"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.

Unpublished articles will be in reverse chronological creation order.

It will return unpublished articles with pagination. By default a page will contain 30 articles.

<h3 id="users-unpublished-articles-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|page|query|integer(int32)|false|Pagination page|
|per_page|query|integer(int32)|false|Page size (the number of items to return per page). The default maximum value can be overridden by "API_PER_PAGE_MAX" environment variable.|

> Example responses

> 200 Response

```json
[
  {
    "type_of": "string",
    "id": 0,
    "title": "string",
    "description": "string",
    "cover_image": "http://example.com",
    "readable_publish_date": "string",
    "social_image": "http://example.com",
    "tag_list": [
      "string"
    ],
    "tags": "string",
    "slug": "string",
    "path": "string",
    "url": "http://example.com",
    "canonical_url": "http://example.com",
    "positive_reactions_count": 0,
    "public_reactions_count": 0,
    "created_at": "1970-01-01T00:00:00Z",
    "edited_at": "1970-01-01T00:00:00Z",
    "crossposted_at": "1970-01-01T00:00:00Z",
    "published_at": "1970-01-01T00:00:00Z",
    "last_comment_at": "1970-01-01T00:00:00Z",
    "published_timestamp": "1970-01-01T00:00:00Z",
    "reading_time_minutes": 0,
    "ai_disclosure_level": "not_disclosed",
    "ai_disclosure_label": "string",
    "user": {
      "name": "string",
      "username": "string",
      "twitter_username": "string",
      "github_username": "string",
      "website_url": "http://example.com",
      "profile_image": "string",
      "profile_image_90": "string"
    },
    "flare_tag": {
      "name": "string",
      "bg_color_hex": "string",
      "text_color_hex": "string"
    },
    "organization": {
      "name": "string",
      "username": "string",
      "slug": "string",
      "profile_image": "http://example.com",
      "profile_image_90": "http://example.com"
    }
  }
]
```

<h3 id="users-unpublished-articles-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A List of the authenticated user's Articles|Inline|
|401|Unauthorized|Unauthorized|None|

<h3 id="users-unpublished-articles-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[ArticleIndex](#schemaarticleindex)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## User's all articles

<a id="opIdgetUserAllArticles"></a>

> Code samples

```bash
curl https://dev.to/api/articles/me/all \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/articles/me/all`

This endpoint allows the client to retrieve a list of all articles on behalf of an authenticated user.

"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.

It will return both published and unpublished articles with pagination.

Unpublished articles will be at the top of the list in reverse chronological creation order. Published articles will follow in reverse chronological publication order.

By default a page will contain 30 articles.

<h3 id="users-all-articles-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|page|query|integer(int32)|false|Pagination page|
|per_page|query|integer(int32)|false|Page size (the number of items to return per page). The default maximum value can be overridden by "API_PER_PAGE_MAX" environment variable.|

> Example responses

> 200 Response

```json
[
  {
    "type_of": "string",
    "id": 0,
    "title": "string",
    "description": "string",
    "cover_image": "http://example.com",
    "readable_publish_date": "string",
    "social_image": "http://example.com",
    "tag_list": [
      "string"
    ],
    "tags": "string",
    "slug": "string",
    "path": "string",
    "url": "http://example.com",
    "canonical_url": "http://example.com",
    "positive_reactions_count": 0,
    "public_reactions_count": 0,
    "created_at": "1970-01-01T00:00:00Z",
    "edited_at": "1970-01-01T00:00:00Z",
    "crossposted_at": "1970-01-01T00:00:00Z",
    "published_at": "1970-01-01T00:00:00Z",
    "last_comment_at": "1970-01-01T00:00:00Z",
    "published_timestamp": "1970-01-01T00:00:00Z",
    "reading_time_minutes": 0,
    "ai_disclosure_level": "not_disclosed",
    "ai_disclosure_label": "string",
    "user": {
      "name": "string",
      "username": "string",
      "twitter_username": "string",
      "github_username": "string",
      "website_url": "http://example.com",
      "profile_image": "string",
      "profile_image_90": "string"
    },
    "flare_tag": {
      "name": "string",
      "bg_color_hex": "string",
      "text_color_hex": "string"
    },
    "organization": {
      "name": "string",
      "username": "string",
      "slug": "string",
      "profile_image": "http://example.com",
      "profile_image_90": "http://example.com"
    }
  }
]
```

<h3 id="users-all-articles-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A List of the authenticated user's Articles|Inline|
|401|Unauthorized|Unauthorized|None|

<h3 id="users-all-articles-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[ArticleIndex](#schemaarticleindex)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Unpublish an article

<a id="opIdunpublishArticle"></a>

> Code samples

```bash
curl https://dev.to/api/articles/1/unpublish \
  -X PUT \
  -H "api-key: ${API_KEY}"
```

`PUT /api/articles/{id}/unpublish`

This endpoint allows the client to unpublish an article.

The user associated with the API key must have any 'admin' or 'moderator' role.

The article will be unpublished and will no longer be visible to the public. It will remain
in the database and will set back to draft status on the author's posts dashboard. Any
notifications associated with the article will be deleted. Any comments on the article
will remain.

<h3 id="unpublish-an-article-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer(int32)|true|The ID of the article to unpublish.|
|note|query|string|false|Content for the note that's created along with unpublishing|

<h3 id="unpublish-an-article-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|Article successfully unpublished|None|
|401|Unauthorized|Unauthorized|None|
|404|Not Found|Article Not Found|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Perform a semantic fuzzy search on articles

> Code samples

```bash
curl 'https://dev.to/api/articles/semantic_search?q=string' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/articles/semantic_search`

Allows authenticated clients to search articles using Forem's hybrid lexical (Algolia/database) and semantic embeddings search pipeline, with optional Jev shortlist re-ranking.

<h3 id="perform-a-semantic-fuzzy-search-on-articles-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|q|query|string|true|The search query term to match semantically.|
|per_page|query|integer|false|Limit of articles returned (default 30, max 100).|
|page|query|integer|false|Pagination page index.|
|threshold|query|number|false|Optional cosine distance threshold (between 0.0 and 2.0) to filter results.|

> Example responses

> 200 Response

```json
[
  {
    "id": 0,
    "title": "string",
    "description": "string",
    "cover_image": "string",
    "slug": "string",
    "path": "string",
    "url": "string",
    "comments_count": 0,
    "public_reactions_count": 0,
    "published_at": "string",
    "distance": 0,
    "similarity": 0
  }
]
```

<h3 id="perform-a-semantic-fuzzy-search-on-articles-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|Inline|
|400|Bad Request|bad request|None|
|401|Unauthorized|unauthorized|None|

<h3 id="perform-a-semantic-fuzzy-search-on-articles-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[object]|false|none|none|
|» id|integer|false|none|none|
|» title|string|false|none|none|
|» description|string \| null|false|none|none|
|» cover_image|string \| null|false|none|none|
|» slug|string|false|none|none|
|» path|string|false|none|none|
|» url|string|false|none|none|
|» comments_count|integer|false|none|none|
|» public_reactions_count|integer|false|none|none|
|» published_at|string|false|none|none|
|» distance|number|false|none|none|
|» similarity|number|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Preview an article

<a id="opIdpreviewArticle"></a>

> Code samples

```bash
curl https://dev.to/api/articles/preview \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "article": {
      "title": "string",
      "body_markdown": "string",
      "published": false,
      "series": "string",
      "main_image": "string",
      "canonical_url": "string",
      "description": "string",
      "tags": [
        "string"
      ],
      "organization_id": 0,
      "ai_disclosure_level": "not_disclosed"
    }
  }'
```

`POST /api/articles/preview`

This endpoint allows the client to preview an article's rendered HTML and parsed front matter without saving it to the database.

> Body parameter

```json
{
  "article": {
    "title": "string",
    "body_markdown": "string",
    "published": false,
    "series": "string",
    "main_image": "string",
    "canonical_url": "string",
    "description": "string",
    "tags": [
      "string"
    ],
    "organization_id": 0,
    "ai_disclosure_level": "not_disclosed"
  }
}
```

<h3 id="preview-an-article-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[Article](#schemaarticle)|false|Article markdown and optional attributes to preview|
|» article|body|object|false|none|
|» » title|body|string|false|none|
|» » body_markdown|body|string|false|none|
|» » published|body|boolean|false|none|
|» » series|body|string \| null|false|none|
|» » main_image|body|string \| null|false|none|
|» » canonical_url|body|string \| null|false|none|
|» » description|body|string|false|none|
|» » tags|body|[string]|false|Up to 4 tags, as an array of strings|
|» » organization_id|body|integer \| null|false|none|
|» » ai_disclosure_level|body|string|false|Level of AI tooling usage disclosure|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» » ai_disclosure_level|not_disclosed|
|» » ai_disclosure_level|no_ai|
|» » ai_disclosure_level|some_ai|
|» » ai_disclosure_level|fully_autonomous|

> Example responses

> 200 Response

```json
{
  "processed_html": "string",
  "body_html": "string",
  "title": "string",
  "description": "string",
  "tags": [
    "string"
  ],
  "cover_image": "string",
  "reading_time_minutes": 0,
  "ai_disclosure_level": "string"
}
```

<h3 id="preview-an-article-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Rendered Article Preview|Inline|
|401|Unauthorized|Unauthorized|None|
|422|Unprocessable Entity|Unprocessable Entity|None|

<h3 id="preview-an-article-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|processed_html|string|false|none|none|
|body_html|string|false|none|none|
|title|string \| null|false|none|none|
|description|string \| null|false|none|none|
|tags|[string]|false|none|none|
|cover_image|string \| null|false|none|none|
|reading_time_minutes|integer|false|none|none|
|ai_disclosure_level|string \| null|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Discover public community articles

<a id="opIdgetRelatedArticles"></a>

> Code samples

```bash
curl 'https://dev.to/api/related_articles?organization_id=0&q=string' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/related_articles`

Requires active membership and the org_related_articles feature for organization_id. Query supports up to five comma-separated alternative names and date bounds. In keyword matching, a name of several words matches those words next to each other; hybrid semantic candidates are not phrase-filtered and need not contain the phrase. Page size is capped at 100, page at 1000. Keyword mode sorts newest first unless sort=relevance. Each result carries discovery_rank, a relevance score comparable within one response but not across responses. Hybrid mode fuses at most 100 keyword and 100 semantic candidates using reciprocal rank fusion; it is not an exhaustive export. Semantic candidates require cosine distance <= 0.4. Query embeddings are cached for one hour. Missing vectors remain eligible for keyword matches; provider failures fall back to keyword. X-Discovery-Mode reports the effective mode; hybrid also returns X-Discovery-Candidate-Limit: 200 and X-Discovery-Exhaustive: false. discovery_match identifies keyword/semantic sources. Visibility, community, score and publication-date filters apply before candidate limits. Keyword matches include author/org metadata and are not literal body-mention counts.

<h3 id="discover-public-community-articles-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|organization_id|query|integer|true|Organization granting discovery access; caller must be an active member.|
|mode|query|string|false|none|
|q|query|string|true|Technology names, for example PostgreSQL,Postgres. Up to five comma-separated searches. In keyword matching, a search of several words matches those words next to each other, so Tiger Data matches that phrase rather than mentions of tiger and data separately; hybrid semantic candidates are not phrase-filtered and need not contain the phrase.|
|sort|query|string|false|recent returns newest first. relevance ranks by match strength, which accounts for how often a term occurs and whether it appears in the title rather than the body.|
|start|query|string(date)|false|Inclusive publication date (YYYY-MM-DD).|
|end|query|string(date)|false|Inclusive publication date (YYYY-MM-DD).|
|page|query|integer|false|none|
|per_page|query|integer|false|none|

#### Enumerated Values

|Parameter|Value|
|---|---|
|mode|keyword|
|mode|hybrid|
|sort|recent|
|sort|relevance|

> Example responses

> 200 Response

```json
[
  {
    "type_of": "string",
    "id": 0,
    "title": "string",
    "description": "string",
    "cover_image": "http://example.com",
    "readable_publish_date": "string",
    "social_image": "http://example.com",
    "tag_list": [
      "string"
    ],
    "tags": "string",
    "slug": "string",
    "path": "string",
    "url": "http://example.com",
    "canonical_url": "http://example.com",
    "positive_reactions_count": 0,
    "public_reactions_count": 0,
    "created_at": "1970-01-01T00:00:00Z",
    "edited_at": "1970-01-01T00:00:00Z",
    "crossposted_at": "1970-01-01T00:00:00Z",
    "published_at": "1970-01-01T00:00:00Z",
    "last_comment_at": "1970-01-01T00:00:00Z",
    "published_timestamp": "1970-01-01T00:00:00Z",
    "reading_time_minutes": 0,
    "ai_disclosure_level": "not_disclosed",
    "ai_disclosure_label": "string",
    "user": {
      "name": "string",
      "username": "string",
      "twitter_username": "string",
      "github_username": "string",
      "website_url": "http://example.com",
      "profile_image": "string",
      "profile_image_90": "string"
    },
    "flare_tag": {
      "name": "string",
      "bg_color_hex": "string",
      "text_color_hex": "string"
    },
    "organization": {
      "name": "string",
      "username": "string",
      "slug": "string",
      "profile_image": "http://example.com",
      "profile_image_90": "http://example.com"
    },
    "discovery_match": [
      "keyword"
    ],
    "discovery_rank": 0
  }
]
```

<h3 id="discover-public-community-articles-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Public articles|Inline|
|401|Unauthorized|Authentication required|None|
|404|Not Found|Organization not found|None|
|422|Unprocessable Entity|Invalid query or date interval|None|

<h3 id="discover-public-community-articles-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[object]|false|none|none|
|» type_of|string|true|none|none|
|» id|integer(int32)|true|none|none|
|» title|string|true|none|none|
|» description|string|true|none|none|
|» cover_image|string(url) \| null|true|none|none|
|» readable_publish_date|string|true|none|none|
|» social_image|string(url)|true|none|none|
|» tag_list|[string]|true|none|none|
|» tags|string|true|none|none|
|» slug|string|true|none|none|
|» path|string(path)|true|none|none|
|» url|string(url)|true|none|none|
|» canonical_url|string(url)|true|none|none|
|» positive_reactions_count|integer(int32)|true|none|none|
|» public_reactions_count|integer(int32)|true|none|none|
|» created_at|string(date-time)|true|none|none|
|» edited_at|string(date-time) \| null|true|none|none|
|» crossposted_at|string(date-time) \| null|true|none|none|
|» published_at|string(date-time)|true|none|none|
|» last_comment_at|string(date-time)|true|none|none|
|» published_timestamp|string(date-time)|true|none|Crossposting or published date time|
|» reading_time_minutes|integer(int32)|true|none|Reading time, in minutes|
|» ai_disclosure_level|string|false|none|Level of AI tooling usage disclosure|
|» ai_disclosure_label|string|false|none|Human-readable label of AI disclosure|
|» user|[SharedUser](#schemashareduser)|true|none|The resource creator|
|» flare_tag|[ArticleFlareTag](#schemaarticleflaretag)|false|none|Flare tag of the article|
|» organization|[SharedOrganization](#schemasharedorganization)|false|none|The organization the resource belongs to|
|» discovery_match|[string]|true|none|none|
|» discovery_rank|number|false|none|Relevance score, comparable within one response only.|

#### Enumerated Values

|Property|Value|
|---|---|
|» ai_disclosure_level|not_disclosed|
|» ai_disclosure_level|no_ai|
|» ai_disclosure_level|some_ai|
|» ai_disclosure_level|fully_autonomous|
|» discovery_match|keyword|
|» discovery_match|semantic|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

<h1 id="forem-api-v1-segments">segments</h1>

## Manually managed audience segments

<a id="opIdgetSegments"></a>

> Code samples

```bash
curl https://dev.to/api/segments \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/segments`

Retrieve a list of manually managed audience segments.

### Audience Segments Overview:
- Audience Segments are cohorts of users grouped together for targeting announcements, features, or promotional campaign banners (Billboards).
- This endpoint lists manual cohorts created and maintained by site administrators.
- Requires administrator privileges.

The endpoint supports pagination, and each page will contain `30` segments by default.

<h3 id="manually-managed-audience-segments-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|per_page|query|integer(int32)|false|Page size (the number of items to return per page). The default maximum value can be overridden by "API_PER_PAGE_MAX" environment variable.|

> Example responses

> 200 Response

```json
[
  {
    "id": 0,
    "type_of": "manual",
    "user_count": 0
  }
]
```

<h3 id="manually-managed-audience-segments-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A List of manually managed audience segments|Inline|
|401|Unauthorized|Unauthorized|None|

<h3 id="manually-managed-audience-segments-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[Segment](#schemasegment)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Create a manually managed audience segment

<a id="opIdcreateSegment"></a>

> Code samples

```bash
curl https://dev.to/api/segments \
  -X POST \
  -H "api-key: ${API_KEY}"
```

`POST /api/segments`

Create a new manually managed audience segment.

### Usage Guidance:
- Used by administrators to define a new target cohort group.
- Users can be added or removed in bulk later via segment member endpoints.

<h3 id="create-a-manually-managed-audience-segment-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|A manually managed audience segment|None|
|401|Unauthorized|Unauthorized|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## A manually managed audience segment

<a id="opIdgetSegment"></a>

> Code samples

```bash
curl https://dev.to/api/segments/1 \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/segments/{id}`

Retrieve details of a single manually-managed audience segment specified by ID.

### Integration Tip:
- Includes segment type (`manual`), configuration, and metadata.
- Automatic/system-generated segments cannot be queried or updated via this endpoint.

<h3 id="a-manually-managed-audience-segment-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer(int32)|true|Unique segment numerical ID.|

> Example responses

> 200 Response

```json
{}
```

<h3 id="a-manually-managed-audience-segment-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|The audience segment|Inline|
|401|Unauthorized|Unauthorized|None|
|404|Not Found|Audience Segment Not Found|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Delete a manually managed audience segment

<a id="opIddeleteSegment"></a>

> Code samples

```bash
curl https://dev.to/api/segments/1 \
  -X DELETE \
  -H "api-key: ${API_KEY}"
```

`DELETE /api/segments/{id}`

Delete an audience segment specified by ID.

### Constraints:
- Audience segments cannot be deleted if they are currently assigned to any active or pending Billboards.

<h3 id="delete-a-manually-managed-audience-segment-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer(int32)|true|Unique segment numerical ID.|

<h3 id="delete-a-manually-managed-audience-segment-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|The deleted audience segment|None|
|401|Unauthorized|Unauthorized|None|
|404|Not Found|Audience Segment Not Found|None|
|409|Conflict|Audience segment could not be deleted|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Users in a manually managed audience segment

<a id="opIdgetUsersInSegment"></a>

> Code samples

```bash
curl https://dev.to/api/segments/1/users \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/segments/{id}/users`

Retrieve a paginated list of users enrolled in the specified manual audience segment.

### Pagination Guidance:
- Supports standard `page` and `per_page` controls, returning 30 users per page by default.

<h3 id="users-in-a-manually-managed-audience-segment-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer(int32)|true|Unique segment numerical ID.|
|per_page|query|integer(int32)|false|Page size (the number of items to return per page). The default maximum value can be overridden by "API_PER_PAGE_MAX" environment variable.|

> Example responses

> 200 Response

```json
[
  {
    "type_of": "string",
    "id": 0,
    "username": "string",
    "name": "string",
    "summary": "string",
    "twitter_username": "string",
    "github_username": "string",
    "website_url": "string",
    "location": "string",
    "joined_at": "string",
    "profile_image": "string"
  }
]
```

<h3 id="users-in-a-manually-managed-audience-segment-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A List of users in the audience segment|Inline|
|401|Unauthorized|Unauthorized|None|
|404|Not Found|Audience Segment Not Found|None|

<h3 id="users-in-a-manually-managed-audience-segment-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[User](#schemauser)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Add users to a manually managed audience segment

<a id="opIdaddUsersToSegment"></a>

> Code samples

```bash
curl https://dev.to/api/segments/1/add_users \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "user_ids": [
      0
    ]
  }'
```

`PUT /api/segments/{id}/add_users`

Add users in bulk to the specified manual audience segment.

### Bulk Update Behavior:
- Accepts a JSON array of `user_ids` in the request body.
- Returns a list of successes and failures. Successful additions include users already present in the segment.

> Body parameter

```json
{
  "user_ids": [
    0
  ]
}
```

<h3 id="add-users-to-a-manually-managed-audience-segment-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer(int32)|true|Unique segment numerical ID.|
|body|body|[SegmentUserIds](#schemasegmentuserids)|false|Map containing user IDs to enroll in the segment.|
|» user_ids|body|[integer]|false|none|

<h3 id="add-users-to-a-manually-managed-audience-segment-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Result of adding the users to the segment.|None|
|401|Unauthorized|Unauthorized|None|
|404|Not Found|Audience Segment Not Found|None|
|422|Unprocessable Entity|Unprocessable Entity|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Remove users from a manually managed audience segment

<a id="opIdremoveUsersFromSegment"></a>

> Code samples

```bash
curl https://dev.to/api/segments/1/remove_users \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "user_ids": [
      0
    ]
  }'
```

`PUT /api/segments/{id}/remove_users`

Remove users in bulk from the specified manual audience segment.

### Bulk Update Behavior:
- Accepts a JSON array of `user_ids` in the request body.
- Returns successes (users successfully removed) and failures (users who were not members of the segment).

> Body parameter

```json
{
  "user_ids": [
    0
  ]
}
```

<h3 id="remove-users-from-a-manually-managed-audience-segment-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer(int32)|true|Unique segment numerical ID.|
|body|body|[SegmentUserIds](#schemasegmentuserids)|false|Map containing user IDs to remove from the segment.|
|» user_ids|body|[integer]|false|none|

<h3 id="remove-users-from-a-manually-managed-audience-segment-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Result of removing the users to the segment.|None|
|401|Unauthorized|Unauthorized|None|
|404|Not Found|Audience Segment Not Found|None|
|422|Unprocessable Entity|Unprocessable Entity|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

<h1 id="forem-api-v1-badgeachievements">badge_achievements</h1>

## Retrieve all badge achievements

> Code samples

```bash
curl https://dev.to/api/badge_achievements \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/badge_achievements`

Retrieve a list of all badge achievements (awarded badges) in the system. Requires administrator privileges.

<h3 id="retrieve-all-badge-achievements-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|page|query|integer|false|Pagination page index.|

> Example responses

> 200 Response

```json
[
  {
    "id": 0,
    "user_id": 0,
    "badge_id": 0,
    "rewarding_context_message_markdown": "string",
    "include_default_description": true,
    "metadata": {},
    "created_at": "1970-01-01T00:00:00Z",
    "updated_at": "1970-01-01T00:00:00Z"
  }
]
```

<h3 id="retrieve-all-badge-achievements-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|Inline|

<h3 id="retrieve-all-badge-achievements-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[BadgeAchievement](#schemabadgeachievement)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Create a badge achievement

> Code samples

```bash
curl https://dev.to/api/badge_achievements \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "badge_achievement": {
      "user_id": 0,
      "badge_id": 0,
      "rewarding_context_message_markdown": "string",
      "include_default_description": true,
      "metadata": {}
    }
  }'
```

`POST /api/badge_achievements`

Award a badge to a user. Requires administrator privileges.  Successful writes log `api_badge_achievement_create` with the actor and target ids in the admin API audit log.

### Integration Tips:
- **user_id**: The numeric ID of the user receiving the badge.
- **badge_id**: The numeric ID of the badge being awarded.
- **rewarding_context_message_markdown**: Optional personalized message shown in the notification or profile feed to explain why the user was awarded the badge.
- **metadata**: Optional key/value data stored with the achievement for context.
- If the badge cannot be awarded more than once and the user already holds it, the request is rejected with `409 Conflict`, and the conflicting `achievement_id` is included in the response. A `422` is returned for other request errors.

> Body parameter

```json
{
  "badge_achievement": {
    "user_id": 0,
    "badge_id": 0,
    "rewarding_context_message_markdown": "string",
    "include_default_description": true,
    "metadata": {}
  }
}
```

<h3 id="create-a-badge-achievement-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|Badge achievement details.|
|» badge_achievement|body|object|false|none|
|» » user_id|body|integer|true|none|
|» » badge_id|body|integer|true|none|
|» » rewarding_context_message_markdown|body|string|false|none|
|» » include_default_description|body|boolean|false|none|
|» » metadata|body|object|false|none|

> Example responses

> 201 Response

```json
{
  "id": 0,
  "user_id": 0,
  "badge_id": 0,
  "rewarding_context_message_markdown": "string",
  "include_default_description": true,
  "metadata": {},
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z"
}
```

> 409 Response

```json
{
  "errors": [
    "string"
  ],
  "achievement_id": 0
}
```

<h3 id="create-a-badge-achievement-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|created|[BadgeAchievement](#schemabadgeachievement)|
|409|Conflict|conflict|Inline|
|422|Unprocessable Entity|unprocessable|None|

<h3 id="create-a-badge-achievement-responseschema">Response Schema</h3>

Status Code **409**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[string]|true|none|none|
|achievement_id|integer|true|none|ID of the conflicting achievement awarding the badge to the user.|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Retrieve a badge achievement's details

> Code samples

```bash
curl https://dev.to/api/badge_achievements/0 \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/badge_achievements/{id}`

Retrieve details of a specific badge award/achievement by ID.

<h3 id="retrieve-a-badge-achievements-details-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer|true|Badge achievement unique ID.|

> Example responses

> 200 Response

```json
{
  "id": 0,
  "user_id": 0,
  "badge_id": 0,
  "rewarding_context_message_markdown": "string",
  "include_default_description": true,
  "metadata": {},
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z"
}
```

<h3 id="retrieve-a-badge-achievements-details-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|[BadgeAchievement](#schemabadgeachievement)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Delete a badge achievement

> Code samples

```bash
curl https://dev.to/api/badge_achievements/0 \
  -X DELETE \
  -H "api-key: ${API_KEY}"
```

`DELETE /api/badge_achievements/{id}`

Revoke a badge award by deleting the badge achievement. Requires administrator privileges.  Successful writes log `api_badge_achievement_destroy` with the actor and target ids in the admin API audit log.

<h3 id="delete-a-badge-achievement-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer|true|Badge achievement unique ID to delete.|

<h3 id="delete-a-badge-achievement-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|no content|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

<h1 id="forem-api-v1-badges">badges</h1>

## Retrieve all badges

> Code samples

```bash
curl https://dev.to/api/badges \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/badges`

Retrieve a list of all badges available on the platform.

### Badges Overview:
- Badges recognize achievements (e.g., "Top Writer", "Beloved Community Member", or anniversary milestones).
- Publicly visible on user profiles.

<h3 id="retrieve-all-badges-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|page|query|integer|false|Pagination page index.|

> Example responses

> 200 Response

```json
[
  {
    "id": 0,
    "title": "string",
    "slug": "string",
    "description": "string",
    "badge_image": {
      "url": "string"
    },
    "credits_awarded": 0,
    "allow_multiple_awards": true,
    "created_at": "1970-01-01T00:00:00Z",
    "updated_at": "1970-01-01T00:00:00Z"
  }
]
```

<h3 id="retrieve-all-badges-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|Inline|

<h3 id="retrieve-all-badges-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[Badge](#schemabadge)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Create a badge

> Code samples

```bash
curl https://dev.to/api/badges \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "badge": {
      "title": "string",
      "description": "string",
      "remote_badge_image_url": "string",
      "credits_awarded": 0,
      "allow_multiple_awards": true
    }
  }'
```

`POST /api/badges`

Create a new badge. Requires administrator privileges.  Successful writes log `api_badge_create` with the actor and target ids in the admin API audit log.

### Body Parameter Guidelines:
- **title**: Unique name for the badge.
- **description**: Text explanation of the achievement.
- **remote_badge_image_url**: Public URL to an image asset (PNG, GIF, or SVG) representing the badge icon.
- **allow_multiple_awards**: Set to `true` if a user can earn the same badge multiple times (e.g. weekly challenges).

> Body parameter

```json
{
  "badge": {
    "title": "string",
    "description": "string",
    "remote_badge_image_url": "string",
    "credits_awarded": 0,
    "allow_multiple_awards": true
  }
}
```

<h3 id="create-a-badge-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|Badge properties to create.|
|» badge|body|object|false|none|
|» » title|body|string|true|none|
|» » description|body|string|true|none|
|» » remote_badge_image_url|body|string|true|none|
|» » credits_awarded|body|integer|false|none|
|» » allow_multiple_awards|body|boolean|false|none|

> Example responses

> 201 Response

```json
{
  "id": 0,
  "title": "string",
  "slug": "string",
  "description": "string",
  "badge_image": {
    "url": "string"
  },
  "credits_awarded": 0,
  "allow_multiple_awards": true,
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z"
}
```

<h3 id="create-a-badge-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|created|[Badge](#schemabadge)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Retrieve a badge's details

> Code samples

```bash
curl https://dev.to/api/badges/0 \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/badges/{id}`

Retrieve details of a single badge by unique numeric ID.

<h3 id="retrieve-a-badges-details-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer|true|Unique badge ID.|

> Example responses

> 200 Response

```json
{
  "id": 0,
  "title": "string",
  "slug": "string",
  "description": "string",
  "badge_image": {
    "url": "string"
  },
  "credits_awarded": 0,
  "allow_multiple_awards": true,
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z"
}
```

<h3 id="retrieve-a-badges-details-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|[Badge](#schemabadge)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Delete a badge

> Code samples

```bash
curl https://dev.to/api/badges/0 \
  -X DELETE \
  -H "api-key: ${API_KEY}"
```

`DELETE /api/badges/{id}`

Delete a badge configuration from the system by ID. Requires administrator privileges.  Successful writes log `api_badge_destroy` with the actor and target ids in the admin API audit log.

<h3 id="delete-a-badge-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer|true|Unique badge ID to delete.|

<h3 id="delete-a-badge-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|no content|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Update a badge

> Code samples

```bash
curl https://dev.to/api/badges/0 \
  -X PATCH \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "badge": {
      "title": "string",
      "description": "string",
      "credits_awarded": 0,
      "allow_multiple_awards": true
    }
  }'
```

`PATCH /api/badges/{id}`

Update badge details (title, description, credits awarded, etc.) by unique ID. Requires administrator privileges.  Successful writes log `api_badge_update` with the actor and target ids in the admin API audit log.

> Body parameter

```json
{
  "badge": {
    "title": "string",
    "description": "string",
    "credits_awarded": 0,
    "allow_multiple_awards": true
  }
}
```

<h3 id="update-a-badge-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer|true|Unique badge ID to update.|
|body|body|object|false|Badge properties to update.|
|» badge|body|object|false|none|
|» » title|body|string|false|none|
|» » description|body|string|false|none|
|» » credits_awarded|body|integer|false|none|
|» » allow_multiple_awards|body|boolean|false|none|

> Example responses

> 200 Response

```json
{
  "id": 0,
  "title": "string",
  "slug": "string",
  "description": "string",
  "badge_image": {
    "url": "string"
  },
  "credits_awarded": 0,
  "allow_multiple_awards": true,
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z"
}
```

<h3 id="update-a-badge-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|[Badge](#schemabadge)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

<h1 id="forem-api-v1-billboardcampaigns">billboard_campaigns</h1>

## Billboard campaigns

> Code samples

```bash
curl https://dev.to/api/billboard_campaigns \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/billboard_campaigns`

Retrieve a paginated list of billboard campaigns. Requires Billboard admin privileges.

> Example responses

> 200 Response

```json
[
  {
    "id": 0,
    "name": "string",
    "organization_id": 0,
    "expires_at": "1970-01-01T00:00:00Z",
    "max_impressions_count": 0,
    "max_clicks_count": 0,
    "ideal_daily_impressions": 0,
    "delivery_throttle_rate": 0,
    "created_at": "1970-01-01T00:00:00Z",
    "updated_at": "1970-01-01T00:00:00Z"
  }
]
```

<h3 id="billboard-campaigns-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|Inline|
|401|Unauthorized|unauthorized|None|

<h3 id="billboard-campaigns-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[BillboardCampaign](#schemabillboardcampaign)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Create a billboard campaign

> Code samples

```bash
curl https://dev.to/api/billboard_campaigns \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "id": 0,
    "name": "string",
    "organization_id": 0,
    "expires_at": "1970-01-01T00:00:00Z",
    "max_impressions_count": 0,
    "max_clicks_count": 0,
    "ideal_daily_impressions": 0,
    "delivery_throttle_rate": 0,
    "created_at": "1970-01-01T00:00:00Z",
    "updated_at": "1970-01-01T00:00:00Z"
  }'
```

`POST /api/billboard_campaigns`

Create a billboard campaign to group billboards under shared delivery caps, an optional end date,
        and an automated `ideal_daily_impressions` titration target.

> Body parameter

```json
{
  "id": 0,
  "name": "string",
  "organization_id": 0,
  "expires_at": "1970-01-01T00:00:00Z",
  "max_impressions_count": 0,
  "max_clicks_count": 0,
  "ideal_daily_impressions": 0,
  "delivery_throttle_rate": 0,
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z"
}
```

<h3 id="create-a-billboard-campaign-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[BillboardCampaign](#schemabillboardcampaign)|false|Billboard campaign parameters.|
|» id|body|integer|false|The ID of the BillboardCampaign|
|» name|body|string|true|The campaign name (required)|
|» organization_id|body|integer \| null|false|Optional organization that owns the campaign|
|» expires_at|body|string(date-time) \| null|false|Timestamp when the campaign expires and its billboards are taken down|
|» max_impressions_count|body|integer|false|Total impression cap across the campaign's billboards (0 means no cap)|
|» max_clicks_count|body|integer|false|Total click cap across the campaign's billboards (0 means no cap)|
|» ideal_daily_impressions|body|integer|false|Target daily impressions for automated 10-minute titration (0 disables pacing)|
|» delivery_throttle_rate|body|number|false|Current automated pass-through delivery rate (0.0 to 1.0) managed by the titration worker|
|» created_at|body|string(date-time)|false|none|
|» updated_at|body|string(date-time)|false|none|

> Example responses

> 201 Response

```json
{
  "id": 0,
  "name": "string",
  "organization_id": 0,
  "expires_at": "1970-01-01T00:00:00Z",
  "max_impressions_count": 0,
  "max_clicks_count": 0,
  "ideal_daily_impressions": 0,
  "delivery_throttle_rate": 0,
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z"
}
```

<h3 id="create-a-billboard-campaign-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|A billboard campaign|[BillboardCampaign](#schemabillboardcampaign)|
|401|Unauthorized|unauthorized|None|
|422|Unprocessable Entity|unprocessable|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## A billboard campaign

> Code samples

```bash
curl https://dev.to/api/billboard_campaigns/0 \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/billboard_campaigns/{id}`

Retrieve a single billboard campaign by ID. Requires Billboard admin privileges.

<h3 id="a-billboard-campaign-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer|true|The ID of the billboard campaign.|

> Example responses

> 200 Response

```json
{
  "id": 0,
  "name": "string",
  "organization_id": 0,
  "expires_at": "1970-01-01T00:00:00Z",
  "max_impressions_count": 0,
  "max_clicks_count": 0,
  "ideal_daily_impressions": 0,
  "delivery_throttle_rate": 0,
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z"
}
```

<h3 id="a-billboard-campaign-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|[BillboardCampaign](#schemabillboardcampaign)|
|401|Unauthorized|unauthorized|None|
|404|Not Found|not found|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Update a billboard campaign

> Code samples

```bash
curl https://dev.to/api/billboard_campaigns/0 \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "id": 0,
    "name": "string",
    "organization_id": 0,
    "expires_at": "1970-01-01T00:00:00Z",
    "max_impressions_count": 0,
    "max_clicks_count": 0,
    "ideal_daily_impressions": 0,
    "delivery_throttle_rate": 0,
    "created_at": "1970-01-01T00:00:00Z",
    "updated_at": "1970-01-01T00:00:00Z"
  }'
```

`PUT /api/billboard_campaigns/{id}`

Update a billboard campaign's name, caps, end date, or `ideal_daily_impressions` titration target.
        Modifying a campaign that governs an approved or Event-owned billboard requires the `modify_approved`
        Billboard sub-permission. Saving an already-expired `expires_at` or a cap already reached by the
        campaign's billboards immediately unapproves all approved member billboards and purges affected caches.

> Body parameter

```json
{
  "id": 0,
  "name": "string",
  "organization_id": 0,
  "expires_at": "1970-01-01T00:00:00Z",
  "max_impressions_count": 0,
  "max_clicks_count": 0,
  "ideal_daily_impressions": 0,
  "delivery_throttle_rate": 0,
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z"
}
```

<h3 id="update-a-billboard-campaign-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer|true|The ID of the billboard campaign.|
|body|body|[BillboardCampaign](#schemabillboardcampaign)|false|Billboard campaign parameters.|
|» id|body|integer|false|The ID of the BillboardCampaign|
|» name|body|string|true|The campaign name (required)|
|» organization_id|body|integer \| null|false|Optional organization that owns the campaign|
|» expires_at|body|string(date-time) \| null|false|Timestamp when the campaign expires and its billboards are taken down|
|» max_impressions_count|body|integer|false|Total impression cap across the campaign's billboards (0 means no cap)|
|» max_clicks_count|body|integer|false|Total click cap across the campaign's billboards (0 means no cap)|
|» ideal_daily_impressions|body|integer|false|Target daily impressions for automated 10-minute titration (0 disables pacing)|
|» delivery_throttle_rate|body|number|false|Current automated pass-through delivery rate (0.0 to 1.0) managed by the titration worker|
|» created_at|body|string(date-time)|false|none|
|» updated_at|body|string(date-time)|false|none|

> Example responses

> 200 Response

```json
{
  "id": 0,
  "name": "string",
  "organization_id": 0,
  "expires_at": "1970-01-01T00:00:00Z",
  "max_impressions_count": 0,
  "max_clicks_count": 0,
  "ideal_daily_impressions": 0,
  "delivery_throttle_rate": 0,
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z"
}
```

<h3 id="update-a-billboard-campaign-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|[BillboardCampaign](#schemabillboardcampaign)|
|401|Unauthorized|unauthorized|None|
|403|Forbidden|missing sub-permissions|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

<h1 id="forem-api-v1-billboards">billboards</h1>

## Billboards

> Code samples

```bash
curl https://dev.to/api/billboards \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/billboards`

Retrieve a list of all billboards configured in the system.

        ### Billboards Overview:
        - Billboards are custom promotional ads, notification banners, or call-to-actions shown on the Forem website.
        - Requires administrative privileges.
        - Returned objects include layout code, scheduling parameters, geo-targeting configurations, and custom target audience segment associations.

> Example responses

> 200 Response

```json
[
  {
    "id": 0,
    "name": "string",
    "body_markdown": "string",
    "approved": true,
    "published": true,
    "expires_at": "1970-01-01T00:00:00Z",
    "organization_id": 0,
    "creator_id": 0,
    "placement_area": "sidebar_left",
    "tag_list": "string",
    "exclude_article_ids": "string",
    "audience_segment_id": 0,
    "audience_segment_type": "manual",
    "target_geolocations": [
      "string"
    ],
    "display_to": "all",
    "render_mode": "forem_markdown",
    "isolate_content": false,
    "type_of": "in_house"
  }
]
```

<h3 id="billboards-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|Inline|
|401|Unauthorized|unauthorized|None|

<h3 id="billboards-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[Billboard](#schemabillboard)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Create a billboard

> Code samples

```bash
curl https://dev.to/api/billboards \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{}'
```

`POST /api/billboards`

Create a new billboard.  Successful writes log `api_billboard_create` with the actor and target ids in the admin API audit log.

        ### Parameter Options & Tips:
        - **body_markdown**: The HTML/Markdown advertisement copy.
        - **placement_area**: Target region in layouts (e.g. `post_comments` below comments, `sidebar` in sidebars, `home_feed` between posts).
        - **display_to**: Cohort target rules (e.g. `all` for everyone, `logged_in`, `guests`, or customized segments).
        - **target_geolocations**: Comma-separated ISO codes for country/region targeting.
        - **approved** & **published**: Set to `true` to activate billboard rotation instantly.

        ### Restricted Billboard admins:
        A Billboard admin whose grant has restricted sub-permissions gets a 403 naming what is missing when the
        request would approve or publish a billboard without the `approve` or `publish` sub-permission.

> Body parameter

```json
{}
```

<h3 id="create-a-billboard-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|Billboard parameters.|

> Example responses

> 201 Response

```json
{}
```

<h3 id="create-a-billboard-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|A billboard|Inline|
|401|Unauthorized|unauthorized|None|
|403|Forbidden|missing sub-permissions|None|
|422|Unprocessable Entity|unprocessable|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## A billboard (by id)

> Code samples

```bash
curl https://dev.to/api/billboards/123 \
  -H "api-key: ${API_KEY}"
```

`GET /api/billboards/{id}`

Retrieve full configurations of a single billboard by ID. Requires admin credentials.

<h3 id="a-billboard-by-id-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer(int32)|true|The ID of the billboard.|

<h3 id="a-billboard-by-id-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|None|
|401|Unauthorized|unauthorized|None|
|404|Not Found|Unknown Billboard ID|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Update a billboard by ID

> Code samples

```bash
curl https://dev.to/api/billboards/123 \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{}'
```

`PUT /api/billboards/{id}`

Update an existing billboard's configurations.  Successful writes log `api_billboard_update` with the actor and target ids in the admin API audit log.

        ### Integration Guidance:
        - Allows changing placement area, geolocations, target segments, or text copy.
        - Updating an active billboard takes effect instantly in the layout delivery cache.

        ### Restricted Billboard admins:
        A Billboard admin whose grant has restricted sub-permissions gets a 403 naming what is missing when the
        update would approve or publish the billboard, or change one that is already approved, without the
        matching sub-permission (`approve`, `publish` or `modify_approved`). Unpublishing or unapproving a
        billboard never needs a sub-permission.

> Body parameter

```json
{}
```

<h3 id="update-a-billboard-by-id-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer(int32)|true|The ID of the billboard to update.|
|body|body|object|false|Billboard updated attributes.|

> Example responses

> 200 Response

```json
{}
```

<h3 id="update-a-billboard-by-id-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|Inline|
|401|Unauthorized|unauthorized|None|
|403|Forbidden|missing sub-permissions|None|
|404|Not Found|not found|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Unpublish a billboard

> Code samples

```bash
curl https://dev.to/api/billboards/123/unpublish \
  -X PUT \
  -H "api-key: ${API_KEY}"
```

`PUT /api/billboards/{id}/unpublish`

Remove a billboard from active rotation by unpublishing it.  Successful writes log `api_billboard_unpublish` with the actor and target ids in the admin API audit log.

        ### Usage:
        - Instantly disables display across all pages while keeping the configuration stored in the database for later reactivations or historical reporting.

<h3 id="unpublish-a-billboard-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer(int32)|true|The ID of the billboard to unpublish.|

<h3 id="unpublish-a-billboard-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|no content|None|
|401|Unauthorized|unauthorized|None|
|404|Not Found|not found|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Preview a billboard

<a id="opIdpreviewBillboard"></a>

> Code samples

```bash
curl https://dev.to/api/billboards/preview \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "body_markdown": "string",
    "minimized_body_markdown": "string",
    "placement_area": "sidebar_left",
    "render_mode": "forem_markdown"
  }'
```

`POST /api/billboards/preview`

Render a billboard's Markdown/HTML copy into `processed_html` and `minimized_processed_html` without saving it.

> Body parameter

```json
{
  "body_markdown": "string",
  "minimized_body_markdown": "string",
  "placement_area": "sidebar_left",
  "render_mode": "forem_markdown"
}
```

<h3 id="preview-a-billboard-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|Billboard markdown and rendering parameters to preview.|
|» body_markdown|body|string|false|The text (in markdown or raw HTML) of the ad|
|» minimized_body_markdown|body|string \| null|false|Optional minimized markdown copy|
|» placement_area|body|string \| null|false|none|
|» render_mode|body|string|false|none|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» placement_area|sidebar_left|
|» placement_area|sidebar_left_2|
|» placement_area|sidebar_right|
|» placement_area|sidebar_right_second|
|» placement_area|sidebar_right_third|
|» placement_area|feed_first|
|» placement_area|feed_second|
|» placement_area|feed_third|
|» placement_area|home_hero|
|» placement_area|footer|
|» placement_area|page_fixed_bottom|
|» placement_area|post_fixed_bottom|
|» placement_area|post_body_bottom|
|» placement_area|post_body_bottom_secondary|
|» placement_area|post_sidebar|
|» placement_area|post_sidebar_secondary|
|» placement_area|post_comments|
|» placement_area|post_comments_secondary|
|» placement_area|post_comments_mid|
|» placement_area|digest_first|
|» placement_area|digest_second|
|» placement_area|external_feed|
|» placement_area|agent_post|
|» placement_area|agent_page|
|» render_mode|forem_markdown|
|» render_mode|raw|

> Example responses

> 200 Response

```json
{
  "processed_html": "string",
  "minimized_processed_html": "string"
}
```

<h3 id="preview-a-billboard-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|Inline|
|401|Unauthorized|unauthorized|None|
|422|Unprocessable Entity|unprocessable|None|

<h3 id="preview-a-billboard-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|processed_html|string \| null|false|none|none|
|minimized_processed_html|string \| null|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

<h1 id="forem-api-v1-comments">comments</h1>

## Comments

<a id="opIdgetCommentsByArticleId"></a>

> Code samples

```bash
curl https://dev.to/api/comments \
  -H 'Accept: application/json'
```

`GET /api/comments`

This endpoint allows the client to retrieve all comments belonging to an article or podcast episode as threaded conversations.

### Threaded Structure & Pagination Tips:
- **Threaded Format**: Comments are returned as a tree structure (nested arrays of replies). Each top-level comment contains its nested child comments recursively.
- **Query Constraints**: You must provide either `a_id` (Article ID) OR `p_id` (Podcast Episode ID) to fetch comments. Specifying both is not supported.
- **Pagination**: When paginating, the `page` parameter filters the *top-level* comments only. All replies to those top-level comments are returned nested inline, regardless of page index.
- If the `page` parameter is omitted, the response returns the full comment tree in a single payload.

<h3 id="comments-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|page|query|integer(int32)|false|Pagination page|
|per_page|query|integer(int32)|false|Page size (the number of items to return per page). The default maximum value can be overridden by "API_PER_PAGE_MAX" environment variable.|
|a_id|query|string|false|Article identifier. Provide this to fetch comments belonging to a specific article.|
|p_id|query|string|false|Podcast Episode identifier. Provide this to fetch comments belonging to a specific podcast episode.|
|page|query|string|false|Pagination page index for top-level comments.|

> Example responses

> 200 Response

```json
[
  {
    "type_of": "string",
    "id_code": "string",
    "created_at": "1970-01-01T00:00:00Z",
    "image_url": "http://example.com",
    "ai_disclosure_level": "not_disclosed",
    "ai_disclosure_label": "string"
  }
]
```

<h3 id="comments-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A List of Comments|Inline|
|404|Not Found|Resource Not Found|None|

<h3 id="comments-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[Comment](#schemacomment)]|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Comment by id

<a id="opIdgetCommentById"></a>

> Code samples

```bash
curl https://dev.to/api/comments/321
```

`GET /api/comments/{id}`

This endpoint allows the client to retrieve a specific comment and all of its nested descendant replies.

### Integration Tip:
- Handy for linking directly to a deep comment thread or loading individual comment replies on demand.

<h3 id="comment-by-id-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|string|true|Comment identifier (the unique alpha-numeric `id_code` of the comment).|

<h3 id="comment-by-id-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A List of the Comments|None|
|404|Not Found|Comment Not Found|None|

<aside class="success">
This operation does not require authentication
</aside>

## Preview a comment

<a id="opIdpreviewComment"></a>

> Code samples

```bash
curl https://dev.to/api/comments/preview \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "body_markdown": "string"
  }'
```

`POST /api/comments/preview`

This endpoint allows the client to preview a comment's rendered HTML from Markdown without saving it.

> Body parameter

```json
{
  "body_markdown": "string"
}
```

<h3 id="preview-a-comment-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|Comment markdown to preview|
|» body_markdown|body|string|false|The comment body in Markdown format|

> Example responses

> 200 Response

```json
{
  "processed_html": "string"
}
```

<h3 id="preview-a-comment-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Rendered Comment Preview|Inline|
|401|Unauthorized|Unauthorized|None|
|422|Unprocessable Entity|Unprocessable Entity|None|

<h3 id="preview-a-comment-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|processed_html|string|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

<h1 id="forem-api-v1-concepts">concepts</h1>

## Retrieve all accessible concepts

> Code samples

```bash
curl https://dev.to/api/concepts \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/concepts`

Retrieve all accessible concepts in the system.

### Concepts Overview:
- Concepts are semantic tags generated automatically by analyzing article text using ML embeddings (`gemini-embedding-2`), rather than explicit user tags.
- Primarily used for advanced semantic categorization, automated feeds, and interest mapping.

<h3 id="retrieve-all-accessible-concepts-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|page|query|integer|false|Pagination page index.|
|per_page|query|integer|false|Number of items to return per page.|
|days|query|integer|false|Number of days of activity to aggregate for computing the concept popularity/trend score (default is 7 days).|

> Example responses

> 200 Response

```json
[
  {
    "id": 0,
    "name": "string",
    "slug": "string",
    "description": "string",
    "parent_id": 0,
    "score": 0,
    "similarity_threshold": 0,
    "created_at": "1970-01-01T00:00:00Z",
    "updated_at": "1970-01-01T00:00:00Z",
    "daily_metrics": [
      {
        "date": "1970-01-01",
        "articles_count": 0,
        "comments_count": 0,
        "page_views": 0,
        "reactions_count": 0,
        "popularity_score": 0
      }
    ],
    "top_articles": [
      {
        "id": 0,
        "title": "string",
        "slug": "string",
        "score": 0,
        "published_at": "1970-01-01T00:00:00Z"
      }
    ]
  }
]
```

<h3 id="retrieve-all-accessible-concepts-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|Inline|
|401|Unauthorized|unauthorized|None|

<h3 id="retrieve-all-accessible-concepts-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[Concept](#schemaconcept)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Retrieve details of a concept

> Code samples

```bash
curl https://dev.to/api/concepts/0 \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/concepts/{id}`

Retrieve details, settings, and popularity metrics of a single concept by ID.

### Integration Tip:
- Includes the semantic description, similarity thresholds, parent concept mappings, and scores.

<h3 id="retrieve-details-of-a-concept-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer|true|Unique concept numerical ID.|
|days|query|integer|false|Number of days of activity to aggregate for the concept popularity/trend score.|

> Example responses

> 200 Response

```json
{
  "id": 0,
  "name": "string",
  "slug": "string",
  "description": "string",
  "parent_id": 0,
  "score": 0,
  "similarity_threshold": 0,
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z",
  "daily_metrics": [
    {
      "date": "1970-01-01",
      "articles_count": 0,
      "comments_count": 0,
      "page_views": 0,
      "reactions_count": 0,
      "popularity_score": 0
    }
  ],
  "top_articles": [
    {
      "id": 0,
      "title": "string",
      "slug": "string",
      "score": 0,
      "published_at": "1970-01-01T00:00:00Z"
    }
  ]
}
```

<h3 id="retrieve-details-of-a-concept-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|[Concept](#schemaconcept)|
|401|Unauthorized|unauthorized|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Update a concept's metadata

> Code samples

```bash
curl https://dev.to/api/concepts/0 \
  -X PATCH \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "concept": {
      "score": 0,
      "description": "string",
      "similarity_threshold": 0
    }
  }'
```

`PATCH /api/concepts/{id}`

Update concept metadata such as description, similarity threshold, and custom score.

### Parameter Guidelines:
- **similarity_threshold**: Cosine distance threshold (range 0.0 to 1.0) determining how closely an article's embedding must align with the concept's anchor embedding to be classified under it.

> Body parameter

```json
{
  "concept": {
    "score": 0,
    "description": "string",
    "similarity_threshold": 0
  }
}
```

<h3 id="update-a-concepts-metadata-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer|true|Unique concept numerical ID.|
|body|body|object|false|none|
|» concept|body|object|false|none|
|» » score|body|number|false|none|
|» » description|body|string|false|none|
|» » similarity_threshold|body|number|false|none|

> Example responses

> 200 Response

```json
{
  "id": 0,
  "name": "string",
  "slug": "string",
  "description": "string",
  "parent_id": 0,
  "score": 0,
  "similarity_threshold": 0,
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z",
  "daily_metrics": [
    {
      "date": "1970-01-01",
      "articles_count": 0,
      "comments_count": 0,
      "page_views": 0,
      "reactions_count": 0,
      "popularity_score": 0
    }
  ],
  "top_articles": [
    {
      "id": 0,
      "title": "string",
      "slug": "string",
      "score": 0,
      "published_at": "1970-01-01T00:00:00Z"
    }
  ]
}
```

<h3 id="update-a-concepts-metadata-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|[Concept](#schemaconcept)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Retrieve articles mapped to a concept

> Code samples

```bash
curl https://dev.to/api/concepts/0/articles \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/concepts/{id}/articles`

Retrieve articles classified under this concept.

### Parameter Guidelines:
- **sort**: Set to `score` to sort articles by article popularity score descending. If omitted or set to any other value, sorting defaults to cosine similarity (closest first) secondary sorted by article score.

<h3 id="retrieve-articles-mapped-to-a-concept-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer|true|Unique concept numerical ID.|
|sort|query|string|false|Sorting criteria: `score` or default.|
|page|query|integer|false|Pagination page index.|
|per_page|query|integer|false|Number of items to return per page.|

> Example responses

> 200 Response

```json
[
  {
    "type_of": "string",
    "id": 0,
    "title": "string",
    "description": "string",
    "cover_image": "http://example.com",
    "readable_publish_date": "string",
    "social_image": "http://example.com",
    "tag_list": [
      "string"
    ],
    "tags": "string",
    "slug": "string",
    "path": "string",
    "url": "http://example.com",
    "canonical_url": "http://example.com",
    "positive_reactions_count": 0,
    "public_reactions_count": 0,
    "created_at": "1970-01-01T00:00:00Z",
    "edited_at": "1970-01-01T00:00:00Z",
    "crossposted_at": "1970-01-01T00:00:00Z",
    "published_at": "1970-01-01T00:00:00Z",
    "last_comment_at": "1970-01-01T00:00:00Z",
    "published_timestamp": "1970-01-01T00:00:00Z",
    "reading_time_minutes": 0,
    "ai_disclosure_level": "not_disclosed",
    "ai_disclosure_label": "string",
    "user": {
      "name": "string",
      "username": "string",
      "twitter_username": "string",
      "github_username": "string",
      "website_url": "http://example.com",
      "profile_image": "string",
      "profile_image_90": "string"
    },
    "flare_tag": {
      "name": "string",
      "bg_color_hex": "string",
      "text_color_hex": "string"
    },
    "organization": {
      "name": "string",
      "username": "string",
      "slug": "string",
      "profile_image": "http://example.com",
      "profile_image_90": "http://example.com"
    }
  }
]
```

<h3 id="retrieve-articles-mapped-to-a-concept-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|Inline|

<h3 id="retrieve-articles-mapped-to-a-concept-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[ArticleIndex](#schemaarticleindex)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Retrieve all concepts (Admin)

> Code samples

```bash
curl https://dev.to/api/admin/concepts \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/admin/concepts`

Retrieve all concepts in the system including system and draft concepts. Admin credentials required.

<h3 id="retrieve-all-concepts-admin-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|page|query|integer|false|none|
|per_page|query|integer|false|none|

> Example responses

> 200 Response

```json
[
  {
    "id": 0,
    "name": "string",
    "slug": "string",
    "description": "string",
    "parent_id": 0,
    "score": 0,
    "similarity_threshold": 0,
    "created_at": "1970-01-01T00:00:00Z",
    "updated_at": "1970-01-01T00:00:00Z",
    "daily_metrics": [
      {
        "date": "1970-01-01",
        "articles_count": 0,
        "comments_count": 0,
        "page_views": 0,
        "reactions_count": 0,
        "popularity_score": 0
      }
    ],
    "top_articles": [
      {
        "id": 0,
        "title": "string",
        "slug": "string",
        "score": 0,
        "published_at": "1970-01-01T00:00:00Z"
      }
    ]
  }
]
```

<h3 id="retrieve-all-concepts-admin-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|Inline|

<h3 id="retrieve-all-concepts-admin-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[Concept](#schemaconcept)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Create a concept (Admin)

> Code samples

```bash
curl https://dev.to/api/admin/concepts \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "concept": {
      "name": "string",
      "description": "string",
      "parent_id": 0,
      "similarity_threshold": 0,
      "score": 0
    }
  }'
```

`POST /api/admin/concepts`

Create a new Concept.

### Parameters:
- **name**: Human readable label for the concept.
- **description**: Detailed semantic definition used to generate the anchor embedding.
- **similarity_threshold**: Target similarity threshold for categorizing articles under this concept.
- **parent_id**: ID of parent concept, if establishing a hierarchy.

> Body parameter

```json
{
  "concept": {
    "name": "string",
    "description": "string",
    "parent_id": 0,
    "similarity_threshold": 0,
    "score": 0
  }
}
```

<h3 id="create-a-concept-admin-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» concept|body|object|false|none|
|» » name|body|string|true|none|
|» » description|body|string|false|none|
|» » parent_id|body|integer \| null|false|none|
|» » similarity_threshold|body|number|false|none|
|» » score|body|number|false|none|

> Example responses

> 201 Response

```json
{
  "id": 0,
  "name": "string",
  "slug": "string",
  "description": "string",
  "parent_id": 0,
  "score": 0,
  "similarity_threshold": 0,
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z",
  "daily_metrics": [
    {
      "date": "1970-01-01",
      "articles_count": 0,
      "comments_count": 0,
      "page_views": 0,
      "reactions_count": 0,
      "popularity_score": 0
    }
  ],
  "top_articles": [
    {
      "id": 0,
      "title": "string",
      "slug": "string",
      "score": 0,
      "published_at": "1970-01-01T00:00:00Z"
    }
  ]
}
```

<h3 id="create-a-concept-admin-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|created|[Concept](#schemaconcept)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Retrieve concept detail (Admin)

> Code samples

```bash
curl https://dev.to/api/admin/concepts/0 \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/admin/concepts/{id}`

Retrieve full details of a specific concept by ID. Admin credentials required.

<h3 id="retrieve-concept-detail-admin-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer|true|none|

> Example responses

> 200 Response

```json
{
  "id": 0,
  "name": "string",
  "slug": "string",
  "description": "string",
  "parent_id": 0,
  "score": 0,
  "similarity_threshold": 0,
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z",
  "daily_metrics": [
    {
      "date": "1970-01-01",
      "articles_count": 0,
      "comments_count": 0,
      "page_views": 0,
      "reactions_count": 0,
      "popularity_score": 0
    }
  ],
  "top_articles": [
    {
      "id": 0,
      "title": "string",
      "slug": "string",
      "score": 0,
      "published_at": "1970-01-01T00:00:00Z"
    }
  ]
}
```

<h3 id="retrieve-concept-detail-admin-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|[Concept](#schemaconcept)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Delete a concept (Admin)

> Code samples

```bash
curl https://dev.to/api/admin/concepts/0 \
  -X DELETE \
  -H "api-key: ${API_KEY}"
```

`DELETE /api/admin/concepts/{id}`

Permanently delete a concept by ID. Admin credentials required.

<h3 id="delete-a-concept-admin-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer|true|none|

<h3 id="delete-a-concept-admin-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|no content|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Update a concept (Admin)

> Code samples

```bash
curl https://dev.to/api/admin/concepts/0 \
  -X PATCH \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "concept": {
      "name": "string",
      "description": "string",
      "parent_id": 0,
      "similarity_threshold": 0,
      "score": 0
    }
  }'
```

`PATCH /api/admin/concepts/{id}`

Update concept properties. Admin credentials required.

> Body parameter

```json
{
  "concept": {
    "name": "string",
    "description": "string",
    "parent_id": 0,
    "similarity_threshold": 0,
    "score": 0
  }
}
```

<h3 id="update-a-concept-admin-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer|true|none|
|body|body|object|false|none|
|» concept|body|object|false|none|
|» » name|body|string|false|none|
|» » description|body|string|false|none|
|» » parent_id|body|integer \| null|false|none|
|» » similarity_threshold|body|number|false|none|
|» » score|body|number|false|none|

> Example responses

> 200 Response

```json
{
  "id": 0,
  "name": "string",
  "slug": "string",
  "description": "string",
  "parent_id": 0,
  "score": 0,
  "similarity_threshold": 0,
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z",
  "daily_metrics": [
    {
      "date": "1970-01-01",
      "articles_count": 0,
      "comments_count": 0,
      "page_views": 0,
      "reactions_count": 0,
      "popularity_score": 0
    }
  ],
  "top_articles": [
    {
      "id": 0,
      "title": "string",
      "slug": "string",
      "score": 0,
      "published_at": "1970-01-01T00:00:00Z"
    }
  ]
}
```

<h3 id="update-a-concept-admin-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|[Concept](#schemaconcept)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Trigger concept lookback backfill (Admin)

> Code samples

```bash
curl https://dev.to/api/admin/concepts/0/trigger_lookback \
  -X POST \
  -H 'Content-Type: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "days": 0
  }'
```

`POST /api/admin/concepts/{id}/trigger_lookback`

Trigger a background backfill worker to scan historical articles published in the last `N` days and evaluate them against this concept.

> Body parameter

```json
{
  "days": 0
}
```

<h3 id="trigger-concept-lookback-backfill-admin-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer|true|none|
|body|body|object|false|none|
|» days|body|integer|true|none|

<h3 id="trigger-concept-lookback-backfill-admin-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Perform a semantic fuzzy search on concepts

> Code samples

```bash
curl 'https://dev.to/api/concepts/search?q=string' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/concepts/search`

Allows authenticated clients to search concepts using Forem's semantic embeddings database.

<h3 id="perform-a-semantic-fuzzy-search-on-concepts-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|q|query|string|true|The search query term to match semantically.|
|per_page|query|integer|false|Limit of concepts returned (default 10, max 50).|
|threshold|query|number|false|Optional cosine distance threshold (between 0.0 and 2.0) to filter results.|

> Example responses

> 200 Response

```json
[
  {
    "id": 0,
    "name": "string",
    "slug": "string",
    "description": "string",
    "parent_id": 0,
    "score": 0,
    "similarity_threshold": 0,
    "created_at": "string",
    "updated_at": "string",
    "distance": 0,
    "similarity": 0
  }
]
```

<h3 id="perform-a-semantic-fuzzy-search-on-concepts-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|Inline|
|400|Bad Request|bad request|None|
|401|Unauthorized|unauthorized|None|

<h3 id="perform-a-semantic-fuzzy-search-on-concepts-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[object]|false|none|none|
|» id|integer|false|none|none|
|» name|string|false|none|none|
|» slug|string|false|none|none|
|» description|string \| null|false|none|none|
|» parent_id|integer \| null|false|none|none|
|» score|number|false|none|none|
|» similarity_threshold|number \| null|false|none|none|
|» created_at|string|false|none|none|
|» updated_at|string|false|none|none|
|» distance|number|false|none|none|
|» similarity|number|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

<h1 id="forem-api-v1-events">events</h1>

## Retrieve events

<a id="opIdgetEvents"></a>

> Code samples

```bash
curl https://dev.to/api/events \
  -H 'Accept: application/json'
```

`GET /api/events`

Retrieve a list of events on the platform.

### Query Parameters:
- **type_of**: Filter events by their type (`live_stream`, `takeover`, `other`, `challenge`, `meetup`, `conference`).
- **scope**: Set to `top_level` to exclude sub-events that belong to a parent event.
- **members**: Set to `true` to expand `parent_events`, `sub_events`, and `schedule` metadata inline.
- **parent_event_id**: Filter to sub-events belonging to a specific parent event ID.
- **child_event_id**: Filter to parent events containing a specific child event ID.

<h3 id="retrieve-events-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|type_of|query|string|false|Filter events by type.|
|scope|query|string|false|Set to `top_level` to return only root events.|
|members|query|boolean|false|Set to `true` to expand `sub_events`, `parent_events`, and `schedule`.|
|parent_event_id|query|integer|false|Filter to sub-events belonging to the given parent event ID.|
|child_event_id|query|integer|false|Filter to parent events containing the given sub-event ID.|

#### Enumerated Values

|Parameter|Value|
|---|---|
|type_of|live_stream|
|type_of|takeover|
|type_of|other|
|type_of|challenge|
|type_of|meetup|
|type_of|conference|
|scope|top_level|

> Example responses

> 200 Response

```json
[
  {
    "id": 0,
    "title": "string",
    "event_name_slug": "string",
    "event_variation_slug": "string",
    "description": "string",
    "full_details": "string",
    "type_of": "live_stream",
    "start_time": "1970-01-01T00:00:00Z",
    "end_time": "1970-01-01T00:00:00Z",
    "published": true,
    "elevated": true,
    "priority_elevation": true,
    "allow_articles": true,
    "primary_stream_url": "string",
    "bg_color_hex": "string",
    "banner_image_url": "string",
    "social_image_url": "string",
    "broadcast_config": "no_broadcast",
    "broadcast_ended_at": "1970-01-01T00:00:00Z",
    "user_id": 0,
    "organization_id": 0,
    "page_id": 0,
    "data": {},
    "tags_array": [
      "string"
    ],
    "cached_tag_list": "string",
    "parent_event_ids": [
      0
    ],
    "sub_event_ids": [
      0
    ],
    "parent_events": [
      {
        "id": 0,
        "membership_id": 0,
        "title": "string",
        "event_name_slug": "string",
        "event_variation_slug": "string",
        "path": "string",
        "description": "string",
        "type_of": "live_stream",
        "start_time": "1970-01-01T00:00:00Z",
        "end_time": "1970-01-01T00:00:00Z",
        "published": true,
        "primary_stream_url": "string",
        "bg_color_hex": "string",
        "cover_image_url": "string",
        "banner_image_url": "string",
        "status": "live",
        "position": 0,
        "role": "string",
        "featured": true
      }
    ],
    "sub_events": [
      {
        "id": 0,
        "membership_id": 0,
        "title": "string",
        "event_name_slug": "string",
        "event_variation_slug": "string",
        "path": "string",
        "description": "string",
        "type_of": "live_stream",
        "start_time": "1970-01-01T00:00:00Z",
        "end_time": "1970-01-01T00:00:00Z",
        "published": true,
        "primary_stream_url": "string",
        "bg_color_hex": "string",
        "cover_image_url": "string",
        "banner_image_url": "string",
        "status": "live",
        "position": 0,
        "role": "string",
        "featured": true
      }
    ],
    "schedule": {
      "hero_state": "live",
      "hero_sub_event": {
        "id": 0,
        "membership_id": 0,
        "title": "string",
        "event_name_slug": "string",
        "event_variation_slug": "string",
        "path": "string",
        "description": "string",
        "type_of": "live_stream",
        "start_time": "1970-01-01T00:00:00Z",
        "end_time": "1970-01-01T00:00:00Z",
        "published": true,
        "primary_stream_url": "string",
        "bg_color_hex": "string",
        "cover_image_url": "string",
        "banner_image_url": "string",
        "status": "live",
        "position": 0,
        "role": "string",
        "featured": true
      },
      "live_count": 0,
      "upcoming_count": 0,
      "past_count": 0,
      "total_count": 0
    },
    "created_at": "1970-01-01T00:00:00Z",
    "updated_at": "1970-01-01T00:00:00Z"
  }
]
```

<h3 id="retrieve-events-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A list of events|Inline|

<h3 id="retrieve-events-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[Event](#schemaevent)]|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Create an event

<a id="opIdcreateEvent"></a>

> Code samples

```bash
curl https://dev.to/api/events \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "event": {
      "title": "string",
      "event_name_slug": "string",
      "event_variation_slug": "string",
      "description": "string",
      "body_markdown": "string",
      "full_details": "string",
      "primary_stream_url": "string",
      "published": false,
      "elevated": false,
      "priority_elevation": false,
      "allow_articles": false,
      "bg_color_hex": "string",
      "start_time": "1970-01-01T00:00:00Z",
      "end_time": "1970-01-01T00:00:00Z",
      "type_of": "live_stream",
      "organization_id": 0,
      "cover_image": "string",
      "banner_image": "string",
      "tag_list": "string",
      "parent_event_ids": [
        0
      ],
      "sub_event_ids": [
        0
      ],
      "sub_event_memberships": [
        {
          "child_event_id": 0,
          "position": 0,
          "role": "string",
          "featured": true
        }
      ],
      "data": {}
    }
  }'
```

`POST /api/events`

Create a new event. Requires administrator privileges.
Optionally pass `parent_event_ids`, `sub_event_ids`, or `sub_event_memberships` to link hierarchy relationships atomically.

Successful writes log `api_event_create` with the actor and target ids in the admin API audit log.

> Body parameter

```json
{
  "event": {
    "title": "string",
    "event_name_slug": "string",
    "event_variation_slug": "string",
    "description": "string",
    "body_markdown": "string",
    "full_details": "string",
    "primary_stream_url": "string",
    "published": false,
    "elevated": false,
    "priority_elevation": false,
    "allow_articles": false,
    "bg_color_hex": "string",
    "start_time": "1970-01-01T00:00:00Z",
    "end_time": "1970-01-01T00:00:00Z",
    "type_of": "live_stream",
    "organization_id": 0,
    "cover_image": "string",
    "banner_image": "string",
    "tag_list": "string",
    "parent_event_ids": [
      0
    ],
    "sub_event_ids": [
      0
    ],
    "sub_event_memberships": [
      {
        "child_event_id": 0,
        "position": 0,
        "role": "string",
        "featured": true
      }
    ],
    "data": {}
  }
}
```

<h3 id="create-an-event-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[EventInput](#schemaeventinput)|false|Event parameters to create.|
|» event|body|object|true|none|
|» » title|body|string|true|none|
|» » event_name_slug|body|string|true|none|
|» » event_variation_slug|body|string|true|none|
|» » description|body|string \| null|false|none|
|» » body_markdown|body|string \| null|false|none|
|» » full_details|body|string \| null|false|Full text dump of all event details.|
|» » primary_stream_url|body|string \| null|false|none|
|» » published|body|boolean|false|none|
|» » elevated|body|boolean|false|none|
|» » priority_elevation|body|boolean|false|Prioritize this event first (chronologically) in the elevated homepage sidebar section. Setting this to true also marks the event as elevated.|
|» » allow_articles|body|boolean|false|none|
|» » bg_color_hex|body|string \| null|false|none|
|» » start_time|body|string(date-time)|true|none|
|» » end_time|body|string(date-time)|true|none|
|» » type_of|body|string|false|none|
|» » organization_id|body|integer \| null|false|none|
|» » cover_image|body|string(binary) \| null|false|Social sharing (og:image) and event card image upload (1200x630, 1.91:1; multipart/form-data).|
|» » banner_image|body|string(binary) \| null|false|Wide page banner image upload (1600x320, 5:1; multipart/form-data).|
|» » tag_list|body|string \| null|false|none|
|» » parent_event_ids|body|[integer(int64)]|false|none|
|» » sub_event_ids|body|[integer(int64)]|false|none|
|» » sub_event_memberships|body|[object]|false|none|
|» » » child_event_id|body|integer(int64)|true|none|
|» » » position|body|integer|false|none|
|» » » role|body|string \| null|false|none|
|» » » featured|body|boolean|false|none|
|» » data|body|object \| null|false|none|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» » type_of|live_stream|
|» » type_of|takeover|
|» » type_of|other|
|» » type_of|challenge|
|» » type_of|meetup|
|» » type_of|conference|

> Example responses

> 201 Response

```json
{
  "id": 0,
  "title": "string",
  "event_name_slug": "string",
  "event_variation_slug": "string",
  "description": "string",
  "full_details": "string",
  "type_of": "live_stream",
  "start_time": "1970-01-01T00:00:00Z",
  "end_time": "1970-01-01T00:00:00Z",
  "published": true,
  "elevated": true,
  "priority_elevation": true,
  "allow_articles": true,
  "primary_stream_url": "string",
  "bg_color_hex": "string",
  "banner_image_url": "string",
  "social_image_url": "string",
  "broadcast_config": "no_broadcast",
  "broadcast_ended_at": "1970-01-01T00:00:00Z",
  "user_id": 0,
  "organization_id": 0,
  "page_id": 0,
  "data": {},
  "tags_array": [
    "string"
  ],
  "cached_tag_list": "string",
  "parent_event_ids": [
    0
  ],
  "sub_event_ids": [
    0
  ],
  "parent_events": [
    {
      "id": 0,
      "membership_id": 0,
      "title": "string",
      "event_name_slug": "string",
      "event_variation_slug": "string",
      "path": "string",
      "description": "string",
      "type_of": "live_stream",
      "start_time": "1970-01-01T00:00:00Z",
      "end_time": "1970-01-01T00:00:00Z",
      "published": true,
      "primary_stream_url": "string",
      "bg_color_hex": "string",
      "cover_image_url": "string",
      "banner_image_url": "string",
      "status": "live",
      "position": 0,
      "role": "string",
      "featured": true
    }
  ],
  "sub_events": [
    {
      "id": 0,
      "membership_id": 0,
      "title": "string",
      "event_name_slug": "string",
      "event_variation_slug": "string",
      "path": "string",
      "description": "string",
      "type_of": "live_stream",
      "start_time": "1970-01-01T00:00:00Z",
      "end_time": "1970-01-01T00:00:00Z",
      "published": true,
      "primary_stream_url": "string",
      "bg_color_hex": "string",
      "cover_image_url": "string",
      "banner_image_url": "string",
      "status": "live",
      "position": 0,
      "role": "string",
      "featured": true
    }
  ],
  "schedule": {
    "hero_state": "live",
    "hero_sub_event": {
      "id": 0,
      "membership_id": 0,
      "title": "string",
      "event_name_slug": "string",
      "event_variation_slug": "string",
      "path": "string",
      "description": "string",
      "type_of": "live_stream",
      "start_time": "1970-01-01T00:00:00Z",
      "end_time": "1970-01-01T00:00:00Z",
      "published": true,
      "primary_stream_url": "string",
      "bg_color_hex": "string",
      "cover_image_url": "string",
      "banner_image_url": "string",
      "status": "live",
      "position": 0,
      "role": "string",
      "featured": true
    },
    "live_count": 0,
    "upcoming_count": 0,
    "past_count": 0,
    "total_count": 0
  },
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z"
}
```

<h3 id="create-an-event-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Event created|[Event](#schemaevent)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Retrieve an event

<a id="opIdgetEventById"></a>

> Code samples

```bash
curl https://dev.to/api/events/0 \
  -H 'Accept: application/json'
```

`GET /api/events/{id}`

Retrieve a single event by ID with visible `parent_events`, `sub_events`, and `schedule`.

<h3 id="retrieve-an-event-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer|true|ID of the event.|

> Example responses

> 200 Response

```json
{
  "id": 0,
  "title": "string",
  "event_name_slug": "string",
  "event_variation_slug": "string",
  "description": "string",
  "full_details": "string",
  "type_of": "live_stream",
  "start_time": "1970-01-01T00:00:00Z",
  "end_time": "1970-01-01T00:00:00Z",
  "published": true,
  "elevated": true,
  "priority_elevation": true,
  "allow_articles": true,
  "primary_stream_url": "string",
  "bg_color_hex": "string",
  "banner_image_url": "string",
  "social_image_url": "string",
  "broadcast_config": "no_broadcast",
  "broadcast_ended_at": "1970-01-01T00:00:00Z",
  "user_id": 0,
  "organization_id": 0,
  "page_id": 0,
  "data": {},
  "tags_array": [
    "string"
  ],
  "cached_tag_list": "string",
  "parent_event_ids": [
    0
  ],
  "sub_event_ids": [
    0
  ],
  "parent_events": [
    {
      "id": 0,
      "membership_id": 0,
      "title": "string",
      "event_name_slug": "string",
      "event_variation_slug": "string",
      "path": "string",
      "description": "string",
      "type_of": "live_stream",
      "start_time": "1970-01-01T00:00:00Z",
      "end_time": "1970-01-01T00:00:00Z",
      "published": true,
      "primary_stream_url": "string",
      "bg_color_hex": "string",
      "cover_image_url": "string",
      "banner_image_url": "string",
      "status": "live",
      "position": 0,
      "role": "string",
      "featured": true
    }
  ],
  "sub_events": [
    {
      "id": 0,
      "membership_id": 0,
      "title": "string",
      "event_name_slug": "string",
      "event_variation_slug": "string",
      "path": "string",
      "description": "string",
      "type_of": "live_stream",
      "start_time": "1970-01-01T00:00:00Z",
      "end_time": "1970-01-01T00:00:00Z",
      "published": true,
      "primary_stream_url": "string",
      "bg_color_hex": "string",
      "cover_image_url": "string",
      "banner_image_url": "string",
      "status": "live",
      "position": 0,
      "role": "string",
      "featured": true
    }
  ],
  "schedule": {
    "hero_state": "live",
    "hero_sub_event": {
      "id": 0,
      "membership_id": 0,
      "title": "string",
      "event_name_slug": "string",
      "event_variation_slug": "string",
      "path": "string",
      "description": "string",
      "type_of": "live_stream",
      "start_time": "1970-01-01T00:00:00Z",
      "end_time": "1970-01-01T00:00:00Z",
      "published": true,
      "primary_stream_url": "string",
      "bg_color_hex": "string",
      "cover_image_url": "string",
      "banner_image_url": "string",
      "status": "live",
      "position": 0,
      "role": "string",
      "featured": true
    },
    "live_count": 0,
    "upcoming_count": 0,
    "past_count": 0,
    "total_count": 0
  },
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z"
}
```

<h3 id="retrieve-an-event-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|The requested event|[Event](#schemaevent)|

<aside class="success">
This operation does not require authentication
</aside>

## Delete an event

<a id="opIddeleteEvent"></a>

> Code samples

```bash
curl https://dev.to/api/events/0 \
  -X DELETE \
  -H "api-key: ${API_KEY}"
```

`DELETE /api/events/{id}`

Delete an event. Requires administrator privileges.

Successful writes log `api_event_destroy` with the actor and target ids in the admin API audit log.

<h3 id="delete-an-event-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer|true|ID of the event to delete.|

<h3 id="delete-an-event-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|Event deleted|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Update an event

<a id="opIdupdateEvent"></a>

> Code samples

```bash
curl https://dev.to/api/events/0 \
  -X PATCH \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "event": {
      "title": "string",
      "event_name_slug": "string",
      "event_variation_slug": "string",
      "description": "string",
      "body_markdown": "string",
      "full_details": "string",
      "primary_stream_url": "string",
      "published": false,
      "elevated": false,
      "priority_elevation": false,
      "allow_articles": false,
      "bg_color_hex": "string",
      "start_time": "1970-01-01T00:00:00Z",
      "end_time": "1970-01-01T00:00:00Z",
      "type_of": "live_stream",
      "organization_id": 0,
      "cover_image": "string",
      "banner_image": "string",
      "tag_list": "string",
      "parent_event_ids": [
        0
      ],
      "sub_event_ids": [
        0
      ],
      "sub_event_memberships": [
        {
          "child_event_id": 0,
          "position": 0,
          "role": "string",
          "featured": true
        }
      ],
      "data": {}
    }
  }'
```

`PATCH /api/events/{id}`

Update an existing event. Requires administrator privileges.
Optionally pass `parent_event_ids`, `sub_event_ids`, or `sub_event_memberships` to synchronize hierarchy relationships atomically.

Successful writes log `api_event_update` with the actor and target ids in the admin API audit log.

> Body parameter

```json
{
  "event": {
    "title": "string",
    "event_name_slug": "string",
    "event_variation_slug": "string",
    "description": "string",
    "body_markdown": "string",
    "full_details": "string",
    "primary_stream_url": "string",
    "published": false,
    "elevated": false,
    "priority_elevation": false,
    "allow_articles": false,
    "bg_color_hex": "string",
    "start_time": "1970-01-01T00:00:00Z",
    "end_time": "1970-01-01T00:00:00Z",
    "type_of": "live_stream",
    "organization_id": 0,
    "cover_image": "string",
    "banner_image": "string",
    "tag_list": "string",
    "parent_event_ids": [
      0
    ],
    "sub_event_ids": [
      0
    ],
    "sub_event_memberships": [
      {
        "child_event_id": 0,
        "position": 0,
        "role": "string",
        "featured": true
      }
    ],
    "data": {}
  }
}
```

<h3 id="update-an-event-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer|true|ID of the event to update.|
|body|body|[EventInput](#schemaeventinput)|false|Event parameters to update.|
|» event|body|object|true|none|
|» » title|body|string|true|none|
|» » event_name_slug|body|string|true|none|
|» » event_variation_slug|body|string|true|none|
|» » description|body|string \| null|false|none|
|» » body_markdown|body|string \| null|false|none|
|» » full_details|body|string \| null|false|Full text dump of all event details.|
|» » primary_stream_url|body|string \| null|false|none|
|» » published|body|boolean|false|none|
|» » elevated|body|boolean|false|none|
|» » priority_elevation|body|boolean|false|Prioritize this event first (chronologically) in the elevated homepage sidebar section. Setting this to true also marks the event as elevated.|
|» » allow_articles|body|boolean|false|none|
|» » bg_color_hex|body|string \| null|false|none|
|» » start_time|body|string(date-time)|true|none|
|» » end_time|body|string(date-time)|true|none|
|» » type_of|body|string|false|none|
|» » organization_id|body|integer \| null|false|none|
|» » cover_image|body|string(binary) \| null|false|Social sharing (og:image) and event card image upload (1200x630, 1.91:1; multipart/form-data).|
|» » banner_image|body|string(binary) \| null|false|Wide page banner image upload (1600x320, 5:1; multipart/form-data).|
|» » tag_list|body|string \| null|false|none|
|» » parent_event_ids|body|[integer(int64)]|false|none|
|» » sub_event_ids|body|[integer(int64)]|false|none|
|» » sub_event_memberships|body|[object]|false|none|
|» » » child_event_id|body|integer(int64)|true|none|
|» » » position|body|integer|false|none|
|» » » role|body|string \| null|false|none|
|» » » featured|body|boolean|false|none|
|» » data|body|object \| null|false|none|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» » type_of|live_stream|
|» » type_of|takeover|
|» » type_of|other|
|» » type_of|challenge|
|» » type_of|meetup|
|» » type_of|conference|

> Example responses

> 200 Response

```json
{
  "id": 0,
  "title": "string",
  "event_name_slug": "string",
  "event_variation_slug": "string",
  "description": "string",
  "full_details": "string",
  "type_of": "live_stream",
  "start_time": "1970-01-01T00:00:00Z",
  "end_time": "1970-01-01T00:00:00Z",
  "published": true,
  "elevated": true,
  "priority_elevation": true,
  "allow_articles": true,
  "primary_stream_url": "string",
  "bg_color_hex": "string",
  "banner_image_url": "string",
  "social_image_url": "string",
  "broadcast_config": "no_broadcast",
  "broadcast_ended_at": "1970-01-01T00:00:00Z",
  "user_id": 0,
  "organization_id": 0,
  "page_id": 0,
  "data": {},
  "tags_array": [
    "string"
  ],
  "cached_tag_list": "string",
  "parent_event_ids": [
    0
  ],
  "sub_event_ids": [
    0
  ],
  "parent_events": [
    {
      "id": 0,
      "membership_id": 0,
      "title": "string",
      "event_name_slug": "string",
      "event_variation_slug": "string",
      "path": "string",
      "description": "string",
      "type_of": "live_stream",
      "start_time": "1970-01-01T00:00:00Z",
      "end_time": "1970-01-01T00:00:00Z",
      "published": true,
      "primary_stream_url": "string",
      "bg_color_hex": "string",
      "cover_image_url": "string",
      "banner_image_url": "string",
      "status": "live",
      "position": 0,
      "role": "string",
      "featured": true
    }
  ],
  "sub_events": [
    {
      "id": 0,
      "membership_id": 0,
      "title": "string",
      "event_name_slug": "string",
      "event_variation_slug": "string",
      "path": "string",
      "description": "string",
      "type_of": "live_stream",
      "start_time": "1970-01-01T00:00:00Z",
      "end_time": "1970-01-01T00:00:00Z",
      "published": true,
      "primary_stream_url": "string",
      "bg_color_hex": "string",
      "cover_image_url": "string",
      "banner_image_url": "string",
      "status": "live",
      "position": 0,
      "role": "string",
      "featured": true
    }
  ],
  "schedule": {
    "hero_state": "live",
    "hero_sub_event": {
      "id": 0,
      "membership_id": 0,
      "title": "string",
      "event_name_slug": "string",
      "event_variation_slug": "string",
      "path": "string",
      "description": "string",
      "type_of": "live_stream",
      "start_time": "1970-01-01T00:00:00Z",
      "end_time": "1970-01-01T00:00:00Z",
      "published": true,
      "primary_stream_url": "string",
      "bg_color_hex": "string",
      "cover_image_url": "string",
      "banner_image_url": "string",
      "status": "live",
      "position": 0,
      "role": "string",
      "featured": true
    },
    "live_count": 0,
    "upcoming_count": 0,
    "past_count": 0,
    "total_count": 0
  },
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z"
}
```

<h3 id="update-an-event-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Event updated|[Event](#schemaevent)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Retrieve event hierarchy memberships and schedule

<a id="opIdgetEventMemberships"></a>

> Code samples

```bash
curl https://dev.to/api/events/0/memberships \
  -H 'Accept: application/json'
```

`GET /api/events/{event_id}/memberships`

Retrieve an event's parent events, sub-events, and live/upcoming/past schedule hero resolution.

<h3 id="retrieve-event-hierarchy-memberships-and-schedule-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|event_id|path|integer|true|ID of the event.|

> Example responses

> 200 Response

```json
{
  "event_id": 0,
  "hero_state": "live",
  "hero_sub_event": {
    "id": 0,
    "membership_id": 0,
    "title": "string",
    "event_name_slug": "string",
    "event_variation_slug": "string",
    "path": "string",
    "description": "string",
    "type_of": "live_stream",
    "start_time": "1970-01-01T00:00:00Z",
    "end_time": "1970-01-01T00:00:00Z",
    "published": true,
    "primary_stream_url": "string",
    "bg_color_hex": "string",
    "cover_image_url": "string",
    "banner_image_url": "string",
    "status": "live",
    "position": 0,
    "role": "string",
    "featured": true
  },
  "live_sub_events": [
    {
      "id": 0,
      "membership_id": 0,
      "title": "string",
      "event_name_slug": "string",
      "event_variation_slug": "string",
      "path": "string",
      "description": "string",
      "type_of": "live_stream",
      "start_time": "1970-01-01T00:00:00Z",
      "end_time": "1970-01-01T00:00:00Z",
      "published": true,
      "primary_stream_url": "string",
      "bg_color_hex": "string",
      "cover_image_url": "string",
      "banner_image_url": "string",
      "status": "live",
      "position": 0,
      "role": "string",
      "featured": true
    }
  ],
  "upcoming_sub_events": [
    {
      "id": 0,
      "membership_id": 0,
      "title": "string",
      "event_name_slug": "string",
      "event_variation_slug": "string",
      "path": "string",
      "description": "string",
      "type_of": "live_stream",
      "start_time": "1970-01-01T00:00:00Z",
      "end_time": "1970-01-01T00:00:00Z",
      "published": true,
      "primary_stream_url": "string",
      "bg_color_hex": "string",
      "cover_image_url": "string",
      "banner_image_url": "string",
      "status": "live",
      "position": 0,
      "role": "string",
      "featured": true
    }
  ],
  "past_sub_events": [
    {
      "id": 0,
      "membership_id": 0,
      "title": "string",
      "event_name_slug": "string",
      "event_variation_slug": "string",
      "path": "string",
      "description": "string",
      "type_of": "live_stream",
      "start_time": "1970-01-01T00:00:00Z",
      "end_time": "1970-01-01T00:00:00Z",
      "published": true,
      "primary_stream_url": "string",
      "bg_color_hex": "string",
      "cover_image_url": "string",
      "banner_image_url": "string",
      "status": "live",
      "position": 0,
      "role": "string",
      "featured": true
    }
  ],
  "sub_events": [
    {
      "id": 0,
      "membership_id": 0,
      "title": "string",
      "event_name_slug": "string",
      "event_variation_slug": "string",
      "path": "string",
      "description": "string",
      "type_of": "live_stream",
      "start_time": "1970-01-01T00:00:00Z",
      "end_time": "1970-01-01T00:00:00Z",
      "published": true,
      "primary_stream_url": "string",
      "bg_color_hex": "string",
      "cover_image_url": "string",
      "banner_image_url": "string",
      "status": "live",
      "position": 0,
      "role": "string",
      "featured": true
    }
  ],
  "parent_events": [
    {
      "id": 0,
      "membership_id": 0,
      "title": "string",
      "event_name_slug": "string",
      "event_variation_slug": "string",
      "path": "string",
      "description": "string",
      "type_of": "live_stream",
      "start_time": "1970-01-01T00:00:00Z",
      "end_time": "1970-01-01T00:00:00Z",
      "published": true,
      "primary_stream_url": "string",
      "bg_color_hex": "string",
      "cover_image_url": "string",
      "banner_image_url": "string",
      "status": "live",
      "position": 0,
      "role": "string",
      "featured": true
    }
  ]
}
```

<h3 id="retrieve-event-hierarchy-memberships-and-schedule-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Event hierarchy memberships|[EventMembershipsResponse](#schemaeventmembershipsresponse)|

<aside class="success">
This operation does not require authentication
</aside>

## Attach a sub-event to a parent event

<a id="opIdcreateEventMembership"></a>

> Code samples

```bash
curl https://dev.to/api/events/0/memberships \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "event_membership": {
      "child_event_id": 0,
      "position": 0,
      "role": "string",
      "featured": false
    }
  }'
```

`POST /api/events/{event_id}/memberships`

Attach an existing event as a sub-event of the given parent event. Requires administrator privileges.
Enforces self-reference, duplicate, cycle, and maximum depth safeguards.

Successful writes log `api_event_membership_create` in the admin API audit log.

> Body parameter

```json
{
  "event_membership": {
    "child_event_id": 0,
    "position": 0,
    "role": "string",
    "featured": false
  }
}
```

<h3 id="attach-a-sub-event-to-a-parent-event-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|event_id|path|integer|true|ID of the parent event.|
|body|body|[EventMembershipInput](#schemaeventmembershipinput)|false|Sub-event membership attributes.|
|» event_membership|body|object|true|none|
|» » child_event_id|body|integer(int64)|false|none|
|» » position|body|integer|false|Ordering index within the parent event. On POST, omitting position appends after existing sub-events; on PATCH, omitting position preserves the existing order.|
|» » role|body|string \| null|false|none|
|» » featured|body|boolean|false|none|

> Example responses

> 201 Response

```json
{
  "id": 0,
  "parent_event_id": 0,
  "child_event_id": 0,
  "position": 0,
  "role": "string",
  "featured": true,
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z",
  "child_event": {
    "id": 0,
    "title": "string",
    "event_name_slug": "string",
    "event_variation_slug": "string",
    "path": "string",
    "description": "string",
    "type_of": "live_stream",
    "start_time": "1970-01-01T00:00:00Z",
    "end_time": "1970-01-01T00:00:00Z",
    "published": true,
    "primary_stream_url": "string",
    "bg_color_hex": "string",
    "cover_image_url": "string",
    "banner_image_url": "string",
    "status": "live"
  }
}
```

<h3 id="attach-a-sub-event-to-a-parent-event-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Event membership created|[EventMembership](#schemaeventmembership)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Detach a sub-event from a parent event

<a id="opIddeleteEventMembership"></a>

> Code samples

```bash
curl https://dev.to/api/events/0/memberships/0 \
  -X DELETE \
  -H "api-key: ${API_KEY}"
```

`DELETE /api/events/{event_id}/memberships/{id}`

Remove the membership link between a parent event and a sub-event without deleting either event. Requires administrator privileges.

Successful writes log `api_event_membership_destroy` in the admin API audit log.

<h3 id="detach-a-sub-event-from-a-parent-event-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|event_id|path|integer|true|ID of the parent event.|
|id|path|integer|true|ID of the event membership.|

<h3 id="detach-a-sub-event-from-a-parent-event-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|Event membership deleted|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Update a sub-event membership

<a id="opIdupdateEventMembership"></a>

> Code samples

```bash
curl https://dev.to/api/events/0/memberships/0 \
  -X PATCH \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "event_membership": {
      "child_event_id": 0,
      "position": 0,
      "role": "string",
      "featured": false
    }
  }'
```

`PATCH /api/events/{event_id}/memberships/{id}`

Update ordering, track/role label, or featured flag on a sub-event membership. Requires administrator privileges.

Successful writes log `api_event_membership_update` in the admin API audit log.

> Body parameter

```json
{
  "event_membership": {
    "child_event_id": 0,
    "position": 0,
    "role": "string",
    "featured": false
  }
}
```

<h3 id="update-a-sub-event-membership-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|event_id|path|integer|true|ID of the parent event.|
|id|path|integer|true|ID of the event membership.|
|body|body|[EventMembershipInput](#schemaeventmembershipinput)|false|Updated membership attributes.|
|» event_membership|body|object|true|none|
|» » child_event_id|body|integer(int64)|false|none|
|» » position|body|integer|false|Ordering index within the parent event. On POST, omitting position appends after existing sub-events; on PATCH, omitting position preserves the existing order.|
|» » role|body|string \| null|false|none|
|» » featured|body|boolean|false|none|

> Example responses

> 200 Response

```json
{
  "id": 0,
  "parent_event_id": 0,
  "child_event_id": 0,
  "position": 0,
  "role": "string",
  "featured": true,
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z",
  "child_event": {
    "id": 0,
    "title": "string",
    "event_name_slug": "string",
    "event_variation_slug": "string",
    "path": "string",
    "description": "string",
    "type_of": "live_stream",
    "start_time": "1970-01-01T00:00:00Z",
    "end_time": "1970-01-01T00:00:00Z",
    "published": true,
    "primary_stream_url": "string",
    "bg_color_hex": "string",
    "cover_image_url": "string",
    "banner_image_url": "string",
    "status": "live"
  }
}
```

<h3 id="update-a-sub-event-membership-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Event membership updated|[EventMembership](#schemaeventmembership)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

<h1 id="forem-api-v1-feedbackmessages">feedback_messages</h1>

## Update a feedback message's status (Admin)

> Code samples

```bash
curl https://dev.to/api/feedback_messages/0 \
  -X PATCH \
  -H 'Content-Type: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "feedback_message": {
      "status": "string"
    }
  }'
```

`PATCH /api/feedback_messages/{id}`

Update the status of a user feedback message or report.

### Feedback Messages Overview:
- Feedback messages are submitted by users via support forms or content abuse reporting modals.
- Requires Administrator privileges.
- Used to track moderation/resolution workflows (e.g. marking a spam report as `Resolved`, `Spam`, or `Ignored`).

> Body parameter

```json
{
  "feedback_message": {
    "status": "string"
  }
}
```

<h3 id="update-a-feedback-messages-status-admin-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer|true|Unique feedback message ID.|
|body|body|object|false|Feedback parameters containing the status updates.|
|» feedback_message|body|object|false|none|
|» » status|body|string|true|none|

<h3 id="update-a-feedback-messages-status-admin-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

<h1 id="forem-api-v1-followedtags">followed_tags</h1>

## Followed Tags

<a id="opIdgetFollowedTags"></a>

> Code samples

```bash
curl https://dev.to/api/follows/tags \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/follows/tags`

Retrieve the list of tags followed by the authenticated user.

        ### Integration & Personalization Guidance:
        - Requires authentication.
        - Returns tags in ascending/popularity order based on user interactions.
        - Useful for customizing the home feed interface, constructing personalized sidebar navigation, or displaying a user's customized topic preferences in a dashboard.

> Example responses

> 200 Response

```json
[
  {
    "id": 0,
    "name": "string",
    "points": 0
  }
]
```

<h3 id="followed-tags-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A List of followed tags|Inline|
|401|Unauthorized|unauthorized|None|

<h3 id="followed-tags-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[FollowedTag](#schemafollowedtag)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

<h1 id="forem-api-v1-followers">followers</h1>

## Followers

<a id="opIdgetFollowers"></a>

> Code samples

```bash
curl https://dev.to/api/followers/users \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/followers/users`

This endpoint allows the client to retrieve a list of the followers they have.

        ### Integration & Pagination Guidance:
        - "Followers" are other users registered on the platform who follow the authenticated user.
        - Supports pagination, defaulting to 80 followers per page.
        - The `sort` query parameter determines the sorting order based on when the follow relationship was established.

<h3 id="followers-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|page|query|integer(int32)|false|Pagination page|
|per_page|query|integer(int32)|false|Page size (the number of items to return per page). The default maximum value can be overridden by "API_PER_PAGE_MAX" environment variable.|
|sort|query|string|false|Specifies the sort order for the follow relationship created_at field. Use `created_at` for chronological (oldest first) or `-created_at` for reverse chronological (newest first).|

> Example responses

> 200 Response

```json
[
  {
    "type_of": "string",
    "id": 0,
    "user_id": 0,
    "name": "string",
    "path": "string",
    "profile_image": "string"
  }
]
```

<h3 id="followers-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A List of followers|Inline|
|401|Unauthorized|unauthorized|None|

<h3 id="followers-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[object]|false|none|none|
|» type_of|string|false|none|user_follower by default|
|» id|integer(int32)|false|none|none|
|» user_id|integer(int32)|false|none|The follower's user id|
|» name|string|false|none|The follower's name|
|» path|string|false|none|A path to the follower's profile|
|» profile_image|string|false|none|Profile image (640x640)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

<h1 id="forem-api-v1-follows">follows</h1>

## Follow users or organizations

> Code samples

```bash
curl https://dev.to/api/follows \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "user_ids": [
      0
    ],
    "organization_ids": [
      0
    ]
  }'
```

`POST /api/follows`

Follow users or organizations in bulk on behalf of the authenticated user.

### Bulk Update Behavior:
- Accepts arrays of `user_ids` and `organization_ids` in the request body.
- Performs follow actions for all provided identifiers.
- Highly efficient for onboarding flows or importing social connections.

> Body parameter

```json
{
  "user_ids": [
    0
  ],
  "organization_ids": [
    0
  ]
}
```

<h3 id="follow-users-or-organizations-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|Map containing lists of user and organization IDs to follow.|
|» user_ids|body|[integer]|false|none|
|» organization_ids|body|[integer]|false|none|

> Example responses

> 200 Response

```json
{
  "outcome": "string"
}
```

<h3 id="follow-users-or-organizations-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|Inline|

<h3 id="follow-users-or-organizations-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|outcome|string|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

<h1 id="forem-api-v1-healthchecks">health_checks</h1>

## Check app health

> Code samples

```bash
curl https://dev.to/api/health_checks/app
```

`GET /api/health_checks/app`

Basic application liveness check.

### Usage Guidance:
- Verifies that the Rails application process is running and responding to requests.
- Does not check database or cache connectivity.
- Typically used by load balancers, container orchestrators (like Kubernetes), or uptime checkers to verify container health.

<h3 id="check-app-health-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|health-check-token|header|string|false|Access token required if token-based security is enabled in settings for health checks.|

<h3 id="check-app-health-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|None|

<aside class="success">
This operation does not require authentication
</aside>

## Check database connection

> Code samples

```bash
curl https://dev.to/api/health_checks/database
```

`GET /api/health_checks/database`

Database connection health check.

### Usage Guidance:
- Verifies that the application can successfully query the primary PostgreSQL database.
- Used to monitor database pool status and connection health.

<h3 id="check-database-connection-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|health-check-token|header|string|false|Access token required if token-based security is enabled in settings for health checks.|

<h3 id="check-database-connection-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|None|

<aside class="success">
This operation does not require authentication
</aside>

## Check cache connection

> Code samples

```bash
curl https://dev.to/api/health_checks/cache
```

`GET /api/health_checks/cache`

Cache connection health check.

### Usage Guidance:
- Verifies that the application can successfully ping the Redis cache instance.
- Used to monitor cache and background worker queue connection health.

<h3 id="check-cache-connection-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|health-check-token|header|string|false|Access token required if token-based security is enabled in settings for health checks.|

<h3 id="check-cache-connection-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|None|

<aside class="success">
This operation does not require authentication
</aside>

<h1 id="forem-api-v1-images">images</h1>

## upload an image

<a id="opIduploadImage"></a>

> Code samples

```bash
curl https://dev.to/api/images \
  -X POST \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}" \
  -F 'image=@/path/to/file'
```

`POST /api/images`

Upload an image and get back a URL hosted by this Forem.

### Using the URL:
- Embed it in an article's `body_markdown`, e.g. `![A description](URL)`.
- Set it as an article's cover image by passing it as `main_image` when creating or updating an article.

### Limits:
- One image per request, sent as `multipart/form-data` in the `image` field.
- Allowed types: jpg, jpeg, jpe, gif, png, ico, bmp, dng, webp. Max 25MB.
- Rate limited per user to a configurable number of uploads per configurable window (by default 10 per hour). Exceeding it returns `429` with a `Retry-After` header. Forem admins can change both values, or set the limit to 0 to disable this endpoint.

> Body parameter

```yaml
image: string
```

<h3 id="upload-an-image-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|true|none|
|» image|body|string(binary)|true|The image file to upload.|

> Example responses

> 201 Response

```json
{
  "url": "http://example.com"
}
```

<h3 id="upload-an-image-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|created|[ImageUrl](#schemaimageurl)|
|401|Unauthorized|unauthorized|None|
|422|Unprocessable Entity|unprocessable|None|
|429|Too Many Requests|too many requests|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## generate an image with AI

<a id="opIdgenerateImage"></a>

> Code samples

```bash
curl https://dev.to/api/images/generate \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "prompt": "string",
    "aspect_ratio": "1:1"
  }'
```

`POST /api/images/generate`

Generate an image from a text prompt and get back a URL hosted by this Forem.

The image follows this Forem's cover image style and, unless `aspect_ratio` is given, is sized for its cover images. Use the URL in `body_markdown` or as an article's `main_image`, just like an uploaded image.

### Limits:
- `prompt` is required and may be up to 1000 characters.
- Rate limited per user to a configurable number of generations per configurable window (by default 3 per day). Every attempt counts, including failed ones. Exceeding it returns `429` with a `Retry-After` header. Forem admins can change both values, or set the limit to 0 to disable this endpoint.
- Returns `503` if AI image generation is not configured on this Forem.

> Body parameter

```json
{
  "prompt": "string",
  "aspect_ratio": "1:1"
}
```

<h3 id="generate-an-image-with-ai-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» prompt|body|string|true|A description of the image to generate.|
|» aspect_ratio|body|string|false|Aspect ratio of the image. Defaults to this Forem's cover image shape.|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» aspect_ratio|1:1|
|» aspect_ratio|2:3|
|» aspect_ratio|3:2|
|» aspect_ratio|3:4|
|» aspect_ratio|4:3|
|» aspect_ratio|4:5|
|» aspect_ratio|5:4|
|» aspect_ratio|9:16|
|» aspect_ratio|16:9|
|» aspect_ratio|21:9|

> Example responses

> 201 Response

```json
{
  "url": "http://example.com"
}
```

<h3 id="generate-an-image-with-ai-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|created|[ImageUrl](#schemaimageurl)|
|401|Unauthorized|unauthorized|None|
|422|Unprocessable Entity|unprocessable|None|
|429|Too Many Requests|too many requests|None|
|503|Service Unavailable|AI image generation unavailable|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

<h1 id="forem-api-v1-instance">instance</h1>

## Retrieve instance configuration details

> Code samples

```bash
curl https://dev.to/api/instance
```

`GET /api/instance`

Retrieve configuration details for the current Forem instance.

### Instance Metadata:
- Bypasses authentication.
- Returns public Forem version, branding parameters, community guidelines references, and supported features configurations.

<h3 id="retrieve-instance-configuration-details-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|None|

<aside class="success">
This operation does not require authentication
</aside>

<h1 id="forem-api-v1-openapi">openapi</h1>

## OpenAPI description

<a id="opIdgetOpenAPIDescription"></a>

> Code samples

```bash
curl https://dev.to/api/v1/openapi.json \
  -H 'Accept: application/json'
```

`GET /api/v1/openapi.json`

Retrieve the machine-readable OpenAPI contract for this Forem instance.

Automated clients should use this document instead of inferring endpoint schemas from responses or errors.

> Example responses

> 200 Response

```json
{
  "openapi": "string",
  "info": {},
  "paths": {}
}
```

<h3 id="openapi-description-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|The OpenAPI description|Inline|

<h3 id="openapi-description-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|openapi|string|true|none|none|
|info|object|true|none|none|
|paths|object|true|none|none|

<aside class="success">
This operation does not require authentication
</aside>

<h1 id="forem-api-v1-organizations">organizations</h1>

## List reactions on an organization's articles

<a id="opIdgetOrganizationArticleReactions"></a>

> Code samples

```bash
curl https://dev.to/api/organizations/0/article_reactions \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/organizations/{organization_id}/article_reactions`

Requires the org_article_reactions organization feature and organization admin access. Lists public reactions on the organization's published articles in the current subforem, newest first (created_at, then id). Reading list saves and privileged moderation reactions are never included. Results reflect current reactions, not an event log: removed reactions and reactions from deleted users disappear. Page size is capped at 100 (blank or non-positive values use 30); pages past 1000 return an empty array. Responses are never cached.

<h3 id="list-reactions-on-an-organizations-articles-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|organization_id|path|integer|true|none|
|article_id|query|integer|false|Only reactions on this article; must be a positive integer, otherwise 422. Articles outside the organization return no results.|
|since|query|string(date-time)|false|Only reactions created at or after this RFC 3339 timestamp, which must include a UTC offset (for example 2026-11-18T00:00:00Z).|
|page|query|integer|false|none|
|per_page|query|integer|false|none|

> Example responses

> 200 Response

```json
[
  {
    "article_id": 0,
    "category": "string",
    "created_at": "1970-01-01T00:00:00Z",
    "user": {
      "user_id": 0,
      "username": "string",
      "name": "string",
      "github_username": "string",
      "twitter_username": "string"
    }
  }
]
```

<h3 id="list-reactions-on-an-organizations-articles-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Article reactions|Inline|
|401|Unauthorized|Organization admin access or feature access required|None|
|404|Not Found|Organization not found|None|
|422|Unprocessable Entity|Invalid since timestamp or article_id|None|

<h3 id="list-reactions-on-an-organizations-articles-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[object]|false|none|none|
|» article_id|integer|true|none|none|
|» category|string|true|none|none|
|» created_at|string(date-time)|true|none|none|
|» user|object|true|none|none|
|» » user_id|integer|true|none|none|
|» » username|string|true|none|none|
|» » name|string|true|none|none|
|» » github_username|string \| null|true|none|none|
|» » twitter_username|string \| null|true|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## An organization (by username)

<a id="opIdgetOrganization"></a>

> Code samples

```bash
curl https://dev.to/api/organizations/string \
  -H 'Accept: application/json'
```

`GET /api/organizations/{username}`

Retrieve public profile information for a single organization by its username.

### Integration Tip:
- Bypasses authentication.
- Returns details like Tech Stack, Tagline, Story, website URLs, and joined date.

<h3 id="an-organization-by-username-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|username|path|string|true|The unique slugified username of the organization (e.g. `github`).|

> Example responses

> 200 Response

```json
{}
```

<h3 id="an-organization-by-username-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|An Organization|Inline|
|404|Not Found|Not Found|None|

<aside class="success">
This operation does not require authentication
</aside>

## Organization's users

<a id="opIdgetOrgUsers"></a>

> Code samples

```bash
curl https://dev.to/api/organizations/string/users \
  -H 'Accept: application/json'
```

`GET /api/organizations/{organization_id_or_username}/users`

Retrieve a list of public user profiles associated with the organization.

### Path Parameter Options:
- **organization_id_or_username**: Supports either the organization's unique numerical ID OR its string username (slug).
- Ideal for displaying team member directory lists on organization/brand pages.

<h3 id="organizations-users-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|organization_id_or_username|path|string|true|The organization's numerical ID or string username.|
|page|query|integer(int32)|false|Pagination page|
|per_page|query|integer(int32)|false|Page size (the number of items to return per page). The default maximum value can be overridden by "API_PER_PAGE_MAX" environment variable.|

> Example responses

> 200 Response

```json
[
  {
    "type_of": "string",
    "id": 0,
    "username": "string",
    "name": "string",
    "summary": "string",
    "twitter_username": "string",
    "github_username": "string",
    "website_url": "string",
    "location": "string",
    "joined_at": "string",
    "profile_image": "string"
  }
]
```

<h3 id="organizations-users-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|An Organization's users (with ID)|Inline|
|404|Not Found|Not Found|None|

<h3 id="organizations-users-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[User](#schemauser)]|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Organization's listings

<a id="opIdgetOrgListings"></a>

> Code samples

```bash
curl https://dev.to/api/organizations/string/listings \
  -H 'Accept: application/json'
```

`GET /api/organizations/{organization_id_or_username}/listings`

This endpoint has been retired and always returns an empty array for an existing organization.

### Path Parameter Options:
- **organization_id_or_username**: Supports either the organization's numerical ID or its string username (slug).

<h3 id="organizations-listings-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|organization_id_or_username|path|string|true|The organization's numerical ID or string username.|

> Example responses

> 200 Response

```json
[
  {}
]
```

<h3 id="organizations-listings-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|An Organization's listings (with ID)|Inline|
|404|Not Found|Not Found|None|

<h3 id="organizations-listings-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[object]|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Organization's Articles

<a id="opIdgetOrgArticles"></a>

> Code samples

```bash
curl https://dev.to/api/organizations/string/articles \
  -H 'Accept: application/json'
```

`GET /api/organizations/{organization_id_or_username}/articles`

Retrieve a list of articles published by the organization.

### Path Parameter Options:
- **organization_id_or_username**: Supports either the organization's unique numerical ID OR its string username (slug).
- Returns articles in reverse chronological publication order.
- Ideal for populating an organization's custom blog feed or publication listing.

<h3 id="organizations-articles-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|organization_id_or_username|path|string|true|The organization's numerical ID or string username.|
|page|query|integer(int32)|false|Pagination page|
|per_page|query|integer(int32)|false|Page size (the number of items to return per page). The default maximum value can be overridden by "API_PER_PAGE_MAX" environment variable.|

> Example responses

> 200 Response

```json
[
  {
    "type_of": "string",
    "id": 0,
    "title": "string",
    "description": "string",
    "cover_image": "http://example.com",
    "readable_publish_date": "string",
    "social_image": "http://example.com",
    "tag_list": [
      "string"
    ],
    "tags": "string",
    "slug": "string",
    "path": "string",
    "url": "http://example.com",
    "canonical_url": "http://example.com",
    "positive_reactions_count": 0,
    "public_reactions_count": 0,
    "created_at": "1970-01-01T00:00:00Z",
    "edited_at": "1970-01-01T00:00:00Z",
    "crossposted_at": "1970-01-01T00:00:00Z",
    "published_at": "1970-01-01T00:00:00Z",
    "last_comment_at": "1970-01-01T00:00:00Z",
    "published_timestamp": "1970-01-01T00:00:00Z",
    "reading_time_minutes": 0,
    "ai_disclosure_level": "not_disclosed",
    "ai_disclosure_label": "string",
    "user": {
      "name": "string",
      "username": "string",
      "twitter_username": "string",
      "github_username": "string",
      "website_url": "http://example.com",
      "profile_image": "string",
      "profile_image_90": "string"
    },
    "flare_tag": {
      "name": "string",
      "bg_color_hex": "string",
      "text_color_hex": "string"
    },
    "organization": {
      "name": "string",
      "username": "string",
      "slug": "string",
      "profile_image": "http://example.com",
      "profile_image_90": "http://example.com"
    }
  }
]
```

<h3 id="organizations-articles-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|An Organization's Articles (with ID)|Inline|
|404|Not Found|Not Found|None|

<h3 id="organizations-articles-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[ArticleIndex](#schemaarticleindex)]|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Organizations

<a id="opIdgetOrganizations"></a>

> Code samples

```bash
curl https://dev.to/api/organizations \
  -H 'Accept: application/json'
```

`GET /api/organizations`

This endpoint allows the client to retrieve a list of Dev organizations.

  It supports pagination, each page will contain 10 tags by default.

<h3 id="organizations-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|page|query|integer(int32)|false|Pagination page|
|per_page|query|integer(int32)|false|Page size (the number of items to return per page). The default maximum value can be overridden by "API_PER_PAGE_MAX" environment variable.|

> Example responses

> 200 Response

```json
[
  {
    "type_of": "string",
    "username": "string",
    "name": "string",
    "summary": "string",
    "twitter_username": "string",
    "github_username": "string",
    "url": "string",
    "location": "string",
    "joined_at": "string",
    "tech_stack": "string",
    "tag_line": "string",
    "story": "string"
  }
]
```

<h3 id="organizations-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A list of all organizations|Inline|

<h3 id="organizations-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[Organization](#schemaorganization)]|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Create an Organization

<a id="opIdcreateOrganization"></a>

> Code samples

```bash
curl https://dev.to/api/organizations \
  -X POST \
  -H 'Content-Type: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "type_of": "string",
    "username": "string",
    "name": "string",
    "summary": "string",
    "twitter_username": "string",
    "github_username": "string",
    "url": "string",
    "location": "string",
    "joined_at": "string",
    "tech_stack": "string",
    "tag_line": "string",
    "story": "string"
  }'
```

`POST /api/organizations`

This endpoint allows the client to create an organization with the provided parameters.
        It requires a token from a user with `admin` privileges.

> Body parameter

```json
{
  "type_of": "string",
  "username": "string",
  "name": "string",
  "summary": "string",
  "twitter_username": "string",
  "github_username": "string",
  "url": "string",
  "location": "string",
  "joined_at": "string",
  "tech_stack": "string",
  "tag_line": "string",
  "story": "string"
}
```

<h3 id="create-an-organization-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[Organization](#schemaorganization)|false|Representation of Organization to be created|
|» type_of|body|string|false|none|
|» username|body|string|false|none|
|» name|body|string|false|none|
|» summary|body|string|false|none|
|» twitter_username|body|string|false|none|
|» github_username|body|string|false|none|
|» url|body|string|false|none|
|» location|body|string|false|none|
|» joined_at|body|string|false|none|
|» tech_stack|body|string|false|none|
|» tag_line|body|string \| null|false|none|
|» story|body|string \| null|false|none|

<h3 id="create-an-organization-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Successful|None|
|401|Unauthorized|Unauthorized|None|
|422|Unprocessable Entity|Unprocessable Entity|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## An organization (by id)

<a id="opIdgetOrganizationById"></a>

> Code samples

```bash
curl https://dev.to/api/organizations/0 \
  -H 'Accept: application/json'
```

`GET /api/organizations/{id}`

This endpoint allows the client to retrieve a single organization by their id

<h3 id="an-organization-by-id-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="an-organization-by-id-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|An Organization|Inline|
|404|Not Found|Not Found|None|

<aside class="success">
This operation does not require authentication
</aside>

## Update an organization by id

> Code samples

```bash
curl https://dev.to/api/organizations/123 \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "type_of": "string",
    "username": "string",
    "name": "string",
    "summary": "string",
    "twitter_username": "string",
    "github_username": "string",
    "url": "string",
    "location": "string",
    "joined_at": "string",
    "tech_stack": "string",
    "tag_line": "string",
    "story": "string"
  }'
```

`PUT /api/organizations/{id}`

This endpoint allows the client to update an existing organization.

> Body parameter

```json
{
  "type_of": "string",
  "username": "string",
  "name": "string",
  "summary": "string",
  "twitter_username": "string",
  "github_username": "string",
  "url": "string",
  "location": "string",
  "joined_at": "string",
  "tech_stack": "string",
  "tag_line": "string",
  "story": "string"
}
```

<h3 id="update-an-organization-by-id-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer(int32)|true|The ID of the organization to update.|
|body|body|[Organization](#schemaorganization)|false|Representation of Organization to be updated|
|» type_of|body|string|false|none|
|» username|body|string|false|none|
|» name|body|string|false|none|
|» summary|body|string|false|none|
|» twitter_username|body|string|false|none|
|» github_username|body|string|false|none|
|» url|body|string|false|none|
|» location|body|string|false|none|
|» joined_at|body|string|false|none|
|» tech_stack|body|string|false|none|
|» tag_line|body|string \| null|false|none|
|» story|body|string \| null|false|none|

<h3 id="update-an-organization-by-id-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|An Organization|None|
|401|Unauthorized|Unauthorized|None|
|404|Not Found|organization Not Found|None|
|422|Unprocessable Entity|Unprocessable Entity|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Delete an Organization by id

> Code samples

```bash
curl https://dev.to/api/organizations/1 \
  -X DELETE \
  -H "api-key: ${API_KEY}"
```

`DELETE /api/organizations/{id}`

This endpoint allows the client to delete a single organization, specified by id

<h3 id="delete-an-organization-by-id-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer(int32)|true|The ID of the organization.|

<h3 id="delete-an-organization-by-id-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|None|
|401|Unauthorized|unauthorized|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

<h1 id="forem-api-v1-pages">pages</h1>

## show details for all pages

> Code samples

```bash
curl https://dev.to/api/pages \
  -H 'Accept: application/json'
```

`GET /api/pages`

Retrieve details for all Page objects in the system.

        ### Pages Overview:
        - Pages are custom static or dynamic views hosted on the Forem instance.
        - Publicly visible unless restricted; pages belonging to unpublished events require page or event admin authentication.
        - Helpful for building custom menus, rendering site policies, or embedding custom forms.
        - Embed-only HTML pages (`template: "embed_html"`) are never included in this listing.

        ### Organization embed pages:
        Pass `kind=embed` with `organization_id` to list that organization's embed-only HTML pages instead, ordered by creation and including `body_html`, so a client can compare content before updating. This requires authentication as a site page admin, or, when the organization pages feature is enabled for the organization, as one of its admins or a holder of the `Resource Admin: OrganizationPageManagement` role. Other callers receive `401`, and responses are sent with `Cache-Control: private, no-store`.

<h3 id="show-details-for-all-pages-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|organization_id|query|integer(int64)|false|Filter pages belonging to a specific organization ID, ordered by position.|
|event_id|query|integer(int64)|false|Filter pages belonging to a specific event ID, ordered by position.|
|kind|query|string|false|Set to `embed` with `organization_id` to list the organization's embed-only HTML pages. Requires authorization.|

#### Enumerated Values

|Parameter|Value|
|---|---|
|kind|embed|

> Example responses

> 200 Response

```json
[
  {
    "title": "string",
    "slug": "string",
    "description": "string",
    "body_markdown": "string",
    "body_json": "string",
    "body_html": "string",
    "is_top_level_path": true,
    "social_image": {},
    "organization_id": 0,
    "event_id": 0,
    "position": 0,
    "show_in_navigation": true,
    "template": "contained"
  }
]
```

<h3 id="show-details-for-all-pages-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|Inline|
|401|Unauthorized|unauthorized embed page listing|None|

<h3 id="show-details-for-all-pages-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[Page](#schemapage)]|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## pages

> Code samples

```bash
curl https://dev.to/api/pages \
  -X POST \
  -H 'Content-Type: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "title": "string",
    "slug": "string",
    "description": "string",
    "body_markdown": "string",
    "body_html": "string",
    "slug_suffix": "string",
    "body_json": "string",
    "is_top_level_path": true,
    "organization_id": 0,
    "event_id": 0,
    "position": 0,
    "show_in_navigation": true,
    "template": "contained"
  }'
```

`POST /api/pages`

Create a new custom page. Requires site administrative privileges, or organization admin privileges for the specified `organization_id` (when the organization pages feature is enabled). Holders of the `Resource Admin: OrganizationPageManagement` role can also create pages of any organization with the organization pages feature enabled, without being a member; those writes add `via` and `organization_id` to the audit log entry.  Successful writes log `api_page_create` with the actor and target ids in the admin API audit log.

        ### Body Parameter Guidelines:
        - **title**: Heading displayed at the top of the page.
        - **slug**: URL path identifier. Must be unique and URL-safe. For organization pages, scoped under `{org_slug}/{suffix}` (with the first page defaulting to `{org_slug}/readme`). For event pages, scoped under `events/{event_name_slug}/{event_variation_slug}/{suffix}` (with `.../readme` acting as the optional Showcase/README landing view).
        - **body_markdown**: Content written in Markdown format.
        - **body_json**: Optional JSON payload for API-consumed/structured data pages.
        - **is_top_level_path**: Set to `true` to serve the page directly at the root (e.g. `/{slug}`) instead of under the default namespace `/page/{slug}`. Use with caution to avoid namespace collisions with core Forem paths.
        - **template**: Layout styling options (`contained` or custom layouts). Organization Markdown pages always use `full_within_layout`; send `embed_html` to create an organization embed page (see below).
        - **organization_id**: Optional ID of the organization this page belongs to.
        - **event_id**: Optional ID of the event this page belongs to.
        - **position**: Optional display order position for organization or event pages.
        - **show_in_navigation**: Whether the page appears in organization or event tabs. Defaults to true. Only non-Showcase organization or event pages can set false. Hidden pages remain public at their URL and through the API.

        ### Organization embed pages:
        Send `template: "embed_html"` with `organization_id` to create an embed-only HTML page, served only inside sandboxed iframes through `{% embed %}`. The same callers who manage the organization's pages can create one, and site page admins must supply `organization_id` too.
        - Only `title`, `description`, `body_html` and `slug` (or `slug_suffix`) are used. The slug is always `{org_slug}/embed/{suffix}`, and either the suffix or the full slug is accepted.
        - `body_html` is stored as is and never rendered as Markdown or Liquid. It must be at most 256 KB and stay within the HTML nesting depth and element count limits.
        - An organization can have at most 50 embed pages.
        - The template is fixed at creation: an embed page can never become a Markdown page, and a Markdown page can never become an embed page.

> Body parameter

```json
{
  "title": "string",
  "slug": "string",
  "description": "string",
  "body_markdown": "string",
  "body_html": "string",
  "slug_suffix": "string",
  "body_json": "string",
  "is_top_level_path": true,
  "organization_id": 0,
  "event_id": 0,
  "position": 0,
  "show_in_navigation": true,
  "template": "contained"
}
```

<h3 id="pages-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|Page parameters.|
|» title|body|string|false|Title of the page|
|» slug|body|string|false|Used to link to this page in URLs, must be unique and URL-safe|
|» description|body|string|false|For internal use, helps similar pages from one another|
|» body_markdown|body|string|false|The text (in markdown) of the page (required unless the template is embed_html)|
|» body_html|body|string|false|For embed_html organization pages, the HTML document (required for them)|
|» slug_suffix|body|string|false|For organization pages, the part of the slug after the organization prefix|
|» body_json|body|string|false|For JSON pages, the JSON body|
|» is_top_level_path|body|boolean|false|If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution|
|» organization_id|body|integer(int64)|false|The ID of the organization the page belongs to|
|» event_id|body|integer(int64)|false|The ID of the event the page belongs to|
|» position|body|integer(int32)|false|Display order position for organization pages|
|» show_in_navigation|body|boolean|false|Whether the page appears in organization tabs. Defaults to true. Only non-Showcase organization pages can set false. Hidden pages remain public at their URL and through the API.|
|» template|body|string|false|Controls what kind of layout the page is rendered in|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» template|contained|
|» template|full_within_layout|
|» template|nav_bar_included|
|» template|json|
|» template|css|
|» template|txt|
|» template|embed_html|

<h3 id="pages-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|None|
|401|Unauthorized|unauthorized|None|
|422|Unprocessable Entity|unprocessable|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## show details for a page

> Code samples

```bash
curl https://dev.to/api/pages/1 \
  -H 'Accept: application/json'
```

`GET /api/pages/{id}`

Retrieve details for a single Page object specified by ID. Embed-only HTML pages (`template: "embed_html"`) return `404` unless the caller is authenticated and may manage the organization's pages (see `GET /api/pages` with `kind=embed`).

<h3 id="show-details-for-a-page-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer(int32)|true|The unique ID of the page.|

> Example responses

> 200 Response

```json
{
  "title": "string",
  "slug": "string",
  "description": "string",
  "body_markdown": "string",
  "body_json": "string",
  "body_html": "string",
  "is_top_level_path": true,
  "social_image": {},
  "organization_id": 0,
  "event_id": 0,
  "position": 0,
  "show_in_navigation": true,
  "template": "contained"
}
```

<h3 id="show-details-for-a-page-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|[Page](#schemapage)|

<aside class="success">
This operation does not require authentication
</aside>

## update details for a page

> Code samples

```bash
curl https://dev.to/api/pages/1 \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "title": "string",
    "slug": "string",
    "description": "string",
    "body_markdown": "string",
    "body_json": "string",
    "body_html": "string",
    "is_top_level_path": true,
    "social_image": {},
    "organization_id": 0,
    "event_id": 0,
    "position": 0,
    "show_in_navigation": true,
    "template": "contained"
  }'
```

`PUT /api/pages/{id}`

Update an existing page's details by ID. `show_in_navigation` controls organization tabs only. Hidden pages remain public at their URL and through the API. Only non-Showcase organization pages can set it to false. Requires site administrative privileges, or organization admin privileges for pages belonging to an organization. Holders of the `Resource Admin: OrganizationPageManagement` role can also update pages of any organization with the organization pages feature enabled, without being a member; those writes add `via` and `organization_id` to the audit log entry. For embed-only HTML pages, only `title`, `description`, `body_html` and `slug` (or `slug_suffix`) are used, the slug stays under `{org_slug}/embed/`, and changing `template` returns `422`; callers who cannot manage the organization's pages receive `404`.  Successful writes log `api_page_update` with the actor and target ids in the admin API audit log.

> Body parameter

```json
{
  "title": "string",
  "slug": "string",
  "description": "string",
  "body_markdown": "string",
  "body_json": "string",
  "body_html": "string",
  "is_top_level_path": true,
  "social_image": {},
  "organization_id": 0,
  "event_id": 0,
  "position": 0,
  "show_in_navigation": true,
  "template": "contained"
}
```

<h3 id="update-details-for-a-page-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer(int32)|true|The ID of the page to update.|
|body|body|[Page](#schemapage)|false|Representation of Page to be updated|
|» title|body|string|true|Title of the page|
|» slug|body|string|true|Used to link to this page in URLs, must be unique and URL-safe|
|» description|body|string|true|For internal use, helps similar pages from one another|
|» body_markdown|body|string \| null|false|The text (in markdown) of the ad (required)|
|» body_json|body|string \| null|false|For JSON pages, the JSON body|
|» body_html|body|string \| null|false|Raw HTML. For embed_html organization pages, the sandboxed HTML document|
|» is_top_level_path|body|boolean|false|If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution|
|» social_image|body|object \| null|false|none|
|» organization_id|body|integer(int64) \| null|false|The ID of the organization the page belongs to, if any|
|» event_id|body|integer(int64) \| null|false|The ID of the event the page belongs to, if any|
|» position|body|integer(int32)|false|Display order position for organization pages|
|» show_in_navigation|body|boolean|false|Whether the page appears in organization tabs. Defaults to true. Only non-Showcase organization pages can set false. Hidden pages remain public at their URL and through the API.|
|» template|body|string|true|Controls what kind of layout the page is rendered in|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» template|contained|
|» template|full_within_layout|
|» template|nav_bar_included|
|» template|json|
|» template|css|
|» template|txt|
|» template|embed_html|

> Example responses

> 200 Response

```json
{
  "title": "string",
  "slug": "string",
  "description": "string",
  "body_markdown": "string",
  "body_json": "string",
  "body_html": "string",
  "is_top_level_path": true,
  "social_image": {},
  "organization_id": 0,
  "event_id": 0,
  "position": 0,
  "show_in_navigation": true,
  "template": "contained"
}
```

<h3 id="update-details-for-a-page-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|[Page](#schemapage)|
|401|Unauthorized|unauthorized|None|
|422|Unprocessable Entity|unprocessable|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## remove a page

> Code samples

```bash
curl https://dev.to/api/pages/1 \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`DELETE /api/pages/{id}`

Delete a custom page from the system by ID, including organization embed-only HTML pages. Requires site administrative privileges, or organization admin privileges for pages belonging to an organization. The `Resource Admin: OrganizationPageManagement` role cannot delete pages.  Successful writes log `api_page_destroy` with the actor and target ids in the admin API audit log.

<h3 id="remove-a-page-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer(int32)|true|The ID of the page to delete.|

> Example responses

> 200 Response

```json
{
  "title": "string",
  "slug": "string",
  "description": "string",
  "body_markdown": "string",
  "body_json": "string",
  "body_html": "string",
  "is_top_level_path": true,
  "social_image": {},
  "organization_id": 0,
  "event_id": 0,
  "position": 0,
  "show_in_navigation": true,
  "template": "contained"
}
```

<h3 id="remove-a-page-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|[Page](#schemapage)|
|401|Unauthorized|unauthorized|None|
|422|Unprocessable Entity|unprocessable|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## preview a page

<a id="opIdpreviewPage"></a>

> Code samples

```bash
curl https://dev.to/api/pages/preview \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "body_markdown": "string",
    "body_html": "string",
    "organization_id": 0
  }'
```

`POST /api/pages/preview`

Render a page's Markdown (including organization Liquid tags when `organization_id` is supplied) into HTML without saving it. Requires site administrative privileges, or, for the supplied `organization_id` when the organization pages feature is enabled, organization admin privileges or the `Resource Admin: OrganizationPageManagement` role.

> Body parameter

```json
{
  "body_markdown": "string",
  "body_html": "string",
  "organization_id": 0
}
```

<h3 id="preview-a-page-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|Page content to preview.|
|» body_markdown|body|string|false|The text (in markdown) of the page|
|» body_html|body|string \| null|false|Raw HTML for site admin pages when body_markdown is omitted|
|» organization_id|body|integer(int64) \| null|false|The ID of the organization the page belongs to, if previewing an organization page|

> Example responses

> 200 Response

```json
{
  "processed_html": "string"
}
```

<h3 id="preview-a-page-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|Inline|
|401|Unauthorized|unauthorized|None|
|422|Unprocessable Entity|unprocessable|None|

<h3 id="preview-a-page-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|processed_html|string|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

<h1 id="forem-api-v1-podcastepisodes">podcast_episodes</h1>

## Podcast Episodes

<a id="opIdgetPodcastEpisodes"></a>

> Code samples

```bash
curl https://dev.to/api/podcast_episodes \
  -H 'Accept: application/json'
```

`GET /api/podcast_episodes`

Retrieve a list of podcast episodes published on the platform.

        ### Integration Guidance:
        - Bypasses authentication (can be accessed publicly).
        - Only returns active episodes belonging to published/reachable podcasts.
        - Episodes are returned in reverse chronological order based on their publication date.
        - The `username` query parameter is the unique slug of the podcast channel (e.g. `codenewbie`).

        It supports pagination, each page will contain 30 episodes by default.

<h3 id="podcast-episodes-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|page|query|integer(int32)|false|Pagination page|
|per_page|query|integer(int32)|false|Page size (the number of items to return per page). The default maximum value can be overridden by "API_PER_PAGE_MAX" environment variable.|
|username|query|string|false|Filters episodes by the unique slug (username) of the podcast (e.g. 'codenewbie').|

> Example responses

> 200 Response

```json
[
  {
    "type_of": "string",
    "id": 0,
    "class_name": "string",
    "path": "string",
    "title": "string",
    "image_url": "http://example.com",
    "podcast": {
      "title": "string",
      "slug": "string",
      "image_url": "http://example.com"
    }
  }
]
```

<h3 id="podcast-episodes-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A List of Podcast episodes filtered by username|Inline|
|404|Not Found|Unknown Podcast username|None|

<h3 id="podcast-episodes-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[PodcastEpisodeIndex](#schemapodcastepisodeindex)]|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

<h1 id="forem-api-v1-profile-images">profile images</h1>

## A Users or organizations profile image

<a id="opIdgetProfileImage"></a>

> Code samples

```bash
curl https://dev.to/api/profile_images/janedoe \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/profile_images/{username}`

Retrieve the profile image URL and configuration for a user or organization by username.

        ### Integration Details:
        - Bypasses authentication.
        - Convenient for quickly displaying avatars/icons in comments lists, headers, or sidebar elements without requesting the full user profile model.

<h3 id="a-users-or-organizations-profile-image-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|username|path|string|true|The unique username of the target user or organization.|

> Example responses

> 200 Response

```json
{}
```

<h3 id="a-users-or-organizations-profile-image-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|An object containing profile image details|Inline|
|404|Not Found|Resource Not Found|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

<h1 id="forem-api-v1-reactions">reactions</h1>

## toggle reaction

> Code samples

```bash
curl 'https://dev.to/api/reactions/toggle?category=like&reactable_id=0&reactable_type=Comment' \
  -X POST \
  -H "api-key: ${API_KEY}"
```

`POST /api/reactions/toggle`

Toggle a reaction on a target resource (Article, Comment, or User) on behalf of the authenticated user.

        ### Toggle Logic:
        - **First Request**: Creates a new reaction of the specified category on the reactable target.
        - **Second Request (with same parameters)**: Deletes the existing reaction.
        - Particularly useful for simple, interactive UI buttons like "Like", "Unicorn", or "Save" where clicking toggles the active state.

<h3 id="toggle-reaction-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|category|query|string|true|The type of reaction (e.g. `like` for standard likes, `unicorn` for outstanding posts, `save` for bookmarking to the reading list).|
|reactable_id|query|integer(int32)|true|The unique numerical ID of the target resource (Article, Comment, or User) being reacted to.|
|reactable_type|query|string|true|The class name of the target resource being reacted to (e.g. `Article`, `Comment`, `User`).|

#### Enumerated Values

|Parameter|Value|
|---|---|
|category|like|
|category|unicorn|
|category|exploding_head|
|category|raised_hands|
|category|fire|
|reactable_type|Comment|
|reactable_type|Article|
|reactable_type|User|

<h3 id="toggle-reaction-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|None|
|401|Unauthorized|unauthorized|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## create reaction

> Code samples

```bash
curl 'https://dev.to/api/reactions?category=like&reactable_id=0&reactable_type=Comment' \
  -X POST \
  -H "api-key: ${API_KEY}"
```

`POST /api/reactions`

Create a reaction on a target resource (Article, Comment, or User) on behalf of the authenticated user.

        ### Usage Details:
        - Unlike the toggle endpoint, this endpoint is idempotent: multiple requests to react with the same category to the same target will return the existing reaction without deleting it.

<h3 id="create-reaction-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|category|query|string|true|The type of reaction (e.g. `like` for standard likes, `unicorn` for outstanding posts, `save` for bookmarking to the reading list).|
|reactable_id|query|integer(int32)|true|The unique numerical ID of the target resource (Article, Comment, or User) being reacted to.|
|reactable_type|query|string|true|The class name of the target resource being reacted to (e.g. `Article`, `Comment`, `User`).|

#### Enumerated Values

|Parameter|Value|
|---|---|
|category|like|
|category|unicorn|
|category|exploding_head|
|category|raised_hands|
|category|fire|
|reactable_type|Comment|
|reactable_type|Article|
|reactable_type|User|

<h3 id="create-reaction-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|None|
|401|Unauthorized|unauthorized|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

<h1 id="forem-api-v1-readinglist">readinglist</h1>

## Readinglist

<a id="opIdgetReadinglist"></a>

> Code samples

```bash
curl https://dev.to/api/readinglist \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/readinglist`

Retrieve the list of articles saved to the authenticated user's reading list.

        ### Integration Guidance:
        - Requires authentication.
        - Under the hood, this endpoint retrieves articles that the user has reacted to with the `"save"` reaction category.
        - Supports pagination, defaulting to 30 articles per page.
        - Returned objects conform to the standard `ArticleIndex` schema.

<h3 id="readinglist-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|page|query|integer(int32)|false|Pagination page|
|per_page|query|integer(int32)|false|Page size (the number of items to return per page). The default maximum value can be overridden by "API_PER_PAGE_MAX" environment variable.|

> Example responses

> 200 Response

```json
[
  {
    "type_of": "string",
    "id": 0,
    "title": "string",
    "description": "string",
    "cover_image": "http://example.com",
    "readable_publish_date": "string",
    "social_image": "http://example.com",
    "tag_list": [
      "string"
    ],
    "tags": "string",
    "slug": "string",
    "path": "string",
    "url": "http://example.com",
    "canonical_url": "http://example.com",
    "positive_reactions_count": 0,
    "public_reactions_count": 0,
    "created_at": "1970-01-01T00:00:00Z",
    "edited_at": "1970-01-01T00:00:00Z",
    "crossposted_at": "1970-01-01T00:00:00Z",
    "published_at": "1970-01-01T00:00:00Z",
    "last_comment_at": "1970-01-01T00:00:00Z",
    "published_timestamp": "1970-01-01T00:00:00Z",
    "reading_time_minutes": 0,
    "ai_disclosure_level": "not_disclosed",
    "ai_disclosure_label": "string",
    "user": {
      "name": "string",
      "username": "string",
      "twitter_username": "string",
      "github_username": "string",
      "website_url": "http://example.com",
      "profile_image": "string",
      "profile_image_90": "string"
    },
    "flare_tag": {
      "name": "string",
      "bg_color_hex": "string",
      "text_color_hex": "string"
    },
    "organization": {
      "name": "string",
      "username": "string",
      "slug": "string",
      "profile_image": "http://example.com",
      "profile_image_90": "http://example.com"
    }
  }
]
```

<h3 id="readinglist-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A list of articles in the users readinglist|Inline|
|401|Unauthorized|Unauthorized|None|

<h3 id="readinglist-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[ArticleIndex](#schemaarticleindex)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

<h1 id="forem-api-v1-recommendedarticleslists">recommended_articles_lists</h1>

## Retrieve all recommended articles lists

> Code samples

```bash
curl https://dev.to/api/recommended_articles_lists \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/recommended_articles_lists`

Retrieve a list of all recommended articles lists configured in the system.

### Overview:
- Recommended Articles Lists are curated selections of articles pinned or recommended in layout regions (e.g. `main_feed` or `sidebar`).
- Supports search by list name and standard query pagination.
- Requires Administrator privileges.

<h3 id="retrieve-all-recommended-articles-lists-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|page|query|integer|false|Pagination page index.|
|search|query|string|false|Search term to match against recommended list names.|

> Example responses

> 200 Response

```json
[
  {
    "id": 0,
    "name": "string",
    "placement_area": "string",
    "expires_at": "1970-01-01T00:00:00Z",
    "user_id": 0,
    "article_ids": [
      0
    ],
    "created_at": "1970-01-01T00:00:00Z",
    "updated_at": "1970-01-01T00:00:00Z"
  }
]
```

<h3 id="retrieve-all-recommended-articles-lists-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|Inline|

<h3 id="retrieve-all-recommended-articles-lists-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[RecommendedArticlesList](#schemarecommendedarticleslist)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Create or update a recommended articles list

> Code samples

```bash
curl https://dev.to/api/recommended_articles_lists \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "name": "string",
    "placement_area": "string",
    "expires_at": "1970-01-01T00:00:00Z",
    "user_id": 0,
    "article_ids": [
      0
    ]
  }'
```

`POST /api/recommended_articles_lists`

Create a new recommended articles list or update an existing one. Requires Administrator privileges.

### Body Parameter Guidelines:
- **name**: Curated list title or label (e.g. "Editor's Choice").
- **placement_area**: Target UI layout region (e.g. `main_feed`, `sidebar_top`, `onboarding`).
- **expires_at**: ISO 8601 timestamp after which the list recommendation automatically expires.
- **user_id**: Owner/curator numeric user ID.
- **article_ids**: Staged array of numeric article IDs to include in the recommendation sequence.

> Body parameter

```json
{
  "name": "string",
  "placement_area": "string",
  "expires_at": "1970-01-01T00:00:00Z",
  "user_id": 0,
  "article_ids": [
    0
  ]
}
```

<h3 id="create-or-update-a-recommended-articles-list-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|Curated recommended list details.|
|» name|body|string|false|none|
|» placement_area|body|string|true|none|
|» expires_at|body|string(date-time)|false|none|
|» user_id|body|integer|true|none|
|» article_ids|body|[integer]|false|none|

> Example responses

> 201 Response

```json
{
  "id": 0,
  "name": "string",
  "placement_area": "string",
  "expires_at": "1970-01-01T00:00:00Z",
  "user_id": 0,
  "article_ids": [
    0
  ],
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z"
}
```

<h3 id="create-or-update-a-recommended-articles-list-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|created|[RecommendedArticlesList](#schemarecommendedarticleslist)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Retrieve details of a recommended articles list

> Code samples

```bash
curl https://dev.to/api/recommended_articles_lists/0 \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/recommended_articles_lists/{id}`

Retrieve full details and nested article lists for a specific recommended articles list by ID. Requires Admin credentials.

<h3 id="retrieve-details-of-a-recommended-articles-list-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer|true|Unique list numeric ID.|

> Example responses

> 200 Response

```json
{
  "id": 0,
  "name": "string",
  "placement_area": "string",
  "expires_at": "1970-01-01T00:00:00Z",
  "user_id": 0,
  "article_ids": [
    0
  ],
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z"
}
```

<h3 id="retrieve-details-of-a-recommended-articles-list-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|[RecommendedArticlesList](#schemarecommendedarticleslist)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Update a recommended articles list

> Code samples

```bash
curl https://dev.to/api/recommended_articles_lists/0 \
  -X PATCH \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "name": "string",
    "placement_area": "string",
    "expires_at": "1970-01-01T00:00:00Z",
    "user_id": 0,
    "article_ids": [
      0
    ]
  }'
```

`PATCH /api/recommended_articles_lists/{id}`

Update an existing recommended articles list by ID. Requires Admin credentials.

> Body parameter

```json
{
  "name": "string",
  "placement_area": "string",
  "expires_at": "1970-01-01T00:00:00Z",
  "user_id": 0,
  "article_ids": [
    0
  ]
}
```

<h3 id="update-a-recommended-articles-list-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer|true|Unique list numeric ID.|
|body|body|object|false|Updated list parameters.|
|» name|body|string|false|none|
|» placement_area|body|string|false|none|
|» expires_at|body|string(date-time)|false|none|
|» user_id|body|integer|false|none|
|» article_ids|body|[integer]|false|none|

> Example responses

> 200 Response

```json
{
  "id": 0,
  "name": "string",
  "placement_area": "string",
  "expires_at": "1970-01-01T00:00:00Z",
  "user_id": 0,
  "article_ids": [
    0
  ],
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z"
}
```

<h3 id="update-a-recommended-articles-list-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|[RecommendedArticlesList](#schemarecommendedarticleslist)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

<h1 id="forem-api-v1-requestredirects">request_redirects</h1>

## Retrieve all request redirects (Admin)

> Code samples

```bash
curl https://dev.to/api/admin/request_redirects \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/admin/request_redirects`

Retrieve a list of all request redirects configured on the platform.

### Redirects Overview:
- Redirects map incoming HTTP request paths or domains to specific target destination URLs (301 or 302 redirects).
- Primarily used for managing vanity URLs, legacy path support, or domain migrations.
- Requires Administrator privileges.

<h3 id="retrieve-all-request-redirects-admin-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|page|query|integer|false|Pagination page index.|
|per_page|query|integer|false|Number of items to return per page.|

> Example responses

> 200 Response

```json
[
  {
    "id": 0,
    "original_url": "string",
    "destination_url": "string",
    "request_domain": "string",
    "created_at": "1970-01-01T00:00:00Z",
    "updated_at": "1970-01-01T00:00:00Z"
  }
]
```

<h3 id="retrieve-all-request-redirects-admin-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|Inline|

<h3 id="retrieve-all-request-redirects-admin-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[RequestRedirect](#schemarequestredirect)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Create a request redirect (Admin)

> Code samples

```bash
curl https://dev.to/api/admin/request_redirects \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "request_redirect": {
      "original_url": "string",
      "destination_url": "string",
      "request_domain": "string"
    }
  }'
```

`POST /api/admin/request_redirects`

Create a new request redirect route. Requires Administrator privileges.

### Body Parameter Guidelines:
- **original_url**: The source path (e.g. `/old-page`) to intercept.
- **destination_url**: The target destination (e.g. `https://myforem.com/new-page`) to redirect users to.
- **request_domain**: The domain scope (e.g. `dev.to`) where this redirect rule applies.

> Body parameter

```json
{
  "request_redirect": {
    "original_url": "string",
    "destination_url": "string",
    "request_domain": "string"
  }
}
```

<h3 id="create-a-request-redirect-admin-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|Redirect routing parameters.|
|» request_redirect|body|object|false|none|
|» » original_url|body|string|true|none|
|» » destination_url|body|string|true|none|
|» » request_domain|body|string|true|none|

> Example responses

> 201 Response

```json
{
  "id": 0,
  "original_url": "string",
  "destination_url": "string",
  "request_domain": "string",
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z"
}
```

<h3 id="create-a-request-redirect-admin-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|created|[RequestRedirect](#schemarequestredirect)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Retrieve a request redirect's details (Admin)

> Code samples

```bash
curl https://dev.to/api/admin/request_redirects/0 \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/admin/request_redirects/{id}`

Retrieve details of a single request redirect route by ID. Requires Admin credentials.

<h3 id="retrieve-a-request-redirects-details-admin-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer|true|Unique redirect ID.|

> Example responses

> 200 Response

```json
{
  "id": 0,
  "original_url": "string",
  "destination_url": "string",
  "request_domain": "string",
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z"
}
```

<h3 id="retrieve-a-request-redirects-details-admin-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|[RequestRedirect](#schemarequestredirect)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Delete a request redirect (Admin)

> Code samples

```bash
curl https://dev.to/api/admin/request_redirects/0 \
  -X DELETE \
  -H "api-key: ${API_KEY}"
```

`DELETE /api/admin/request_redirects/{id}`

Delete a request redirect route, disabling the routing intercept immediately. Requires Admin credentials.

<h3 id="delete-a-request-redirect-admin-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer|true|Unique redirect ID to delete.|

<h3 id="delete-a-request-redirect-admin-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|no content|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Update a request redirect (Admin)

> Code samples

```bash
curl https://dev.to/api/admin/request_redirects/0 \
  -X PATCH \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "request_redirect": {
      "original_url": "string",
      "destination_url": "string",
      "request_domain": "string"
    }
  }'
```

`PATCH /api/admin/request_redirects/{id}`

Update details (paths or domain scope) of an existing redirect route by ID. Requires Admin credentials.

> Body parameter

```json
{
  "request_redirect": {
    "original_url": "string",
    "destination_url": "string",
    "request_domain": "string"
  }
}
```

<h3 id="update-a-request-redirect-admin-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer|true|Unique redirect ID to update.|
|body|body|object|false|Updated redirect routing parameters.|
|» request_redirect|body|object|false|none|
|» » original_url|body|string|false|none|
|» » destination_url|body|string|false|none|
|» » request_domain|body|string|false|none|

> Example responses

> 200 Response

```json
{
  "id": 0,
  "original_url": "string",
  "destination_url": "string",
  "request_domain": "string",
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z"
}
```

<h3 id="update-a-request-redirect-admin-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|[RequestRedirect](#schemarequestredirect)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

<h1 id="forem-api-v1-subforems">subforems</h1>

## Retrieve all discoverable subforems

> Code samples

```bash
curl https://dev.to/api/subforems \
  -H 'Accept: application/json'
```

`GET /api/subforems`

Retrieve a list of all discoverable subforems/communities.

### Subforems Overview:
- Subforems represent distinct sub-communities or specialized sections hosted within the Forem instance.
- Bypasses authentication (can be accessed publicly).
- Returns list of names, slugs, color schemes, and target interests.

> Example responses

> 200 Response

```json
[
  {
    "id": 0,
    "domain": "string",
    "root": true,
    "name": "string",
    "description": "string",
    "logo_image_url": "string",
    "cover_image_url": "string"
  }
]
```

<h3 id="retrieve-all-discoverable-subforems-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|Inline|

<h3 id="retrieve-all-discoverable-subforems-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[Subforem](#schemasubforem)]|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

<h1 id="forem-api-v1-surveys">surveys</h1>

## List surveys

<a id="opIdgetSurveys"></a>

> Code samples

```bash
curl https://dev.to/api/surveys \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/surveys`

Retrieve a list of surveys configured on the platform.

### Surveys Overview:
- Surveys are admin-defined questionnaires consisting of multiple choice or text polls.
- Requires Administrator authorization.
- Supports standard pagination controls and active status filtering.

<h3 id="list-surveys-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|page|query|integer(int32)|false|Pagination page|
|per_page|query|integer(int32)|false|Page size (the number of items to return per page). The default maximum value can be overridden by "API_PER_PAGE_MAX" environment variable.|
|active|query|boolean|false|Filter by active status. Omit to return all surveys.|

> Example responses

> 200 Response

```json
[
  {
    "type_of": "survey",
    "id": 0,
    "title": "string",
    "slug": "string",
    "survey_type_of": "community_pulse",
    "active": true,
    "display_title": true,
    "allow_resubmission": true,
    "daily_email_distributions": 0,
    "extra_email_context_paragraph": "string",
    "target_response_count": 0,
    "target_completion_date": "1970-01-01T00:00:00Z",
    "created_at": "1970-01-01T00:00:00Z",
    "updated_at": "1970-01-01T00:00:00Z"
  }
]
```

<h3 id="list-surveys-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A list of surveys|Inline|
|401|Unauthorized|Unauthorized|None|

<h3 id="list-surveys-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[Survey](#schemasurvey)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Create a survey

> Code samples

```bash
curl https://dev.to/api/surveys \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "survey": {
      "title": "string",
      "survey_type_of": "community_pulse",
      "type_of": "community_pulse",
      "active": true,
      "display_title": true,
      "allow_resubmission": true,
      "daily_email_distributions": 0,
      "extra_email_context_paragraph": "string",
      "target_response_count": 0,
      "target_completion_date": "1970-01-01T00:00:00Z",
      "polls": [
        {
          "id": 0,
          "prompt_markdown": "string",
          "poll_type_of": "single_choice",
          "type_of": "single_choice",
          "position": 0,
          "scale_min": 0,
          "scale_max": 0,
          "_destroy": true,
          "poll_options": [
            {
              "id": 0,
              "markdown": "string",
              "supplementary_text": "string",
              "position": 0,
              "_destroy": true
            }
          ]
        }
      ]
    }
  }'
```

`POST /api/surveys`

Create a new survey with optional nested polls and poll options. Requires Administrator privileges.

> Body parameter

```json
{
  "survey": {
    "title": "string",
    "survey_type_of": "community_pulse",
    "type_of": "community_pulse",
    "active": true,
    "display_title": true,
    "allow_resubmission": true,
    "daily_email_distributions": 0,
    "extra_email_context_paragraph": "string",
    "target_response_count": 0,
    "target_completion_date": "1970-01-01T00:00:00Z",
    "polls": [
      {
        "id": 0,
        "prompt_markdown": "string",
        "poll_type_of": "single_choice",
        "type_of": "single_choice",
        "position": 0,
        "scale_min": 0,
        "scale_max": 0,
        "_destroy": true,
        "poll_options": [
          {
            "id": 0,
            "markdown": "string",
            "supplementary_text": "string",
            "position": 0,
            "_destroy": true
          }
        ]
      }
    ]
  }
}
```

<h3 id="create-a-survey-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[SurveyInput](#schemasurveyinput)|false|Survey properties to create.|
|» survey|body|object|true|none|
|» » title|body|string|false|Title of the survey|
|» » survey_type_of|body|string|false|Survey category|
|» » type_of|body|string|false|Survey category (alias of survey_type_of)|
|» » active|body|boolean|false|Whether the survey is active|
|» » display_title|body|boolean|false|Whether to show the title to respondents|
|» » allow_resubmission|body|boolean|false|Whether users can submit multiple times|
|» » daily_email_distributions|body|integer(int32)|false|Daily email distributions count|
|» » extra_email_context_paragraph|body|string \| null|false|Optional context paragraph for emails|
|» » target_response_count|body|integer(int32)|false|Target response count|
|» » target_completion_date|body|string(date-time) \| null|false|Target completion date in the future|
|» » polls|body|[object]|false|none|
|» » » id|body|integer(int64)|false|ID of the poll to update, omit for new polls|
|» » » prompt_markdown|body|string|false|Question text in markdown|
|» » » poll_type_of|body|string|false|Poll type|
|» » » type_of|body|string|false|Poll type (alias of poll_type_of)|
|» » » position|body|integer(int32)|false|Display order within survey|
|» » » scale_min|body|integer(int32)|false|Minimum value for scale polls|
|» » » scale_max|body|integer(int32)|false|Maximum value for scale polls|
|» » » _destroy|body|boolean|false|Set to true to destroy this poll|
|» » » poll_options|body|[object]|false|none|
|» » » » id|body|integer(int64)|false|ID of the option to update, omit for new options|
|» » » » markdown|body|string|false|Option markdown text|
|» » » » supplementary_text|body|string|false|Optional supplementary text|
|» » » » position|body|integer(int32)|false|Display order within poll|
|» » » » _destroy|body|boolean|false|Set to true to destroy this option|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» » survey_type_of|community_pulse|
|» » survey_type_of|industry|
|» » survey_type_of|fun|
|» » survey_type_of|beta_testing|
|» » type_of|community_pulse|
|» » type_of|industry|
|» » type_of|fun|
|» » type_of|beta_testing|
|» » » poll_type_of|single_choice|
|» » » poll_type_of|multiple_choice|
|» » » poll_type_of|scale|
|» » » poll_type_of|text_input|
|» » » type_of|single_choice|
|» » » type_of|multiple_choice|
|» » » type_of|scale|
|» » » type_of|text_input|

> Example responses

> 201 Response

```json
{
  "type_of": "survey",
  "id": 0,
  "title": "string",
  "slug": "string",
  "survey_type_of": "community_pulse",
  "active": true,
  "display_title": true,
  "allow_resubmission": true,
  "daily_email_distributions": 0,
  "extra_email_context_paragraph": "string",
  "target_response_count": 0,
  "target_completion_date": "1970-01-01T00:00:00Z",
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z",
  "polls": [
    {
      "type_of": "poll",
      "id": 0,
      "prompt_markdown": "string",
      "prompt_html": "string",
      "poll_type_of": "single_choice",
      "position": 0,
      "poll_votes_count": 0,
      "poll_skips_count": 0,
      "poll_options_count": 0,
      "scale_min": 0,
      "scale_max": 0,
      "created_at": "1970-01-01T00:00:00Z",
      "updated_at": "1970-01-01T00:00:00Z",
      "poll_options": [
        {
          "type_of": "poll_option",
          "id": 0,
          "markdown": "string",
          "processed_html": "string",
          "position": 0,
          "poll_votes_count": 0,
          "supplementary_text": "string"
        }
      ]
    }
  ]
}
```

<h3 id="create-a-survey-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Created|[SurveyWithPolls](#schemasurveywithpolls)|
|401|Unauthorized|Unauthorized|None|
|422|Unprocessable Entity|Unprocessable Entity|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## A survey with polls

<a id="opIdgetSurveyByIdOrSlug"></a>

> Code samples

```bash
curl https://dev.to/api/surveys/community-pulse-2026 \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/surveys/{id_or_slug}`

Retrieve a single survey (by ID or slug) with its nested structure.

### Nested Format Details:
- Returns the target Survey object including all associated Polls, multiple choice options, and configuration states.
- Requires Administrator authorization.

<h3 id="a-survey-with-polls-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id_or_slug|path|string|true|The ID or slug of the survey.|

> Example responses

> 200 Response

```json
{
  "type_of": "survey",
  "id": 0,
  "title": "string",
  "slug": "string",
  "survey_type_of": "community_pulse",
  "active": true,
  "display_title": true,
  "allow_resubmission": true,
  "daily_email_distributions": 0,
  "extra_email_context_paragraph": "string",
  "target_response_count": 0,
  "target_completion_date": "1970-01-01T00:00:00Z",
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z",
  "polls": [
    {
      "type_of": "poll",
      "id": 0,
      "prompt_markdown": "string",
      "prompt_html": "string",
      "poll_type_of": "single_choice",
      "position": 0,
      "poll_votes_count": 0,
      "poll_skips_count": 0,
      "poll_options_count": 0,
      "scale_min": 0,
      "scale_max": 0,
      "created_at": "1970-01-01T00:00:00Z",
      "updated_at": "1970-01-01T00:00:00Z",
      "poll_options": [
        {
          "type_of": "poll_option",
          "id": 0,
          "markdown": "string",
          "processed_html": "string",
          "position": 0,
          "poll_votes_count": 0,
          "supplementary_text": "string"
        }
      ]
    }
  ]
}
```

<h3 id="a-survey-with-polls-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A survey with nested polls and options|[SurveyWithPolls](#schemasurveywithpolls)|
|401|Unauthorized|Unauthorized|None|
|404|Not Found|Not found|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Delete a survey

> Code samples

```bash
curl https://dev.to/api/surveys/string \
  -X DELETE \
  -H "api-key: ${API_KEY}"
```

`DELETE /api/surveys/{id_or_slug}`

Delete an existing survey. Requires Administrator privileges.

<h3 id="delete-a-survey-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id_or_slug|path|string|true|The ID or slug of the survey.|

<h3 id="delete-a-survey-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|No Content|None|
|401|Unauthorized|Unauthorized|None|
|404|Not Found|Not Found|None|
|422|Unprocessable Entity|Unprocessable Entity|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Update a survey

> Code samples

```bash
curl https://dev.to/api/surveys/string \
  -X PATCH \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "survey": {
      "title": "string",
      "survey_type_of": "community_pulse",
      "type_of": "community_pulse",
      "active": true,
      "display_title": true,
      "allow_resubmission": true,
      "daily_email_distributions": 0,
      "extra_email_context_paragraph": "string",
      "target_response_count": 0,
      "target_completion_date": "1970-01-01T00:00:00Z",
      "polls": [
        {
          "id": 0,
          "prompt_markdown": "string",
          "poll_type_of": "single_choice",
          "type_of": "single_choice",
          "position": 0,
          "scale_min": 0,
          "scale_max": 0,
          "_destroy": true,
          "poll_options": [
            {
              "id": 0,
              "markdown": "string",
              "supplementary_text": "string",
              "position": 0,
              "_destroy": true
            }
          ]
        }
      ]
    }
  }'
```

`PATCH /api/surveys/{id_or_slug}`

Update an existing survey, including its polls and options. Requires Administrator privileges.

> Body parameter

```json
{
  "survey": {
    "title": "string",
    "survey_type_of": "community_pulse",
    "type_of": "community_pulse",
    "active": true,
    "display_title": true,
    "allow_resubmission": true,
    "daily_email_distributions": 0,
    "extra_email_context_paragraph": "string",
    "target_response_count": 0,
    "target_completion_date": "1970-01-01T00:00:00Z",
    "polls": [
      {
        "id": 0,
        "prompt_markdown": "string",
        "poll_type_of": "single_choice",
        "type_of": "single_choice",
        "position": 0,
        "scale_min": 0,
        "scale_max": 0,
        "_destroy": true,
        "poll_options": [
          {
            "id": 0,
            "markdown": "string",
            "supplementary_text": "string",
            "position": 0,
            "_destroy": true
          }
        ]
      }
    ]
  }
}
```

<h3 id="update-a-survey-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id_or_slug|path|string|true|The ID or slug of the survey.|
|body|body|[SurveyInput](#schemasurveyinput)|false|Survey properties to update.|
|» survey|body|object|true|none|
|» » title|body|string|false|Title of the survey|
|» » survey_type_of|body|string|false|Survey category|
|» » type_of|body|string|false|Survey category (alias of survey_type_of)|
|» » active|body|boolean|false|Whether the survey is active|
|» » display_title|body|boolean|false|Whether to show the title to respondents|
|» » allow_resubmission|body|boolean|false|Whether users can submit multiple times|
|» » daily_email_distributions|body|integer(int32)|false|Daily email distributions count|
|» » extra_email_context_paragraph|body|string \| null|false|Optional context paragraph for emails|
|» » target_response_count|body|integer(int32)|false|Target response count|
|» » target_completion_date|body|string(date-time) \| null|false|Target completion date in the future|
|» » polls|body|[object]|false|none|
|» » » id|body|integer(int64)|false|ID of the poll to update, omit for new polls|
|» » » prompt_markdown|body|string|false|Question text in markdown|
|» » » poll_type_of|body|string|false|Poll type|
|» » » type_of|body|string|false|Poll type (alias of poll_type_of)|
|» » » position|body|integer(int32)|false|Display order within survey|
|» » » scale_min|body|integer(int32)|false|Minimum value for scale polls|
|» » » scale_max|body|integer(int32)|false|Maximum value for scale polls|
|» » » _destroy|body|boolean|false|Set to true to destroy this poll|
|» » » poll_options|body|[object]|false|none|
|» » » » id|body|integer(int64)|false|ID of the option to update, omit for new options|
|» » » » markdown|body|string|false|Option markdown text|
|» » » » supplementary_text|body|string|false|Optional supplementary text|
|» » » » position|body|integer(int32)|false|Display order within poll|
|» » » » _destroy|body|boolean|false|Set to true to destroy this option|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» » survey_type_of|community_pulse|
|» » survey_type_of|industry|
|» » survey_type_of|fun|
|» » survey_type_of|beta_testing|
|» » type_of|community_pulse|
|» » type_of|industry|
|» » type_of|fun|
|» » type_of|beta_testing|
|» » » poll_type_of|single_choice|
|» » » poll_type_of|multiple_choice|
|» » » poll_type_of|scale|
|» » » poll_type_of|text_input|
|» » » type_of|single_choice|
|» » » type_of|multiple_choice|
|» » » type_of|scale|
|» » » type_of|text_input|

> Example responses

> 200 Response

```json
{
  "type_of": "survey",
  "id": 0,
  "title": "string",
  "slug": "string",
  "survey_type_of": "community_pulse",
  "active": true,
  "display_title": true,
  "allow_resubmission": true,
  "daily_email_distributions": 0,
  "extra_email_context_paragraph": "string",
  "target_response_count": 0,
  "target_completion_date": "1970-01-01T00:00:00Z",
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z",
  "polls": [
    {
      "type_of": "poll",
      "id": 0,
      "prompt_markdown": "string",
      "prompt_html": "string",
      "poll_type_of": "single_choice",
      "position": 0,
      "poll_votes_count": 0,
      "poll_skips_count": 0,
      "poll_options_count": 0,
      "scale_min": 0,
      "scale_max": 0,
      "created_at": "1970-01-01T00:00:00Z",
      "updated_at": "1970-01-01T00:00:00Z",
      "poll_options": [
        {
          "type_of": "poll_option",
          "id": 0,
          "markdown": "string",
          "processed_html": "string",
          "position": 0,
          "poll_votes_count": 0,
          "supplementary_text": "string"
        }
      ]
    }
  ]
}
```

<h3 id="update-a-survey-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Successful|[SurveyWithPolls](#schemasurveywithpolls)|
|401|Unauthorized|Unauthorized|None|
|404|Not Found|Not Found|None|
|422|Unprocessable Entity|Unprocessable Entity|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Survey poll votes

<a id="opIdgetSurveyPollVotes"></a>

> Code samples

```bash
curl https://dev.to/api/surveys/string/poll_votes \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/surveys/{id_or_slug}/poll_votes`

Retrieve multiple-choice poll votes for a specific survey.

### Cursor Pagination Tip:
- Uses cursor-based pagination to safely stream high volumes of voting records.
- Specify the `after` query parameter with the last retrieved record ID to get the next page.
- Requires Administrator authorization.

<h3 id="survey-poll-votes-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id_or_slug|path|string|true|The ID or slug of the survey.|
|per_page|query|integer(int32)|false|Page size (the number of items to return per page). The default maximum value can be overridden by "API_PER_PAGE_MAX" environment variable.|
|after|query|integer|false|Return only votes with an ID greater than this value.|

> Example responses

> 200 Response

```json
[
  {
    "type_of": "poll_vote",
    "id": 0,
    "poll_id": 0,
    "poll_option_id": 0,
    "user_id": 0,
    "user_email": "user@example.com",
    "session_start": 0,
    "created_at": "1970-01-01T00:00:00Z"
  }
]
```

<h3 id="survey-poll-votes-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Poll votes|Inline|
|401|Unauthorized|Unauthorized|None|
|404|Not Found|Not found|None|

<h3 id="survey-poll-votes-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[PollVote](#schemapollvote)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Survey poll text responses

<a id="opIdgetSurveyPollTextResponses"></a>

> Code samples

```bash
curl https://dev.to/api/surveys/string/poll_text_responses \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/surveys/{id_or_slug}/poll_text_responses`

Retrieve free-text poll responses for a specific survey.

### Integration & Cursor Tip:
- Fetches written user answers for text-input questions.
- Uses cursor-based pagination (`after` query param) to stream responses.
- Requires Administrator authorization.

<h3 id="survey-poll-text-responses-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id_or_slug|path|string|true|The ID or slug of the survey.|
|per_page|query|integer(int32)|false|Page size (the number of items to return per page). The default maximum value can be overridden by "API_PER_PAGE_MAX" environment variable.|
|after|query|integer|false|Return only text responses with an ID greater than this value.|

> Example responses

> 200 Response

```json
[
  {
    "type_of": "poll_text_response",
    "id": 0,
    "poll_id": 0,
    "user_id": 0,
    "user_email": "user@example.com",
    "text_content": "string",
    "session_start": 0,
    "created_at": "1970-01-01T00:00:00Z"
  }
]
```

<h3 id="survey-poll-text-responses-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Poll text responses|Inline|
|401|Unauthorized|Unauthorized|None|
|404|Not Found|Not found|None|

<h3 id="survey-poll-text-responses-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[PollTextResponse](#schemapolltextresponse)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

<h1 id="forem-api-v1-tags">tags</h1>

## Tags

<a id="opIdgetTags"></a>

> Code samples

```bash
curl https://dev.to/api/tags \
  -H 'Accept: application/json'
```

`GET /api/tags`

Retrieve a list of tags used on the platform, ordered by popularity.

### Integration Tips:
- Bypasses authentication (can be accessed publicly).
- Ordered by overall popularity/usage metrics on the platform.
- Useful for autocomplete inputs in article editors and tag selection screens in settings.
- Supports global navigation and explore lists.
- Pass `name` to look up one tag by its exact name, for example to find its ID.
  The lookup also finds tags that are not supported.

It supports pagination, each page will contain 10 tags by default.

<h3 id="tags-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|page|query|integer(int32)|false|Pagination page|
|per_page|query|integer(int32)|false|Page size (the number of items to return per page). The default maximum value can be overridden by "API_PER_PAGE_MAX" environment variable.|
|name|query|string|false|Return only the tag with this exact name (case-insensitive).  The result is an empty list if there is no such tag.|

> Example responses

> 200 Response

```json
[
  {
    "id": 0,
    "name": "string",
    "bg_color_hex": "string",
    "text_color_hex": "string",
    "short_summary": "string"
  }
]
```

<h3 id="tags-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A List of all tags|Inline|

<h3 id="tags-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[Tag](#schematag)]|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Create a tag

<a id="opIdcreateTag"></a>

> Code samples

```bash
curl https://dev.to/api/tags \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "name": "javascript",
    "pretty_name": "string",
    "short_summary": "string",
    "wiki_body_markdown": "string",
    "supported": true,
    "bg_color_hex": "#1E90FF",
    "text_color_hex": "#FFFFFF",
    "context_note_instructions": "string"
  }'
```

`POST /api/tags`

Create a tag before it appears on an article.

Requires an API key for an admin, super admin, or single resource admin on Tag.  Each successful creation writes an admin API audit entry.
Accepts a required alphanumeric name of at most 30 characters, plus the optional fields accepted by tag update.
Returns the same fields as tag update.  A duplicate name returns 422 with an error and the existing tag's id, without changing that tag.

> Body parameter

```json
{
  "name": "javascript",
  "pretty_name": "string",
  "short_summary": "string",
  "wiki_body_markdown": "string",
  "supported": true,
  "bg_color_hex": "#1E90FF",
  "text_color_hex": "#FFFFFF",
  "context_note_instructions": "string"
}
```

<h3 id="create-a-tag-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|true|Tag name and optional display fields|
|» name|body|string|true|none|
|» pretty_name|body|string \| null|false|none|
|» short_summary|body|string \| null|false|none|
|» wiki_body_markdown|body|string \| null|false|none|
|» supported|body|boolean|false|none|
|» bg_color_hex|body|string \| null|false|none|
|» text_color_hex|body|string \| null|false|none|
|» context_note_instructions|body|string \| null|false|none|

> Example responses

> 201 Response

```json
{
  "id": 0,
  "name": "string",
  "pretty_name": "string",
  "short_summary": "string",
  "supported": true,
  "wiki_body_markdown": "string",
  "context_note_instructions": "string",
  "bg_color_hex": "string",
  "text_color_hex": "string"
}
```

> 422 Response

```json
{
  "error": "string",
  "status": 422,
  "id": 0
}
```

<h3 id="create-a-tag-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|The created tag|[ExtendedTag](#schemaextendedtag)|
|401|Unauthorized|Unauthorized|None|
|422|Unprocessable Entity|Invalid tag or duplicate name|Inline|

<h3 id="create-a-tag-responseschema">Response Schema</h3>

Status Code **422**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|error|string|true|none|none|
|status|integer|true|none|none|
|id|integer|false|none|Existing tag id, present only for duplicate names|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Supported tags

<a id="opIdgetSupportedTags"></a>

> Code samples

```bash
curl https://dev.to/api/tags/supported \
  -H 'Accept: application/json'
```

`GET /api/tags/supported`

Retrieve every tag supported on the platform (or current subforem), ordered by popularity.

### Integration Tips:
- Bypasses authentication (can be accessed publicly).
- Not paginated: returns the complete list of supported tags in a single response.
- Edge cached; changes to a tag's supported status are purged from the cache automatically.

> Example responses

> 200 Response

```json
[
  {
    "id": 0,
    "name": "string",
    "bg_color_hex": "string",
    "text_color_hex": "string",
    "short_summary": "string"
  }
]
```

<h3 id="supported-tags-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A List of all supported tags|Inline|

<h3 id="supported-tags-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[Tag](#schematag)]|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Update a tag

<a id="opIdupdateTag"></a>

> Code samples

```bash
curl https://dev.to/api/tags/1 \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "pretty_name": "string",
    "short_summary": "string",
    "wiki_body_markdown": "string",
    "supported": true,
    "bg_color_hex": "#1E90FF",
    "text_color_hex": "#FFFFFF",
    "context_note_instructions": "string"
  }'
```

`PUT /api/tags/{id}`

Update a tag's display details and wiki by ID.

Requires an API key that belongs to a super admin, an admin, or a user with the `single_resource_admin` role on Tag. Each update is written to the admin API audit log.

### Body Parameter Guidelines:
- All fields are optional; only the fields you send are changed.
- **pretty_name**: Display name for the tag, e.g. `JavaScript` for `javascript`.
- **short_summary**: Short description shown with the tag.
- **wiki_body_markdown**: Markdown body of the tag's wiki.
- **supported**: Whether the tag is supported on the platform.
- **bg_color_hex** / **text_color_hex**: Tag colors as hexadecimal values, e.g. `#1E90FF`.
- **context_note_instructions**: Instructions shown to people who add a context note to a post with this tag.

The tag's `name` cannot be changed. The response has the fields of an item in `GET /api/tags` plus every editable field, so callers can confirm the edit.

> Body parameter

```json
{
  "pretty_name": "string",
  "short_summary": "string",
  "wiki_body_markdown": "string",
  "supported": true,
  "bg_color_hex": "#1E90FF",
  "text_color_hex": "#FFFFFF",
  "context_note_instructions": "string"
}
```

<h3 id="update-a-tag-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer(int64)|true|The ID of the tag to update.|
|body|body|object|true|Tag fields to update|
|» pretty_name|body|string \| null|false|none|
|» short_summary|body|string \| null|false|none|
|» wiki_body_markdown|body|string \| null|false|none|
|» supported|body|boolean|false|none|
|» bg_color_hex|body|string \| null|false|none|
|» text_color_hex|body|string \| null|false|none|
|» context_note_instructions|body|string \| null|false|none|

> Example responses

> 200 Response

```json
{
  "id": 0,
  "name": "string",
  "pretty_name": "string",
  "short_summary": "string",
  "supported": true,
  "wiki_body_markdown": "string",
  "context_note_instructions": "string",
  "bg_color_hex": "string",
  "text_color_hex": "string"
}
```

<h3 id="update-a-tag-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|The updated tag|[ExtendedTag](#schemaextendedtag)|
|401|Unauthorized|Unauthorized|None|
|404|Not Found|Tag not found|None|
|422|Unprocessable Entity|Unprocessable entity|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Add a tag moderator

<a id="opIdaddTagModerator"></a>

> Code samples

```bash
curl https://dev.to/api/tags/1/moderators \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "user_id": 1,
    "username": "ben"
  }'
```

`POST /api/tags/{id}/moderators`

Make a user a moderator of a tag, with the same effects as adding them on the admin tag page: the tag moderator role, the trusted role, tag moderator newsletter emails, a confirmation email, and the tag marked as supported.

Requires an API key for an admin, super admin, or single resource admin on Tag.  Each successful change writes an admin API audit entry.
Returns 422 if the user is already a moderator of the tag.

> Body parameter

```json
{
  "user_id": 1,
  "username": "ben"
}
```

<h3 id="add-a-tag-moderator-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer(int64)|true|The ID of the tag.|
|body|body|object|true|The user, by `user_id` or `username`.  `user_id` is used if both are sent.|
|» user_id|body|integer(int64)|false|none|
|» username|body|string|false|none|

> Example responses

> 201 Response

```json
{
  "tag_id": 0,
  "tag_name": "string",
  "user_id": 0,
  "username": "string"
}
```

<h3 id="add-a-tag-moderator-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|The moderator was added|Inline|
|401|Unauthorized|Unauthorized|None|
|404|Not Found|Tag or user not found|None|
|422|Unprocessable Entity|The user is already a moderator of the tag|None|

<h3 id="add-a-tag-moderator-responseschema">Response Schema</h3>

Status Code **201**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|tag_id|integer(int64)|true|none|none|
|tag_name|string|true|none|none|
|user_id|integer(int64)|true|none|none|
|username|string|true|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Remove a tag moderator

<a id="opIdremoveTagModerator"></a>

> Code samples

```bash
curl https://dev.to/api/tags/1/moderators \
  -X DELETE \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "user_id": 1,
    "username": "ben"
  }'
```

`DELETE /api/tags/{id}/moderators`

Remove a user's moderator role on a tag, with the same effects as removing them on the admin tag page.

Requires an API key for an admin, super admin, or single resource admin on Tag.  Each successful change writes an admin API audit entry.
Returns 422 if the user is not a moderator of the tag.

> Body parameter

```json
{
  "user_id": 1,
  "username": "ben"
}
```

<h3 id="remove-a-tag-moderator-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer(int64)|true|The ID of the tag.|
|body|body|object|true|The user, by `user_id` or `username`.  `user_id` is used if both are sent.|
|» user_id|body|integer(int64)|false|none|
|» username|body|string|false|none|

> Example responses

> 200 Response

```json
{
  "tag_id": 0,
  "tag_name": "string",
  "user_id": 0,
  "username": "string"
}
```

<h3 id="remove-a-tag-moderator-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|The moderator was removed|Inline|
|401|Unauthorized|Unauthorized|None|
|404|Not Found|Tag or user not found|None|
|422|Unprocessable Entity|The user is not a moderator of the tag|None|

<h3 id="remove-a-tag-moderator-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|tag_id|integer(int64)|true|none|none|
|tag_name|string|true|none|none|
|user_id|integer(int64)|true|none|none|
|username|string|true|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

<h1 id="forem-api-v1-trends">trends</h1>

## Trends

<a id="opIdgetTrends"></a>

> Code samples

```bash
curl https://dev.to/api/trends \
  -H 'Accept: application/json'
```

`GET /api/trends`

Retrieve a list of active trends.

### Trends Overview & Score Calculation:
- Trends represent hot topics or semantic themes currently being heavily discussed in the community.
- They are computed by clustering semantic concept embeddings of recently published articles.
- The `score` reflects the volume and engagement (views, comments, reactions) of articles associated with the trend.
- Returned trends are ordered by score and recency.
- Publicly accessible without authentication.

It supports pagination, each page will contain 10 trends by default.

<h3 id="trends-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|page|query|integer(int32)|false|Pagination page|
|per_page|query|integer(int32)|false|Page size (the number of items to return per page). The default maximum value can be overridden by "API_PER_PAGE_MAX" environment variable.|

> Example responses

> 200 Response

```json
[
  {
    "type_of": "string",
    "id": 0,
    "name": "string",
    "slug": "string",
    "description": "string",
    "key_questions": [
      "string"
    ],
    "score": 0,
    "articles_count": 0,
    "cover_image": "http://example.com",
    "first_observed_at": "1970-01-01T00:00:00Z",
    "last_observed_at": "1970-01-01T00:00:00Z",
    "created_at": "1970-01-01T00:00:00Z",
    "updated_at": "1970-01-01T00:00:00Z"
  }
]
```

<h3 id="trends-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A List of Trends|Inline|

<h3 id="trends-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[Trend](#schematrend)]|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## A Trend

<a id="opIdgetTrend"></a>

> Code samples

```bash
curl https://dev.to/api/trends/ruby-3-4-release \
  -H 'Accept: application/json'
```

`GET /api/trends/{id_or_slug}`

Retrieve details of a single trend using either its numeric ID or unique slug.

### Usage Guidance:
- Useful for loading details of a trending topic (description, score, and slug details) to render header sections on trending tag or topic pages.

<h3 id="a-trend-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id_or_slug|path|string|true|The ID or slug of the trend to retrieve.|

> Example responses

> 200 Response

```json
{}
```

<h3 id="a-trend-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A Trend|Inline|
|404|Not Found|Trend Not Found|None|

<aside class="success">
This operation does not require authentication
</aside>

## Articles in a Trend

<a id="opIdgetTrendArticles"></a>

> Code samples

```bash
curl https://dev.to/api/trends/ruby-3-4-release/articles \
  -H 'Accept: application/json'
```

`GET /api/trends/{trend_id_or_slug}/articles`

Retrieve a list of published articles belonging to a trend.

### Article Ordering & Proximity:
- Articles are mapped to trends based on their embedding distance to the trend's centroid.
- Returned articles are ordered by proximity/similarity (distance) first (most relevant posts first), and then by overall article engagement score.
- Supports pagination, each page will contain 10 articles by default.

<h3 id="articles-in-a-trend-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|trend_id_or_slug|path|string|true|The ID or slug of the trend to retrieve articles for.|
|page|query|integer(int32)|false|Pagination page|
|per_page|query|integer(int32)|false|Page size (the number of items to return per page). The default maximum value can be overridden by "API_PER_PAGE_MAX" environment variable.|

> Example responses

> 200 Response

```json
[
  {
    "type_of": "string",
    "id": 0,
    "title": "string",
    "description": "string",
    "cover_image": "http://example.com",
    "readable_publish_date": "string",
    "social_image": "http://example.com",
    "tag_list": [
      "string"
    ],
    "tags": "string",
    "slug": "string",
    "path": "string",
    "url": "http://example.com",
    "canonical_url": "http://example.com",
    "positive_reactions_count": 0,
    "public_reactions_count": 0,
    "created_at": "1970-01-01T00:00:00Z",
    "edited_at": "1970-01-01T00:00:00Z",
    "crossposted_at": "1970-01-01T00:00:00Z",
    "published_at": "1970-01-01T00:00:00Z",
    "last_comment_at": "1970-01-01T00:00:00Z",
    "published_timestamp": "1970-01-01T00:00:00Z",
    "reading_time_minutes": 0,
    "ai_disclosure_level": "not_disclosed",
    "ai_disclosure_label": "string",
    "user": {
      "name": "string",
      "username": "string",
      "twitter_username": "string",
      "github_username": "string",
      "website_url": "http://example.com",
      "profile_image": "string",
      "profile_image_90": "string"
    },
    "flare_tag": {
      "name": "string",
      "bg_color_hex": "string",
      "text_color_hex": "string"
    },
    "organization": {
      "name": "string",
      "username": "string",
      "slug": "string",
      "profile_image": "http://example.com",
      "profile_image_90": "http://example.com"
    }
  }
]
```

<h3 id="articles-in-a-trend-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A List of Articles in the Trend|Inline|
|404|Not Found|Trend Not Found|None|

<h3 id="articles-in-a-trend-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[ArticleIndex](#schemaarticleindex)]|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

<h1 id="forem-api-v1-users">users</h1>

## Suspend a User

<a id="opIdsuspendUser"></a>

> Code samples

```bash
curl https://dev.to/api/users/1/suspend \
  -X PUT \
  -H "api-key: ${API_KEY}"
```

`PUT /api/users/{id}/suspend`

Suspend a user's account.

### Suspension Details:
- The user associated with the API key must have an `admin` or `moderator` role.
- Assigns the `suspended` role to the user, preventing them from posting new content (articles or comments) while suspended.
- Existing content is not deleted.
- Suspended users are not notified in the UI; if you want them to know, you must notify them explicitly.

<h3 id="suspend-a-user-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer(int32)|true|The unique ID of the user to suspend.|

<h3 id="suspend-a-user-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|User successfully unpublished|None|
|401|Unauthorized|Unauthorized|None|
|404|Not Found|Unknown User ID|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Add limited role for a User

<a id="opIdlimitUser"></a>

> Code samples

```bash
curl https://dev.to/api/users/1/limited \
  -X PUT \
  -H "api-key: ${API_KEY}"
```

`PUT /api/users/{id}/limited`

Limit a user's account permissions.

### Limited Details:
- Requires `admin` or `moderator` privileges.
- Assigns the `limited` role, which rate-limits notifications generated by their actions (such as publishing new posts or comments).
- Does not restrict content creation or delete content.

<h3 id="add-limited-role-for-a-user-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer(int32)|true|The ID of the user to limit.|

<h3 id="add-limited-role-for-a-user-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|User successfully limited|None|
|401|Unauthorized|Unauthorized|None|
|404|Not Found|Unknown User ID|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Remove limited for a User

<a id="opIdunLimitUser"></a>

> Code samples

```bash
curl https://dev.to/api/users/1/limited \
  -X DELETE \
  -H "api-key: ${API_KEY}"
```

`DELETE /api/users/{id}/limited`

Remove the limited role, restoring the user to general privileges. Requires `admin` or `moderator` role.

<h3 id="remove-limited-for-a-user-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer(int32)|true|The ID of the user to un-limit.|

<h3 id="remove-limited-for-a-user-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|User successfully un-limited|None|
|401|Unauthorized|Unauthorized|None|
|404|Not Found|Unknown User ID|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Add spam role for a User

<a id="opIdspamUser"></a>

> Code samples

```bash
curl https://dev.to/api/users/1/spam \
  -X PUT \
  -H "api-key: ${API_KEY}"
```

`PUT /api/users/{id}/spam`

Flag a user as spammer.

### Spam Role Details:
- Requires `admin` or `moderator` privileges.
- Stops the user from creating new posts or comments, acting as a shadowban or block on activity.
- Existing content remains but is hidden from search/feeds.

<h3 id="add-spam-role-for-a-user-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer(int32)|true|The ID of the user to assign the spam role.|

<h3 id="add-spam-role-for-a-user-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|Spam role assigned to the user successfully|None|
|401|Unauthorized|Unauthorized|None|
|404|Not Found|Unknown User ID|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Remove spam role from a User

<a id="opIdunSpamUser"></a>

> Code samples

```bash
curl https://dev.to/api/users/1/spam \
  -X DELETE \
  -H "api-key: ${API_KEY}"
```

`DELETE /api/users/{id}/spam`

Unflag a user as spammer, restoring general permissions. Requires `admin` or `moderator` role.

<h3 id="remove-spam-role-from-a-user-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer(int32)|true|The ID of the user to remove the spam role from.|

<h3 id="remove-spam-role-from-a-user-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|Successfully removed the spam role from a user|None|
|401|Unauthorized|Unauthorized|None|
|404|Not Found|Unknown User ID|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Add trusted role for a User

<a id="opIdtrustUser"></a>

> Code samples

```bash
curl https://dev.to/api/users/1/trusted \
  -X PUT \
  -H "api-key: ${API_KEY}"
```

`PUT /api/users/{id}/trusted`

Assign the trusted role to a user.

### Trusted Role Details:
- Requires `admin` or `moderator` privileges.
- Trusted users gain privileges like casting flag votes on inappropriate content or participating in priority review queues.
- Triggers a system notification and an email to the user.

<h3 id="add-trusted-role-for-a-user-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer(int32)|true|The ID of the user to assign the trusted role.|

<h3 id="add-trusted-role-for-a-user-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|Trusted role assigned to the user successfully|None|
|401|Unauthorized|Unauthorized|None|
|404|Not Found|Unknown User ID|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Remove trusted role from a User

<a id="opIdunTrustUser"></a>

> Code samples

```bash
curl https://dev.to/api/users/1/trusted \
  -X DELETE \
  -H "api-key: ${API_KEY}"
```

`DELETE /api/users/{id}/trusted`

Revoke the trusted role, returning the user to general status. Requires `admin` or `moderator` role.

<h3 id="remove-trusted-role-from-a-user-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer(int32)|true|The ID of the user to remove the trusted role from.|

<h3 id="remove-trusted-role-from-a-user-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|Successfully removed the trusted role from a user|None|
|401|Unauthorized|Unauthorized|None|
|404|Not Found|Unknown User ID|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Add base_subscriber role for a User

<a id="opIdaddBaseSubscriber"></a>

> Code samples

```bash
curl https://dev.to/api/users/1/base_subscriber \
  -X PUT \
  -H "api-key: ${API_KEY}"
```

`PUT /api/users/{id}/base_subscriber`

Assign the base_subscriber role to a user.

### Base Subscriber Details:
- Requires an admin role or the `super_moderator` role.
- Uses the same path as granting "Base Subscriber" in the admin UI: adds the role, adds a note to the user, and sends the user the base subscriber email.
- Idempotent: if the user already has the role, nothing changes (no note, no email) and the response is still 204.

<h3 id="add-basesubscriber-role-for-a-user-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer(int32)|true|The ID of the user to assign the base_subscriber role.|

<h3 id="add-basesubscriber-role-for-a-user-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|base_subscriber role assigned to the user successfully|None|
|401|Unauthorized|Unauthorized|None|
|404|Not Found|Unknown User ID|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Remove base_subscriber role from a User

<a id="opIdremoveBaseSubscriber"></a>

> Code samples

```bash
curl https://dev.to/api/users/1/base_subscriber \
  -X DELETE \
  -H "api-key: ${API_KEY}"
```

`DELETE /api/users/{id}/base_subscriber`

Remove the base_subscriber role from a user. Other roles are not changed. Requires an admin role or the `super_moderator` role.

<h3 id="remove-basesubscriber-role-from-a-user-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer(int32)|true|The ID of the user to remove the base_subscriber role from.|

<h3 id="remove-basesubscriber-role-from-a-user-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|Successfully removed the base_subscriber role from a user|None|
|401|Unauthorized|Unauthorized|None|
|404|Not Found|Unknown User ID|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## The authenticated user

<a id="opIdgetUserMe"></a>

> Code samples

```bash
curl https://dev.to/api/users/me \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/users/me`

Returned only for delegated Bearer tokens, on any Bearer-capable endpoint, when the configured JWKS endpoint cannot be reached or returns an unusable key set and no cached keys remain. Invalid tokens are 401, never 503.

> Example responses

> 200 Response

```json
{}
```

<h3 id="the-authenticated-user-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|Inline|
|401|Unauthorized|Unauthorized|None|
|503|Service Unavailable|Delegated access unavailable|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## A User

<a id="opIdgetUser"></a>

> Code samples

```bash
curl https://dev.to/api/users/string \
  -H 'Accept: application/json'
```

`GET /api/users/{id}`

This endpoint allows the client to retrieve a single user, either by id or by the user's username.

### Path Parameter Options:
- **id**: Can be either the user's unique numerical ID (e.g. `123`) OR the user's string username (e.g. `ben`).
- Note that the returned user object schema (`ExtendedUser`) includes extended profile statistics and social link details.

<h3 id="a-user-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|string|true|The user's unique numerical ID or string username.|

> Example responses

> 200 Response

```json
{}
```

<h3 id="a-user-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|Inline|

<aside class="success">
This operation does not require authentication
</aside>

## Search for users

<a id="opIdsearchUsers"></a>

> Code samples

```bash
curl 'https://dev.to/api/users/search?email=string' \
  -H 'Accept: application/json' \
  -H "api-key: ${API_KEY}"
```

`GET /api/users/search`

Search for a user by email address.

### Permissions & Context:
- Requires administrative privileges (`api-key` of an administrator).
- Used to verify account existence or map email addresses to platform usernames.

<h3 id="search-for-users-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|email|query|string|true|The exact email address of the user to search for.|

> Example responses

> 200 Response

```json
{
  "type_of": "string",
  "id": 0,
  "username": "string",
  "name": "string",
  "summary": "string",
  "twitter_username": "string",
  "github_username": "string",
  "email": "string",
  "website_url": "string",
  "location": "string",
  "joined_at": "string",
  "profile_image": "string",
  "badge_ids": [
    0
  ]
}
```

<h3 id="search-for-users-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|[ExtendedUser](#schemaextendeduser)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Unpublish a User's Articles and Comments

<a id="opIdunpublishUser"></a>

> Code samples

```bash
curl https://dev.to/api/users/1/unpublish \
  -X PUT \
  -H "api-key: ${API_KEY}"
```

`PUT /api/users/{id}/unpublish`

This endpoint allows the client to unpublish all of the articles and comments created by a user.

### Administrative Action:
- Requires the authenticated user to be an Administrator.
- This is a destructive administrative action that immediately unpublishes all posts/comments from public feeds.
- Ideal for handling spam accounts or cleanup operations.

<h3 id="unpublish-a-users-articles-and-comments-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer(int32)|true|The unique numerical ID of the user whose content will be unpublished.|

<h3 id="unpublish-a-users-articles-and-comments-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|User's articles and comments successfully unpublished|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## List all users (Admin)

> Code samples

```bash
curl https://dev.to/api/admin/users \
  -H "api-key: ${API_KEY}"
```

`GET /api/admin/users`

Retrieve a list of all users registered on the platform.

### Permissions & Filters:
- Requires Super Admin privileges.
- Allows filtering by exact `email` or `username`.
- Returns paginated list of extended user objects containing email addresses, registration dates, roles, and administrative statuses.

<h3 id="list-all-users-admin-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|page|query|integer|false|Pagination page index.|
|per_page|query|integer|false|Number of items to return per page.|
|email|query|string|false|Optional email search filter.|
|username|query|string|false|Optional username search filter.|

<h3 id="list-all-users-admin-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Invite a User

<a id="opIdpostAdminUsersCreate"></a>

> Code samples

```bash
curl https://dev.to/api/admin/users \
  -X POST \
  -H 'Content-Type: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "email": "string",
    "name": "string"
  }'
```

`POST /api/admin/users`

Invite a new user to join the platform by email.

### Super Admin Action:
- Requires Super Admin privileges.
- Triggers a system invitation flow and sends an invitation email containing a sign-up link.
- Handy for invite-only platforms or private enterprise instances.

> Body parameter

```json
{
  "email": "string",
  "name": "string"
}
```

<h3 id="invite-a-user-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[UserInviteParam](#schemauserinviteparam)|false|User invite params|
|» email|body|string|false|none|
|» name|body|string \| null|false|none|

<h3 id="invite-a-user-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Successful|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Get user detail (Admin)

> Code samples

```bash
curl https://dev.to/api/admin/users/0 \
  -H "api-key: ${API_KEY}"
```

`GET /api/admin/users/{id}`

Retrieve details of a single user by numerical ID.

### Super Admin Action:
- Requires Super Admin privileges.
- Includes administrative settings, audit notes, email newsletter preferences, and OAuth login identity states.

<h3 id="get-user-detail-admin-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer|true|Unique user numeric ID.|

<h3 id="get-user-detail-admin-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Update user profile (Admin)

> Code samples

```bash
curl https://dev.to/api/admin/users/0 \
  -X PATCH \
  -H 'Content-Type: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "name": "string",
    "username": "string",
    "summary": "string",
    "location": "string",
    "website_url": "string"
  }'
```

`PATCH /api/admin/users/{id}`

Update a user's public profile fields (name, location, bio summary, website) on their behalf. Requires Super Admin credentials.

> Body parameter

```json
{
  "name": "string",
  "username": "string",
  "summary": "string",
  "location": "string",
  "website_url": "string"
}
```

<h3 id="update-user-profile-admin-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer|true|Unique user ID to update.|
|body|body|object|false|User profile updated fields.|
|» name|body|string|false|none|
|» username|body|string|false|none|
|» summary|body|string|false|none|
|» location|body|string|false|none|
|» website_url|body|string|false|none|

<h3 id="update-user-profile-admin-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Update user email (Admin)

> Code samples

```bash
curl https://dev.to/api/admin/users/0/email \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "email": "string"
  }'
```

`PUT /api/admin/users/{id}/email`

Update a user's primary registration email address. Requires Super Admin credentials.

> Body parameter

```json
{
  "email": "string"
}
```

<h3 id="update-user-email-admin-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer|true|Unique user ID to update email for.|
|body|body|object|false|Email parameters.|
|» email|body|string|true|none|

<h3 id="update-user-email-admin-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Update user moderation status (Admin)

> Code samples

```bash
curl https://dev.to/api/admin/users/0/status \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "status": "string",
    "note": "string"
  }'
```

`PUT /api/admin/users/{id}/status`

Manually update a user's moderation status.

### Status Details:
- **status**: Allowed target states (e.g. `active`, `suspended`, `banned`).
- **note**: Required reason text recorded in the user's moderation log audit history.
- Requires Super Admin privileges.

> Body parameter

```json
{
  "status": "string",
  "note": "string"
}
```

<h3 id="update-user-moderation-status-admin-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer|true|Unique user ID.|
|body|body|object|false|Status parameters.|
|» status|body|string|true|none|
|» note|body|string|false|none|

<h3 id="update-user-moderation-status-admin-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Update user notification settings (Admin)

> Code samples

```bash
curl https://dev.to/api/admin/users/0/notification_settings \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "notification_setting": {
      "email_newsletter": true,
      "email_digest_periodic": true,
      "email_comment_notifications": true,
      "email_follower_notifications": true,
      "email_mention_notifications": true,
      "email_unread_notifications": true,
      "email_badge_notifications": true
    }
  }'
```

`PUT /api/admin/users/{id}/notification_settings`

Update a user's email notification preferences (e.g., unsubscribing them from the system newsletter or the periodic digest). Any subset of the listed properties may be supplied; at least one is required. Requires Super Admin credentials.

> Body parameter

```json
{
  "notification_setting": {
    "email_newsletter": true,
    "email_digest_periodic": true,
    "email_comment_notifications": true,
    "email_follower_notifications": true,
    "email_mention_notifications": true,
    "email_unread_notifications": true,
    "email_badge_notifications": true
  }
}
```

<h3 id="update-user-notification-settings-admin-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer|true|Unique user ID.|
|body|body|object|false|Settings parameters.|
|» notification_setting|body|object|true|none|
|» » email_newsletter|body|boolean|false|none|
|» » email_digest_periodic|body|boolean|false|none|
|» » email_comment_notifications|body|boolean|false|none|
|» » email_follower_notifications|body|boolean|false|none|
|» » email_mention_notifications|body|boolean|false|none|
|» » email_unread_notifications|body|boolean|false|none|
|» » email_badge_notifications|body|boolean|false|none|

<h3 id="update-user-notification-settings-admin-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Merge user into another (Admin)

> Code samples

```bash
curl https://dev.to/api/admin/users/0/merge \
  -X POST \
  -H 'Content-Type: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "merge_user_id": 0
  }'
```

`POST /api/admin/users/{id}/merge`

Merge a duplicate user account into a target main account.

### Account Merging Behavior:
- Transfers all comments, articles, reactions, and follows to the target user (`merge_user_id`).
- Deletes/destroys the source user account in the background once its content has been transferred, so it may still exist briefly after this request returns.
- High risk! Action is permanent and irreversible.
- Requires Super Admin credentials.

> Body parameter

```json
{
  "merge_user_id": 0
}
```

<h3 id="merge-user-into-another-admin-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|integer|true|The duplicate user ID that will be deleted after contents merge.|
|body|body|object|false|Merge parameters containing the target account ID.|
|» merge_user_id|body|integer|true|none|

<h3 id="merge-user-into-another-admin-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## List notes for a user (Admin)

> Code samples

```bash
curl https://dev.to/api/admin/users/0/notes \
  -H "api-key: ${API_KEY}"
```

`GET /api/admin/users/{user_id}/notes`

Retrieve all moderator/administrator audit log notes appended to a user. Requires Super Admin credentials.

<h3 id="list-notes-for-a-user-admin-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|user_id|path|integer|true|User ID to fetch notes for.|

<h3 id="list-notes-for-a-user-admin-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Add a note to a user (Admin)

> Code samples

```bash
curl https://dev.to/api/admin/users/0/notes \
  -X POST \
  -H 'Content-Type: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "content": "string",
    "reason": "string"
  }'
```

`POST /api/admin/users/{user_id}/notes`

Add a new moderation/audit note to a user.

### Audit Logging Guidelines:
- **content**: Plaintext description of behavior, infraction, or actions taken.
- **reason**: Categorized classification (e.g. `spam`, `abuse`, `harassment`, `administrative`).
- Requires Super Admin credentials.

> Body parameter

```json
{
  "content": "string",
  "reason": "string"
}
```

<h3 id="add-a-note-to-a-user-admin-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|user_id|path|integer|true|User ID to append the note to.|
|body|body|object|false|Note attributes.|
|» content|body|string|true|none|
|» reason|body|string|false|none|

<h3 id="add-a-note-to-a-user-admin-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|created|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## List identities for a user (Admin)

> Code samples

```bash
curl https://dev.to/api/admin/users/0/identities \
  -H "api-key: ${API_KEY}"
```

`GET /api/admin/users/{user_id}/identities`

Retrieve all linked OAuth identities (e.g., GitHub, Twitter, Apple) for a user. Requires Super Admin credentials.

<h3 id="list-identities-for-a-user-admin-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|user_id|path|integer|true|User ID to fetch linked identities for.|

<h3 id="list-identities-for-a-user-admin-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Link an identity to a user (Admin)

> Code samples

```bash
curl https://dev.to/api/admin/users/0/identities \
  -X POST \
  -H 'Content-Type: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "provider": "string",
    "uid": "string",
    "username": "string"
  }'
```

`POST /api/admin/users/{user_id}/identities`

Manually link an OAuth provider identity to a user. Requires Super Admin credentials.

### Identity Binding:
- **provider**: The login provider name (e.g. `github`, `twitter`).
- **uid**: The provider's unique user identifier.
- **username**: The user's username on the provider's service.

> Body parameter

```json
{
  "provider": "string",
  "uid": "string",
  "username": "string"
}
```

<h3 id="link-an-identity-to-a-user-admin-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|user_id|path|integer|true|User ID to bind identity to.|
|body|body|object|false|OAuth credentials and identities.|
|» provider|body|string|true|none|
|» uid|body|string|true|none|
|» username|body|string|false|none|

<h3 id="link-an-identity-to-a-user-admin-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|created|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Unlink an identity from a user (Admin)

> Code samples

```bash
curl https://dev.to/api/admin/users/0/identities/0 \
  -X DELETE \
  -H "api-key: ${API_KEY}"
```

`DELETE /api/admin/users/{user_id}/identities/{id}`

Unlink a specific OAuth login provider identity from a user by identity ID. Requires Super Admin credentials.

<h3 id="unlink-an-identity-from-a-user-admin-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|user_id|path|integer|true|User ID.|
|id|path|integer|true|Identity ID to unlink.|

<h3 id="unlink-an-identity-from-a-user-admin-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|no content|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

## Bulk link identities (Admin)

> Code samples

```bash
curl https://dev.to/api/admin/users/identities/bulk \
  -X POST \
  -H 'Content-Type: application/json' \
  -H "api-key: ${API_KEY}" \
  -d '{
    "provider": "string",
    "identities": [
      {
        "user_id": 0,
        "uid": "string"
      }
    ]
  }'
```

`POST /api/admin/users/identities/bulk`

Bulk link OAuth identities across multiple users. Requires Super Admin credentials.

> Body parameter

```json
{
  "provider": "string",
  "identities": [
    {
      "user_id": 0,
      "uid": "string"
    }
  ]
}
```

<h3 id="bulk-link-identities-admin-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|Bulk identity params.|
|» provider|body|string|true|none|
|» identities|body|[object]|true|none|
|» » user_id|body|integer|true|none|
|» » uid|body|string|true|none|

<h3 id="bulk-link-identities-admin-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
api-key, bearer_auth
</aside>

<h1 id="forem-api-v1-videos">videos</h1>

## Articles with a video

<a id="opIdvideos"></a>

> Code samples

```bash
curl https://dev.to/api/videos \
  -H 'Accept: application/json'
```

`GET /api/videos`

Retrieve a list of articles that contain uploaded videos.

### Videos Overview:
- Bypasses authentication (can be accessed publicly).
- Returns articles that are published and include a video asset.
- Articles are ordered by descending popularity (views, watch time, and reactions).
- By default, returns 24 video articles per page.

<h3 id="articles-with-a-video-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|page|query|integer(int32)|false|Pagination page|
|per_page|query|integer(int32)|false|Page size (the number of items to return per page). The default maximum value can be overridden by "API_PER_PAGE_MAX" environment variable.|

> Example responses

> 200 Response

```json
[
  {
    "type_of": "string",
    "id": 0,
    "path": "string",
    "cloudinary_video_url": "string",
    "title": "string",
    "user_id": 0,
    "video_duration_in_minutes": "string",
    "video_source_url": "string",
    "user": {
      "name": "string"
    }
  }
]
```

<h3 id="articles-with-a-video-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A List of all articles with videos|Inline|

<h3 id="articles-with-a-video-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[VideoArticle](#schemavideoarticle)]|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

# Schemas

<h2 id="tocS_ImageUrl">ImageUrl</h2>
<!-- backwards compatibility -->
<a id="schemaimageurl"></a>
<a id="schema_ImageUrl"></a>
<a id="tocSimageurl"></a>
<a id="tocsimageurl"></a>

```json
{
  "url": "http://example.com"
}
```

An image hosted by this Forem, usable in body_markdown or as an article's main_image

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|url|string(url)|true|none|none|

<h2 id="tocS_ArticleFlareTag">ArticleFlareTag</h2>
<!-- backwards compatibility -->
<a id="schemaarticleflaretag"></a>
<a id="schema_ArticleFlareTag"></a>
<a id="tocSarticleflaretag"></a>
<a id="tocsarticleflaretag"></a>

```json
{
  "name": "string",
  "bg_color_hex": "string",
  "text_color_hex": "string"
}
```

Flare tag of the article

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|name|string|false|none|none|
|bg_color_hex|string \| null|false|none|Background color (hexadecimal)|
|text_color_hex|string \| null|false|none|Text color (hexadecimal)|

<h2 id="tocS_ArticleIndex">ArticleIndex</h2>
<!-- backwards compatibility -->
<a id="schemaarticleindex"></a>
<a id="schema_ArticleIndex"></a>
<a id="tocSarticleindex"></a>
<a id="tocsarticleindex"></a>

```json
{
  "type_of": "string",
  "id": 0,
  "title": "string",
  "description": "string",
  "cover_image": "http://example.com",
  "readable_publish_date": "string",
  "social_image": "http://example.com",
  "tag_list": [
    "string"
  ],
  "tags": "string",
  "slug": "string",
  "path": "string",
  "url": "http://example.com",
  "canonical_url": "http://example.com",
  "positive_reactions_count": 0,
  "public_reactions_count": 0,
  "created_at": "1970-01-01T00:00:00Z",
  "edited_at": "1970-01-01T00:00:00Z",
  "crossposted_at": "1970-01-01T00:00:00Z",
  "published_at": "1970-01-01T00:00:00Z",
  "last_comment_at": "1970-01-01T00:00:00Z",
  "published_timestamp": "1970-01-01T00:00:00Z",
  "reading_time_minutes": 0,
  "ai_disclosure_level": "not_disclosed",
  "ai_disclosure_label": "string",
  "user": {
    "name": "string",
    "username": "string",
    "twitter_username": "string",
    "github_username": "string",
    "website_url": "http://example.com",
    "profile_image": "string",
    "profile_image_90": "string"
  },
  "flare_tag": {
    "name": "string",
    "bg_color_hex": "string",
    "text_color_hex": "string"
  },
  "organization": {
    "name": "string",
    "username": "string",
    "slug": "string",
    "profile_image": "http://example.com",
    "profile_image_90": "http://example.com"
  }
}
```

Representation of an article or post returned in a list

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type_of|string|true|none|none|
|id|integer(int32)|true|none|none|
|title|string|true|none|none|
|description|string|true|none|none|
|cover_image|string(url) \| null|true|none|none|
|readable_publish_date|string|true|none|none|
|social_image|string(url)|true|none|none|
|tag_list|[string]|true|none|none|
|tags|string|true|none|none|
|slug|string|true|none|none|
|path|string(path)|true|none|none|
|url|string(url)|true|none|none|
|canonical_url|string(url)|true|none|none|
|positive_reactions_count|integer(int32)|true|none|none|
|public_reactions_count|integer(int32)|true|none|none|
|created_at|string(date-time)|true|none|none|
|edited_at|string(date-time) \| null|true|none|none|
|crossposted_at|string(date-time) \| null|true|none|none|
|published_at|string(date-time)|true|none|none|
|last_comment_at|string(date-time)|true|none|none|
|published_timestamp|string(date-time)|true|none|Crossposting or published date time|
|reading_time_minutes|integer(int32)|true|none|Reading time, in minutes|
|ai_disclosure_level|string|false|none|Level of AI tooling usage disclosure|
|ai_disclosure_label|string|false|none|Human-readable label of AI disclosure|
|user|[SharedUser](#schemashareduser)|true|none|The resource creator|
|flare_tag|[ArticleFlareTag](#schemaarticleflaretag)|false|none|Flare tag of the article|
|organization|[SharedOrganization](#schemasharedorganization)|false|none|The organization the resource belongs to|

#### Enumerated Values

|Property|Value|
|---|---|
|ai_disclosure_level|not_disclosed|
|ai_disclosure_level|no_ai|
|ai_disclosure_level|some_ai|
|ai_disclosure_level|fully_autonomous|

<h2 id="tocS_VideoArticle">VideoArticle</h2>
<!-- backwards compatibility -->
<a id="schemavideoarticle"></a>
<a id="schema_VideoArticle"></a>
<a id="tocSvideoarticle"></a>
<a id="tocsvideoarticle"></a>

```json
{
  "type_of": "string",
  "id": 0,
  "path": "string",
  "cloudinary_video_url": "string",
  "title": "string",
  "user_id": 0,
  "video_duration_in_minutes": "string",
  "video_source_url": "string",
  "user": {
    "name": "string"
  }
}
```

Representation of an Article with video

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type_of|string|false|none|none|
|id|integer(int64)|false|none|none|
|path|string|false|none|none|
|cloudinary_video_url|string|false|none|none|
|title|string|false|none|none|
|user_id|integer(int64)|false|none|none|
|video_duration_in_minutes|string|false|none|none|
|video_source_url|string|false|none|none|
|user|object|false|none|Author of the article|

<h2 id="tocS_Article">Article</h2>
<!-- backwards compatibility -->
<a id="schemaarticle"></a>
<a id="schema_Article"></a>
<a id="tocSarticle"></a>
<a id="tocsarticle"></a>

```json
{
  "article": {
    "title": "string",
    "body_markdown": "string",
    "published": false,
    "series": "string",
    "main_image": "string",
    "canonical_url": "string",
    "description": "string",
    "tags": [
      "string"
    ],
    "organization_id": 0,
    "ai_disclosure_level": "not_disclosed"
  }
}
```

Representation of an Article to be created/updated

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|article|object|false|none|none|

<h2 id="tocS_Organization">Organization</h2>
<!-- backwards compatibility -->
<a id="schemaorganization"></a>
<a id="schema_Organization"></a>
<a id="tocSorganization"></a>
<a id="tocsorganization"></a>

```json
{
  "type_of": "string",
  "username": "string",
  "name": "string",
  "summary": "string",
  "twitter_username": "string",
  "github_username": "string",
  "url": "string",
  "location": "string",
  "joined_at": "string",
  "tech_stack": "string",
  "tag_line": "string",
  "story": "string"
}
```

Representation of an Organization

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type_of|string|false|none|none|
|username|string|false|none|none|
|name|string|false|none|none|
|summary|string|false|none|none|
|twitter_username|string|false|none|none|
|github_username|string|false|none|none|
|url|string|false|none|none|
|location|string|false|none|none|
|joined_at|string|false|none|none|
|tech_stack|string|false|none|none|
|tag_line|string \| null|false|none|none|
|story|string \| null|false|none|none|

<h2 id="tocS_FollowedTag">FollowedTag</h2>
<!-- backwards compatibility -->
<a id="schemafollowedtag"></a>
<a id="schema_FollowedTag"></a>
<a id="tocSfollowedtag"></a>
<a id="tocsfollowedtag"></a>

```json
{
  "id": 0,
  "name": "string",
  "points": 0
}
```

Representation of a followed tag

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|integer(int64)|true|none|Tag id|
|name|string|true|none|none|
|points|number(float)|true|none|none|

<h2 id="tocS_Tag">Tag</h2>
<!-- backwards compatibility -->
<a id="schematag"></a>
<a id="schema_Tag"></a>
<a id="tocStag"></a>
<a id="tocstag"></a>

```json
{
  "id": 0,
  "name": "string",
  "bg_color_hex": "string",
  "text_color_hex": "string",
  "short_summary": "string"
}
```

Representation of a tag

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|integer(int64)|false|none|Tag id|
|name|string|false|none|none|
|bg_color_hex|string \| null|false|none|none|
|text_color_hex|string \| null|false|none|none|
|short_summary|string \| null|false|none|none|

<h2 id="tocS_ExtendedTag">ExtendedTag</h2>
<!-- backwards compatibility -->
<a id="schemaextendedtag"></a>
<a id="schema_ExtendedTag"></a>
<a id="tocSextendedtag"></a>
<a id="tocsextendedtag"></a>

```json
{
  "id": 0,
  "name": "string",
  "pretty_name": "string",
  "short_summary": "string",
  "supported": true,
  "wiki_body_markdown": "string",
  "context_note_instructions": "string",
  "bg_color_hex": "string",
  "text_color_hex": "string"
}
```

Representation of a tag with its editable fields, returned when a tag is updated

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|integer(int64)|true|none|Tag id|
|name|string|true|none|none|
|pretty_name|string \| null|true|none|none|
|short_summary|string \| null|true|none|none|
|supported|boolean|true|none|none|
|wiki_body_markdown|string \| null|true|none|none|
|context_note_instructions|string \| null|true|none|none|
|bg_color_hex|string \| null|true|none|none|
|text_color_hex|string \| null|true|none|none|

<h2 id="tocS_Page">Page</h2>
<!-- backwards compatibility -->
<a id="schemapage"></a>
<a id="schema_Page"></a>
<a id="tocSpage"></a>
<a id="tocspage"></a>

```json
{
  "title": "string",
  "slug": "string",
  "description": "string",
  "body_markdown": "string",
  "body_json": "string",
  "body_html": "string",
  "is_top_level_path": true,
  "social_image": {},
  "organization_id": 0,
  "event_id": 0,
  "position": 0,
  "show_in_navigation": true,
  "template": "contained"
}
```

Representation of a page object

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|title|string|true|none|Title of the page|
|slug|string|true|none|Used to link to this page in URLs, must be unique and URL-safe|
|description|string|true|none|For internal use, helps similar pages from one another|
|body_markdown|string \| null|false|none|The text (in markdown) of the ad (required)|
|body_json|string \| null|false|none|For JSON pages, the JSON body|
|body_html|string \| null|false|none|Raw HTML. For embed_html organization pages, the sandboxed HTML document|
|is_top_level_path|boolean|false|none|If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution|
|social_image|object \| null|false|none|none|
|organization_id|integer(int64) \| null|false|none|The ID of the organization the page belongs to, if any|
|event_id|integer(int64) \| null|false|none|The ID of the event the page belongs to, if any|
|position|integer(int32)|false|none|Display order position for organization pages|
|show_in_navigation|boolean|false|none|Whether the page appears in organization tabs. Defaults to true. Only non-Showcase organization pages can set false. Hidden pages remain public at their URL and through the API.|
|template|string|true|none|Controls what kind of layout the page is rendered in|

#### Enumerated Values

|Property|Value|
|---|---|
|template|contained|
|template|full_within_layout|
|template|nav_bar_included|
|template|json|
|template|css|
|template|txt|
|template|embed_html|

<h2 id="tocS_PodcastEpisodeIndex">PodcastEpisodeIndex</h2>
<!-- backwards compatibility -->
<a id="schemapodcastepisodeindex"></a>
<a id="schema_PodcastEpisodeIndex"></a>
<a id="tocSpodcastepisodeindex"></a>
<a id="tocspodcastepisodeindex"></a>

```json
{
  "type_of": "string",
  "id": 0,
  "class_name": "string",
  "path": "string",
  "title": "string",
  "image_url": "http://example.com",
  "podcast": {
    "title": "string",
    "slug": "string",
    "image_url": "http://example.com"
  }
}
```

Representation of a podcast episode returned in a list

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type_of|string|true|none|none|
|id|integer(int32)|true|none|none|
|class_name|string|true|none|none|
|path|string(path)|true|none|none|
|title|string|true|none|none|
|image_url|string(url)|true|none|Podcast episode image url or podcast image url|
|podcast|[SharedPodcast](#schemasharedpodcast)|true|none|The podcast that the resource belongs to|

<h2 id="tocS_ProfileImage">ProfileImage</h2>
<!-- backwards compatibility -->
<a id="schemaprofileimage"></a>
<a id="schema_ProfileImage"></a>
<a id="tocSprofileimage"></a>
<a id="tocsprofileimage"></a>

```json
{
  "type_of": "string",
  "image_of": "string",
  "profile_image": "string",
  "profile_image_90": "string"
}
```

A profile image object

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type_of|string|false|none|Return profile_image|
|image_of|string|false|none|Determines the type of the profile image owner (user or organization)|
|profile_image|string|false|none|Profile image (640x640)|
|profile_image_90|string|false|none|Profile image (90x90)|

<h2 id="tocS_SharedUser">SharedUser</h2>
<!-- backwards compatibility -->
<a id="schemashareduser"></a>
<a id="schema_SharedUser"></a>
<a id="tocSshareduser"></a>
<a id="tocsshareduser"></a>

```json
{
  "name": "string",
  "username": "string",
  "twitter_username": "string",
  "github_username": "string",
  "website_url": "http://example.com",
  "profile_image": "string",
  "profile_image_90": "string"
}
```

The resource creator

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|name|string|false|none|none|
|username|string|false|none|none|
|twitter_username|string \| null|false|none|none|
|github_username|string \| null|false|none|none|
|website_url|string(url) \| null|false|none|none|
|profile_image|string|false|none|Profile image (640x640)|
|profile_image_90|string|false|none|Profile image (90x90)|

<h2 id="tocS_SharedOrganization">SharedOrganization</h2>
<!-- backwards compatibility -->
<a id="schemasharedorganization"></a>
<a id="schema_SharedOrganization"></a>
<a id="tocSsharedorganization"></a>
<a id="tocssharedorganization"></a>

```json
{
  "name": "string",
  "username": "string",
  "slug": "string",
  "profile_image": "http://example.com",
  "profile_image_90": "http://example.com"
}
```

The organization the resource belongs to

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|name|string|false|none|none|
|username|string|false|none|none|
|slug|string|false|none|none|
|profile_image|string(url)|false|none|Profile image (640x640)|
|profile_image_90|string(url)|false|none|Profile image (90x90)|

<h2 id="tocS_User">User</h2>
<!-- backwards compatibility -->
<a id="schemauser"></a>
<a id="schema_User"></a>
<a id="tocSuser"></a>
<a id="tocsuser"></a>

```json
{
  "type_of": "string",
  "id": 0,
  "username": "string",
  "name": "string",
  "summary": "string",
  "twitter_username": "string",
  "github_username": "string",
  "website_url": "string",
  "location": "string",
  "joined_at": "string",
  "profile_image": "string"
}
```

The representation of a user returned in a list

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type_of|string|false|none|none|
|id|integer(int64)|false|none|none|
|username|string|false|none|none|
|name|string|false|none|none|
|summary|string \| null|false|none|none|
|twitter_username|string|false|none|none|
|github_username|string|false|none|none|
|website_url|string \| null|false|none|none|
|location|string \| null|false|none|none|
|joined_at|string|false|none|none|
|profile_image|string|false|none|none|

<h2 id="tocS_ExtendedUser">ExtendedUser</h2>
<!-- backwards compatibility -->
<a id="schemaextendeduser"></a>
<a id="schema_ExtendedUser"></a>
<a id="tocSextendeduser"></a>
<a id="tocsextendeduser"></a>

```json
{
  "type_of": "string",
  "id": 0,
  "username": "string",
  "name": "string",
  "summary": "string",
  "twitter_username": "string",
  "github_username": "string",
  "email": "string",
  "website_url": "string",
  "location": "string",
  "joined_at": "string",
  "profile_image": "string",
  "badge_ids": [
    0
  ]
}
```

The representation of a user

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type_of|string|false|none|none|
|id|integer(int64)|false|none|none|
|username|string|false|none|none|
|name|string|false|none|none|
|summary|string \| null|false|none|none|
|twitter_username|string|false|none|none|
|github_username|string|false|none|none|
|email|string \| null|false|none|Email (requires authentication and if user allows displaying email on their profile) or nil|
|website_url|string \| null|false|none|none|
|location|string \| null|false|none|none|
|joined_at|string|false|none|none|
|profile_image|string|false|none|none|
|badge_ids|[integer]|false|none|ids of the badges awarded to the user|

<h2 id="tocS_MyUser">MyUser</h2>
<!-- backwards compatibility -->
<a id="schemamyuser"></a>
<a id="schema_MyUser"></a>
<a id="tocSmyuser"></a>
<a id="tocsmyuser"></a>

```json
{
  "type_of": "string",
  "id": 0,
  "username": "string",
  "name": "string",
  "summary": "string",
  "twitter_username": "string",
  "github_username": "string",
  "email": "string",
  "website_url": "string",
  "location": "string",
  "joined_at": "string",
  "profile_image": "string",
  "badge_ids": [
    0
  ],
  "followers_count": 0
}
```

The representation of a user when accessed by themselves

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type_of|string|false|none|none|
|id|integer(int64)|false|none|none|
|username|string|false|none|none|
|name|string|false|none|none|
|summary|string \| null|false|none|none|
|twitter_username|string|false|none|none|
|github_username|string|false|none|none|
|email|string \| null|false|none|Authenticated user's own email address, always returned regardless of display_email_on_profile setting|
|website_url|string \| null|false|none|none|
|location|string \| null|false|none|none|
|joined_at|string|false|none|none|
|profile_image|string|false|none|none|
|badge_ids|[integer]|false|none|ids of the badges awarded to the user|
|followers_count|integer|false|none|none|

<h2 id="tocS_SharedPodcast">SharedPodcast</h2>
<!-- backwards compatibility -->
<a id="schemasharedpodcast"></a>
<a id="schema_SharedPodcast"></a>
<a id="tocSsharedpodcast"></a>
<a id="tocssharedpodcast"></a>

```json
{
  "title": "string",
  "slug": "string",
  "image_url": "http://example.com"
}
```

The podcast that the resource belongs to

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|title|string|false|none|none|
|slug|string|false|none|none|
|image_url|string(url)|false|none|Podcast image url|

<h2 id="tocS_Comment">Comment</h2>
<!-- backwards compatibility -->
<a id="schemacomment"></a>
<a id="schema_Comment"></a>
<a id="tocScomment"></a>
<a id="tocscomment"></a>

```json
{
  "type_of": "string",
  "id_code": "string",
  "created_at": "1970-01-01T00:00:00Z",
  "image_url": "http://example.com",
  "ai_disclosure_level": "not_disclosed",
  "ai_disclosure_label": "string"
}
```

A Comment on an Article or Podcast Episode

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type_of|string|false|none|none|
|id_code|string|false|none|none|
|created_at|string(date-time)|false|none|none|
|image_url|string(url)|false|none|Podcast image url|
|ai_disclosure_level|string|false|none|Level of AI tooling usage disclosure|
|ai_disclosure_label|string|false|none|Human-readable label of AI disclosure|

#### Enumerated Values

|Property|Value|
|---|---|
|ai_disclosure_level|not_disclosed|
|ai_disclosure_level|no_ai|
|ai_disclosure_level|some_ai|
|ai_disclosure_level|fully_autonomous|

<h2 id="tocS_UserInviteParam">UserInviteParam</h2>
<!-- backwards compatibility -->
<a id="schemauserinviteparam"></a>
<a id="schema_UserInviteParam"></a>
<a id="tocSuserinviteparam"></a>
<a id="tocsuserinviteparam"></a>

```json
{
  "email": "string",
  "name": "string"
}
```

User invite parameters

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|email|string|false|none|none|
|name|string \| null|false|none|none|

<h2 id="tocS_Billboard">Billboard</h2>
<!-- backwards compatibility -->
<a id="schemabillboard"></a>
<a id="schema_Billboard"></a>
<a id="tocSbillboard"></a>
<a id="tocsbillboard"></a>

```json
{
  "id": 0,
  "name": "string",
  "body_markdown": "string",
  "approved": true,
  "published": true,
  "expires_at": "1970-01-01T00:00:00Z",
  "organization_id": 0,
  "creator_id": 0,
  "placement_area": "sidebar_left",
  "tag_list": "string",
  "exclude_article_ids": "string",
  "audience_segment_id": 0,
  "audience_segment_type": "manual",
  "target_geolocations": [
    "string"
  ],
  "display_to": "all",
  "render_mode": "forem_markdown",
  "isolate_content": false,
  "type_of": "in_house"
}
```

Billboard, aka Widget, ex. Display Ad

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|integer|false|none|The ID of the Billboard|
|name|string|true|none|For internal use, helps distinguish ads from one another|
|body_markdown|string|true|none|The text (in markdown) of the ad (required)|
|approved|boolean|false|none|Ad must be both published and approved to be in rotation|
|published|boolean|false|none|Ad must be both published and approved to be in rotation|
|expires_at|string(date-time) \| null|false|none|Timestamp when the billboard expires. After this time, the billboard will automatically be marked as not approved.|
|organization_id|integer \| null|false|none|Identifies the organization to which the ad belongs|
|creator_id|integer \| null|false|none|Identifies the user who created the ad.|
|placement_area|string|true|none|Identifies which area of site layout the ad can appear in|
|tag_list|string|false|none|Tags on which this ad can be displayed (blank is all/any tags)|
|exclude_article_ids|string \| null|false|none|Articles this ad should *not* appear on (blank means no articles are disallowed, and this ad can appear next to any/all articles). Comma-separated list of integer Article IDs|
|audience_segment_id|integer|false|none|Specifies a specific audience segment who will see this billboard|
|audience_segment_type|string|false|none|Specifies a group of users who will see this billboard (must match audience_segment_id if both provided)|
|target_geolocations|[string]|false|none|Locations to show this billboard in (blank means it will be shown in all locations). Specified as a comma-separated list or array of ISO 3166-2 country and optionally region codes)|
|display_to|string|false|none|Potentially limits visitors to whom the ad is visible|
|render_mode|string|false|none|Controls whether body_markdown is rendered as Forem Markdown or raw HTML|
|isolate_content|boolean|false|none|When true for raw billboards, wraps content in an open Shadow DOM and scoped JS sandbox|
|type_of|string|false|none|Types of the billboards:<br>in_house (created by admins),<br>community (created by an entity, appears on entity's content),<br>external ( created by an entity, or a non-entity, can appear everywhere)<br>|

#### Enumerated Values

|Property|Value|
|---|---|
|placement_area|sidebar_left|
|placement_area|sidebar_left_2|
|placement_area|sidebar_right|
|placement_area|sidebar_right_second|
|placement_area|sidebar_right_third|
|placement_area|feed_first|
|placement_area|feed_second|
|placement_area|feed_third|
|placement_area|home_hero|
|placement_area|footer|
|placement_area|page_fixed_bottom|
|placement_area|post_fixed_bottom|
|placement_area|post_body_bottom|
|placement_area|post_body_bottom_secondary|
|placement_area|post_sidebar|
|placement_area|post_sidebar_secondary|
|placement_area|post_comments|
|placement_area|post_comments_secondary|
|placement_area|post_comments_mid|
|placement_area|digest_first|
|placement_area|digest_second|
|placement_area|external_feed|
|placement_area|agent_post|
|placement_area|agent_page|
|audience_segment_type|manual|
|audience_segment_type|trusted|
|audience_segment_type|posted|
|audience_segment_type|no_posts_yet|
|audience_segment_type|dark_theme|
|audience_segment_type|light_theme|
|audience_segment_type|no_experience|
|audience_segment_type|experience1|
|audience_segment_type|experience2|
|audience_segment_type|experience3|
|audience_segment_type|experience4|
|audience_segment_type|experience5|
|display_to|all|
|display_to|logged_in|
|display_to|logged_out|
|render_mode|forem_markdown|
|render_mode|raw|
|type_of|in_house|
|type_of|community|
|type_of|external|

<h2 id="tocS_BillboardCampaign">BillboardCampaign</h2>
<!-- backwards compatibility -->
<a id="schemabillboardcampaign"></a>
<a id="schema_BillboardCampaign"></a>
<a id="tocSbillboardcampaign"></a>
<a id="tocsbillboardcampaign"></a>

```json
{
  "id": 0,
  "name": "string",
  "organization_id": 0,
  "expires_at": "1970-01-01T00:00:00Z",
  "max_impressions_count": 0,
  "max_clicks_count": 0,
  "ideal_daily_impressions": 0,
  "delivery_throttle_rate": 0,
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z"
}
```

Groups billboards that share delivery caps, an end date, and ideal daily impression pacing

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|integer|false|none|The ID of the BillboardCampaign|
|name|string|true|none|The campaign name (required)|
|organization_id|integer \| null|false|none|Optional organization that owns the campaign|
|expires_at|string(date-time) \| null|false|none|Timestamp when the campaign expires and its billboards are taken down|
|max_impressions_count|integer|false|none|Total impression cap across the campaign's billboards (0 means no cap)|
|max_clicks_count|integer|false|none|Total click cap across the campaign's billboards (0 means no cap)|
|ideal_daily_impressions|integer|false|none|Target daily impressions for automated 10-minute titration (0 disables pacing)|
|delivery_throttle_rate|number|false|none|Current automated pass-through delivery rate (0.0 to 1.0) managed by the titration worker|
|created_at|string(date-time)|false|none|none|
|updated_at|string(date-time)|false|none|none|

<h2 id="tocS_Segment">Segment</h2>
<!-- backwards compatibility -->
<a id="schemasegment"></a>
<a id="schema_Segment"></a>
<a id="tocSsegment"></a>
<a id="tocssegment"></a>

```json
{
  "id": 0,
  "type_of": "manual",
  "user_count": 0
}
```

A manually managed audience segment

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|integer|false|none|The ID of the segment|
|type_of|string|false|none|Marks the segment as manually managed (other types are internal)|
|user_count|integer|false|none|The current number of users in the segment|

#### Enumerated Values

|Property|Value|
|---|---|
|type_of|manual|

<h2 id="tocS_SegmentUserIds">SegmentUserIds</h2>
<!-- backwards compatibility -->
<a id="schemasegmentuserids"></a>
<a id="schema_SegmentUserIds"></a>
<a id="tocSsegmentuserids"></a>
<a id="tocssegmentuserids"></a>

```json
{
  "user_ids": [
    0
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|user_ids|[integer]|false|none|none|

<h2 id="tocS_AgentSessionIndex">AgentSessionIndex</h2>
<!-- backwards compatibility -->
<a id="schemaagentsessionindex"></a>
<a id="schema_AgentSessionIndex"></a>
<a id="tocSagentsessionindex"></a>
<a id="tocsagentsessionindex"></a>

```json
{
  "id": 0,
  "slug": "string",
  "title": "string",
  "tool_name": "string",
  "total_messages": 0,
  "published": true,
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z",
  "url": "http://example.com"
}
```

Representation of an agent session returned in a list or after creation

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|integer(int64)|true|none|none|
|slug|string|true|none|none|
|title|string|true|none|none|
|tool_name|string|true|none|Tool that produced the session (e.g. claude_code, codex)|
|total_messages|integer(int32)|true|none|none|
|published|boolean|true|none|none|
|created_at|string(date-time)|true|none|none|
|updated_at|string(date-time)|false|none|none|
|url|string(url)|true|none|none|

<h2 id="tocS_AgentSessionShow">AgentSessionShow</h2>
<!-- backwards compatibility -->
<a id="schemaagentsessionshow"></a>
<a id="schema_AgentSessionShow"></a>
<a id="tocSagentsessionshow"></a>
<a id="tocsagentsessionshow"></a>

```json
{
  "id": 0,
  "slug": "string",
  "title": "string",
  "tool_name": "string",
  "total_messages": 0,
  "curated_count": 0,
  "published": true,
  "metadata": {},
  "messages": [
    {}
  ],
  "slices": [
    {}
  ],
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z",
  "url": "http://example.com"
}
```

Full representation of an agent session including messages and curation data

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|integer(int64)|true|none|none|
|slug|string|true|none|none|
|title|string|true|none|none|
|tool_name|string|true|none|Tool that produced the session (e.g. claude_code, codex)|
|total_messages|integer(int32)|true|none|none|
|curated_count|integer(int32)|true|none|Number of curated messages selected for display|
|published|boolean|true|none|none|
|metadata|object \| null|false|none|Session metadata (tool-specific)|
|messages|[object]|true|none|All normalized messages in the session|
|slices|[object]|true|none|Named slices grouping message ranges|
|created_at|string(date-time)|true|none|none|
|updated_at|string(date-time)|true|none|none|
|url|string(url)|true|none|none|

<h2 id="tocS_PollOption">PollOption</h2>
<!-- backwards compatibility -->
<a id="schemapolloption"></a>
<a id="schema_PollOption"></a>
<a id="tocSpolloption"></a>
<a id="tocspolloption"></a>

```json
{
  "type_of": "poll_option",
  "id": 0,
  "markdown": "string",
  "processed_html": "string",
  "position": 0,
  "poll_votes_count": 0,
  "supplementary_text": "string"
}
```

A single option within a poll

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type_of|string|true|none|Resource discriminator|
|id|integer(int64)|true|none|none|
|markdown|string \| null|true|none|Option text in markdown|
|processed_html|string \| null|true|none|Option text rendered as HTML|
|position|integer(int32)|true|none|Display order within the poll|
|poll_votes_count|integer(int32)|true|none|Number of votes for this option|
|supplementary_text|string \| null|false|none|Additional descriptive text for the option|

#### Enumerated Values

|Property|Value|
|---|---|
|type_of|poll_option|

<h2 id="tocS_Poll">Poll</h2>
<!-- backwards compatibility -->
<a id="schemapoll"></a>
<a id="schema_Poll"></a>
<a id="tocSpoll"></a>
<a id="tocspoll"></a>

```json
{
  "type_of": "poll",
  "id": 0,
  "prompt_markdown": "string",
  "prompt_html": "string",
  "poll_type_of": "single_choice",
  "position": 0,
  "poll_votes_count": 0,
  "poll_skips_count": 0,
  "poll_options_count": 0,
  "scale_min": 0,
  "scale_max": 0,
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z",
  "poll_options": [
    {
      "type_of": "poll_option",
      "id": 0,
      "markdown": "string",
      "processed_html": "string",
      "position": 0,
      "poll_votes_count": 0,
      "supplementary_text": "string"
    }
  ]
}
```

A poll (question) belonging to a survey or article

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type_of|string|true|none|Resource discriminator|
|id|integer(int64)|true|none|none|
|prompt_markdown|string \| null|true|none|Question text in markdown|
|prompt_html|string \| null|true|none|Question text rendered as HTML|
|poll_type_of|string|true|none|Poll question type: single_choice, multiple_choice, scale, or text_input|
|position|integer(int32)|true|none|Display order within the survey|
|poll_votes_count|integer(int32)|true|none|Total number of votes across all options|
|poll_skips_count|integer(int32)|true|none|Number of users who skipped this poll|
|poll_options_count|integer(int32)|true|none|Number of options in this poll|
|scale_min|integer(int32) \| null|false|none|Minimum value for scale polls|
|scale_max|integer(int32) \| null|false|none|Maximum value for scale polls|
|created_at|string(date-time)|true|none|none|
|updated_at|string(date-time)|true|none|none|
|poll_options|[[PollOption](#schemapolloption)]|true|none|The available options for this poll|

#### Enumerated Values

|Property|Value|
|---|---|
|type_of|poll|
|poll_type_of|single_choice|
|poll_type_of|multiple_choice|
|poll_type_of|scale|
|poll_type_of|text_input|

<h2 id="tocS_Survey">Survey</h2>
<!-- backwards compatibility -->
<a id="schemasurvey"></a>
<a id="schema_Survey"></a>
<a id="tocSsurvey"></a>
<a id="tocssurvey"></a>

```json
{
  "type_of": "survey",
  "id": 0,
  "title": "string",
  "slug": "string",
  "survey_type_of": "community_pulse",
  "active": true,
  "display_title": true,
  "allow_resubmission": true,
  "daily_email_distributions": 0,
  "extra_email_context_paragraph": "string",
  "target_response_count": 0,
  "target_completion_date": "1970-01-01T00:00:00Z",
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z"
}
```

Representation of a survey

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type_of|string|true|none|Resource discriminator|
|id|integer(int64)|true|none|none|
|title|string|true|none|none|
|slug|string|true|none|none|
|survey_type_of|string|true|none|Survey category|
|active|boolean \| null|false|none|Whether the survey is currently active|
|display_title|boolean|true|none|Whether to show the title to respondents|
|allow_resubmission|boolean|true|none|Whether users can submit multiple times|
|daily_email_distributions|integer(int32)|false|none|Daily email distributions count|
|extra_email_context_paragraph|string \| null|false|none|Optional context paragraph for emails|
|target_response_count|integer(int32)|false|none|Target response count|
|target_completion_date|string(date-time) \| null|false|none|Target completion date in the future|
|created_at|string(date-time)|true|none|none|
|updated_at|string(date-time)|true|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type_of|survey|
|survey_type_of|community_pulse|
|survey_type_of|industry|
|survey_type_of|fun|
|survey_type_of|beta_testing|

<h2 id="tocS_SurveyWithPolls">SurveyWithPolls</h2>
<!-- backwards compatibility -->
<a id="schemasurveywithpolls"></a>
<a id="schema_SurveyWithPolls"></a>
<a id="tocSsurveywithpolls"></a>
<a id="tocssurveywithpolls"></a>

```json
{
  "type_of": "survey",
  "id": 0,
  "title": "string",
  "slug": "string",
  "survey_type_of": "community_pulse",
  "active": true,
  "display_title": true,
  "allow_resubmission": true,
  "daily_email_distributions": 0,
  "extra_email_context_paragraph": "string",
  "target_response_count": 0,
  "target_completion_date": "1970-01-01T00:00:00Z",
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z",
  "polls": [
    {
      "type_of": "poll",
      "id": 0,
      "prompt_markdown": "string",
      "prompt_html": "string",
      "poll_type_of": "single_choice",
      "position": 0,
      "poll_votes_count": 0,
      "poll_skips_count": 0,
      "poll_options_count": 0,
      "scale_min": 0,
      "scale_max": 0,
      "created_at": "1970-01-01T00:00:00Z",
      "updated_at": "1970-01-01T00:00:00Z",
      "poll_options": [
        {
          "type_of": "poll_option",
          "id": 0,
          "markdown": "string",
          "processed_html": "string",
          "position": 0,
          "poll_votes_count": 0,
          "supplementary_text": "string"
        }
      ]
    }
  ]
}
```

Representation of a survey including its polls and poll options

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type_of|string|true|none|Resource discriminator|
|id|integer(int64)|true|none|none|
|title|string|true|none|none|
|slug|string|true|none|none|
|survey_type_of|string|true|none|Survey category|
|active|boolean \| null|false|none|Whether the survey is currently active|
|display_title|boolean|true|none|Whether to show the title to respondents|
|allow_resubmission|boolean|true|none|Whether users can submit multiple times|
|daily_email_distributions|integer(int32)|false|none|Daily email distributions count|
|extra_email_context_paragraph|string \| null|false|none|Optional context paragraph for emails|
|target_response_count|integer(int32)|false|none|Target response count|
|target_completion_date|string(date-time) \| null|false|none|Target completion date in the future|
|created_at|string(date-time)|true|none|none|
|updated_at|string(date-time)|true|none|none|
|polls|[[Poll](#schemapoll)]|true|none|All polls in the survey, ordered by position|

#### Enumerated Values

|Property|Value|
|---|---|
|type_of|survey|
|survey_type_of|community_pulse|
|survey_type_of|industry|
|survey_type_of|fun|
|survey_type_of|beta_testing|

<h2 id="tocS_SurveyInput">SurveyInput</h2>
<!-- backwards compatibility -->
<a id="schemasurveyinput"></a>
<a id="schema_SurveyInput"></a>
<a id="tocSsurveyinput"></a>
<a id="tocssurveyinput"></a>

```json
{
  "survey": {
    "title": "string",
    "survey_type_of": "community_pulse",
    "type_of": "community_pulse",
    "active": true,
    "display_title": true,
    "allow_resubmission": true,
    "daily_email_distributions": 0,
    "extra_email_context_paragraph": "string",
    "target_response_count": 0,
    "target_completion_date": "1970-01-01T00:00:00Z",
    "polls": [
      {
        "id": 0,
        "prompt_markdown": "string",
        "poll_type_of": "single_choice",
        "type_of": "single_choice",
        "position": 0,
        "scale_min": 0,
        "scale_max": 0,
        "_destroy": true,
        "poll_options": [
          {
            "id": 0,
            "markdown": "string",
            "supplementary_text": "string",
            "position": 0,
            "_destroy": true
          }
        ]
      }
    ]
  }
}
```

Parameters for creating or updating a survey

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|survey|object|true|none|none|

<h2 id="tocS_PollVote">PollVote</h2>
<!-- backwards compatibility -->
<a id="schemapollvote"></a>
<a id="schema_PollVote"></a>
<a id="tocSpollvote"></a>
<a id="tocspollvote"></a>

```json
{
  "type_of": "poll_vote",
  "id": 0,
  "poll_id": 0,
  "poll_option_id": 0,
  "user_id": 0,
  "user_email": "user@example.com",
  "session_start": 0,
  "created_at": "1970-01-01T00:00:00Z"
}
```

Representation of a single poll vote cast by a user

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type_of|string|true|none|Resource discriminator|
|id|integer(int64)|true|none|none|
|poll_id|integer(int64)|true|none|none|
|poll_option_id|integer(int64)|true|none|none|
|user_id|integer(int64)|true|none|none|
|user_email|string(email)|true|none|none|
|session_start|integer(int32)|true|none|none|
|created_at|string(date-time)|true|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type_of|poll_vote|

<h2 id="tocS_PollTextResponse">PollTextResponse</h2>
<!-- backwards compatibility -->
<a id="schemapolltextresponse"></a>
<a id="schema_PollTextResponse"></a>
<a id="tocSpolltextresponse"></a>
<a id="tocspolltextresponse"></a>

```json
{
  "type_of": "poll_text_response",
  "id": 0,
  "poll_id": 0,
  "user_id": 0,
  "user_email": "user@example.com",
  "text_content": "string",
  "session_start": 0,
  "created_at": "1970-01-01T00:00:00Z"
}
```

Representation of a free-text response to a text-input poll

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type_of|string|true|none|Resource discriminator|
|id|integer(int64)|true|none|none|
|poll_id|integer(int64)|true|none|none|
|user_id|integer(int64)|true|none|none|
|user_email|string(email)|true|none|none|
|text_content|string|true|none|none|
|session_start|integer(int32)|true|none|none|
|created_at|string(date-time)|true|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type_of|poll_text_response|

<h2 id="tocS_Trend">Trend</h2>
<!-- backwards compatibility -->
<a id="schematrend"></a>
<a id="schema_Trend"></a>
<a id="tocStrend"></a>
<a id="tocstrend"></a>

```json
{
  "type_of": "string",
  "id": 0,
  "name": "string",
  "slug": "string",
  "description": "string",
  "key_questions": [
    "string"
  ],
  "score": 0,
  "articles_count": 0,
  "cover_image": "http://example.com",
  "first_observed_at": "1970-01-01T00:00:00Z",
  "last_observed_at": "1970-01-01T00:00:00Z",
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z"
}
```

Representation of a trend

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type_of|string|true|none|none|
|id|integer(int64)|true|none|none|
|name|string|true|none|none|
|slug|string|true|none|none|
|description|string \| null|false|none|none|
|key_questions|[string]|true|none|none|
|score|number(float)|true|none|none|
|articles_count|integer(int32)|true|none|none|
|cover_image|string(url) \| null|false|none|none|
|first_observed_at|string(date-time)|true|none|none|
|last_observed_at|string(date-time)|true|none|none|
|created_at|string(date-time)|true|none|none|
|updated_at|string(date-time)|true|none|none|

<h2 id="tocS_Concept">Concept</h2>
<!-- backwards compatibility -->
<a id="schemaconcept"></a>
<a id="schema_Concept"></a>
<a id="tocSconcept"></a>
<a id="tocsconcept"></a>

```json
{
  "id": 0,
  "name": "string",
  "slug": "string",
  "description": "string",
  "parent_id": 0,
  "score": 0,
  "similarity_threshold": 0,
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z",
  "daily_metrics": [
    {
      "date": "1970-01-01",
      "articles_count": 0,
      "comments_count": 0,
      "page_views": 0,
      "reactions_count": 0,
      "popularity_score": 0
    }
  ],
  "top_articles": [
    {
      "id": 0,
      "title": "string",
      "slug": "string",
      "score": 0,
      "published_at": "1970-01-01T00:00:00Z"
    }
  ]
}
```

Representation of a concept

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|integer(int64)|true|none|none|
|name|string|true|none|none|
|slug|string|true|none|none|
|description|string \| null|false|none|none|
|parent_id|integer(int64) \| null|false|none|none|
|score|number(float)|false|none|none|
|similarity_threshold|number(float) \| null|false|none|none|
|created_at|string(date-time)|true|none|none|
|updated_at|string(date-time)|true|none|none|
|daily_metrics|[[ConceptDailyMetric](#schemaconceptdailymetric)]|false|none|none|
|top_articles|[object]|false|none|none|

<h2 id="tocS_ConceptDailyMetric">ConceptDailyMetric</h2>
<!-- backwards compatibility -->
<a id="schemaconceptdailymetric"></a>
<a id="schema_ConceptDailyMetric"></a>
<a id="tocSconceptdailymetric"></a>
<a id="tocsconceptdailymetric"></a>

```json
{
  "date": "1970-01-01",
  "articles_count": 0,
  "comments_count": 0,
  "page_views": 0,
  "reactions_count": 0,
  "popularity_score": 0
}
```

Representation of daily metrics for a concept

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|date|string(date)|true|none|none|
|articles_count|integer|true|none|none|
|comments_count|integer|true|none|none|
|page_views|integer|true|none|none|
|reactions_count|integer|true|none|none|
|popularity_score|number(float)|true|none|none|

<h2 id="tocS_RequestRedirect">RequestRedirect</h2>
<!-- backwards compatibility -->
<a id="schemarequestredirect"></a>
<a id="schema_RequestRedirect"></a>
<a id="tocSrequestredirect"></a>
<a id="tocsrequestredirect"></a>

```json
{
  "id": 0,
  "original_url": "string",
  "destination_url": "string",
  "request_domain": "string",
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z"
}
```

Representation of a request redirect

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|integer(int64)|true|none|none|
|original_url|string|true|none|none|
|destination_url|string|true|none|none|
|request_domain|string|true|none|none|
|created_at|string(date-time)|true|none|none|
|updated_at|string(date-time)|true|none|none|

<h2 id="tocS_Badge">Badge</h2>
<!-- backwards compatibility -->
<a id="schemabadge"></a>
<a id="schema_Badge"></a>
<a id="tocSbadge"></a>
<a id="tocsbadge"></a>

```json
{
  "id": 0,
  "title": "string",
  "slug": "string",
  "description": "string",
  "badge_image": {
    "url": "string"
  },
  "credits_awarded": 0,
  "allow_multiple_awards": true,
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z"
}
```

Representation of a badge

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|integer(int64)|true|none|none|
|title|string|true|none|none|
|slug|string|true|none|none|
|description|string|true|none|none|
|badge_image|object \| null|false|none|none|
|credits_awarded|integer|false|none|none|
|allow_multiple_awards|boolean|false|none|none|
|created_at|string(date-time)|true|none|none|
|updated_at|string(date-time)|true|none|none|

<h2 id="tocS_BadgeAchievement">BadgeAchievement</h2>
<!-- backwards compatibility -->
<a id="schemabadgeachievement"></a>
<a id="schema_BadgeAchievement"></a>
<a id="tocSbadgeachievement"></a>
<a id="tocsbadgeachievement"></a>

```json
{
  "id": 0,
  "user_id": 0,
  "badge_id": 0,
  "rewarding_context_message_markdown": "string",
  "include_default_description": true,
  "metadata": {},
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z"
}
```

Representation of a badge achievement

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|integer(int64)|true|none|none|
|user_id|integer(int64)|true|none|none|
|badge_id|integer(int64)|true|none|none|
|rewarding_context_message_markdown|string \| null|false|none|none|
|include_default_description|boolean|false|none|none|
|metadata|object|false|none|Key/value data supplied for context|
|created_at|string(date-time)|true|none|none|
|updated_at|string(date-time)|true|none|none|

<h2 id="tocS_RecommendedArticlesList">RecommendedArticlesList</h2>
<!-- backwards compatibility -->
<a id="schemarecommendedarticleslist"></a>
<a id="schema_RecommendedArticlesList"></a>
<a id="tocSrecommendedarticleslist"></a>
<a id="tocsrecommendedarticleslist"></a>

```json
{
  "id": 0,
  "name": "string",
  "placement_area": "string",
  "expires_at": "1970-01-01T00:00:00Z",
  "user_id": 0,
  "article_ids": [
    0
  ],
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z"
}
```

Representation of a recommended articles list

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|integer(int64)|true|none|none|
|name|string|true|none|none|
|placement_area|string|true|none|none|
|expires_at|string(date-time) \| null|false|none|none|
|user_id|integer(int64)|true|none|none|
|article_ids|[integer]|true|none|none|
|created_at|string(date-time)|true|none|none|
|updated_at|string(date-time)|true|none|none|

<h2 id="tocS_Subforem">Subforem</h2>
<!-- backwards compatibility -->
<a id="schemasubforem"></a>
<a id="schema_Subforem"></a>
<a id="tocSsubforem"></a>
<a id="tocssubforem"></a>

```json
{
  "id": 0,
  "domain": "string",
  "root": true,
  "name": "string",
  "description": "string",
  "logo_image_url": "string",
  "cover_image_url": "string"
}
```

Representation of a subforem

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|integer(int64)|true|none|none|
|domain|string|true|none|none|
|root|boolean|true|none|none|
|name|string|true|none|none|
|description|string|true|none|none|
|logo_image_url|string|true|none|none|
|cover_image_url|string|true|none|none|

<h2 id="tocS_EventSummary">EventSummary</h2>
<!-- backwards compatibility -->
<a id="schemaeventsummary"></a>
<a id="schema_EventSummary"></a>
<a id="tocSeventsummary"></a>
<a id="tocseventsummary"></a>

```json
{
  "id": 0,
  "membership_id": 0,
  "title": "string",
  "event_name_slug": "string",
  "event_variation_slug": "string",
  "path": "string",
  "description": "string",
  "type_of": "live_stream",
  "start_time": "1970-01-01T00:00:00Z",
  "end_time": "1970-01-01T00:00:00Z",
  "published": true,
  "primary_stream_url": "string",
  "bg_color_hex": "string",
  "cover_image_url": "string",
  "banner_image_url": "string",
  "status": "live",
  "position": 0,
  "role": "string",
  "featured": true
}
```

Compact event summary with hierarchy membership metadata

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|integer(int64)|true|none|none|
|membership_id|integer(int64)|false|none|none|
|title|string|true|none|none|
|event_name_slug|string|true|none|none|
|event_variation_slug|string|true|none|none|
|path|string|true|none|none|
|description|string \| null|false|none|none|
|type_of|string|true|none|none|
|start_time|string(date-time)|true|none|none|
|end_time|string(date-time)|true|none|none|
|published|boolean|true|none|none|
|primary_stream_url|string \| null|false|none|none|
|bg_color_hex|string \| null|false|none|none|
|cover_image_url|string \| null|false|none|none|
|banner_image_url|string \| null|false|none|none|
|status|string|true|none|none|
|position|integer|false|none|none|
|role|string \| null|false|none|none|
|featured|boolean|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type_of|live_stream|
|type_of|takeover|
|type_of|other|
|type_of|challenge|
|type_of|meetup|
|type_of|conference|
|status|live|
|status|upcoming|
|status|ended|

<h2 id="tocS_EventScheduleSummary">EventScheduleSummary</h2>
<!-- backwards compatibility -->
<a id="schemaeventschedulesummary"></a>
<a id="schema_EventScheduleSummary"></a>
<a id="tocSeventschedulesummary"></a>
<a id="tocseventschedulesummary"></a>

```json
{
  "hero_state": "live",
  "hero_sub_event": {
    "id": 0,
    "membership_id": 0,
    "title": "string",
    "event_name_slug": "string",
    "event_variation_slug": "string",
    "path": "string",
    "description": "string",
    "type_of": "live_stream",
    "start_time": "1970-01-01T00:00:00Z",
    "end_time": "1970-01-01T00:00:00Z",
    "published": true,
    "primary_stream_url": "string",
    "bg_color_hex": "string",
    "cover_image_url": "string",
    "banner_image_url": "string",
    "status": "live",
    "position": 0,
    "role": "string",
    "featured": true
  },
  "live_count": 0,
  "upcoming_count": 0,
  "past_count": 0,
  "total_count": 0
}
```

Live and upcoming sub-event schedule summary for a parent event

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|hero_state|string|true|none|none|
|hero_sub_event|[EventSummary](#schemaeventsummary)|false|none|Compact event summary with hierarchy membership metadata|
|live_count|integer|true|none|none|
|upcoming_count|integer|true|none|none|
|past_count|integer|true|none|none|
|total_count|integer|true|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|hero_state|live|
|hero_state|upcoming|
|hero_state|past|
|hero_state|empty|

<h2 id="tocS_EventMembership">EventMembership</h2>
<!-- backwards compatibility -->
<a id="schemaeventmembership"></a>
<a id="schema_EventMembership"></a>
<a id="tocSeventmembership"></a>
<a id="tocseventmembership"></a>

```json
{
  "id": 0,
  "parent_event_id": 0,
  "child_event_id": 0,
  "position": 0,
  "role": "string",
  "featured": true,
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z",
  "child_event": {
    "id": 0,
    "title": "string",
    "event_name_slug": "string",
    "event_variation_slug": "string",
    "path": "string",
    "description": "string",
    "type_of": "live_stream",
    "start_time": "1970-01-01T00:00:00Z",
    "end_time": "1970-01-01T00:00:00Z",
    "published": true,
    "primary_stream_url": "string",
    "bg_color_hex": "string",
    "cover_image_url": "string",
    "banner_image_url": "string",
    "status": "live"
  }
}
```

Many-to-many parent/child relationship between two events

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|integer(int64)|true|none|none|
|parent_event_id|integer(int64)|true|none|none|
|child_event_id|integer(int64)|true|none|none|
|position|integer|true|none|none|
|role|string \| null|false|none|none|
|featured|boolean|true|none|none|
|created_at|string(date-time)|true|none|none|
|updated_at|string(date-time)|true|none|none|
|child_event|object \| null|false|none|none|

<h2 id="tocS_EventMembershipInput">EventMembershipInput</h2>
<!-- backwards compatibility -->
<a id="schemaeventmembershipinput"></a>
<a id="schema_EventMembershipInput"></a>
<a id="tocSeventmembershipinput"></a>
<a id="tocseventmembershipinput"></a>

```json
{
  "event_membership": {
    "child_event_id": 0,
    "position": 0,
    "role": "string",
    "featured": false
  }
}
```

Parameters to attach or update a sub-event membership

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|event_membership|object|true|none|none|

<h2 id="tocS_EventMembershipsResponse">EventMembershipsResponse</h2>
<!-- backwards compatibility -->
<a id="schemaeventmembershipsresponse"></a>
<a id="schema_EventMembershipsResponse"></a>
<a id="tocSeventmembershipsresponse"></a>
<a id="tocseventmembershipsresponse"></a>

```json
{
  "event_id": 0,
  "hero_state": "live",
  "hero_sub_event": {
    "id": 0,
    "membership_id": 0,
    "title": "string",
    "event_name_slug": "string",
    "event_variation_slug": "string",
    "path": "string",
    "description": "string",
    "type_of": "live_stream",
    "start_time": "1970-01-01T00:00:00Z",
    "end_time": "1970-01-01T00:00:00Z",
    "published": true,
    "primary_stream_url": "string",
    "bg_color_hex": "string",
    "cover_image_url": "string",
    "banner_image_url": "string",
    "status": "live",
    "position": 0,
    "role": "string",
    "featured": true
  },
  "live_sub_events": [
    {
      "id": 0,
      "membership_id": 0,
      "title": "string",
      "event_name_slug": "string",
      "event_variation_slug": "string",
      "path": "string",
      "description": "string",
      "type_of": "live_stream",
      "start_time": "1970-01-01T00:00:00Z",
      "end_time": "1970-01-01T00:00:00Z",
      "published": true,
      "primary_stream_url": "string",
      "bg_color_hex": "string",
      "cover_image_url": "string",
      "banner_image_url": "string",
      "status": "live",
      "position": 0,
      "role": "string",
      "featured": true
    }
  ],
  "upcoming_sub_events": [
    {
      "id": 0,
      "membership_id": 0,
      "title": "string",
      "event_name_slug": "string",
      "event_variation_slug": "string",
      "path": "string",
      "description": "string",
      "type_of": "live_stream",
      "start_time": "1970-01-01T00:00:00Z",
      "end_time": "1970-01-01T00:00:00Z",
      "published": true,
      "primary_stream_url": "string",
      "bg_color_hex": "string",
      "cover_image_url": "string",
      "banner_image_url": "string",
      "status": "live",
      "position": 0,
      "role": "string",
      "featured": true
    }
  ],
  "past_sub_events": [
    {
      "id": 0,
      "membership_id": 0,
      "title": "string",
      "event_name_slug": "string",
      "event_variation_slug": "string",
      "path": "string",
      "description": "string",
      "type_of": "live_stream",
      "start_time": "1970-01-01T00:00:00Z",
      "end_time": "1970-01-01T00:00:00Z",
      "published": true,
      "primary_stream_url": "string",
      "bg_color_hex": "string",
      "cover_image_url": "string",
      "banner_image_url": "string",
      "status": "live",
      "position": 0,
      "role": "string",
      "featured": true
    }
  ],
  "sub_events": [
    {
      "id": 0,
      "membership_id": 0,
      "title": "string",
      "event_name_slug": "string",
      "event_variation_slug": "string",
      "path": "string",
      "description": "string",
      "type_of": "live_stream",
      "start_time": "1970-01-01T00:00:00Z",
      "end_time": "1970-01-01T00:00:00Z",
      "published": true,
      "primary_stream_url": "string",
      "bg_color_hex": "string",
      "cover_image_url": "string",
      "banner_image_url": "string",
      "status": "live",
      "position": 0,
      "role": "string",
      "featured": true
    }
  ],
  "parent_events": [
    {
      "id": 0,
      "membership_id": 0,
      "title": "string",
      "event_name_slug": "string",
      "event_variation_slug": "string",
      "path": "string",
      "description": "string",
      "type_of": "live_stream",
      "start_time": "1970-01-01T00:00:00Z",
      "end_time": "1970-01-01T00:00:00Z",
      "published": true,
      "primary_stream_url": "string",
      "bg_color_hex": "string",
      "cover_image_url": "string",
      "banner_image_url": "string",
      "status": "live",
      "position": 0,
      "role": "string",
      "featured": true
    }
  ]
}
```

Full hierarchy and categorized sub-event schedule for an event

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|event_id|integer(int64)|true|none|none|
|hero_state|string|true|none|none|
|hero_sub_event|[EventSummary](#schemaeventsummary)|false|none|Compact event summary with hierarchy membership metadata|
|live_sub_events|[[EventSummary](#schemaeventsummary)]|true|none|none|
|upcoming_sub_events|[[EventSummary](#schemaeventsummary)]|true|none|none|
|past_sub_events|[[EventSummary](#schemaeventsummary)]|true|none|none|
|sub_events|[[EventSummary](#schemaeventsummary)]|true|none|none|
|parent_events|[[EventSummary](#schemaeventsummary)]|true|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|hero_state|live|
|hero_state|upcoming|
|hero_state|past|
|hero_state|empty|

<h2 id="tocS_Event">Event</h2>
<!-- backwards compatibility -->
<a id="schemaevent"></a>
<a id="schema_Event"></a>
<a id="tocSevent"></a>
<a id="tocsevent"></a>

```json
{
  "id": 0,
  "title": "string",
  "event_name_slug": "string",
  "event_variation_slug": "string",
  "description": "string",
  "full_details": "string",
  "type_of": "live_stream",
  "start_time": "1970-01-01T00:00:00Z",
  "end_time": "1970-01-01T00:00:00Z",
  "published": true,
  "elevated": true,
  "priority_elevation": true,
  "allow_articles": true,
  "primary_stream_url": "string",
  "bg_color_hex": "string",
  "banner_image_url": "string",
  "social_image_url": "string",
  "broadcast_config": "no_broadcast",
  "broadcast_ended_at": "1970-01-01T00:00:00Z",
  "user_id": 0,
  "organization_id": 0,
  "page_id": 0,
  "data": {},
  "tags_array": [
    "string"
  ],
  "cached_tag_list": "string",
  "parent_event_ids": [
    0
  ],
  "sub_event_ids": [
    0
  ],
  "parent_events": [
    {
      "id": 0,
      "membership_id": 0,
      "title": "string",
      "event_name_slug": "string",
      "event_variation_slug": "string",
      "path": "string",
      "description": "string",
      "type_of": "live_stream",
      "start_time": "1970-01-01T00:00:00Z",
      "end_time": "1970-01-01T00:00:00Z",
      "published": true,
      "primary_stream_url": "string",
      "bg_color_hex": "string",
      "cover_image_url": "string",
      "banner_image_url": "string",
      "status": "live",
      "position": 0,
      "role": "string",
      "featured": true
    }
  ],
  "sub_events": [
    {
      "id": 0,
      "membership_id": 0,
      "title": "string",
      "event_name_slug": "string",
      "event_variation_slug": "string",
      "path": "string",
      "description": "string",
      "type_of": "live_stream",
      "start_time": "1970-01-01T00:00:00Z",
      "end_time": "1970-01-01T00:00:00Z",
      "published": true,
      "primary_stream_url": "string",
      "bg_color_hex": "string",
      "cover_image_url": "string",
      "banner_image_url": "string",
      "status": "live",
      "position": 0,
      "role": "string",
      "featured": true
    }
  ],
  "schedule": {
    "hero_state": "live",
    "hero_sub_event": {
      "id": 0,
      "membership_id": 0,
      "title": "string",
      "event_name_slug": "string",
      "event_variation_slug": "string",
      "path": "string",
      "description": "string",
      "type_of": "live_stream",
      "start_time": "1970-01-01T00:00:00Z",
      "end_time": "1970-01-01T00:00:00Z",
      "published": true,
      "primary_stream_url": "string",
      "bg_color_hex": "string",
      "cover_image_url": "string",
      "banner_image_url": "string",
      "status": "live",
      "position": 0,
      "role": "string",
      "featured": true
    },
    "live_count": 0,
    "upcoming_count": 0,
    "past_count": 0,
    "total_count": 0
  },
  "created_at": "1970-01-01T00:00:00Z",
  "updated_at": "1970-01-01T00:00:00Z"
}
```

Representation of an event

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|integer(int64)|true|none|none|
|title|string|true|none|none|
|event_name_slug|string|true|none|none|
|event_variation_slug|string|true|none|none|
|description|string \| null|false|none|none|
|full_details|string \| null|false|none|Full text dump of all event details, intended for agent and API consumption.|
|type_of|string|true|none|none|
|start_time|string(date-time)|true|none|none|
|end_time|string(date-time)|true|none|none|
|published|boolean|true|none|none|
|elevated|boolean|false|none|none|
|priority_elevation|boolean|false|none|none|
|allow_articles|boolean|false|none|none|
|primary_stream_url|string \| null|false|none|none|
|bg_color_hex|string \| null|false|none|none|
|banner_image_url|string \| null|false|none|Wide page banner image URL (1600x320, 5:1).|
|social_image_url|string \| null|false|none|Social sharing (og:image) and event card image URL (1200x630, 1.91:1).|
|broadcast_config|string|false|none|none|
|broadcast_ended_at|string(date-time) \| null|false|none|none|
|user_id|integer(int64) \| null|false|none|none|
|organization_id|integer(int64) \| null|false|none|none|
|page_id|integer(int64) \| null|false|none|none|
|data|object \| null|false|none|none|
|tags_array|[string]|false|none|none|
|cached_tag_list|string \| null|false|none|none|
|parent_event_ids|[integer(int64)]|false|none|none|
|sub_event_ids|[integer(int64)]|false|none|none|
|parent_events|[[EventSummary](#schemaeventsummary)]|false|none|none|
|sub_events|[[EventSummary](#schemaeventsummary)]|false|none|none|
|schedule|[EventScheduleSummary](#schemaeventschedulesummary)|false|none|Live and upcoming sub-event schedule summary for a parent event|
|created_at|string(date-time)|true|none|none|
|updated_at|string(date-time)|true|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type_of|live_stream|
|type_of|takeover|
|type_of|other|
|type_of|challenge|
|type_of|meetup|
|type_of|conference|
|broadcast_config|no_broadcast|
|broadcast_config|tagged_broadcast|
|broadcast_config|global_broadcast|

<h2 id="tocS_EventInput">EventInput</h2>
<!-- backwards compatibility -->
<a id="schemaeventinput"></a>
<a id="schema_EventInput"></a>
<a id="tocSeventinput"></a>
<a id="tocseventinput"></a>

```json
{
  "event": {
    "title": "string",
    "event_name_slug": "string",
    "event_variation_slug": "string",
    "description": "string",
    "body_markdown": "string",
    "full_details": "string",
    "primary_stream_url": "string",
    "published": false,
    "elevated": false,
    "priority_elevation": false,
    "allow_articles": false,
    "bg_color_hex": "string",
    "start_time": "1970-01-01T00:00:00Z",
    "end_time": "1970-01-01T00:00:00Z",
    "type_of": "live_stream",
    "organization_id": 0,
    "cover_image": "string",
    "banner_image": "string",
    "tag_list": "string",
    "parent_event_ids": [
      0
    ],
    "sub_event_ids": [
      0
    ],
    "sub_event_memberships": [
      {
        "child_event_id": 0,
        "position": 0,
        "role": "string",
        "featured": true
      }
    ],
    "data": {}
  }
}
```

Representation of an Event to be created/updated

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|event|object|true|none|none|
