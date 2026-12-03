type AssetWriteRequest = { guide_id: number; file: File }
type BasicUser = {
  url?: string
  id?: number
  username: string
  first_name?: string
  last_name?: string
}
type AssetRead = {
  uuid?: string
  filename: string
  created_date?: string
  owner?: BasicUser
  guide_id?: number
}
type AccessTokenRead = {
  id?: number
  name?: string
  created_date?: string
  updated_date?: string
  expiry_date?: string | null
  last_used_date?: string | null
  read_only?: boolean
  owner?: BasicUser
  value?: string
}
type PaginatedAccessTokenReadList = {
  count: number
  next?: string | null
  previous?: string | null
  results: AccessTokenRead[]
}
type AccessTokenWriteRequest = { name: string; expiry_date?: string | null; read_only?: boolean }
type PatchedAccessTokenWriteRequest = {
  name?: string
  expiry_date?: string | null
  read_only?: boolean
}
type LoginSerializerExRequest = { username?: string; email?: string; password: string }
type Token = { key: string }
type RestAuthDetail = { detail?: string }
type PasswordChangeRequest = { old_password: string; new_password1: string; new_password2: string }
type PasswordResetSerializerExRequest = { email: string }
type PasswordResetConfirmRequest = {
  new_password1: string
  new_password2: string
  uid: string
  token: string
}
type RegisterSerializerExRequest = {
  username: string
  email?: string
  password1: string
  password2: string
  first_name?: string
  last_name?: string
}
type RegisterSerializerEx = {
  username: string
  email?: string
  first_name?: string
  last_name?: string
  email_verification_required?: boolean
  key?: string | null
}
type ProviderTypeEnum = 'AWS_S3_BUCKET' | 'AZURE_CONTAINER' | 'GOOGLE_CLOUD_STORAGE'
type CredentialsTypeEnum =
  | 'KEY_SECRET_KEY_PAIR'
  | 'ACCOUNT_NAME_TOKEN_PAIR'
  | 'KEY_FILE_PATH'
  | 'ANONYMOUS_ACCESS'
  | 'CONNECTION_STRING'
type CloudStorageRead = {
  id?: number
  owner?: BasicUser | null
  manifests?: string[]
  created_date?: string
  updated_date?: string
  provider_type: ProviderTypeEnum
  resource: string
  display_name: string
  credentials_type: CredentialsTypeEnum
  specific_attributes?: string
  description?: string
  organization?: number | null
}
type PaginatedCloudStorageReadList = {
  count: number
  next?: string | null
  previous?: string | null
  results: CloudStorageRead[]
}
type BasicUserRequest = { username: string; first_name?: string; last_name?: string }
type CloudStorageWriteRequest = {
  provider_type: ProviderTypeEnum
  resource: string
  display_name: string
  owner?: BasicUserRequest
  credentials_type: CredentialsTypeEnum
  session_token?: string
  account_name?: string
  key?: string
  secret_key?: string
  connection_string?: string
  key_file?: File
  specific_attributes?: string
  description?: string
  manifests?: string[]
}
type PatchedCloudStorageWriteRequest = {
  provider_type?: ProviderTypeEnum
  resource?: string
  display_name?: string
  owner?: BasicUserRequest
  credentials_type?: CredentialsTypeEnum
  session_token?: string
  account_name?: string
  key?: string
  secret_key?: string
  connection_string?: string
  key_file?: File
  specific_attributes?: string
  description?: string
  manifests?: string[]
}
type FileInfoTypeEnum = 'REG' | 'DIR'
type FileInfo = { name: string; type: FileInfoTypeEnum; mime_type: string }
type CloudStorageContent = { next?: string | null; content: FileInfo[] }
type CommentRead = {
  id?: number
  issue?: number
  owner?: BasicUser | null
  message?: string
  created_date?: string
  updated_date?: string
}
type PaginatedCommentReadList = {
  count: number
  next?: string | null
  previous?: string | null
  results: CommentRead[]
}
type CommentWriteRequest = { issue: number; message?: string }
type PatchedCommentWriteRequest = { message?: string }
type ConsensusMergeCreateRequest = { task_id?: number; job_id?: number }
type RqId = { rq_id: string }
type ConsensusSettings = { id?: number; task_id?: number; iou_threshold?: number }
type PaginatedConsensusSettingsList = {
  count: number
  next?: string | null
  previous?: string | null
  results: ConsensusSettings[]
}
type PatchedConsensusSettingsRequest = { iou_threshold?: number }
type EventRequest = {
  scope: string
  obj_name?: string | null
  obj_id?: number | null
  obj_val?: string | null
  source?: string | null
  timestamp: string
  count?: number | null
  duration?: number
  project_id?: number | null
  task_id?: number | null
  job_id?: number | null
  user_id?: number | null
  user_name?: string | null
  user_email?: string | null
  org_id?: number | null
  org_slug?: string | null
  payload?: string | null
}
type ClientEventsRequest = {
  events?: EventRequest[]
  previous_event?: EventRequest | null
  timestamp: string
}
type Event = {
  scope: string
  obj_name?: string | null
  obj_id?: number | null
  obj_val?: string | null
  source?: string | null
  timestamp: string
  count?: number | null
  duration?: number
  project_id?: number | null
  task_id?: number | null
  job_id?: number | null
  user_id?: number | null
  user_name?: string | null
  user_email?: string | null
  org_id?: number | null
  org_slug?: string | null
  payload?: string | null
}
type ClientEvents = { events?: Event[]; timestamp: string }
type UserGrowthData = {
  id?: number
  owner?: BasicUser
  github_prompt_shown?: boolean
  github_prompt_support_clicked?: boolean
  github_prompt_enabled?: boolean
  promotion_notifications_allowed?: boolean
}
type PaginatedUserGrowthDataList = {
  count: number
  next?: string | null
  previous?: string | null
  results: UserGrowthData[]
}
type PatchedUserGrowthDataRequest = {
  github_prompt_shown?: boolean
  github_prompt_support_clicked?: boolean
  promotion_notifications_allowed?: boolean
}
type AnnotationGuideWriteRequest = {
  task_id?: number | null
  project_id?: number | null
  markdown?: string
}
type AnnotationGuideRead = {
  id?: number
  task_id?: number | null
  project_id?: number | null
  created_date?: string
  updated_date?: string
  markdown?: string
}
type PatchedAnnotationGuideWriteRequest = {
  task_id?: number | null
  project_id?: number | null
  markdown?: string
}
type RoleEnum = 'worker' | 'supervisor' | 'maintainer' | 'owner'
type BasicOrganization = { id?: number; slug?: string }
type InvitationRead = {
  key?: string
  created_date?: string
  owner: BasicUser | null
  role: RoleEnum
  user: BasicUser
  organization: number
  expired?: boolean | null
  accepted?: boolean
  organization_info: BasicOrganization
}
type PaginatedInvitationReadList = {
  count: number
  next?: string | null
  previous?: string | null
  results: InvitationRead[]
}
type InvitationWriteRequest = { role: RoleEnum; email: string }
type AcceptInvitationRead = { organization_slug: string }
type CommentsSummary = { count?: number; url?: string }
type IssueRead = {
  id?: number
  frame?: number
  position: number[]
  job?: number
  owner?: BasicUser | null
  assignee?: BasicUser | null
  created_date?: string | null
  updated_date?: string | null
  resolved?: boolean
  comments: CommentsSummary
}
type PaginatedIssueReadList = {
  count: number
  next?: string | null
  previous?: string | null
  results: IssueRead[]
}
type IssueWriteRequest = {
  frame: number
  position: number[]
  job: number
  assignee?: number | null
  message: string
  resolved?: boolean
}
type PatchedIssueWriteRequest = {
  position?: number[]
  assignee?: number | null
  resolved?: boolean
}
type JobStatus = 'annotation' | 'validation' | 'completed'
type JobStage = 'annotation' | 'validation' | 'acceptance'
type OperationStatus = 'new' | 'in progress' | 'completed' | 'rejected'
type ChunkType = 'video' | 'imageset' | 'audio_mp3'
type IssuesSummary = { url?: string; count?: number }
type LabelsSummary = { url?: string }
type JobType = 'annotation' | 'ground_truth' | 'replica'
type LocationEnum = 'cloud_storage' | 'local'
type Storage = { id?: number; location?: LocationEnum; cloud_storage_id?: number | null }
type JobRead = {
  url?: string
  id?: number
  task_id?: number
  task_name?: string | null
  project_id?: number | null
  project_name?: string | null
  assignee?: BasicUser | null
  guide_id?: number | null
  dimension?: string
  mode?: string
  media_type?: string
  bug_tracker?: string | null
  status?: JobStatus
  stage?: JobStage
  state?: OperationStatus
  frame_count?: number
  start_frame?: number
  stop_frame?: number
  data_chunk_size?: number | null
  data_compressed_chunk_type?: ChunkType
  data_original_chunk_type?: ChunkType
  created_date?: string
  updated_date?: string
  issues: IssuesSummary
  labels: LabelsSummary
  type?: JobType
  organization?: number | null
  target_storage?: Storage | null
  source_storage?: Storage | null
  assignee_updated_date?: string | null
  parent_job_id?: number | null
  replicas_count?: number
}
type PaginatedJobReadList = {
  count: number
  next?: string | null
  previous?: string | null
  results: JobRead[]
}
type GroundTruthJobCreateTypeEnum = 'ground_truth'
type FrameSelectionMethod = 'random_uniform' | 'random_per_job' | 'manual'
type GroundTruthJobCreateRequest = {
  assignee?: number | null
  type: GroundTruthJobCreateTypeEnum
  task_id: number
  frame_selection_method?: FrameSelectionMethod
  frames?: number[]
  frame_count?: number
  frame_share?: number
  frames_per_job_count?: number
  frames_per_job_share?: number
  random_seed?: number
}
type ReplicaJobCreateTypeEnum = 'replica'
type ReplicaJobCreateRequest = {
  assignee?: number | null
  type: ReplicaJobCreateTypeEnum
  task_id: number
  parent_job_id: number
}
type JobWriteRequest = GroundTruthJobCreateRequest | ReplicaJobCreateRequest
type PatchedJobWriteRequest = {
  assignee?: number | null
  stage?: JobStage
  state?: OperationStatus
}
type AttributeVal = { spec_id: number; value: string }
type LabeledImage = {
  id?: number | null
  label_id: number
  group?: number | null
  source?: string
  frame: number
  attributes?: AttributeVal[]
}
type ShapeType =
  | 'rectangle'
  | 'polygon'
  | 'polyline'
  | 'points'
  | 'ellipse'
  | 'cuboid'
  | 'mask'
  | 'skeleton'
type SubLabeledShape = {
  type: ShapeType
  occluded?: boolean
  outside?: boolean
  z_order?: number
  rotation?: number
  points?: number[]
  id?: number | null
  label_id: number
  group?: number | null
  source?: string
  frame: number
  attributes?: AttributeVal[]
  score?: number
}
type LabeledShape = {
  type: ShapeType
  occluded?: boolean
  outside?: boolean
  z_order?: number
  rotation?: number
  points?: number[]
  id?: number | null
  label_id: number
  group?: number | null
  source?: string
  frame: number
  attributes?: AttributeVal[]
  score?: number
  elements?: SubLabeledShape[]
}
type TrackedShape = {
  type: ShapeType
  occluded?: boolean
  outside?: boolean
  z_order?: number
  rotation?: number
  points?: number[]
  attributes?: AttributeVal[]
  id?: number | null
  frame: number
}
type SubLabeledTrack = {
  id?: number | null
  label_id: number
  group?: number | null
  source?: string
  frame: number
  attributes?: AttributeVal[]
  shapes: TrackedShape[]
}
type LabeledTrack = {
  id?: number | null
  label_id: number
  group?: number | null
  source?: string
  frame: number
  attributes?: AttributeVal[]
  shapes: TrackedShape[]
  elements?: SubLabeledTrack[]
}
type LabeledInterval = {
  id?: number | null
  label_id: number
  group?: number | null
  source?: string
  attributes?: AttributeVal[]
  score?: number
  start: number
  stop: number | null
}
type LabeledData = {
  version?: number
  tags?: LabeledImage[]
  shapes?: LabeledShape[]
  tracks?: LabeledTrack[]
  intervals?: LabeledInterval[]
}
type AnnotationFileRequest = { annotation_file: File }
type AttributeValRequest = { spec_id: number; value: string }
type LabeledImageRequest = {
  id?: number | null
  label_id: number
  group?: number | null
  source?: string
  frame: number
  attributes?: AttributeValRequest[]
}
type SubLabeledShapeRequest = {
  type: ShapeType
  occluded?: boolean
  outside?: boolean
  z_order?: number
  rotation?: number
  points?: number[]
  id?: number | null
  label_id: number
  group?: number | null
  source?: string
  frame: number
  attributes?: AttributeValRequest[]
  score?: number
}
type LabeledShapeRequest = {
  type: ShapeType
  occluded?: boolean
  outside?: boolean
  z_order?: number
  rotation?: number
  points?: number[]
  id?: number | null
  label_id: number
  group?: number | null
  source?: string
  frame: number
  attributes?: AttributeValRequest[]
  score?: number
  elements?: SubLabeledShapeRequest[]
}
type TrackedShapeRequest = {
  type: ShapeType
  occluded?: boolean
  outside?: boolean
  z_order?: number
  rotation?: number
  points?: number[]
  attributes?: AttributeValRequest[]
  id?: number | null
  frame: number
}
type SubLabeledTrackRequest = {
  id?: number | null
  label_id: number
  group?: number | null
  source?: string
  frame: number
  attributes?: AttributeValRequest[]
  shapes: TrackedShapeRequest[]
}
type LabeledTrackRequest = {
  id?: number | null
  label_id: number
  group?: number | null
  source?: string
  frame: number
  attributes?: AttributeValRequest[]
  shapes: TrackedShapeRequest[]
  elements?: SubLabeledTrackRequest[]
}
type LabeledIntervalRequest = {
  id?: number | null
  label_id: number
  group?: number | null
  source?: string
  attributes?: AttributeValRequest[]
  score?: number
  start: number
  stop: number | null
}
type LabeledDataRequest = {
  version?: number
  tags?: LabeledImageRequest[]
  shapes?: LabeledShapeRequest[]
  tracks?: LabeledTrackRequest[]
  intervals?: LabeledIntervalRequest[]
}
type PatchedLabeledDataRequest = {
  version?: number
  tags?: LabeledImageRequest[]
  shapes?: LabeledShapeRequest[]
  tracks?: LabeledTrackRequest[]
  intervals?: LabeledIntervalRequest[]
}
type ChapterMetadata = { title?: string }
type Chapter = { id: number; start: number; stop: number; metadata: ChapterMetadata }
type FileMetadataTypeEnum = 'file'
type FileMetadata = { name: string; type?: FileMetadataTypeEnum }
type RelatedImageMetadataTypeEnum = 'related_image'
type RelatedImageMetadata = {
  name: string
  type?: RelatedImageMetadataTypeEnum
  intrinsic_matrix?: number[][]
  extrinsic_matrix?: number[][]
}
type RelatedFileMetadata = FileMetadata | RelatedImageMetadata
type FrameMeta = {
  width?: number
  height?: number
  name: string
  related_files: number
  related_files_metadata?: RelatedFileMetadata[]
  has_related_context?: boolean
}
type StorageType = 'cloud_storage' | 'local' | 'share'
type DataMetaRead = {
  chapters?: Chapter[] | null
  chunks_updated_date: string
  chunk_size?: number | null
  size?: number
  image_quality?: number
  start_frame?: number
  stop_frame?: number
  frame_filter?: string
  frames: FrameMeta[] | null
  deleted_frames: number[]
  included_frames?: number[] | null
  storage?: StorageType
  cloud_storage_id?: number | null
}
type PatchedJobDataMetaWriteRequest = { deleted_frames?: number[] }
type JobValidationLayoutRead = {
  honeypot_count?: number
  honeypot_frames?: number[]
  honeypot_real_frames?: number[]
}
type PatchedJobValidationLayoutWriteRequest = {
  frame_selection_method?: FrameSelectionMethod
  honeypot_real_frames?: number[]
}
type InputTypeEnum = 'checkbox' | 'radio' | 'number' | 'text' | 'select'
type Attribute = {
  id?: number
  name: string
  mutable: boolean
  input_type: InputTypeEnum
  default_value?: string
  values: string[]
}
type LabelType =
  | 'any'
  | 'cuboid'
  | 'ellipse'
  | 'mask'
  | 'points'
  | 'polygon'
  | 'polyline'
  | 'rectangle'
  | 'skeleton'
  | 'interval'
  | 'tag'
type Sublabel = {
  id?: number
  name: string
  color?: string
  attributes?: Attribute[]
  type?: LabelType
  has_parent?: boolean
}
type Label = {
  id?: number
  name: string
  color?: string
  attributes?: Attribute[]
  type?: LabelType
  svg?: string
  sublabels?: Sublabel[]
  project_id?: number | null
  task_id?: number | null
  parent_id?: number | null
  has_parent?: boolean
}
type PaginatedLabelList = {
  count: number
  next?: string | null
  previous?: string | null
  results: Label[]
}
type AttributeRequest = {
  id?: number
  name: string
  mutable: boolean
  input_type: InputTypeEnum
  default_value?: string
  values: string[]
  deleted?: boolean
}
type SublabelRequest = {
  id?: number
  name: string
  color?: string
  attributes?: AttributeRequest[]
  type?: LabelType
  has_parent?: boolean
}
type PatchedLabelRequest = {
  id?: number
  name?: string
  color?: string
  attributes?: AttributeRequest[]
  deleted?: boolean
  type?: LabelType
  svg?: string
  sublabels?: SublabelRequest[]
}
type OnlineFunctionCallRequest = { job?: number; task?: number }
type FunctionCallParams = {
  id: string | null
  task: number | null
  job?: number
  threshold: number | null
}
type FunctionCall = {
  id: string
  function: FunctionCallParams
  status: string | null
  progress?: number | null
  enqueued: string | null
  started: string | null
  ended: string | null
  exc_info?: string | null
}
type SublabelMappingEntryRequest = { name: string; attributes?: { [key: string]: string } }
type LabelMappingEntryRequest = {
  name: string
  attributes?: { [key: string]: string }
  sublabels?: { [key: string]: SublabelMappingEntryRequest }
}
type FunctionCallRequest = {
  function: string
  task: number
  job?: number
  max_distance?: number
  threshold?: number
  cleanup?: boolean
  convMaskToPoly?: boolean
  conv_mask_to_poly?: boolean
  mapping?: { [key: string]: LabelMappingEntryRequest }
  roi?: number[]
}
type MembershipRead = {
  id?: number
  user: BasicUser
  organization?: number
  is_active?: boolean
  joined_date?: string | null
  role?: RoleEnum
  invitation?: string | null
}
type PaginatedMembershipReadList = {
  count: number
  next?: string | null
  previous?: string | null
  results: MembershipRead[]
}
type PatchedMembershipWriteRequest = { role?: RoleEnum }
type OrganizationRead = {
  id?: number
  slug?: string
  name?: string
  description?: string
  created_date?: string
  updated_date?: string
  contact?: any
  owner: BasicUser | null
}
type PaginatedOrganizationReadList = {
  count: number
  next?: string | null
  previous?: string | null
  results: OrganizationRead[]
}
type OrganizationWriteRequest = { slug: string; name?: string; description?: string; contact?: any }
type PatchedOrganizationWriteRequest = {
  slug?: string
  name?: string
  description?: string
  contact?: any
}
type TasksSummary = { count?: number; url?: string }
type ProjectRead = {
  url?: string
  id?: number
  name?: string
  owner?: BasicUser | null
  assignee?: BasicUser | null
  guide_id?: number | null
  bug_tracker?: string
  task_subsets?: string[]
  created_date?: string
  updated_date?: string
  status?: JobStatus
  dimension?: string | null
  organization?: number | null
  organization_id?: number | null
  target_storage?: Storage | null
  source_storage?: Storage | null
  tasks: TasksSummary
  labels: LabelsSummary
  assignee_updated_date?: string | null
}
type PaginatedProjectReadList = {
  count: number
  next?: string | null
  previous?: string | null
  results: ProjectRead[]
}
type StorageRequest = { location?: LocationEnum; cloud_storage_id?: number | null }
type ProjectWriteRequest = {
  name: string
  labels?: PatchedLabelRequest[]
  owner_id?: number | null
  assignee_id?: number | null
  bug_tracker?: string
  target_storage?: StorageRequest
  source_storage?: StorageRequest
}
type PatchedProjectWriteRequest = {
  name?: string
  labels?: PatchedLabelRequest[]
  owner_id?: number | null
  assignee_id?: number | null
  bug_tracker?: string
  target_storage?: StorageRequest
  source_storage?: StorageRequest
  organization_id?: number | null
}
type DatasetFileRequest = { dataset_file: File }
type ProjectFileRequest = { project_file: File }
type AnnotationConflictType =
  | 'missing_annotation'
  | 'extra_annotation'
  | 'mismatching_label'
  | 'mismatching_direction'
  | 'mismatching_attributes'
  | 'mismatching_groups'
  | 'covered_annotation'
type AnnotationConflictAnnotationType = 'tag' | 'shape' | 'track'
type NullEnum = null
type AnnotationId = {
  obj_id?: number
  job_id?: number
  type?: AnnotationConflictAnnotationType
  shape_type?: (ShapeType | NullEnum) | null
}
type AnnotationConflictSeverity = 'error'
type AnnotationConflictRequirement = { id?: number; name?: string }
type AnnotationConflict = {
  id?: number
  frame?: number
  type?: AnnotationConflictType
  annotation_ids: AnnotationId[]
  report_id?: number
  severity?: AnnotationConflictSeverity
  attribute_names?: string[]
  requirements?: AnnotationConflictRequirement[]
}
type PaginatedAnnotationConflictList = {
  count: number
  next?: string | null
  previous?: string | null
  results: AnnotationConflict[]
}
type QualityReportTarget = 'job' | 'task' | 'project'
type QualityReportTasksSummary = {
  total: number
  custom: number
  not_configured: number
  excluded: number
  included: number
  completed: number
}
type QualityReportJobsSummary = {
  total: number
  excluded: number
  not_checkable: number
  included: number
  completed: number
}
type QualityTargetMetric =
  | 'accuracy'
  | 'precision'
  | 'recall'
  | 'jaccard_index'
  | 'dice'
  | 'mean_accuracy'
  | 'mean_precision'
  | 'mean_recall'
  | 'mean_jaccard_index'
  | 'mean_dice'
  | 'label_accuracy'
  | 'label_precision'
  | 'label_recall'
  | 'label_jaccard_index'
  | 'label_dice'
type QualityReportScoreComponents = {
  valid_count: number
  missing_count: number
  extra_count: number
}
type QualityReportRequirementCalculationStatusEnum = 'computed' | 'not_computed'
type ReasonEnum = 'no_annotations' | 'filter_no_matches' | 'required_attributes_missing'
type QualityReportRequirementCalculation = {
  status: QualityReportRequirementCalculationStatusEnum
  reason?: (ReasonEnum | NullEnum) | null
}
type QualityReportRequirementSummaryItem = {
  requirement_id: number | null
  name: string
  metric: QualityTargetMetric
  score: number | null
  score_components: QualityReportScoreComponents
  calculation: QualityReportRequirementCalculation
  threshold: number
}
type QualityReportRequirementsSummary = {
  total: number
  enabled: number
  completed: number
  not_computed: number
  items: QualityReportRequirementSummaryItem[]
}
type QualityReportSummary = {
  total_frames: number
  validation_frames: number
  validation_frame_share: number
  conflict_count: number
  error_count: number
  conflicts_by_type: { [key: string]: number }
  tasks?: QualityReportTasksSummary
  jobs?: QualityReportJobsSummary
  requirements?: QualityReportRequirementsSummary
}
type QualityReport = {
  id?: number
  job_id?: number | null
  task_id?: number | null
  project_id?: number | null
  parent_id?: number | null
  target: QualityReportTarget
  summary: QualityReportSummary
  created_date?: string
  target_last_updated?: string
  gt_last_updated?: string | null
  assignee?: BasicUser | null
}
type PaginatedQualityReportList = {
  count: number
  next?: string | null
  previous?: string | null
  results: QualityReport[]
}
type QualityReportCreateRequest = { task_id?: number; project_id?: number }
type QualityReportConfusionMatrixAxes = { cols: string; rows: string }
type QualityReportTargetMetricSummaryMetricEnum =
  | 'accuracy'
  | 'precision'
  | 'recall'
  | 'jaccard_index'
  | 'dice'
type AggregationEnum = 'micro' | 'mean' | 'label'
type QualityReportTargetMetricValues = {
  micro: number | null
  mean: number | null
  label: number | null
}
type QualityReportTargetMetricSummary = {
  metric: QualityReportTargetMetricSummaryMetricEnum
  aggregation: AggregationEnum
  values: QualityReportTargetMetricValues
  worst_labels: string[]
}
type QualityReportConfusionMatrix = {
  labels: string[]
  rows: number[][]
  axes: QualityReportConfusionMatrixAxes
  precision: number[] | null
  recall: number[] | null
  accuracy: number[] | null
  jaccard_index: number[] | null
  dice: number[] | null
  target_metric_summary: QualityReportTargetMetricSummary
}
type AnnotationTypeEnum =
  | 'tag'
  | 'rectangle'
  | 'skeleton'
  | 'skeleton_keypoint'
  | 'points'
  | 'polyline'
  | 'mask'
  | 'polygon'
  | 'ellipse'
type BlankEnum = ''
type SimilarityMetricEnum = 'iou' | 'oks' | 'boundary_f' | 'equality'
type SimilarityThresholdPolicyTypeEnum = 'iou'
type SimilarityThresholdPolicyModeEnum = 'constant' | 'linear'
type InputEnum = 'gt.shape_area'
type ExtrapolationEnum = 'clamp'
type ThresholdPolicyPoint = { x: number; y: number }
type SimilarityThresholdPolicy = {
  type?: SimilarityThresholdPolicyTypeEnum
  mode: SimilarityThresholdPolicyModeEnum
  value?: number
  input?: InputEnum
  extrapolation?: ExtrapolationEnum
  points?: ThresholdPolicyPoint[]
}
type QualityPointSizeBase = 'image_size' | 'group_bbox_size'
type ComparatorEnum = 'exact' | 'levenshtein'
type AttributeComparisonDefaultRule = {
  enabled?: boolean | null
  comparator?: (ComparatorEnum | NullEnum) | null
  threshold?: number | null
}
type AttributeComparisonRule = {
  spec_id: number
  enabled: boolean
  comparator?: (ComparatorEnum | NullEnum) | null
  threshold?: number | null
}
type AttributeComparison = {
  default?: AttributeComparisonDefaultRule | null
  rules?: AttributeComparisonRule[]
}
type QualityRequirementListItem = {
  id?: number
  settings_id?: number
  task_id?: number | null
  project_id?: number | null
  name?: string
  is_base?: boolean
  sort_order?: number
  filter?: string
  enabled?: boolean
  annotation_type?: (AnnotationTypeEnum | BlankEnum | NullEnum) | null
  metric?: (QualityTargetMetric | NullEnum) | null
  required_score?: number | null
  parent_requirement?: number | null
  similarity_metric?: (SimilarityMetricEnum | BlankEnum | NullEnum) | null
  iou_threshold?: (number | SimilarityThresholdPolicy) | null
  oks_threshold?: number | null
  boundary_f_threshold?: number | null
  boundary_f_tolerance?: number | null
  point_size?: number | null
  point_size_base?: (QualityPointSizeBase | BlankEnum | NullEnum) | null
  line_thickness?: number | null
  match_orientation?: boolean | null
  line_orientation_threshold?: number | null
  match_groups?: boolean | null
  group_match_threshold?: number | null
  check_covered_annotations?: boolean | null
  object_visibility_threshold?: number | null
  panoptic_comparison?: boolean | null
  attribute_comparison?: AttributeComparison | null
  created_date?: string
  updated_date?: string
}
type QualitySettings = {
  id?: number
  task_id?: number | null
  project_id?: number | null
  job_filter?: string
  inherit?: boolean
  max_validations_per_job?: number
  requirements?: QualityRequirementListItem[]
  created_date?: string
  updated_date?: string
}
type PaginatedQualitySettingsList = {
  count: number
  next?: string | null
  previous?: string | null
  results: QualitySettings[]
}
type ThresholdPolicyPointRequest = { x: number; y: number }
type SimilarityThresholdPolicyRequest = {
  type?: SimilarityThresholdPolicyTypeEnum
  mode: SimilarityThresholdPolicyModeEnum
  value?: number
  input?: InputEnum
  extrapolation?: ExtrapolationEnum
  points?: ThresholdPolicyPointRequest[]
}
type AttributeComparisonDefaultRuleRequest = {
  enabled?: boolean | null
  comparator?: (ComparatorEnum | NullEnum) | null
  threshold?: number | null
}
type AttributeComparisonRuleRequest = {
  spec_id: number
  enabled: boolean
  comparator?: (ComparatorEnum | NullEnum) | null
  threshold?: number | null
}
type AttributeComparisonRequest = {
  default?: AttributeComparisonDefaultRuleRequest | null
  rules?: AttributeComparisonRuleRequest[]
}
type QualityRequirementListItemRequest = {
  settings_id?: number
  name?: string
  sort_order?: number
  filter?: string
  enabled?: boolean
  annotation_type?: (AnnotationTypeEnum | BlankEnum | NullEnum) | null
  metric?: (QualityTargetMetric | NullEnum) | null
  required_score?: number | null
  parent_requirement?: number | null
  similarity_metric?: (SimilarityMetricEnum | BlankEnum | NullEnum) | null
  iou_threshold?: (number | SimilarityThresholdPolicyRequest) | null
  oks_threshold?: number | null
  boundary_f_threshold?: number | null
  boundary_f_tolerance?: number | null
  point_size?: number | null
  point_size_base?: (QualityPointSizeBase | BlankEnum | NullEnum) | null
  line_thickness?: number | null
  match_orientation?: boolean | null
  line_orientation_threshold?: number | null
  match_groups?: boolean | null
  group_match_threshold?: number | null
  check_covered_annotations?: boolean | null
  object_visibility_threshold?: number | null
  panoptic_comparison?: boolean | null
  attribute_comparison?: AttributeComparisonRequest | null
}
type QualitySettingsRequest = {
  job_filter?: string
  inherit?: boolean
  max_validations_per_job?: number
  requirements?: QualityRequirementListItemRequest[]
}
type PatchedQualitySettingsRequest = {
  job_filter?: string
  inherit?: boolean
  max_validations_per_job?: number
  requirements?: QualityRequirementListItemRequest[]
}
type PaginatedQualityRequirementListItemList = {
  count: number
  next?: string | null
  previous?: string | null
  results: QualityRequirementListItem[]
}
type QualityRequirementRequest = {
  settings_id?: number
  name?: string
  sort_order?: number
  filter?: string
  enabled?: boolean
  annotation_type?: (AnnotationTypeEnum | BlankEnum | NullEnum) | null
  metric?: (QualityTargetMetric | NullEnum) | null
  required_score?: number | null
  parent_requirement?: number | null
  similarity_metric?: (SimilarityMetricEnum | BlankEnum | NullEnum) | null
  iou_threshold?: (number | SimilarityThresholdPolicyRequest) | null
  oks_threshold?: number | null
  boundary_f_threshold?: number | null
  boundary_f_tolerance?: number | null
  point_size?: number | null
  point_size_base?: (QualityPointSizeBase | BlankEnum | NullEnum) | null
  line_thickness?: number | null
  match_orientation?: boolean | null
  line_orientation_threshold?: number | null
  match_groups?: boolean | null
  group_match_threshold?: number | null
  check_covered_annotations?: boolean | null
  object_visibility_threshold?: number | null
  panoptic_comparison?: boolean | null
  attribute_comparison?: AttributeComparisonRequest | null
}
type QualityRequirement = {
  id?: number
  settings_id?: number
  task_id?: number | null
  project_id?: number | null
  name?: string
  is_base?: boolean
  sort_order?: number
  filter?: string
  enabled?: boolean
  annotation_type?: (AnnotationTypeEnum | BlankEnum | NullEnum) | null
  metric?: (QualityTargetMetric | NullEnum) | null
  required_score?: number | null
  parent_requirement?: number | null
  effective?: { [key: string]: unknown }
  similarity_metric?: (SimilarityMetricEnum | BlankEnum | NullEnum) | null
  iou_threshold?: (number | SimilarityThresholdPolicy) | null
  oks_threshold?: number | null
  boundary_f_threshold?: number | null
  boundary_f_tolerance?: number | null
  point_size?: number | null
  point_size_base?: (QualityPointSizeBase | BlankEnum | NullEnum) | null
  line_thickness?: number | null
  match_orientation?: boolean | null
  line_orientation_threshold?: number | null
  match_groups?: boolean | null
  group_match_threshold?: number | null
  check_covered_annotations?: boolean | null
  object_visibility_threshold?: number | null
  panoptic_comparison?: boolean | null
  attribute_comparison?: AttributeComparison | null
  created_date?: string
  updated_date?: string
}
type PatchedQualityRequirementRequest = {
  settings_id?: number
  name?: string
  sort_order?: number
  filter?: string
  enabled?: boolean
  annotation_type?: (AnnotationTypeEnum | BlankEnum | NullEnum) | null
  metric?: (QualityTargetMetric | NullEnum) | null
  required_score?: number | null
  parent_requirement?: number | null
  similarity_metric?: (SimilarityMetricEnum | BlankEnum | NullEnum) | null
  iou_threshold?: (number | SimilarityThresholdPolicyRequest) | null
  oks_threshold?: number | null
  boundary_f_threshold?: number | null
  boundary_f_tolerance?: number | null
  point_size?: number | null
  point_size_base?: (QualityPointSizeBase | BlankEnum | NullEnum) | null
  line_thickness?: number | null
  match_orientation?: boolean | null
  line_orientation_threshold?: number | null
  match_groups?: boolean | null
  group_match_threshold?: number | null
  check_covered_annotations?: boolean | null
  object_visibility_threshold?: number | null
  panoptic_comparison?: boolean | null
  attribute_comparison?: AttributeComparisonRequest | null
}
type QualityRequirementBulkCreateNodeRequest = {
  name: string
  sort_order?: number
  filter?: string
  enabled?: boolean
  annotation_type?: (AnnotationTypeEnum | BlankEnum | NullEnum) | null
  metric?: (QualityTargetMetric | NullEnum) | null
  required_score?: number | null
  parent_requirement?: number | null
  similarity_metric?: (SimilarityMetricEnum | BlankEnum | NullEnum) | null
  iou_threshold?: (number | SimilarityThresholdPolicyRequest) | null
  oks_threshold?: number | null
  boundary_f_threshold?: number | null
  boundary_f_tolerance?: number | null
  point_size?: number | null
  point_size_base?: (QualityPointSizeBase | BlankEnum | NullEnum) | null
  line_thickness?: number | null
  match_orientation?: boolean | null
  line_orientation_threshold?: number | null
  match_groups?: boolean | null
  group_match_threshold?: number | null
  check_covered_annotations?: boolean | null
  object_visibility_threshold?: number | null
  panoptic_comparison?: boolean | null
  attribute_comparison?: AttributeComparisonRequest | null
  children?: QualityRequirementBulkCreateNodeRequest[]
}
type QualityRequirementBulkCreateRequest = {
  settings_id: number
  requirements: QualityRequirementBulkCreateNodeRequest[]
}
type RequestStatus = 'queued' | 'started' | 'failed' | 'finished'
type RequestDataOperation = {
  type: string
  target: string
  project_id?: number | null
  task_id?: number | null
  job_id?: number | null
  org_id?: number | null
  format?: string | null
  function_id?: string | null
  lightweight?: boolean | null
}
type UserIdentifiers = { id?: number; username: string }
type Request = {
  status: RequestStatus
  message?: string
  id: string
  operation: RequestDataOperation
  progress?: number | null
  created_date: string
  started_date?: string | null
  finished_date?: string | null
  expiry_date?: string | null
  owner?: UserIdentifiers
  result_url?: string | null
  result_id?: number | null
}
type PaginatedRequestList = {
  count: number
  next?: string | null
  previous?: string | null
  results: Request[]
}
type About = {
  name: string
  description: string
  version: string
  logo_url: string
  subtitle: string
}
type DatasetFormat = {
  name: string
  ext: string
  version: string
  enabled: boolean
  dimension: string
}
type DatasetFormats = { importers: DatasetFormat[]; exporters: DatasetFormat[] }
type Plugins = { ANALYTICS: boolean; MODELS: boolean }
type JobsSummary = {
  count?: number
  completed: number | null
  validation: number | null
  url?: string
}
type TaskRead = {
  url?: string
  id?: number
  name?: string
  project_id?: number | null
  project_name?: string | null
  owner?: BasicUser | null
  assignee?: BasicUser | null
  bug_tracker?: string
  created_date?: string
  updated_date?: string
  overlap?: number | null
  segment_size?: number
  initial_replicas?: number
  status?: JobStatus
  data_chunk_size?: number | null
  data_original_chunk_type?: ChunkType
  data_compressed_chunk_type?: ChunkType
  data_cloud_storage_id?: number | null
  guide_id?: number | null
  size?: number
  image_quality?: number
  data?: number | null
  dimension?: string
  mode?: string
  media_type?: string
  subset?: string
  organization_id?: number | null
  organization?: number | null
  target_storage?: Storage | null
  source_storage?: Storage | null
  jobs: JobsSummary
  labels: LabelsSummary
  assignee_updated_date?: string | null
  validation_mode?: string | null
}
type PaginatedTaskReadList = {
  count: number
  next?: string | null
  previous?: string | null
  results: TaskRead[]
}
type TaskWriteRequest = {
  name: string
  project_id?: number | null
  owner_id?: number | null
  assignee_id?: number | null
  bug_tracker?: string
  overlap?: number | null
  segment_size?: number
  labels?: PatchedLabelRequest[]
  subset?: string
  target_storage?: StorageRequest
  source_storage?: StorageRequest
  initial_replicas?: number
  consensus_replicas?: number
}
type PatchedTaskWriteRequest = {
  name?: string
  project_id?: number | null
  owner_id?: number | null
  assignee_id?: number | null
  bug_tracker?: string
  labels?: PatchedLabelRequest[]
  subset?: string
  target_storage?: StorageRequest
  source_storage?: StorageRequest
  organization_id?: number | null
}
type StorageMethod = 'cache' | 'file_system'
type SortingMethod = 'lexicographical' | 'natural' | 'predefined' | 'random'
type ValidationMode = 'gt' | 'gt_pool'
type ValidationParamsRequest = {
  mode: ValidationMode
  frame_selection_method?: FrameSelectionMethod
  random_seed?: number
  frames?: string[]
  frame_count?: number
  frame_share?: number
  frames_per_job_count?: number
  frames_per_job_share?: number
}
type DataRequest = {
  chunk_size?: number | null
  image_quality?: number
  start_frame?: number
  stop_frame?: number
  frame_filter?: string
  client_files?: File[]
  server_files?: string[]
  remote_files?: string[]
  use_zip_chunks?: boolean
  server_files_exclude?: string[]
  cloud_storage_id?: number | null
  use_cache?: boolean
  copy_data?: boolean
  storage_method?: StorageMethod
  sorting_method?: SortingMethod
  filename_pattern?: string | null
  job_file_mapping?: string[][]
  upload_file_order?: string[]
  validation_params?: ValidationParamsRequest | null
}
type DataResponse = RqId | File
type PatchedDataMetaWriteRequest = { deleted_frames?: number[]; cloud_storage_id?: number | null }
type RqStatusStateEnum = 'Queued' | 'Started' | 'Finished' | 'Failed'
type RqStatus = { state: RqStatusStateEnum; message?: string; progress?: number }
type TaskValidationLayoutRead = {
  mode?: (ValidationMode | NullEnum) | null
  frames_per_job_count?: number | null
  validation_frames?: number[]
  disabled_frames?: number[]
  honeypot_count?: number
  honeypot_frames?: number[]
  honeypot_real_frames?: number[]
}
type PatchedTaskValidationLayoutWriteRequest = {
  disabled_frames?: number[]
  frame_selection_method?: FrameSelectionMethod
  honeypot_real_frames?: number[]
}
type TaskFileRequest = { task_file: File }
type CvatUsageReasonEnum =
  | 'work_project'
  | 'academic_research'
  | 'teaching_or_coursework'
  | 'personal_project'
type PlannedActivitiesEnum =
  | 'set_up_projects'
  | 'annotate_data'
  | 'review_quality'
  | 'manage_annotators'
  | 'connect_models'
  | 'evaluate_for_organization'
type CreatedViaEnum = 'registration' | 'social' | 'sso' | 'ldap' | 'invitation'
type User = {
  url?: string
  id?: number
  username: string
  first_name?: string
  last_name?: string
  email?: string
  groups: string[]
  is_staff?: boolean
  is_superuser?: boolean
  is_active?: boolean
  last_login?: string | null
  date_joined?: string
  has_analytics_access?: boolean | null
  cvat_usage_reason?: CvatUsageReasonEnum | BlankEnum
  primary_role?: string
  planned_activities?: PlannedActivitiesEnum[]
  data_types?: string[]
  discovery_source?: string
  email_verified?: boolean | null
  created_via?: (CreatedViaEnum | NullEnum) | null
}
type MetaUser = User | BasicUser
type PaginatedMetaUserList = {
  count: number
  next?: string | null
  previous?: string | null
  results: MetaUser[]
}
type PatchedUserRequest = {
  username?: string
  first_name?: string
  last_name?: string
  email?: string
  groups?: string[]
  is_staff?: boolean
  is_superuser?: boolean
  is_active?: boolean
  cvat_usage_reason?: CvatUsageReasonEnum | BlankEnum
  primary_role?: string
  planned_activities?: PlannedActivitiesEnum[]
  data_types?: string[]
  discovery_source?: string
}
type WebhookType = 'organization' | 'project' | 'server'
type WebhookContentType = 'application/json'
type EventsEnum =
  | 'completed:request[calculate:quality]'
  | 'completed:request[create:task]'
  | 'completed:request[export:annotations]'
  | 'completed:request[export:backup]'
  | 'completed:request[export:dataset]'
  | 'completed:request[merge:job]'
  | 'completed:request[merge:task]'
  | 'create:comment'
  | 'create:invitation'
  | 'create:issue'
  | 'create:job'
  | 'create:membership'
  | 'create:organization'
  | 'create:project'
  | 'create:task'
  | 'create:user'
  | 'delete:comment'
  | 'delete:invitation'
  | 'delete:issue'
  | 'delete:job'
  | 'delete:membership'
  | 'delete:organization'
  | 'delete:project'
  | 'delete:task'
  | 'delete:user'
  | 'update:comment'
  | 'update:issue'
  | 'update:job'
  | 'update:membership'
  | 'update:organization'
  | 'update:project'
  | 'update:task'
  | 'update:user'
type WebhookRead = {
  id?: number
  url?: string
  target_url?: string
  description?: string
  type: WebhookType
  content_type: WebhookContentType
  is_active?: boolean
  enable_ssl?: boolean
  created_date?: string
  updated_date?: string
  owner?: BasicUser | null
  project_id?: number | null
  organization?: number | null
  events?: EventsEnum[]
  last_status?: number
  last_delivery_date?: string
}
type PaginatedWebhookReadList = {
  count: number
  next?: string | null
  previous?: string | null
  results: WebhookRead[]
}
type WebhookWriteRequest = {
  target_url: string
  description?: string
  type: WebhookType
  content_type?: WebhookContentType
  secret?: string
  is_active?: boolean
  enable_ssl?: boolean
  project_id?: number | null
  events: EventsEnum[]
}
type PatchedWebhookWriteRequest = {
  target_url?: string
  description?: string
  content_type?: WebhookContentType
  secret?: string
  is_active?: boolean
  enable_ssl?: boolean
  events?: EventsEnum[]
}
type WebhookDeliveryRead = {
  id?: number
  webhook_id?: number
  event?: string
  status_code?: number | null
  redelivery?: boolean
  attempt?: number | null
  request_duration?: number | null
  created_date?: string
  updated_date?: string
  changed_fields?: string
  request?: any
  response?: any
}
type PaginatedWebhookDeliveryReadList = {
  count: number
  next?: string | null
  previous?: string | null
  results: WebhookDeliveryRead[]
}
type AllWebhookType = 'organization' | 'project' | 'server' | 'all'
type EventGroup = { display_name?: string }
type WebhooksEvent = { key?: string; group?: EventGroup }
type Events = { webhook_type: AllWebhookType; events?: WebhooksEvent[] }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/api/assets': {
      $post: {
        input: { form: AssetWriteRequest }
        output: AssetRead
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/assets/:uuid': {
      $get: { input: { param: { uuid: string } }; output: {}; outputFormat: string; status: 200 }
      $delete: { input: { param: { uuid: string } }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/api/auth/access_tokens': {
      $get: {
        input: {
          query: {
            filter?: string
            name?: string
            page?: unknown
            page_size?: unknown
            read_only?: string
            search?: string
            sort?: string
          }
        }
        output: PaginatedAccessTokenReadList
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { json: AccessTokenWriteRequest }
        output: AccessTokenRead
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/auth/access_tokens/:id': {
      $get: {
        input: { param: { id: unknown } }
        output: AccessTokenRead
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { id: unknown } } & { json: PatchedAccessTokenWriteRequest }
        output: AccessTokenRead
        outputFormat: 'json'
        status: 200
      }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/api/auth/access_tokens/self': {
      $get: { input: {}; output: AccessTokenRead; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/auth/login': {
      $post: {
        input: { json: LoginSerializerExRequest }
        output: Token
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/auth/logout': {
      $post: { input: {}; output: RestAuthDetail; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/auth/password/change': {
      $post: {
        input: { json: PasswordChangeRequest }
        output: RestAuthDetail
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/auth/password/reset': {
      $post: {
        input: { json: PasswordResetSerializerExRequest }
        output: RestAuthDetail
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/auth/password/reset/confirm': {
      $post: {
        input: { json: PasswordResetConfirmRequest }
        output: RestAuthDetail
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/auth/register': {
      $post: {
        input: { json: RegisterSerializerExRequest }
        output: RegisterSerializerEx
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/auth/rules': { $get: { input: {}; output: {}; outputFormat: string; status: 200 } }
  } & {
    '/api/cloudstorages': {
      $get: {
        input: {
          query: {
            credentials_type?:
              | 'KEY_SECRET_KEY_PAIR'
              | 'ACCOUNT_NAME_TOKEN_PAIR'
              | 'KEY_FILE_PATH'
              | 'ANONYMOUS_ACCESS'
              | 'CONNECTION_STRING'
            filter?: string
            name?: string
            org?: string
            org_id?: unknown
            owner?: string
            page?: unknown
            page_size?: unknown
            provider_type?: 'AWS_S3_BUCKET' | 'AZURE_CONTAINER' | 'GOOGLE_CLOUD_STORAGE'
            resource?: string
            search?: string
            sort?: string
          }
        } & { header: { 'X-Organization'?: string } }
        output: PaginatedCloudStorageReadList
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { query: { org?: string; org_id?: unknown } } & {
          header: { 'X-Organization'?: string }
        } & { json: CloudStorageWriteRequest } & { form: CloudStorageWriteRequest }
        output: CloudStorageRead
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/cloudstorages/:id': {
      $get: {
        input: { param: { id: unknown } }
        output: CloudStorageRead
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { id: unknown } } & { json: PatchedCloudStorageWriteRequest } & {
          form: PatchedCloudStorageWriteRequest
        }
        output: CloudStorageRead
        outputFormat: 'json'
        status: 200
      }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/api/cloudstorages/:id/actions': {
      $get: { input: { param: { id: unknown } }; output: string; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/cloudstorages/:id/content-v2': {
      $get: {
        input: { param: { id: unknown } } & {
          query: {
            manifest_path?: string
            next_token?: string
            page_size?: unknown
            prefix?: string
          }
        }
        output: CloudStorageContent
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/cloudstorages/:id/preview': {
      $get:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/api/cloudstorages/:id/status': {
      $get: {
        input: { param: { id: unknown } }
        output: 'AVAILABLE' | 'NOT_FOUND' | 'FORBIDDEN'
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/comments': {
      $get: {
        input: {
          query: {
            filter?: string
            frame_id?: unknown
            issue_id?: unknown
            job_id?: unknown
            org?: string
            org_id?: unknown
            owner?: string
            page?: unknown
            page_size?: unknown
            search?: string
            sort?: string
          }
        } & { header: { 'X-Organization'?: string } }
        output: PaginatedCommentReadList
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { query: { org?: string; org_id?: unknown } } & {
          header: { 'X-Organization'?: string }
        } & { json: CommentWriteRequest }
        output: CommentRead
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/comments/:id': {
      $get: {
        input: { param: { id: unknown } }
        output: CommentRead
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { id: unknown } } & { json: PatchedCommentWriteRequest }
        output: CommentRead
        outputFormat: 'json'
        status: 200
      }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/api/consensus/merges': {
      $post:
        | {
            input: { json: ConsensusMergeCreateRequest }
            output: RqId
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: ConsensusMergeCreateRequest }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/api/consensus/settings': {
      $get: {
        input: {
          query: {
            filter?: string
            org?: string
            org_id?: unknown
            page?: unknown
            page_size?: unknown
            sort?: string
            task_id?: unknown
          }
        } & { header: { 'X-Organization'?: string } }
        output: PaginatedConsensusSettingsList
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/consensus/settings/:id': {
      $get: {
        input: { param: { id: unknown } }
        output: ConsensusSettings
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { id: unknown } } & { json: PatchedConsensusSettingsRequest }
        output: ConsensusSettings
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/events': {
      $get:
        | {
            input: {
              query: {
                action?: 'download'
                filename?: string
                from?: string
                job_id?: unknown
                org_id?: unknown
                project_id?: unknown
                query_id?: string
                task_id?: unknown
                to?: string
                user_id?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              query: {
                action?: 'download'
                filename?: string
                from?: string
                job_id?: unknown
                org_id?: unknown
                project_id?: unknown
                query_id?: string
                task_id?: unknown
                to?: string
                user_id?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: {
              query: {
                action?: 'download'
                filename?: string
                from?: string
                job_id?: unknown
                org_id?: unknown
                project_id?: unknown
                query_id?: string
                task_id?: unknown
                to?: string
                user_id?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 202
          }
      $post: {
        input: { query: { org?: string; org_id?: unknown } } & {
          header: { 'X-Organization'?: string }
        } & { json: ClientEventsRequest }
        output: ClientEvents
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/events/export': {
      $post: {
        input: {
          query: {
            cloud_storage_id?: unknown
            filename?: string
            from?: string
            job_id?: unknown
            location?: 'cloud_storage' | 'local'
            org_id?: unknown
            project_id?: unknown
            task_id?: unknown
            to?: string
            user_id?: unknown
          }
        }
        output: RqId
        outputFormat: 'json'
        status: 202
      }
    }
  } & {
    '/api/growth': {
      $get: {
        input: { query: { filter?: string; page?: unknown; page_size?: unknown; sort?: string } }
        output: PaginatedUserGrowthDataList
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/growth/:id': {
      $get: {
        input: { param: { id: string } }
        output: UserGrowthData
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { id: string } } & { json: PatchedUserGrowthDataRequest }
        output: UserGrowthData
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/guides': {
      $post: {
        input: { json: AnnotationGuideWriteRequest }
        output: AnnotationGuideRead
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/guides/:id': {
      $get: {
        input: { param: { id: unknown } }
        output: AnnotationGuideRead
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { id: unknown } } & { json: PatchedAnnotationGuideWriteRequest }
        output: AnnotationGuideRead
        outputFormat: 'json'
        status: 200
      }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/api/invitations': {
      $get: {
        input: {
          query: {
            accepted?: string
            filter?: string
            org?: string
            org_id?: unknown
            owner?: string
            page?: unknown
            page_size?: unknown
            search?: string
            sort?: string
            user_id?: unknown
          }
        } & { header: { 'X-Organization'?: string } }
        output: PaginatedInvitationReadList
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { query: { org?: string; org_id?: unknown } } & {
          header: { 'X-Organization'?: string }
        } & { json: InvitationWriteRequest }
        output: InvitationRead
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/invitations/:key': {
      $get: {
        input: { param: { key: string } }
        output: InvitationRead
        outputFormat: 'json'
        status: 200
      }
      $delete: { input: { param: { key: string } }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/api/invitations/:key/accept': {
      $post:
        | {
            input: { param: { key: string } }
            output: AcceptInvitationRead
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { key: string } }; output: {}; outputFormat: string; status: 400 }
    }
  } & {
    '/api/invitations/:key/decline': {
      $post:
        | { input: { param: { key: string } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { key: string } }; output: {}; outputFormat: string; status: 400 }
    }
  } & {
    '/api/invitations/:key/resend': {
      $post:
        | { input: { param: { key: string } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { key: string } }; output: {}; outputFormat: string; status: 400 }
    }
  } & {
    '/api/issues': {
      $get: {
        input: {
          query: {
            assignee?: string
            filter?: string
            frame_id?: unknown
            job_id?: unknown
            org?: string
            org_id?: unknown
            owner?: string
            page?: unknown
            page_size?: unknown
            resolved?: string
            search?: string
            sort?: string
            task_id?: unknown
          }
        } & { header: { 'X-Organization'?: string } }
        output: PaginatedIssueReadList
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { query: { org?: string; org_id?: unknown } } & {
          header: { 'X-Organization'?: string }
        } & { json: IssueWriteRequest }
        output: IssueRead
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/issues/:id': {
      $get: {
        input: { param: { id: unknown } }
        output: IssueRead
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { id: unknown } } & { json: PatchedIssueWriteRequest }
        output: IssueRead
        outputFormat: 'json'
        status: 200
      }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/api/jobs': {
      $get: {
        input: {
          query: {
            assignee?: string
            dimension?: '1d' | '2d' | '3d'
            filter?: string
            media_type?: 'image' | 'point_cloud' | 'audio'
            mode?: 'annotation' | 'interpolation'
            org?: string
            org_id?: unknown
            page?: unknown
            page_size?: unknown
            parent_job_id?: unknown
            project_id?: unknown
            project_name?: string
            search?: string
            sort?: string
            stage?: 'annotation' | 'validation' | 'acceptance'
            state?: 'new' | 'in progress' | 'completed' | 'rejected'
            task_id?: unknown
            task_name?: string
            type?: 'annotation' | 'ground_truth' | 'replica'
          }
        } & { header: { 'X-Organization'?: string } }
        output: PaginatedJobReadList
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { json: JobWriteRequest }
        output: JobRead
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/jobs/:id': {
      $get: {
        input: { param: { id: unknown } }
        output: JobRead
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { id: unknown } } & { json: PatchedJobWriteRequest }
        output: JobRead
        outputFormat: 'json'
        status: 200
      }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/api/jobs/:id/annotations/': {
      $get:
        | {
            input: { param: { id: unknown } } & {
              query: {
                action?: string
                cloud_storage_id?: unknown
                filename?: string
                format?: string
                location?: 'cloud_storage' | 'local'
              }
            }
            output: LabeledData
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              query: {
                action?: string
                cloud_storage_id?: unknown
                filename?: string
                format?: string
                location?: 'cloud_storage' | 'local'
              }
            }
            output: {}
            outputFormat: string
            status: 410
          }
      $post:
        | {
            input: { param: { id: unknown } } & {
              query: {
                cloud_storage_id?: unknown
                filename?: string
                format?: string
                import_mode?: 'append' | 'replace'
                location?: 'cloud_storage' | 'local'
                use_default_location?: string
              }
            } & { json: AnnotationFileRequest } & { form: AnnotationFileRequest }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { id: unknown } } & {
              query: {
                cloud_storage_id?: unknown
                filename?: string
                format?: string
                import_mode?: 'append' | 'replace'
                location?: 'cloud_storage' | 'local'
                use_default_location?: string
              }
            } & { json: AnnotationFileRequest } & { form: AnnotationFileRequest }
            output: RqId
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { id: unknown } } & {
              query: {
                cloud_storage_id?: unknown
                filename?: string
                format?: string
                import_mode?: 'append' | 'replace'
                location?: 'cloud_storage' | 'local'
                use_default_location?: string
              }
            } & { json: AnnotationFileRequest } & { form: AnnotationFileRequest }
            output: {}
            outputFormat: string
            status: 405
          }
      $put: {
        input: { param: { id: unknown } } & { json: LabeledDataRequest } & {
          form: LabeledDataRequest
        }
        output: {}
        outputFormat: string
        status: 200
      }
      $patch: {
        input: { param: { id: unknown } } & {
          query: { action: 'create' | 'delete' | 'update' }
        } & { json: PatchedLabeledDataRequest } & { form: PatchedLabeledDataRequest }
        output: {}
        outputFormat: string
        status: 200
      }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/api/jobs/:id/data': {
      $get:
        | {
            input: { param: { id: unknown } } & {
              query: {
                index?: unknown
                number?: unknown
                quality?: 'compressed' | 'original'
                type: 'chunk' | 'context_image' | 'frame'
              }
            }
            output: File
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              query: {
                index?: unknown
                number?: unknown
                quality?: 'compressed' | 'original'
                type: 'chunk' | 'context_image' | 'frame'
              }
            }
            output: File
            outputFormat: 'json'
            status: 206
          }
        | {
            input: { param: { id: unknown } } & {
              query: {
                index?: unknown
                number?: unknown
                quality?: 'compressed' | 'original'
                type: 'chunk' | 'context_image' | 'frame'
              }
            }
            output: {}
            outputFormat: string
            status: 416
          }
    }
  } & {
    '/api/jobs/:id/data/meta': {
      $get: {
        input: { param: { id: unknown } }
        output: DataMetaRead
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { id: unknown } } & { json: PatchedJobDataMetaWriteRequest }
        output: DataMetaRead
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/jobs/:id/dataset/export': {
      $post:
        | {
            input: { param: { id: unknown } } & {
              query: {
                cloud_storage_id?: unknown
                filename?: string
                format: string
                location?: 'cloud_storage' | 'local'
                save_images?: string
              }
            }
            output: RqId
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { id: unknown } } & {
              query: {
                cloud_storage_id?: unknown
                filename?: string
                format: string
                location?: 'cloud_storage' | 'local'
                save_images?: string
              }
            }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { id: unknown } } & {
              query: {
                cloud_storage_id?: unknown
                filename?: string
                format: string
                location?: 'cloud_storage' | 'local'
                save_images?: string
              }
            }
            output: RqId
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/api/jobs/:id/preview': {
      $get:
        | {
            input: { param: { id: unknown } } & { header: { Prefer?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { header: { Prefer?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
    }
  } & {
    '/api/jobs/:id/validation_layout': {
      $get: {
        input: { param: { id: unknown } }
        output: JobValidationLayoutRead
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { id: unknown } } & { json: PatchedJobValidationLayoutWriteRequest }
        output: JobValidationLayoutRead
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/labels': {
      $get: {
        input: {
          query: {
            color?: string
            filter?: string
            job_id?: unknown
            name?: string
            org?: string
            org_id?: unknown
            page?: unknown
            page_size?: unknown
            parent?: string
            parent_id?: unknown
            project_id?: unknown
            search?: string
            sort?: string
            task_id?: unknown
            type?:
              | 'any'
              | 'cuboid'
              | 'ellipse'
              | 'mask'
              | 'points'
              | 'polygon'
              | 'polyline'
              | 'rectangle'
              | 'skeleton'
              | 'interval'
              | 'tag'
          }
        } & { header: { 'X-Organization'?: string } }
        output: PaginatedLabelList
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/labels/:id': {
      $get: { input: { param: { id: unknown } }; output: Label; outputFormat: 'json'; status: 200 }
      $patch: {
        input: { param: { id: unknown } } & { json: PatchedLabelRequest }
        output: Label
        outputFormat: 'json'
        status: 200
      }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/api/lambda/functions': { $get: { input: {}; output: {}; outputFormat: string; status: 200 } }
  } & {
    '/api/lambda/functions/:func_id': {
      $get: {
        input: { param: { func_id: string } }
        output: { [key: string]: unknown }
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { func_id: string } } & { json: OnlineFunctionCallRequest }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/lambda/requests': {
      $get: { input: {}; output: FunctionCall[]; outputFormat: 'json'; status: 200 }
      $post: {
        input: { query: { org?: string; org_id?: unknown } } & {
          header: { 'X-Organization'?: string }
        } & { json: FunctionCallRequest }
        output: FunctionCall
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/lambda/requests/:id': {
      $get: {
        input: { param: { id: string } }
        output: FunctionCall
        outputFormat: 'json'
        status: 200
      }
      $delete: { input: { param: { id: string } }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/api/memberships': {
      $get: {
        input: {
          query: {
            filter?: string
            org?: string
            org_id?: unknown
            page?: unknown
            page_size?: unknown
            role?: 'worker' | 'supervisor' | 'maintainer' | 'owner'
            search?: string
            sort?: string
            user?: string
          }
        } & { header: { 'X-Organization'?: string } }
        output: PaginatedMembershipReadList
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/memberships/:id': {
      $get: {
        input: { param: { id: unknown } }
        output: MembershipRead
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { id: unknown } } & { json: PatchedMembershipWriteRequest }
        output: MembershipRead
        outputFormat: 'json'
        status: 200
      }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/api/organizations': {
      $get: {
        input: {
          query: {
            filter?: string
            name?: string
            owner?: string
            page?: unknown
            page_size?: unknown
            search?: string
            slug?: string
            sort?: string
          }
        }
        output: PaginatedOrganizationReadList
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { json: OrganizationWriteRequest }
        output: OrganizationRead
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/organizations/:id': {
      $get: {
        input: { param: { id: unknown } }
        output: OrganizationRead
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { id: unknown } } & { json: PatchedOrganizationWriteRequest }
        output: OrganizationRead
        outputFormat: 'json'
        status: 200
      }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/api/projects': {
      $get: {
        input: {
          query: {
            assignee?: string
            filter?: string
            name?: string
            org?: string
            org_id?: unknown
            owner?: string
            page?: unknown
            page_size?: unknown
            search?: string
            sort?: string
            status?: 'annotation' | 'validation' | 'completed'
          }
        } & { header: { 'X-Organization'?: string } }
        output: PaginatedProjectReadList
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { query: { org?: string; org_id?: unknown } } & {
          header: { 'X-Organization'?: string }
        } & { json: ProjectWriteRequest }
        output: ProjectRead
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/projects/:id': {
      $get: {
        input: { param: { id: unknown } }
        output: ProjectRead
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { id: unknown } } & { json: PatchedProjectWriteRequest }
        output: ProjectRead
        outputFormat: 'json'
        status: 200
      }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/api/projects/:id/backup/export': {
      $post:
        | {
            input: { param: { id: unknown } } & {
              query: {
                cloud_storage_id?: unknown
                filename?: string
                lightweight?: string
                location?: 'cloud_storage' | 'local'
              }
            }
            output: RqId
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { id: unknown } } & {
              query: {
                cloud_storage_id?: unknown
                filename?: string
                lightweight?: string
                location?: 'cloud_storage' | 'local'
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              query: {
                cloud_storage_id?: unknown
                filename?: string
                lightweight?: string
                location?: 'cloud_storage' | 'local'
              }
            }
            output: RqId
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/api/projects/:id/dataset/': {
      $post:
        | {
            input: { param: { id: unknown } } & {
              query: {
                cloud_storage_id?: unknown
                filename?: string
                format?: string
                location?: 'cloud_storage' | 'local'
              }
            } & { json: DatasetFileRequest } & { form: DatasetFileRequest }
            output: RqId
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { id: unknown } } & {
              query: {
                cloud_storage_id?: unknown
                filename?: string
                format?: string
                location?: 'cloud_storage' | 'local'
              }
            } & { json: DatasetFileRequest } & { form: DatasetFileRequest }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              query: {
                cloud_storage_id?: unknown
                filename?: string
                format?: string
                location?: 'cloud_storage' | 'local'
              }
            } & { json: DatasetFileRequest } & { form: DatasetFileRequest }
            output: {}
            outputFormat: string
            status: 405
          }
    }
  } & {
    '/api/projects/:id/dataset/export': {
      $post:
        | {
            input: { param: { id: unknown } } & {
              query: {
                cloud_storage_id?: unknown
                filename?: string
                format: string
                location?: 'cloud_storage' | 'local'
                save_images?: string
              }
            }
            output: RqId
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { id: unknown } } & {
              query: {
                cloud_storage_id?: unknown
                filename?: string
                format: string
                location?: 'cloud_storage' | 'local'
                save_images?: string
              }
            }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { id: unknown } } & {
              query: {
                cloud_storage_id?: unknown
                filename?: string
                format: string
                location?: 'cloud_storage' | 'local'
                save_images?: string
              }
            }
            output: RqId
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/api/projects/:id/preview': {
      $get:
        | {
            input: { param: { id: unknown } } & { header: { Prefer?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { header: { Prefer?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: unknown } } & { header: { Prefer?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/api/projects/backup/': {
      $post: {
        input: {
          query: {
            cloud_storage_id?: unknown
            filename?: string
            location?: 'cloud_storage' | 'local'
            org?: string
            org_id?: unknown
          }
        } & { header: { 'X-Organization'?: string } } & { json: ProjectFileRequest } & {
          form: ProjectFileRequest
        }
        output: RqId
        outputFormat: 'json'
        status: 202
      }
    }
  } & {
    '/api/quality/conflicts': {
      $get: {
        input: {
          query: {
            filter?: string
            frame?: unknown
            job_id?: unknown
            org?: string
            org_id?: unknown
            page?: unknown
            page_size?: unknown
            project_id?: unknown
            report_id?: unknown
            severity?: 'error'
            sort?: string
            task_id?: unknown
            type?:
              | 'missing_annotation'
              | 'extra_annotation'
              | 'mismatching_label'
              | 'mismatching_direction'
              | 'mismatching_attributes'
              | 'mismatching_groups'
              | 'covered_annotation'
          }
        } & { header: { 'X-Organization'?: string } }
        output: PaginatedAnnotationConflictList
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/quality/reports': {
      $get: {
        input: {
          query: {
            filter?: string
            include_legacy?: string
            job_id?: unknown
            org?: string
            org_id?: unknown
            page?: unknown
            page_size?: unknown
            parent_id?: unknown
            project_id?: unknown
            sort?: string
            target?: 'job' | 'project' | 'task'
            task_id?: unknown
          }
        } & { header: { 'X-Organization'?: string } }
        output: PaginatedQualityReportList
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { query: { rq_id?: string } } & { json: QualityReportCreateRequest }
            output: QualityReport
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { rq_id?: string } } & { json: QualityReportCreateRequest }
            output: RqId
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { query: { rq_id?: string } } & { json: QualityReportCreateRequest }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/api/quality/reports/:id': {
      $get: {
        input: { param: { id: unknown } }
        output: QualityReport
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/quality/reports/:id/confusion': {
      $get: { input: { param: { id: unknown } }; output: File; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/quality/reports/:id/confusion/matrix': {
      $get:
        | {
            input: { param: { id: unknown } } & {
              query: { format?: 'csv' | 'json'; requirement: unknown }
            }
            output: QualityReportConfusionMatrix
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              query: { format?: 'csv' | 'json'; requirement: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              query: { format?: 'csv' | 'json'; requirement: unknown }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/api/quality/reports/:id/data': {
      $get: {
        input: { param: { id: unknown } } & { query: { format?: 'json' } }
        output: File
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/quality/settings': {
      $get: {
        input: {
          query: {
            filter?: string
            inherit?: string
            org?: string
            org_id?: unknown
            page?: unknown
            page_size?: unknown
            parent_type?: 'project' | 'task'
            project_id?: unknown
            sort?: string
            task_id?: unknown
          }
        } & { header: { 'X-Organization'?: string } }
        output: PaginatedQualitySettingsList
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/quality/settings/:id': {
      $get: {
        input: { param: { id: unknown } }
        output: QualitySettings
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { id: unknown } } & { json: QualitySettingsRequest }
        output: QualitySettings
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { id: unknown } } & { json: PatchedQualitySettingsRequest }
        output: QualitySettings
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/quality/settings/requirements': {
      $get: {
        input: {
          query: {
            annotation_type?:
              | 'tag'
              | 'rectangle'
              | 'skeleton'
              | 'skeleton_keypoint'
              | 'points'
              | 'polyline'
              | 'mask'
              | 'polygon'
              | 'ellipse'
            enabled?: string
            filter?: string
            org?: string
            org_id?: unknown
            page?: unknown
            page_size?: unknown
            project_id?: unknown
            settings_id?: unknown
            sort?: string
            task_id?: unknown
          }
        } & { header: { 'X-Organization'?: string } }
        output: PaginatedQualityRequirementListItemList
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { json: QualityRequirementRequest }
        output: QualityRequirement
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/quality/settings/requirements/:id': {
      $get: {
        input: { param: { id: unknown } }
        output: QualityRequirement
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { id: unknown } } & { json: QualityRequirementRequest }
        output: QualityRequirement
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { id: unknown } } & { json: PatchedQualityRequirementRequest }
        output: QualityRequirement
        outputFormat: 'json'
        status: 200
      }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/api/quality/settings/requirements/bulk': {
      $post: {
        input: { json: QualityRequirementBulkCreateRequest }
        output: QualityRequirement[]
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/requests': {
      $get: {
        input: {
          query: {
            action?: string
            filter?: string
            format?: string
            job_id?: unknown
            org?: string
            org_id?: unknown
            page?: unknown
            page_size?: unknown
            project_id?: unknown
            sort?: string
            status?: 'queued' | 'started' | 'failed' | 'finished'
            subresource?: string
            target?: string
            task_id?: unknown
          }
        }
        output: PaginatedRequestList
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/requests/:id': {
      $get: { input: { param: { id: string } }; output: Request; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/requests/:id/cancel': {
      $post: { input: { param: { id: string } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/schema/': {
      $get:
        | {
            input: {
              query: {
                lang?:
                  | 'af'
                  | 'ar'
                  | 'ar-dz'
                  | 'ast'
                  | 'az'
                  | 'be'
                  | 'bg'
                  | 'bn'
                  | 'br'
                  | 'bs'
                  | 'ca'
                  | 'ckb'
                  | 'cs'
                  | 'cy'
                  | 'da'
                  | 'de'
                  | 'dsb'
                  | 'el'
                  | 'en'
                  | 'en-au'
                  | 'en-gb'
                  | 'eo'
                  | 'es'
                  | 'es-ar'
                  | 'es-co'
                  | 'es-mx'
                  | 'es-ni'
                  | 'es-ve'
                  | 'et'
                  | 'eu'
                  | 'fa'
                  | 'fi'
                  | 'fr'
                  | 'fy'
                  | 'ga'
                  | 'gd'
                  | 'gl'
                  | 'he'
                  | 'hi'
                  | 'hr'
                  | 'hsb'
                  | 'hu'
                  | 'hy'
                  | 'ia'
                  | 'id'
                  | 'ig'
                  | 'io'
                  | 'is'
                  | 'it'
                  | 'ja'
                  | 'ka'
                  | 'kab'
                  | 'kk'
                  | 'km'
                  | 'kn'
                  | 'ko'
                  | 'ky'
                  | 'lb'
                  | 'lt'
                  | 'lv'
                  | 'mk'
                  | 'ml'
                  | 'mn'
                  | 'mr'
                  | 'ms'
                  | 'my'
                  | 'nb'
                  | 'ne'
                  | 'nl'
                  | 'nn'
                  | 'os'
                  | 'pa'
                  | 'pl'
                  | 'pt'
                  | 'pt-br'
                  | 'ro'
                  | 'ru'
                  | 'sk'
                  | 'sl'
                  | 'sq'
                  | 'sr'
                  | 'sr-latn'
                  | 'sv'
                  | 'sw'
                  | 'ta'
                  | 'te'
                  | 'tg'
                  | 'th'
                  | 'tk'
                  | 'tr'
                  | 'tt'
                  | 'udm'
                  | 'ug'
                  | 'uk'
                  | 'ur'
                  | 'uz'
                  | 'vi'
                  | 'zh-hans'
                  | 'zh-hant'
                scheme?: 'json' | 'yaml'
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              query: {
                lang?:
                  | 'af'
                  | 'ar'
                  | 'ar-dz'
                  | 'ast'
                  | 'az'
                  | 'be'
                  | 'bg'
                  | 'bn'
                  | 'br'
                  | 'bs'
                  | 'ca'
                  | 'ckb'
                  | 'cs'
                  | 'cy'
                  | 'da'
                  | 'de'
                  | 'dsb'
                  | 'el'
                  | 'en'
                  | 'en-au'
                  | 'en-gb'
                  | 'eo'
                  | 'es'
                  | 'es-ar'
                  | 'es-co'
                  | 'es-mx'
                  | 'es-ni'
                  | 'es-ve'
                  | 'et'
                  | 'eu'
                  | 'fa'
                  | 'fi'
                  | 'fr'
                  | 'fy'
                  | 'ga'
                  | 'gd'
                  | 'gl'
                  | 'he'
                  | 'hi'
                  | 'hr'
                  | 'hsb'
                  | 'hu'
                  | 'hy'
                  | 'ia'
                  | 'id'
                  | 'ig'
                  | 'io'
                  | 'is'
                  | 'it'
                  | 'ja'
                  | 'ka'
                  | 'kab'
                  | 'kk'
                  | 'km'
                  | 'kn'
                  | 'ko'
                  | 'ky'
                  | 'lb'
                  | 'lt'
                  | 'lv'
                  | 'mk'
                  | 'ml'
                  | 'mn'
                  | 'mr'
                  | 'ms'
                  | 'my'
                  | 'nb'
                  | 'ne'
                  | 'nl'
                  | 'nn'
                  | 'os'
                  | 'pa'
                  | 'pl'
                  | 'pt'
                  | 'pt-br'
                  | 'ro'
                  | 'ru'
                  | 'sk'
                  | 'sl'
                  | 'sq'
                  | 'sr'
                  | 'sr-latn'
                  | 'sv'
                  | 'sw'
                  | 'ta'
                  | 'te'
                  | 'tg'
                  | 'th'
                  | 'tk'
                  | 'tr'
                  | 'tt'
                  | 'udm'
                  | 'ug'
                  | 'uk'
                  | 'ur'
                  | 'uz'
                  | 'vi'
                  | 'zh-hans'
                  | 'zh-hant'
                scheme?: 'json' | 'yaml'
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/server/about': { $get: { input: {}; output: About; outputFormat: 'json'; status: 200 } }
  } & {
    '/api/server/annotation/formats': {
      $get: { input: {}; output: DatasetFormats; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/server/plugins': {
      $get: { input: {}; output: Plugins; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/server/share': {
      $get: {
        input: { query: { directory?: string; search?: string } }
        output: FileInfo[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/tasks': {
      $get: {
        input: {
          query: {
            assignee?: string
            dimension?: '1d' | '2d' | '3d'
            filter?: string
            media_type?: 'image' | 'point_cloud' | 'audio'
            mode?: 'annotation' | 'interpolation'
            name?: string
            org?: string
            org_id?: unknown
            owner?: string
            page?: unknown
            page_size?: unknown
            project_id?: unknown
            project_name?: string
            search?: string
            sort?: string
            status?: 'annotation' | 'validation' | 'completed'
            subset?: string
            tracker_link?: string
            validation_mode?: 'gt' | 'gt_pool'
          }
        } & { header: { 'X-Organization'?: string } }
        output: PaginatedTaskReadList
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { query: { org?: string; org_id?: unknown } } & {
          header: { 'X-Organization'?: string }
        } & { json: TaskWriteRequest }
        output: TaskRead
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/tasks/:id': {
      $get: {
        input: { param: { id: unknown } }
        output: TaskRead
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { id: unknown } } & { json: PatchedTaskWriteRequest }
        output: TaskRead
        outputFormat: 'json'
        status: 200
      }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/api/tasks/:id/annotations/': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: LabeledData
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 410 }
      $post:
        | {
            input: { param: { id: unknown } } & {
              query: {
                cloud_storage_id?: unknown
                filename?: string
                format?: string
                import_mode?: 'append' | 'replace'
                location?: 'cloud_storage' | 'local'
                use_default_location?: string
              }
            } & { json: AnnotationFileRequest } & { form: AnnotationFileRequest }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { id: unknown } } & {
              query: {
                cloud_storage_id?: unknown
                filename?: string
                format?: string
                import_mode?: 'append' | 'replace'
                location?: 'cloud_storage' | 'local'
                use_default_location?: string
              }
            } & { json: AnnotationFileRequest } & { form: AnnotationFileRequest }
            output: RqId
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { id: unknown } } & {
              query: {
                cloud_storage_id?: unknown
                filename?: string
                format?: string
                import_mode?: 'append' | 'replace'
                location?: 'cloud_storage' | 'local'
                use_default_location?: string
              }
            } & { json: AnnotationFileRequest } & { form: AnnotationFileRequest }
            output: {}
            outputFormat: string
            status: 405
          }
      $put: {
        input: { param: { id: unknown } } & { json: LabeledDataRequest } & {
          form: LabeledDataRequest
        }
        output: {}
        outputFormat: string
        status: 200
      }
      $patch: {
        input: { param: { id: unknown } } & {
          query: { action: 'create' | 'delete' | 'update' }
        } & { json: PatchedLabeledDataRequest } & { form: PatchedLabeledDataRequest }
        output: LabeledData
        outputFormat: 'json'
        status: 200
      }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/api/tasks/:id/backup/export': {
      $post:
        | {
            input: { param: { id: unknown } } & {
              query: {
                cloud_storage_id?: unknown
                filename?: string
                lightweight?: string
                location?: 'cloud_storage' | 'local'
              }
            }
            output: RqId
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { id: unknown } } & {
              query: {
                cloud_storage_id?: unknown
                filename?: string
                lightweight?: string
                location?: 'cloud_storage' | 'local'
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              query: {
                cloud_storage_id?: unknown
                filename?: string
                lightweight?: string
                location?: 'cloud_storage' | 'local'
              }
            }
            output: RqId
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/api/tasks/:id/data/': {
      $get:
        | {
            input: { param: { id: unknown } } & {
              query: {
                number?: unknown
                quality?: 'compressed' | 'original'
                type: 'chunk' | 'context_image' | 'frame'
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              query: {
                number?: unknown
                quality?: 'compressed' | 'original'
                type: 'chunk' | 'context_image' | 'frame'
              }
            }
            output: {}
            outputFormat: string
            status: 206
          }
        | {
            input: { param: { id: unknown } } & {
              query: {
                number?: unknown
                quality?: 'compressed' | 'original'
                type: 'chunk' | 'context_image' | 'frame'
              }
            }
            output: {}
            outputFormat: string
            status: 416
          }
      $post: {
        input: { param: { id: unknown } } & {
          header: { 'Upload-Finish'?: string; 'Upload-Multiple'?: string; 'Upload-Start'?: string }
        } & { json: DataRequest } & { form: DataRequest }
        output: DataResponse
        outputFormat: 'json'
        status: 202
      }
    }
  } & {
    '/api/tasks/:id/data/meta': {
      $get: {
        input: { param: { id: unknown } }
        output: DataMetaRead
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { id: unknown } } & { json: PatchedDataMetaWriteRequest }
        output: DataMetaRead
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/tasks/:id/dataset/export': {
      $post:
        | {
            input: { param: { id: unknown } } & {
              query: {
                cloud_storage_id?: unknown
                filename?: string
                format: string
                location?: 'cloud_storage' | 'local'
                save_images?: string
              }
            }
            output: RqId
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { id: unknown } } & {
              query: {
                cloud_storage_id?: unknown
                filename?: string
                format: string
                location?: 'cloud_storage' | 'local'
                save_images?: string
              }
            }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { id: unknown } } & {
              query: {
                cloud_storage_id?: unknown
                filename?: string
                format: string
                location?: 'cloud_storage' | 'local'
                save_images?: string
              }
            }
            output: RqId
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/api/tasks/:id/preview': {
      $get:
        | {
            input: { param: { id: unknown } } & { header: { Prefer?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { header: { Prefer?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: unknown } } & { header: { Prefer?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/api/tasks/:id/status': {
      $get: {
        input: { param: { id: unknown } }
        output: RqStatus
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/tasks/:id/validation_layout': {
      $get: {
        input: { param: { id: unknown } }
        output: TaskValidationLayoutRead
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { id: unknown } } & { json: PatchedTaskValidationLayoutWriteRequest }
        output: TaskValidationLayoutRead
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/tasks/backup/': {
      $post: {
        input: {
          query: {
            cloud_storage_id?: unknown
            filename?: string
            location?: 'cloud_storage' | 'local'
            org?: string
            org_id?: unknown
          }
        } & { header: { 'X-Organization'?: string } } & { json: TaskFileRequest } & {
          form: TaskFileRequest
        }
        output: RqId
        outputFormat: 'json'
        status: 202
      }
    }
  } & {
    '/api/users': {
      $get: {
        input: {
          query: {
            filter?: string
            first_name?: string
            is_active?: string
            last_name?: string
            org?: string
            org_id?: unknown
            page?: unknown
            page_size?: unknown
            search?: string
            sort?: string
            username?: string
          }
        } & { header: { 'X-Organization'?: string } }
        output: PaginatedMetaUserList
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/users/:id': {
      $get: {
        input: { param: { id: unknown } } & { query: { org?: string; org_id?: unknown } } & {
          header: { 'X-Organization'?: string }
        }
        output: MetaUser
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { id: unknown } } & { json: PatchedUserRequest }
        output: MetaUser
        outputFormat: 'json'
        status: 200
      }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/api/users/self': { $get: { input: {}; output: MetaUser; outputFormat: 'json'; status: 200 } }
  } & {
    '/api/webhooks': {
      $get: {
        input: {
          query: {
            filter?: string
            org?: string
            org_id?: unknown
            owner?: string
            page?: unknown
            page_size?: unknown
            project_id?: unknown
            search?: string
            sort?: string
            target_url?: string
            type?: 'organization' | 'project' | 'server'
          }
        } & { header: { 'X-Organization'?: string } }
        output: PaginatedWebhookReadList
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { query: { org?: string; org_id?: unknown } } & {
          header: { 'X-Organization'?: string }
        } & { json: WebhookWriteRequest }
        output: WebhookRead
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/webhooks/:id': {
      $get: {
        input: { param: { id: unknown } }
        output: WebhookRead
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { id: unknown } } & { json: WebhookWriteRequest }
        output: WebhookRead
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { id: unknown } } & { json: PatchedWebhookWriteRequest }
        output: WebhookRead
        outputFormat: 'json'
        status: 200
      }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/api/webhooks/:id/deliveries': {
      $get: {
        input: { param: { id: unknown } } & { query: { page?: unknown; page_size?: unknown } }
        output: PaginatedWebhookDeliveryReadList
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/webhooks/:id/deliveries/:delivery_id': {
      $get: {
        input: { param: { delivery_id: string; id: unknown } }
        output: WebhookDeliveryRead
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/webhooks/:id/deliveries/:delivery_id/redelivery': {
      $post: {
        input: { param: { delivery_id: string; id: unknown } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/webhooks/:id/ping': {
      $post: {
        input: { param: { id: unknown } }
        output: WebhookDeliveryRead
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/webhooks/events': {
      $get: {
        input: { query: { type?: 'all' | 'organization' | 'project' | 'server' } }
        output: Events
        outputFormat: 'json'
        status: 200
      }
    }
  },
  '/'
>
export default routes
