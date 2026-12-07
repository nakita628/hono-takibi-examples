type AppPostLoginBody = { user: string; password: string }
type ValidationError = {
  loc: (string | number)[]
  msg: string
  type: string
  input?: any
  ctx?: { [key: string]: unknown }
}
type HTTPValidationError = { detail?: ValidationError[] }
type AppPostUsersBody = { username: string; password: string; role?: string | null }
type AppPutPasswordBody = { password: string; old_password?: string | null }
type AppPutRoleBody = { role: string }
type CameraSetBody = { value: string }
type ToolExecuteRequest = { tool_name: string; arguments: { [key: string]: unknown } }
type ChatMessage = {
  role: string
  content?: any | null
  tool_call_id?: string | null
  name?: string | null
  tool_calls?: { [key: string]: unknown }[] | null
}
type ChatCompletionRequest = {
  messages: ChatMessage[]
  max_tool_iterations?: number
  stream?: boolean
  enable_thinking?: boolean | null
  tool_decisions?: { [key: string]: 'approve' | 'reject' }
}
type VLMMonitorRequest = {
  camera: string
  condition: string
  max_duration_minutes?: number
  labels?: string[]
  zones?: string[]
}
type FacesResponse = { [key: string]: string[] }
type GenericResponse = { success: boolean; message: string }
type BodyRegisterFaceFacesNameRegisterPost = { file: File }
type BodyRecognizeFaceFacesRecognizePost = { file: File }
type FaceRecognitionResponse = {
  success: boolean
  score?: number | null
  face_name?: string | null
}
type DeleteFaceImagesBody = { ids: string[] }
type RenameFaceBody = { new_name: string }
type AudioTranscriptionBody = { event_id: string }
type GenerateStateExamplesBody = { model_name: string; cameras: { [key: string]: unknown[] } }
type GenerateObjectExamplesBody = { model_name: string; label: string }
type SeverityEnum = 'alert' | 'detection'
type ReviewSegmentResponse = {
  id: string
  camera: string
  start_time: string
  end_time: string
  has_been_reviewed: boolean
  severity: SeverityEnum
  thumb_path: string
  data: any
}
type Last24HoursReview = {
  reviewed_alert: number
  reviewed_detection: number
  total_alert: number
  total_detection: number
}
type DayReview = {
  day: string
  reviewed_alert: number
  reviewed_detection: number
  total_alert: number
  total_detection: number
}
type ReviewSummaryResponse = { last24Hours: Last24HoursReview; root: { [key: string]: DayReview } }
type ReviewModifyMultipleBody = { ids: string[]; reviewed?: boolean }
type ReviewActivityMotionResponse = { start_time: number; motion: number; camera: string }
type GenAIProviderEnum = 'openai' | 'azure_openai' | 'gemini' | 'ollama' | 'llamacpp'
type GenAIProbeBody = {
  provider: GenAIProviderEnum
  name?: string | null
  api_key?: string | null
  base_url?: string | null
  provider_options?: { [key: string]: unknown }
}
type AppConfigSetBody = {
  requires_restart?: number
  update_topic?: string | null
  config_data?: { [key: string]: unknown } | null
  skip_save?: boolean
  replace_paths?: string[]
}
type MediaSyncBody = {
  dry_run?: boolean
  media_types?: string[]
  force?: boolean
  verbose?: boolean
}
type PreviewModel = { camera: string; src: string; type: string; start: number; end: number }
type ExportModel = {
  id: string
  camera: string
  name: string
  date: number
  video_path: string
  thumb_path: string
  in_progress: boolean
  export_case_id?: string | null
}
type ExportCaseModel = {
  id: string
  name: string
  description?: string | null
  created_at: number
  updated_at: number
}
type ExportCaseCreateBody = { name: string; description?: string | null }
type ExportCaseUpdateBody = { name?: string | null; description?: string | null }
type ExportJobModel = {
  id: string
  job_type: string
  status: string
  camera: string
  name?: string | null
  export_case_id?: string | null
  request_start_time: number
  request_end_time: number
  start_time?: number | null
  end_time?: number | null
  error_message?: string | null
  results?: { [key: string]: unknown } | null
  current_step?: string
  progress_percent?: number
}
type BatchExportItem = {
  camera: string
  start_time: number
  end_time: number
  image_path?: string | null
  friendly_name?: string | null
  client_item_id?: string | null
}
type ExportStreamEnum = 'auto' | 'main' | 'sub'
type BatchExportBody = {
  items: BatchExportItem[]
  export_case_id?: string | null
  new_case_name?: string | null
  new_case_description?: string | null
  stream?: ExportStreamEnum
}
type BatchExportResultModel = {
  camera: string
  export_id?: string | null
  success: boolean
  status?: string | null
  error?: string | null
  item_index?: number | null
  client_item_id?: string | null
}
type BatchExportResponse = {
  export_case_id?: string | null
  export_ids: string[]
  results: BatchExportResultModel[]
}
type PlaybackSourceEnum = 'recordings' | 'preview'
type ChaptersEnum = 'none' | 'recording_segments' | 'review_items'
type ExportRecordingsBody = {
  source?: PlaybackSourceEnum
  name?: string | null
  image_path?: string
  export_case_id?: string | null
  chapters?: ChaptersEnum | null
  stream?: ExportStreamEnum
}
type StartExportResponse = {
  success: boolean
  message: string
  export_id?: string | null
  status?: string | null
}
type ExportRenameBody = { name: string }
type ExportRecordingsCustomBody = {
  source?: PlaybackSourceEnum
  name?: string
  image_path?: string
  export_case_id?: string | null
  ffmpeg_input_args?: string | null
  ffmpeg_output_args?: string | null
  cpu_fallback?: boolean
}
type ExportBulkDeleteBody = { ids: string[] }
type ExportBulkReassignBody = { ids: string[]; export_case_id?: string | null }
type HardwareUnit = { device: string; label: string }
type DetectionHardware = {
  key: string
  detector: string
  name: string
  units: HardwareUnit[]
  count: number
  unlimited: boolean
}
type HwaccelFamily = { key: string; presets: { [key: string]: string } }
type HwaccelRecommendation = { recommended: string; available?: HwaccelFamily[] }
type NoticeIdBody = { id: string }
type EventResponse = {
  id: string
  label: string
  sub_label: string | null
  camera: string
  start_time: number
  end_time: number | null
  false_positive: boolean | null
  zones: string[]
  thumbnail: string | null
  has_clip: boolean
  has_snapshot: boolean
  plus_id: string | null
  model_hash: string | null
  detector_type: string | null
  model_type: string | null
  data: { [key: string]: unknown }
}
type SubmitPlusBody = { include_annotation?: number }
type EventUploadPlusResponse = { success: boolean; plus_id: string }
type EventsSubLabelBody = {
  subLabel: string
  subLabelScore?: number | null
  camera?: string | null
}
type EventsLPRBody = { recognizedLicensePlate: string; recognizedLicensePlateScore?: number | null }
type EventsAttributesBody = { attributes?: string[] }
type EventsDescriptionBody = { description: string | null }
type EventsDeleteBody = { event_ids: string[] }
type EventMultiDeleteResponse = {
  success: boolean
  deleted_events: string[]
  not_found_events: string[]
}
type EventsCreateBody = {
  sub_label?: string | null
  score?: number | null
  duration?: number | null
  include_recording?: boolean | null
  draw?: { [key: string]: unknown } | null
  pre_capture?: number | null
}
type EventCreateResponse = { success: boolean; message: string; event_id: string }
type EventsEndBody = { end_time?: number | null }
type TriggerType = 'thumbnail' | 'description'
type TriggerEmbeddingBody = { type: TriggerType; data: string; threshold?: number }
type Extension = 'webp' | 'png' | 'jpg' | 'jpeg'
type VodStreamPreference = 'main' | 'sub'
type MotionSearchRequest = {
  start_time: number
  end_time: number
  polygon_points: number[][]
  threshold?: number
  min_area?: number
  parallel?: boolean
  max_results?: number
}
type MotionSearchStartResponse = { success: boolean; message: string; job_id: string }
type MotionSearchResult = { timestamp: number; change_percentage: number }
type MotionSearchMetricsResponse = {
  segments_scanned?: number
  segments_processed?: number
  metadata_inactive_segments?: number
  heatmap_roi_skip_segments?: number
  fallback_full_range_segments?: number
  frames_decoded?: number
  wall_time_seconds?: number
  segments_with_errors?: number
}
type MotionSearchStatusResponse = {
  success: boolean
  message: string
  status: string
  results?: MotionSearchResult[] | null
  total_frames_processed?: number | null
  error_message?: string | null
  metrics?: MotionSearchMetricsResponse | null
  scanning_timestamp?: number | null
  progress?: number | null
}
type DebugReplayStartBody = { camera: string; start_time: number; end_time: number }
type DebugReplayStartResponse = { success: boolean; replay_camera: string; job_id: string }
type DebugReplayStartFromExportBody = { export_id: string }
type DebugReplayStatusResponse = {
  active: boolean
  replay_camera?: string | null
  source_camera?: string | null
  start_time?: number | null
  end_time?: number | null
  live_ready?: boolean
}
type DebugReplayStopResponse = { success: boolean }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/analytics/preview': { $get: { input: {}; output: any; outputFormat: 'json'; status: 200 } }
  } & {
    '/auth/first_time_login': {
      $get: { input: {}; output: any; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/auth': {
      $get:
        | { input: {}; output: any; outputFormat: 'json'; status: 202 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
    }
  } & { '/profile': { $get: { input: {}; output: any; outputFormat: 'json'; status: 200 } } } & {
    '/logout': { $get: { input: {}; output: any; outputFormat: 'json'; status: 200 } }
  } & {
    '/login': {
      $post:
        | { input: { json: AppPostLoginBody }; output: any; outputFormat: 'json'; status: 200 }
        | {
            input: { json: AppPostLoginBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/users': {
      $get: { input: {}; output: any; outputFormat: 'json'; status: 200 }
      $post:
        | { input: { json: AppPostUsersBody }; output: any; outputFormat: 'json'; status: 200 }
        | {
            input: { json: AppPostUsersBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/users/:username': {
      $delete:
        | { input: { param: { username: string } }; output: any; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { username: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/users/:username/password': {
      $put:
        | {
            input: { param: { username: string } } & { json: AppPutPasswordBody }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string } } & { json: AppPutPasswordBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/users/:username/role': {
      $put:
        | {
            input: { param: { username: string } } & { json: AppPutRoleBody }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string } } & { json: AppPutRoleBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/go2rtc/streams': { $get: { input: {}; output: any; outputFormat: 'json'; status: 200 } }
  } & {
    '/go2rtc/streams/:stream_name': {
      $get:
        | {
            input: { param: { stream_name: unknown } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { stream_name: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $put:
        | {
            input: { param: { stream_name: string } } & { query: { src?: string } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { stream_name: string } } & { query: { src?: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { stream_name: string } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { stream_name: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/go2rtc/streams/:stream_name/bitrate': {
      $get:
        | {
            input: { param: { stream_name: string } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { stream_name: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/ffprobe': {
      $get:
        | {
            input: { query: { paths?: string; detailed?: string } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { paths?: string; detailed?: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/keyframe_analysis': {
      $get:
        | { input: { query: { camera?: string } }; output: any; outputFormat: 'json'; status: 200 }
        | {
            input: { query: { camera?: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/ffprobe/snapshot': {
      $get:
        | {
            input: { query: { url?: string; timeout?: unknown } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { url?: string; timeout?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/reolink/detect': {
      $get:
        | {
            input: { query: { host?: string; username?: string; password?: string } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { host?: string; username?: string; password?: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/onvif/probe': {
      $get:
        | {
            input: {
              query: {
                host?: string
                port?: unknown
                username?: string
                password?: string
                test?: string
                auth_type?: string
              }
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                host?: string
                port?: unknown
                username?: string
                password?: string
                test?: string
                auth_type?: string
              }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/cameras/:camera_name': {
      $delete:
        | {
            input: { param: { camera_name: string } } & { query: { delete_exports?: string } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { camera_name: string } } & { query: { delete_exports?: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/camera/:camera_name/set/:feature/:sub_command': {
      $put:
        | {
            input: { param: { camera_name: string; feature: string; sub_command: unknown } } & {
              json: CameraSetBody
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { camera_name: string; feature: string; sub_command: unknown } } & {
              json: CameraSetBody
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/camera/:camera_name/set/:feature': {
      $put:
        | {
            input: { param: { camera_name: string; feature: string } } & {
              query: { sub_command?: unknown }
            } & { json: CameraSetBody }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { camera_name: string; feature: string } } & {
              query: { sub_command?: unknown }
            } & { json: CameraSetBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & { '/chat/tools': { $get: { input: {}; output: any; outputFormat: 'json'; status: 200 } } } & {
    '/chat/execute': {
      $post:
        | { input: { json: ToolExecuteRequest }; output: any; outputFormat: 'json'; status: 200 }
        | {
            input: { json: ToolExecuteRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/chat/completion': {
      $post:
        | { input: { json: ChatCompletionRequest }; output: any; outputFormat: 'json'; status: 200 }
        | {
            input: { json: ChatCompletionRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/vlm/monitor': {
      $post:
        | { input: { json: VLMMonitorRequest }; output: any; outputFormat: 'json'; status: 200 }
        | {
            input: { json: VLMMonitorRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get: { input: {}; output: any; outputFormat: 'json'; status: 200 }
      $delete: { input: {}; output: any; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/faces': { $get: { input: {}; output: FacesResponse; outputFormat: 'json'; status: 200 } }
  } & {
    '/faces/reprocess': {
      $post:
        | {
            input: { json: { [key: string]: unknown } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { [key: string]: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/faces/train/:name/classify': {
      $post:
        | {
            input: { param: { name: string } } & { json: { [key: string]: unknown } }
            output: GenericResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & { json: { [key: string]: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/faces/:name/create': {
      $post:
        | {
            input: { param: { name: string } }
            output: GenericResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/faces/:name/register': {
      $post:
        | {
            input: { param: { name: string } } & { form: BodyRegisterFaceFacesNameRegisterPost }
            output: GenericResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & { form: BodyRegisterFaceFacesNameRegisterPost }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/faces/recognize': {
      $post:
        | {
            input: { form: BodyRecognizeFaceFacesRecognizePost }
            output: FaceRecognitionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { form: BodyRecognizeFaceFacesRecognizePost }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/faces/:name/reclassify': {
      $post:
        | {
            input: { param: { name: string } } & { json: { [key: string]: unknown } }
            output: GenericResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & { json: { [key: string]: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/faces/:name/delete': {
      $post:
        | {
            input: { param: { name: string } } & { json: DeleteFaceImagesBody }
            output: GenericResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & { json: DeleteFaceImagesBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/faces/:old_name/rename': {
      $put:
        | {
            input: { param: { old_name: string } } & { json: RenameFaceBody }
            output: GenericResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { old_name: string } } & { json: RenameFaceBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/lpr/reprocess': {
      $put:
        | { input: { query: { event_id: string } }; output: any; outputFormat: 'json'; status: 200 }
        | {
            input: { query: { event_id: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/reindex': { $put: { input: {}; output: GenericResponse; outputFormat: 'json'; status: 200 } }
  } & {
    '/audio/transcribe': {
      $put:
        | {
            input: { json: AudioTranscriptionBody }
            output: GenericResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: AudioTranscriptionBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/classification/:name/dataset': {
      $get:
        | { input: { param: { name: string } }; output: any; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { name: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/classification/attributes': {
      $get:
        | {
            input: { query: { object_type?: string; group_by_model?: string } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { object_type?: string; group_by_model?: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/classification/:name/train': {
      $get:
        | { input: { param: { name: string } }; output: any; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { name: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { param: { name: string } }
            output: GenericResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/classification/:name/dataset/:category/delete': {
      $post:
        | {
            input: { param: { name: string; category: string } } & {
              json: { [key: string]: unknown }
            }
            output: GenericResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string; category: string } } & {
              json: { [key: string]: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/classification/:name/dataset/:category/reclassify': {
      $post:
        | {
            input: { param: { name: string; category: string } } & {
              json: { [key: string]: unknown }
            }
            output: GenericResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string; category: string } } & {
              json: { [key: string]: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/classification/:name/dataset/:old_category/rename': {
      $put:
        | {
            input: { param: { name: string; old_category: string } } & {
              json: { [key: string]: unknown }
            }
            output: GenericResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string; old_category: string } } & {
              json: { [key: string]: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/classification/:name/dataset/categorize': {
      $post:
        | {
            input: { param: { name: string } } & { json: { [key: string]: unknown } }
            output: GenericResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & { json: { [key: string]: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/classification/:name/dataset/:category/create': {
      $post:
        | {
            input: { param: { name: string; category: string } }
            output: GenericResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string; category: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/classification/:name/train/delete': {
      $post:
        | {
            input: { param: { name: string } } & { json: { [key: string]: unknown } }
            output: GenericResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & { json: { [key: string]: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/classification/generate_examples/state': {
      $post:
        | {
            input: { json: GenerateStateExamplesBody }
            output: GenericResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: GenerateStateExamplesBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/classification/generate_examples/object': {
      $post:
        | {
            input: { json: GenerateObjectExamplesBody }
            output: GenericResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: GenerateObjectExamplesBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/classification/:name': {
      $delete:
        | {
            input: { param: { name: string } }
            output: GenericResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/review': {
      $get:
        | {
            input: {
              query: {
                cameras?: string
                labels?: string
                zones?: string
                reviewed?: unknown
                limit?: unknown
                severity?: SeverityEnum
                before?: unknown
                after?: unknown
                sort?: string
              }
            }
            output: ReviewSegmentResponse[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                cameras?: string
                labels?: string
                zones?: string
                reviewed?: unknown
                limit?: unknown
                severity?: SeverityEnum
                before?: unknown
                after?: unknown
                sort?: string
              }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/review_ids': {
      $get:
        | {
            input: { query: { ids: string } }
            output: ReviewSegmentResponse[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { ids: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/review/summary': {
      $get:
        | {
            input: {
              query: { cameras?: string; labels?: string; zones?: string; timezone?: string }
            }
            output: ReviewSummaryResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { cameras?: string; labels?: string; zones?: string; timezone?: string }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/reviews/viewed': {
      $post:
        | {
            input: { json: ReviewModifyMultipleBody }
            output: GenericResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: ReviewModifyMultipleBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/reviews/delete': {
      $post:
        | {
            input: { json: ReviewModifyMultipleBody }
            output: GenericResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: ReviewModifyMultipleBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/review/activity/motion': {
      $get:
        | {
            input: {
              query: { cameras?: string; before?: unknown; after?: unknown; scale?: unknown }
            }
            output: ReviewActivityMotionResponse[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { cameras?: string; before?: unknown; after?: unknown; scale?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/review/event/:event_id': {
      $get:
        | {
            input: { param: { event_id: string } }
            output: ReviewSegmentResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { event_id: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/review/:review_id': {
      $get:
        | {
            input: { param: { review_id: string } }
            output: ReviewSegmentResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { review_id: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/review/:review_id/regenerate_description': {
      $put:
        | {
            input: { param: { review_id: string } }
            output: GenericResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { review_id: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/review/:review_id/viewed': {
      $delete:
        | {
            input: { param: { review_id: string } }
            output: GenericResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { review_id: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/review/summarize/start/:start_ts/end/:end_ts': {
      $post:
        | {
            input: { param: { start_ts: unknown; end_ts: unknown } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { start_ts: unknown; end_ts: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & { '/': { $get: { input: {}; output: string; outputFormat: 'text'; status: 200 } } } & {
    '/config/schema.json': { $get: { input: {}; output: any; outputFormat: 'json'; status: 200 } }
  } & { '/version': { $get: { input: {}; output: string; outputFormat: 'text'; status: 200 } } } & {
    '/stats': { $get: { input: {}; output: any; outputFormat: 'json'; status: 200 } }
  } & {
    '/stats/history': {
      $get:
        | { input: { query: { keys?: string } }; output: any; outputFormat: 'json'; status: 200 }
        | {
            input: { query: { keys?: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & { '/metrics': { $get: { input: {}; output: any; outputFormat: 'json'; status: 200 } } } & {
    '/genai/models': { $get: { input: {}; output: any; outputFormat: 'json'; status: 200 } }
  } & {
    '/genai/roles': { $get: { input: {}; output: any; outputFormat: 'json'; status: 200 } }
  } & {
    '/genai/probe': {
      $post:
        | { input: { json: GenAIProbeBody }; output: any; outputFormat: 'json'; status: 200 }
        | {
            input: { json: GenAIProbeBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & { '/config': { $get: { input: {}; output: any; outputFormat: 'json'; status: 200 } } } & {
    '/profiles': { $get: { input: {}; output: any; outputFormat: 'json'; status: 200 } }
  } & {
    '/profile/active': { $get: { input: {}; output: any; outputFormat: 'json'; status: 200 } }
  } & {
    '/ffmpeg/presets': { $get: { input: {}; output: any; outputFormat: 'json'; status: 200 } }
  } & {
    '/config/raw_paths': { $get: { input: {}; output: any; outputFormat: 'json'; status: 200 } }
  } & { '/config/raw': { $get: { input: {}; output: any; outputFormat: 'json'; status: 200 } } } & {
    '/config/save': {
      $post:
        | {
            input: { query: { save_option: string } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { save_option: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/config/set': {
      $put:
        | { input: { json: AppConfigSetBody }; output: any; outputFormat: 'json'; status: 200 }
        | {
            input: { json: AppConfigSetBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & { '/vainfo': { $get: { input: {}; output: any; outputFormat: 'json'; status: 200 } } } & {
    '/nvinfo': { $get: { input: {}; output: any; outputFormat: 'json'; status: 200 } }
  } & {
    '/logs/:service': {
      $get:
        | {
            input: { param: { service: 'frigate' | 'nginx' | 'go2rtc' } } & {
              query: { download?: unknown; stream?: unknown; start?: unknown; end?: unknown }
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { service: 'frigate' | 'nginx' | 'go2rtc' } } & {
              query: { download?: unknown; stream?: unknown; start?: unknown; end?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & { '/restart': { $post: { input: {}; output: any; outputFormat: 'json'; status: 200 } } } & {
    '/media/sync': {
      $post:
        | { input: { json: MediaSyncBody }; output: any; outputFormat: 'json'; status: 200 }
        | {
            input: { json: MediaSyncBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/media/sync/current': { $get: { input: {}; output: any; outputFormat: 'json'; status: 200 } }
  } & {
    '/media/sync/status/:job_id': {
      $get:
        | { input: { param: { job_id: string } }; output: any; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { job_id: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/labels': {
      $get:
        | { input: { query: { camera?: string } }; output: any; outputFormat: 'json'; status: 200 }
        | {
            input: { query: { camera?: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/sub_labels': {
      $get:
        | {
            input: { query: { split_joined?: unknown } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { split_joined?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/categorized_object_names': {
      $get:
        | {
            input: { query: { object_type?: unknown } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { object_type?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/audio_labels': { $get: { input: {}; output: any; outputFormat: 'json'; status: 200 } }
  } & {
    '/plus/models': {
      $get:
        | {
            input: { query: { filterByCurrentModelDetector?: string } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { filterByCurrentModelDetector?: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/plus/validate': { $post: { input: {}; output: any; outputFormat: 'json'; status: 200 } }
  } & {
    '/recognized_license_plates': {
      $get:
        | {
            input: { query: { split_joined?: unknown } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { split_joined?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/timeline': {
      $get:
        | {
            input: { query: { camera?: string; limit?: unknown; source_id?: unknown } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { camera?: string; limit?: unknown; source_id?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/timeline/hourly': {
      $get:
        | {
            input: {
              query: {
                cameras?: unknown
                labels?: unknown
                after?: unknown
                before?: unknown
                limit?: unknown
                timezone?: unknown
              }
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                cameras?: unknown
                labels?: unknown
                after?: unknown
                before?: unknown
                limit?: unknown
                timezone?: unknown
              }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/preview/:camera_name/start/:start_ts/end/:end_ts': {
      $get:
        | {
            input: { param: { camera_name: string; start_ts: unknown; end_ts: unknown } }
            output: PreviewModel[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { camera_name: string; start_ts: unknown; end_ts: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/preview/:year_month/:day/:hour/:camera_name/:tz_name': {
      $get:
        | {
            input: {
              param: {
                year_month: string
                day: unknown
                hour: unknown
                camera_name: string
                tz_name: string
              }
            }
            output: PreviewModel[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                year_month: string
                day: unknown
                hour: unknown
                camera_name: string
                tz_name: string
              }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/preview/:camera_name/start/:start_ts/end/:end_ts/frames': {
      $get:
        | {
            input: { param: { camera_name: unknown; start_ts: unknown; end_ts: unknown } }
            output: string[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { camera_name: unknown; start_ts: unknown; end_ts: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/notifications/pubkey': { $get: { input: {}; output: any; outputFormat: 'json'; status: 200 } }
  } & {
    '/notifications/register': {
      $post:
        | {
            input: { json: { [key: string]: unknown } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { [key: string]: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/exports': {
      $get:
        | {
            input: {
              query: {
                export_case_id?: unknown
                cameras?: unknown
                start_date?: unknown
                end_date?: unknown
              }
            }
            output: ExportModel[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                export_case_id?: unknown
                cameras?: unknown
                start_date?: unknown
                end_date?: unknown
              }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/cases': {
      $get: { input: {}; output: ExportCaseModel[]; outputFormat: 'json'; status: 200 }
      $post:
        | {
            input: { json: ExportCaseCreateBody }
            output: ExportCaseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: ExportCaseCreateBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/cases/:case_id': {
      $get:
        | {
            input: { param: { case_id: string } }
            output: ExportCaseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { case_id: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { case_id: string } } & { json: ExportCaseUpdateBody }
            output: GenericResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { case_id: string } } & { json: ExportCaseUpdateBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { case_id: string } } & { query: { delete_exports?: string } }
            output: GenericResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { case_id: string } } & { query: { delete_exports?: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/cases/:case_id/download': {
      $get:
        | { input: { param: { case_id: string } }; output: any; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { case_id: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/jobs/export': {
      $get: { input: {}; output: ExportJobModel[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/jobs/export/:export_id': {
      $get:
        | {
            input: { param: { export_id: string } }
            output: ExportJobModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { export_id: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/exports/batch': {
      $post:
        | {
            input: { json: BatchExportBody }
            output: BatchExportResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: BatchExportBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/export/:camera_name/start/:start_time/end/:end_time': {
      $post:
        | {
            input: { param: { camera_name: unknown; start_time: unknown; end_time: unknown } } & {
              json: ExportRecordingsBody
            }
            output: StartExportResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { camera_name: unknown; start_time: unknown; end_time: unknown } } & {
              json: ExportRecordingsBody
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/export/:event_id/rename': {
      $patch:
        | {
            input: { param: { event_id: string } } & { json: ExportRenameBody }
            output: GenericResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { event_id: string } } & { json: ExportRenameBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/export/custom/:camera_name/start/:start_time/end/:end_time': {
      $post:
        | {
            input: { param: { camera_name: unknown; start_time: unknown; end_time: unknown } } & {
              json: ExportRecordingsCustomBody
            }
            output: StartExportResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { camera_name: unknown; start_time: unknown; end_time: unknown } } & {
              json: ExportRecordingsCustomBody
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/exports/:export_id': {
      $get:
        | {
            input: { param: { export_id: string } }
            output: ExportModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { export_id: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/exports/delete': {
      $post:
        | {
            input: { json: ExportBulkDeleteBody }
            output: GenericResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: ExportBulkDeleteBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/exports/reassign': {
      $post:
        | {
            input: { json: ExportBulkReassignBody }
            output: GenericResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: ExportBulkReassignBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/hardware/probe': {
      $get:
        | {
            input: { query: { refresh?: string } }
            output: DetectionHardware[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { refresh?: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/hardware/hwaccel': {
      $get:
        | {
            input: { query: { detector?: unknown; codecs?: unknown } }
            output: HwaccelRecommendation
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { detector?: unknown; codecs?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/notices': {
      $get:
        | {
            input: { query: { include_hidden?: string } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { include_hidden?: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/notices/stats': { $get: { input: {}; output: any; outputFormat: 'json'; status: 200 } }
  } & {
    '/notices/muted_checks': { $get: { input: {}; output: any; outputFormat: 'json'; status: 200 } }
  } & {
    '/notices/hidden': { $delete: { input: {}; output: any; outputFormat: 'json'; status: 200 } }
  } & {
    '/notices/acknowledge': {
      $post:
        | { input: { json: NoticeIdBody }; output: any; outputFormat: 'json'; status: 200 }
        | {
            input: { json: NoticeIdBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/notices/mute': {
      $post:
        | { input: { json: NoticeIdBody }; output: any; outputFormat: 'json'; status: 200 }
        | {
            input: { json: NoticeIdBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/notices/unhide': {
      $post:
        | { input: { json: NoticeIdBody }; output: any; outputFormat: 'json'; status: 200 }
        | {
            input: { json: NoticeIdBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/events': {
      $get:
        | {
            input: {
              query: {
                camera?: unknown
                cameras?: unknown
                label?: unknown
                labels?: unknown
                sub_label?: unknown
                sub_labels?: unknown
                attributes?: unknown
                zone?: unknown
                zones?: unknown
                limit?: unknown
                offset?: unknown
                after?: unknown
                before?: unknown
                time_range?: unknown
                has_clip?: unknown
                has_snapshot?: unknown
                in_progress?: unknown
                include_thumbnails?: unknown
                min_score?: unknown
                max_score?: unknown
                min_speed?: unknown
                max_speed?: unknown
                recognized_license_plate?: unknown
                is_submitted?: unknown
                min_length?: unknown
                max_length?: unknown
                event_id?: unknown
                sort?: unknown
                timezone?: unknown
              }
            }
            output: EventResponse[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                camera?: unknown
                cameras?: unknown
                label?: unknown
                labels?: unknown
                sub_label?: unknown
                sub_labels?: unknown
                attributes?: unknown
                zone?: unknown
                zones?: unknown
                limit?: unknown
                offset?: unknown
                after?: unknown
                before?: unknown
                time_range?: unknown
                has_clip?: unknown
                has_snapshot?: unknown
                in_progress?: unknown
                include_thumbnails?: unknown
                min_score?: unknown
                max_score?: unknown
                min_speed?: unknown
                max_speed?: unknown
                recognized_license_plate?: unknown
                is_submitted?: unknown
                min_length?: unknown
                max_length?: unknown
                event_id?: unknown
                sort?: unknown
                timezone?: unknown
              }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/events/explore': {
      $get:
        | {
            input: { query: { limit?: unknown } }
            output: EventResponse[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/event_ids': {
      $get:
        | {
            input: { query: { ids: string } }
            output: EventResponse[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { ids: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/events/search': {
      $get:
        | {
            input: {
              query: {
                query?: unknown
                event_id?: unknown
                search_type?: unknown
                include_thumbnails?: unknown
                limit?: unknown
                offset?: unknown
                cameras?: unknown
                labels?: unknown
                sub_labels?: unknown
                attributes?: unknown
                zones?: unknown
                after?: unknown
                before?: unknown
                time_range?: unknown
                has_clip?: unknown
                has_snapshot?: unknown
                is_submitted?: unknown
                timezone?: unknown
                min_score?: unknown
                max_score?: unknown
                min_speed?: unknown
                max_speed?: unknown
                recognized_license_plate?: unknown
                sort?: unknown
              }
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                query?: unknown
                event_id?: unknown
                search_type?: unknown
                include_thumbnails?: unknown
                limit?: unknown
                offset?: unknown
                cameras?: unknown
                labels?: unknown
                sub_labels?: unknown
                attributes?: unknown
                zones?: unknown
                after?: unknown
                before?: unknown
                time_range?: unknown
                has_clip?: unknown
                has_snapshot?: unknown
                is_submitted?: unknown
                timezone?: unknown
                min_score?: unknown
                max_score?: unknown
                min_speed?: unknown
                max_speed?: unknown
                recognized_license_plate?: unknown
                sort?: unknown
              }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/events/summary': {
      $get:
        | {
            input: { query: { timezone?: unknown; has_clip?: unknown; has_snapshot?: unknown } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { timezone?: unknown; has_clip?: unknown; has_snapshot?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/events/:event_id': {
      $get:
        | {
            input: { param: { event_id: string } }
            output: EventResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { event_id: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { event_id: string } }
            output: GenericResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { event_id: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/events/:event_id/plus': {
      $post:
        | {
            input: { param: { event_id: string } } & { json: SubmitPlusBody }
            output: EventUploadPlusResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { event_id: string } } & { json: SubmitPlusBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/events/:event_id/false_positive': {
      $put:
        | {
            input: { param: { event_id: string } }
            output: EventUploadPlusResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { event_id: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/events/:event_id/sub_label': {
      $post:
        | {
            input: { param: { event_id: string } } & { json: EventsSubLabelBody }
            output: GenericResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { event_id: string } } & { json: EventsSubLabelBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/events/:event_id/recognized_license_plate': {
      $post:
        | {
            input: { param: { event_id: string } } & { json: EventsLPRBody }
            output: GenericResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { event_id: string } } & { json: EventsLPRBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/events/:event_id/attributes': {
      $post:
        | {
            input: { param: { event_id: string } } & { json: EventsAttributesBody }
            output: GenericResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { event_id: string } } & { json: EventsAttributesBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/events/:event_id/description': {
      $post:
        | {
            input: { param: { event_id: string } } & { json: EventsDescriptionBody }
            output: GenericResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { event_id: string } } & { json: EventsDescriptionBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/events/:event_id/description/regenerate': {
      $put:
        | {
            input: { param: { event_id: string } } & {
              query: { source?: unknown; force?: unknown }
            }
            output: GenericResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { event_id: string } } & {
              query: { source?: unknown; force?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/description/generate': {
      $post:
        | {
            input: { json: EventsDescriptionBody }
            output: GenericResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: EventsDescriptionBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/events/': {
      $delete:
        | {
            input: { json: EventsDeleteBody }
            output: EventMultiDeleteResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: EventsDeleteBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/events/:camera_name/:label/create': {
      $post:
        | {
            input: { param: { camera_name: string; label: string } } & { json: EventsCreateBody }
            output: EventCreateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { camera_name: string; label: string } } & { json: EventsCreateBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/events/:event_id/end': {
      $put:
        | {
            input: { param: { event_id: string } } & { json: EventsEndBody }
            output: GenericResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { event_id: string } } & { json: EventsEndBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/trigger/embedding': {
      $post:
        | {
            input: { query: { camera_name: string; name: string } } & { json: TriggerEmbeddingBody }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { camera_name: string; name: string } } & { json: TriggerEmbeddingBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/trigger/embedding/:camera_name/:name': {
      $put:
        | {
            input: { param: { camera_name: string; name: string } } & { json: TriggerEmbeddingBody }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { camera_name: string; name: string } } & { json: TriggerEmbeddingBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { camera_name: string; name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { camera_name: string; name: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/triggers/status/:camera_name': {
      $get:
        | {
            input: { param: { camera_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { camera_name: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/:camera_name': {
      $get:
        | {
            input: { param: { camera_name: unknown } } & {
              query: {
                fps?: unknown
                height?: unknown
                bbox?: unknown
                timestamp?: unknown
                zones?: unknown
                mask?: unknown
                motion?: unknown
                regions?: unknown
              }
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { camera_name: unknown } } & {
              query: {
                fps?: unknown
                height?: unknown
                bbox?: unknown
                timestamp?: unknown
                zones?: unknown
                mask?: unknown
                motion?: unknown
                regions?: unknown
              }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/:camera_name/ptz/info': {
      $get:
        | {
            input: { param: { camera_name: unknown } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { camera_name: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/:camera_name/latest.{extension}': {
      $get:
        | {
            input: { param: { camera_name: unknown; extension: Extension } } & {
              query: {
                bbox?: unknown
                timestamp?: unknown
                zones?: unknown
                mask?: unknown
                motion?: unknown
                paths?: unknown
                regions?: unknown
                quality?: unknown
                height?: unknown
                store?: unknown
              }
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { camera_name: unknown; extension: Extension } } & {
              query: {
                bbox?: unknown
                timestamp?: unknown
                zones?: unknown
                mask?: unknown
                motion?: unknown
                paths?: unknown
                regions?: unknown
                quality?: unknown
                height?: unknown
                store?: unknown
              }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/:camera_name/recordings/:frame_time/snapshot.{format}': {
      $get:
        | {
            input: {
              param: { camera_name: unknown; frame_time: unknown; format: 'png' | 'jpg' }
            } & { query: { height?: unknown } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { camera_name: unknown; frame_time: unknown; format: 'png' | 'jpg' }
            } & { query: { height?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/:camera_name/plus/:frame_time': {
      $post:
        | {
            input: { param: { camera_name: string; frame_time: string } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { camera_name: string; frame_time: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/:camera_name/start/:start_ts/end/:end_ts/clip.mp4': {
      $get:
        | {
            input: { param: { camera_name: unknown; start_ts: unknown; end_ts: unknown } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { camera_name: unknown; start_ts: unknown; end_ts: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/vod/:camera_name/start/:start_ts/end/:end_ts': {
      $get:
        | {
            input: { param: { camera_name: unknown; start_ts: unknown; end_ts: unknown } } & {
              query: { force_discontinuity?: string }
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { camera_name: unknown; start_ts: unknown; end_ts: unknown } } & {
              query: { force_discontinuity?: string }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/vod/:year_month/:day/:hour/:camera_name': {
      $get:
        | {
            input: {
              param: { year_month: string; day: unknown; hour: unknown; camera_name: unknown }
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { year_month: string; day: unknown; hour: unknown; camera_name: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/vod/:year_month/:day/:hour/:camera_name/:tz_name': {
      $get:
        | {
            input: {
              param: {
                year_month: string
                day: unknown
                hour: unknown
                camera_name: unknown
                tz_name: string
              }
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                year_month: string
                day: unknown
                hour: unknown
                camera_name: unknown
                tz_name: string
              }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/vod/event/:event_id': {
      $get:
        | {
            input: { param: { event_id: string } } & { query: { padding?: unknown } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { event_id: string } } & { query: { padding?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/vod/clip/:camera_name/start/:start_ts/end/:end_ts': {
      $get:
        | {
            input: { param: { camera_name: unknown; start_ts: unknown; end_ts: unknown } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { camera_name: unknown; start_ts: unknown; end_ts: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/vod/:camera_name/:stream/start/:start_ts/end/:end_ts': {
      $get:
        | {
            input: {
              param: {
                camera_name: unknown
                stream: VodStreamPreference
                start_ts: unknown
                end_ts: unknown
              }
            } & { query: { force_discontinuity?: string } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                camera_name: unknown
                stream: VodStreamPreference
                start_ts: unknown
                end_ts: unknown
              }
            } & { query: { force_discontinuity?: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/events/:event_id/snapshot.jpg': {
      $get:
        | {
            input: { param: { event_id: string } } & {
              query: {
                download?: unknown
                timestamp?: unknown
                bbox?: unknown
                crop?: unknown
                height?: unknown
                quality?: unknown
              }
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { event_id: string } } & {
              query: {
                download?: unknown
                timestamp?: unknown
                bbox?: unknown
                crop?: unknown
                height?: unknown
                quality?: unknown
              }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/events/:event_id/thumbnail.{extension}': {
      $get:
        | {
            input: { param: { event_id: string; extension: Extension } } & {
              query: { max_cache_age?: unknown; format?: 'ios' | 'android' }
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { event_id: string; extension: Extension } } & {
              query: { max_cache_age?: unknown; format?: 'ios' | 'android' }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/:camera_name/grid.jpg': {
      $get:
        | {
            input: { param: { camera_name: unknown } } & {
              query: { color?: string; font_scale?: unknown }
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { camera_name: unknown } } & {
              query: { color?: string; font_scale?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/:camera_name/region_grid': {
      $delete:
        | {
            input: { param: { camera_name: string } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { camera_name: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/events/:event_id/snapshot-clean.webp': {
      $get:
        | {
            input: { param: { event_id: string } } & { query: { download?: string } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { event_id: string } } & { query: { download?: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/events/:event_id/clip.mp4': {
      $get:
        | {
            input: { param: { event_id: string } } & { query: { padding?: unknown } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { event_id: string } } & { query: { padding?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/review/:review_id/clip.mp4': {
      $get:
        | {
            input: { param: { review_id: string } } & { query: { padding?: unknown } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { review_id: string } } & { query: { padding?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/events/:event_id/preview.gif': {
      $get:
        | { input: { param: { event_id: string } }; output: any; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { event_id: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/:camera_name/start/:start_ts/end/:end_ts/preview.gif': {
      $get:
        | {
            input: { param: { camera_name: unknown; start_ts: unknown; end_ts: unknown } } & {
              query: { max_cache_age?: unknown }
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { camera_name: unknown; start_ts: unknown; end_ts: unknown } } & {
              query: { max_cache_age?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/:camera_name/start/:start_ts/end/:end_ts/preview.mp4': {
      $get:
        | {
            input: { param: { camera_name: unknown; start_ts: unknown; end_ts: unknown } } & {
              query: { max_cache_age?: unknown }
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { camera_name: unknown; start_ts: unknown; end_ts: unknown } } & {
              query: { max_cache_age?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/review/:event_id/preview': {
      $get:
        | {
            input: { param: { event_id: string } } & { query: { format?: 'gif' | 'mp4' } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { event_id: string } } & { query: { format?: 'gif' | 'mp4' } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/preview/:file_name/thumbnail.webp': {
      $get:
        | {
            input: { param: { file_name: string } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { file_name: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/preview/:file_name/thumbnail.jpg': {
      $get:
        | {
            input: { param: { file_name: string } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { file_name: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/:camera_name/:label/thumbnail.jpg': {
      $get:
        | {
            input: { param: { camera_name: unknown; label: string } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { camera_name: unknown; label: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/:camera_name/:label/best.jpg': {
      $get:
        | {
            input: { param: { camera_name: unknown; label: string } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { camera_name: unknown; label: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/:camera_name/:label/clip.mp4': {
      $get:
        | {
            input: { param: { camera_name: unknown; label: string } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { camera_name: unknown; label: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/:camera_name/:label/snapshot.jpg': {
      $get:
        | {
            input: { param: { camera_name: unknown; label: string } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { camera_name: unknown; label: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/:camera_name/search/motion': {
      $post:
        | {
            input: { param: { camera_name: unknown } } & { json: MotionSearchRequest }
            output: MotionSearchStartResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { camera_name: unknown } } & { json: MotionSearchRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/:camera_name/search/motion/:job_id': {
      $get:
        | {
            input: { param: { camera_name: unknown; job_id: string } }
            output: MotionSearchStatusResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { camera_name: unknown; job_id: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/:camera_name/search/motion/:job_id/cancel': {
      $post:
        | {
            input: { param: { camera_name: unknown; job_id: string } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { camera_name: unknown; job_id: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/recordings/storage': { $get: { input: {}; output: any; outputFormat: 'json'; status: 200 } }
  } & {
    '/recordings/summary': {
      $get:
        | {
            input: { query: { timezone?: string; cameras?: unknown } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { timezone?: string; cameras?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/:camera_name/recordings/summary': {
      $get:
        | {
            input: { param: { camera_name: unknown } } & { query: { timezone?: string } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { camera_name: unknown } } & { query: { timezone?: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/:camera_name/recordings/coverage': {
      $get:
        | {
            input: { param: { camera_name: unknown } } & {
              query: { after: unknown; before: unknown; timelines?: string }
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { camera_name: unknown } } & {
              query: { after: unknown; before: unknown; timelines?: string }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/:camera_name/recordings': {
      $get:
        | {
            input: { param: { camera_name: unknown } } & {
              query: { after?: unknown; before?: unknown }
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { camera_name: unknown } } & {
              query: { after?: unknown; before?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/recordings/unavailable': {
      $get:
        | {
            input: {
              query: { cameras?: string; before?: unknown; after?: unknown; scale?: unknown }
            }
            output: { [key: string]: unknown }[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { cameras?: string; before?: unknown; after?: unknown; scale?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/recordings/start/:start/end/:end': {
      $delete:
        | {
            input: { param: { start: unknown; end: unknown } } & {
              query: { keep?: unknown; cameras?: unknown }
            }
            output: GenericResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { start: unknown; end: unknown } } & {
              query: { keep?: unknown; cameras?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/debug_replay/start': {
      $post:
        | {
            input: { json: DebugReplayStartBody }
            output: DebugReplayStartResponse
            outputFormat: 'json'
            status: 202
          }
        | { input: { json: DebugReplayStartBody }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: DebugReplayStartBody }; output: {}; outputFormat: string; status: 404 }
        | { input: { json: DebugReplayStartBody }; output: {}; outputFormat: string; status: 409 }
        | {
            input: { json: DebugReplayStartBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/debug_replay/start_from_export': {
      $post:
        | {
            input: { json: DebugReplayStartFromExportBody }
            output: DebugReplayStartResponse
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: DebugReplayStartFromExportBody }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: DebugReplayStartFromExportBody }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { json: DebugReplayStartFromExportBody }
            output: {}
            outputFormat: string
            status: 409
          }
        | {
            input: { json: DebugReplayStartFromExportBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/debug_replay/status': {
      $get: { input: {}; output: DebugReplayStatusResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/debug_replay/stop': {
      $post: { input: {}; output: DebugReplayStopResponse; outputFormat: 'json'; status: 200 }
    }
  },
  '/'
>
export default routes
