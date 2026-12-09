type Cursor = string
type Bookmark = {
  id: string
  firstCreatedAt?: string
  createdAt: string
  modifiedAt: string | null
  title?: string | null
  archived: boolean
  favourited: boolean
  taggingStatus: 'success' | 'failure' | 'pending' | null
  summarizationStatus: 'success' | 'failure' | 'pending' | null
  embeddingStatus: 'success' | 'failure' | 'pending' | null
  note?: string | null
  summary?: string | null
  source?: 'api' | 'web' | 'cli' | 'mobile' | 'extension' | 'singlefile' | 'rss' | 'import' | null
  userId: string
  tags: { id: string; name: string; attachedBy: 'ai' | 'human' }[]
  content:
    | {
        type: 'link'
        url: string
        title?: string | null
        description?: string | null
        imageUrl?: string | null
        imageAssetId?: string | null
        screenshotAssetId?: string | null
        pdfAssetId?: string | null
        fullPageArchiveAssetId?: string | null
        precrawledArchiveAssetId?: string | null
        videoAssetId?: string | null
        favicon?: string | null
        htmlContent?: string | null
        contentAssetId?: string | null
        readerViewStatus?: 'readable' | 'not_readable' | 'uncertain' | 'unavailable' | null
        readerViewScore?: number | null
        preferredPreview?: 'reader_view' | 'screenshot' | 'overview' | null
        crawledAt?: string | null
        crawlStatus?: 'success' | 'failure' | 'pending' | null
        author?: string | null
        publisher?: string | null
        datePublished?: string | null
        dateModified?: string | null
      }
    | { type: 'text'; text: string; sourceUrl?: string | null }
    | {
        type: 'asset'
        assetType: 'image' | 'pdf'
        assetId: string
        fileName?: string | null
        sourceUrl?: string | null
        size?: number | null
        content?: string | null
      }
    | { type: 'unknown' }
  assets: {
    id: string
    assetType:
      | 'linkHtmlContent'
      | 'screenshot'
      | 'pdf'
      | 'assetScreenshot'
      | 'bannerImage'
      | 'fullPageArchive'
      | 'video'
      | 'bookmarkAsset'
      | 'precrawledArchive'
      | 'userUploaded'
      | 'avatar'
      | 'unknown'
    fileName?: string | null
    size?: number | null
  }[]
}
type PaginatedBookmarks = { bookmarks: Bookmark[]; nextCursor: string | null }
type Error = { code: string; message: string }
type BookmarkId = string
type BookmarkReadableContent = {
  bookmarkId: string
  bookmarkType: 'link' | 'text' | 'asset'
  format: 'markdown' | 'text'
  content: string
  contentVersion: string
  range: { start: number; end: number; total: number }
  nextCursor: string | null
  truncated: boolean
}
type TagId = string
type List = {
  id: string
  name: string
  description?: string | null
  icon: string
  parentId: string | null
  type?: 'manual' | 'smart'
  query?: string | null
  public: boolean
  hasCollaborators: boolean
  userRole: 'owner' | 'editor' | 'viewer' | 'public'
}
type Highlight = {
  bookmarkId: string
  startOffset: number
  endOffset: number
  color?: 'yellow' | 'red' | 'green' | 'blue'
  text: string | null
  prefix: string | null
  suffix: string | null
  note: string | null
  id: string
  userId: string
  createdAt: string
}
type AssetId = string
type ListId = string
type Tag = {
  id: string
  name: string
  numBookmarks: number
  numBookmarksByAttachedType: { ai?: number; human?: number }
}
type HighlightWithBookmark = {
  bookmarkId: string
  startOffset: number
  endOffset: number
  color?: 'yellow' | 'red' | 'green' | 'blue'
  text: string | null
  prefix: string | null
  suffix: string | null
  note: string | null
  id: string
  userId: string
  createdAt: string
  bookmark: { title: string | null; url: string | null }
}
type PaginatedHighlights = { highlights: HighlightWithBookmark[]; nextCursor: string | null }
type HighlightId = string
type UploadedAsset = { assetId: string; contentType: string; size: number; fileName: string }
type SignedAssetUrl = { assetId: string; signedUrl: string; expiresAt: string }
type BackupId = string
type Feed = {
  id: string
  name: string
  url: string
  enabled: boolean
  importTags: boolean
  lastFetchedStatus: 'success' | 'failure' | 'pending' | null
  lastFetchedAt: string | null
  lastSuccessfulFetchAt: string | null
}
type FeedId = string
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/bookmarks': {
      $get:
        | {
            input: {
              query: {
                archived?: string
                favourited?: string
                sortOrder?: 'asc' | 'desc'
                limit?: unknown
                cursor?: Cursor
                includeContent?: string
              }
            }
            output: PaginatedBookmarks
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                archived?: string
                favourited?: string
                sortOrder?: 'asc' | 'desc'
                limit?: unknown
                cursor?: Cursor
                includeContent?: string
              }
            }
            output: string
            outputFormat: 'text'
            status: 401
          }
      $post:
        | {
            input: {
              json: {
                title?: string | null
                archived?: boolean
                favourited?: boolean
                note?: string
                summary?: string
                createdAt?: string
                crawlPriority?: 'low' | 'normal'
                importSessionId?: string
                source?:
                  | 'api'
                  | 'web'
                  | 'cli'
                  | 'mobile'
                  | 'extension'
                  | 'singlefile'
                  | 'rss'
                  | 'import'
              } & (
                | { type: 'link'; url: string; precrawledArchiveId?: string }
                | { type: 'text'; text: string; sourceUrl?: string }
                | {
                    type: 'asset'
                    assetType: 'image' | 'pdf'
                    assetId: string
                    fileName?: string
                    sourceUrl?: string
                  }
              )
            }
            output: Bookmark
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                title?: string | null
                archived?: boolean
                favourited?: boolean
                note?: string
                summary?: string
                createdAt?: string
                crawlPriority?: 'low' | 'normal'
                importSessionId?: string
                source?:
                  | 'api'
                  | 'web'
                  | 'cli'
                  | 'mobile'
                  | 'extension'
                  | 'singlefile'
                  | 'rss'
                  | 'import'
              } & (
                | { type: 'link'; url: string; precrawledArchiveId?: string }
                | { type: 'text'; text: string; sourceUrl?: string }
                | {
                    type: 'asset'
                    assetType: 'image' | 'pdf'
                    assetId: string
                    fileName?: string
                    sourceUrl?: string
                  }
              )
            }
            output: Bookmark
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                title?: string | null
                archived?: boolean
                favourited?: boolean
                note?: string
                summary?: string
                createdAt?: string
                crawlPriority?: 'low' | 'normal'
                importSessionId?: string
                source?:
                  | 'api'
                  | 'web'
                  | 'cli'
                  | 'mobile'
                  | 'extension'
                  | 'singlefile'
                  | 'rss'
                  | 'import'
              } & (
                | { type: 'link'; url: string; precrawledArchiveId?: string }
                | { type: 'text'; text: string; sourceUrl?: string }
                | {
                    type: 'asset'
                    assetType: 'image' | 'pdf'
                    assetId: string
                    fileName?: string
                    sourceUrl?: string
                  }
              )
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                title?: string | null
                archived?: boolean
                favourited?: boolean
                note?: string
                summary?: string
                createdAt?: string
                crawlPriority?: 'low' | 'normal'
                importSessionId?: string
                source?:
                  | 'api'
                  | 'web'
                  | 'cli'
                  | 'mobile'
                  | 'extension'
                  | 'singlefile'
                  | 'rss'
                  | 'import'
              } & (
                | { type: 'link'; url: string; precrawledArchiveId?: string }
                | { type: 'text'; text: string; sourceUrl?: string }
                | {
                    type: 'asset'
                    assetType: 'image' | 'pdf'
                    assetId: string
                    fileName?: string
                    sourceUrl?: string
                  }
              )
            }
            output: string
            outputFormat: 'text'
            status: 401
          }
    }
  } & {
    '/bookmarks/search': {
      $get:
        | {
            input: {
              query: {
                q: string
                searchMode?: 'fts' | 'semantic' | 'hybrid'
                sortOrder?: 'asc' | 'desc' | 'relevance'
                limit?: unknown
                cursor?: Cursor
                includeContent?: string
              }
            }
            output: PaginatedBookmarks
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                q: string
                searchMode?: 'fts' | 'semantic' | 'hybrid'
                sortOrder?: 'asc' | 'desc' | 'relevance'
                limit?: unknown
                cursor?: Cursor
                includeContent?: string
              }
            }
            output: string
            outputFormat: 'text'
            status: 401
          }
    }
  } & {
    '/bookmarks/check-url': {
      $get:
        | {
            input: { query: { url: string } }
            output: { bookmarkId: string | null }
            outputFormat: 'json'
            status: 200
          }
        | { input: { query: { url: string } }; output: string; outputFormat: 'text'; status: 401 }
    }
  } & {
    '/bookmarks/:bookmarkId': {
      $get:
        | {
            input: { param: { bookmarkId: BookmarkId } } & { query: { includeContent?: string } }
            output: Bookmark
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { bookmarkId: BookmarkId } } & { query: { includeContent?: string } }
            output: string
            outputFormat: 'text'
            status: 401
          }
        | {
            input: { param: { bookmarkId: BookmarkId } } & { query: { includeContent?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { bookmarkId: BookmarkId } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { bookmarkId: BookmarkId } }
            output: string
            outputFormat: 'text'
            status: 401
          }
        | {
            input: { param: { bookmarkId: BookmarkId } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $patch:
        | {
            input: { param: { bookmarkId: BookmarkId } } & {
              json: {
                archived?: boolean
                favourited?: boolean
                summary?: string | null
                note?: string
                title?: string | null
                createdAt?: string
                url?: string
                description?: string | null
                author?: string | null
                publisher?: string | null
                datePublished?: string | null
                dateModified?: string | null
                text?: string | null
                assetContent?: string | null
              }
            }
            output: {
              id: string
              firstCreatedAt?: string
              createdAt: string
              modifiedAt: string | null
              title?: string | null
              archived: boolean
              favourited: boolean
              taggingStatus: 'success' | 'failure' | 'pending' | null
              summarizationStatus: 'success' | 'failure' | 'pending' | null
              embeddingStatus: 'success' | 'failure' | 'pending' | null
              note?: string | null
              summary?: string | null
              source?:
                | 'api'
                | 'web'
                | 'cli'
                | 'mobile'
                | 'extension'
                | 'singlefile'
                | 'rss'
                | 'import'
                | null
              userId: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { bookmarkId: BookmarkId } } & {
              json: {
                archived?: boolean
                favourited?: boolean
                summary?: string | null
                note?: string
                title?: string | null
                createdAt?: string
                url?: string
                description?: string | null
                author?: string | null
                publisher?: string | null
                datePublished?: string | null
                dateModified?: string | null
                text?: string | null
                assetContent?: string | null
              }
            }
            output: string
            outputFormat: 'text'
            status: 401
          }
        | {
            input: { param: { bookmarkId: BookmarkId } } & {
              json: {
                archived?: boolean
                favourited?: boolean
                summary?: string | null
                note?: string
                title?: string | null
                createdAt?: string
                url?: string
                description?: string | null
                author?: string | null
                publisher?: string | null
                datePublished?: string | null
                dateModified?: string | null
                text?: string | null
                assetContent?: string | null
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/bookmarks/:bookmarkId/content': {
      $get:
        | {
            input: { param: { bookmarkId: BookmarkId } } & {
              query: { format?: 'markdown' | 'text'; maxChars?: unknown; cursor?: string }
            }
            output: BookmarkReadableContent
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { bookmarkId: BookmarkId } } & {
              query: { format?: 'markdown' | 'text'; maxChars?: unknown; cursor?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { bookmarkId: BookmarkId } } & {
              query: { format?: 'markdown' | 'text'; maxChars?: unknown; cursor?: string }
            }
            output: string
            outputFormat: 'text'
            status: 401
          }
        | {
            input: { param: { bookmarkId: BookmarkId } } & {
              query: { format?: 'markdown' | 'text'; maxChars?: unknown; cursor?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { bookmarkId: BookmarkId } } & {
              query: { format?: 'markdown' | 'text'; maxChars?: unknown; cursor?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/bookmarks/:bookmarkId/summarize': {
      $post:
        | {
            input: { param: { bookmarkId: BookmarkId } }
            output: {
              id: string
              firstCreatedAt?: string
              createdAt: string
              modifiedAt: string | null
              title?: string | null
              archived: boolean
              favourited: boolean
              taggingStatus: 'success' | 'failure' | 'pending' | null
              summarizationStatus: 'success' | 'failure' | 'pending' | null
              embeddingStatus: 'success' | 'failure' | 'pending' | null
              note?: string | null
              summary?: string | null
              source?:
                | 'api'
                | 'web'
                | 'cli'
                | 'mobile'
                | 'extension'
                | 'singlefile'
                | 'rss'
                | 'import'
                | null
              userId: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { bookmarkId: BookmarkId } }
            output: string
            outputFormat: 'text'
            status: 401
          }
        | {
            input: { param: { bookmarkId: BookmarkId } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/bookmarks/:bookmarkId/tags': {
      $post:
        | {
            input: { param: { bookmarkId: BookmarkId } } & {
              json: { tags: { tagId?: string; tagName?: string; attachedBy?: 'ai' | 'human' }[] }
            }
            output: { attached: TagId[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { bookmarkId: BookmarkId } } & {
              json: { tags: { tagId?: string; tagName?: string; attachedBy?: 'ai' | 'human' }[] }
            }
            output: string
            outputFormat: 'text'
            status: 401
          }
        | {
            input: { param: { bookmarkId: BookmarkId } } & {
              json: { tags: { tagId?: string; tagName?: string; attachedBy?: 'ai' | 'human' }[] }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { bookmarkId: BookmarkId } } & {
              json: { tags: { tagId?: string; tagName?: string; attachedBy?: 'ai' | 'human' }[] }
            }
            output: { detached: TagId[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { bookmarkId: BookmarkId } } & {
              json: { tags: { tagId?: string; tagName?: string; attachedBy?: 'ai' | 'human' }[] }
            }
            output: string
            outputFormat: 'text'
            status: 401
          }
        | {
            input: { param: { bookmarkId: BookmarkId } } & {
              json: { tags: { tagId?: string; tagName?: string; attachedBy?: 'ai' | 'human' }[] }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/bookmarks/:bookmarkId/lists': {
      $get:
        | {
            input: { param: { bookmarkId: BookmarkId } }
            output: { lists: List[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { bookmarkId: BookmarkId } }
            output: string
            outputFormat: 'text'
            status: 401
          }
        | {
            input: { param: { bookmarkId: BookmarkId } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/bookmarks/:bookmarkId/highlights': {
      $get:
        | {
            input: { param: { bookmarkId: BookmarkId } }
            output: { highlights: Highlight[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { bookmarkId: BookmarkId } }
            output: string
            outputFormat: 'text'
            status: 401
          }
        | {
            input: { param: { bookmarkId: BookmarkId } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/bookmarks/:bookmarkId/assets': {
      $post:
        | {
            input: { param: { bookmarkId: BookmarkId } } & {
              json: {
                id: string
                assetType:
                  | 'linkHtmlContent'
                  | 'screenshot'
                  | 'pdf'
                  | 'assetScreenshot'
                  | 'bannerImage'
                  | 'fullPageArchive'
                  | 'video'
                  | 'bookmarkAsset'
                  | 'precrawledArchive'
                  | 'userUploaded'
                  | 'avatar'
                  | 'unknown'
              }
            }
            output: {
              id: string
              assetType:
                | 'linkHtmlContent'
                | 'screenshot'
                | 'pdf'
                | 'assetScreenshot'
                | 'bannerImage'
                | 'fullPageArchive'
                | 'video'
                | 'bookmarkAsset'
                | 'precrawledArchive'
                | 'userUploaded'
                | 'avatar'
                | 'unknown'
              fileName?: string | null
              size?: number | null
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { bookmarkId: BookmarkId } } & {
              json: {
                id: string
                assetType:
                  | 'linkHtmlContent'
                  | 'screenshot'
                  | 'pdf'
                  | 'assetScreenshot'
                  | 'bannerImage'
                  | 'fullPageArchive'
                  | 'video'
                  | 'bookmarkAsset'
                  | 'precrawledArchive'
                  | 'userUploaded'
                  | 'avatar'
                  | 'unknown'
              }
            }
            output: string
            outputFormat: 'text'
            status: 401
          }
        | {
            input: { param: { bookmarkId: BookmarkId } } & {
              json: {
                id: string
                assetType:
                  | 'linkHtmlContent'
                  | 'screenshot'
                  | 'pdf'
                  | 'assetScreenshot'
                  | 'bannerImage'
                  | 'fullPageArchive'
                  | 'video'
                  | 'bookmarkAsset'
                  | 'precrawledArchive'
                  | 'userUploaded'
                  | 'avatar'
                  | 'unknown'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/bookmarks/:bookmarkId/assets/:assetId': {
      $put:
        | {
            input: { param: { bookmarkId: BookmarkId; assetId: AssetId } } & {
              json: { assetId: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { bookmarkId: BookmarkId; assetId: AssetId } } & {
              json: { assetId: string }
            }
            output: string
            outputFormat: 'text'
            status: 401
          }
        | {
            input: { param: { bookmarkId: BookmarkId; assetId: AssetId } } & {
              json: { assetId: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { bookmarkId: BookmarkId; assetId: AssetId } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { bookmarkId: BookmarkId; assetId: AssetId } }
            output: string
            outputFormat: 'text'
            status: 401
          }
        | {
            input: { param: { bookmarkId: BookmarkId; assetId: AssetId } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/lists': {
      $get:
        | { input: {}; output: { lists: List[] }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: string; outputFormat: 'text'; status: 401 }
      $post:
        | {
            input: {
              json: {
                name: string
                description?: string
                icon: string
                type?: 'manual' | 'smart'
                query?: string
                parentId?: string | null
              }
            }
            output: List
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                name: string
                description?: string
                icon: string
                type?: 'manual' | 'smart'
                query?: string
                parentId?: string | null
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                name: string
                description?: string
                icon: string
                type?: 'manual' | 'smart'
                query?: string
                parentId?: string | null
              }
            }
            output: string
            outputFormat: 'text'
            status: 401
          }
    }
  } & {
    '/lists/:listId': {
      $get:
        | { input: { param: { listId: ListId } }; output: List; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { listId: ListId } }
            output: string
            outputFormat: 'text'
            status: 401
          }
        | { input: { param: { listId: ListId } }; output: Error; outputFormat: 'json'; status: 404 }
      $delete:
        | { input: { param: { listId: ListId } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { listId: ListId } }
            output: string
            outputFormat: 'text'
            status: 401
          }
        | { input: { param: { listId: ListId } }; output: Error; outputFormat: 'json'; status: 404 }
      $patch:
        | {
            input: { param: { listId: ListId } } & {
              json: {
                name?: string
                description?: string | null
                icon?: string
                parentId?: string | null
                query?: string
                public?: boolean
              }
            }
            output: List
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { listId: ListId } } & {
              json: {
                name?: string
                description?: string | null
                icon?: string
                parentId?: string | null
                query?: string
                public?: boolean
              }
            }
            output: string
            outputFormat: 'text'
            status: 401
          }
        | {
            input: { param: { listId: ListId } } & {
              json: {
                name?: string
                description?: string | null
                icon?: string
                parentId?: string | null
                query?: string
                public?: boolean
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/lists/:listId/bookmarks': {
      $get:
        | {
            input: { param: { listId: ListId } } & {
              query: {
                sortOrder?: 'asc' | 'desc'
                limit?: unknown
                cursor?: Cursor
                includeContent?: string
              }
            }
            output: PaginatedBookmarks
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { listId: ListId } } & {
              query: {
                sortOrder?: 'asc' | 'desc'
                limit?: unknown
                cursor?: Cursor
                includeContent?: string
              }
            }
            output: string
            outputFormat: 'text'
            status: 401
          }
        | {
            input: { param: { listId: ListId } } & {
              query: {
                sortOrder?: 'asc' | 'desc'
                limit?: unknown
                cursor?: Cursor
                includeContent?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/lists/:listId/bookmarks/:bookmarkId': {
      $put:
        | {
            input: { param: { listId: ListId; bookmarkId: BookmarkId } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { listId: ListId; bookmarkId: BookmarkId } }
            output: string
            outputFormat: 'text'
            status: 401
          }
        | {
            input: { param: { listId: ListId; bookmarkId: BookmarkId } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { listId: ListId; bookmarkId: BookmarkId } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { listId: ListId; bookmarkId: BookmarkId } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { listId: ListId; bookmarkId: BookmarkId } }
            output: string
            outputFormat: 'text'
            status: 401
          }
        | {
            input: { param: { listId: ListId; bookmarkId: BookmarkId } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/tags': {
      $get:
        | {
            input: {
              query: {
                nameContains?: string
                sort?: 'name' | 'usage' | 'relevance'
                attachedBy?: 'ai' | 'human' | 'none'
                cursor?: string
                limit?: unknown
              }
            }
            output: { tags: Tag[]; nextCursor: string | null }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                nameContains?: string
                sort?: 'name' | 'usage' | 'relevance'
                attachedBy?: 'ai' | 'human' | 'none'
                cursor?: string
                limit?: unknown
              }
            }
            output: string
            outputFormat: 'text'
            status: 401
          }
      $post:
        | {
            input: { json: { name: string } }
            output: { id: string; name: string }
            outputFormat: 'json'
            status: 201
          }
        | { input: { json: { name: string } }; output: string; outputFormat: 'text'; status: 401 }
    }
  } & {
    '/tags/:tagId': {
      $get:
        | { input: { param: { tagId: TagId } }; output: Tag; outputFormat: 'json'; status: 200 }
        | { input: { param: { tagId: TagId } }; output: string; outputFormat: 'text'; status: 401 }
        | { input: { param: { tagId: TagId } }; output: Error; outputFormat: 'json'; status: 404 }
      $delete:
        | { input: { param: { tagId: TagId } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { tagId: TagId } }; output: string; outputFormat: 'text'; status: 401 }
        | { input: { param: { tagId: TagId } }; output: Error; outputFormat: 'json'; status: 404 }
      $patch:
        | {
            input: { param: { tagId: TagId } } & { json: { name?: string } }
            output: { id: string; name: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tagId: TagId } } & { json: { name?: string } }
            output: string
            outputFormat: 'text'
            status: 401
          }
        | {
            input: { param: { tagId: TagId } } & { json: { name?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/tags/:tagId/bookmarks': {
      $get:
        | {
            input: { param: { tagId: TagId } } & {
              query: {
                sortOrder?: 'asc' | 'desc'
                limit?: unknown
                cursor?: Cursor
                includeContent?: string
              }
            }
            output: PaginatedBookmarks
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tagId: TagId } } & {
              query: {
                sortOrder?: 'asc' | 'desc'
                limit?: unknown
                cursor?: Cursor
                includeContent?: string
              }
            }
            output: string
            outputFormat: 'text'
            status: 401
          }
        | {
            input: { param: { tagId: TagId } } & {
              query: {
                sortOrder?: 'asc' | 'desc'
                limit?: unknown
                cursor?: Cursor
                includeContent?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/highlights': {
      $get:
        | {
            input: { query: { limit?: unknown; cursor?: Cursor } }
            output: PaginatedHighlights
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; cursor?: Cursor } }
            output: string
            outputFormat: 'text'
            status: 401
          }
      $post:
        | {
            input: {
              json: {
                bookmarkId: string
                startOffset: number
                endOffset: number
                color?: 'yellow' | 'red' | 'green' | 'blue'
                text: string | null
                prefix?: string | null
                suffix?: string | null
                note: string | null
              }
            }
            output: Highlight
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                bookmarkId: string
                startOffset: number
                endOffset: number
                color?: 'yellow' | 'red' | 'green' | 'blue'
                text: string | null
                prefix?: string | null
                suffix?: string | null
                note: string | null
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                bookmarkId: string
                startOffset: number
                endOffset: number
                color?: 'yellow' | 'red' | 'green' | 'blue'
                text: string | null
                prefix?: string | null
                suffix?: string | null
                note: string | null
              }
            }
            output: string
            outputFormat: 'text'
            status: 401
          }
        | {
            input: {
              json: {
                bookmarkId: string
                startOffset: number
                endOffset: number
                color?: 'yellow' | 'red' | 'green' | 'blue'
                text: string | null
                prefix?: string | null
                suffix?: string | null
                note: string | null
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/highlights/:highlightId': {
      $get:
        | {
            input: { param: { highlightId: HighlightId } }
            output: Highlight
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { highlightId: HighlightId } }
            output: string
            outputFormat: 'text'
            status: 401
          }
        | {
            input: { param: { highlightId: HighlightId } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { highlightId: HighlightId } }
            output: Highlight
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { highlightId: HighlightId } }
            output: string
            outputFormat: 'text'
            status: 401
          }
        | {
            input: { param: { highlightId: HighlightId } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $patch:
        | {
            input: { param: { highlightId: HighlightId } } & {
              json: { color?: 'yellow' | 'red' | 'green' | 'blue'; note?: string | null }
            }
            output: Highlight
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { highlightId: HighlightId } } & {
              json: { color?: 'yellow' | 'red' | 'green' | 'blue'; note?: string | null }
            }
            output: string
            outputFormat: 'text'
            status: 401
          }
        | {
            input: { param: { highlightId: HighlightId } } & {
              json: { color?: 'yellow' | 'red' | 'green' | 'blue'; note?: string | null }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/users/me': {
      $get:
        | {
            input: {}
            output: {
              id: string
              name?: string | null
              email?: string | null
              image?: string | null
              localUser: boolean
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: string; outputFormat: 'text'; status: 401 }
    }
  } & {
    '/users/me/stats': {
      $get:
        | {
            input: {}
            output: {
              numBookmarks: number
              numFavorites: number
              numArchived: number
              numTags: number
              numLists: number
              numHighlights: number
              bookmarksByType: { link: number; text: number; asset: number }
              topDomains: { domain: string; count: number }[]
              totalAssetSize: number
              assetsByType: { type: string; count: number; totalSize: number }[]
              bookmarkingActivity: {
                thisWeek: number
                thisMonth: number
                thisYear: number
                byHour: { hour: number; count: number }[]
                byDayOfWeek: { day: number; count: number }[]
              }
              tagUsage: { name: string; count: number }[]
              bookmarksBySource: {
                source:
                  | 'api'
                  | 'web'
                  | 'cli'
                  | 'mobile'
                  | 'extension'
                  | 'singlefile'
                  | 'rss'
                  | 'import'
                  | null
                count: number
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: string; outputFormat: 'text'; status: 401 }
    }
  } & {
    '/assets': {
      $post:
        | {
            input: { form: { file: File } }
            output: UploadedAsset
            outputFormat: 'json'
            status: 200
          }
        | { input: { form: { file: File } }; output: string; outputFormat: 'text'; status: 401 }
    }
  } & {
    '/assets/:assetId': {
      $get:
        | { input: { param: { assetId: AssetId } }; output: {}; outputFormat: string; status: 200 }
        | {
            input: { param: { assetId: AssetId } }
            output: string
            outputFormat: 'text'
            status: 401
          }
    }
  } & {
    '/assets/:assetId/signed-url': {
      $get:
        | {
            input: { param: { assetId: AssetId } }
            output: SignedAssetUrl
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { assetId: AssetId } }
            output: string
            outputFormat: 'text'
            status: 401
          }
    }
  } & {
    '/admin/users/:userId': {
      $put:
        | {
            input: { param: { userId: string } } & {
              json: {
                role?: 'user' | 'admin'
                bookmarkQuota?: number | null
                storageQuota?: number | null
                browserCrawlingEnabled?: boolean | null
              }
            }
            output: { success: boolean }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string } } & {
              json: {
                role?: 'user' | 'admin'
                bookmarkQuota?: number | null
                storageQuota?: number | null
                browserCrawlingEnabled?: boolean | null
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string } } & {
              json: {
                role?: 'user' | 'admin'
                bookmarkQuota?: number | null
                storageQuota?: number | null
                browserCrawlingEnabled?: boolean | null
              }
            }
            output: string
            outputFormat: 'text'
            status: 401
          }
        | {
            input: { param: { userId: string } } & {
              json: {
                role?: 'user' | 'admin'
                bookmarkQuota?: number | null
                storageQuota?: number | null
                browserCrawlingEnabled?: boolean | null
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { userId: string } } & {
              json: {
                role?: 'user' | 'admin'
                bookmarkQuota?: number | null
                storageQuota?: number | null
                browserCrawlingEnabled?: boolean | null
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/admin/jobs/trigger/recrawl': {
      $post:
        | {
            input: {
              json: {
                crawlStatus?: 'success' | 'failure' | 'pending' | 'all'
                runInference?: boolean
                modifiedWithinSeconds?: number
              }
            }
            output: { success: boolean }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                crawlStatus?: 'success' | 'failure' | 'pending' | 'all'
                runInference?: boolean
                modifiedWithinSeconds?: number
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                crawlStatus?: 'success' | 'failure' | 'pending' | 'all'
                runInference?: boolean
                modifiedWithinSeconds?: number
              }
            }
            output: string
            outputFormat: 'text'
            status: 401
          }
        | {
            input: {
              json: {
                crawlStatus?: 'success' | 'failure' | 'pending' | 'all'
                runInference?: boolean
                modifiedWithinSeconds?: number
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/admin/jobs/trigger/reindex': {
      $post:
        | {
            input: { json: { modifiedWithinSeconds?: number } }
            output: { success: boolean }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { modifiedWithinSeconds?: number } }
            output: string
            outputFormat: 'text'
            status: 401
          }
        | {
            input: { json: { modifiedWithinSeconds?: number } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/admin/jobs/trigger/inference': {
      $post:
        | {
            input: {
              json: {
                type: 'tag' | 'summarize'
                status?: 'success' | 'failure' | 'pending' | 'all'
                modifiedWithinSeconds?: number
              }
            }
            output: { success: boolean }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                type: 'tag' | 'summarize'
                status?: 'success' | 'failure' | 'pending' | 'all'
                modifiedWithinSeconds?: number
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                type: 'tag' | 'summarize'
                status?: 'success' | 'failure' | 'pending' | 'all'
                modifiedWithinSeconds?: number
              }
            }
            output: string
            outputFormat: 'text'
            status: 401
          }
        | {
            input: {
              json: {
                type: 'tag' | 'summarize'
                status?: 'success' | 'failure' | 'pending' | 'all'
                modifiedWithinSeconds?: number
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/backups': {
      $get:
        | {
            input: {}
            output: {
              backups: {
                id: string
                userId: string
                assetId: string | null
                createdAt: string
                size: number
                bookmarkCount: number
                status: 'pending' | 'success' | 'failure'
                errorMessage?: string | null
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: string; outputFormat: 'text'; status: 401 }
      $post:
        | {
            input: {}
            output: {
              id: string
              userId: string
              assetId: string | null
              createdAt: string
              size: number
              bookmarkCount: number
              status: 'pending' | 'success' | 'failure'
              errorMessage?: string | null
            }
            outputFormat: 'json'
            status: 201
          }
        | { input: {}; output: string; outputFormat: 'text'; status: 401 }
    }
  } & {
    '/backups/:backupId': {
      $get:
        | {
            input: { param: { backupId: BackupId } }
            output: {
              id: string
              userId: string
              assetId: string | null
              createdAt: string
              size: number
              bookmarkCount: number
              status: 'pending' | 'success' | 'failure'
              errorMessage?: string | null
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { backupId: BackupId } }
            output: string
            outputFormat: 'text'
            status: 401
          }
        | {
            input: { param: { backupId: BackupId } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { backupId: BackupId } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { backupId: BackupId } }
            output: string
            outputFormat: 'text'
            status: 401
          }
        | {
            input: { param: { backupId: BackupId } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/backups/:backupId/download': {
      $get:
        | {
            input: { param: { backupId: BackupId } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { backupId: BackupId } }
            output: string
            outputFormat: 'text'
            status: 401
          }
        | {
            input: { param: { backupId: BackupId } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/feeds': {
      $get:
        | { input: {}; output: { feeds: Feed[] }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: string; outputFormat: 'text'; status: 401 }
      $post:
        | {
            input: { json: { name: string; url: string; enabled: boolean; importTags?: boolean } }
            output: Feed
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { name: string; url: string; enabled: boolean; importTags?: boolean } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { name: string; url: string; enabled: boolean; importTags?: boolean } }
            output: string
            outputFormat: 'text'
            status: 401
          }
    }
  } & {
    '/feeds/:feedId': {
      $get:
        | { input: { param: { feedId: FeedId } }; output: Feed; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { feedId: FeedId } }
            output: string
            outputFormat: 'text'
            status: 401
          }
        | { input: { param: { feedId: FeedId } }; output: Error; outputFormat: 'json'; status: 404 }
      $patch:
        | {
            input: { param: { feedId: FeedId } } & {
              json: { name?: string; url?: string; enabled?: boolean; importTags?: boolean }
            }
            output: Feed
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { feedId: FeedId } } & {
              json: { name?: string; url?: string; enabled?: boolean; importTags?: boolean }
            }
            output: string
            outputFormat: 'text'
            status: 401
          }
        | {
            input: { param: { feedId: FeedId } } & {
              json: { name?: string; url?: string; enabled?: boolean; importTags?: boolean }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | { input: { param: { feedId: FeedId } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { feedId: FeedId } }
            output: string
            outputFormat: 'text'
            status: 401
          }
        | { input: { param: { feedId: FeedId } }; output: Error; outputFormat: 'json'; status: 404 }
    }
  } & {
    '/feeds/:feedId/fetch': {
      $post:
        | { input: { param: { feedId: FeedId } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { feedId: FeedId } }
            output: string
            outputFormat: 'text'
            status: 401
          }
        | { input: { param: { feedId: FeedId } }; output: Error; outputFormat: 'json'; status: 404 }
    }
  } & {
    '/problem-reports': {
      $post:
        | {
            input: {
              json: {
                category: 'bug' | 'content' | 'performance' | 'account' | 'other'
                description: string
                diagnostics?: {
                  pageUrl?: string
                  userAgent?: string
                  language?: string
                  timezone?: string
                  viewport?: string
                  screen?: string
                  devicePixelRatio?: number
                  theme?: string
                  online?: boolean
                  clientTimestamp?: string
                  recentErrors?: { message: string; source?: string; timestamp: string }[]
                }
              }
            }
            output: { reportId: string }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                category: 'bug' | 'content' | 'performance' | 'account' | 'other'
                description: string
                diagnostics?: {
                  pageUrl?: string
                  userAgent?: string
                  language?: string
                  timezone?: string
                  viewport?: string
                  screen?: string
                  devicePixelRatio?: number
                  theme?: string
                  online?: boolean
                  clientTimestamp?: string
                  recentErrors?: { message: string; source?: string; timestamp: string }[]
                }
              }
            }
            output: string
            outputFormat: 'text'
            status: 401
          }
        | {
            input: {
              json: {
                category: 'bug' | 'content' | 'performance' | 'account' | 'other'
                description: string
                diagnostics?: {
                  pageUrl?: string
                  userAgent?: string
                  language?: string
                  timezone?: string
                  viewport?: string
                  screen?: string
                  devicePixelRatio?: number
                  theme?: string
                  online?: boolean
                  clientTimestamp?: string
                  recentErrors?: { message: string; source?: string; timestamp: string }[]
                }
              }
            }
            output: Error
            outputFormat: 'json'
            status: 412
          }
    }
  },
  '/'
>
export default routes
