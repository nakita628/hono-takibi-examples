import { createRoute, z } from '@hono/zod-openapi'

const PaginationSchema = z
  .object({
    has_more: z.boolean().openapi({ description: 'Next page is available' }),
    next_offset: z.string().openapi({ description: 'Token used to retrieve the next page' }),
    results: z.int().min(0).openapi({ description: 'Number of values found in the results' }),
    max_per_page: z.int().min(0).openapi({ description: 'Maximal number of entries per page' }),
  })
  .openapi({ required: ['has_more', 'max_per_page', 'results', 'next_offset'] })
  .openapi('Pagination')

const PolicyConditionSchema = z
  .record(z.string(), z.array(z.string()))
  .openapi({
    description: 'Condition operator (e.g., IpAddress)',
    example: { IpAddress: ['192.168.0.1/32', '192.168.0.2/32'] },
  })
  .openapi('PolicyCondition')

const StatementSchema = z
  .object({
    effect: z.enum(['allow', 'deny']),
    resource: z.string(),
    action: z.array(z.string()).min(1),
    condition: z
      .record(z.string(), PolicyConditionSchema)
      .exactOptional()
      .openapi({ description: 'Optional conditions for when this statement applies.' }),
  })
  .openapi({ required: ['effect', 'resource', 'action'] })
  .openapi('Statement')

const PolicySchema = z
  .object({
    id: z.string(),
    creation_date: z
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
      .openapi({ type: 'integer', format: 'int64', description: 'Unix Epoch in seconds' }),
    statement: z.array(StatementSchema).min(1),
  })
  .openapi({ required: ['id', 'statement'] })
  .openapi('Policy')

type PolicyListType = {
  pagination: z.infer<typeof PaginationSchema>
  results: z.infer<typeof PolicySchema>[]
}

const RepositorySchema = z
  .object({
    id: z.string(),
    creation_date: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64', description: 'Unix Epoch in seconds' }),
    default_branch: z.string(),
    storage_id: z
      .string()
      .exactOptional()
      .openapi({ description: 'Unique identifier of the underlying data store. *EXPERIMENTAL*' }),
    storage_namespace: z
      .string()
      .openapi({
        description:
          'Filesystem URI to store the underlying data in (e.g. "s3://my-bucket/some/path/")',
      }),
    read_only: z
      .boolean()
      .exactOptional()
      .openapi({
        description:
          'Whether the repository is a read-only repository- not relevant for bare repositories',
      }),
  })
  .openapi({ required: ['creation_date', 'id', 'default_branch', 'storage_namespace'] })
  .openapi('Repository')

const RepositoryMetadataSchema = z.record(z.string(), z.string()).openapi('RepositoryMetadata')

const RepositoryMetadataSetSchema = z
  .object({ metadata: z.record(z.string(), z.string()) })
  .openapi({ required: ['metadata'] })
  .openapi('RepositoryMetadataSet')

const RepositoryMetadataKeysSchema = z
  .object({ keys: z.array(z.string().openapi({ description: 'metadata key' })) })
  .openapi({ required: ['keys'] })
  .openapi('RepositoryMetadataKeys')

const RepositoryListSchema = z
  .object({ pagination: PaginationSchema, results: z.array(RepositorySchema) })
  .openapi({ required: ['pagination', 'results'] })
  .openapi('RepositoryList')

const FindMergeBaseResultSchema = z
  .object({
    source_commit_id: z.string().openapi({ description: 'The commit ID of the merge source' }),
    destination_commit_id: z
      .string()
      .openapi({ description: 'The commit ID of the merge destination' }),
    base_commit_id: z.string().openapi({ description: 'The commit ID of the merge base' }),
  })
  .openapi({ required: ['source_commit_id', 'destination_commit_id', 'base_commit_id'] })
  .openapi('FindMergeBaseResult')

const MergeResultSchema = z
  .object({ reference: z.string() })
  .openapi({ required: ['reference'] })
  .openapi('MergeResult')

const RepositoryCreationSchema = z
  .object({
    name: z.string().regex(/^[a-z0-9][a-z0-9-]{2,62}$/),
    storage_id: z
      .string()
      .exactOptional()
      .openapi({ description: 'Unique identifier of the underlying data store. *EXPERIMENTAL*' }),
    storage_namespace: z
      .string()
      .regex(/^(s3|gs|https?|mem|local|transient):\/\/.*$/)
      .openapi({
        description:
          'Filesystem URI to store the underlying data in (e.g. "s3://my-bucket/some/path/")',
        example: 's3://example-bucket/',
      }),
    default_branch: z.string().exactOptional().openapi({ example: 'main' }),
    sample_data: z.boolean().default(false).exactOptional().openapi({ example: true }),
    read_only: z.boolean().default(false).exactOptional().openapi({ example: true }),
  })
  .openapi({ required: ['name', 'storage_namespace'] })
  .openapi('RepositoryCreation')

const PathListSchema = z
  .object({ paths: z.array(z.string().openapi({ description: 'Object path' })) })
  .openapi({ required: ['paths'] })
  .openapi('PathList')

const ObjectUserMetadataSchema = z.record(z.string(), z.string()).openapi('ObjectUserMetadata')

const DiffObjectStatSchema = z
  .object({
    checksum: z.string(),
    mtime: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64', description: 'Unix Epoch in seconds' }),
    content_type: z.string().openapi({ description: 'Object media type' }),
    metadata: ObjectUserMetadataSchema.exactOptional(),
  })
  .openapi({ required: ['checksum', 'mtime', 'content_type'] })
  .openapi('DiffObjectStat')

const ObjectStatsSchema = z
  .object({
    path: z.string(),
    path_type: z.enum(['common_prefix', 'object']),
    physical_address: z
      .string()
      .openapi({
        description:
          'The location of the object on the underlying object store.\nFormatted as a native URI with the object store type as scheme ("s3://...", "gs://...", etc.)\nOr, in the case of presign=true, will be an HTTP URL to be consumed via regular HTTP GET\n',
      }),
    physical_address_expiry: z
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
        description:
          'If present and nonzero, physical_address is a pre-signed URL and\nwill expire at this Unix Epoch time.  This will be shorter than\nthe pre-signed URL lifetime if an authentication token is about\nto expire.\n\nThis field is *optional*.\n',
      }),
    checksum: z.string(),
    size_bytes: z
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
        description:
          'The number of bytes in the object.  lakeFS always populates this\nfield when returning ObjectStats.  This field is optional _for\nthe client_ to supply, for instance on upload.\n',
      }),
    mtime: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64', description: 'Unix Epoch in seconds' }),
    metadata: ObjectUserMetadataSchema.exactOptional(),
    content_type: z.string().exactOptional().openapi({ description: 'Object media type' }),
  })
  .openapi({ required: ['checksum', 'physical_address', 'path', 'path_type', 'mtime'] })
  .openapi('ObjectStats')

const ObjectStatsListSchema = z
  .object({ pagination: PaginationSchema, results: z.array(ObjectStatsSchema) })
  .openapi({ required: ['pagination', 'results'] })
  .openapi('ObjectStatsList')

const UpdateObjectUserMetadataSchema = z
  .object({
    set: ObjectUserMetadataSchema.openapi({ description: 'Set this object user metadata' }),
  })
  .openapi({ required: ['set'] })
  .openapi('UpdateObjectUserMetadata')

const ObjectCopyCreationSchema = z
  .object({
    src_path: z.string().openapi({ description: 'path of the copied object relative to the ref' }),
    src_ref: z
      .string()
      .exactOptional()
      .openapi({ description: 'a reference, if empty uses the provided branch as ref' }),
    force: z.boolean().default(false).exactOptional(),
    shallow: z
      .boolean()
      .default(false)
      .exactOptional()
      .openapi({
        description:
          'Create a shallow copy of the object (without copying the actual data). At the moment shallow copy only works for same repository and branch. \nPlease note that shallow copied objects might be in contention with garbage collection and branch retention policies - use with caution.\n',
      }),
  })
  .openapi({ required: ['src_path'] })
  .openapi('ObjectCopyCreation')

const ObjectStageCreationSchema = z
  .object({
    physical_address: z.string(),
    checksum: z.string(),
    size_bytes: z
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
    mtime: z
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
      .openapi({ type: 'integer', format: 'int64', description: 'Unix Epoch in seconds' }),
    metadata: ObjectUserMetadataSchema.exactOptional(),
    content_type: z.string().exactOptional().openapi({ description: 'Object media type' }),
    force: z.boolean().default(false).exactOptional(),
  })
  .openapi({ required: ['physical_address', 'checksum', 'size_bytes'] })
  .openapi('ObjectStageCreation')

const UnderlyingObjectPropertiesSchema = z
  .object({ storage_class: z.string().nullable().exactOptional() })
  .openapi({ required: [] })
  .openapi('UnderlyingObjectProperties')

const RefSchema = z
  .object({ id: z.string(), commit_id: z.string() })
  .openapi({ required: ['id', 'commit_id'] })
  .openapi('Ref')

const RefListSchema = z
  .object({ pagination: PaginationSchema, results: z.array(RefSchema) })
  .openapi({ required: ['pagination', 'results'] })
  .openapi('RefList')

const DiffSchema = z
  .object({
    type: z.enum(['added', 'removed', 'changed', 'conflict', 'prefix_changed']),
    path: z.string(),
    path_type: z.enum(['common_prefix', 'object']),
    size_bytes: z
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
        description: 'represents the size of the added/changed/deleted entry',
      }),
    right: DiffObjectStatSchema.exactOptional().openapi({
      description: 'ObjectStats of the right side of the diff.',
    }),
  })
  .openapi({ required: ['type', 'path', 'path_type'] })
  .openapi('Diff')

const DiffListSchema = z
  .object({ pagination: PaginationSchema, results: z.array(DiffSchema) })
  .openapi({ required: ['pagination', 'results'] })
  .openapi('DiffList')

const ResetCreationSchema = z
  .object({
    type: z
      .enum(['object', 'common_prefix', 'reset'])
      .openapi({ description: 'What to reset according to path.' }),
    path: z.string().exactOptional(),
    force: z.boolean().default(false).exactOptional(),
  })
  .openapi({ required: ['type'] })
  .openapi('ResetCreation')

const CommitOverridesSchema = z
  .object({
    message: z.string().exactOptional().openapi({ description: 'replace the commit message' }),
    metadata: z
      .record(z.string(), z.string())
      .exactOptional()
      .openapi({ description: 'replace the metadata of the commit' }),
  })
  .openapi({ required: [] })
  .openapi('CommitOverrides')

const RevertCreationSchema = z
  .object({
    ref: z.string().openapi({ description: 'the commit to revert, given by a ref' }),
    commit_overrides: CommitOverridesSchema.exactOptional(),
    parent_number: z
      .int()
      .openapi({
        description:
          'when reverting a merge commit, the parent number (starting from 1) relative to which to perform the revert.',
      }),
    force: z.boolean().default(false).exactOptional(),
    allow_empty: z
      .boolean()
      .default(false)
      .exactOptional()
      .openapi({ description: 'allow empty commit (revert without changes)' }),
  })
  .openapi({ required: ['parent_number', 'ref'] })
  .openapi('RevertCreation')

const CherryPickCreationSchema = z
  .object({
    ref: z.string().openapi({ description: 'the commit to cherry-pick, given by a ref' }),
    parent_number: z
      .int()
      .exactOptional()
      .openapi({
        description:
          'When cherry-picking a merge commit, the parent number (starting from 1) with which to perform the diff.\nThe default branch is parent 1.\n',
      }),
    commit_overrides: CommitOverridesSchema.exactOptional(),
    force: z.boolean().default(false).exactOptional(),
  })
  .openapi({ required: ['ref'] })
  .openapi('CherryPickCreation')

const CommitSchema = z
  .object({
    id: z.string(),
    parents: z.array(z.string()),
    committer: z.string(),
    message: z.string(),
    creation_date: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64', description: 'Unix Epoch in seconds' }),
    meta_range_id: z.string(),
    metadata: z.record(z.string(), z.string()).exactOptional(),
    generation: z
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
    version: z.int().min(0).max(1).exactOptional(),
  })
  .openapi({
    required: ['id', 'parents', 'committer', 'message', 'creation_date', 'meta_range_id'],
  })
  .openapi('Commit')

const CommitListSchema = z
  .object({ pagination: PaginationSchema, results: z.array(CommitSchema) })
  .openapi({ required: ['pagination', 'results'] })
  .openapi('CommitList')

const CommitCreationSchema = z
  .object({
    message: z.string(),
    metadata: z.record(z.string(), z.string()).exactOptional(),
    date: z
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
        description: 'set date to override creation date in the commit (Unix Epoch in seconds)',
      }),
    allow_empty: z
      .boolean()
      .default(false)
      .exactOptional()
      .openapi({ description: 'sets whether a commit can contain no changes' }),
    force: z.boolean().default(false).exactOptional(),
  })
  .openapi({ required: ['message'] })
  .openapi('CommitCreation')

const CommitRecordCreationSchema = z
  .object({
    commit_id: z.string().openapi({ description: 'id of the commit record' }),
    version: z.int().min(0).max(1).openapi({ description: 'version of the commit record' }),
    committer: z.string().openapi({ description: 'committer of the commit record' }),
    message: z.string().openapi({ description: 'message of the commit record' }),
    metarange_id: z.string().openapi({ description: 'metarange_id of the commit record' }),
    creation_date: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64', description: 'Unix Epoch in seconds' }),
    parents: z.array(z.string()).openapi({ description: 'parents of the commit record' }),
    metadata: z
      .record(z.string(), z.string())
      .exactOptional()
      .openapi({ description: 'metadata of the commit record' }),
    generation: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({
        type: 'integer',
        format: 'int64',
        description: 'generation of the commit record',
      }),
    force: z.boolean().default(false).exactOptional(),
  })
  .openapi({
    required: [
      'commit_id',
      'version',
      'committer',
      'message',
      'metarange_id',
      'creation_date',
      'parents',
      'generation',
    ],
  })
  .openapi('CommitRecordCreation')

const MergeSchema = z
  .object({
    message: z.string().exactOptional(),
    metadata: z.record(z.string(), z.string()).exactOptional(),
    strategy: z
      .string()
      .exactOptional()
      .openapi({
        description:
          "In case of a merge conflict, this option will force the merge process to automatically favor changes from the dest branch ('dest-wins') or from the source branch('source-wins'). In case no selection is made, the merge process will fail in case of a conflict",
      }),
    force: z
      .boolean()
      .default(false)
      .exactOptional()
      .openapi({
        description: 'Allow merge into a read-only branch or into a branch with the same content',
      }),
    allow_empty: z
      .boolean()
      .default(false)
      .exactOptional()
      .openapi({ description: 'Allow merge when the branches have the same content' }),
    squash_merge: z
      .boolean()
      .default(false)
      .exactOptional()
      .openapi({
        description:
          "If set, set only the destination branch as a parent, which \"squashes\" the merge to\nappear as a single commit on the destination branch.  The source commit is no longer\na part of the merge commit; consider adding it to the 'metadata' or 'message'\nfields.  This behaves like a GitHub or GitLab \"squash merge\", or in Git terms 'git\nmerge --squash; git commit ...'.\n",
      }),
  })
  .openapi({ required: [] })
  .openapi('Merge')

const BranchCreationSchema = z
  .object({
    name: z.string(),
    source: z.string(),
    force: z.boolean().default(false).exactOptional(),
    hidden: z
      .boolean()
      .default(false)
      .exactOptional()
      .openapi({
        description:
          'When set, branch will not show up when listing branches by default. *EXPERIMENTAL*',
      }),
  })
  .openapi({ required: ['name', 'source'] })
  .openapi('BranchCreation')

const TagCreationSchema = z
  .object({
    id: z.string().openapi({ description: 'ID of tag to create' }),
    ref: z.string().openapi({ description: 'the commit to tag' }),
    force: z.boolean().default(false).exactOptional(),
  })
  .openapi({ description: 'Make tag ID point at this REF.', required: ['id', 'ref'] })
  .openapi('TagCreation')

const TaskInfoSchema = z
  .object({ id: z.string().openapi({ description: 'ID of the task' }) })
  .openapi({ required: ['id'] })
  .openapi('TaskInfo')

const RefsDumpSchema = z
  .object({
    commits_meta_range_id: z.string(),
    tags_meta_range_id: z.string(),
    branches_meta_range_id: z.string(),
  })
  .openapi({ required: ['branches_meta_range_id', 'tags_meta_range_id', 'commits_meta_range_id'] })
  .openapi('RefsDump')

const RepositoryDumpStatusSchema = z
  .object({
    id: z.string().openapi({ description: 'ID of the task' }),
    done: z.boolean(),
    update_time: z.iso.datetime({ offset: true }),
    error: z.string().exactOptional(),
    refs: RefsDumpSchema.exactOptional(),
  })
  .openapi({ required: ['id', 'done', 'update_time'] })
  .openapi('RepositoryDumpStatus')

const RepositoryRestoreStatusSchema = z
  .object({
    id: z.string().openapi({ description: 'ID of the task' }),
    done: z.boolean(),
    update_time: z.iso.datetime({ offset: true }),
    error: z.string().exactOptional(),
  })
  .openapi({ required: ['id', 'done', 'update_time'] })
  .openapi('RepositoryRestoreStatus')

const RefsRestoreSchema = z
  .object({
    commits_meta_range_id: z.string(),
    tags_meta_range_id: z.string(),
    branches_meta_range_id: z.string(),
    force: z.boolean().default(false).exactOptional(),
  })
  .openapi({ required: ['branches_meta_range_id', 'tags_meta_range_id', 'commits_meta_range_id'] })
  .openapi('RefsRestore')

const StorageURISchema = z
  .object({ location: z.string() })
  .openapi({
    description: 'URI to a path in a storage provider (e.g. "s3://bucket1/path/to/object")',
    required: ['location'],
  })
  .openapi('StorageURI')

const ErrorSchema = z
  .object({ message: z.string().openapi({ description: 'short message explaining the error' }) })
  .openapi({ required: ['message'] })
  .openapi('Error')

const ObjectErrorSchema = z
  .object({
    status_code: z
      .int()
      .openapi({ description: 'HTTP status code associated for operation on path' }),
    message: z.string().openapi({ description: 'short message explaining status_code' }),
    path: z.string().exactOptional().openapi({ description: 'affected path' }),
  })
  .openapi({ required: ['status_code', 'message'] })
  .openapi('ObjectError')

const ObjectErrorListSchema = z
  .object({ errors: z.array(ObjectErrorSchema) })
  .openapi({ required: ['errors'] })
  .openapi('ObjectErrorList')

const UserSchema = z
  .object({
    id: z.string().openapi({ description: 'A unique identifier for the user. Cannot be edited.' }),
    creation_date: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64', description: 'Unix Epoch in seconds' }),
    friendly_name: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'A shorter name for the user than the id. Unlike id it does not identify the user (it\nmight not be unique). Used in some places in the UI.\n',
      }),
    email: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'The email address of the user. If API authentication is enabled, this field is mandatory and will be invited to login.\nIf API authentication is disabled, this field will be ignored. All current APIAuthenticators require the email to be \nlowercase and unique, although custom authenticators may not enforce this.\n',
      }),
  })
  .openapi({ required: ['id', 'creation_date'] })
  .openapi('User')

const CurrentUserSchema = z
  .object({ user: UserSchema })
  .openapi({ required: ['user'] })
  .openapi('CurrentUser')

const UserCreationSchema = z
  .object({ id: z.string().openapi({ description: 'a unique identifier for the user.' }) })
  .openapi({ required: ['id'] })
  .openapi('UserCreation')

const LoginConfigSchema = z
  .object({
    login_failed_message: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'Message to display to users who fail to login; a full sentence that is rendered\nin HTML and may contain a link to a secondary login method\n',
      }),
  })
  .openapi({ required: [] })
  .openapi('LoginConfig')

const SetupStateSchema = z
  .object({
    state: z.enum(['initialized', 'not_initialized']).exactOptional(),
    comm_prefs_missing: z
      .boolean()
      .exactOptional()
      .openapi({ description: 'true if the comm prefs are missing.' }),
    login_config: LoginConfigSchema.exactOptional(),
  })
  .openapi({ required: [] })
  .openapi('SetupState')

const AccessKeyCredentialsSchema = z
  .object({
    access_key_id: z
      .string()
      .min(1)
      .openapi({
        description: 'access key ID to set for user for use in integration testing.',
        example: 'AKIAIOSFODNN7EXAMPLE',
      }),
    secret_access_key: z
      .string()
      .min(1)
      .openapi({
        description: 'secret access key to set for user for use in integration testing.',
        example: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY',
      }),
  })
  .openapi({ required: ['access_key_id', 'secret_access_key'] })
  .openapi('AccessKeyCredentials')

const SetupSchema = z
  .object({
    username: z.string().openapi({ description: 'an identifier for the user (e.g. jane.doe)' }),
    key: AccessKeyCredentialsSchema.exactOptional(),
    firstName: z.string().exactOptional().openapi({ description: 'the provided first name' }),
    lastName: z.string().exactOptional().openapi({ description: 'the provided last name' }),
    email: z.string().exactOptional().openapi({ description: 'the provided email' }),
    companyName: z.string().exactOptional().openapi({ description: 'the provided company name' }),
    country: z.string().exactOptional().openapi({ description: 'the provided country' }),
    featureUpdates: z
      .boolean()
      .exactOptional()
      .openapi({ description: 'user preference to receive feature updates' }),
    securityUpdates: z
      .boolean()
      .exactOptional()
      .openapi({ deprecated: true, description: 'Deprecated: no longer used' }),
  })
  .openapi({ required: ['username'] })
  .openapi('Setup')

const CommPrefsInputSchema = z
  .object({
    firstName: z.string().exactOptional().openapi({ description: 'the provided first name' }),
    lastName: z.string().exactOptional().openapi({ description: 'the provided last name' }),
    email: z.string().exactOptional().openapi({ description: 'the provided email' }),
    companyName: z.string().exactOptional().openapi({ description: 'the provided company name' }),
    country: z.string().exactOptional().openapi({ description: 'the provided country' }),
    featureUpdates: z
      .boolean()
      .openapi({ description: 'user preference to receive feature updates' }),
    securityUpdates: z
      .boolean()
      .openapi({ deprecated: true, description: 'Deprecated: no longer used' }),
  })
  .openapi({ required: ['featureUpdates', 'securityUpdates'] })
  .openapi('CommPrefsInput')

const CredentialsSchema = z
  .object({
    access_key_id: z.string(),
    creation_date: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64', description: 'Unix Epoch in seconds' }),
  })
  .openapi({ required: ['creation_date', 'access_key_id'] })
  .openapi('Credentials')

const CredentialsListSchema = z
  .object({ pagination: PaginationSchema, results: z.array(CredentialsSchema) })
  .openapi({ required: ['pagination', 'results'] })
  .openapi('CredentialsList')

const CredentialsWithSecretSchema = z
  .object({
    access_key_id: z.string(),
    secret_access_key: z.string(),
    creation_date: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64', description: 'Unix Epoch in seconds' }),
  })
  .openapi({ required: ['access_key_id', 'creation_date', 'secret_access_key'] })
  .openapi('CredentialsWithSecret')

const GroupSchema = z
  .object({
    id: z.string(),
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    creation_date: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .openapi({ type: 'integer', format: 'int64', description: 'Unix Epoch in seconds' }),
  })
  .openapi({ required: ['creation_date', 'id'] })
  .openapi('Group')

const GroupListSchema = z
  .object({ pagination: PaginationSchema, results: z.array(GroupSchema) })
  .openapi({ required: ['results', 'pagination'] })
  .openapi('GroupList')

const UserListSchema = z
  .object({ pagination: PaginationSchema, results: z.array(UserSchema) })
  .openapi({ required: ['pagination', 'results'] })
  .openapi('UserList')

const LoginInformationSchema = z
  .object({ access_key_id: z.string(), secret_access_key: z.string() })
  .openapi({ required: ['access_key_id', 'secret_access_key'] })
  .openapi('LoginInformation')

const ExternalLoginInformationSchema = z
  .object({
    token_expiration_duration: z.int().exactOptional(),
    identityRequest: z.looseObject({}),
  })
  .openapi({ required: ['identityRequest'] })
  .openapi('ExternalLoginInformation')

const StsAuthRequestSchema = z
  .object({
    code: z.string(),
    state: z.string(),
    redirect_uri: z.string(),
    ttl_seconds: z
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
        description:
          'The time-to-live for the generated token in seconds.  The default\nvalue is 3600 seconds (1 hour) maximum time allowed is 12 hours.\n',
      }),
  })
  .openapi({ required: ['code', 'state', 'redirect_uri'] })
  .openapi('StsAuthRequest')

const AuthenticationTokenSchema = z
  .object({
    token: z
      .string()
      .openapi({ description: 'a JWT token that could be used to authenticate requests' }),
    token_expiration: z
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
      .openapi({ type: 'integer', format: 'int64', description: 'Unix Epoch in seconds' }),
  })
  .openapi({ required: ['token'] })
  .openapi('AuthenticationToken')

const GroupCreationSchema = z
  .object({ id: z.string(), description: z.string().exactOptional() })
  .openapi({ required: ['id'] })
  .openapi('GroupCreation')

const PolicyListSchema: z.ZodType<PolicyListType> = z
  .object({ pagination: PaginationSchema, results: z.array(PolicySchema) })
  .openapi({ required: ['pagination', 'results'] })
  .openapi('PolicyList')

const StorageConfigSchema = z
  .object({
    blockstore_type: z.string(),
    blockstore_namespace_example: z.string(),
    blockstore_namespace_ValidityRegex: z.string(),
    default_namespace_prefix: z.string().exactOptional(),
    pre_sign_support: z.boolean(),
    pre_sign_support_ui: z.boolean(),
    import_support: z.boolean(),
    import_validity_regex: z.string(),
    pre_sign_multipart_upload: z.boolean().exactOptional(),
    blockstore_id: z.string().exactOptional(),
    blockstore_description: z.string().exactOptional(),
  })
  .openapi({
    required: [
      'blockstore_type',
      'blockstore_namespace_example',
      'blockstore_namespace_ValidityRegex',
      'pre_sign_support',
      'pre_sign_support_ui',
      'import_support',
      'import_validity_regex',
    ],
  })
  .openapi('StorageConfig')

const StorageConfigListSchema = z.array(StorageConfigSchema).openapi('StorageConfigList')

const VersionConfigSchema = z
  .object({
    version: z.string().exactOptional(),
    version_context: z.string().exactOptional(),
    latest_version: z.string().exactOptional(),
    upgrade_recommended: z.boolean().exactOptional(),
    upgrade_url: z.string().exactOptional(),
  })
  .openapi({ required: [] })
  .openapi('VersionConfig')

const CustomViewerSchema = z
  .object({
    name: z.string(),
    url: z.string(),
    extensions: z.array(z.string()).exactOptional(),
    content_types: z.array(z.string()).exactOptional(),
  })
  .openapi({ required: ['name', 'url'] })
  .openapi('CustomViewer')

const UIConfigSchema = z
  .object({ custom_viewers: z.array(CustomViewerSchema).exactOptional() })
  .openapi({ required: [] })
  .openapi('UIConfig')

const CapabilitiesConfigSchema = z.looseObject({}).openapi('CapabilitiesConfig')

const ConfigSchema = z
  .object({
    version_config: VersionConfigSchema.exactOptional(),
    storage_config: StorageConfigSchema.exactOptional(),
    storage_config_list: StorageConfigListSchema.exactOptional(),
    ui_config: UIConfigSchema.exactOptional(),
    capabilities_config: CapabilitiesConfigSchema.exactOptional(),
  })
  .openapi({ required: [] })
  .openapi('Config')

const GarbageCollectionConfigSchema = z
  .object({
    grace_period: z
      .int()
      .exactOptional()
      .openapi({
        description:
          'Duration in seconds. Objects created in the recent grace_period will not be collected.',
      }),
  })
  .openapi({ required: [] })
  .openapi('GarbageCollectionConfig')

const ActionRunSchema = z
  .object({
    run_id: z.string(),
    branch: z.string(),
    start_time: z.iso.datetime({ offset: true }),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    event_type: z.string(),
    status: z.enum(['failed', 'completed']),
    commit_id: z.string(),
  })
  .openapi({ required: ['run_id', 'branch', 'start_time', 'commit_id', 'event_type', 'status'] })
  .openapi('ActionRun')

const ActionRunListSchema = z
  .object({ pagination: PaginationSchema, results: z.array(ActionRunSchema) })
  .openapi({ required: ['pagination', 'results'] })
  .openapi('ActionRunList')

const HookRunSchema = z
  .object({
    hook_run_id: z.string(),
    action: z.string(),
    hook_id: z.string(),
    start_time: z.iso.datetime({ offset: true }),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    status: z.enum(['failed', 'completed']),
  })
  .openapi({ required: ['hook_run_id', 'action', 'hook_id', 'start_time', 'status'] })
  .openapi('HookRun')

const HookRunListSchema = z
  .object({ pagination: PaginationSchema, results: z.array(HookRunSchema) })
  .openapi({ required: ['pagination', 'results'] })
  .openapi('HookRunList')

const StagingLocationSchema = z
  .object({
    physical_address: z.string().exactOptional(),
    presigned_url: z
      .string()
      .nullable()
      .exactOptional()
      .openapi({
        description:
          'if presign=true is passed in the request, this field will contain a pre-signed URL to use when uploading',
      }),
    presigned_url_expiry: z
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
        description:
          'If present and nonzero, physical_address is a pre-signed URL and\nwill expire at this Unix Epoch time.  This will be shorter than\nthe pre-signed URL lifetime if an authentication token is about\nto expire.\n\nThis field is *optional*.\n',
      }),
  })
  .openapi({ description: 'location for placing an object when staging it', required: [] })
  .openapi('StagingLocation')

const StagingMetadataSchema = z
  .object({
    staging: StagingLocationSchema,
    checksum: z
      .string()
      .openapi({
        description: 'unique identifier of object content on backing store (typically ETag)',
      }),
    size_bytes: z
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
    user_metadata: z.record(z.string(), z.string()).exactOptional(),
    content_type: z.string().exactOptional().openapi({ description: 'Object media type' }),
    mtime: z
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
        description: 'Unix Epoch in seconds.  May be ignored by server.',
      }),
    force: z.boolean().default(false).exactOptional(),
  })
  .openapi({
    description: 'information about uploaded object',
    required: ['staging', 'checksum', 'size_bytes'],
  })
  .openapi('StagingMetadata')

const GarbageCollectionPrepareResponseSchema = z
  .object({
    run_id: z
      .string()
      .openapi({
        description: 'a unique identifier generated for this GC job',
        example: '64eaa103-d726-4a33-bcb8-7c0b4abfe09e',
      }),
    gc_commits_location: z
      .string()
      .openapi({
        description: 'location of the resulting commits csv table (partitioned by run_id)',
        example: 's3://my-storage-namespace/_lakefs/retention/commits',
      }),
    gc_addresses_location: z
      .string()
      .openapi({
        description: 'location to use for expired addresses parquet table (partitioned by run_id)',
        example: 's3://my-storage-namespace/_lakefs/retention/addresses',
      }),
    gc_commits_presigned_url: z
      .string()
      .exactOptional()
      .openapi({ description: 'a presigned url to download the commits csv' }),
  })
  .openapi({ required: ['run_id', 'gc_commits_location', 'gc_addresses_location'] })
  .openapi('GarbageCollectionPrepareResponse')

const PrepareGarbageCollectionCommitsStatusSchema = z
  .object({
    task_id: z.string().openapi({ description: 'the id of the task preparing the GC commits' }),
    completed: z
      .boolean()
      .openapi({
        description: 'true if the task has completed (either successfully or with an error)',
      }),
    update_time: z.iso
      .datetime({ offset: true })
      .openapi({ description: 'last time the task status was updated' }),
    result: GarbageCollectionPrepareResponseSchema.exactOptional(),
    error: ErrorSchema.exactOptional(),
  })
  .openapi({ required: ['task_id', 'completed', 'update_time'] })
  .openapi('PrepareGarbageCollectionCommitsStatus')

const PrepareGCUncommittedRequestSchema = z
  .object({ continuation_token: z.string().exactOptional() })
  .openapi({ required: [] })
  .openapi('PrepareGCUncommittedRequest')

const PrepareGCUncommittedResponseSchema = z
  .object({
    run_id: z.string(),
    gc_uncommitted_location: z
      .string()
      .openapi({ description: 'location of uncommitted information data' }),
    continuation_token: z.string().exactOptional(),
  })
  .openapi({ required: ['run_id', 'gc_uncommitted_location'] })
  .openapi('PrepareGCUncommittedResponse')

const GarbageCollectionRuleSchema = z
  .object({ branch_id: z.string(), retention_days: z.int() })
  .openapi({ required: ['branch_id', 'retention_days'] })
  .openapi('GarbageCollectionRule')

const GarbageCollectionRulesSchema = z
  .object({ default_retention_days: z.int(), branches: z.array(GarbageCollectionRuleSchema) })
  .openapi({ required: ['default_retention_days', 'branches'] })
  .openapi('GarbageCollectionRules')

const BranchProtectionRuleSchema = z
  .object({
    pattern: z
      .string()
      .min(1)
      .openapi({
        description: 'fnmatch pattern for the branch name, supporting * and ? wildcards',
        example: 'stable_*',
      }),
  })
  .openapi({ required: ['pattern'] })
  .openapi('BranchProtectionRule')

const ImportLocationSchema = z
  .object({
    type: z
      .enum(['common_prefix', 'object'])
      .openapi({ description: "Path type, can either be 'common_prefix' or 'object'" }),
    path: z
      .string()
      .openapi({
        description:
          "A source location to a 'common_prefix' or to a single object. Must match the lakeFS installation blockstore type.",
        example: 's3://my-bucket/production/collections/',
      }),
    destination: z
      .string()
      .openapi({
        description:
          "Destination for the imported objects on the branch. Must be a relative path to the branch.\nIf the type is an 'object', the destination is the exact object name under the branch.\nIf the type is a 'common_prefix', the destination is the prefix under the branch.\n",
        example: 'collections/',
      }),
  })
  .openapi({ required: ['type', 'path', 'destination'] })
  .openapi('ImportLocation')

const ImportCreationSchema = z
  .object({
    paths: z.array(ImportLocationSchema),
    commit: CommitCreationSchema,
    force: z.boolean().default(false).exactOptional(),
  })
  .openapi({
    required: ['paths', 'commit'],
    example: {
      commit: { message: 'Importing collections from S3' },
      paths: [
        {
          path: 's3://my-bucket/production/collections/',
          destination: 'collections/',
          type: 'common_prefix',
        },
        {
          path: 's3://my-bucket/production/collections/file1',
          destination: 'collections/file1',
          type: 'object',
        },
      ],
    },
  })
  .openapi('ImportCreation')

const RangeMetadataSchema = z
  .object({
    id: z
      .string()
      .openapi({
        description: 'ID of the range.',
        example: '480e19972a6fbe98ab8e81ae5efdfd1a29037587e91244e87abd4adefffdb01c',
      }),
    min_key: z
      .string()
      .openapi({
        description: 'First key in the range.',
        example: 'production/collections/some/file_1.parquet',
      }),
    max_key: z
      .string()
      .openapi({
        description: 'Last key in the range.',
        example: 'production/collections/some/file_8229.parquet',
      }),
    count: z.int().openapi({ description: 'Number of records in the range.' }),
    estimated_size: z.int().openapi({ description: 'Estimated size of the range in bytes' }),
  })
  .openapi({ required: ['id', 'min_key', 'max_key', 'count', 'estimated_size'] })
  .openapi('RangeMetadata')

const ImportStatusSchema = z
  .object({
    completed: z.boolean(),
    update_time: z.iso.datetime({ offset: true }),
    ingested_objects: z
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
        description: 'Number of objects processed so far',
      }),
    metarange_id: z.string().exactOptional(),
    commit: CommitSchema.exactOptional(),
    error: ErrorSchema.exactOptional(),
  })
  .openapi({ required: ['update_time', 'completed'] })
  .openapi('ImportStatus')

const ImportCreationResponseSchema = z
  .object({ id: z.string().openapi({ description: 'The id of the import process' }) })
  .openapi({ required: ['id'] })
  .openapi('ImportCreationResponse')

const TaskCreationSchema = z
  .object({ id: z.string().openapi({ description: 'The id of the new task' }) })
  .openapi({ required: ['id'] })
  .openapi('TaskCreation')

const MetaRangeCreationSchema = z
  .object({ ranges: z.array(RangeMetadataSchema).min(1) })
  .openapi({ required: ['ranges'] })
  .openapi('MetaRangeCreation')

const MetaRangeCreationResponseSchema = z
  .object({
    id: z.string().exactOptional().openapi({ description: 'The id of the created metarange' }),
  })
  .openapi({ required: [] })
  .openapi('MetaRangeCreationResponse')

const UpdateTokenSchema = z
  .object({ staging_token: z.string() })
  .openapi({ required: ['staging_token'] })
  .openapi('UpdateToken')

const StatsEventSchema = z
  .object({
    class: z
      .string()
      .openapi({
        description:
          'stats event class (e.g. "s3_gateway", "openapi_request", "experimental-feature", "ui-event")',
      }),
    name: z
      .string()
      .openapi({
        description:
          'stats event name (e.g. "put_object", "create_repository", "<experimental-feature-name>")',
      }),
    count: z.int().openapi({ description: 'number of events of the class and name' }),
  })
  .openapi({ required: ['class', 'name', 'count'] })
  .openapi('StatsEvent')

const StatsEventsListSchema = z
  .object({ events: z.array(StatsEventSchema) })
  .openapi({ required: ['events'] })
  .openapi('StatsEventsList')

const PresignMultipartUploadSchema = z
  .object({
    upload_id: z.string(),
    physical_address: z.string(),
    presigned_urls: z.array(z.string()).exactOptional(),
  })
  .openapi({ required: ['upload_id', 'physical_address'] })
  .openapi('PresignMultipartUpload')

const UploadPartSchema = z
  .object({ part_number: z.int(), etag: z.string() })
  .openapi({ required: ['part_number', 'etag'] })
  .openapi('UploadPart')

const UploadPartFromSchema = z
  .object({
    physical_address: z
      .string()
      .openapi({
        description:
          'The physical address (of the entire intended object) returned from\ncreatePresignMultipartUpload.\n',
      }),
  })
  .openapi({ required: ['physical_address'] })
  .openapi('UploadPartFrom')

const CopyPartSourceSchema = z
  .object({
    repository: z.string(),
    ref: z.string(),
    path: z.string(),
    range: z
      .string()
      .regex(/^bytes=((\d*-\d*,? ?)+)$/)
      .exactOptional()
      .openapi({ description: 'Range of bytes to copy' }),
  })
  .openapi({ required: ['repository', 'ref', 'path'] })
  .openapi('CopyPartSource')

const UploadPartCopyFromSchema = UploadPartFromSchema.and(
  z
    .object({ copy_source: CopyPartSourceSchema.openapi({ description: 'Source of copy' }) })
    .openapi({ required: ['copy_source'] }),
).openapi('UploadPartCopyFrom')

const UploadToSchema = z
  .object({ presigned_url: z.string() })
  .openapi({ required: ['presigned_url'] })
  .openapi('UploadTo')

const CompletePresignMultipartUploadSchema = z
  .object({
    physical_address: z.string(),
    parts: z
      .array(UploadPartSchema)
      .openapi({
        description: 'List of uploaded parts, should be ordered by ascending part number',
      }),
    user_metadata: z.record(z.string(), z.string()).exactOptional(),
    content_type: z.string().exactOptional().openapi({ description: 'Object media type' }),
  })
  .openapi({ required: ['physical_address', 'parts'] })
  .openapi('CompletePresignMultipartUpload')

const AbortPresignMultipartUploadSchema = z
  .object({ physical_address: z.string() })
  .openapi({ required: ['physical_address'] })
  .openapi('AbortPresignMultipartUpload')

const UsageReportSchema = z
  .object({
    year: z.int(),
    month: z.int(),
    count: z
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
  })
  .openapi({ required: ['year', 'month', 'count'] })
  .openapi('UsageReport')

const InstallationUsageReportSchema = z
  .object({ installation_id: z.string(), reports: z.array(UsageReportSchema) })
  .openapi({ required: ['installation_id', 'reports'] })
  .openapi('InstallationUsageReport')

const ExternalPrincipalSchema = z
  .object({
    id: z
      .string()
      .openapi({
        description:
          'A unique identifier for the external principal i.e aws:sts::123:assumed-role/role-name',
      }),
    user_id: z
      .string()
      .openapi({ description: 'lakeFS user ID to associate with an external principal.\n' }),
    settings: z.looseObject({}).exactOptional(),
  })
  .openapi({ required: ['user_id', 'id'] })
  .openapi('ExternalPrincipal')

const ExternalPrincipalListSchema = z
  .object({ pagination: PaginationSchema, results: z.array(ExternalPrincipalSchema) })
  .openapi({ required: ['pagination', 'results'] })
  .openapi('ExternalPrincipalList')

const ExternalPrincipalSettingsSchema = z
  .record(z.string(), z.string())
  .openapi({ description: 'Additional settings to be consumed by the remote authenticator' })
  .openapi('ExternalPrincipalSettings')

const ExternalPrincipalCreationSchema = z
  .object({ settings: z.looseObject({}).exactOptional() })
  .openapi({ required: [] })
  .openapi('ExternalPrincipalCreation')

const PullRequestBasicSchema = z
  .object({
    status: z.enum(['open', 'closed', 'merged']).exactOptional(),
    title: z.string().exactOptional(),
    description: z
      .string()
      .exactOptional()
      .openapi({ description: 'Absent when listing pull requests.' }),
  })
  .openapi({ required: [] })
  .openapi('PullRequestBasic')

const PullRequestSchema = PullRequestBasicSchema.and(
  z
    .unknown()
    .superRefine((val, ctx) => {
      if (typeof val === 'object' && val !== null && !Array.isArray(val)) {
        if (!Object.hasOwn(val, 'status')) {
          ctx.addIssue({ code: 'custom' })
        }
        if (!Object.hasOwn(val, 'title')) {
          ctx.addIssue({ code: 'custom' })
        }
      }
    })
    .openapi({ required: ['status', 'title'] }),
)
  .and(
    z
      .object({
        id: z.string(),
        creation_date: z.iso.datetime({ offset: true }),
        author: z.string(),
        source_branch: z.string(),
        destination_branch: z.string(),
        merged_commit_id: z
          .string()
          .exactOptional()
          .openapi({ description: 'the commit id of merged PRs' }),
        closed_date: z.iso.datetime({ offset: true }).exactOptional(),
      })
      .openapi({
        required: ['id', 'creation_date', 'author', 'source_branch', 'destination_branch'],
      }),
  )
  .openapi('PullRequest')

const PullRequestsListSchema = z
  .object({ pagination: PaginationSchema, results: z.array(PullRequestSchema) })
  .openapi({ required: ['pagination', 'results'] })
  .openapi('PullRequestsList')

const PullRequestCreationSchema = z
  .object({
    title: z.string(),
    description: z.string().exactOptional(),
    source_branch: z.string(),
    destination_branch: z.string(),
  })
  .openapi({ required: ['title', 'source_branch', 'destination_branch'] })
  .openapi('PullRequestCreation')

const PullRequestCreationResponseSchema = z
  .object({ id: z.string().openapi({ description: 'ID of the pull request' }) })
  .openapi({ required: ['id'] })
  .openapi('PullRequestCreationResponse')

const UnauthorizedResponse = {
  description: 'Unauthorized',
  content: { 'application/json': { schema: ErrorSchema } },
}

const ServerErrorResponse = {
  description: 'Internal Server Error',
  content: { 'application/json': { schema: ErrorSchema } },
}

const NotFoundResponse = {
  description: 'Resource Not Found',
  content: { 'application/json': { schema: ErrorSchema } },
}

const ConflictResponse = {
  description: 'Resource Conflicts With Target',
  content: { 'application/json': { schema: ErrorSchema } },
}

const PreconditionFailedResponse = {
  description: 'Precondition Failed',
  content: { 'application/json': { schema: ErrorSchema } },
}

const BadRequestResponse = {
  description: 'Bad Request',
  content: { 'application/json': { schema: ErrorSchema } },
}

const ForbiddenResponse = {
  description: 'Forbidden',
  content: { 'application/json': { schema: ErrorSchema } },
}

const ValidationErrorResponse = {
  description: 'Validation Error',
  content: { 'application/json': { schema: ErrorSchema } },
}

const NotImplementedResponse = {
  description: 'Not Implemented',
  content: { 'application/json': { schema: ErrorSchema } },
}

const PaginationPrefixParamsSchema = z
  .string()
  .exactOptional()
  .openapi({
    param: {
      in: 'query',
      name: 'prefix',
      allowEmptyValue: true,
      description: 'return items prefixed with this value',
      schema: { type: 'string' },
      required: false,
    },
  })

const PaginationAfterParamsSchema = z
  .string()
  .exactOptional()
  .openapi({
    param: {
      in: 'query',
      name: 'after',
      description: 'return items after this value',
      allowEmptyValue: true,
      schema: { type: 'string' },
      required: false,
    },
  })

const PaginationAmountParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' &&
      /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
      (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
        ? Number(val)
        : val,
    z.int().min(-1).max(1000),
  )
  .default(100)
  .exactOptional()
  .openapi({
    param: {
      in: 'query',
      name: 'amount',
      description: 'how many items to return',
      schema: { type: 'integer', minimum: -1, maximum: 1000, default: 100 },
      required: false,
    },
  })

const PaginationDelimiterParamsSchema = z
  .string()
  .exactOptional()
  .openapi({
    param: {
      in: 'query',
      name: 'delimiter',
      allowEmptyValue: true,
      description: 'delimiter used to group common prefixes by',
      schema: { type: 'string' },
      required: false,
    },
  })

const SearchStringParamsSchema = z
  .string()
  .exactOptional()
  .openapi({
    param: {
      in: 'query',
      name: 'search',
      allowEmptyValue: true,
      description: 'string for searching relevant entries',
      schema: { type: 'string' },
      required: false,
    },
  })

const IfNoneMatchParamsSchema = z
  .string()
  .exactOptional()
  .openapi({
    param: {
      in: 'header',
      name: 'If-None-Match',
      description:
        'Set to "*" to atomically allow the upload only if the key has no object yet. Other values are not supported.',
      example: '*',
      required: false,
      schema: { type: 'string' },
    },
  })

const IfMatchParamsSchema = z
  .string()
  .exactOptional()
  .openapi({
    param: {
      in: 'header',
      name: 'If-Match',
      description:
        "Set to the object's ETag to atomically allow operations only if the object's current ETag matches the provided value.",
      example: '2e9ec317e197e02e4264d128c2e7e681',
      required: false,
      schema: { type: 'string' },
    },
  })

const NoTombstoneParamsSchema = z
  .stringbool()
  .default(false)
  .exactOptional()
  .openapi({
    param: {
      in: 'query',
      name: 'no_tombstone',
      required: false,
      schema: { type: 'boolean', default: false },
      description: 'delete entry without tombstone when possible *EXPERIMENTAL*',
    },
  })

const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

const JwtTokenSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

const CookieAuthSecurityScheme = { type: 'apiKey', in: 'cookie', name: 'internal_auth_session' }

export const postSetupCommPrefsRoute = createRoute({
  method: 'post',
  path: '/setup_comm_prefs',
  tags: ['internal'],
  summary: 'setup communications preferences',
  operationId: 'setupCommPrefs',
  request: {
    body: { content: { 'application/json': { schema: CommPrefsInputSchema } }, required: true },
  },
  responses: {
    200: { description: 'communication preferences saved successfully' },
    400: BadRequestResponse,
    409: {
      description: 'setup was already completed',
      content: { 'application/json': { schema: ErrorSchema } },
    },
    412: {
      description: 'wrong setup state for this operation',
      content: { 'application/json': { schema: ErrorSchema } },
    },
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
  security: [],
})

export const getSetupLakefsRoute = createRoute({
  method: 'get',
  path: '/setup_lakefs',
  tags: ['internal'],
  summary: 'check if the lakeFS installation is already set up',
  operationId: 'getSetupState',
  responses: {
    200: {
      description: 'lakeFS setup state',
      content: { 'application/json': { schema: SetupStateSchema } },
    },
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
  security: [],
})

export const postSetupLakefsRoute = createRoute({
  method: 'post',
  path: '/setup_lakefs',
  tags: ['internal'],
  summary: 'setup lakeFS and create a first user',
  operationId: 'setup',
  request: { body: { content: { 'application/json': { schema: SetupSchema } }, required: true } },
  responses: {
    200: {
      description: 'user created successfully',
      content: { 'application/json': { schema: CredentialsWithSecretSchema } },
    },
    400: BadRequestResponse,
    409: {
      description: 'setup was already called',
      content: { 'application/json': { schema: ErrorSchema } },
    },
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
  security: [],
})

export const getUserRoute = createRoute({
  method: 'get',
  path: '/user',
  tags: ['auth'],
  summary: 'get current user',
  operationId: 'getCurrentUser',
  responses: {
    200: { description: 'user', content: { 'application/json': { schema: CurrentUserSchema } } },
  },
})

export const postAuthLoginRoute = createRoute({
  method: 'post',
  path: '/auth/login',
  tags: ['auth'],
  summary: 'perform a login',
  operationId: 'login',
  request: { body: { content: { 'application/json': { schema: LoginInformationSchema } } } },
  responses: {
    200: {
      description: 'successful login',
      content: { 'application/json': { schema: AuthenticationTokenSchema } },
      headers: z.object({
        'Set-Cookie': z
          .string()
          .exactOptional()
          .openapi({
            param: { required: false },
            example: 'access_token=abcde12356; Path=/; HttpOnly',
          }),
      }),
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
  security: [],
})

export const postAuthExternalPrincipalLoginRoute = createRoute({
  method: 'post',
  path: '/auth/external/principal/login',
  tags: ['external', 'experimental', 'auth'],
  summary: 'perform a login using an external authenticator',
  operationId: 'externalPrincipalLogin',
  request: {
    body: { content: { 'application/json': { schema: ExternalLoginInformationSchema } } },
  },
  responses: {
    200: {
      description: 'successful external login',
      content: { 'application/json': { schema: AuthenticationTokenSchema } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    403: ForbiddenResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
  security: [],
})

export const postStsLoginRoute = createRoute({
  method: 'post',
  path: '/sts/login',
  tags: ['experimental'],
  summary: 'perform a login with STS',
  operationId: 'stsLogin',
  request: {
    body: { content: { 'application/json': { schema: StsAuthRequestSchema } }, required: true },
  },
  responses: {
    200: {
      description: 'successful STS login',
      content: { 'application/json': { schema: AuthenticationTokenSchema } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
  security: [],
})

export const getAuthUsersRoute = createRoute({
  method: 'get',
  path: '/auth/users',
  tags: ['auth'],
  summary: 'list users',
  operationId: 'listUsers',
  request: {
    query: z.object({
      prefix: PaginationPrefixParamsSchema,
      after: PaginationAfterParamsSchema,
      amount: PaginationAmountParamsSchema,
    }),
  },
  responses: {
    200: { description: 'user list', content: { 'application/json': { schema: UserListSchema } } },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const postAuthUsersRoute = createRoute({
  method: 'post',
  path: '/auth/users',
  tags: ['auth'],
  summary: 'create user',
  operationId: 'createUser',
  request: { body: { content: { 'application/json': { schema: UserCreationSchema } } } },
  responses: {
    201: { description: 'user', content: { 'application/json': { schema: UserSchema } } },
    400: {
      description: 'validation error',
      content: { 'application/json': { schema: ErrorSchema } },
    },
    401: UnauthorizedResponse,
    409: ConflictResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getAuthUsersUserIdRoute = createRoute({
  method: 'get',
  path: '/auth/users/{userId}',
  tags: ['auth'],
  summary: 'get user',
  operationId: 'getUser',
  request: {
    params: z.object({
      userId: z
        .string()
        .openapi({
          param: { in: 'path', name: 'userId', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    200: { description: 'user', content: { 'application/json': { schema: UserSchema } } },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const deleteAuthUsersUserIdRoute = createRoute({
  method: 'delete',
  path: '/auth/users/{userId}',
  tags: ['auth'],
  summary: 'delete user',
  operationId: 'deleteUser',
  request: {
    params: z.object({
      userId: z
        .string()
        .openapi({
          param: { in: 'path', name: 'userId', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    204: { description: 'user deleted successfully' },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getAuthGroupsRoute = createRoute({
  method: 'get',
  path: '/auth/groups',
  tags: ['auth'],
  summary: 'list groups',
  operationId: 'listGroups',
  request: {
    query: z.object({
      prefix: PaginationPrefixParamsSchema,
      after: PaginationAfterParamsSchema,
      amount: PaginationAmountParamsSchema,
    }),
  },
  responses: {
    200: {
      description: 'group list',
      content: { 'application/json': { schema: GroupListSchema } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const postAuthGroupsRoute = createRoute({
  method: 'post',
  path: '/auth/groups',
  tags: ['auth'],
  summary: 'create group',
  operationId: 'createGroup',
  request: { body: { content: { 'application/json': { schema: GroupCreationSchema } } } },
  responses: {
    201: { description: 'group', content: { 'application/json': { schema: GroupSchema } } },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getAuthGroupsGroupIdRoute = createRoute({
  method: 'get',
  path: '/auth/groups/{groupId}',
  tags: ['auth'],
  summary: 'get group',
  operationId: 'getGroup',
  request: {
    params: z.object({
      groupId: z
        .string()
        .openapi({
          param: { in: 'path', name: 'groupId', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    200: { description: 'group', content: { 'application/json': { schema: GroupSchema } } },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const deleteAuthGroupsGroupIdRoute = createRoute({
  method: 'delete',
  path: '/auth/groups/{groupId}',
  tags: ['auth'],
  summary: 'delete group',
  operationId: 'deleteGroup',
  request: {
    params: z.object({
      groupId: z
        .string()
        .openapi({
          param: { in: 'path', name: 'groupId', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    204: { description: 'group deleted successfully' },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getAuthPoliciesRoute = createRoute({
  method: 'get',
  path: '/auth/policies',
  tags: ['auth'],
  summary: 'list policies',
  operationId: 'listPolicies',
  request: {
    query: z.object({
      prefix: PaginationPrefixParamsSchema,
      after: PaginationAfterParamsSchema,
      amount: PaginationAmountParamsSchema,
    }),
  },
  responses: {
    200: {
      description: 'policy list',
      content: { 'application/json': { schema: PolicyListSchema } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const postAuthPoliciesRoute = createRoute({
  method: 'post',
  path: '/auth/policies',
  tags: ['auth'],
  summary: 'create policy',
  operationId: 'createPolicy',
  request: { body: { content: { 'application/json': { schema: PolicySchema } }, required: true } },
  responses: {
    201: { description: 'policy', content: { 'application/json': { schema: PolicySchema } } },
    400: ValidationErrorResponse,
    401: UnauthorizedResponse,
    409: ConflictResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getAuthPoliciesPolicyIdRoute = createRoute({
  method: 'get',
  path: '/auth/policies/{policyId}',
  tags: ['auth'],
  summary: 'get policy',
  operationId: 'getPolicy',
  request: {
    params: z.object({
      policyId: z
        .string()
        .openapi({
          param: { in: 'path', name: 'policyId', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    200: { description: 'policy', content: { 'application/json': { schema: PolicySchema } } },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const putAuthPoliciesPolicyIdRoute = createRoute({
  method: 'put',
  path: '/auth/policies/{policyId}',
  tags: ['auth'],
  summary: 'update policy',
  operationId: 'updatePolicy',
  request: {
    params: z.object({
      policyId: z
        .string()
        .openapi({
          param: { in: 'path', name: 'policyId', required: true, schema: { type: 'string' } },
        }),
    }),
    body: { content: { 'application/json': { schema: PolicySchema } }, required: true },
  },
  responses: {
    200: { description: 'policy', content: { 'application/json': { schema: PolicySchema } } },
    400: ValidationErrorResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const deleteAuthPoliciesPolicyIdRoute = createRoute({
  method: 'delete',
  path: '/auth/policies/{policyId}',
  tags: ['auth'],
  summary: 'delete policy',
  operationId: 'deletePolicy',
  request: {
    params: z.object({
      policyId: z
        .string()
        .openapi({
          param: { in: 'path', name: 'policyId', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    204: { description: 'policy deleted successfully' },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getAuthGroupsGroupIdMembersRoute = createRoute({
  method: 'get',
  path: '/auth/groups/{groupId}/members',
  tags: ['auth'],
  summary: 'list group members',
  operationId: 'listGroupMembers',
  request: {
    params: z.object({
      groupId: z
        .string()
        .openapi({
          param: { in: 'path', name: 'groupId', required: true, schema: { type: 'string' } },
        }),
    }),
    query: z.object({
      prefix: PaginationPrefixParamsSchema,
      after: PaginationAfterParamsSchema,
      amount: PaginationAmountParamsSchema,
    }),
  },
  responses: {
    200: {
      description: 'group member list',
      content: { 'application/json': { schema: UserListSchema } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const putAuthGroupsGroupIdMembersUserIdRoute = createRoute({
  method: 'put',
  path: '/auth/groups/{groupId}/members/{userId}',
  tags: ['auth'],
  summary: 'add group membership',
  operationId: 'addGroupMembership',
  request: {
    params: z.object({
      groupId: z
        .string()
        .openapi({
          param: { in: 'path', name: 'groupId', required: true, schema: { type: 'string' } },
        }),
      userId: z
        .string()
        .openapi({
          param: { in: 'path', name: 'userId', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    201: { description: 'membership added successfully' },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const deleteAuthGroupsGroupIdMembersUserIdRoute = createRoute({
  method: 'delete',
  path: '/auth/groups/{groupId}/members/{userId}',
  tags: ['auth'],
  summary: 'delete group membership',
  operationId: 'deleteGroupMembership',
  request: {
    params: z.object({
      groupId: z
        .string()
        .openapi({
          param: { in: 'path', name: 'groupId', required: true, schema: { type: 'string' } },
        }),
      userId: z
        .string()
        .openapi({
          param: { in: 'path', name: 'userId', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    204: { description: 'membership deleted successfully' },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getAuthUsersUserIdCredentialsRoute = createRoute({
  method: 'get',
  path: '/auth/users/{userId}/credentials',
  tags: ['auth'],
  summary: 'list user credentials',
  operationId: 'listUserCredentials',
  request: {
    params: z.object({
      userId: z
        .string()
        .openapi({
          param: { in: 'path', name: 'userId', required: true, schema: { type: 'string' } },
        }),
    }),
    query: z.object({
      prefix: PaginationPrefixParamsSchema,
      after: PaginationAfterParamsSchema,
      amount: PaginationAmountParamsSchema,
    }),
  },
  responses: {
    200: {
      description: 'credential list',
      content: { 'application/json': { schema: CredentialsListSchema } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const postAuthUsersUserIdCredentialsRoute = createRoute({
  method: 'post',
  path: '/auth/users/{userId}/credentials',
  tags: ['auth'],
  summary: 'create credentials',
  operationId: 'createCredentials',
  request: {
    params: z.object({
      userId: z
        .string()
        .openapi({
          param: { in: 'path', name: 'userId', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    201: {
      description: 'credentials',
      content: { 'application/json': { schema: CredentialsWithSecretSchema } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getAuthUsersUserIdCredentialsAccessKeyIdRoute = createRoute({
  method: 'get',
  path: '/auth/users/{userId}/credentials/{accessKeyId}',
  tags: ['auth'],
  summary: 'get credentials',
  operationId: 'getCredentials',
  request: {
    params: z.object({
      userId: z
        .string()
        .openapi({
          param: { in: 'path', name: 'userId', required: true, schema: { type: 'string' } },
        }),
      accessKeyId: z
        .string()
        .openapi({
          param: { in: 'path', name: 'accessKeyId', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    200: {
      description: 'credentials',
      content: { 'application/json': { schema: CredentialsSchema } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const deleteAuthUsersUserIdCredentialsAccessKeyIdRoute = createRoute({
  method: 'delete',
  path: '/auth/users/{userId}/credentials/{accessKeyId}',
  tags: ['auth'],
  summary: 'delete credentials',
  operationId: 'deleteCredentials',
  request: {
    params: z.object({
      userId: z
        .string()
        .openapi({
          param: { in: 'path', name: 'userId', required: true, schema: { type: 'string' } },
        }),
      accessKeyId: z
        .string()
        .openapi({
          param: { in: 'path', name: 'accessKeyId', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    204: { description: 'credentials deleted successfully' },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getAuthUsersUserIdGroupsRoute = createRoute({
  method: 'get',
  path: '/auth/users/{userId}/groups',
  tags: ['auth'],
  summary: 'list user groups',
  operationId: 'listUserGroups',
  request: {
    params: z.object({
      userId: z
        .string()
        .openapi({
          param: { in: 'path', name: 'userId', required: true, schema: { type: 'string' } },
        }),
    }),
    query: z.object({
      prefix: PaginationPrefixParamsSchema,
      after: PaginationAfterParamsSchema,
      amount: PaginationAmountParamsSchema,
    }),
  },
  responses: {
    200: {
      description: 'group list',
      content: { 'application/json': { schema: GroupListSchema } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getAuthUsersUserIdPoliciesRoute = createRoute({
  method: 'get',
  path: '/auth/users/{userId}/policies',
  tags: ['auth'],
  summary: 'list user policies',
  operationId: 'listUserPolicies',
  request: {
    params: z.object({
      userId: z
        .string()
        .openapi({
          param: { in: 'path', name: 'userId', required: true, schema: { type: 'string' } },
        }),
    }),
    query: z.object({
      prefix: PaginationPrefixParamsSchema,
      after: PaginationAfterParamsSchema,
      amount: PaginationAmountParamsSchema,
      effective: z
        .stringbool()
        .default(false)
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'effective',
            schema: { type: 'boolean', default: false },
            description:
              'will return all distinct policies attached to the user or any of its groups',
            required: false,
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'policy list',
      content: { 'application/json': { schema: PolicyListSchema } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const putAuthUsersUserIdPoliciesPolicyIdRoute = createRoute({
  method: 'put',
  path: '/auth/users/{userId}/policies/{policyId}',
  tags: ['auth'],
  summary: 'attach policy to user',
  operationId: 'attachPolicyToUser',
  request: {
    params: z.object({
      userId: z
        .string()
        .openapi({
          param: { in: 'path', name: 'userId', required: true, schema: { type: 'string' } },
        }),
      policyId: z
        .string()
        .openapi({
          param: { in: 'path', name: 'policyId', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    201: { description: 'policy attached successfully' },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const deleteAuthUsersUserIdPoliciesPolicyIdRoute = createRoute({
  method: 'delete',
  path: '/auth/users/{userId}/policies/{policyId}',
  tags: ['auth'],
  summary: 'detach policy from user',
  operationId: 'detachPolicyFromUser',
  request: {
    params: z.object({
      userId: z
        .string()
        .openapi({
          param: { in: 'path', name: 'userId', required: true, schema: { type: 'string' } },
        }),
      policyId: z
        .string()
        .openapi({
          param: { in: 'path', name: 'policyId', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    204: { description: 'policy detached successfully' },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const postAuthUsersUserIdExternalPrincipalsRoute = createRoute({
  method: 'post',
  path: '/auth/users/{userId}/external/principals',
  tags: ['auth', 'external', 'experimental'],
  summary: 'attach external principal to user',
  operationId: 'createUserExternalPrincipal',
  request: {
    params: z.object({
      userId: z
        .string()
        .openapi({
          param: { in: 'path', name: 'userId', required: true, schema: { type: 'string' } },
        }),
    }),
    query: z.object({
      principalId: z
        .string()
        .openapi({
          param: { in: 'query', name: 'principalId', required: true, schema: { type: 'string' } },
        }),
    }),
    body: { content: { 'application/json': { schema: ExternalPrincipalCreationSchema } } },
  },
  responses: {
    201: { description: 'external principal attached successfully' },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    409: ConflictResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const deleteAuthUsersUserIdExternalPrincipalsRoute = createRoute({
  method: 'delete',
  path: '/auth/users/{userId}/external/principals',
  tags: ['auth', 'external', 'experimental'],
  summary: 'delete external principal from user',
  operationId: 'deleteUserExternalPrincipal',
  request: {
    params: z.object({
      userId: z
        .string()
        .openapi({
          param: { in: 'path', name: 'userId', required: true, schema: { type: 'string' } },
        }),
    }),
    query: z.object({
      principalId: z
        .string()
        .openapi({
          param: { in: 'query', name: 'principalId', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    204: { description: 'external principal detached successfully' },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getAuthUsersUserIdExternalPrincipalsLsRoute = createRoute({
  method: 'get',
  path: '/auth/users/{userId}/external/principals/ls',
  tags: ['auth', 'external', 'experimental'],
  summary: 'list user external policies attached to a user',
  operationId: 'listUserExternalPrincipals',
  request: {
    params: z.object({
      userId: z
        .string()
        .openapi({
          param: { in: 'path', name: 'userId', required: true, schema: { type: 'string' } },
        }),
    }),
    query: z.object({
      prefix: PaginationPrefixParamsSchema,
      after: PaginationAfterParamsSchema,
      amount: PaginationAmountParamsSchema,
    }),
  },
  responses: {
    200: {
      description: 'external principals list',
      content: { 'application/json': { schema: ExternalPrincipalListSchema } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getAuthExternalPrincipalsRoute = createRoute({
  method: 'get',
  path: '/auth/external/principals',
  tags: ['auth', 'external', 'experimental'],
  summary: 'describe external principal by id',
  operationId: 'getExternalPrincipal',
  request: {
    query: z.object({
      principalId: z
        .string()
        .openapi({
          param: { in: 'query', name: 'principalId', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    200: {
      description: 'external principal',
      content: { 'application/json': { schema: ExternalPrincipalSchema } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getAuthGroupsGroupIdPoliciesRoute = createRoute({
  method: 'get',
  path: '/auth/groups/{groupId}/policies',
  tags: ['auth'],
  summary: 'list group policies',
  operationId: 'listGroupPolicies',
  request: {
    params: z.object({
      groupId: z
        .string()
        .openapi({
          param: { in: 'path', name: 'groupId', required: true, schema: { type: 'string' } },
        }),
    }),
    query: z.object({
      prefix: PaginationPrefixParamsSchema,
      after: PaginationAfterParamsSchema,
      amount: PaginationAmountParamsSchema,
    }),
  },
  responses: {
    200: {
      description: 'policy list',
      content: { 'application/json': { schema: PolicyListSchema } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const putAuthGroupsGroupIdPoliciesPolicyIdRoute = createRoute({
  method: 'put',
  path: '/auth/groups/{groupId}/policies/{policyId}',
  tags: ['auth'],
  summary: 'attach policy to group',
  operationId: 'attachPolicyToGroup',
  request: {
    params: z.object({
      groupId: z
        .string()
        .openapi({
          param: { in: 'path', name: 'groupId', required: true, schema: { type: 'string' } },
        }),
      policyId: z
        .string()
        .openapi({
          param: { in: 'path', name: 'policyId', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    201: { description: 'policy attached successfully' },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const deleteAuthGroupsGroupIdPoliciesPolicyIdRoute = createRoute({
  method: 'delete',
  path: '/auth/groups/{groupId}/policies/{policyId}',
  tags: ['auth'],
  summary: 'detach policy from group',
  operationId: 'detachPolicyFromGroup',
  request: {
    params: z.object({
      groupId: z
        .string()
        .openapi({
          param: { in: 'path', name: 'groupId', required: true, schema: { type: 'string' } },
        }),
      policyId: z
        .string()
        .openapi({
          param: { in: 'path', name: 'policyId', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    204: { description: 'policy detached successfully' },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getRepositoriesRoute = createRoute({
  method: 'get',
  path: '/repositories',
  tags: ['repositories'],
  summary: 'list repositories',
  operationId: 'listRepositories',
  request: {
    query: z.object({
      prefix: PaginationPrefixParamsSchema,
      after: PaginationAfterParamsSchema,
      amount: PaginationAmountParamsSchema,
      search: SearchStringParamsSchema,
    }),
  },
  responses: {
    200: {
      description: 'repository list',
      content: { 'application/json': { schema: RepositoryListSchema } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const postRepositoriesRoute = createRoute({
  method: 'post',
  path: '/repositories',
  tags: ['repositories'],
  summary: 'create repository',
  operationId: 'createRepository',
  request: {
    query: z.object({
      bare: z
        .stringbool()
        .default(false)
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'bare',
            schema: { type: 'boolean', default: false },
            description: 'If true, create a bare repository with no initial commit and branch',
            required: false,
          },
        }),
    }),
    body: { content: { 'application/json': { schema: RepositoryCreationSchema } }, required: true },
  },
  responses: {
    201: {
      description: 'repository',
      content: { 'application/json': { schema: RepositorySchema } },
    },
    400: ValidationErrorResponse,
    401: UnauthorizedResponse,
    409: ConflictResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getRepositoriesRepositoryRoute = createRoute({
  method: 'get',
  path: '/repositories/{repository}',
  tags: ['repositories'],
  summary: 'get repository',
  operationId: 'getRepository',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    200: {
      description: 'repository',
      content: { 'application/json': { schema: RepositorySchema } },
    },
    400: ValidationErrorResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const deleteRepositoriesRepositoryRoute = createRoute({
  method: 'delete',
  path: '/repositories/{repository}',
  tags: ['repositories'],
  summary: 'delete repository',
  operationId: 'deleteRepository',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
    }),
    query: z.object({
      force: z
        .stringbool()
        .default(false)
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'force',
            schema: { type: 'boolean', default: false },
            description: 'Bypass read-only protection and delete the repository',
            required: false,
          },
        }),
    }),
  },
  responses: {
    204: { description: 'repository deleted successfully' },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getRepositoriesRepositoryMetadataRoute = createRoute({
  method: 'get',
  path: '/repositories/{repository}/metadata',
  tags: ['repositories'],
  summary: 'get repository metadata',
  operationId: 'getRepositoryMetadata',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    200: {
      description: 'repository metadata',
      content: { 'application/json': { schema: RepositoryMetadataSchema } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const postRepositoriesRepositoryMetadataRoute = createRoute({
  method: 'post',
  path: '/repositories/{repository}/metadata',
  tags: ['internal'],
  summary: 'set repository metadata',
  description:
    'Set repository metadata. This will only add or update the provided keys, and will not remove any existing keys.\n',
  operationId: 'setRepositoryMetadata',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
    }),
    body: {
      content: { 'application/json': { schema: RepositoryMetadataSetSchema } },
      required: true,
    },
  },
  responses: {
    204: { description: 'repository metadata set successfully' },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const deleteRepositoriesRepositoryMetadataRoute = createRoute({
  method: 'delete',
  path: '/repositories/{repository}/metadata',
  tags: ['internal'],
  summary: 'delete repository metadata',
  description: "Delete specified keys from the repository's metadata.\n",
  operationId: 'deleteRepositoryMetadata',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
    }),
    body: {
      content: { 'application/json': { schema: RepositoryMetadataKeysSchema } },
      required: true,
    },
  },
  responses: {
    204: { description: 'repository metadata keys deleted successfully' },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getRepositoriesRepositorySettingsGcRulesRoute = createRoute({
  method: 'get',
  path: '/repositories/{repository}/settings/gc_rules',
  tags: ['repositories'],
  summary: 'get repository GC rules',
  operationId: 'getGCRules',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    200: {
      description: 'repository GC rules',
      content: { 'application/json': { schema: GarbageCollectionRulesSchema } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const putRepositoriesRepositorySettingsGcRulesRoute = createRoute({
  method: 'put',
  path: '/repositories/{repository}/settings/gc_rules',
  tags: ['repositories'],
  operationId: 'setGCRules',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
    }),
    body: {
      content: { 'application/json': { schema: GarbageCollectionRulesSchema } },
      required: true,
    },
  },
  responses: {
    204: { description: 'set garbage collection rules successfully' },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    403: ForbiddenResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const deleteRepositoriesRepositorySettingsGcRulesRoute = createRoute({
  method: 'delete',
  path: '/repositories/{repository}/settings/gc_rules',
  tags: ['repositories'],
  operationId: 'deleteGCRules',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    204: { description: 'deleted garbage collection rules successfully' },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    403: ForbiddenResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getRepositoriesRepositorySettingsBranchProtectionRoute = createRoute({
  method: 'get',
  path: '/repositories/{repository}/settings/branch_protection',
  tags: ['repositories'],
  summary: 'get branch protection rules',
  operationId: 'getBranchProtectionRules',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    200: {
      description: 'branch protection rules',
      content: { 'application/json': { schema: z.array(BranchProtectionRuleSchema) } },
      headers: z.object({
        ETag: z
          .string()
          .exactOptional()
          .openapi({
            param: { required: false },
            description: 'ETag of the branch protection rules',
          }),
      }),
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const putRepositoriesRepositorySettingsBranchProtectionRoute = createRoute({
  method: 'put',
  path: '/repositories/{repository}/settings/branch_protection',
  tags: ['repositories'],
  operationId: 'setBranchProtectionRules',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
    }),
    headers: z.object({
      'If-Match': z
        .string()
        .exactOptional()
        .openapi({
          param: {
            in: 'header',
            name: 'If-Match',
            schema: { type: 'string' },
            description:
              'if provided, the branch protection rules will be updated only if the current ETag match the provided value',
            allowEmptyValue: true,
            required: false,
          },
        }),
    }),
    body: {
      content: { 'application/json': { schema: z.array(BranchProtectionRuleSchema) } },
      required: true,
    },
  },
  responses: {
    204: { description: 'branch protection rule created successfully' },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    403: ForbiddenResponse,
    404: NotFoundResponse,
    412: PreconditionFailedResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const putRepositoriesRepositoryRefsDumpRoute = createRoute({
  method: 'put',
  path: '/repositories/{repository}/refs/dump',
  tags: ['internal'],
  summary:
    'Dump repository refs (tags, commits, branches) to object store\nDeprecated: a new API will introduce long running operations\n',
  operationId: 'dumpRefs',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    201: { description: 'refs dump', content: { 'application/json': { schema: RefsDumpSchema } } },
    400: ValidationErrorResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const putRepositoriesRepositoryRefsRestoreRoute = createRoute({
  method: 'put',
  path: '/repositories/{repository}/refs/restore',
  tags: ['internal'],
  summary:
    'Restore repository refs (tags, commits, branches) from object store.\nDeprecated: a new API will introduce long running operations\n',
  operationId: 'restoreRefs',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
    }),
    body: { content: { 'application/json': { schema: RefsRestoreSchema } }, required: true },
  },
  responses: {
    200: { description: 'refs successfully loaded' },
    400: ValidationErrorResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getRepositoriesRepositoryDumpRoute = createRoute({
  method: 'get',
  path: '/repositories/{repository}/dump',
  tags: ['repositories'],
  summary: 'Status of a repository dump task',
  operationId: 'dumpStatus',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
    }),
    query: z.object({
      task_id: z
        .string()
        .openapi({
          param: { in: 'query', name: 'task_id', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    200: {
      description: 'dump task status',
      content: { 'application/json': { schema: RepositoryDumpStatusSchema } },
    },
    400: ValidationErrorResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const postRepositoriesRepositoryDumpRoute = createRoute({
  method: 'post',
  path: '/repositories/{repository}/dump',
  tags: ['repositories'],
  summary:
    'Backup the repository metadata (tags, commits, branches) and save the backup to the object store.',
  operationId: 'dumpSubmit',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    202: {
      description: 'dump task information',
      content: { 'application/json': { schema: TaskInfoSchema } },
    },
    400: ValidationErrorResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    default: ServerErrorResponse,
  },
})

export const getRepositoriesRepositoryRestoreRoute = createRoute({
  method: 'get',
  path: '/repositories/{repository}/restore',
  tags: ['repositories'],
  summary: 'Status of a restore request',
  operationId: 'restoreStatus',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
    }),
    query: z.object({
      task_id: z
        .string()
        .openapi({
          param: { in: 'query', name: 'task_id', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    200: {
      description: 'restore task status',
      content: { 'application/json': { schema: RepositoryRestoreStatusSchema } },
    },
    400: ValidationErrorResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const postRepositoriesRepositoryRestoreRoute = createRoute({
  method: 'post',
  path: '/repositories/{repository}/restore',
  tags: ['repositories'],
  summary: 'Restore repository from a dump in the object store',
  operationId: 'restoreSubmit',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
    }),
    body: { content: { 'application/json': { schema: RefsRestoreSchema } }, required: true },
  },
  responses: {
    202: {
      description: 'restore task created',
      content: { 'application/json': { schema: TaskInfoSchema } },
    },
    400: ValidationErrorResponse,
    401: UnauthorizedResponse,
    403: ForbiddenResponse,
    404: NotFoundResponse,
    default: ServerErrorResponse,
  },
})

export const getRepositoriesRepositoryTagsRoute = createRoute({
  method: 'get',
  path: '/repositories/{repository}/tags',
  tags: ['tags'],
  summary: 'list tags',
  operationId: 'listTags',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
    }),
    query: z.object({
      prefix: PaginationPrefixParamsSchema,
      after: PaginationAfterParamsSchema,
      amount: PaginationAmountParamsSchema,
    }),
  },
  responses: {
    200: { description: 'tag list', content: { 'application/json': { schema: RefListSchema } } },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const postRepositoriesRepositoryTagsRoute = createRoute({
  method: 'post',
  path: '/repositories/{repository}/tags',
  tags: ['tags'],
  summary: 'create tag',
  operationId: 'createTag',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
    }),
    body: { content: { 'application/json': { schema: TagCreationSchema } }, required: true },
  },
  responses: {
    201: { description: 'tag', content: { 'application/json': { schema: RefSchema } } },
    400: ValidationErrorResponse,
    401: UnauthorizedResponse,
    403: ForbiddenResponse,
    404: NotFoundResponse,
    409: ConflictResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getRepositoriesRepositoryTagsTagRoute = createRoute({
  method: 'get',
  path: '/repositories/{repository}/tags/{tag}',
  tags: ['tags'],
  summary: 'get tag',
  operationId: 'getTag',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      tag: z
        .string()
        .openapi({
          param: { in: 'path', name: 'tag', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    200: { description: 'tag', content: { 'application/json': { schema: RefSchema } } },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const deleteRepositoriesRepositoryTagsTagRoute = createRoute({
  method: 'delete',
  path: '/repositories/{repository}/tags/{tag}',
  tags: ['tags'],
  summary: 'delete tag',
  operationId: 'deleteTag',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      tag: z
        .string()
        .openapi({
          param: { in: 'path', name: 'tag', required: true, schema: { type: 'string' } },
        }),
    }),
    query: z.object({
      force: z
        .stringbool()
        .exactOptional()
        .openapi({
          param: { in: 'query', name: 'force', required: false, schema: { type: 'boolean' } },
        }),
    }),
  },
  responses: {
    204: { description: 'tag deleted successfully' },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    403: ForbiddenResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getRepositoriesRepositoryBranchesRoute = createRoute({
  method: 'get',
  path: '/repositories/{repository}/branches',
  tags: ['branches'],
  summary: 'list branches',
  operationId: 'listBranches',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
    }),
    query: z.object({
      prefix: PaginationPrefixParamsSchema,
      after: PaginationAfterParamsSchema,
      amount: PaginationAmountParamsSchema,
      show_hidden: z
        .stringbool()
        .default(false)
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'show_hidden',
            schema: {
              type: 'boolean',
              default: false,
              description: 'When set - list all branches including hidden branches. *EXPERIMENTAL*',
            },
            required: false,
          },
          description: 'When set - list all branches including hidden branches. *EXPERIMENTAL*',
        }),
    }),
  },
  responses: {
    200: { description: 'branch list', content: { 'application/json': { schema: RefListSchema } } },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const postRepositoriesRepositoryBranchesRoute = createRoute({
  method: 'post',
  path: '/repositories/{repository}/branches',
  tags: ['branches'],
  summary: 'create branch',
  operationId: 'createBranch',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
    }),
    body: { content: { 'application/json': { schema: BranchCreationSchema } }, required: true },
  },
  responses: {
    201: { description: 'reference', content: { 'text/html': { schema: z.string() } } },
    400: ValidationErrorResponse,
    401: UnauthorizedResponse,
    403: ForbiddenResponse,
    404: NotFoundResponse,
    409: ConflictResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getRepositoriesRepositoryRefsRefCommitsRoute = createRoute({
  method: 'get',
  path: '/repositories/{repository}/refs/{ref}/commits',
  tags: ['refs'],
  summary: 'get commit log from ref. If both objects and prefixes are empty, return all commits.',
  operationId: 'logCommits',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      ref: z
        .string()
        .openapi({
          param: { in: 'path', name: 'ref', required: true, schema: { type: 'string' } },
        }),
    }),
    query: z.object({
      after: PaginationAfterParamsSchema,
      amount: PaginationAmountParamsSchema,
      objects: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'objects',
            description: 'list of paths, each element is a path of a specific object',
            schema: { type: 'array', items: { type: 'string' } },
            required: false,
          },
        }),
      prefixes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'prefixes',
            description: 'list of paths, each element is a path of a prefix',
            schema: { type: 'array', items: { type: 'string' } },
            required: false,
          },
        }),
      limit: z
        .stringbool()
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'limit',
            description:
              "limit the number of items in return to 'amount'. Without further indication on actual number of items.",
            schema: { type: 'boolean' },
            required: false,
          },
        }),
      first_parent: z
        .stringbool()
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'first_parent',
            description:
              'if set to true, follow only the first parent upon reaching a merge commit',
            schema: { type: 'boolean' },
            required: false,
          },
        }),
      since: z.iso
        .datetime({ offset: true })
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'since',
            description:
              'Show commits more recent than a specific date-time. In case used with stop_at parameter, will stop at the first commit that meets any of the conditions.',
            allowEmptyValue: true,
            schema: { type: 'string', format: 'date-time' },
            required: false,
          },
        }),
      stop_at: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'stop_at',
            allowEmptyValue: true,
            description:
              'A reference to stop at. In case used with since parameter, will stop at the first commit that meets any of the conditions.',
            schema: { type: 'string' },
            required: false,
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'commit log',
      content: { 'application/json': { schema: CommitListSchema } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const postRepositoriesRepositoryBranchesBranchCommitsRoute = createRoute({
  method: 'post',
  path: '/repositories/{repository}/branches/{branch}/commits',
  tags: ['commits'],
  summary: 'create commit',
  operationId: 'commit',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      branch: z
        .string()
        .openapi({
          param: { in: 'path', name: 'branch', required: true, schema: { type: 'string' } },
        }),
    }),
    query: z.object({
      source_metarange: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'source_metarange',
            required: false,
            description:
              'The source metarange to commit. Branch must not have uncommitted changes.',
            schema: { type: 'string' },
          },
        }),
    }),
    body: { content: { 'application/json': { schema: CommitCreationSchema } }, required: true },
  },
  responses: {
    201: { description: 'commit', content: { 'application/json': { schema: CommitSchema } } },
    400: ValidationErrorResponse,
    401: UnauthorizedResponse,
    403: ForbiddenResponse,
    404: NotFoundResponse,
    409: ConflictResponse,
    412: PreconditionFailedResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const postRepositoriesRepositoryCommitsRoute = createRoute({
  method: 'post',
  path: '/repositories/{repository}/commits',
  tags: ['internal'],
  summary: 'create commit record',
  operationId: 'CreateCommitRecord',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
    }),
    body: {
      content: { 'application/json': { schema: CommitRecordCreationSchema } },
      required: true,
    },
  },
  responses: {
    204: { description: 'commit record created' },
    400: ValidationErrorResponse,
    401: UnauthorizedResponse,
    403: ForbiddenResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getRepositoriesRepositoryBranchesBranchRoute = createRoute({
  method: 'get',
  path: '/repositories/{repository}/branches/{branch}',
  tags: ['branches'],
  summary: 'get branch',
  operationId: 'getBranch',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      branch: z
        .string()
        .openapi({
          param: { in: 'path', name: 'branch', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    200: { description: 'branch', content: { 'application/json': { schema: RefSchema } } },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const putRepositoriesRepositoryBranchesBranchRoute = createRoute({
  method: 'put',
  path: '/repositories/{repository}/branches/{branch}',
  tags: ['branches'],
  summary: 'reset branch',
  operationId: 'resetBranch',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      branch: z
        .string()
        .openapi({
          param: { in: 'path', name: 'branch', required: true, schema: { type: 'string' } },
        }),
    }),
    body: { content: { 'application/json': { schema: ResetCreationSchema } }, required: true },
  },
  responses: {
    204: { description: 'reset successful' },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    403: ForbiddenResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const deleteRepositoriesRepositoryBranchesBranchRoute = createRoute({
  method: 'delete',
  path: '/repositories/{repository}/branches/{branch}',
  tags: ['branches'],
  summary: 'delete branch',
  operationId: 'deleteBranch',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      branch: z
        .string()
        .openapi({
          param: { in: 'path', name: 'branch', required: true, schema: { type: 'string' } },
        }),
    }),
    query: z.object({
      force: z
        .stringbool()
        .default(false)
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'force',
            required: false,
            schema: { type: 'boolean', default: false },
          },
        }),
    }),
  },
  responses: {
    204: { description: 'branch deleted successfully' },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    403: ForbiddenResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const putRepositoriesRepositoryBranchesBranchHardResetRoute = createRoute({
  method: 'put',
  path: '/repositories/{repository}/branches/{branch}/hard_reset',
  tags: ['experimental'],
  summary: 'hard reset branch',
  description: 'Relocate branch to refer to ref.  Branch must not contain uncommitted data.',
  operationId: 'hardResetBranch',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      branch: z
        .string()
        .openapi({
          param: { in: 'path', name: 'branch', required: true, schema: { type: 'string' } },
        }),
    }),
    query: z.object({
      ref: z
        .string()
        .openapi({
          param: {
            in: 'query',
            name: 'ref',
            required: true,
            schema: { type: 'string' },
            description: 'After reset, branch will point at this reference.',
          },
        }),
      force: z
        .stringbool()
        .default(false)
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'force',
            required: false,
            schema: { type: 'boolean', default: false },
          },
        }),
    }),
  },
  responses: {
    204: { description: 'reset successful' },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    403: ForbiddenResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const postRepositoriesRepositoryBranchesBranchRevertRoute = createRoute({
  method: 'post',
  path: '/repositories/{repository}/branches/{branch}/revert',
  tags: ['branches'],
  summary: 'revert',
  operationId: 'revertBranch',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      branch: z
        .string()
        .openapi({
          param: { in: 'path', name: 'branch', required: true, schema: { type: 'string' } },
        }),
    }),
    body: { content: { 'application/json': { schema: RevertCreationSchema } }, required: true },
  },
  responses: {
    204: { description: 'revert successful' },
    400: ValidationErrorResponse,
    401: UnauthorizedResponse,
    403: ForbiddenResponse,
    404: NotFoundResponse,
    409: {
      description: 'Conflict Found',
      content: { 'application/json': { schema: ErrorSchema } },
    },
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const postRepositoriesRepositoryBranchesBranchCherryPickRoute = createRoute({
  method: 'post',
  path: '/repositories/{repository}/branches/{branch}/cherry-pick',
  tags: ['branches'],
  summary: 'Replay the changes from the given commit on the branch',
  operationId: 'cherryPick',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      branch: z
        .string()
        .openapi({
          param: { in: 'path', name: 'branch', required: true, schema: { type: 'string' } },
        }),
    }),
    body: { content: { 'application/json': { schema: CherryPickCreationSchema } }, required: true },
  },
  responses: {
    201: {
      description: 'the cherry-pick commit',
      content: { 'application/json': { schema: CommitSchema } },
    },
    400: ValidationErrorResponse,
    401: UnauthorizedResponse,
    403: ForbiddenResponse,
    404: NotFoundResponse,
    409: {
      description: 'Conflict Found',
      content: { 'application/json': { schema: ErrorSchema } },
    },
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getRepositoriesRepositoryRefsSourceRefMergeDestinationBranchRoute = createRoute({
  method: 'get',
  path: '/repositories/{repository}/refs/{sourceRef}/merge/{destinationBranch}',
  tags: ['refs'],
  summary: 'find the merge base for 2 references',
  operationId: 'findMergeBase',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      sourceRef: z
        .string()
        .openapi({
          param: {
            in: 'path',
            name: 'sourceRef',
            required: true,
            schema: { type: 'string' },
            description: 'source ref',
          },
        }),
      destinationBranch: z
        .string()
        .openapi({
          param: {
            in: 'path',
            name: 'destinationBranch',
            required: true,
            schema: { type: 'string' },
            description: 'destination branch name',
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'Found the merge base',
      content: { 'application/json': { schema: FindMergeBaseResultSchema } },
    },
    400: ValidationErrorResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const postRepositoriesRepositoryRefsSourceRefMergeDestinationBranchRoute = createRoute({
  method: 'post',
  path: '/repositories/{repository}/refs/{sourceRef}/merge/{destinationBranch}',
  tags: ['refs'],
  summary: 'merge references',
  operationId: 'mergeIntoBranch',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      sourceRef: z
        .string()
        .openapi({
          param: {
            in: 'path',
            name: 'sourceRef',
            required: true,
            schema: { type: 'string' },
            description: 'source ref',
          },
        }),
      destinationBranch: z
        .string()
        .openapi({
          param: {
            in: 'path',
            name: 'destinationBranch',
            required: true,
            schema: { type: 'string' },
            description: 'destination branch name',
          },
        }),
    }),
    body: { content: { 'application/json': { schema: MergeSchema } } },
  },
  responses: {
    200: {
      description: 'merge completed',
      content: { 'application/json': { schema: MergeResultSchema } },
    },
    400: ValidationErrorResponse,
    401: UnauthorizedResponse,
    403: ForbiddenResponse,
    404: NotFoundResponse,
    409: {
      description:
        'Conflict\nDeprecated: content schema will return Error format and not an empty MergeResult\n',
      content: { 'application/json': { schema: MergeResultSchema } },
    },
    412: {
      description: 'precondition failed (e.g. a pre-merge hook returned a failure)',
      content: { 'application/json': { schema: ErrorSchema } },
    },
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getRepositoriesRepositoryBranchesBranchDiffRoute = createRoute({
  method: 'get',
  path: '/repositories/{repository}/branches/{branch}/diff',
  tags: ['branches'],
  summary: 'diff branch',
  operationId: 'diffBranch',
  request: {
    query: z.object({
      after: PaginationAfterParamsSchema,
      amount: PaginationAmountParamsSchema,
      prefix: PaginationPrefixParamsSchema,
      delimiter: PaginationDelimiterParamsSchema,
    }),
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      branch: z
        .string()
        .openapi({
          param: { in: 'path', name: 'branch', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    200: {
      description: 'diff of branch uncommitted changes',
      content: { 'application/json': { schema: DiffListSchema } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getRepositoriesRepositoryRefsLeftRefDiffRightRefRoute = createRoute({
  method: 'get',
  path: '/repositories/{repository}/refs/{leftRef}/diff/{rightRef}',
  tags: ['refs'],
  summary: 'diff references',
  operationId: 'diffRefs',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      leftRef: z
        .string()
        .openapi({
          param: {
            in: 'path',
            name: 'leftRef',
            required: true,
            schema: { type: 'string' },
            description: 'a reference (could be either a branch or a commit ID)',
          },
        }),
      rightRef: z
        .string()
        .openapi({
          param: {
            in: 'path',
            name: 'rightRef',
            required: true,
            schema: { type: 'string' },
            description: 'a reference (could be either a branch or a commit ID) to compare against',
          },
        }),
    }),
    query: z.object({
      after: PaginationAfterParamsSchema,
      amount: PaginationAmountParamsSchema,
      prefix: PaginationPrefixParamsSchema,
      delimiter: PaginationDelimiterParamsSchema,
      type: z
        .enum(['two_dot', 'three_dot'])
        .default('three_dot')
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'type',
            schema: { type: 'string', enum: ['two_dot', 'three_dot'], default: 'three_dot' },
            required: false,
          },
        }),
      include_right_stats: z
        .stringbool()
        .default(false)
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'include_right_stats',
            description:
              'If set to true, the diff will include right-side object stats. *EXPERIMENTAL*',
            required: false,
            schema: { type: 'boolean', default: false },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'diff between refs',
      content: { 'application/json': { schema: DiffListSchema } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getRepositoriesRepositoryCommitsCommitIdRoute = createRoute({
  method: 'get',
  path: '/repositories/{repository}/commits/{commitId}',
  tags: ['commits'],
  summary: 'get commit',
  operationId: 'getCommit',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      commitId: z
        .string()
        .openapi({
          param: { in: 'path', name: 'commitId', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    200: { description: 'commit', content: { 'application/json': { schema: CommitSchema } } },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getRepositoriesRepositoryRefsRefObjectsRoute = createRoute({
  method: 'get',
  path: '/repositories/{repository}/refs/{ref}/objects',
  tags: ['objects'],
  summary: 'get object content',
  operationId: 'getObject',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      ref: z
        .string()
        .openapi({
          param: {
            in: 'path',
            name: 'ref',
            required: true,
            schema: { type: 'string' },
            description: 'a reference (could be either a branch or a commit ID)',
          },
        }),
    }),
    query: z.object({
      path: z
        .string()
        .openapi({
          param: {
            in: 'query',
            name: 'path',
            description: 'relative to the ref',
            required: true,
            schema: { type: 'string' },
          },
        }),
      presign: z
        .stringbool()
        .exactOptional()
        .openapi({
          param: { in: 'query', name: 'presign', required: false, schema: { type: 'boolean' } },
        }),
    }),
    headers: z.object({
      Range: z
        .string()
        .regex(/^bytes=((\d*-\d*,? ?)+)$/)
        .exactOptional()
        .openapi({
          param: {
            in: 'header',
            name: 'Range',
            description: 'Byte range to retrieve',
            example: 'bytes=0-1023',
            required: false,
            schema: { type: 'string', pattern: '^bytes=((\\d*-\\d*,? ?)+)$' },
          },
        }),
      'If-None-Match': z
        .string()
        .exactOptional()
        .openapi({
          param: {
            in: 'header',
            name: 'If-None-Match',
            description: 'Returns response only if the object does not have a matching ETag',
            example: '33a64df551425fcc55e4d42a148795d9f25f89d4',
            required: false,
            schema: { type: 'string' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'object content',
      content: {
        'application/octet-stream': {
          schema: z.file().openapi({ type: 'string', format: 'binary' }),
        },
      },
      headers: z.object({
        'Content-Length': z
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
          .openapi({ param: { required: false }, type: 'integer', format: 'int64' }),
        'Last-Modified': z
          .string()
          .exactOptional()
          .openapi({ param: { required: false } }),
        ETag: z
          .string()
          .exactOptional()
          .openapi({ param: { required: false } }),
      }),
    },
    206: {
      description: 'partial object content',
      content: {
        'application/octet-stream': {
          schema: z.file().openapi({ type: 'string', format: 'binary' }),
        },
      },
      headers: z.object({
        'Content-Length': z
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
          .openapi({ param: { required: false }, type: 'integer', format: 'int64' }),
        'Content-Range': z
          .string()
          .regex(/^bytes=((\d*-\d*,? ?)+)$/)
          .exactOptional()
          .openapi({ param: { required: false } }),
        'Last-Modified': z
          .string()
          .exactOptional()
          .openapi({ param: { required: false } }),
        ETag: z
          .string()
          .exactOptional()
          .openapi({ param: { required: false } }),
      }),
    },
    302: {
      description: 'Redirect to a pre-signed URL for the object',
      headers: z.object({
        Location: z
          .string()
          .exactOptional()
          .openapi({ param: { required: false } }),
      }),
    },
    304: { description: 'Content not modified' },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    410: {
      description: 'object expired',
      content: { 'application/json': { schema: ErrorSchema } },
    },
    416: {
      description: 'Requested Range Not Satisfiable',
      content: { 'application/json': { schema: ErrorSchema } },
    },
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const headRepositoriesRepositoryRefsRefObjectsRoute = createRoute({
  method: 'head',
  path: '/repositories/{repository}/refs/{ref}/objects',
  tags: ['objects'],
  summary: 'check if object exists',
  operationId: 'headObject',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      ref: z
        .string()
        .openapi({
          param: {
            in: 'path',
            name: 'ref',
            required: true,
            schema: { type: 'string' },
            description: 'a reference (could be either a branch or a commit ID)',
          },
        }),
    }),
    query: z.object({
      path: z
        .string()
        .openapi({
          param: {
            in: 'query',
            name: 'path',
            description: 'relative to the ref',
            required: true,
            schema: { type: 'string' },
          },
        }),
    }),
    headers: z.object({
      Range: z
        .string()
        .regex(/^bytes=((\d*-\d*,? ?)+)$/)
        .exactOptional()
        .openapi({
          param: {
            in: 'header',
            name: 'Range',
            description: 'Byte range to retrieve',
            example: 'bytes=0-1023',
            required: false,
            schema: { type: 'string', pattern: '^bytes=((\\d*-\\d*,? ?)+)$' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'object exists',
      headers: z.object({
        'Content-Length': z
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
          .openapi({ param: { required: false }, type: 'integer', format: 'int64' }),
        'Last-Modified': z
          .string()
          .exactOptional()
          .openapi({ param: { required: false } }),
        ETag: z
          .string()
          .exactOptional()
          .openapi({ param: { required: false } }),
      }),
    },
    206: {
      description: 'partial object content info',
      headers: z.object({
        'Content-Length': z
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
          .openapi({ param: { required: false }, type: 'integer', format: 'int64' }),
        'Content-Range': z
          .string()
          .regex(/^bytes=((\d*-\d*,? ?)+)$/)
          .exactOptional()
          .openapi({ param: { required: false } }),
        'Last-Modified': z
          .string()
          .exactOptional()
          .openapi({ param: { required: false } }),
        ETag: z
          .string()
          .exactOptional()
          .openapi({ param: { required: false } }),
      }),
    },
    400: { description: 'Bad Request' },
    401: { description: 'Unauthorized' },
    404: { description: 'object not found' },
    410: { description: 'object expired' },
    416: { description: 'Requested Range Not Satisfiable' },
    429: { description: 'too many requests' },
    default: { description: 'internal server error' },
  },
})

export const postRepositoriesRepositoryBranchesBranchStagingPmpuRoute = createRoute({
  method: 'post',
  path: '/repositories/{repository}/branches/{branch}/staging/pmpu',
  tags: ['experimental'],
  summary: 'Initiate a multipart upload',
  description:
    'Initiates a multipart upload and returns an upload ID with presigned URLs for each part (optional).\nPart numbers starts with 1. Each part except the last one has minimum size depends on the underlying blockstore implementation.\nFor example working with S3 blockstore, minimum size is 5MB (excluding the last part).\n',
  operationId: 'createPresignMultipartUpload',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      branch: z
        .string()
        .openapi({
          param: { in: 'path', name: 'branch', required: true, schema: { type: 'string' } },
        }),
    }),
    query: z.object({
      path: z
        .string()
        .openapi({
          param: {
            in: 'query',
            name: 'path',
            description: 'relative to the branch',
            required: true,
            schema: { type: 'string' },
          },
        }),
      parts: z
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
            in: 'query',
            name: 'parts',
            description: 'number of presigned URL parts required to upload',
            schema: { type: 'integer' },
            required: false,
          },
        }),
    }),
  },
  responses: {
    201: {
      description: 'Presign multipart upload initiated',
      content: { 'application/json': { schema: PresignMultipartUploadSchema } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdRoute = createRoute({
  method: 'put',
  path: '/repositories/{repository}/branches/{branch}/staging/pmpu/{uploadId}',
  tags: ['experimental'],
  summary: 'Complete a presign multipart upload request',
  description: 'Completes a presign multipart upload by assembling the uploaded parts.',
  operationId: 'completePresignMultipartUpload',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      branch: z
        .string()
        .openapi({
          param: { in: 'path', name: 'branch', required: true, schema: { type: 'string' } },
        }),
      uploadId: z
        .string()
        .openapi({
          param: { in: 'path', name: 'uploadId', required: true, schema: { type: 'string' } },
        }),
    }),
    query: z.object({
      path: z
        .string()
        .openapi({
          param: {
            in: 'query',
            name: 'path',
            description: 'relative to the branch',
            required: true,
            schema: { type: 'string' },
          },
        }),
    }),
    body: { content: { 'application/json': { schema: CompletePresignMultipartUploadSchema } } },
  },
  responses: {
    200: {
      description: 'Presign multipart upload completed',
      content: { 'application/json': { schema: ObjectStatsSchema } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    409: {
      description: 'conflict with a commit, try here',
      content: { 'application/json': { schema: StagingLocationSchema } },
    },
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const deleteRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdRoute = createRoute({
  method: 'delete',
  path: '/repositories/{repository}/branches/{branch}/staging/pmpu/{uploadId}',
  tags: ['experimental'],
  summary: 'Abort a presign multipart upload',
  description: 'Aborts a presign multipart upload.',
  operationId: 'abortPresignMultipartUpload',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      branch: z
        .string()
        .openapi({
          param: { in: 'path', name: 'branch', required: true, schema: { type: 'string' } },
        }),
      uploadId: z
        .string()
        .openapi({
          param: { in: 'path', name: 'uploadId', required: true, schema: { type: 'string' } },
        }),
    }),
    query: z.object({
      path: z
        .string()
        .openapi({
          param: {
            in: 'query',
            name: 'path',
            description: 'relative to the branch',
            required: true,
            schema: { type: 'string' },
          },
        }),
    }),
    body: { content: { 'application/json': { schema: AbortPresignMultipartUploadSchema } } },
  },
  responses: {
    204: { description: 'Presign multipart upload aborted' },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberRoute =
  createRoute({
    method: 'put',
    path: '/repositories/{repository}/branches/{branch}/staging/pmpu/{uploadId}/parts/{partNumber}',
    tags: ['experimental'],
    description: 'Return a presigned URL to upload into a presigned multipart upload.',
    operationId: 'uploadPart',
    request: {
      params: z.object({
        repository: z
          .string()
          .openapi({
            param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
          }),
        branch: z
          .string()
          .openapi({
            param: { in: 'path', name: 'branch', required: true, schema: { type: 'string' } },
          }),
        uploadId: z
          .string()
          .openapi({
            param: { in: 'path', name: 'uploadId', required: true, schema: { type: 'string' } },
          }),
        partNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' &&
              /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
              (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
                ? Number(val)
                : val,
            z.int().min(1).max(10000),
          )
          .openapi({
            param: {
              in: 'path',
              name: 'partNumber',
              required: true,
              schema: { type: 'integer', maximum: 10000, minimum: 1 },
            },
          }),
      }),
      query: z.object({
        path: z
          .string()
          .openapi({
            param: { in: 'query', name: 'path', required: true, schema: { type: 'string' } },
          }),
      }),
      body: { content: { 'application/json': { schema: UploadPartFromSchema } }, required: true },
    },
    responses: {
      200: {
        description: 'presigned URL to use for upload',
        content: { 'application/json': { schema: UploadToSchema } },
      },
      400: BadRequestResponse,
      401: UnauthorizedResponse,
      404: NotFoundResponse,
      429: { description: 'too many requests' },
      default: ServerErrorResponse,
    },
  })

export const putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberCopyRoute =
  createRoute({
    method: 'put',
    path: '/repositories/{repository}/branches/{branch}/staging/pmpu/{uploadId}/parts/{partNumber}/copy',
    tags: ['experimental'],
    description: 'Upload a part by copying part of another object.',
    operationId: 'uploadPartCopy',
    request: {
      params: z.object({
        repository: z
          .string()
          .openapi({
            param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
          }),
        branch: z
          .string()
          .openapi({
            param: { in: 'path', name: 'branch', required: true, schema: { type: 'string' } },
          }),
        uploadId: z
          .string()
          .openapi({
            param: { in: 'path', name: 'uploadId', required: true, schema: { type: 'string' } },
          }),
        partNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' &&
              /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
              (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
                ? Number(val)
                : val,
            z.int().min(1).max(10000),
          )
          .openapi({
            param: {
              in: 'path',
              name: 'partNumber',
              required: true,
              schema: { type: 'integer', maximum: 10000, minimum: 1 },
            },
          }),
      }),
      query: z.object({
        path: z
          .string()
          .openapi({
            param: { in: 'query', name: 'path', required: true, schema: { type: 'string' } },
          }),
      }),
      body: {
        content: { 'application/json': { schema: UploadPartCopyFromSchema } },
        required: true,
      },
    },
    responses: {
      204: {
        description: 'part copied',
        headers: z.object({
          ETag: z
            .string()
            .exactOptional()
            .openapi({
              param: { required: false },
              description: 'ETag of the uploaded part, pass in completion',
            }),
        }),
      },
      400: BadRequestResponse,
      401: UnauthorizedResponse,
      404: NotFoundResponse,
      429: { description: 'too many requests' },
      default: ServerErrorResponse,
    },
  })

export const getRepositoriesRepositoryBranchesBranchStagingBackingRoute = createRoute({
  method: 'get',
  path: '/repositories/{repository}/branches/{branch}/staging/backing',
  tags: ['staging'],
  summary: 'generate an address to which the client can upload an object',
  operationId: 'getPhysicalAddress',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      branch: z
        .string()
        .openapi({
          param: { in: 'path', name: 'branch', required: true, schema: { type: 'string' } },
        }),
    }),
    query: z.object({
      path: z
        .string()
        .openapi({
          param: {
            in: 'query',
            name: 'path',
            description: 'relative to the branch',
            required: true,
            schema: { type: 'string' },
          },
        }),
      presign: z
        .stringbool()
        .exactOptional()
        .openapi({
          param: { in: 'query', name: 'presign', required: false, schema: { type: 'boolean' } },
        }),
    }),
  },
  responses: {
    200: {
      description: 'physical address for staging area',
      content: { 'application/json': { schema: StagingLocationSchema } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const putRepositoriesRepositoryBranchesBranchStagingBackingRoute = createRoute({
  method: 'put',
  path: '/repositories/{repository}/branches/{branch}/staging/backing',
  tags: ['staging'],
  summary: 'associate staging on this physical address with a path',
  description:
    "Link the physical address with the path in lakeFS, creating an uncommitted change.\nThe given address can be one generated by getPhysicalAddress, or an address outside the repository's storage namespace.\n",
  operationId: 'linkPhysicalAddress',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      branch: z
        .string()
        .openapi({
          param: { in: 'path', name: 'branch', required: true, schema: { type: 'string' } },
        }),
    }),
    query: z.object({
      path: z
        .string()
        .openapi({
          param: {
            in: 'query',
            name: 'path',
            description: 'relative to the branch',
            required: true,
            schema: { type: 'string' },
          },
        }),
    }),
    headers: z.object({
      'If-None-Match': IfNoneMatchParamsSchema,
      'If-Match': IfMatchParamsSchema,
    }),
    body: { content: { 'application/json': { schema: StagingMetadataSchema } }, required: true },
  },
  responses: {
    200: {
      description: 'object metadata',
      content: { 'application/json': { schema: ObjectStatsSchema } },
    },
    400: ValidationErrorResponse,
    401: UnauthorizedResponse,
    403: ForbiddenResponse,
    404: ServerErrorResponse,
    409: {
      description: 'conflict with a commit, try here',
      content: { 'application/json': { schema: StagingLocationSchema } },
    },
    412: PreconditionFailedResponse,
    429: { description: 'too many requests' },
    501: NotImplementedResponse,
    default: ServerErrorResponse,
  },
})

export const getRepositoriesRepositoryBranchesBranchImportRoute = createRoute({
  method: 'get',
  path: '/repositories/{repository}/branches/{branch}/import',
  tags: ['import'],
  summary: 'get import status',
  operationId: 'importStatus',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      branch: z
        .string()
        .openapi({
          param: { in: 'path', name: 'branch', required: true, schema: { type: 'string' } },
        }),
    }),
    query: z.object({
      id: z
        .string()
        .openapi({
          param: {
            in: 'query',
            name: 'id',
            description: 'Unique identifier of the import process',
            schema: { type: 'string' },
            required: true,
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'import status',
      content: { 'application/json': { schema: ImportStatusSchema } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const postRepositoriesRepositoryBranchesBranchImportRoute = createRoute({
  method: 'post',
  path: '/repositories/{repository}/branches/{branch}/import',
  tags: ['import'],
  summary: 'import data from object store',
  operationId: 'importStart',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      branch: z
        .string()
        .openapi({
          param: { in: 'path', name: 'branch', required: true, schema: { type: 'string' } },
        }),
    }),
    body: { content: { 'application/json': { schema: ImportCreationSchema } }, required: true },
  },
  responses: {
    202: {
      description: 'Import started',
      content: { 'application/json': { schema: ImportCreationResponseSchema } },
    },
    400: ValidationErrorResponse,
    401: UnauthorizedResponse,
    403: ForbiddenResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const deleteRepositoriesRepositoryBranchesBranchImportRoute = createRoute({
  method: 'delete',
  path: '/repositories/{repository}/branches/{branch}/import',
  tags: ['import'],
  summary: 'cancel ongoing import',
  operationId: 'importCancel',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      branch: z
        .string()
        .openapi({
          param: { in: 'path', name: 'branch', required: true, schema: { type: 'string' } },
        }),
    }),
    query: z.object({
      id: z
        .string()
        .openapi({
          param: {
            in: 'query',
            name: 'id',
            description: 'Unique identifier of the import process',
            schema: { type: 'string' },
            required: true,
          },
        }),
    }),
  },
  responses: {
    204: { description: 'import canceled successfully' },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    403: ForbiddenResponse,
    404: NotFoundResponse,
    409: ConflictResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getRepositoriesRepositoryBranchesBranchObjectsStageAllowedRoute = createRoute({
  method: 'get',
  path: '/repositories/{repository}/branches/{branch}/objects/stage_allowed',
  tags: ['internal'],
  operationId: 'uploadObjectPreflight',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      branch: z
        .string()
        .openapi({
          param: { in: 'path', name: 'branch', required: true, schema: { type: 'string' } },
        }),
    }),
    query: z.object({
      path: z
        .string()
        .openapi({
          param: {
            in: 'query',
            name: 'path',
            description: 'relative to the branch',
            required: true,
            schema: { type: 'string' },
          },
        }),
    }),
  },
  responses: {
    204: {
      description:
        'User has permissions to upload this object. This does not guarantee that the upload will be successful or even possible. It indicates only the permission at the time of calling this endpoint',
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    403: ForbiddenResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const putRepositoriesRepositoryBranchesBranchObjectsRoute = createRoute({
  method: 'put',
  path: '/repositories/{repository}/branches/{branch}/objects',
  tags: ['internal'],
  summary: "stage an object's metadata for the given branch",
  operationId: 'stageObject',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      branch: z
        .string()
        .openapi({
          param: { in: 'path', name: 'branch', required: true, schema: { type: 'string' } },
        }),
    }),
    query: z.object({
      path: z
        .string()
        .openapi({
          param: {
            in: 'query',
            name: 'path',
            description: 'relative to the branch',
            required: true,
            schema: { type: 'string' },
          },
        }),
    }),
    body: {
      content: { 'application/json': { schema: ObjectStageCreationSchema } },
      required: true,
    },
  },
  responses: {
    201: {
      description: 'object metadata',
      content: { 'application/json': { schema: ObjectStatsSchema } },
    },
    400: ValidationErrorResponse,
    401: UnauthorizedResponse,
    403: ForbiddenResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
  deprecated: true,
})

export const postRepositoriesRepositoryBranchesBranchObjectsRoute = createRoute({
  method: 'post',
  path: '/repositories/{repository}/branches/{branch}/objects',
  tags: ['objects'],
  operationId: 'uploadObject',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      branch: z
        .string()
        .openapi({
          param: { in: 'path', name: 'branch', required: true, schema: { type: 'string' } },
        }),
    }),
    query: z.object({
      path: z
        .string()
        .openapi({
          param: {
            in: 'query',
            name: 'path',
            description: 'relative to the branch',
            required: true,
            schema: { type: 'string' },
          },
        }),
      storageClass: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'storageClass',
            description: 'Deprecated, this capability will not be supported in future releases.',
            required: false,
            deprecated: true,
            schema: { type: 'string' },
          },
        }),
      force: z
        .stringbool()
        .default(false)
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'force',
            required: false,
            schema: { type: 'boolean', default: false },
          },
        }),
    }),
    headers: z.object({
      'If-None-Match': IfNoneMatchParamsSchema,
      'If-Match': IfMatchParamsSchema,
    }),
    body: {
      content: {
        'multipart/form-data': {
          schema: z
            .object({
              content: z
                .file()
                .exactOptional()
                .openapi({
                  type: 'string',
                  format: 'binary',
                  description: 'Only a single file per upload which must be named "content".',
                }),
            })
            .openapi({ required: [] }),
        },
        'application/octet-stream': {
          schema: z.file().openapi({ type: 'string', format: 'binary' }),
        },
      },
    },
  },
  responses: {
    201: {
      description: 'object metadata',
      content: { 'application/json': { schema: ObjectStatsSchema } },
    },
    400: ValidationErrorResponse,
    401: UnauthorizedResponse,
    403: ForbiddenResponse,
    404: NotFoundResponse,
    412: PreconditionFailedResponse,
    429: { description: 'too many requests' },
    501: NotImplementedResponse,
    default: ServerErrorResponse,
  },
})

export const deleteRepositoriesRepositoryBranchesBranchObjectsRoute = createRoute({
  method: 'delete',
  path: '/repositories/{repository}/branches/{branch}/objects',
  tags: ['objects'],
  summary: 'delete object. Missing objects will not return a NotFound error.',
  operationId: 'deleteObject',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      branch: z
        .string()
        .openapi({
          param: { in: 'path', name: 'branch', required: true, schema: { type: 'string' } },
        }),
    }),
    query: z.object({
      path: z
        .string()
        .openapi({
          param: {
            in: 'query',
            name: 'path',
            description: 'relative to the branch',
            required: true,
            schema: { type: 'string' },
          },
        }),
      force: z
        .stringbool()
        .default(false)
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'force',
            required: false,
            schema: { type: 'boolean', default: false },
          },
        }),
      no_tombstone: NoTombstoneParamsSchema,
    }),
  },
  responses: {
    204: { description: 'object deleted successfully' },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    403: ForbiddenResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const postRepositoriesRepositoryBranchesBranchObjectsDeleteRoute = createRoute({
  method: 'post',
  path: '/repositories/{repository}/branches/{branch}/objects/delete',
  tags: ['objects'],
  summary: 'delete objects. Missing objects will not return a NotFound error.',
  operationId: 'deleteObjects',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      branch: z
        .string()
        .openapi({
          param: { in: 'path', name: 'branch', required: true, schema: { type: 'string' } },
        }),
    }),
    query: z.object({
      force: z
        .stringbool()
        .default(false)
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'force',
            required: false,
            schema: { type: 'boolean', default: false },
          },
        }),
      no_tombstone: NoTombstoneParamsSchema,
    }),
    body: { content: { 'application/json': { schema: PathListSchema } }, required: true },
  },
  responses: {
    200: {
      description: 'Delete objects response',
      content: { 'application/json': { schema: ObjectErrorListSchema } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    403: ForbiddenResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const postRepositoriesRepositoryBranchesBranchObjectsCopyRoute = createRoute({
  method: 'post',
  path: '/repositories/{repository}/branches/{branch}/objects/copy',
  tags: ['objects'],
  summary: 'create a copy of an object',
  operationId: 'copyObject',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      branch: z
        .string()
        .openapi({
          param: {
            in: 'path',
            name: 'branch',
            required: true,
            schema: { type: 'string' },
            description: 'destination branch for the copy',
          },
        }),
    }),
    query: z.object({
      dest_path: z
        .string()
        .openapi({
          param: {
            in: 'query',
            name: 'dest_path',
            description: 'destination path relative to the branch',
            required: true,
            schema: { type: 'string' },
          },
        }),
    }),
    body: { content: { 'application/json': { schema: ObjectCopyCreationSchema } }, required: true },
  },
  responses: {
    201: {
      description: 'Copy object response',
      content: { 'application/json': { schema: ObjectStatsSchema } },
    },
    400: ValidationErrorResponse,
    401: UnauthorizedResponse,
    403: ForbiddenResponse,
    404: NotFoundResponse,
    410: {
      description: 'source object expired',
      content: { 'application/json': { schema: ErrorSchema } },
    },
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getRepositoriesRepositoryRefsRefObjectsStatRoute = createRoute({
  method: 'get',
  path: '/repositories/{repository}/refs/{ref}/objects/stat',
  tags: ['objects'],
  summary: 'get object metadata',
  operationId: 'statObject',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      ref: z
        .string()
        .openapi({
          param: {
            in: 'path',
            name: 'ref',
            required: true,
            schema: { type: 'string' },
            description: 'a reference (could be either a branch or a commit ID)',
          },
        }),
    }),
    query: z.object({
      path: z
        .string()
        .openapi({
          param: {
            in: 'query',
            name: 'path',
            description: 'relative to the branch',
            required: true,
            schema: { type: 'string' },
          },
        }),
      user_metadata: z
        .stringbool()
        .default(true)
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'user_metadata',
            required: false,
            schema: { type: 'boolean', default: true },
          },
        }),
      presign: z
        .stringbool()
        .exactOptional()
        .openapi({
          param: { in: 'query', name: 'presign', required: false, schema: { type: 'boolean' } },
        }),
    }),
  },
  responses: {
    200: {
      description: 'object metadata',
      content: { 'application/json': { schema: ObjectStatsSchema } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    410: { description: 'object gone (but partial metadata may be available)' },
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const putRepositoriesRepositoryBranchesBranchObjectsStatUserMetadataRoute = createRoute({
  method: 'put',
  path: '/repositories/{repository}/branches/{branch}/objects/stat/user_metadata',
  tags: ['objects', 'experimental'],
  summary: 'rewrite (all) object metadata',
  operationId: 'updateObjectUserMetadata',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      branch: z
        .string()
        .openapi({
          param: {
            in: 'path',
            name: 'branch',
            required: true,
            schema: { type: 'string' },
            description: 'branch to update',
          },
        }),
    }),
    query: z.object({
      path: z
        .string()
        .openapi({
          param: {
            in: 'query',
            name: 'path',
            description: 'path to object relative to the branch',
            required: true,
            schema: { type: 'string' },
          },
        }),
    }),
    body: {
      content: { 'application/json': { schema: UpdateObjectUserMetadataSchema } },
      required: true,
    },
  },
  responses: {
    201: { description: 'User metadata updated' },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesRoute = createRoute({
  method: 'get',
  path: '/repositories/{repository}/refs/{ref}/objects/underlyingProperties',
  tags: ['objects'],
  summary: 'get object properties on underlying storage',
  operationId: 'getUnderlyingProperties',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      ref: z
        .string()
        .openapi({
          param: {
            in: 'path',
            name: 'ref',
            required: true,
            schema: { type: 'string' },
            description: 'a reference (could be either a branch or a commit ID)',
          },
        }),
    }),
    query: z.object({
      path: z
        .string()
        .openapi({
          param: {
            in: 'query',
            name: 'path',
            description: 'relative to the branch',
            required: true,
            schema: { type: 'string' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'object metadata on underlying storage',
      content: { 'application/json': { schema: UnderlyingObjectPropertiesSchema } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getRepositoriesRepositoryRefsRefObjectsLsRoute = createRoute({
  method: 'get',
  path: '/repositories/{repository}/refs/{ref}/objects/ls',
  tags: ['objects'],
  summary: 'list objects under a given prefix',
  operationId: 'listObjects',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      ref: z
        .string()
        .openapi({
          param: {
            in: 'path',
            name: 'ref',
            required: true,
            schema: { type: 'string' },
            description: 'a reference (could be either a branch or a commit ID)',
          },
        }),
    }),
    query: z.object({
      user_metadata: z
        .stringbool()
        .default(true)
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'user_metadata',
            required: false,
            schema: { type: 'boolean', default: true },
          },
        }),
      presign: z
        .stringbool()
        .exactOptional()
        .openapi({
          param: { in: 'query', name: 'presign', required: false, schema: { type: 'boolean' } },
        }),
      after: PaginationAfterParamsSchema,
      amount: PaginationAmountParamsSchema,
      delimiter: PaginationDelimiterParamsSchema,
      prefix: PaginationPrefixParamsSchema,
    }),
  },
  responses: {
    200: {
      description: 'object listing',
      content: { 'application/json': { schema: ObjectStatsListSchema } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const postRepositoriesRepositoryRefsBranchSymlinkRoute = createRoute({
  method: 'post',
  path: '/repositories/{repository}/refs/{branch}/symlink',
  tags: ['internal'],
  summary: 'creates symlink files corresponding to the given directory',
  operationId: 'createSymlinkFile',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      branch: z
        .string()
        .openapi({
          param: { in: 'path', name: 'branch', required: true, schema: { type: 'string' } },
        }),
    }),
    query: z.object({
      location: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'location',
            schema: { type: 'string' },
            description: 'path to the table data',
            required: false,
          },
        }),
    }),
  },
  responses: {
    201: {
      description: 'location created',
      content: { 'application/json': { schema: StorageURISchema } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getRepositoriesRepositoryActionsRunsRoute = createRoute({
  method: 'get',
  path: '/repositories/{repository}/actions/runs',
  tags: ['actions'],
  summary: 'list runs',
  operationId: 'listRepositoryRuns',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
    }),
    query: z.object({
      after: PaginationAfterParamsSchema,
      amount: PaginationAmountParamsSchema,
      branch: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'branch',
            allowEmptyValue: true,
            schema: { type: 'string' },
            required: false,
          },
        }),
      commit: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'commit',
            allowEmptyValue: true,
            schema: { type: 'string' },
            required: false,
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'list action runs',
      content: { 'application/json': { schema: ActionRunListSchema } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getRepositoriesRepositoryActionsRunsRunIdRoute = createRoute({
  method: 'get',
  path: '/repositories/{repository}/actions/runs/{run_id}',
  tags: ['actions'],
  summary: 'get a run',
  operationId: 'getRun',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      run_id: z
        .string()
        .openapi({
          param: { in: 'path', name: 'run_id', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    200: {
      description: 'action run result',
      content: { 'application/json': { schema: ActionRunSchema } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getRepositoriesRepositoryActionsRunsRunIdHooksRoute = createRoute({
  method: 'get',
  path: '/repositories/{repository}/actions/runs/{run_id}/hooks',
  tags: ['actions'],
  summary: 'list run hooks',
  operationId: 'listRunHooks',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      run_id: z
        .string()
        .openapi({
          param: { in: 'path', name: 'run_id', required: true, schema: { type: 'string' } },
        }),
    }),
    query: z.object({ after: PaginationAfterParamsSchema, amount: PaginationAmountParamsSchema }),
  },
  responses: {
    200: {
      description: 'list specific run hooks',
      content: { 'application/json': { schema: HookRunListSchema } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputRoute = createRoute({
  method: 'get',
  path: '/repositories/{repository}/actions/runs/{run_id}/hooks/{hook_run_id}/output',
  tags: ['actions'],
  summary: 'get run hook output',
  operationId: 'getRunHookOutput',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      run_id: z
        .string()
        .openapi({
          param: { in: 'path', name: 'run_id', required: true, schema: { type: 'string' } },
        }),
      hook_run_id: z
        .string()
        .openapi({
          param: { in: 'path', name: 'hook_run_id', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    200: {
      description: 'run hook output',
      content: {
        'application/octet-stream': {
          schema: z.file().openapi({ type: 'string', format: 'binary' }),
        },
      },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getRepositoriesRepositoryMetadataObjectTypeObjectIdRoute = createRoute({
  method: 'get',
  path: '/repositories/{repository}/metadata/object/{type}/{object_id}',
  tags: ['internal'],
  summary: 'return a lakeFS metadata object by ID',
  operationId: 'getMetadataObject',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      object_id: z
        .string()
        .openapi({
          param: { in: 'path', name: 'object_id', required: true, schema: { type: 'string' } },
        }),
      type: z
        .enum(['range', 'meta_range'])
        .openapi({
          param: {
            in: 'path',
            name: 'type',
            required: true,
            schema: { type: 'string', enum: ['range', 'meta_range'] },
          },
        }),
    }),
    query: z.object({
      presign: z
        .stringbool()
        .exactOptional()
        .openapi({
          param: { in: 'query', name: 'presign', required: false, schema: { type: 'boolean' } },
        }),
    }),
  },
  responses: {
    200: {
      description: 'object content',
      content: {
        'application/octet-stream': {
          schema: z.file().openapi({ type: 'string', format: 'binary' }),
        },
      },
      headers: z.object({
        'Content-Length': z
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
          .openapi({ param: { required: false }, type: 'integer', format: 'int64' }),
      }),
    },
    302: {
      description: 'Redirect to a pre-signed URL for the object',
      headers: z.object({
        Location: z
          .string()
          .exactOptional()
          .openapi({ param: { required: false } }),
      }),
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getRepositoriesRepositoryMetadataMetaRangeMetaRangeRoute = createRoute({
  method: 'get',
  path: '/repositories/{repository}/metadata/meta_range/{meta_range}',
  tags: ['metadata'],
  summary: 'return URI to a meta-range file',
  operationId: 'getMetaRange',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      meta_range: z
        .string()
        .openapi({
          param: { in: 'path', name: 'meta_range', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    200: {
      description: 'meta-range URI',
      content: { 'application/json': { schema: StorageURISchema } },
      headers: z.object({
        Location: z
          .string()
          .exactOptional()
          .openapi({ description: 'redirect to S3', param: { required: false } }),
      }),
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getRepositoriesRepositoryMetadataRangeRangeRoute = createRoute({
  method: 'get',
  path: '/repositories/{repository}/metadata/range/{range}',
  tags: ['metadata'],
  summary: 'return URI to a range file',
  operationId: 'getRange',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      range: z
        .string()
        .openapi({
          param: { in: 'path', name: 'range', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    200: {
      description: 'range URI',
      content: { 'application/json': { schema: StorageURISchema } },
      headers: z.object({
        Location: z
          .string()
          .exactOptional()
          .openapi({ description: 'redirect to S3', param: { required: false } }),
      }),
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getRepositoriesRepositoryGcRulesSetAllowedRoute = createRoute({
  method: 'get',
  path: '/repositories/{repository}/gc/rules/set_allowed',
  tags: ['internal'],
  operationId: 'setGarbageCollectionRulesPreflight',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    204: { description: 'User has permissions to set garbage collection rules on this repository' },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getRepositoriesRepositoryGcRulesRoute = createRoute({
  method: 'get',
  path: '/repositories/{repository}/gc/rules',
  tags: ['internal'],
  description: 'Deprecated; use getGCRules.',
  operationId: 'internalGetGarbageCollectionRules',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    200: {
      description: 'gc rule list',
      content: { 'application/json': { schema: GarbageCollectionRulesSchema } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
  deprecated: true,
})

export const postRepositoriesRepositoryGcRulesRoute = createRoute({
  method: 'post',
  path: '/repositories/{repository}/gc/rules',
  tags: ['internal'],
  description: 'Deprecated; use setGCRules.',
  operationId: 'internalSetGarbageCollectionRules',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
    }),
    body: {
      content: { 'application/json': { schema: GarbageCollectionRulesSchema } },
      required: true,
    },
  },
  responses: {
    204: { description: 'set garbage collection rules successfully' },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
  deprecated: true,
})

export const deleteRepositoriesRepositoryGcRulesRoute = createRoute({
  method: 'delete',
  path: '/repositories/{repository}/gc/rules',
  tags: ['internal'],
  description: 'Deprecated; use deleteGCRules.',
  operationId: 'internalDeleteGarbageCollectionRules',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    204: { description: 'deleted garbage collection rules successfully' },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
  deprecated: true,
})

export const postRepositoriesRepositoryGcPrepareCommitsRoute = createRoute({
  method: 'post',
  path: '/repositories/{repository}/gc/prepare_commits',
  tags: ['internal'],
  summary: 'save lists of active commits for garbage collection',
  operationId: 'prepareGarbageCollectionCommits',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    201: {
      description: 'paths to commit dataset',
      content: { 'application/json': { schema: GarbageCollectionPrepareResponseSchema } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    403: ForbiddenResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const postRepositoriesRepositoryGcPrepareCommitsAsyncRoute = createRoute({
  method: 'post',
  path: '/repositories/{repository}/gc/prepare_commits/async',
  tags: ['internal'],
  summary: 'prepare gc commits',
  operationId: 'prepareGarbageCollectionCommitsAsync',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    202: {
      description: 'GC prepare task started',
      content: { 'application/json': { schema: TaskCreationSchema } },
    },
    400: ValidationErrorResponse,
    401: UnauthorizedResponse,
    403: ForbiddenResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getRepositoriesRepositoryGcPrepareCommitsStatusRoute = createRoute({
  method: 'get',
  path: '/repositories/{repository}/gc/prepare_commits/status',
  tags: ['internal'],
  summary: 'get status of prepare gc commits operation',
  operationId: 'prepareGarbageCollectionCommitsStatus',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
    }),
    query: z.object({
      id: z
        .string()
        .openapi({
          param: {
            in: 'query',
            name: 'id',
            description: 'Unique identifier of the prepare GC commits task',
            schema: { type: 'string' },
            required: true,
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'prepare GC commits task status',
      content: { 'application/json': { schema: PrepareGarbageCollectionCommitsStatusSchema } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    403: ForbiddenResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const postRepositoriesRepositoryGcPrepareUncommitedRoute = createRoute({
  method: 'post',
  path: '/repositories/{repository}/gc/prepare_uncommited',
  tags: ['internal'],
  summary: 'save repository uncommitted metadata for garbage collection',
  operationId: 'prepareGarbageCollectionUncommitted',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
    }),
    body: { content: { 'application/json': { schema: PrepareGCUncommittedRequestSchema } } },
  },
  responses: {
    201: {
      description: 'paths to commit dataset',
      content: { 'application/json': { schema: PrepareGCUncommittedResponseSchema } },
    },
    400: ValidationErrorResponse,
    401: UnauthorizedResponse,
    403: ForbiddenResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getRepositoriesRepositoryBranchProtectionSetAllowedRoute = createRoute({
  method: 'get',
  path: '/repositories/{repository}/branch_protection/set_allowed',
  tags: ['internal'],
  operationId: 'createBranchProtectionRulePreflight',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    204: {
      description: 'User has permissions to create a branch protection rule in this repository',
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    409: ConflictResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getRepositoriesRepositoryBranchProtectionRoute = createRoute({
  method: 'get',
  path: '/repositories/{repository}/branch_protection',
  tags: ['internal'],
  summary: 'get branch protection rules',
  operationId: 'internalGetBranchProtectionRules',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
    }),
  },
  responses: {
    200: {
      description: 'branch protection rules',
      content: { 'application/json': { schema: z.array(BranchProtectionRuleSchema) } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
  deprecated: true,
})

export const postRepositoriesRepositoryBranchProtectionRoute = createRoute({
  method: 'post',
  path: '/repositories/{repository}/branch_protection',
  tags: ['internal'],
  operationId: 'internalCreateBranchProtectionRule',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
    }),
    body: {
      content: { 'application/json': { schema: BranchProtectionRuleSchema } },
      required: true,
    },
  },
  responses: {
    204: { description: 'branch protection rule created successfully' },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
  deprecated: true,
})

export const deleteRepositoriesRepositoryBranchProtectionRoute = createRoute({
  method: 'delete',
  path: '/repositories/{repository}/branch_protection',
  tags: ['internal'],
  operationId: 'internalDeleteBranchProtectionRule',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
    }),
    body: {
      content: {
        'application/json': {
          schema: z.object({ pattern: z.string() }).openapi({ required: ['pattern'] }),
        },
      },
      required: true,
    },
  },
  responses: {
    204: { description: 'branch protection rule deleted successfully' },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
  deprecated: true,
})

export const getRepositoriesRepositoryPullsRoute = createRoute({
  method: 'get',
  path: '/repositories/{repository}/pulls',
  tags: ['pulls', 'experimental'],
  summary: 'list pull requests',
  description: 'Listed pull requests carry no description. Get a single pull request to read it.\n',
  operationId: 'listPullRequests',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
    }),
    query: z.object({
      prefix: PaginationPrefixParamsSchema,
      after: PaginationAfterParamsSchema,
      amount: PaginationAmountParamsSchema,
      status: z
        .enum(['open', 'closed', 'all'])
        .default('all')
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'status',
            schema: {
              type: 'string',
              enum: ['open', 'closed', 'all'],
              default: 'all',
              description: 'filter pull requests by status',
            },
            required: false,
          },
          description: 'filter pull requests by status',
        }),
    }),
  },
  responses: {
    200: {
      description: 'list of pull requests',
      content: { 'application/json': { schema: PullRequestsListSchema } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const postRepositoriesRepositoryPullsRoute = createRoute({
  method: 'post',
  path: '/repositories/{repository}/pulls',
  tags: ['pulls', 'experimental'],
  summary: 'create pull request',
  operationId: 'createPullRequest',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
    }),
    body: {
      content: { 'application/json': { schema: PullRequestCreationSchema } },
      required: true,
    },
  },
  responses: {
    201: {
      description: 'pull request created',
      content: { 'application/json': { schema: PullRequestCreationResponseSchema } },
    },
    400: ValidationErrorResponse,
    401: UnauthorizedResponse,
    403: ForbiddenResponse,
    404: NotFoundResponse,
    409: ConflictResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getRepositoriesRepositoryPullsPullRequestRoute = createRoute({
  method: 'get',
  path: '/repositories/{repository}/pulls/{pull_request}',
  tags: ['pulls', 'experimental'],
  summary: 'get pull request',
  operationId: 'getPullRequest',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      pull_request: z
        .string()
        .openapi({
          param: {
            in: 'path',
            name: 'pull_request',
            required: true,
            description: 'pull request id',
            schema: { type: 'string' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'pull request',
      content: { 'application/json': { schema: PullRequestSchema } },
    },
    400: ValidationErrorResponse,
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const patchRepositoriesRepositoryPullsPullRequestRoute = createRoute({
  method: 'patch',
  path: '/repositories/{repository}/pulls/{pull_request}',
  tags: ['pulls', 'experimental'],
  summary: 'update pull request',
  operationId: 'updatePullRequest',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      pull_request: z
        .string()
        .openapi({
          param: {
            in: 'path',
            name: 'pull_request',
            required: true,
            description: 'pull request id',
            schema: { type: 'string' },
          },
        }),
    }),
    body: { content: { 'application/json': { schema: PullRequestBasicSchema } }, required: true },
  },
  responses: {
    200: { description: 'pull request updated successfully' },
    400: ValidationErrorResponse,
    401: UnauthorizedResponse,
    403: ForbiddenResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const putRepositoriesRepositoryPullsPullRequestMergeRoute = createRoute({
  method: 'put',
  path: '/repositories/{repository}/pulls/{pull_request}/merge',
  tags: ['pulls', 'experimental'],
  summary: 'merge pull request',
  operationId: 'mergePullRequest',
  request: {
    params: z.object({
      repository: z
        .string()
        .openapi({
          param: { in: 'path', name: 'repository', required: true, schema: { type: 'string' } },
        }),
      pull_request: z
        .string()
        .openapi({
          param: {
            in: 'path',
            name: 'pull_request',
            required: true,
            description: 'pull request id',
            schema: { type: 'string' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'merge completed',
      content: { 'application/json': { schema: MergeResultSchema } },
    },
    400: ValidationErrorResponse,
    401: UnauthorizedResponse,
    403: ForbiddenResponse,
    404: NotFoundResponse,
    409: {
      description:
        'Conflict\nDeprecated: content schema will return Error format and not an empty MergeResult\n',
      content: { 'application/json': { schema: MergeResultSchema } },
    },
    412: {
      description: 'precondition failed',
      content: { 'application/json': { schema: ErrorSchema } },
    },
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getHealthcheckRoute = createRoute({
  method: 'get',
  path: '/healthcheck',
  tags: ['healthCheck'],
  description: 'check that the API server is up and running',
  operationId: 'healthCheck',
  responses: { 204: { description: 'NoContent' } },
  security: [],
})

export const getConfigRoute = createRoute({
  method: 'get',
  path: '/config',
  tags: ['config'],
  description: 'retrieve lakeFS configuration',
  operationId: 'getConfig',
  responses: {
    200: {
      description: 'lakeFS configuration',
      content: { 'application/json': { schema: ConfigSchema } },
    },
    401: UnauthorizedResponse,
  },
})

export const getConfigVersionRoute = createRoute({
  method: 'get',
  path: '/config/version',
  tags: ['internal'],
  description: 'get version of lakeFS server',
  operationId: 'getLakeFSVersion',
  responses: {
    200: {
      description: 'lakeFS version',
      content: { 'application/json': { schema: VersionConfigSchema } },
    },
    401: UnauthorizedResponse,
  },
  deprecated: true,
})

export const getConfigStorageRoute = createRoute({
  method: 'get',
  path: '/config/storage',
  tags: ['internal'],
  description: 'retrieve lakeFS storage configuration',
  operationId: 'getStorageConfig',
  responses: {
    200: {
      description: 'lakeFS storage configuration',
      content: { 'application/json': { schema: StorageConfigSchema } },
    },
    401: UnauthorizedResponse,
  },
  deprecated: true,
})

export const getConfigGarbageCollectionRoute = createRoute({
  method: 'get',
  path: '/config/garbage-collection',
  tags: ['internal'],
  description: 'get information of gc settings',
  operationId: 'getGarbageCollectionConfig',
  responses: {
    200: {
      description: 'lakeFS garbage collection config',
      content: { 'application/json': { schema: GarbageCollectionConfigSchema } },
    },
    401: UnauthorizedResponse,
  },
})

export const postStatisticsRoute = createRoute({
  method: 'post',
  path: '/statistics',
  tags: ['internal'],
  summary: 'post stats events, this endpoint is meant for internal use only',
  operationId: 'postStatsEvents',
  request: {
    body: { content: { 'application/json': { schema: StatsEventsListSchema } }, required: true },
  },
  responses: {
    204: { description: 'reported successfully' },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})

export const getUsageReportSummaryRoute = createRoute({
  method: 'get',
  path: '/usage-report/summary',
  tags: ['internal'],
  summary: 'get usage report summary',
  operationId: 'getUsageReportSummary',
  responses: {
    200: {
      description: 'Usage report',
      content: {
        'application/json': { schema: InstallationUsageReportSchema },
        'application/text': { schema: z.string() },
      },
    },
    401: UnauthorizedResponse,
    404: NotFoundResponse,
    429: { description: 'too many requests' },
    default: ServerErrorResponse,
  },
})
