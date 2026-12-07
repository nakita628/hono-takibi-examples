type HistoryAlignmentResponseModel = {
  characters: string[]
  character_start_times_seconds: number[]
  character_end_times_seconds: number[]
}
type HistoryAlignmentsResponseModel = {
  alignment: HistoryAlignmentResponseModel
  normalized_alignment: HistoryAlignmentResponseModel
}
type DialogueInputResponseModel = { text: string; voice_id: string; voice_name: string }
type SpeechHistoryItemResponseModel = {
  history_item_id: string
  request_id?: string | null
  voice_id?: string | null
  model_id?: string | null
  voice_name?: string | null
  voice_category?: 'premade' | 'cloned' | 'generated' | 'professional' | null
  text?: string | null
  date_unix: number
  character_count_change_from: number
  character_count_change_to: number
  content_type: string
  state: 'created' | 'deleted' | 'processing'
  settings?: { [key: string]: unknown } | null
  share_link_id?: string | null
  source?:
    | 'TTS'
    | 'STS'
    | 'Projects'
    | 'PD'
    | 'AN'
    | 'Dubbing'
    | 'PlayAPI'
    | 'ConvAI'
    | 'VoiceGeneration'
    | 'InVPC'
    | 'Flows'
    | 'VoicePreview'
    | null
  alignments?: HistoryAlignmentsResponseModel | null
  dialogue?: DialogueInputResponseModel[] | null
  output_format?: string | null
}
type GetSpeechHistoryResponseModel = {
  history: SpeechHistoryItemResponseModel[]
  last_history_item_id?: string | null
  has_more: boolean
  scanned_until?: number | null
}
type ValidationError = { loc: (string | number)[]; msg: string; type: string }
type HTTPValidationError = { detail?: ValidationError[] }
type DeleteHistoryItemResponse = { status: string }
type BodyDownloadHistoryItemsV1HistoryDownloadPost = {
  history_item_ids: string[]
  output_format?: string | null
}
type SFXModelId = 'eleven_text_to_sound_v2' | 'eleven_text_to_sound_v3'
type BodySoundGenerationV1SoundGenerationPost = {
  text: string
  loop?: boolean
  duration_seconds?: number | null
  prompt_influence?: number | null
  model_id?: SFXModelId
}
type BodyAudioIsolationV1AudioIsolationPost = {
  audio: File
  file_format?: 'pcm_s16le_16' | 'other' | null
  preview_b64?: string | null
}
type AudioIsolationHistoryItemResponseModel = {
  id: string
  title: string | null
  created_at_unix: number
  format: string
  duration_seconds: number | null
  download_url: string | null
  icon_url: string | null
  source_video_url: string | null
  supports_video: boolean
  processing: boolean
  video_processing_failed: boolean
  preview_b64: string | null
}
type GetAudioIsolationHistoryResponseModel = {
  items: AudioIsolationHistoryItemResponseModel[]
  has_more: boolean
}
type BodyAudioIsolationStreamV1AudioIsolationStreamPost = {
  audio: File
  file_format?: 'pcm_s16le_16' | 'other' | null
}
type AudioEffectsFilterPresetResponseModel = {
  filter_preset_id: string
  name: string
  description: string | null
}
type AudioEffectsEnvironmentResponseModel = {
  environment_id: string
  name: string
  description: string | null
}
type AudioEffectsBackgroundNoiseResponseModel = {
  background_noise_id: string
  name: string
  description: string | null
}
type AudioEffectsCatalogResponseModel = {
  filter_presets: AudioEffectsFilterPresetResponseModel[]
  environments: AudioEffectsEnvironmentResponseModel[]
  background_noises: AudioEffectsBackgroundNoiseResponseModel[]
}
type DeleteSampleResponseModel = { status: string }
type VoiceSettingsResponseModel = {
  stability?: number | null
  use_speaker_boost?: boolean | null
  similarity_boost?: number | null
  style?: number | null
  speed?: number | null
  clone_strength?: number | null
}
type PronunciationDictionaryVersionLocatorRequestModel = {
  pronunciation_dictionary_id: string
  version_id?: string | null
}
type EffectsSpecInput = {
  filter_preset_id?: string | null
  distance?: number
  environment_id?: string | null
  background_noise_id?: string | null
  send_level?: number
  pan?: number
}
type BodyTextToSpeechFull = {
  text: string
  model_id?: string
  language_code?: string | null
  voice_settings?: VoiceSettingsResponseModel | null
  pronunciation_dictionary_locators?: PronunciationDictionaryVersionLocatorRequestModel[] | null
  seed?: number | null
  previous_text?: string | null
  next_text?: string | null
  previous_request_ids?: string[] | null
  next_request_ids?: string[] | null
  use_pvc_as_ivc?: boolean | null
  apply_text_normalization?: 'auto' | 'on' | 'off'
  apply_language_text_normalization?: boolean
  audio_effects?: EffectsSpecInput | null
}
type BodyTextToSpeechFullWithTimestamps = {
  text: string
  model_id?: string
  language_code?: string | null
  voice_settings?: VoiceSettingsResponseModel | null
  pronunciation_dictionary_locators?: PronunciationDictionaryVersionLocatorRequestModel[]
  seed?: number | null
  previous_text?: string | null
  next_text?: string | null
  previous_request_ids?: string[]
  next_request_ids?: string[]
  use_pvc_as_ivc?: boolean | null
  apply_text_normalization?: 'auto' | 'on' | 'off'
  apply_language_text_normalization?: boolean
  audio_effects?: EffectsSpecInput | null
}
type CharacterAlignmentResponseModel = {
  characters: string[]
  character_start_times_seconds: number[]
  character_end_times_seconds: number[]
}
type AudioWithTimestampsResponseModel = {
  audio_base64: string
  alignment?: CharacterAlignmentResponseModel | null
  normalized_alignment?: CharacterAlignmentResponseModel | null
}
type BodyTextToSpeechStream = {
  text: string
  model_id?: string
  language_code?: string | null
  voice_settings?: VoiceSettingsResponseModel | null
  pronunciation_dictionary_locators?: PronunciationDictionaryVersionLocatorRequestModel[] | null
  seed?: number | null
  previous_text?: string | null
  next_text?: string | null
  previous_request_ids?: string[] | null
  next_request_ids?: string[] | null
  use_pvc_as_ivc?: boolean | null
  apply_text_normalization?: 'auto' | 'on' | 'off'
  apply_language_text_normalization?: boolean
  audio_effects?: EffectsSpecInput | null
}
type BodyTextToSpeechStreamWithTimestamps = {
  text: string
  model_id?: string
  language_code?: string | null
  voice_settings?: VoiceSettingsResponseModel | null
  pronunciation_dictionary_locators?: PronunciationDictionaryVersionLocatorRequestModel[] | null
  seed?: number | null
  previous_text?: string | null
  next_text?: string | null
  previous_request_ids?: string[] | null
  next_request_ids?: string[] | null
  use_pvc_as_ivc?: boolean | null
  apply_text_normalization?: 'auto' | 'on' | 'off'
  apply_language_text_normalization?: boolean
  audio_effects?: EffectsSpecInput | null
}
type StreamingAudioChunkWithTimestampsResponseModel = {
  audio_base64: string
  alignment?: CharacterAlignmentResponseModel | null
  normalized_alignment?: CharacterAlignmentResponseModel | null
}
type DialogueInput = { text: string; voice_id: string }
type ToDialogueSettingsResponseModel = {
  stability?: number | null
  similarity?: number | null
  clone_strength?: number | null
}
type BodyTextToDialogueMultiVoiceV1TextToDialoguePost = {
  inputs: DialogueInput[]
  model_id?: string
  language_code?: string | null
  settings?: ToDialogueSettingsResponseModel | null
  previous_text?: string | null
  future_text?: string | null
  pronunciation_dictionary_locators?: PronunciationDictionaryVersionLocatorRequestModel[] | null
  seed?: number | null
  apply_text_normalization?: 'auto' | 'on' | 'off'
  use_pvc_as_ivc?: boolean | null
  previous_request_ids?: string[] | null
  next_request_ids?: string[] | null
  audio_effects?: EffectsSpecInput | null
}
type AllowedOutputFormats =
  | 'mp3_22050_32'
  | 'mp3_24000_48'
  | 'mp3_44100_32'
  | 'mp3_44100_64'
  | 'mp3_44100_96'
  | 'mp3_44100_128'
  | 'mp3_44100_192'
  | 'pcm_8000'
  | 'pcm_16000'
  | 'pcm_22050'
  | 'pcm_24000'
  | 'pcm_32000'
  | 'pcm_44100'
  | 'pcm_48000'
  | 'ulaw_8000'
  | 'alaw_8000'
  | 'opus_48000_32'
  | 'opus_48000_64'
  | 'opus_48000_96'
  | 'opus_48000_128'
  | 'opus_48000_192'
type BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPost = {
  inputs: DialogueInput[]
  model_id?: string
  language_code?: string | null
  settings?: ToDialogueSettingsResponseModel | null
  previous_text?: string | null
  future_text?: string | null
  pronunciation_dictionary_locators?: PronunciationDictionaryVersionLocatorRequestModel[] | null
  seed?: number | null
  apply_text_normalization?: 'auto' | 'on' | 'off'
  use_pvc_as_ivc?: boolean | null
  previous_request_ids?: string[] | null
  next_request_ids?: string[] | null
  audio_effects?: EffectsSpecInput | null
}
type BodyTextToDialogueStreamWithTimestamps = {
  inputs: DialogueInput[]
  model_id?: string
  language_code?: string | null
  settings?: ToDialogueSettingsResponseModel | null
  pronunciation_dictionary_locators?: PronunciationDictionaryVersionLocatorRequestModel[] | null
  seed?: number | null
  apply_text_normalization?: 'auto' | 'on' | 'off'
  use_pvc_as_ivc?: boolean | null
  previous_request_ids?: string[] | null
  next_request_ids?: string[] | null
  previous_text?: string | null
  future_text?: string | null
  audio_effects?: EffectsSpecInput | null
}
type VoiceSegment = {
  voice_id: string
  start_time_seconds: number
  end_time_seconds: number
  character_start_index: number
  character_end_index: number
  dialogue_input_index: number
}
type StreamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModel = {
  audio_base64: string
  alignment?: CharacterAlignmentResponseModel | null
  normalized_alignment?: CharacterAlignmentResponseModel | null
  voice_segments: VoiceSegment[]
}
type BodyTextToDialogueFullWithTimestamps = {
  inputs: DialogueInput[]
  model_id?: string
  language_code?: string | null
  settings?: ToDialogueSettingsResponseModel | null
  pronunciation_dictionary_locators?: PronunciationDictionaryVersionLocatorRequestModel[] | null
  seed?: number | null
  apply_text_normalization?: 'auto' | 'on' | 'off'
  use_pvc_as_ivc?: boolean | null
  previous_request_ids?: string[] | null
  next_request_ids?: string[] | null
  previous_text?: string | null
  future_text?: string | null
  audio_effects?: EffectsSpecInput | null
}
type AudioWithTimestampsAndVoiceSegmentsResponseModel = {
  audio_base64: string
  alignment?: CharacterAlignmentResponseModel | null
  normalized_alignment?: CharacterAlignmentResponseModel | null
  voice_segments: VoiceSegment[]
}
type BodyVoiceChangerV1VoiceChangerVoiceIdPost = {
  audio: File
  model_id?: string
  voice_settings?: string | null
  seed?: number | null
  remove_background_noise?: boolean
  file_format?: 'pcm_s16le_16' | 'other' | null
}
type BodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPost = {
  audio: File
  model_id?: string
  voice_settings?: string | null
  seed?: number | null
  remove_background_noise?: boolean
  file_format?: 'pcm_s16le_16' | 'other' | null
}
type VoicePreviewsRequestModel = {
  voice_description: string
  text?: string | null
  auto_generate_text?: boolean
  loudness?: number
  quality?: number
  seed?: number | null
  guidance_scale?: number
  should_enhance?: boolean
}
type VoicePreviewResponseModel = {
  audio_base_64: string
  generated_voice_id: string
  media_type: string
  duration_secs: number
  language: string | null
}
type VoicePreviewsResponseModel = { previews: VoicePreviewResponseModel[]; text: string }
type BodyCreateANewVoiceFromVoicePreviewV1TextToVoicePost = {
  voice_name: string
  voice_description: string
  generated_voice_id: string
  labels?: { [key: string]: string } | null
  played_not_selected_voice_ids?: string[] | null
}
type UtteranceResponseModel = { start: number; end: number }
type SpeakerResponseModel = {
  speaker_id: string
  duration_secs: number
  utterances?: UtteranceResponseModel[] | null
}
type SpeakerSeparationResponseModel = {
  voice_id: string
  sample_id: string
  status: 'not_started' | 'pending' | 'completed' | 'failed'
  speakers?: { [key: string]: SpeakerResponseModel } | null
  selected_speaker_ids?: string[] | null
}
type SampleResponseModel = {
  sample_id: string
  file_name: string
  mime_type: string
  size_bytes: number
  hash: string
  duration_secs?: number | null
  remove_background_noise?: boolean | null
  has_isolated_audio?: boolean | null
  has_isolated_audio_preview?: boolean | null
  speaker_separation?: SpeakerSeparationResponseModel | null
  trim_start?: number | null
  trim_end?: number | null
}
type RecordingResponseModel = {
  recording_id: string
  mime_type: string
  size_bytes: number
  upload_date_unix: number
  transcription: string
}
type VerificationAttemptResponseModel = {
  text: string
  date_unix: number
  accepted: boolean
  similarity: number
  levenshtein_distance: number
  recording?: RecordingResponseModel | null
}
type ManualVerificationFileResponseModel = {
  file_id: string
  file_name: string
  mime_type: string
  size_bytes: number
  upload_date_unix: number
}
type ManualVerificationResponseModel = {
  extra_text: string
  request_time_unix: number
  files: ManualVerificationFileResponseModel[]
}
type FineTuningResponseModel = {
  is_allowed_to_fine_tune: boolean
  state: {
    [key: string]: 'not_started' | 'queued' | 'fine_tuning' | 'fine_tuned' | 'failed' | 'delayed'
  }
  verification_failures: string[]
  verification_attempts_count: number
  manual_verification_requested: boolean
  language?: string | null
  progress?: { [key: string]: number } | null
  message?: { [key: string]: string } | null
  dataset_duration_seconds?: number | null
  verification_attempts?: VerificationAttemptResponseModel[] | null
  slice_ids?: string[] | null
  manual_verification?: ManualVerificationResponseModel | null
  max_verification_attempts?: number | null
  next_max_verification_attempts_reset_unix_ms?: number | null
}
type VoiceSharingModerationCheckResponseModel = {
  date_checked_unix?: number | null
  name_value?: string | null
  name_check?: boolean | null
  description_value?: string | null
  description_check?: boolean | null
  sample_ids?: string[] | null
  sample_checks?: number[] | null
  captcha_ids?: string[] | null
  captcha_checks?: number[] | null
}
type ReaderResourceResponseModel = { resource_type: 'read' | 'collection'; resource_id: string }
type VoiceSharingResponseModel = {
  status: 'enabled' | 'disabled' | 'copied' | 'copied_disabled'
  history_item_sample_id?: string | null
  date_unix: number
  whitelisted_emails: string[]
  public_owner_id: string
  original_voice_id: string
  financial_rewards_enabled: boolean
  free_users_allowed: boolean
  live_moderation_enabled: boolean
  rate?: number | null
  fiat_rate?: number | null
  notice_period: number
  disable_at_unix?: number | null
  voice_mixing_allowed: boolean
  featured: boolean
  category: 'generated' | 'cloned' | 'premade' | 'professional' | 'famous' | 'high_quality'
  reader_app_enabled?: boolean | null
  image_url?: string | null
  ban_reason?: string | null
  liked_by_count: number
  cloned_by_count: number
  name: string
  description?: string | null
  labels: { [key: string]: string }
  review_status:
    | 'not_requested'
    | 'pending'
    | 'declined'
    | 'declined_resubmittable'
    | 'allowed'
    | 'allowed_with_changes'
  review_message?: string | null
  enabled_in_library: boolean
  instagram_username?: string | null
  twitter_username?: string | null
  youtube_username?: string | null
  tiktok_username?: string | null
  moderation_check?: VoiceSharingModerationCheckResponseModel | null
  reader_restricted_on?: ReaderResourceResponseModel[] | null
}
type VerifiedVoiceLanguageResponseModel = {
  language: string
  model_id: string
  accent?: string | null
  locale?: string | null
  preview_url?: string | null
}
type VoiceVerificationResponseModel = {
  requires_verification: boolean
  is_verified: boolean
  verification_failures: string[]
  verification_attempts_count: number
  language?: string | null
  verification_attempts?: VerificationAttemptResponseModel[] | null
}
type VoiceResponseModel = {
  voice_id: string
  name: string
  samples?: SampleResponseModel[] | null
  category: 'generated' | 'cloned' | 'premade' | 'professional' | 'famous' | 'high_quality'
  fine_tuning?: FineTuningResponseModel | null
  labels: { [key: string]: string }
  description?: string | null
  preview_url?: string | null
  available_for_tiers: string[]
  settings?: VoiceSettingsResponseModel | null
  sharing?: VoiceSharingResponseModel | null
  high_quality_base_model_ids: string[]
  verified_languages?: VerifiedVoiceLanguageResponseModel[] | null
  collection_ids?: string[] | null
  safety_control?: 'NONE' | 'BAN' | 'CAPTCHA' | 'ENTERPRISE_BAN' | 'ENTERPRISE_CAPTCHA' | null
  voice_verification?: VoiceVerificationResponseModel | null
  permission_on_resource?: string | null
  is_owner?: boolean | null
  is_legacy?: boolean
  is_mixed?: boolean
  favorited_at_unix?: number | null
  created_at_unix?: number | null
  is_bookmarked?: boolean | null
  recording_quality?: 'studio' | 'good' | 'ok' | 'poor' | 'bad' | null
  labelling_status?: 'in_review' | 'review_complete' | null
  recording_quality_reason?: string | null
}
type VoiceDesignRequestModel = {
  voice_description: string
  model_id?: 'eleven_multilingual_ttv_v2' | 'eleven_ttv_v3'
  text?: string | null
  auto_generate_text?: boolean
  loudness?: number
  seed?: number | null
  guidance_scale?: number
  stream_previews?: boolean
  should_enhance?: boolean
  remixing_session_id?: string | null
  remixing_session_iteration_id?: string | null
  quality?: number | null
  reference_audio_base64?: string | null
  prompt_strength?: number | null
}
type VoiceRemixRequestModel = {
  voice_description: string
  text?: string | null
  auto_generate_text?: boolean
  loudness?: number
  seed?: number | null
  guidance_scale?: number
  stream_previews?: boolean
  remixing_session_id?: string | null
  remixing_session_iteration_id?: string | null
  prompt_strength?: number | null
}
type Currency = 'usd' | 'eur' | 'inr' | 'pln' | 'gbp'
type Price = { amount: string; currency: Currency }
type SubscriptionStatusType =
  | 'trialing'
  | 'active'
  | 'incomplete'
  | 'past_due'
  | 'free'
  | 'free_disabled'
type BillingPeriod = 'monthly_period' | '3_month_period' | '6_month_period' | 'annual_period'
type CharacterRefreshPeriod =
  | 'monthly_period'
  | '3_month_period'
  | '6_month_period'
  | 'annual_period'
type SubscriptionResponseModel = {
  tier: string
  character_count: number
  character_limit: number
  max_character_limit_extension: number | null
  max_credit_limit_extension: number | 'unlimited'
  can_extend_character_limit: boolean
  allowed_to_extend_character_limit: boolean
  next_character_count_reset_unix?: number | null
  voice_slots_used: number
  professional_voice_slots_used: number
  professional_voice_slots_used_in_workspace: number
  voice_limit: number
  max_voice_add_edits?: number | null
  voice_add_edit_counter: number
  professional_voice_limit: number
  can_extend_voice_limit: boolean
  can_use_instant_voice_cloning: boolean
  can_use_professional_voice_cloning: boolean
  currency?: Currency | null
  current_overage: Price
  status: SubscriptionStatusType
  billing_period?: BillingPeriod | null
  character_refresh_period?: CharacterRefreshPeriod | null
}
type SeatType = 'workspace_admin' | 'workspace_member' | 'workspace_lite_member'
type UserResponseModel = {
  user_id: string
  workspace_id: string
  subscription: SubscriptionResponseModel
  is_new_user: boolean
  can_use_delayed_payment_methods: boolean
  is_onboarding_completed: boolean
  is_onboarding_checklist_completed: boolean
  show_compliance_terms?: boolean
  first_name?: string | null
  email: string
  picture?: string | null
  is_api_key_hashed?: boolean
  xi_api_key_preview?: string | null
  referral_link_code?: string | null
  partnerstack_partner_default_link?: string | null
  created_at: number
  seat_type: SeatType
}
type DiscountResponseModel = {
  discount_percent_off?: number | null
  discount_amount_off?: number | null
}
type InvoiceResponseModel = {
  amount_due_cents: number
  subtotal_cents?: number | null
  tax_cents?: number | null
  discount_percent_off?: number | null
  discount_amount_off?: number | null
  discounts: DiscountResponseModel[]
  next_payment_attempt_unix: number
  payment_intent_status:
    | 'canceled'
    | 'processing'
    | 'requires_action'
    | 'requires_capture'
    | 'requires_confirmation'
    | 'requires_payment_method'
    | 'succeeded'
    | null
  payment_intent_statusses: (
    | 'canceled'
    | 'processing'
    | 'requires_action'
    | 'requires_capture'
    | 'requires_confirmation'
    | 'requires_payment_method'
    | 'succeeded'
  )[]
}
type PendingSubscriptionSwitchResponseModel = {
  kind?: 'change'
  next_tier:
    | 'free'
    | 'starter'
    | 'go'
    | 'creator'
    | 'pro'
    | 'growing_business'
    | 'scale_2024_08_10'
    | 'grant_tier_1_2025_07_23'
    | 'grant_tier_2_2025_07_23'
    | 'grant'
    | 'trial'
    | 'enterprise'
  next_billing_period: BillingPeriod
  timestamp_seconds: number
}
type PendingCancellationResponseModel = { kind?: 'cancellation'; timestamp_seconds: number }
type ExtendedSubscriptionResponseModel = {
  tier: string
  character_count: number
  character_limit: number
  max_character_limit_extension: number | null
  max_credit_limit_extension: number | 'unlimited'
  can_extend_character_limit: boolean
  allowed_to_extend_character_limit: boolean
  next_character_count_reset_unix?: number | null
  voice_slots_used: number
  professional_voice_slots_used: number
  professional_voice_slots_used_in_workspace: number
  voice_limit: number
  max_voice_add_edits?: number | null
  voice_add_edit_counter: number
  professional_voice_limit: number
  can_extend_voice_limit: boolean
  can_use_instant_voice_cloning: boolean
  can_use_professional_voice_cloning: boolean
  currency?: Currency | null
  current_overage: Price
  status: SubscriptionStatusType
  billing_period?: BillingPeriod | null
  character_refresh_period?: CharacterRefreshPeriod | null
  next_invoice?: InvoiceResponseModel | null
  open_invoices: InvoiceResponseModel[]
  has_open_invoices: boolean
  cancels_immediately?: boolean
  pending_change?: PendingSubscriptionSwitchResponseModel | PendingCancellationResponseModel | null
  has_used_starter_coupon_on_account?: boolean
  has_used_creator_coupon_on_account?: boolean
  is_eligible_for_starter_promo?: boolean
}
type UserVoiceCollectionResponseModel = {
  collection_id: string
  title: string
  icon: string
  permission_on_resource: 'admin' | 'editor' | 'commenter' | 'viewer'
}
type GetUserVoiceCollectionsResponseModel = { collections: UserVoiceCollectionResponseModel[] }
type BodyCreateVoiceCollectionV1VoicesCollectionsPost = { title: string; icon: string }
type BodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatch = {
  title?: string | null
  icon?: string | null
}
type DeleteUserVoiceCollectionResponseModel = { collection_id: string }
type AddVoiceToUserVoiceCollectionResponseModel = { collection_id: string; voice_id: string }
type RemoveVoiceFromUserVoiceCollectionResponseModel = { collection_id: string; voice_id: string }
type EditVoiceSettingsResponseModel = { status: string }
type VoiceAccentResponseModel = { accent: string; language: string; code: string; name: string }
type GetVoiceAccentsResponseModel = { accents: VoiceAccentResponseModel[] }
type GetVoicesResponseModel = { voices: VoiceResponseModel[] }
type DeleteVoiceResponseModel = { status: string }
type BodyEditVoiceV1VoicesVoiceIdEditPost = {
  name: string
  files?: File[]
  remove_background_noise?: boolean
  description?: string | null
  labels?: { [key: string]: string } | string | null
  moderate_metadata?: boolean
}
type EditVoiceResponseModel = { status: string }
type GetVoicesV2ResponseModel = {
  voices: VoiceResponseModel[]
  has_more: boolean
  total_count: number
  next_page_token?: string | null
}
type ReplicateVoiceToIsolatedEnvironmentRequestModel = {
  target_workspace_id: string
  preserve_voice_id?: boolean
}
type ReplicateVoiceToIsolatedEnvironmentResponseModel = { voice_id: string }
type BodyAddVoiceV1VoicesAddPost = {
  name: string
  files: File[]
  remove_background_noise?: boolean
  description?: string | null
  labels?: { [key: string]: string } | string | null
}
type LibraryVoiceMatchResponseModel = { library_voice_id: string; public_owner_id: string }
type AddVoiceIVCResponseModel = {
  voice_id: string
  requires_verification: boolean
  library_voice_match?: LibraryVoiceMatchResponseModel | null
}
type BodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPost = {
  new_name: string
  bookmarked?: boolean
}
type AddVoiceResponseModel = { voice_id: string }
type PodcastConversationModeData = { host_voice_id: string; guest_voice_id: string }
type PodcastConversationMode = { type: 'conversation'; conversation: PodcastConversationModeData }
type PodcastBulletinModeData = { host_voice_id: string }
type PodcastBulletinMode = { type: 'bulletin'; bulletin: PodcastBulletinModeData }
type PodcastTextSource = { type: 'text'; text: string }
type PodcastURLSource = { type: 'url'; url: string }
type QualityPresetType = 'standard' | 'high' | 'ultra' | 'ultra_lossless'
type BodyCreatePodcastV1StudioPodcastsPost = {
  model_id: string
  mode: PodcastConversationMode | PodcastBulletinMode
  source: PodcastTextSource | PodcastURLSource | (PodcastTextSource | PodcastURLSource)[]
  quality_preset?: QualityPresetType | null
  duration_scale?: 'short' | 'default' | 'long'
  language?: string | null
  intro?: string | null
  outro?: string | null
  instructions_prompt?: string | null
  highlights?: string[] | null
  callback_url?: string | null
  apply_text_normalization?: 'auto' | 'on' | 'off' | 'apply_english' | null
}
type ProjectCreationMetaType =
  | 'blank'
  | 'generate_podcast'
  | 'auto_assign_voices'
  | 'dub_video'
  | 'import_speech'
type ProjectCreationMetaResponseModel = {
  creation_progress: number
  status: 'draft' | 'pending' | 'creating' | 'finished' | 'failed'
  type: ProjectCreationMetaType
}
type CaptionStyleTemplateModel = { key: string; label: string; requires_high_fps?: boolean }
type StudioTextStyleShadowModel = {
  enabled: boolean
  color: string
  opacity: number
  blur: number
  offset_x: number
  offset_y: number
}
type StudioTextStyleOutlineModel = {
  enabled: boolean
  color: string
  opacity: number
  width: number
}
type CaptionStyleSectionAnimationModel = {
  enter_type:
    | 'none'
    | 'fade'
    | 'scale'
    | 'pop'
    | 'slide_up'
    | 'slide_down'
    | 'slam'
    | 'scale_down'
    | 'slide_in'
  exit_type:
    | 'none'
    | 'fade'
    | 'scale'
    | 'pop'
    | 'slide_up'
    | 'slide_down'
    | 'slam'
    | 'scale_down'
    | 'slide_in'
}
type CaptionStyleWordAnimationModel = {
  enter_type:
    | 'none'
    | 'fade'
    | 'scale'
    | 'pop'
    | 'slide_up'
    | 'slide_down'
    | 'slam'
    | 'scale_down'
    | 'slide_in'
  exit_type:
    | 'none'
    | 'fade'
    | 'scale'
    | 'pop'
    | 'slide_up'
    | 'slide_down'
    | 'slam'
    | 'scale_down'
    | 'slide_in'
}
type CaptionStyleCharacterAnimationModel = {
  enter_type: 'none' | 'fade' | 'typewriter'
  exit_type: 'none' | 'fade'
}
type CaptionStyleHorizontalPlacementModel = {
  align: 'left' | 'center' | 'right'
  translate_pct: number
}
type CaptionStyleVerticalPlacementModel = {
  align: 'top' | 'center' | 'bottom'
  translate_pct: number
}
type CaptionStyleModel = {
  template?: CaptionStyleTemplateModel | null
  text_font?: string | null
  text_scale?: number | null
  text_color?: string | null
  text_align?: 'start' | 'center' | 'end' | null
  text_style?: 'normal' | 'italic' | null
  text_weight?: 'normal' | 'bold' | '900' | null
  text_transform?: 'none' | 'uppercase' | null
  text_blend_mode?: 'normal' | 'difference' | 'multiply' | null
  text_shadow?: StudioTextStyleShadowModel | null
  text_outline?: StudioTextStyleOutlineModel | null
  background_enabled?: boolean | null
  background_color?: string | null
  background_opacity?: number | null
  background_blur?: number | null
  background_border_radius?: number | null
  word_highlights_enabled?: boolean | null
  word_highlights_color?: string | null
  word_highlights_background_color?: string | null
  word_highlights_opacity?: number | null
  word_highlights_border_radius?: number | null
  word_highlights_blur?: number | null
  section_animation?: CaptionStyleSectionAnimationModel | null
  word_animation?: CaptionStyleWordAnimationModel | null
  character_animation?: CaptionStyleCharacterAnimationModel | null
  cursor_enabled?: boolean | null
  width_pct?: number | null
  horizontal_placement?: CaptionStyleHorizontalPlacementModel | null
  vertical_placement?: CaptionStyleVerticalPlacementModel | null
  auto_break_enabled?: boolean | null
  max_lines_per_section?: number | null
  max_words_per_line?: number | null
}
type StudioAgentToolSettingsModel = { skip_confirmation?: boolean }
type StudioAgentSettingsModel = { tool_settings?: { [key: string]: StudioAgentToolSettingsModel } }
type ProjectResponseModel = {
  project_id: string
  name: string
  create_date_unix: number
  created_by_user_id: string | null
  default_title_voice_ref_id: string
  default_paragraph_voice_ref_id: string
  default_model_id: string
  last_conversion_date_unix?: number | null
  can_be_downloaded: boolean
  title?: string | null
  author?: string | null
  description?: string | null
  genres?: string[] | null
  cover_image_url?: string | null
  target_audience?: 'children' | 'young adult' | 'adult' | 'all ages' | null
  language?: string | null
  content_type?: string | null
  original_publication_date?: string | null
  mature_content?: boolean | null
  isbn_number?: string | null
  volume_normalization: boolean
  state: 'creating' | 'default' | 'converting' | 'in_queue'
  access_level: 'admin' | 'editor' | 'commenter' | 'viewer'
  fiction?: 'fiction' | 'non-fiction' | null
  quality_check_on: boolean
  quality_check_on_when_bulk_convert: boolean
  creation_meta?: ProjectCreationMetaResponseModel | null
  source_type?: 'blank' | 'book' | 'article' | 'genfm' | 'video' | 'screenplay' | null
  chapters_enabled?: boolean | null
  captions_enabled?: boolean | null
  caption_style?: CaptionStyleModel | null
  caption_style_template_overrides?: { [key: string]: CaptionStyleModel } | null
  public_share_id?: string | null
  aspect_ratio?: '16:9' | '9:16' | '4:5' | '1:1' | null
  agent_settings?: StudioAgentSettingsModel | null
  default_title_voice_id: string
  default_paragraph_voice_id: string
}
type PodcastProjectResponseModel = { project: ProjectResponseModel }
type PronunciationDictionaryVersionLocatorDBModel = {
  pronunciation_dictionary_id: string
  version_id: string | null
}
type BodyCreatePronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPost = {
  pronunciation_dictionary_locators: PronunciationDictionaryVersionLocatorDBModel[]
  invalidate_affected_text?: boolean
}
type CreatePronunciationDictionaryResponseModel = { status: string }
type GetProjectsResponseModel = { projects: ProjectResponseModel[] }
type BodyCreateStudioProjectV1StudioProjectsPost = {
  name: string
  default_title_voice_id?: string | null
  default_paragraph_voice_id?: string | null
  default_model_id?: string | null
  from_url?: string | null
  from_document?: File | null
  from_content_json?: string
  quality_preset?: QualityPresetType | null
  title?: string | null
  author?: string | null
  description?: string | null
  genres?: string[]
  target_audience?: 'children' | 'young adult' | 'adult' | 'all ages' | null
  language?: string | null
  content_type?: string | null
  original_publication_date?: string | null
  mature_content?: boolean | null
  isbn_number?: string | null
  acx_volume_normalization?: boolean
  volume_normalization?: boolean
  pronunciation_dictionary_locators?: string[]
  callback_url?: string | null
  fiction?: 'fiction' | 'non-fiction' | null
  apply_text_normalization?: 'auto' | 'on' | 'off' | 'apply_english' | null
  auto_convert?: boolean
  auto_assign_voices?: boolean | null
  source_type?: 'blank' | 'book' | 'article' | 'genfm' | 'video' | 'screenplay' | null
  voice_settings?: string[]
  create_publishing_read?: boolean | null
}
type AddProjectResponseModel = { project: ProjectResponseModel }
type BodyUpdateStudioProjectV1StudioProjectsProjectIdPost = {
  name: string
  default_title_voice_id: string
  default_paragraph_voice_id: string
  title?: string | null
  author?: string | null
  isbn_number?: string | null
  volume_normalization?: boolean
}
type EditProjectResponseModel = { project: ProjectResponseModel }
type VoiceStatisticsResponseModel = {
  project_voice_ref_id: string
  characters_unconverted: number
  characters_converted: number
  credits_needed_to_convert?: number | null
  voice_id: string
}
type ChapterStatisticsResponseModel = {
  characters_unconverted: number
  characters_converted: number
  paragraphs_converted: number
  paragraphs_unconverted: number
  credits_needed_to_convert?: number | null
  voice_statistics?: VoiceStatisticsResponseModel[] | null
}
type ChapterResponseModel = {
  chapter_id: string
  name: string
  last_conversion_date_unix?: number | null
  conversion_progress?: number | null
  can_be_downloaded: boolean
  state: 'default' | 'converting'
  has_video?: boolean | null
  has_visual_content?: boolean | null
  voice_ids?: string[] | null
  statistics?: ChapterStatisticsResponseModel | null
  last_conversion_error?: string | null
}
type PronunciationDictionaryVersionResponseModel = {
  version_id: string
  version_rules_num: number
  pronunciation_dictionary_id: string
  dictionary_name: string
  version_name: string
  permission_on_resource: 'admin' | 'editor' | 'commenter' | 'viewer' | null
  created_by: string
  creation_time_unix: number
  archived_time_unix?: number | null
}
type PronunciationDictionaryLocatorResponseModel = {
  pronunciation_dictionary_id: string
  version_id: string | null
}
type ProjectVideoThumbnailSheetResponseModel = {
  start_thumbnail_index: number
  thumbnail_count: number
  signed_cloud_url: string
}
type PendingBlocksMetadataModel = { target_global_offset_ms: number | null; block_ids: string[] }
type PendingExternalAudiosMetadataModel = {
  target_global_offset_ms: number | null
  external_audio_ids: string[]
}
type PendingClipTask = {
  type: 'preprocessing' | 'speech_import' | 'dubbing' | 'video_to_music' | 'media_generation'
  progress?: number
  started_at_ms?: number
  updated_at_ms?: number
  metadata?: { [key: string]: unknown }
}
type StudioClipLocator = {
  project_id: string
  chapter_id: string
  clip_type: 'video' | 'image' | 'external_audio' | 'tts_node'
  clip_id: string
  block_id?: string | null
  preview_url?: string | null
}
type ReferenceVideo = {
  generation_id?: string | null
  content_asset_id?: string | null
  template_node_id?: string | null
  studio_clip?: StudioClipLocator | null
}
type GenerationSourceContext = {
  source_type?: 'generation'
  generation_id: string
  prompt?: string | null
  model_id: string
  model_provider?: string | null
  generation_session_id?: string | null
  session_iteration_id?: string | null
  model_parameters?: { [key: string]: unknown } | null
  extend_video?: ReferenceVideo | null
}
type VideoSubject = { name: string; description: string }
type VideoSegment = {
  start_ms: number
  end_ms: number
  description: string
  subjects?: string[]
  shot_type?: string | null
  camera_movement?: string | null
  transition_in?: string | null
  has_speech?: boolean
  has_music?: boolean
  pacing?: string | null
}
type VideoKeyMoment = { timestamp_ms: number; type: string; description: string }
type VideoAnalysisResult = {
  title: string
  description: string
  content_type?: string | null
  overall_pacing?: string | null
  subjects?: VideoSubject[]
  segments?: VideoSegment[]
  key_moments?: VideoKeyMoment[]
}
type VideoAnalysis = {
  status: 'processing' | 'completed' | 'failed'
  data: VideoAnalysisResult | null
  updated_at_ms?: number
}
type AssetTranscriptionData = {
  language_code: string
  text: string
  words: string[]
  word_start_times_ms: number[]
  word_end_times_ms: number[]
  word_speaker_ids: (string | null)[]
}
type AssetTranscription = {
  status: 'processing' | 'completed' | 'failed'
  data: AssetTranscriptionData | null
  updated_at_ms?: number
}
type CanvasPlacement = {
  x_relative?: number
  y_relative?: number
  scale_x?: number
  scale_y?: number
  pivot_x?: number
  pivot_y?: number
  skew_x?: number
  skew_y?: number
  crop_top?: number
  crop_right?: number
  crop_bottom?: number
  crop_left?: number
  flip_x?: boolean
  flip_y?: boolean
}
type ClipAnimation = {
  enter_effect?:
    | 'none'
    | 'fade'
    | 'float'
    | 'gentle_float'
    | 'zoom_in'
    | 'drop'
    | 'slide_left'
    | 'slide_right'
    | 'slide_up'
    | 'slide_down'
    | 'pop'
    | 'bounce'
    | 'spin'
    | 'slide_bounce'
  enter_duration_ms?: number
  exit_effect?:
    | 'none'
    | 'fade'
    | 'float'
    | 'gentle_float'
    | 'zoom_in'
    | 'drop'
    | 'slide_left'
    | 'slide_right'
    | 'slide_up'
    | 'slide_down'
    | 'pop'
    | 'bounce'
    | 'spin'
    | 'slide_bounce'
  exit_duration_ms?: number
}
type ProjectVideoResponseModel = {
  video_id: string
  filename: string
  signed_url: string | null
  signed_preview_url: string | null
  offset_ms: number
  duration_ms: number
  volume_gain_db: number
  muted: boolean
  fade_in_ms?: number
  fade_out_ms?: number
  width: number
  height: number
  codec: string
  order: string
  created_at_ms: number
  updated_at_ms: number
  error?: string | null
  thumbnail_interval_seconds: number
  thumbnail_size: unknown[]
  thumbnail_sheets: ProjectVideoThumbnailSheetResponseModel[]
  start_time_ms: number
  end_time_ms: number | null
  asset_preview_signed_url?: string | null
  source_video_id?: string | null
  source_asset_id?: string | null
  source_platform_asset_id?: string | null
  pending_blocks_metadata?: PendingBlocksMetadataModel | null
  pending_external_audios_metadata?: PendingExternalAudiosMetadataModel | null
  speech_imported?: boolean
  pending_task?: PendingClipTask | null
  audio_track_ready?: boolean
  export_format_ready?: boolean
  current_snapshot_id?: string | null
  source_context?: GenerationSourceContext | null
  analysis?: VideoAnalysis | null
  transcription?: AssetTranscription | null
  type?: 'video'
  canvas_placement?: CanvasPlacement
  animation?: ClipAnimation
  playback_speed?: number
  opacity?: number
  track_id?: string
  preview_job_progress: number
  import_speech_progress: number | null
}
type SongSourceContext = {
  source_type?: 'song'
  song_id: string
  chat_id?: string | null
  title?: string | null
  description?: string | null
  genres?: string[]
  languages?: string[]
  is_explicit?: boolean | null
  bpm?: number | null
  generation_settings?: { [key: string]: unknown } | null
}
type MusicExploreSongSourceContext = {
  source_type?: 'music_explore_song'
  music_explore_song_id: string
  title?: string | null
  description?: string | null
  bpm?: number | null
  vocals?: string | null
  lyrics?: string | null
}
type SfxSourceContext = {
  source_type?: 'sfx'
  sound_generation_history_item_id?: string | null
  text?: string | null
  generation_config?: { [key: string]: unknown } | null
}
type AudioSegment = {
  start_ms: number
  end_ms: number
  description: string
  segment_type?: string | null
  has_speech?: boolean
  has_music?: boolean
  pacing?: string | null
}
type AudioKeyMoment = { timestamp_ms: number; type: string; description: string }
type AudioAnalysisResult = {
  title: string
  description: string
  content_type?: string | null
  overall_pacing?: string | null
  segments?: AudioSegment[]
  key_moments?: AudioKeyMoment[]
}
type AudioAnalysis = {
  status: 'processing' | 'completed' | 'failed'
  data: AudioAnalysisResult | null
  updated_at_ms?: number
}
type ProjectExternalAudioResponseModel = {
  external_audio_id: string
  filename: string
  signed_url: string | null
  offset_ms: number
  duration_ms: number
  start_time_ms: number
  end_time_ms: number | null
  order: string
  track_id: string
  created_at_ms: number
  updated_at_ms: number
  volume_gain_db?: number
  muted?: boolean
  fade_in_ms?: number
  fade_out_ms?: number
  source_external_audio_id?: string | null
  source_asset_id?: string | null
  source_platform_asset_id?: string | null
  pending_blocks_metadata?: PendingBlocksMetadataModel | null
  pending_external_audios_metadata?: PendingExternalAudiosMetadataModel | null
  speech_imported?: boolean
  pending_task?: PendingClipTask | null
  error?: string | null
  current_snapshot_id?: string | null
  source_context?: (SongSourceContext | MusicExploreSongSourceContext | SfxSourceContext) | null
  analysis?: AudioAnalysis | null
  transcription?: AssetTranscription | null
  type?: 'audio'
  import_speech_progress: number | null
}
type ImageSubject = { name: string; description: string }
type ImageAnalysisResult = {
  title: string
  description: string
  content_type?: string | null
  mood_and_style?: string | null
  composition_notes?: string | null
  visible_text?: string | null
  subjects?: ImageSubject[]
}
type ImageAnalysis = {
  status: 'processing' | 'completed' | 'failed'
  data: ImageAnalysisResult | null
  updated_at_ms?: number
}
type ProjectImageResponseModel = {
  image_id: string
  filename: string
  signed_url?: string | null
  thumbnail_signed_url?: string | null
  type?: 'image'
  source?: 'upload'
  file_size_bytes: number
  width: number
  height: number
  track_id?: string
  offset_ms: number
  duration_ms: number
  order: string
  canvas_placement: CanvasPlacement
  animation?: ClipAnimation
  opacity?: number
  created_at_ms: number
  updated_at_ms: number
  current_snapshot_id?: string | null
  source_asset_id?: string | null
  source_platform_asset_id?: string | null
  error?: string | null
  pending_task?: PendingClipTask | null
  analysis?: ImageAnalysis | null
}
type ProjectVoiceResponseModel = {
  project_voice_ref_id: string
  voice_id: string
  alias: string
  stability: number
  similarity_boost: number
  style: number
  is_pinned: boolean
  use_speaker_boost: boolean
  volume_gain: number
  speed: number
}
type ReadMetadataChapterDBModel = {
  chapter_name: string
  word_count: number
  char_count: number
  starting_char_offset: number
  has_parsed_html?: boolean
  has_summary?: boolean
  duration_seconds?: number | null
  file_number?: string | null
  is_fallback_name?: boolean
  chapter_id?: string | null
}
type ReadLegalTerms = {
  terms?: string | null
  start_date?: string | null
  end_date?: string | null
}
type Contributor = { name: string; role: string; bio?: string | null; profile_id?: string | null }
type PreviewAudioDBModel = {
  voice_id?: string | null
  text?: string | null
  audio_url: string
  hls_manifest_url?: string | null
  dash_manifest_url?: string | null
  is_auto_generated?: boolean | null
  generated_at_unix?: number | null
}
type SampleConfigDBModel = {
  is_sample?: boolean
  parent_id?: string | null
  parent_type?: 'read' | 'collection' | null
  chapter_ids?: string[] | null
}
type ReviewResponseModel = {
  review_status: 'approved' | 'edits_required' | 'rejected'
  reviewed_at_unix: number
  reviewed_by?: string | null
  reject_reasons?:
    | (
        | 'lacks_structure'
        | 'doesnt_open'
        | 'not_literary_work'
        | 'language_not_supported'
        | 'too_short'
        | 'duplicate'
        | 'promotional'
        | 'formatting_issues'
        | 'low_quality'
        | 'metadata_incomplete'
        | 'metadata_inaccurate'
        | 'typos'
        | 'review_error'
        | 'spam'
        | 'legal_violation'
        | 'content_policy'
        | 'public_domain'
        | 'other'
      )[]
    | null
  scores_breakdown?: { [key: string]: number } | null
  rejected_details?: string | null
  explanation?: string | null
}
type DirectPublishingReadResponseModel = {
  read_id: string
  created_at_unix: number
  updated_at_unix: number
  word_count: number
  char_count: number
  chapters: ReadMetadataChapterDBModel[]
  title?: string | null
  author?: string | null
  description?: string | null
  article_image_url?: string | null
  language?: string | null
  locale?: string | null
  display_mode?: 'text' | 'audio-only' | 'text-with-audio' | null
  genre?:
    | (
        | 'Fantasy'
        | 'Romance'
        | 'Science Fiction'
        | 'Mystery and Thriller'
        | 'Action and Adventure'
        | 'Dystopia'
        | 'Business and Economics'
        | 'Technology'
        | 'Christian & Inspirational'
        | 'Horror'
        | 'Biography and Memoir'
        | 'Education and Learning'
        | 'History'
        | "Children's Literature"
        | 'Young Adult'
        | 'Fairy Tales and Folklore'
        | 'Fan Fiction'
        | 'General Fiction'
        | 'Health and Wellness'
        | 'Historical Fiction'
        | 'Humor'
        | 'Literary Classics'
        | 'Philosophy'
        | 'Poetry'
        | 'Politics and Government'
        | 'Psychology'
        | 'Science and Nature'
        | 'Self-Help'
        | 'Spirituality and Religion'
        | 'Travel'
        | 'True Crime'
        | 'Other'
      )[]
    | null
  fiction?: string | null
  content_type?: string | null
  original_file_type?: string | null
  target_audience?: 'children' | 'young adult' | 'adult' | 'all ages' | null
  mature_content?: boolean | null
  safesearch_adult?: boolean | null
  origin?: string | null
  publication_date?: string | null
  isbn?: string | null
  ean?: string | null
  legal_terms?: ReadLegalTerms | null
  content_guidelines_terms?: ReadLegalTerms | null
  last_updated_from_project_unix?: number | null
  publishing_project_id?: string | null
  publishing_state?: string
  publisher_profile_id?: string | null
  quality_score?: number | null
  publisher?: string | null
  copyright?: string | null
  subtitle?: string | null
  distribution_territories?: string[] | null
  edition?: string | null
  contributors?: Contributor[] | null
  payout_type?: 'none' | 'engagement_based' | 'fixed_payout' | null
  list_price?: number | null
  currency?: 'usd' | null
  original_audio_project_export_id?: string | null
  original_audio_document_id?: string | null
  series_id?: string | null
  volume?: number | null
  published_at_unix?: number | null
  read_slug?: string | null
  preview_audio_object?: PreviewAudioDBModel | null
  sample_config?: SampleConfigDBModel | null
  review?: ReviewResponseModel | null
  voice_id?: string | null
  can_use_assistant?: boolean
  is_voice_changer_on?: boolean
  restricted_to_user_email_domains?: string[] | null
}
type ProjectExtendedResponseModel = {
  project_id: string
  name: string
  create_date_unix: number
  created_by_user_id: string | null
  default_title_voice_ref_id: string
  default_paragraph_voice_ref_id: string
  default_model_id: string
  last_conversion_date_unix?: number | null
  can_be_downloaded: boolean
  title?: string | null
  author?: string | null
  description?: string | null
  genres?: string[] | null
  cover_image_url?: string | null
  target_audience?: 'children' | 'young adult' | 'adult' | 'all ages' | null
  language?: string | null
  content_type?: string | null
  original_publication_date?: string | null
  mature_content?: boolean | null
  isbn_number?: string | null
  volume_normalization: boolean
  state: 'creating' | 'default' | 'converting' | 'in_queue'
  access_level: 'admin' | 'editor' | 'commenter' | 'viewer'
  fiction?: 'fiction' | 'non-fiction' | null
  quality_check_on: boolean
  quality_check_on_when_bulk_convert: boolean
  creation_meta?: ProjectCreationMetaResponseModel | null
  source_type?: 'blank' | 'book' | 'article' | 'genfm' | 'video' | 'screenplay' | null
  chapters_enabled?: boolean | null
  captions_enabled?: boolean | null
  caption_style?: CaptionStyleModel | null
  caption_style_template_overrides?: { [key: string]: CaptionStyleModel } | null
  public_share_id?: string | null
  aspect_ratio?: '16:9' | '9:16' | '4:5' | '1:1' | null
  agent_settings?: StudioAgentSettingsModel | null
  quality_preset: QualityPresetType
  chapters: ChapterResponseModel[]
  pronunciation_dictionary_versions: PronunciationDictionaryVersionResponseModel[]
  pronunciation_dictionary_locators: PronunciationDictionaryLocatorResponseModel[]
  apply_text_normalization: 'auto' | 'on' | 'off' | 'apply_english'
  experimental?: { [key: string]: unknown }
  assets: (
    | ProjectVideoResponseModel
    | ProjectExternalAudioResponseModel
    | ProjectImageResponseModel
  )[]
  voices: ProjectVoiceResponseModel[]
  base_voices?: VoiceResponseModel[] | null
  publishing_read?: DirectPublishingReadResponseModel | null
  default_title_voice_id: string
  default_paragraph_voice_id: string
}
type DeleteProjectResponseModel = { status: string }
type BodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPost = {
  from_url?: string | null
  from_document?: File | null
  from_content_json?: string
  auto_convert?: boolean
}
type ConvertProjectResponseModel = { status: string }
type ProjectSnapshotResponseModel = {
  project_snapshot_id: string
  project_id: string
  created_at_unix: number
  name: string
  audio_upload?: { [key: string]: unknown } | null
  zip_upload?: { [key: string]: unknown } | null
}
type ProjectSnapshotsResponseModel = { snapshots: ProjectSnapshotResponseModel[] }
type CharacterAlignmentModel = {
  characters: string[]
  character_start_times_seconds: number[]
  character_end_times_seconds: number[]
}
type ProjectSnapshotExtendedResponseModel = {
  project_snapshot_id: string
  project_id: string
  created_at_unix: number
  name: string
  audio_upload?: { [key: string]: unknown } | null
  zip_upload?: { [key: string]: unknown } | null
  character_alignments: CharacterAlignmentModel[]
  audio_duration_secs: number
}
type BodyStreamStudioProjectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPost = {
  convert_to_mpeg?: boolean
}
type GetChaptersResponseModel = { chapters: ChapterResponseModel[] }
type BodyCreateChapterV1StudioProjectsProjectIdChaptersPost = {
  name: string
  from_url?: string | null
}
type ChapterContentBlockTtsNodeResponseModel = {
  type: 'tts_node'
  project_voice_ref_id: string
  text: string
  voice_id: string
}
type ChapterContentBlockExtendableNodeResponseModel = { type: '_other' }
type ChapterContentBlockResponseModel = {
  block_id: string
  nodes: (
    | ChapterContentBlockTtsNodeResponseModel
    | ChapterContentBlockExtendableNodeResponseModel
  )[]
}
type ChapterContentResponseModel = { blocks: ChapterContentBlockResponseModel[] }
type ChapterWithContentResponseModel = {
  chapter_id: string
  name: string
  last_conversion_date_unix?: number | null
  conversion_progress?: number | null
  can_be_downloaded: boolean
  state: 'default' | 'converting'
  has_video?: boolean | null
  has_visual_content?: boolean | null
  voice_ids?: string[] | null
  statistics?: ChapterStatisticsResponseModel | null
  last_conversion_error?: string | null
  content: ChapterContentResponseModel
}
type AddChapterResponseModel = { chapter: ChapterWithContentResponseModel }
type ChapterContentParagraphTtsNodeInputModel = { type: 'tts_node'; text: string; voice_id: string }
type ChapterContentBlockInputModel = {
  sub_type?: 'p' | 'h1' | 'h2' | 'h3' | null
  nodes: ChapterContentParagraphTtsNodeInputModel[]
  block_id?: string | null
}
type ChapterContentInputModel = { blocks: ChapterContentBlockInputModel[] }
type BodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPost = {
  name?: string | null
  content?: ChapterContentInputModel | null
}
type EditChapterResponseModel = { chapter: ChapterWithContentResponseModel }
type DeleteChapterResponseModel = { status: string }
type ConvertChapterResponseModel = { status: string }
type ChapterSnapshotResponseModel = {
  chapter_snapshot_id: string
  project_id: string
  chapter_id: string
  created_at_unix: number
  name: string
}
type ChapterSnapshotsResponseModel = { snapshots: ChapterSnapshotResponseModel[] }
type ChapterSnapshotExtendedResponseModel = {
  chapter_snapshot_id: string
  project_id: string
  chapter_id: string
  created_at_unix: number
  name: string
  character_alignments: CharacterAlignmentModel[]
}
type BodyStreamChapterAudioV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPost =
  { convert_to_mpeg?: boolean }
type ProjectMutedTracksResponseModel = { chapter_ids: string[] }
type BodyCreatesAudioNativeEnabledProjectV1AudioNativePost = {
  name: string
  image?: string | null
  author?: string | null
  title?: string | null
  small?: boolean
  text_color?: string | null
  background_color?: string | null
  sessionization?: number
  voice_id?: string | null
  model_id?: string | null
  file?: File
  auto_convert?: boolean
  apply_text_normalization?: 'auto' | 'on' | 'off' | 'apply_english' | null
  pronunciation_dictionary_locators?: string[]
}
type AudioNativeCreateProjectResponseModel = {
  project_id: string
  converting: boolean
  html_snippet: string
}
type AudioNativeProjectSettingsResponseModel = {
  title: string
  image: string
  author: string
  small: boolean
  text_color: string
  background_color: string
  sessionization: number
  audio_path?: string | null
  audio_url?: string | null
  status?: 'processing' | 'ready'
}
type GetAudioNativeProjectSettingsResponseModel = {
  enabled: boolean
  snapshot_id?: string | null
  settings?: AudioNativeProjectSettingsResponseModel | null
}
type BodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPost = {
  file?: File
  auto_convert?: boolean
  auto_publish?: boolean
}
type AudioNativeEditContentResponseModel = {
  project_id: string
  converting: boolean
  publishing: boolean
  html_snippet: string
}
type BodyUpdateAudioNativeContentFromURLV1AudioNativeContentPost = {
  url: string
  author?: string | null
  title?: string | null
}
type BodyCreateDubbingProjectV1DubbingProjectPost = {
  file?: File | null
  source_url?: string | null
  reference?: string | null
  source_language?: string | null
  model_id?: 'dubbing_v1' | 'dubbing_v2' | string | null
  keyterms?: string[]
  webhook_ids?: string[]
  target_language?: string | null
  transcript?: File | null
}
type DubbingSourceMediaInfo = {
  filename?: string | null
  duration_s?: number | null
  has_video?: boolean | null
  mime_type?: string | null
}
type DubbingError = { code: string; message: string; retryable: boolean }
type VoicesNotPermittedWarning = {
  type: 'voices_not_permitted'
  speaker_ids: string[]
  message: string
}
type DubbingProjectResponse = {
  project_id: string
  status: 'queued' | 'preparing' | 'processing' | 'ready' | 'failed'
  reference?: string | null
  source_language?: string | null
  model_id?: string | null
  media?: DubbingSourceMediaInfo | null
  language_ids?: string[]
  webhook_ids?: string[]
  revision: number
  error?: DubbingError | null
  warnings?: VoicesNotPermittedWarning[]
  created_at: string
  updated_at: string
}
type DubbingProjectListResponse = {
  projects: DubbingProjectResponse[]
  next_cursor?: string | null
}
type VoiceSettings = { cloning_strength?: number }
type BodyCreateDubbingLanguageTargetV1DubbingProjectProjectIdLanguagePost = {
  target_language: string
  voice_settings?: VoiceSettings | null
  translations?: { [key: string]: string } | null
}
type DubbingLanguageOutputs = { lossless_audio?: string | null; subtitles?: string | null }
type DubbingLanguageResponse = {
  language_id: string
  project_id: string
  target_language: string
  status: 'queued' | 'processing' | 'completed' | 'stale' | 'failed'
  model_id?: string | null
  voice_settings?: VoiceSettings | null
  outputs?: DubbingLanguageOutputs | null
  revision: number
  output_revision?: number | null
  error?: DubbingError | null
  warnings?: VoicesNotPermittedWarning[]
  created_at: string
  updated_at: string
}
type DubbingLanguageListResponse = {
  languages: DubbingLanguageResponse[]
  next_cursor?: string | null
}
type DubbingTranscriptSegment = {
  id: string
  text: string
  speaker_id: string
  start_s: number
  end_s: number
  external_id?: string | null
}
type DubbingSourceTranscriptResponse = {
  language?: string | null
  segments: DubbingTranscriptSegment[]
  revision: number
}
type DubbingSegmentUpdateRequest = {
  text?: string | null
  speaker_id?: string | null
  start_s?: number | null
  end_s?: number | null
}
type DubbingSourceSegmentUpdateResponse = { segment: DubbingTranscriptSegment; revision: number }
type DubbingTranscriptRevisionResponse = { revision: number }
type DubbingBulkSegmentUpdateRequest = { segments: { [key: string]: DubbingSegmentUpdateRequest } }
type DubbingBulkSourceSegmentUpdateResponse = {
  segments: DubbingTranscriptSegment[]
  revision: number
}
type DubbingSegmentCreateRequest = {
  text: string
  speaker_id: string
  start_s: number
  end_s: number
}
type DubbingTargetTranscriptSegment = {
  id: string
  speaker_id: string
  start_s: number
  end_s: number
  source_text: string
  translation?: string | null
}
type DubbingTargetTranscriptResponse = {
  source_language?: string | null
  target_language: string
  segments: DubbingTargetTranscriptSegment[]
  revision: number
}
type DubbingTargetSegmentUpdateRequest = { translation?: string | null }
type DubbingTargetSegmentUpdateResponse = {
  segment: DubbingTargetTranscriptSegment
  revision: number
}
type DubbingBulkTargetSegmentUpdateRequest = {
  segments: { [key: string]: DubbingTargetSegmentUpdateRequest }
}
type DubbingBulkTargetSegmentUpdateResponse = {
  segments: DubbingTargetTranscriptSegment[]
  revision: number
}
type BodyRegenerateDubbingTargetV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegeneratePost =
  { [key: string]: unknown }
type DubbingRegenerateResponse = {
  regenerated_segment_ids: string[]
  regenerated_seconds: number
  charged_seconds: number
  free_regeneration_seconds_remaining: number
}
type DubbingMediaReference = {
  src: string
  content_type: string
  bucket_name: string
  random_path_slug: string
  duration_secs: number
  is_audio: boolean
  url: string
}
type SpeakerTrack = {
  id: string
  media_ref: DubbingMediaReference
  speaker_name: string
  voices: { [key: string]: string }
  segments: string[]
}
type SegmentSubtitleFrame = { start_time: number; end_time: number; lines: string[] }
type DubbedSegment = {
  start_time: number
  end_time: number
  text: string | null
  subtitles: SegmentSubtitleFrame[]
  audio_stale: boolean
  media_ref: DubbingMediaReference | null
}
type SpeakerSegment = {
  id: string
  start_time: number
  end_time: number
  text: string
  subtitles: SegmentSubtitleFrame[]
  dubs: { [key: string]: DubbedSegment }
}
type RenderType = 'mp4' | 'aac' | 'mp3' | 'wav' | 'aaf' | 'tracks_zip' | 'clips_zip' | 'zip'
type Render = {
  id: string
  version: number
  language: string | null
  type: RenderType | null
  media_ref: DubbingMediaReference | null
  status: 'complete' | 'processing' | 'failed'
}
type DubbingResource = {
  id: string
  version: number
  source_language: string
  target_languages: string[]
  input: DubbingMediaReference
  background: DubbingMediaReference | null
  foreground: DubbingMediaReference | null
  speaker_tracks: { [key: string]: SpeakerTrack }
  speaker_segments: { [key: string]: SpeakerSegment }
  renders: { [key: string]: Render }
}
type BodyAddALanguageToTheResourceV1DubbingResourceDubbingIdLanguagePost = {
  language: string | null
}
type LanguageAddedResponse = { version: number }
type SegmentCreatePayload = {
  start_time: number
  end_time: number
  text?: string | null
  translations?: { [key: string]: string } | null
}
type SegmentCreateResponse = { version: number; new_segment: string }
type SegmentUpdatePayload = {
  start_time?: number | null
  end_time?: number | null
  text?: string | null
}
type SegmentUpdateResponse = { version: number }
type BodyMoveSegmentsBetweenSpeakersV1DubbingResourceDubbingIdMigrateSegmentsPost = {
  segment_ids: string[]
  speaker_id: string
}
type SegmentMigrationResponse = { version: number }
type SegmentDeleteResponse = { version: number }
type BodyTranscribesSegmentsV1DubbingResourceDubbingIdTranscribePost = { segments: string[] }
type SegmentTranscriptionResponse = { version: number }
type BodyTranslatesAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdTranslatePost = {
  segments: string[]
  languages: string[] | null
}
type SegmentTranslationResponse = { version: number }
type BodyDubsAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdDubPost = {
  segments: string[]
  languages: string[] | null
}
type SegmentDubResponse = { version: number }
type BodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatch = {
  speaker_name?: string | null
  voice_id?: string | null
  voice_stability?: number | null
  voice_similarity?: number | null
  voice_style?: number | null
  languages?: string[] | null
}
type SpeakerUpdatedResponse = { version: number }
type BodyCreateANewSpeakerV1DubbingResourceDubbingIdSpeakerPost = {
  speaker_name?: string | null
  voice_id?: string | null
  voice_stability?: number | null
  voice_similarity?: number | null
  voice_style?: number | null
}
type SpeakerCreatedResponse = { version: number; speaker_id: string }
type VOICECATEGORY = 'premade' | 'cloned' | 'generated' | 'professional'
type SimilarVoice = {
  voice_id: string
  name: string
  category: VOICECATEGORY
  description?: string | null
  preview_url?: string | null
}
type SimilarVoicesForSpeakerResponse = { voices: SimilarVoice[] }
type BodyRenderAudioOrVideoForTheGivenLanguageV1DubbingResourceDubbingIdRenderLanguagePost = {
  render_type: RenderType
  normalize_volume?: boolean | null
}
type DubbingRenderResponseModel = { version: number; render_id: string }
type DubbingMediaMetadata = { content_type: string; duration: number }
type DubbingMetadataResponse = {
  dubbing_id: string
  name: string
  status: string
  source_language: string | null
  target_languages: string[]
  editable?: boolean
  created_at: string
  media_metadata?: DubbingMediaMetadata | null
  error?: string | null
}
type DubbingMetadataPageResponseModel = {
  dubs: DubbingMetadataResponse[]
  next_cursor: string | null
  has_more: boolean
}
type BodyDubAVideoOrAnAudioFileV1DubbingPost = {
  file?: File | null
  csv_file?: File | null
  foreground_audio_file?: File | null
  background_audio_file?: File | null
  name?: string | null
  source_url?: string | null
  source_lang?: string
  target_lang?: string | null
  target_accent?: string | null
  num_speakers?: number
  watermark?: boolean
  start_time?: number | null
  end_time?: number | null
  highest_resolution?: boolean
  drop_background_audio?: boolean
  use_profanity_filter?: boolean | null
  dubbing_studio?: boolean
  disable_voice_cloning?: boolean
  mode?: 'automatic' | 'manual'
  csv_fps?: number | null
}
type DoDubbingResponseModel = { dubbing_id: string; expected_duration_sec: number }
type DeleteDubbingResponseModel = { status: string }
type DubbingTranscriptCharacter = { text?: string; start_s?: number; end_s?: number }
type DubbingTranscriptWord = {
  text?: string
  word_type?: string
  start_s?: number
  end_s?: number
  characters?: DubbingTranscriptCharacter[]
}
type DubbingTranscriptUtterance = {
  text?: string
  speaker_id?: string
  start_s?: number
  end_s?: number
  words?: DubbingTranscriptWord[]
}
type DubbingTranscriptResponseModel = { language: string; utterances: DubbingTranscriptUtterance[] }
type DubbingTranscript = { language: string; utterances: DubbingTranscriptUtterance[] }
type DubbingTranscriptsResponseModel = {
  transcript_format: 'srt' | 'webvtt' | 'json'
  srt?: string | null
  webvtt?: string | null
  json?: DubbingTranscript | null
}
type LanguageResponseModel = { language_id: string; name: string }
type ModelRatesResponseModel = {
  character_cost_multiplier: number
  cost_discount_multiplier?: number
}
type ModelResponseModel = {
  model_id: string
  name: string
  can_be_finetuned: boolean
  can_do_text_to_speech: boolean
  can_do_voice_conversion: boolean
  can_use_style: boolean
  can_use_speaker_boost: boolean
  serves_pro_voices: boolean
  token_cost_factor: number
  description: string
  requires_alpha_access: boolean
  max_characters_request_free_user: number
  max_characters_request_subscribed_user: number
  maximum_text_length_per_request: number
  languages: LanguageResponseModel[]
  model_rates: ModelRatesResponseModel
  concurrency_group: string
}
type BodyCheckWatermarkV1ContentProvenanceWatermarkPost = { file: File; version?: string | null }
type WatermarkDetails = {
  product?: string | null
  model?: string | null
  generated_at?: string | null
  unique_id?: string | null
}
type WatermarkCheck = { is_detected: boolean; details: WatermarkDetails | null }
type BodyGetSimilarLibraryVoicesV1SimilarVoicesPost = {
  audio_file?: File
  similarity_threshold?: number | null
  top_k?: number | null
}
type LibraryVoiceResponseModel = {
  public_owner_id: string
  voice_id: string
  date_unix: number
  name: string
  accent: string
  gender: string
  age: string
  descriptive: string
  use_case: string
  category: 'generated' | 'cloned' | 'premade' | 'professional' | 'famous' | 'high_quality'
  language?: string | null
  locale?: string | null
  description?: string | null
  preview_url?: string | null
  usage_character_count_1y: number
  usage_character_count_7d: number
  play_api_usage_character_count_1y: number
  cloned_by_count: number
  rate?: number | null
  fiat_rate?: number | null
  free_users_allowed: boolean
  live_moderation_enabled: boolean
  featured: boolean
  verified_languages?: VerifiedVoiceLanguageResponseModel[] | null
  notice_period?: number | null
  instagram_username?: string | null
  twitter_username?: string | null
  youtube_username?: string | null
  tiktok_username?: string | null
  image_url?: string | null
  is_added_by_user?: boolean | null
  is_bookmarked?: boolean | null
}
type GetLibraryVoicesResponseModel = {
  voices: LibraryVoiceResponseModel[]
  has_more: boolean
  total_count?: number
  last_sort_id?: string | null
}
type BreakdownTypes =
  | 'none'
  | 'voice'
  | 'voice_multiplier'
  | 'user'
  | 'groups'
  | 'api_keys'
  | 'all_api_keys'
  | 'product_type'
  | 'model'
  | 'resource'
  | 'request_queue'
  | 'region'
  | 'subresource_id'
  | 'reporting_workspace_id'
  | 'has_api_key'
  | 'request_source'
type UsageAggregationInterval = 'hour' | 'day' | 'week' | 'month' | 'cumulative'
type MetricType =
  | 'credits'
  | 'tts_characters'
  | 'minutes_used'
  | 'request_count'
  | 'ttfb_avg'
  | 'ttfb_p95'
  | 'fiat_units_spent'
  | 'concurrency'
  | 'concurrency_average'
type UsageCharactersResponseModel = { time: number[]; usage: { [key: string]: number[] } }
type BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePost = {
  name: string
  file?: File | null
  description?: string | null
  workspace_access?: 'admin' | 'editor' | 'commenter' | 'viewer' | null
}
type AddPronunciationDictionaryResponseModel = {
  id: string
  name: string
  created_by: string
  creation_time_unix: number
  version_id: string
  version_rules_num: number
  description?: string | null
  permission_on_resource: 'admin' | 'editor' | 'commenter' | 'viewer' | null
}
type PronunciationDictionaryAliasRuleRequestModel = {
  string_to_replace: string
  case_sensitive?: boolean
  word_boundaries?: boolean
  type: 'alias'
  alias: string
}
type PronunciationDictionaryPhonemeRuleRequestModel = {
  string_to_replace: string
  case_sensitive?: boolean
  word_boundaries?: boolean
  type: 'phoneme'
  phoneme: string
  alphabet: string
}
type BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPost = {
  rules: (
    | PronunciationDictionaryAliasRuleRequestModel
    | PronunciationDictionaryPhonemeRuleRequestModel
  )[]
  name: string
  description?: string | null
  workspace_access?: 'admin' | 'editor' | 'commenter' | 'viewer' | null
}
type BodyUpdatePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatch = {
  archived?: boolean
  name?: string
}
type GetPronunciationDictionaryMetadataResponseModel = {
  id: string
  latest_version_id: string
  latest_version_rules_num: number
  name: string
  permission_on_resource: 'admin' | 'editor' | 'commenter' | 'viewer' | null
  created_by: string
  creation_time_unix: number
  archived_time_unix?: number | null
  description?: string | null
}
type PronunciationDictionaryAliasRuleResponseModel = {
  string_to_replace: string
  case_sensitive?: boolean
  word_boundaries?: boolean
  type: 'alias'
  alias: string
}
type PronunciationDictionaryPhonemeRuleResponseModel = {
  string_to_replace: string
  case_sensitive?: boolean
  word_boundaries?: boolean
  type: 'phoneme'
  phoneme: string
  alphabet: string
}
type GetPronunciationDictionaryWithRulesResponseModel = {
  id: string
  latest_version_id: string
  latest_version_rules_num: number
  name: string
  permission_on_resource: 'admin' | 'editor' | 'commenter' | 'viewer' | null
  created_by: string
  creation_time_unix: number
  archived_time_unix?: number | null
  description?: string | null
  rules: (
    | PronunciationDictionaryAliasRuleResponseModel
    | PronunciationDictionaryPhonemeRuleResponseModel
  )[]
}
type BodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPost =
  {
    rules: (
      | PronunciationDictionaryAliasRuleRequestModel
      | PronunciationDictionaryPhonemeRuleRequestModel
    )[]
  }
type PronunciationDictionaryRulesResponseModel = {
  id: string
  version_id: string
  version_rules_num: number
}
type BodyAddRulesToThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdAddRulesPost =
  {
    rules: (
      | PronunciationDictionaryAliasRuleRequestModel
      | PronunciationDictionaryPhonemeRuleRequestModel
    )[]
  }
type BodyRemoveRulesFromThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdRemoveRulesPost =
  { rule_strings: string[] }
type GetPronunciationDictionariesMetadataResponseModel = {
  pronunciation_dictionaries: GetPronunciationDictionaryMetadataResponseModel[]
  next_cursor?: string | null
  has_more: boolean
}
type BodySetWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPost = {
  third_party_disable_allowed?: boolean | null
}
type PermissionType =
  | 'text_to_speech'
  | 'speech_to_speech'
  | 'speech_to_text'
  | 'models_read'
  | 'models_write'
  | 'voices_read'
  | 'voices_write'
  | 'voice_collections_read'
  | 'voice_collections_write'
  | 'speech_history_read'
  | 'speech_history_write'
  | 'sound_generation'
  | 'audio_isolation'
  | 'voice_generation'
  | 'dubbing_read'
  | 'dubbing_write'
  | 'pronunciation_dictionaries_read'
  | 'pronunciation_dictionaries_write'
  | 'user_read'
  | 'user_write'
  | 'projects_read'
  | 'projects_write'
  | 'audio_native_read'
  | 'audio_native_write'
  | 'workspace_read'
  | 'workspace_write'
  | 'forced_alignment'
  | 'convai_read'
  | 'convai_write'
  | 'agents_architect'
  | 'agents_environment_variables_write'
  | 'music_generation'
  | 'image_video_generation'
  | 'flows'
  | 'templates'
  | 'add_voice_from_voice_library'
  | 'create_instant_voice_clone'
  | 'create_professional_voice_clone'
  | 'publish_voice_to_voice_library'
  | 'share_voice_externally'
  | 'create_user_api_key'
  | 'workspace_analytics_full_read'
  | 'webhooks_write'
  | 'service_account_write'
  | 'group_members_manage'
  | 'workspace_members_read'
  | 'workspace_members_invite'
  | 'workspace_members_remove'
  | 'terms_of_service_accept'
  | 'audit_log_read'
  | 'conversation_privacy_manage'
  | 'copy_resources_cross_workspace'
  | 'synthid_detector'
  | 'watermark'
type LockReason = 'trial_ended' | 'subscription_downgrade' | 'exposed_publicly' | 'self_disabled'
type StoredUsagePlatformLimit = { limit?: number | null; usage?: number }
type ComputedUsagePlatformLimit = { limit?: number | null }
type PlatformLimits = {
  credits?: StoredUsagePlatformLimit
  pvc?: ComputedUsagePlatformLimit
  concurrency?: ComputedUsagePlatformLimit
  dubbing_concurrency?: ComputedUsagePlatformLimit
  music_concurrency?: ComputedUsagePlatformLimit
}
type WorkspaceApiKeyResponseModel = {
  name: string
  hint: string
  key_id: string
  service_account_user_id: string
  created_at_unix?: number | null
  is_disabled?: boolean
  permissions?: PermissionType[] | null
  disable_reason?: LockReason | null
  character_limit?: number | null
  character_count?: number | null
  hashed_xi_api_key: string
  allowed_ips?: string[] | null
  third_party_disable_allowed?: boolean | null
  platform_limits?: PlatformLimits | null
  expires_at_unix?: number | null
}
type WorkspaceApiKeyListResponseModel = { 'api-keys': WorkspaceApiKeyResponseModel[] }
type BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPost = {
  name: string
  permissions: PermissionType[] | 'all'
  character_limit?: number | null
  allowed_ips?: string[] | null
  third_party_disable_allowed?: boolean | null
  tts_concurrency_limit?: number | null
  dubbing_concurrency_limit?: number | null
  music_concurrency_limit?: number | null
  expires_at_unix?: number | null
}
type WorkspaceCreateApiKeyResponseModel = { 'xi-api-key': string; key_id: string }
type BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatch = {
  is_enabled?: boolean | 'no_update'
  name?: string | null
  permissions?: PermissionType[] | 'all' | 'no_update'
  character_limit?: number | 'clear' | 'no_update' | null
  allowed_ips?: string[] | 'clear' | 'no_update'
  third_party_disable_allowed?: boolean | 'clear' | 'no_update'
  tts_concurrency_limit?: number | 'clear' | 'no_update' | null
  dubbing_concurrency_limit?: number | 'clear' | 'no_update' | null
  music_concurrency_limit?: number | 'clear' | 'no_update' | null
  expires_at_unix?: number | 'clear' | 'no_update'
}
type AccountChangeActivityId = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 99
type AuthenticationActivityId = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 99
type EntityManagementActivityId = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 99
type UserAccessManagementActivityId = 0 | 1 | 2 | 99
type GroupManagementActivityId = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 99
type SeverityId = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 99
type StatusId = 0 | 1 | 2 | 99
type UserTypeId = 0 | 1 | 2 | 3 | 4 | 99
type UserModel = {
  name?: string | null
  uid?: string | null
  type_id?: UserTypeId
  type?: string | null
  email_addr?: string | null
  full_name?: string | null
  domain?: string | null
}
type ActorModel = {
  user: UserModel
  app_name?: string | null
  app_uid?: string | null
  session?: { [key: string]: unknown } | null
}
type DeviceModel = { ip?: string | null; hostname?: string | null; type_id?: number }
type UrlModel = {
  url_string?: string | null
  scheme?: string | null
  hostname?: string | null
  port?: number | null
  path?: string | null
  query_string?: string | null
}
type HttpRequestModel = {
  http_method: string
  url: UrlModel
  user_agent?: string | null
  x_forwarded_for?: string[] | null
}
type WorkspaceAuditLogEntryResponse = {
  metadata?: { [key: string]: unknown }
  time?: number
  activity_id:
    | AccountChangeActivityId
    | AuthenticationActivityId
    | EntityManagementActivityId
    | UserAccessManagementActivityId
    | GroupManagementActivityId
  activity_name: string
  category_name?: string
  category_uid?: number
  class_name?: string
  class_uid?: number
  severity_id?: SeverityId
  status_id: StatusId
  actor: ActorModel
  device?: DeviceModel | null
  http_request?: HttpRequestModel | null
  message: string
  unmapped?: { [key: string]: unknown }
  id: string
  time_dt: string
  type_uid: number
  type_name: string
}
type WorkspaceAuditLogsPageResponse = {
  entries: WorkspaceAuditLogEntryResponse[]
  has_more: boolean
  next_cursor: string | null
}
type CreateOAuth2ClientCredsRequest = {
  name: string
  auth_type?: 'oauth2_client_credentials'
  provider: string
  client_id: string
  token_url: string
  scopes?: string[]
  extra_params?: { [key: string]: string }
  basic_auth_in_header?: boolean
  client_secret: string
  custom_headers?: { [key: string]: string }
}
type CreateCustomHeaderAuthRequest = {
  name: string
  auth_type?: 'custom_header_auth'
  provider: string
  header_name: string
  token: string
}
type CreateBasicAuthRequest = {
  name: string
  auth_type?: 'basic_auth'
  provider: string
  username: string
  password: string
}
type CreateBearerAuthRequest = {
  name: string
  auth_type?: 'bearer_auth'
  provider: string
  token: string
}
type CreateOAuth2JWTRequest = {
  name: string
  auth_type?: 'oauth2_jwt'
  provider: string
  algorithm?:
    | 'HS256'
    | 'HS384'
    | 'HS512'
    | 'RS256'
    | 'RS384'
    | 'RS512'
    | 'PS256'
    | 'PS384'
    | 'PS512'
  key_id?: string | null
  issuer: string
  audience: string
  subject: string
  expiration_seconds?: number
  extra_params?: { [key: string]: string }
  extra_headers?: { [key: string]: string }
  token_url: string
  scopes?: string[]
  token_response_field?: 'access_token' | 'id_token'
  jwt_usage?: 'authorization_grant' | 'client_authentication'
  secret_key: string
}
type CreatePrivateKeyJWTRequest = {
  name: string
  auth_type?: 'private_key_jwt'
  provider: string
  algorithm?:
    | 'HS256'
    | 'HS384'
    | 'HS512'
    | 'RS256'
    | 'RS384'
    | 'RS512'
    | 'PS256'
    | 'PS384'
    | 'PS512'
  key_id?: string | null
  issuer: string
  audience: string
  subject: string
  expiration_seconds?: number
  extra_params?: { [key: string]: string }
  extra_headers?: { [key: string]: string }
  secret_key: string
}
type CreateMTLSAuthRequest = {
  name: string
  auth_type?: 'mtls'
  provider: string
  client_certificate: string
  client_key: string
  ca_certificate?: string | null
  key_passphrase?: string | null
}
type DependentAvailableToolIdentifier = {
  id: string
  name: string
  type?: 'available'
  created_at_unix_secs: number
  access_level: 'admin' | 'editor' | 'commenter' | 'viewer'
}
type DependentUnknownToolIdentifier = { type?: 'unknown'; id: string }
type DependentAvailableMCPServerIdentifier = {
  id: string
  name: string
  type?: 'available'
  created_at_unix_secs: number
  access_level: 'admin' | 'editor' | 'commenter' | 'viewer'
}
type DependentUnknownMCPServerIdentifier = { id: string; type?: 'unknown' }
type DependentIntegrationConnectionIdentifier = { id: string; name: string }
type AuthConnectionDependencies = {
  tools?: (DependentAvailableToolIdentifier | DependentUnknownToolIdentifier)[]
  mcp_servers?: (DependentAvailableMCPServerIdentifier | DependentUnknownMCPServerIdentifier)[]
  integration_connections?: DependentIntegrationConnectionIdentifier[]
}
type AuthConnectionStatus = 'active' | 'refresh_failed' | 'revoked' | 'credential_invalid'
type OAuth2ClientCredsResponse = {
  name: string
  auth_type?: 'oauth2_client_credentials'
  provider: string
  client_id: string
  token_url: string
  scopes?: string[]
  extra_params?: { [key: string]: string }
  basic_auth_in_header?: boolean
  id: string
  used_by?: AuthConnectionDependencies | null
  status?: AuthConnectionStatus
  status_detail?: string | null
  status_updated_at?: string | null
  custom_headers?: { [key: string]: string }
}
type RefreshTokenAuthResponse = {
  name: string
  auth_type?: 'refresh_token_auth'
  provider: string
  client_id: string
  token_url: string
  scopes?: string[]
  extra_params?: { [key: string]: string }
  id: string
  used_by?: AuthConnectionDependencies | null
  status?: AuthConnectionStatus
  status_detail?: string | null
  status_updated_at?: string | null
}
type BasicAuthResponse = {
  name: string
  auth_type?: 'basic_auth'
  provider: string
  username: string
  id: string
  used_by?: AuthConnectionDependencies | null
  status?: AuthConnectionStatus
  status_detail?: string | null
  status_updated_at?: string | null
}
type BearerAuthResponse = {
  name: string
  auth_type?: 'bearer_auth'
  provider: string
  id: string
  used_by?: AuthConnectionDependencies | null
  status?: AuthConnectionStatus
  status_detail?: string | null
  status_updated_at?: string | null
}
type OAuth2JWTResponse = {
  name: string
  auth_type?: 'oauth2_jwt'
  provider: string
  algorithm?:
    | 'HS256'
    | 'HS384'
    | 'HS512'
    | 'RS256'
    | 'RS384'
    | 'RS512'
    | 'PS256'
    | 'PS384'
    | 'PS512'
  key_id?: string | null
  issuer: string
  audience: string
  subject: string
  expiration_seconds?: number
  extra_params?: { [key: string]: string }
  extra_headers?: { [key: string]: string }
  token_url: string
  scopes?: string[]
  token_response_field?: 'access_token' | 'id_token'
  jwt_usage?: 'authorization_grant' | 'client_authentication'
  id: string
  used_by?: AuthConnectionDependencies | null
  status?: AuthConnectionStatus
  status_detail?: string | null
  status_updated_at?: string | null
}
type PrivateKeyJWTResponse = {
  name: string
  auth_type?: 'private_key_jwt'
  provider: string
  algorithm?:
    | 'HS256'
    | 'HS384'
    | 'HS512'
    | 'RS256'
    | 'RS384'
    | 'RS512'
    | 'PS256'
    | 'PS384'
    | 'PS512'
  key_id?: string | null
  issuer: string
  audience: string
  subject: string
  expiration_seconds?: number
  extra_params?: { [key: string]: string }
  extra_headers?: { [key: string]: string }
  id: string
  used_by?: AuthConnectionDependencies | null
  status?: AuthConnectionStatus
  status_detail?: string | null
  status_updated_at?: string | null
}
type MTLSAuthResponse = {
  name: string
  auth_type?: 'mtls'
  provider: string
  id: string
  used_by?: AuthConnectionDependencies | null
  status?: AuthConnectionStatus
  status_detail?: string | null
  status_updated_at?: string | null
}
type CustomHeaderAuthResponse = {
  name: string
  auth_type?: 'custom_header_auth'
  provider: string
  header_name: string
  id: string
  used_by?: AuthConnectionDependencies | null
  status?: AuthConnectionStatus
  status_detail?: string | null
  status_updated_at?: string | null
}
type ApiIntegrationOAuth2AuthCodeResponse = {
  name: string
  auth_type?: 'api_integration_oauth2_auth_code'
  provider: string
  token_url: string
  scopes?: string[]
  scope_separator?: ' ' | ','
  expires_at: string
  integration_id: string
  credential_id: string
  id: string
  used_by?: AuthConnectionDependencies | null
  status?: AuthConnectionStatus
  status_detail?: string | null
  status_updated_at?: string | null
}
type ApiIntegrationOAuth2CustomAppResponse = {
  name: string
  auth_type?: 'api_integration_oauth2_custom_app'
  provider: string
  token_url: string
  scopes?: string[]
  scope_separator?: ' ' | ','
  expires_at: string
  integration_id: string
  credential_id: string
  client_id: string
  id: string
  used_by?: AuthConnectionDependencies | null
  status?: AuthConnectionStatus
  status_detail?: string | null
  status_updated_at?: string | null
}
type WhatsAppAuthResponse = {
  name: string
  auth_type?: 'whatsapp_auth'
  provider?: 'whatsapp'
  phone_number_id: string
  id: string
  used_by?: AuthConnectionDependencies | null
  status?: AuthConnectionStatus
  status_detail?: string | null
  status_updated_at?: string | null
}
type SlackBotAuthResponse = {
  name: string
  auth_type?: 'slack_bot_auth'
  provider?: 'Slack'
  id: string
  used_by?: AuthConnectionDependencies | null
  status?: AuthConnectionStatus
  status_detail?: string | null
  status_updated_at?: string | null
}
type UrlSecretAuthResponse = {
  name: string
  auth_type?: 'url_secret'
  provider: string
  id: string
  used_by?: AuthConnectionDependencies | null
  status?: AuthConnectionStatus
  status_detail?: string | null
  status_updated_at?: string | null
}
type ListAuthConnectionsResponse = {
  auth_connections: (
    | OAuth2ClientCredsResponse
    | RefreshTokenAuthResponse
    | BasicAuthResponse
    | BearerAuthResponse
    | OAuth2JWTResponse
    | PrivateKeyJWTResponse
    | MTLSAuthResponse
    | CustomHeaderAuthResponse
    | ApiIntegrationOAuth2AuthCodeResponse
    | ApiIntegrationOAuth2CustomAppResponse
    | WhatsAppAuthResponse
    | SlackBotAuthResponse
    | UrlSecretAuthResponse
  )[]
}
type UpdateOAuth2ClientCredsRequest = {
  auth_type?: 'oauth2_client_credentials'
  provider?: string | null
  client_id?: string | null
  scopes?: string[] | null
  extra_params?: { [key: string]: string } | null
  basic_auth_in_header?: boolean | null
  client_secret?: string | null
  custom_headers?: { [key: string]: string } | null
}
type UpdateBasicAuthRequest = {
  auth_type?: 'basic_auth'
  provider?: string | null
  username?: string | null
  password?: string | null
}
type UpdateBearerAuthRequest = {
  auth_type?: 'bearer_auth'
  provider?: string | null
  token?: string | null
}
type UpdateOAuth2JWTRequest = {
  auth_type?: 'oauth2_jwt'
  provider?: string | null
  algorithm?:
    | 'HS256'
    | 'HS384'
    | 'HS512'
    | 'RS256'
    | 'RS384'
    | 'RS512'
    | 'PS256'
    | 'PS384'
    | 'PS512'
    | null
  key_id?: string | null
  issuer?: string | null
  audience?: string | null
  subject?: string | null
  expiration_seconds?: number | null
  extra_params?: { [key: string]: string } | null
  scopes?: string[] | null
  token_response_field?: 'access_token' | 'id_token' | null
  jwt_usage?: 'authorization_grant' | 'client_authentication' | null
  extra_headers?: { [key: string]: string } | null
  secret_key?: string | null
}
type WorkspaceGroupPermission =
  | 'text_to_speech'
  | 'speech_to_speech'
  | 'speech_to_text'
  | 'voice_lab'
  | 'sound_effects'
  | 'projects'
  | 'voiceover_studio'
  | 'dubbing'
  | 'audio_native'
  | 'conversational_ai'
  | 'conversational_ai_read'
  | 'architect'
  | 'agents_environment_variables_write'
  | 'voice_isolator'
  | 'ai_speech_classifier'
  | 'synthid_detector'
  | 'watermark'
  | 'add_voice_from_voice_library'
  | 'create_instant_voice_clone'
  | 'create_professional_voice_clone'
  | 'create_user_api_key'
  | 'publish_studio_project'
  | 'music'
  | 'image_video_generation'
  | 'flows'
  | 'templates'
  | 'share_voice_externally'
  | 'publish_voice_to_voice_library'
  | 'view_fiat_balance'
  | 'workspace_analytics_full_read'
  | 'service_accounts_manage'
  | 'webhooks_manage'
  | 'group_members_manage'
  | 'workspace_members_invite'
  | 'workspace_members_remove'
  | 'terms_of_service_accept'
  | 'audit_log_read'
  | 'conversation_privacy_manage'
  | 'usage_limits_manage'
  | 'all_resources_access'
  | 'copy_resources_cross_workspace'
  | 'voice_design'
type ScimGroupResponseModel = {
  scim_external_id: string | null
  display_name: string
  created_at_unix?: number | null
  updated_at_unix?: number | null
  seat_type?: SeatType | null
}
type WorkspaceGroupResponseModel = {
  name: string
  id: string
  members: string[]
  permissions: WorkspaceGroupPermission[] | null
  group_usage_limit?: number | 'unlimited' | null
  group_pvc_limit?: number | 'unlimited' | null
  group_concurrency_limit?: number | 'unlimited' | null
  group_dubbing_concurrency_limit?: number | 'unlimited' | null
  group_music_concurrency_limit?: number | 'unlimited' | null
  character_count?: number | null
  is_scim_synced?: boolean
  scim_group?: ScimGroupResponseModel | null
  scim_frozen?: boolean
}
type DefaultSharingGroupResponseModel = {
  group: WorkspaceGroupResponseModel
  permission_level: 'admin' | 'editor' | 'viewer'
}
type WorkspaceServiceAccountResponseModel = {
  service_account_user_id: string
  name: string
  created_at_unix?: number | null
  'api-keys': WorkspaceApiKeyResponseModel[]
  default_sharing_groups?: DefaultSharingGroupResponseModel[]
}
type WorkspaceServiceAccountListResponseModel = {
  'service-accounts': WorkspaceServiceAccountResponseModel[]
}
type DefaultSharingGroupConfig = {
  group_id: string
  permission_level: 'admin' | 'editor' | 'viewer'
}
type BodyCreateServiceAccountV1ServiceAccountsPost = {
  name: string
  default_sharing_groups?: DefaultSharingGroupConfig[] | null
}
type WorkspaceCreateServiceAccountResponseModel = { 'service-account-user-id': string }
type WorkspaceGroupByNameResponseModel = { name: string; id: string; members_emails: string[] }
type UpdateWorkspaceGroupUsageLimitRequestModel = { usage_limit: number | 'unlimited' }
type UpdateWorkspaceGroupUsageLimitResponseModel = { status: string }
type BodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePost = { email: string }
type DeleteWorkspaceGroupMemberResponseModel = { status: string }
type BodyAddMemberToUserGroupV1WorkspaceGroupsGroupIdMembersPost = { email: string }
type AddWorkspaceGroupMemberResponseModel = { status: string }
type BodyInviteUserV1WorkspaceInvitesAddPost = {
  email: string
  workspace_permission?: string | null
  seat_type?: SeatType | null
  group_ids?: string[] | null
  usage_limit?: number | null
}
type AddWorkspaceInviteResponseModel = { status: string }
type BodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPost = {
  emails: string[]
  seat_type?: SeatType | null
  group_ids?: string[] | null
  usage_limit?: number | null
}
type BodyDeleteExistingInvitationV1WorkspaceInvitesDelete = { email: string }
type DeleteWorkspaceInviteResponseModel = { status: string }
type WorkspaceMemberResponseModel = {
  user_id: string
  email: string
  first_name: string | null
  seat_type: SeatType | null
  is_owner: boolean
  is_locked: boolean
}
type BodyUpdateMemberV1WorkspaceMembersPost = {
  email: string
  is_locked?: boolean | null
  workspace_role?: SeatType | null
  workspace_seat_type?: SeatType | null
  allow_downgrade_to_basic_seat?: boolean
}
type UpdateWorkspaceMemberResponseModel = { status: string }
type GetMemberUsageLimitResponseModel = { usage_limit: number | null }
type UpdateMemberUsageLimitRequestModel = { usage_limit: number | null }
type UpdateMemberUsageLimitResponseModel = { status: string }
type WorkspaceResourceType =
  | 'voice'
  | 'voice_collection'
  | 'pronunciation_dictionary'
  | 'dubbing'
  | 'dubbing_project'
  | 'project'
  | 'convai_agents'
  | 'convai_knowledge_base_documents'
  | 'convai_tools'
  | 'convai_settings'
  | 'convai_secrets'
  | 'workspace_auth_connections'
  | 'convai_phone_numbers'
  | 'convai_mcp_servers'
  | 'convai_api_integration_connections'
  | 'convai_api_integration_trigger_connections'
  | 'convai_batch_calls'
  | 'convai_agent_response_tests'
  | 'convai_test_suite_invocations'
  | 'convai_crawl_jobs'
  | 'convai_crawl_tasks'
  | 'convai_kb_external_sync_jobs'
  | 'convai_whatsapp_accounts'
  | 'convai_agent_versions'
  | 'convai_agent_branches'
  | 'convai_agent_versions_deployments'
  | 'convai_agent_experiments'
  | 'convai_memory_entries'
  | 'convai_templates'
  | 'dashboard'
  | 'dashboard_configuration'
  | 'convai_agent_drafts'
  | 'resource_locators'
  | 'assets'
  | 'content_generations'
  | 'content_templates'
  | 'content_skills'
  | 'songs'
  | 'transcription_tasks'
  | 'avatars'
  | 'avatar_video_generations'
  | 'resource_collection'
  | 'studio_projects'
  | 'convai_analysis_items'
type ShareOptionResponseModel = { name: string; id: string; type: 'user' | 'group' | 'key' }
type ResourceMetadataResponseModel = {
  resource_id: string
  resource_name: string | null
  resource_type: WorkspaceResourceType
  creator_user_id: string | null
  anonymous_access_level_override: 'admin' | 'editor' | 'commenter' | 'viewer' | null
  role_to_group_ids: { [key: string]: string[] }
  share_options: ShareOptionResponseModel[]
}
type BodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePost = {
  role: 'admin' | 'editor' | 'commenter' | 'viewer'
  resource_type: WorkspaceResourceType
  user_email?: string | null
  group_id?: string | null
  workspace_api_key_id?: string | null
}
type BodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePost = {
  resource_type: WorkspaceResourceType
  user_email?: string | null
  group_id?: string | null
  workspace_api_key_id?: string | null
}
type WebhookAuthMethodType = 'hmac' | 'oauth2' | 'mtls'
type WebhookUsageType =
  | 'ConvAI Agent Settings'
  | 'ConvAI Settings'
  | 'Voice Library Removal Notices'
  | 'Speech to Text'
  | 'Agent QA Evaluations'
  | 'ConvAI Alerting'
  | 'Flows'
  | 'Dubbing'
  | 'Support Tickets'
type WorkspaceWebhookUsageResponseModel = { usage_type: WebhookUsageType }
type WorkspaceWebhookEventType =
  | 'voice_library_removal_notice'
  | 'speech_to_text'
  | 'agent_qa'
  | 'flows'
  | 'support_ticket'
type WorkspaceWebhookResponseModel = {
  name: string
  webhook_id: string
  webhook_url: string
  is_disabled: boolean
  is_auto_disabled: boolean
  created_at_unix: number
  auth_type: WebhookAuthMethodType
  usage?: WorkspaceWebhookUsageResponseModel[] | null
  events?: WorkspaceWebhookEventType[] | null
  most_recent_failure_error_code?: number | null
  most_recent_failure_timestamp?: number | null
}
type WorkspaceWebhookListResponseModel = { webhooks: WorkspaceWebhookResponseModel[] }
type WebhookHMACSettings = {
  auth_type: 'hmac'
  name: string
  webhook_url: string
  request_headers?: { [key: string]: string } | null
  log_redacted_fields?: string[]
}
type BodyCreateWorkspaceWebhookV1WorkspaceWebhooksPost = { settings: WebhookHMACSettings }
type WorkspaceCreateWebhookResponseModel = { webhook_id: string; webhook_secret?: string | null }
type BodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatch = {
  is_disabled: boolean
  name: string
  retry_enabled?: boolean | null
  request_headers?: { [key: string]: string } | null
  events?: WorkspaceWebhookEventType[] | null
  log_redacted_fields?: string[] | null
}
type PatchWorkspaceWebhookResponseModel = { status: string }
type DeleteWorkspaceWebhookResponseModel = { status: string }
type MusicModelID = 'music_v1' | 'music_v2' | 'music_v2_5'
type BodyVideoToMusicV1MusicVideoToMusicPost = {
  videos: File[]
  description?: string | null
  tags?: string[]
  model_id?: MusicModelID
  add_sfx?: boolean
  separate_tracks?: boolean
  use_audio_as_reference?: boolean
  sign_with_c2pa?: boolean
}
type SegmentedJsonExportOptions = {
  include_speakers?: boolean
  include_timestamps?: boolean
  format: 'segmented_json'
  segment_on_silence_longer_than_s?: number | null
  max_segment_duration_s?: number | null
  max_segment_chars?: number | null
}
type DocxExportOptions = {
  include_speakers?: boolean
  include_timestamps?: boolean
  format: 'docx'
  segment_on_silence_longer_than_s?: number | null
  max_segment_duration_s?: number | null
  max_segment_chars?: number | null
}
type PdfExportOptions = {
  include_speakers?: boolean
  include_timestamps?: boolean
  format: 'pdf'
  segment_on_silence_longer_than_s?: number | null
  max_segment_duration_s?: number | null
  max_segment_chars?: number | null
}
type TxtExportOptions = {
  max_characters_per_line?: number | null
  include_speakers?: boolean
  include_timestamps?: boolean
  format: 'txt'
  segment_on_silence_longer_than_s?: number | null
  max_segment_duration_s?: number | null
  max_segment_chars?: number | null
}
type HtmlExportOptions = {
  include_speakers?: boolean
  include_timestamps?: boolean
  format: 'html'
  segment_on_silence_longer_than_s?: number | null
  max_segment_duration_s?: number | null
  max_segment_chars?: number | null
}
type SrtExportOptions = {
  max_characters_per_line?: number | null
  include_speakers?: boolean
  include_timestamps?: boolean
  format: 'srt'
  segment_on_silence_longer_than_s?: number | null
  max_segment_duration_s?: number | null
  max_segment_chars?: number | null
}
type ExportOptions =
  | SegmentedJsonExportOptions
  | DocxExportOptions
  | PdfExportOptions
  | TxtExportOptions
  | HtmlExportOptions
  | SrtExportOptions
type AdditionalFormats = ExportOptions[]
type BodySpeechToTextV1SpeechToTextPost = {
  model_id: string
  file?: File | null
  language_code?: string | null
  secondary_language_codes?: string[] | null
  numbers_format?: 'digits' | 'words' | null
  transcript_edit?: string | null
  tag_audio_events?: boolean
  num_speakers?: number | null
  timestamps_granularity?: 'none' | 'word' | 'character'
  diarize?: boolean
  diarization_threshold?: number | null
  additional_formats?: AdditionalFormats
  file_format?: 'pcm_s16le_16' | 'other'
  cloud_storage_url?: string | null
  source_url?: string | null
  webhook?: boolean
  webhook_id?: string | null
  temperature?: number | null
  seed?: number | null
  use_multi_channel?: boolean
  multichannel_output_style?: 'separate' | 'combined'
  webhook_metadata?: string | { [key: string]: unknown } | null
  entity_detection?: string | string[] | null
  no_verbatim?: boolean
  use_speaker_library?: boolean
  detect_speaker_roles?: boolean
  infer_speaker_names?: boolean
  entity_redaction?: string | string[] | null
  entity_redaction_mode?: string
  keyterms?: string[]
}
type SpeechToTextCharacterResponseModel = {
  text: string
  start?: number | null
  end?: number | null
}
type SpeechToTextWordResponseModel = {
  text: string
  start?: number | null
  end?: number | null
  type: 'word' | 'spacing' | 'audio_event'
  speaker_id?: string | null
  logprob: number
  characters?: SpeechToTextCharacterResponseModel[] | null
  channel_index?: number | null
}
type AdditionalFormatResponseModel = {
  requested_format: string
  file_extension: string
  content_type: string
  is_base64_encoded: boolean
  content: string
}
type DetectedEntity = { text: string; entity_type: string; start_char: number; end_char: number }
type EditedTranscript = { kind: 'transcript'; text: string; edited_text: string }
type TranscriptEditError = { kind: 'error'; error_type: 'edit_failed'; message: string }
type SpeechToTextChunkResponseModel = {
  language_code: string
  language_probability: number
  text: string
  words: SpeechToTextWordResponseModel[]
  channel_index?: number | null
  additional_formats?: (AdditionalFormatResponseModel | null)[] | null
  transcription_id?: string | null
  entities?: DetectedEntity[] | null
  audio_duration_secs?: number | null
  edited_transcript?: (EditedTranscript | TranscriptEditError) | null
  speaker_names?: { [key: string]: string } | null
}
type MultichannelSpeechToTextResponseModel = {
  transcripts: SpeechToTextChunkResponseModel[]
  transcription_id?: string | null
  audio_duration_secs?: number | null
}
type SingleUseTokenType = 'realtime_scribe' | 'batch_scribe' | 'tts_websocket'
type SingleUseTokenResponseModel = { token: string }
type BodyCreateForcedAlignmentV1ForcedAlignmentPost = { file: File; text: string }
type ForcedAlignmentCharacterResponseModel = { text: string; start: number; end: number }
type ForcedAlignmentWordResponseModel = { text: string; start: number; end: number; loss: number }
type ForcedAlignmentResponseModel = {
  characters: ForcedAlignmentCharacterResponseModel[]
  words: ForcedAlignmentWordResponseModel[]
  loss: number
}
type ConversationSignedUrlResponseModel = { signed_url: string }
type TokenResponseModel = { token: string; conversation_id: string }
type ASRConversationalConfigOverride = { keywords?: string[] | null }
type SoftTimeoutConfigOverride = {
  message?: string | null
  additional_soft_timeout_messages?: string[] | null
}
type TurnConfigOverride = {
  soft_timeout_config?: SoftTimeoutConfigOverride | null
  noisy_environment_message?: string | null
}
type TTSConversationalModel =
  | 'eleven_turbo_v2'
  | 'eleven_turbo_v2_5'
  | 'eleven_flash_v2'
  | 'eleven_flash_v2_5'
  | 'eleven_multilingual_v2'
  | 'eleven_v3_conversational'
  | 'eleven_v4'
  | 'eleven_v4_turbo'
type TTSModelFamily = 'turbo' | 'flash' | 'multilingual' | 'v3_conversational' | 'v4' | 'v4_turbo'
type TTSOptimizeStreamingLatency = 0 | 1 | 2 | 3 | 4
type SupportedVoice = {
  label: string
  voice_id: string
  description?: string | null
  language?: string | null
  model_family?: TTSModelFamily | null
  optimize_streaming_latency?: TTSOptimizeStreamingLatency | null
  stability?: number | null
  speed?: number | null
  similarity_boost?: number | null
  clone_strength?: number | null
}
type PydanticPronunciationDictionaryVersionLocator = {
  pronunciation_dictionary_id: string
  version_id: string | null
}
type TTSConversationalConfigOverride = {
  model_id?: TTSConversationalModel | null
  voice_id?: string | null
  supported_voices?: SupportedVoice[] | null
  stability?: number | null
  speed?: number | null
  similarity_boost?: number | null
  clone_strength?: number | null
  pronunciation_dictionary_locators?: PydanticPronunciationDictionaryVersionLocator[] | null
}
type ConversationConfigOverride = {
  text_only?: boolean | null
  max_duration_seconds?: number | null
}
type LLM =
  | 'gpt-4o-mini'
  | 'gpt-4o'
  | 'gpt-4'
  | 'gpt-4-turbo'
  | 'gpt-4.1'
  | 'gpt-4.1-mini'
  | 'gpt-4.1-nano'
  | 'gpt-5'
  | 'gpt-5.1'
  | 'gpt-5.2'
  | 'gpt-5.2-chat-latest'
  | 'gpt-5.4'
  | 'gpt-5.4-mini'
  | 'gpt-5.4-nano'
  | 'gpt-5.5'
  | 'gpt-5.6-sol'
  | 'gpt-5.6-terra'
  | 'gpt-5.6-luna'
  | 'gpt-6-astra'
  | 'gpt-6-sol'
  | 'gpt-6-luna'
  | 'gpt-6.1-sol'
  | 'gpt-6.1-terra'
  | 'gpt-6.2-astra'
  | 'gpt-6.2-sol'
  | 'gpt-5-mini'
  | 'gpt-5-nano'
  | 'gpt-3.5-turbo'
  | 'gemini-1.5-pro'
  | 'gemini-1.5-flash'
  | 'gemini-2.0-flash'
  | 'gemini-2.0-flash-lite'
  | 'gemini-2.5-flash-lite'
  | 'gemini-2.5-flash'
  | 'gemini-3-pro-preview'
  | 'gemini-3-flash-preview'
  | 'gemini-3.1-pro-preview'
  | 'gemini-3.1-flash-lite-preview'
  | 'gemini-3.1-flash-lite'
  | 'gemini-3.5-flash'
  | 'gemini-3.5-flash-lite'
  | 'gemini-3.6-flash'
  | 'gemini-3.7-flash'
  | 'gemini-3.8-flash'
  | 'gemini-4-argon'
  | 'gemini-4-hydrogen'
  | 'gemini-4-neon'
  | 'claude-sonnet-4-5'
  | 'claude-opus-4-6'
  | 'claude-opus-4-7'
  | 'claude-opus-4-8'
  | 'claude-opus-5'
  | 'claude-opus-5-5'
  | 'claude-sonnet-4-6'
  | 'claude-sonnet-5'
  | 'claude-sonnet-5-5'
  | 'claude-sonnet-4'
  | 'claude-haiku-4-5'
  | 'claude-haiku-5-5'
  | 'claude-3-7-sonnet'
  | 'claude-3-5-sonnet'
  | 'claude-3-5-sonnet-v1'
  | 'claude-3-haiku'
  | 'custom-llm'
  | 'qwen3-4b'
  | 'qwen3-30b-a3b'
  | 'qwen36-35b-a3b'
  | 'qwen35-397b-a17b'
  | 'gpt-oss-20b'
  | 'gpt-oss-120b'
  | 'glm-45-air-fp8'
  | 'glm-52'
  | 'deepseek-v41-flash'
  | 'nemotron-35-super-vl-nvfp4'
  | 'gemini-2.5-flash-preview-09-2025'
  | 'gemini-2.5-flash-lite-preview-09-2025'
  | 'gemini-2.5-flash-preview-05-20'
  | 'gemini-2.5-flash-preview-04-17'
  | 'gemini-2.5-flash-lite-preview-06-17'
  | 'gemini-2.0-flash-lite-001'
  | 'gemini-2.0-flash-001'
  | 'gemini-1.5-flash-002'
  | 'gemini-1.5-flash-001'
  | 'gemini-1.5-pro-002'
  | 'gemini-1.5-pro-001'
  | 'claude-sonnet-4@20250514'
  | 'claude-sonnet-4-5@20250929'
  | 'claude-haiku-4-5@20251001'
  | 'claude-3-7-sonnet@20250219'
  | 'claude-3-5-sonnet@20240620'
  | 'claude-3-5-sonnet-v2@20241022'
  | 'claude-3-haiku@20240307'
  | 'gpt-5-2025-08-07'
  | 'gpt-5.1-2025-11-13'
  | 'gpt-5.2-2025-12-11'
  | 'gpt-5.4-2026-03-05'
  | 'gpt-5.4-mini-2026-03-17'
  | 'gpt-5.4-nano-2026-03-17'
  | 'gpt-5.5-2026-04-23'
  | 'gpt-5-mini-2025-08-07'
  | 'gpt-5-nano-2025-08-07'
  | 'gpt-4.1-2025-04-14'
  | 'gpt-4.1-mini-2025-04-14'
  | 'gpt-4.1-nano-2025-04-14'
  | 'gpt-4o-mini-2024-07-18'
  | 'gpt-4o-2024-11-20'
  | 'gpt-4o-2024-08-06'
  | 'gpt-4o-2024-05-13'
  | 'gpt-4-0613'
  | 'gpt-4-0314'
  | 'gpt-4-turbo-2024-04-09'
  | 'gpt-3.5-turbo-0125'
  | 'gpt-3.5-turbo-1106'
  | 'watt-tool-8b'
  | 'watt-tool-70b'
type LLMReasoningEffort = 'none' | 'minimal' | 'low' | 'medium' | 'high' | 'xhigh' | 'max'
type KnowledgeBaseDocumentType = 'file' | 'url' | 'text' | 'folder'
type DocumentUsageModeEnum = 'prompt' | 'auto'
type KnowledgeBaseLocator = {
  type: KnowledgeBaseDocumentType
  name: string
  id: string
  usage_mode?: DocumentUsageModeEnum
}
type PromptAgentAPIModelOverrideInput = {
  prompt?: string | null
  llm?: LLM | null
  reasoning_effort?: LLMReasoningEffort | null
  tool_ids?: string[] | null
  tool_ids_strict?: boolean | null
  native_mcp_server_ids?: string[] | null
  knowledge_base?: KnowledgeBaseLocator[] | null
}
type AgentConfigOverrideInput = {
  first_message?: string | null
  language?: string | null
  max_conversation_duration_message?: string | null
  prompt?: PromptAgentAPIModelOverrideInput | null
}
type ConversationConfigClientOverrideInput = {
  asr?: ASRConversationalConfigOverride | null
  turn?: TurnConfigOverride | null
  tts?: TTSConversationalConfigOverride | null
  conversation?: ConversationConfigOverride | null
  agent?: AgentConfigOverrideInput | null
}
type ConversationInitiationSource =
  | 'unknown'
  | 'android_sdk'
  | 'node_js_sdk'
  | 'react_native_sdk'
  | 'react_sdk'
  | 'js_sdk'
  | 'python_sdk'
  | 'dotnet_sdk'
  | 'go_sdk'
  | 'java_sdk'
  | 'php_sdk'
  | 'ruby_sdk'
  | 'rust_sdk'
  | 'widget'
  | 'sip_trunk'
  | 'twilio'
  | 'exotel'
  | 'genesys'
  | 'avaya'
  | 'audiocodes'
  | 'swift_sdk'
  | 'whatsapp'
  | 'twilio_sms'
  | 'flutter_sdk'
  | 'unity_sdk'
  | 'zendesk_integration'
  | 'slack_integration'
  | 'telegram_integration'
  | 'intercom_integration'
  | 'freshdesk_integration'
  | 'plain_integration'
  | 'salesforce_integration'
  | 'template_preview'
  | 'genesys_bot_connector'
  | 'subagent_tool'
  | 'agent_messages_api'
  | 'websocket_api'
type ConversationInitiationSourceInfo = {
  source?: ConversationInitiationSource | null
  version?: string | null
}
type ConversationInitiationClientDataRequestInput = {
  conversation_config_override?: ConversationConfigClientOverrideInput
  custom_llm_extra_body?: { [key: string]: unknown }
  user_id?: string | null
  source_info?: ConversationInitiationSourceInfo
  branch_id?: string | null
  environment?: string | null
  starting_workflow_node_id?: string | null
  procedure_ids?: string[] | null
  start_procedure_ids?: string[] | null
  dynamic_variables?: { [key: string]: unknown }
}
type TwilioMachineDetectionMode = 'enable' | 'detect_message_end'
type TwilioMachineDetectionAction = 'hang_up'
type TwilioAnsweredBy =
  | 'human'
  | 'fax'
  | 'unknown'
  | 'machine_start'
  | 'machine_end_beep'
  | 'machine_end_silence'
  | 'machine_end_other'
type TwilioMachineDetectionRule = {
  action: TwilioMachineDetectionAction
  answered_by: TwilioAnsweredBy[]
}
type TwilioMachineDetectionConfig = {
  mode?: TwilioMachineDetectionMode
  actions?: TwilioMachineDetectionRule[]
}
type TelephonyCallConfigInput = {
  ringing_timeout_secs?: number
  twilio_call_recording_enabled?: boolean
  twilio_machine_detection?: TwilioMachineDetectionConfig | null
}
type BodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPost = {
  agent_id: string
  agent_phone_number_id: string
  to_number: string
  conversation_initiation_client_data?: ConversationInitiationClientDataRequestInput | null
  call_recording_enabled?: boolean | null
  telephony_call_config?: TelephonyCallConfigInput
}
type TwilioOutboundCallResponse = {
  success: boolean
  message: string
  conversation_id: string | null
  callSid: string | null
}
type TelephonyDirection = 'inbound' | 'outbound'
type BodyRegisterATwilioCallAndReturnTwiMLV1ConvaiTwilioRegisterCallPost = {
  agent_id: string
  from_number: string
  to_number: string
  direction?: TelephonyDirection
  conversation_initiation_client_data?: ConversationInitiationClientDataRequestInput | null
}
type BodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPost = {
  agent_id: string
  agent_phone_number_id: string
  to_number: string
  conversation_initiation_client_data?: ConversationInitiationClientDataRequestInput | null
  telephony_call_config?: TelephonyCallConfigInput
}
type ExotelOutboundCallResponse = {
  success: boolean
  message: string
  conversation_id: string | null
  callSid: string | null
}
type BodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPost = {
  whatsapp_phone_number_id: string
  whatsapp_user_id: string
  whatsapp_call_permission_request_template_name: string
  whatsapp_call_permission_request_template_language_code: string
  agent_id: string
  conversation_initiation_client_data?: ConversationInitiationClientDataRequestInput | null
}
type WhatsAppOutboundCallResponse = {
  success: boolean
  message: string
  conversation_id: string | null
}
type WhatsAppTemplateTextParam = { parameter_name?: string | null; type?: 'text'; text: string }
type WhatsAppTemplateImageParamDetails = { link: string }
type WhatsAppTemplateImageParam = { type?: 'image'; image: WhatsAppTemplateImageParamDetails }
type WhatsAppTemplateDocumentParamDetails = { link: string; filename?: string | null }
type WhatsAppTemplateDocumentParam = {
  type?: 'document'
  document: WhatsAppTemplateDocumentParamDetails
}
type WhatsAppTemplateLocationParamDetails = {
  latitude: string
  longitude: string
  name: string
  address: string
}
type WhatsAppTemplateLocationParam = {
  type?: 'location'
  location: WhatsAppTemplateLocationParamDetails
}
type WhatsAppTemplateHeaderComponentParams = {
  type?: 'header'
  parameters: (
    | WhatsAppTemplateTextParam
    | WhatsAppTemplateImageParam
    | WhatsAppTemplateDocumentParam
    | WhatsAppTemplateLocationParam
  )[]
}
type WhatsAppTemplateBodyComponentParams = {
  type?: 'body'
  parameters: WhatsAppTemplateTextParam[]
}
type WhatsAppTemplateButtonComponentParams = {
  type?: 'button'
  parameters: WhatsAppTemplateTextParam[]
  index: number
  sub_type: string
}
type BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePost = {
  whatsapp_phone_number_id: string
  whatsapp_user_id: string
  template_name: string
  template_language_code: string
  template_params: (
    | WhatsAppTemplateHeaderComponentParams
    | WhatsAppTemplateBodyComponentParams
    | WhatsAppTemplateButtonComponentParams
  )[]
  agent_id: string
  conversation_initiation_client_data?: ConversationInitiationClientDataRequestInput | null
}
type WhatsAppOutboundMessageResponse = { conversation_id: string }
type ASRQuality = 'high'
type ASRProvider =
  | 'elevenlabs'
  | 'scribe_realtime'
  | 'scribe_v2_turbo'
  | 'scribe_v3_live'
  | 'scribe_v3_live_medical'
type ASRInputFormat =
  | 'pcm_8000'
  | 'pcm_16000'
  | 'pcm_22050'
  | 'pcm_24000'
  | 'pcm_44100'
  | 'pcm_48000'
  | 'ulaw_8000'
type ASRConversationalConfig = {
  quality?: ASRQuality
  provider?: ASRProvider
  user_input_audio_format?: ASRInputFormat
  keywords?: string[]
}
type TurnMode = 'silence' | 'turn'
type TurnEagerness = 'patient' | 'normal' | 'eager'
type SpellingPatience = 'auto' | 'off'
type TurnModel = 'turn_v2' | 'turn_v3'
type SoftTimeoutConfig = {
  timeout_seconds?: number
  message?: string
  additional_soft_timeout_messages?: string[]
  use_llm_generated_message?: boolean
  randomize_fillers?: boolean
  max_soft_timeouts_per_generation?: number
  pause_after_filler?: boolean
  llm_generated_message_prompt_override?: string | null
  disable_until_first_user_message?: boolean
}
type TurnConfig = {
  turn_timeout?: number
  initial_wait_time?: number | null
  silence_end_call_timeout?: number
  mode?: TurnMode
  turn_eagerness?: TurnEagerness
  spelling_patience?: SpellingPatience
  speculative_turn?: boolean
  retranscribe_on_turn_timeout?: boolean
  turn_model?: TurnModel
  interruption_ignore_terms?: string[]
  interruption_ignore_term_languages?: string[]
  merge_with_default_ignore_terms?: boolean
  transcribe_on_disabled_interruptions?: boolean
  soft_timeout_config?: SoftTimeoutConfig
  noisy_environment_detection?: boolean
  noisy_environment_message?: string
}
type SuggestedAudioTag = { tag: string; description?: string | null }
type TTSOutputFormat =
  | 'pcm_8000'
  | 'pcm_16000'
  | 'pcm_22050'
  | 'pcm_24000'
  | 'pcm_44100'
  | 'pcm_48000'
  | 'ulaw_8000'
type TextNormalisationType = 'system_prompt' | 'elevenlabs'
type TTSConversationalConfigInput = {
  model_id?: TTSConversationalModel
  voice_id?: string
  supported_voices?: SupportedVoice[]
  expressive_mode?: boolean
  suggested_audio_tags?: SuggestedAudioTag[]
  agent_output_audio_format?: TTSOutputFormat
  optimize_streaming_latency?: TTSOptimizeStreamingLatency
  stability?: number
  speed?: number
  similarity_boost?: number
  clone_strength?: number
  text_normalisation_type?: TextNormalisationType
  pronunciation_dictionary_locators?: PydanticPronunciationDictionaryVersionLocator[]
  enable_phoneme_tags?: boolean
  audio_effects?: EffectsSpecInput | null
}
type ClientEvent =
  | 'conversation_initiation_metadata'
  | 'asr_initiation_metadata'
  | 'ping'
  | 'audio'
  | 'interruption'
  | 'user_transcript'
  | 'tentative_user_transcript'
  | 'agent_response'
  | 'agent_response_correction'
  | 'client_tool_call'
  | 'mcp_tool_call'
  | 'mcp_connection_status'
  | 'agent_tool_request'
  | 'agent_tool_response'
  | 'agent_tool_response_full_payload'
  | 'agent_response_metadata'
  | 'vad_score'
  | 'agent_chat_response_part'
  | 'client_error'
  | 'guardrail_triggered'
  | 'dtmf_request'
  | 'agent_response_complete'
  | 'context_usage'
  | 'agent_speaker'
  | 'internal_turn_probability'
  | 'internal_tentative_agent_response'
type FileInputConfig = {
  enabled?: boolean
  max_files_in_memory?: number
  max_files_per_conversation?: number
}
type DTMFInputConfig = {
  dtmf_input_timeout?: number
  hash_terminator?: boolean
  redact_input?: boolean
}
type BackgroundSoundSourceType = 'preset'
type BackgroundSoundPresetId =
  | 'office2'
  | 'office1'
  | 'restaurant'
  | 'city'
  | 'typing'
  | 'elevator1'
  | 'elevator2'
  | 'elevator3'
  | 'elevator4'
type BackgroundSoundConfig = {
  source_type?: BackgroundSoundSourceType | null
  source_id?: BackgroundSoundPresetId | null
  volume?: number
  crossfade_loop?: boolean
}
type ConversationConfigInput = {
  text_only?: boolean
  max_duration_seconds?: number
  max_duration_warning_seconds?: number | null
  client_events?: ClientEvent[]
  file_input?: FileInputConfig
  monitoring_enabled?: boolean
  monitoring_events?: ClientEvent[]
  dtmf_input_settings?: DTMFInputConfig | null
  background_sound?: BackgroundSoundConfig
  source_attribution?: boolean
}
type LanguagePresetTranslation = { source_hash: string; text: string }
type LanguagePresetInput = {
  overrides: ConversationConfigClientOverrideInput
  first_message_translation?: LanguagePresetTranslation | null
  soft_timeout_translation?: LanguagePresetTranslation | null
  noisy_environment_message_translation?: LanguagePresetTranslation | null
}
type VADConfig = { background_voice_detection?: boolean }
type DynamicVariablesConfig = { dynamic_variable_placeholders?: { [key: string]: unknown } }
type Verbosity = 'auto' | 'concise' | 'thorough'
type OutputFormat = 'plain_text' | 'markdown'
type InteractionBudget = 'realtime' | '5_minutes' | '10_minutes' | '1_hour'
type BehaviorOverride = {
  verbosity?: Verbosity | null
  output_format?: OutputFormat | null
  interaction_budget?: InteractionBudget | null
}
type AllowedValues = { dynamic_variable: string }
type LiteralJsonSchemaProperty = {
  type: 'boolean' | 'string' | 'integer' | 'number' | string[]
  description?: string
  enum?: string[] | null
  is_system_provided?: boolean
  dynamic_variable?: string
  allowed_values?: AllowedValues | null
  allowed_values_dynamic_variable?: string
  constant_value?: string | number | number | boolean | null
  is_omitted?: boolean
}
type AnyOfJsonSchemaPropertyInput = {
  any_of: ObjectJsonSchemaPropertyInput[]
  discriminator: string
  description?: string
}
type ArrayJsonSchemaPropertyInput = {
  property_kind?: 'array' | 'object'
  description?: string
  dynamic_variable?: string
  constant_value?: any[] | null
  is_omitted?: boolean
  type?: 'array'
  items?:
    | LiteralJsonSchemaProperty
    | ObjectJsonSchemaPropertyInput
    | ArrayJsonSchemaPropertyInput
    | AnyOfJsonSchemaPropertyInput
}
type RequiredConstraint = { required: string[] }
type RequiredConstraints = { any_of?: RequiredConstraint[]; all_of?: RequiredConstraint[] }
type ObjectJsonSchemaPropertyInput = {
  property_kind?: 'array' | 'object'
  description?: string
  dynamic_variable?: string
  constant_value?: { [key: string]: unknown } | null
  is_omitted?: boolean
  type?: 'object'
  required?: string[]
  properties?: {
    [key: string]:
      | LiteralJsonSchemaProperty
      | ObjectJsonSchemaPropertyInput
      | ArrayJsonSchemaPropertyInput
      | AnyOfJsonSchemaPropertyInput
  }
  required_constraints?: RequiredConstraints | null
  additional_properties?:
    | (
        | LiteralJsonSchemaProperty
        | ObjectJsonSchemaPropertyInput
        | ArrayJsonSchemaPropertyInput
        | AnyOfJsonSchemaPropertyInput
      )
    | null
}
type SubAgentInput = {
  execution_mode?: 'immediate' | 'async'
  timeout_secs?: number
  agent_id: string
  branch_id?: string | null
  description: string
  parameters?: ObjectJsonSchemaPropertyInput | null
}
type SelfSubagent = {
  execution_mode?: 'immediate' | 'async'
  timeout_secs?: number
  description?: string | null
}
type SubagentConfigInput = { agents?: SubAgentInput[]; self_subagent?: SelfSubagent | null }
type LLMServiceTier = 'standard' | 'fast'
type ToolInterruptionMode = 'allow' | 'disable_during_tool' | 'disable_during_tool_and_turn'
type PreToolSpeechMode = 'auto' | 'force' | 'off'
type DynamicVariableAssignment = {
  source?: 'response'
  dynamic_variable: string
  value_path: string
  sanitize?: boolean
  preserve_native_type?: boolean
}
type ToolCallSoundType = 'typing' | 'elevator1' | 'elevator2' | 'elevator3' | 'elevator4'
type ToolCallSoundBehavior = 'auto' | 'always'
type ToolErrorHandlingMode = 'auto' | 'summarized' | 'passthrough' | 'hide'
type EndCallToolConfig = { system_tool_type?: 'end_call' }
type LanguageDetectionToolConfig = {
  system_tool_type?: 'language_detection'
  only_at_conversation_start?: boolean
}
type AgentTransferInput = {
  agent_id?: string | null
  branch_id?: string | null
  node_id?: string | null
  condition: string
  delay_ms?: number
  transfer_message?: string | null
  enable_transferred_agent_first_message?: boolean
  is_workflow_node_transfer?: boolean
  preserve_client_tts_overrides?: boolean
  preserve_voice_settings?: boolean
}
type TransferToAgentToolConfigInput = {
  system_tool_type?: 'transfer_to_agent'
  transfers: AgentTransferInput[]
}
type CustomSIPHeader = { type?: 'static'; key: string; value: string }
type CustomSIPHeaderWithDynamicVariable = { value: string; type: 'dynamic'; key: string }
type PhoneNumberTransferDestination = { type?: 'phone'; phone_number: string }
type SIPUriTransferDestination = { type?: 'sip_uri'; sip_uri: string }
type PhoneNumberDynamicVariableTransferDestination = {
  type?: 'phone_dynamic_variable'
  phone_number: string
}
type SIPUriDynamicVariableTransferDestination = {
  type?: 'sip_uri_dynamic_variable'
  sip_uri: string
}
type TransferTypeEnum = 'blind' | 'conference' | 'sip_refer'
type UUITransferConfig = {
  data: string
  protocol_discriminator?: string | null
  protocol_discriminator_mode?: 'prefix' | 'pd_parameter'
}
type PostDialDigitsStatic = { type?: 'static'; value: string }
type PostDialDigitsDynamicVariable = { value: string; type?: 'dynamic' }
type PhoneNumberTransfer = {
  custom_sip_headers?: (CustomSIPHeader | CustomSIPHeaderWithDynamicVariable)[]
  transfer_destination:
    | PhoneNumberTransferDestination
    | SIPUriTransferDestination
    | PhoneNumberDynamicVariableTransferDestination
    | SIPUriDynamicVariableTransferDestination
  transfer_type?: TransferTypeEnum
  sip_refer_play_dialtone?: boolean
  uui?: UUITransferConfig | null
  post_dial_digits?: (PostDialDigitsStatic | PostDialDigitsDynamicVariable) | null
  phone_number?: string | null
  condition: string
}
type PhoneDestinationInput = { destination: string; type?: 'phone' }
type PhoneDynamicVariableDestinationInput = { destination: string; type?: 'phone_dynamic_variable' }
type TwilioWarmConferenceTransferConfigInput = {
  transfer_destination: PhoneDestinationInput | PhoneDynamicVariableDestinationInput
  post_dial_digits?: (PostDialDigitsStatic | PostDialDigitsDynamicVariable) | null
  type?: 'twilio_warm_conference_transfer'
}
type TwilioColdBlindTransferConfigInput = {
  transfer_destination: PhoneDestinationInput | PhoneDynamicVariableDestinationInput
  post_dial_digits?: (PostDialDigitsStatic | PostDialDigitsDynamicVariable) | null
  type?: 'twilio_cold_blind_transfer'
}
type TwilioTransferInput = {
  type?: 'twilio'
  config: TwilioWarmConferenceTransferConfigInput | TwilioColdBlindTransferConfigInput
}
type SIPColdConferenceTransferConfigInput = {
  custom_sip_headers?: (CustomSIPHeader | CustomSIPHeaderWithDynamicVariable)[]
  transfer_destination: PhoneDestinationInput | PhoneDynamicVariableDestinationInput
  type?: 'sip_cold_conference_transfer'
}
type SipUriDestinationInput = { destination: string; type?: 'sip_uri' }
type SipUriDynamicVariableDestinationInput = {
  destination: string
  type?: 'sip_uri_dynamic_variable'
}
type SIPColdReferTransferConfigInput = {
  custom_sip_headers?: (CustomSIPHeader | CustomSIPHeaderWithDynamicVariable)[]
  transfer_destination:
    | PhoneDestinationInput
    | SipUriDestinationInput
    | PhoneDynamicVariableDestinationInput
    | SipUriDynamicVariableDestinationInput
  type?: 'sip_cold_refer_transfer'
  uui?: UUITransferConfig | null
  play_dialtone?: boolean
}
type SIPTransferInput = {
  type?: 'sip_trunk'
  config: SIPColdConferenceTransferConfigInput | SIPColdReferTransferConfigInput
}
type ExotelColdBlindTransferConfigInput = {
  transfer_destination: PhoneDestinationInput | PhoneDynamicVariableDestinationInput
  type?: 'exotel_cold_blind_transfer'
}
type ExotelWarmTransferConfigInput = {
  transfer_destination: PhoneDestinationInput | PhoneDynamicVariableDestinationInput
  type?: 'exotel_warm_transfer'
}
type ExotelTransferInput = {
  type?: 'exotel'
  config: ExotelColdBlindTransferConfigInput | ExotelWarmTransferConfigInput
}
type TransferRuleInput = {
  provider_configs: (TwilioTransferInput | SIPTransferInput | ExotelTransferInput)[]
  condition: string
}
type TransferToNumberToolConfigInput = {
  system_tool_type?: 'transfer_to_number'
  transfers: PhoneNumberTransfer[]
  transfer_rules?: TransferRuleInput[]
  enable_client_message?: boolean
}
type SkipTurnToolConfig = { system_tool_type?: 'skip_turn'; wait_timeout_secs?: number }
type PlayDTMFToolConfig = {
  system_tool_type?: 'play_keypad_touch_tone'
  use_out_of_band_dtmf?: boolean
  suppress_turn_after_dtmf?: boolean
}
type VoicemailDetectionToolConfig = {
  system_tool_type?: 'voicemail_detection'
  voicemail_message?: string | null
}
type ASTStringNodeInput = { type?: 'string_literal'; value: string }
type ASTNumberNodeInput = { type?: 'number_literal'; value: number | number }
type ASTBooleanNodeInput = { type?: 'boolean_literal'; value: boolean }
type ASTNullNodeInput = { type?: 'null_literal' }
type LLMLiteralJsonSchemaProperty = {
  type: 'boolean' | 'string' | 'integer' | 'number' | string[]
  description: string
  enum?: string[] | null
}
type ASTLLMNodeInput =
  | { type?: 'llm'; value_schema: LLMLiteralJsonSchemaProperty }
  | { type?: 'llm'; prompt: string }
type ASTDynamicVariableNodeInput = { type?: 'dynamic_variable'; name: string }
type ASTOrOperatorNodeInput = { type?: 'or_operator'; children: ASTNodeInput[] }
type ASTAndOperatorNodeInput = { type?: 'and_operator'; children: ASTNodeInput[] }
type ASTEqualsOperatorNodeInput = { type?: 'eq_operator'; left: ASTNodeInput; right: ASTNodeInput }
type ASTNotEqualsOperatorNodeInput = {
  type?: 'neq_operator'
  left: ASTNodeInput
  right: ASTNodeInput
}
type ASTGreaterThanOperatorNodeInput = {
  type?: 'gt_operator'
  left: ASTNodeInput
  right: ASTNodeInput
}
type ASTLessThanOperatorNodeInput = {
  type?: 'lt_operator'
  left: ASTNodeInput
  right: ASTNodeInput
}
type ASTGreaterThanOrEqualsOperatorNodeInput = {
  type?: 'gte_operator'
  left: ASTNodeInput
  right: ASTNodeInput
}
type ASTLessThanOrEqualsOperatorNodeInput = {
  type?: 'lte_operator'
  left: ASTNodeInput
  right: ASTNodeInput
}
type ASTAdditionOperatorNodeInput = {
  type?: 'add_operator'
  left: ASTNodeInput
  right: ASTNodeInput
}
type ASTSubtractionOperatorNodeInput = {
  type?: 'sub_operator'
  left: ASTNodeInput
  right: ASTNodeInput
}
type ASTMultiplicationOperatorNodeInput = {
  type?: 'mul_operator'
  left: ASTNodeInput
  right: ASTNodeInput
}
type ASTDivisionOperatorNodeInput = {
  type?: 'div_operator'
  left: ASTNodeInput
  right: ASTNodeInput
}
type ASTConditionalOperatorNodeInput = {
  type?: 'conditional_operator'
  condition: ASTNodeInput
  trueExpression: ASTNodeInput
  falseExpression: ASTNodeInput
}
type ASTNodeInput =
  | ASTStringNodeInput
  | ASTNumberNodeInput
  | ASTBooleanNodeInput
  | ASTNullNodeInput
  | ASTLLMNodeInput
  | ASTDynamicVariableNodeInput
  | ASTOrOperatorNodeInput
  | ASTAndOperatorNodeInput
  | ASTEqualsOperatorNodeInput
  | ASTNotEqualsOperatorNodeInput
  | ASTGreaterThanOperatorNodeInput
  | ASTLessThanOperatorNodeInput
  | ASTGreaterThanOrEqualsOperatorNodeInput
  | ASTLessThanOrEqualsOperatorNodeInput
  | ASTAdditionOperatorNodeInput
  | ASTSubtractionOperatorNodeInput
  | ASTMultiplicationOperatorNodeInput
  | ASTDivisionOperatorNodeInput
  | ASTConditionalOperatorNodeInput
type StateUpdateInput = {
  type?: 'dynamic_variable'
  variable_name: string
  expression: ASTNodeInput
  required?: boolean
}
type UpdateStateToolConfigInput = { system_tool_type?: 'update_state'; updates: StateUpdateInput[] }
type KnowledgeBaseRagToolConfig = { system_tool_type?: 'knowledge_base_rag' }
type SearchStrategy = 'cat' | 'keyword' | 'semantic' | 'ls'
type KnowledgeBaseToolConfig = {
  system_tool_type?: 'knowledge_base'
  enabled_strategies?: SearchStrategy[]
}
type ProcedureVersionRef = { procedure_id: string; version_id: string }
type ProcedureDraftRef = { procedure_id: string; version_id?: null }
type StartProcedureToolConfig = {
  system_tool_type?: 'start_procedure'
  procedures?: { [key: string]: ProcedureVersionRef | ProcedureDraftRef }
}
type EndProcedureToolConfig = {
  system_tool_type?: 'end_procedure'
  procedures?: { [key: string]: ProcedureVersionRef | ProcedureDraftRef }
}
type SystemToolConfigInput = {
  type?: 'system'
  name: string
  description?: string
  response_timeout_secs?: number
  disable_interruptions?: boolean
  interruption_mode?: ToolInterruptionMode
  force_pre_tool_speech?: boolean
  pre_tool_speech?: PreToolSpeechMode
  assignments?: DynamicVariableAssignment[]
  tool_call_sound?: ToolCallSoundType | null
  tool_call_sound_behavior?: ToolCallSoundBehavior
  tool_error_handling_mode?: ToolErrorHandlingMode
  params:
    | EndCallToolConfig
    | LanguageDetectionToolConfig
    | TransferToAgentToolConfigInput
    | TransferToNumberToolConfigInput
    | SkipTurnToolConfig
    | PlayDTMFToolConfig
    | VoicemailDetectionToolConfig
    | UpdateStateToolConfigInput
    | KnowledgeBaseRagToolConfig
    | KnowledgeBaseToolConfig
    | StartProcedureToolConfig
    | EndProcedureToolConfig
}
type BuiltInToolsInput = {
  transfer_to_agent?: SystemToolConfigInput | null
  update_state?: SystemToolConfigInput | null
  end_call?: SystemToolConfigInput | null
  language_detection?: SystemToolConfigInput | null
  transfer_to_number?: SystemToolConfigInput | null
  skip_turn?: SystemToolConfigInput | null
  play_keypad_touch_tone?: SystemToolConfigInput | null
  voicemail_detection?: SystemToolConfigInput | null
}
type ConvAISecretLocator = { secret_id: string }
type ConvAIEnvVarLocator = { env_var_label: string }
type AuthConnectionLocator = { auth_connection_id: string }
type EnvironmentAuthConnectionLocator = { env_var_label: string }
type ConvAIDynamicVariable = { variable_name: string }
type CustomLLMAPIType = 'chat_completions' | 'responses' | 'websocket'
type CustomLLM = {
  url: string
  model_id?: string | null
  api_key?: ConvAISecretLocator | ConvAIEnvVarLocator | null
  auth_connection?: AuthConnectionLocator | EnvironmentAuthConnectionLocator | null
  mtls_auth_connection?: AuthConnectionLocator | EnvironmentAuthConnectionLocator | null
  request_headers?: {
    [key: string]: string | ConvAISecretLocator | ConvAIDynamicVariable | ConvAIEnvVarLocator
  }
  api_version?: string | null
  api_type?: CustomLLMAPIType
}
type EmbeddingModelEnum = 'e5_mistral_7b_instruct' | 'multilingual_e5_large_instruct'
type KnowledgeBaseToolInfo = { enabled_strategies?: SearchStrategy[] }
type RagConfigInput = {
  enabled?: boolean
  embedding_model?: EmbeddingModelEnum
  max_vector_distance?: number
  max_documents_length?: number
  max_retrieved_rag_chunks_count?: number
  num_candidates?: number | null
  query_rewrite_prompt_override?: string | null
  knowledge_base_tool_info?: KnowledgeBaseToolInfo | null
}
type BackupLLMDefault = { preference?: 'default' }
type BackupLLMDisabled = { preference?: 'disabled' }
type BackupLLMOverride = { preference?: 'override'; order: LLM[] }
type ToolExecutionMode = 'immediate' | 'post_tool_speech' | 'async'
type QueryArrayJsonSchemaPropertyInput = {
  property_kind?: 'array' | 'object'
  description?: string
  dynamic_variable?: string
  constant_value?: any[] | null
  is_omitted?: boolean
  type: 'array'
  items?:
    | LiteralJsonSchemaProperty
    | ObjectJsonSchemaPropertyInput
    | ArrayJsonSchemaPropertyInput
    | AnyOfJsonSchemaPropertyInput
}
type QueryParamsJsonSchemaInput = {
  properties: { [key: string]: LiteralJsonSchemaProperty | QueryArrayJsonSchemaPropertyInput }
  required?: string[]
}
type ResponseFilterMode = 'all' | 'allow' | 'hide_all'
type ResponseFilter = {
  mode?: ResponseFilterMode
  filters?: string[]
  content_type?: 'application/json'
}
type WebhookToolApiSchemaConfigInput = {
  request_headers?: {
    [key: string]: string | ConvAISecretLocator | ConvAIDynamicVariable | ConvAIEnvVarLocator
  }
  url: string
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  path_params_schema?: { [key: string]: LiteralJsonSchemaProperty }
  query_params_schema?: QueryParamsJsonSchemaInput | null
  request_body_schema?: ObjectJsonSchemaPropertyInput | null
  response_body_schema?: ObjectJsonSchemaPropertyInput | null
  response_filter?: ResponseFilter | null
  content_type?: 'application/json' | 'application/x-www-form-urlencoded'
  auth_resolved_params?: string[]
  auth_connection?: AuthConnectionLocator | EnvironmentAuthConnectionLocator | null
}
type WebhookToolConfigInput = {
  type?: 'webhook'
  name: string
  description: string
  response_timeout_secs?: number
  disable_interruptions?: boolean
  interruption_mode?: ToolInterruptionMode
  force_pre_tool_speech?: boolean
  pre_tool_speech?: PreToolSpeechMode
  assignments?: DynamicVariableAssignment[]
  tool_call_sound?: ToolCallSoundType | null
  tool_call_sound_behavior?: ToolCallSoundBehavior
  tool_error_handling_mode?: ToolErrorHandlingMode
  dynamic_variables?: DynamicVariablesConfig
  execution_mode?: ToolExecutionMode
  api_schema: WebhookToolApiSchemaConfigInput
  follow_redirects?: boolean
  follow_redirects_allowed_domains?: string[]
}
type ClientToolConfigInput = {
  type?: 'client'
  name: string
  description: string
  response_timeout_secs?: number
  disable_interruptions?: boolean
  interruption_mode?: ToolInterruptionMode
  force_pre_tool_speech?: boolean
  pre_tool_speech?: PreToolSpeechMode
  assignments?: DynamicVariableAssignment[]
  tool_call_sound?: ToolCallSoundType | null
  tool_call_sound_behavior?: ToolCallSoundBehavior
  tool_error_handling_mode?: ToolErrorHandlingMode
  parameters?: ObjectJsonSchemaPropertyInput | null
  expects_response?: boolean
  dynamic_variables?: DynamicVariablesConfig
  execution_mode?: ToolExecutionMode
}
type IntegrationType = 'mcp_server' | 'mcp_integration'
type MCPApprovalPolicy = 'auto_approve_all' | 'require_approval_all' | 'require_approval_per_tool'
type ConstantSchemaOverride = {
  source?: 'constant'
  constant_value: string | number | number | boolean | any[] | { [key: string]: unknown } | null
}
type DynamicVariableSchemaOverride = { source?: 'dynamic_variable'; dynamic_variable: string }
type LLMSchemaOverride = { source?: 'llm'; prompt?: string | null }
type OmitSchemaOverride = { source?: 'omit' }
type MCPToolConfigInput = {
  type?: 'mcp'
  name: string
  description: string
  response_timeout_secs?: number
  disable_interruptions?: boolean
  interruption_mode?: ToolInterruptionMode
  force_pre_tool_speech?: boolean
  pre_tool_speech?: PreToolSpeechMode
  assignments?: DynamicVariableAssignment[]
  tool_call_sound?: ToolCallSoundType | null
  tool_call_sound_behavior?: ToolCallSoundBehavior
  tool_error_handling_mode?: ToolErrorHandlingMode
  integration_type: IntegrationType
  parameters?: ObjectJsonSchemaPropertyInput | null
  approval_policy?: MCPApprovalPolicy
  mcp_tool_name: string
  mcp_tool_description: string
  mcp_server_id: string
  mcp_server_name: string
  mcp_input_schema?: { [key: string]: unknown } | null
  execution_mode?: ToolExecutionMode
  input_overrides?: {
    [key: string]:
      | ConstantSchemaOverride
      | DynamicVariableSchemaOverride
      | LLMSchemaOverride
      | OmitSchemaOverride
  } | null
}
type ApiIntegrationWebhookOverrides = {
  schema_overrides?: {
    [key: string]:
      | ConstantSchemaOverride
      | DynamicVariableSchemaOverride
      | LLMSchemaOverride
      | OmitSchemaOverride
  } | null
  response_filter_mode?: ResponseFilterMode | null
  response_filters?: string[] | null
  request_headers?: { [key: string]: string | ConvAIDynamicVariable } | null
}
type ApiIntegrationWebhookToolConfigInput = {
  type?: 'api_integration_webhook'
  name: string
  description: string
  response_timeout_secs?: number
  disable_interruptions?: boolean
  interruption_mode?: ToolInterruptionMode
  force_pre_tool_speech?: boolean
  pre_tool_speech?: PreToolSpeechMode
  assignments?: DynamicVariableAssignment[]
  tool_call_sound?: ToolCallSoundType | null
  tool_call_sound_behavior?: ToolCallSoundBehavior
  tool_error_handling_mode?: ToolErrorHandlingMode
  dynamic_variables?: DynamicVariablesConfig
  execution_mode?: ToolExecutionMode
  tool_version?: string
  api_integration_id: string
  api_integration_connection_id: string
  api_schema_overrides?: ApiIntegrationWebhookOverrides | null
}
type SearchClientsParams = { smb_tool_type?: 'search_clients' }
type SendCustomEmailParams = { smb_tool_type?: 'send_custom_email' }
type ListClientsParams = { smb_tool_type?: 'list_clients' }
type GetClientByPhoneParams = { smb_tool_type?: 'get_client_by_phone' }
type CreateClientParams = { smb_tool_type?: 'create_client' }
type UpdateClientParams = { smb_tool_type?: 'update_client' }
type DeleteClientParams = { smb_tool_type?: 'delete_client' }
type ListStaffParams = { list_kwargs?: { [key: string]: unknown }; smb_tool_type?: 'list_staff' }
type CreateStaffParams = { smb_tool_type?: 'create_staff'; per_resource_timezones?: boolean }
type UpdateStaffParams = { smb_tool_type?: 'update_staff'; per_resource_timezones?: boolean }
type DeleteStaffParams = { smb_tool_type?: 'delete_staff' }
type ListAssetsParams = { list_kwargs?: { [key: string]: unknown }; smb_tool_type?: 'list_assets' }
type CreateAssetParams = { smb_tool_type?: 'create_asset'; per_resource_timezones?: boolean }
type UpdateAssetParams = { smb_tool_type?: 'update_asset'; per_resource_timezones?: boolean }
type DeleteAssetParams = { smb_tool_type?: 'delete_asset' }
type ListServicesParams = {
  list_kwargs?: { [key: string]: unknown }
  smb_tool_type?: 'list_services'
}
type CreateServiceParams = { smb_tool_type?: 'create_service' }
type UpdateServiceParams = { smb_tool_type?: 'update_service' }
type DeleteServiceParams = { smb_tool_type?: 'delete_service' }
type ListProductsParams = {
  list_kwargs?: { [key: string]: unknown }
  smb_tool_type?: 'list_products'
}
type CreateProductParams = { smb_tool_type?: 'create_product' }
type UpdateProductParams = { smb_tool_type?: 'update_product' }
type DeleteProductParams = { smb_tool_type?: 'delete_product' }
type CheckServiceAvailabilityParams = { smb_tool_type?: 'check_service_availability' }
type CreateClientAppointmentParams = { smb_tool_type?: 'create_client_appointment' }
type GetClientAppointmentsParams = {
  include_cancelled?: boolean
  smb_tool_type?: 'get_client_appointments'
}
type GetAppointmentByConfirmationNumberParams = {
  smb_tool_type?: 'get_appointment_by_confirmation_number'
}
type CreateOrderParams = { smb_tool_type?: 'create_order' }
type GetOrderByConfirmationNumberParams = { smb_tool_type?: 'get_order_by_confirmation_number' }
type GetClientOrdersParams = { smb_tool_type?: 'get_client_orders'; include_cancelled?: boolean }
type UpdateOrderParams = { smb_tool_type?: 'update_order' }
type CancelOrderParams = { smb_tool_type?: 'cancel_order' }
type ListGroupSessionsParams = { smb_tool_type?: 'list_group_sessions' }
type ScheduleGroupSessionParams = { smb_tool_type?: 'schedule_group_session' }
type RegisterForGroupSessionParams = { smb_tool_type?: 'register_for_group_session' }
type CancelGroupSessionRegistrationParams = { smb_tool_type?: 'cancel_group_session_registration' }
type UpdateGroupSessionSeatsParams = { smb_tool_type?: 'update_group_session_seats' }
type CancelGroupSessionForAllParams = { smb_tool_type?: 'cancel_group_session_for_all' }
type DeleteGroupSessionParams = { smb_tool_type?: 'delete_group_session' }
type ListCalendarEventsParams = {
  smb_tool_type?: 'list_calendar_events'
  include_cancelled?: boolean
}
type UpdateCalendarEventParams = { smb_tool_type?: 'update_calendar_event' }
type CancelCalendarEventParams = { smb_tool_type?: 'cancel_calendar_event' }
type RestoreCalendarEventParams = { smb_tool_type?: 'restore_calendar_event' }
type DeleteCalendarEventParams = { smb_tool_type?: 'delete_calendar_event' }
type ListCustomerFacingAgentsParams = { smb_tool_type?: 'list_customer_facing_agents' }
type GetAgentConfigParams = { smb_tool_type?: 'get_agent_config' }
type ListAgentRulesParams = { smb_tool_type?: 'list_agent_rules' }
type CreateAgentRuleParams = { smb_tool_type?: 'create_agent_rule' }
type UpdateAgentRuleParams = { smb_tool_type?: 'update_agent_rule' }
type DeleteAgentRuleParams = { smb_tool_type?: 'delete_agent_rule' }
type ListTransferRulesParams = { smb_tool_type?: 'list_transfer_rules' }
type CreateTransferRuleParams = {
  smb_tool_type?: 'create_transfer_rule'
  post_dial_digits_enabled?: boolean
}
type UpdateTransferRuleParams = {
  smb_tool_type?: 'update_transfer_rule'
  post_dial_digits_enabled?: boolean
}
type DeleteTransferRuleParams = { smb_tool_type?: 'delete_transfer_rule' }
type ListAgentProceduresParams = { smb_tool_type?: 'list_agent_procedures' }
type ListAgentReferencesParams = { smb_tool_type?: 'list_agent_references' }
type GetConversationDetailsParams = { smb_tool_type?: 'get_conversation_details' }
type CreateAgentProcedureParams = { smb_tool_type?: 'create_agent_procedure' }
type UpdateAgentProcedureParams = { smb_tool_type?: 'update_agent_procedure' }
type DeleteAgentProcedureParams = { smb_tool_type?: 'delete_agent_procedure' }
type ListHolidaysParams = { smb_tool_type?: 'list_holidays' }
type CreateHolidayParams = { smb_tool_type?: 'create_holiday' }
type UpdateHolidayParams = { smb_tool_type?: 'update_holiday' }
type DeleteHolidayParams = { smb_tool_type?: 'delete_holiday' }
type GetScheduleParams = { smb_tool_type?: 'get_schedule'; include_location_filter?: boolean }
type SubmitBusinessInfoParams = { smb_tool_type?: 'submit_business_info' }
type UpdateBusinessInfoParams = { smb_tool_type?: 'update_business_info' }
type UpdateAgentConfigParams = { smb_tool_type?: 'update_agent_config' }
type GetAnalyticsSummaryParams = { smb_tool_type?: 'get_analytics_summary' }
type GetWorkspacePlanParams = { smb_tool_type?: 'get_workspace_plan' }
type GetBookingPageSettingsParams = { smb_tool_type?: 'get_booking_page_settings' }
type UpdateBookingPageSettingsParams = { smb_tool_type?: 'update_booking_page_settings' }
type UpdateBookingPageAppearanceParams = { smb_tool_type?: 'update_booking_page_appearance' }
type GetBookingSlugStatusParams = { smb_tool_type?: 'get_booking_slug_status' }
type ConfirmChangeParams = { smb_tool_type?: 'smb_confirm_change' }
type SetBookingSlugParams = { smb_tool_type?: 'set_booking_slug' }
type ListClientInteractionsParams = { smb_tool_type?: 'list_client_interactions' }
type CreateClientInteractionParams = { smb_tool_type?: 'create_client_interaction' }
type DeleteClientInteractionParams = { smb_tool_type?: 'delete_client_interaction' }
type ListLocationsParams = { smb_tool_type?: 'list_locations' }
type CreateLocationParams = { smb_tool_type?: 'create_location' }
type UpdateLocationParams = { smb_tool_type?: 'update_location' }
type DeleteLocationParams = { smb_tool_type?: 'delete_location' }
type LeaveMessageParams = { smb_tool_type?: 'leave_message' }
type CreateServiceQuoteRequestParams = { smb_tool_type?: 'create_service_quote_request' }
type CreateProductQuoteRequestParams = { smb_tool_type?: 'create_product_quote_request' }
type ReportKnowledgeGapParams = { smb_tool_type?: 'report_knowledge_gap' }
type OptInSmsReminderParams = { smb_tool_type?: 'opt_in_sms_reminder' }
type OptOutSmsReminderParams = { smb_tool_type?: 'opt_out_sms_reminder' }
type TriggerUserVerificationParams = { smb_tool_type?: 'trigger_user_verification' }
type ValidateUserVerificationCodeParams = { smb_tool_type?: 'validate_user_verification_code' }
type OwnerListStaffParams = {
  list_kwargs?: { [key: string]: unknown }
  smb_tool_type?: 'owner_list_staff'
}
type OwnerListAssetsParams = {
  list_kwargs?: { [key: string]: unknown }
  smb_tool_type?: 'owner_list_assets'
}
type OwnerListLocationsParams = { smb_tool_type?: 'owner_list_locations' }
type OwnerListServicesParams = {
  list_kwargs?: { [key: string]: unknown }
  smb_tool_type?: 'owner_list_services'
}
type OwnerListProductsParams = {
  list_kwargs?: { [key: string]: unknown }
  smb_tool_type?: 'owner_list_products'
}
type OwnerGetClientAppointmentsParams = {
  include_cancelled?: boolean
  smb_tool_type?: 'owner_get_client_appointments'
}
type SMBToolConfig = {
  type?: 'smb'
  name: string
  description?: string
  response_timeout_secs?: number
  disable_interruptions?: boolean
  interruption_mode?: ToolInterruptionMode
  force_pre_tool_speech?: boolean
  pre_tool_speech?: PreToolSpeechMode
  assignments?: DynamicVariableAssignment[]
  tool_call_sound?: ToolCallSoundType | null
  tool_call_sound_behavior?: ToolCallSoundBehavior
  tool_error_handling_mode?: ToolErrorHandlingMode
  human_description?: string
  enabled?: boolean
  params:
    | SearchClientsParams
    | SendCustomEmailParams
    | ListClientsParams
    | GetClientByPhoneParams
    | CreateClientParams
    | UpdateClientParams
    | DeleteClientParams
    | ListStaffParams
    | CreateStaffParams
    | UpdateStaffParams
    | DeleteStaffParams
    | ListAssetsParams
    | CreateAssetParams
    | UpdateAssetParams
    | DeleteAssetParams
    | ListServicesParams
    | CreateServiceParams
    | UpdateServiceParams
    | DeleteServiceParams
    | ListProductsParams
    | CreateProductParams
    | UpdateProductParams
    | DeleteProductParams
    | CheckServiceAvailabilityParams
    | CreateClientAppointmentParams
    | GetClientAppointmentsParams
    | GetAppointmentByConfirmationNumberParams
    | CreateOrderParams
    | GetOrderByConfirmationNumberParams
    | GetClientOrdersParams
    | UpdateOrderParams
    | CancelOrderParams
    | ListGroupSessionsParams
    | ScheduleGroupSessionParams
    | RegisterForGroupSessionParams
    | CancelGroupSessionRegistrationParams
    | UpdateGroupSessionSeatsParams
    | CancelGroupSessionForAllParams
    | DeleteGroupSessionParams
    | ListCalendarEventsParams
    | UpdateCalendarEventParams
    | CancelCalendarEventParams
    | RestoreCalendarEventParams
    | DeleteCalendarEventParams
    | ListCustomerFacingAgentsParams
    | GetAgentConfigParams
    | ListAgentRulesParams
    | CreateAgentRuleParams
    | UpdateAgentRuleParams
    | DeleteAgentRuleParams
    | ListTransferRulesParams
    | CreateTransferRuleParams
    | UpdateTransferRuleParams
    | DeleteTransferRuleParams
    | ListAgentProceduresParams
    | ListAgentReferencesParams
    | GetConversationDetailsParams
    | CreateAgentProcedureParams
    | UpdateAgentProcedureParams
    | DeleteAgentProcedureParams
    | ListHolidaysParams
    | CreateHolidayParams
    | UpdateHolidayParams
    | DeleteHolidayParams
    | GetScheduleParams
    | SubmitBusinessInfoParams
    | UpdateBusinessInfoParams
    | UpdateAgentConfigParams
    | GetAnalyticsSummaryParams
    | GetWorkspacePlanParams
    | GetBookingPageSettingsParams
    | UpdateBookingPageSettingsParams
    | UpdateBookingPageAppearanceParams
    | GetBookingSlugStatusParams
    | ConfirmChangeParams
    | SetBookingSlugParams
    | ListClientInteractionsParams
    | CreateClientInteractionParams
    | DeleteClientInteractionParams
    | ListLocationsParams
    | CreateLocationParams
    | UpdateLocationParams
    | DeleteLocationParams
    | LeaveMessageParams
    | CreateServiceQuoteRequestParams
    | CreateProductQuoteRequestParams
    | ReportKnowledgeGapParams
    | OptInSmsReminderParams
    | OptOutSmsReminderParams
    | TriggerUserVerificationParams
    | ValidateUserVerificationCodeParams
    | OwnerListStaffParams
    | OwnerListAssetsParams
    | OwnerListLocationsParams
    | OwnerListServicesParams
    | OwnerListProductsParams
    | OwnerGetClientAppointmentsParams
}
type PromptAgentAPIModelInput = {
  prompt?: string
  llm?: LLM
  reasoning_effort?: LLMReasoningEffort | null
  service_tier?: LLMServiceTier
  thinking_budget?: number | null
  enable_reasoning_summary?: boolean
  temperature?: number | null
  max_tokens?: number
  tool_ids?: string[]
  tool_ids_strict?: boolean
  built_in_tools?: BuiltInToolsInput
  enable_parallel_tool_calls?: boolean
  mcp_server_ids?: string[]
  native_mcp_server_ids?: string[]
  knowledge_base?: KnowledgeBaseLocator[]
  custom_llm?: CustomLLM | null
  ignore_default_personality?: boolean | null
  rag?: RagConfigInput
  timezone?: string | null
  backup_llm_config?: BackupLLMDefault | BackupLLMDisabled | BackupLLMOverride
  cascade_timeout_seconds?: number
  tools?: (
    | WebhookToolConfigInput
    | ClientToolConfigInput
    | SystemToolConfigInput
    | MCPToolConfigInput
    | ApiIntegrationWebhookToolConfigInput
    | SMBToolConfig
  )[]
}
type AgentConfigAPIModelInput = {
  first_message?: string
  language?: string
  hinglish_mode?: boolean
  dynamic_variables?: DynamicVariablesConfig
  disable_first_message_interruptions?: boolean
  max_conversation_duration_message?: string
  text_behavior_overrides?: { [key: string]: BehaviorOverride } | null
  subagent_config?: SubagentConfigInput
  prompt?: PromptAgentAPIModelInput
}
type ConversationalConfigAPIModelInput = {
  asr?: ASRConversationalConfig
  turn?: TurnConfig
  tts?: TTSConversationalConfigInput
  conversation?: ConversationConfigInput
  language_presets?: { [key: string]: LanguagePresetInput }
  vad?: VADConfig
  agent?: AgentConfigAPIModelInput
}
type AnalysisScope = 'conversation' | 'agent'
type CriteriaScoringMode = 'binary' | 'numeric_uniform'
type PromptEvaluationCriteria = {
  id: string
  name: string
  type?: 'prompt'
  conversation_goal_prompt: string
  use_knowledge_base?: boolean
  scope?: AnalysisScope
  llm?: LLM | null
  scoring_mode?: CriteriaScoringMode
  max_score?: number
  score_instructions?: string | null
}
type EvaluationSettingsInput = { criteria?: PromptEvaluationCriteria[] }
type EmbedVariant = 'tiny' | 'compact' | 'full' | 'expandable'
type WidgetPlacement = 'top-left' | 'top' | 'top-right' | 'bottom-left' | 'bottom' | 'bottom-right'
type WidgetExpandable = 'never' | 'mobile' | 'desktop' | 'always'
type OrbAvatar = { type?: 'orb'; color_1?: string; color_2?: string }
type URLAvatar = { type?: 'url'; custom_url?: string }
type ImageAvatar = { type?: 'image'; url?: string }
type WidgetFeedbackMode = 'none' | 'during' | 'end'
type WidgetEndFeedbackType = 'rating'
type WidgetEndFeedbackConfig = { type?: WidgetEndFeedbackType }
type AllowlistItem = { hostname: string }
type WidgetStartCollapsed = 'never' | 'mobile' | 'always'
type WidgetTextContents = {
  main_label?: string | null
  start_call?: string | null
  start_chat?: string | null
  new_call?: string | null
  resume_call?: string | null
  end_call?: string | null
  end_chat?: string | null
  mute_microphone?: string | null
  change_language?: string | null
  collapse?: string | null
  expand?: string | null
  expand_widget?: string | null
  collapse_widget?: string | null
  dismiss?: string | null
  open_chat?: string | null
  copied?: string | null
  accept_terms?: string | null
  dismiss_terms?: string | null
  end_chat_confirmation_title?: string | null
  end_chat_confirmation_description?: string | null
  end_call_confirmation_title?: string | null
  end_call_confirmation_description?: string | null
  end_call_confirm?: string | null
  cancel_end_confirmation?: string | null
  listening_status?: string | null
  speaking_status?: string | null
  connecting_status?: string | null
  reconnecting_status?: string | null
  chatting_status?: string | null
  queue_waiting_status?: string | null
  queue_waiting_status_short?: string | null
  input_label?: string | null
  input_placeholder?: string | null
  input_placeholder_text_only?: string | null
  input_placeholder_new_conversation?: string | null
  user_ended_conversation?: string | null
  agent_ended_conversation?: string | null
  conversation_id?: string | null
  error_occurred?: string | null
  queue_timed_out?: string | null
  copy_id?: string | null
  initiate_feedback?: string | null
  request_follow_up_feedback?: string | null
  thanks_for_feedback?: string | null
  thanks_for_feedback_details?: string | null
  follow_up_feedback_placeholder?: string | null
  submit?: string | null
  go_back?: string | null
  send_message?: string | null
  text_mode?: string | null
  voice_mode?: string | null
  voice_mode_label?: string | null
  text_mode_label?: string | null
  switched_to_text_mode?: string | null
  switched_to_voice_mode?: string | null
  copy?: string | null
  download?: string | null
  wrap?: string | null
  agent_working?: string | null
  agent_done?: string | null
  agent_error?: string | null
  attach_file?: string | null
  remove_file?: string | null
  file_upload_error?: string | null
  file_type_unsupported?: string | null
  file_too_large?: string | null
  file_limit_reached?: string | null
  typing_indicator?: string | null
  thinking_status?: string | null
  rich_content_unavailable?: string | null
  carousel_previous?: string | null
  carousel_next?: string | null
  new_message?: string | null
  new_messages?: string | null
}
type WidgetStyles = {
  base?: string | null
  base_hover?: string | null
  base_active?: string | null
  base_border?: string | null
  base_subtle?: string | null
  base_primary?: string | null
  base_error?: string | null
  accent?: string | null
  accent_hover?: string | null
  accent_active?: string | null
  accent_border?: string | null
  accent_subtle?: string | null
  accent_primary?: string | null
  launcher_base?: string | null
  launcher_base_hover?: string | null
  launcher_base_active?: string | null
  launcher_base_border?: string | null
  launcher_base_subtle?: string | null
  launcher_base_primary?: string | null
  overlay_padding?: number | null
  button_radius?: number | null
  input_radius?: number | null
  bubble_radius?: number | null
  sheet_radius?: number | null
  compact_sheet_radius?: number | null
  dropdown_sheet_radius?: number | null
}
type WidgetLayout = 'default' | 'side-panel'
type WidgetTextContentsTranslation = {
  source?: { [key: string]: string }
  text?: { [key: string]: string }
}
type WidgetTermsTranslation = { source_hash: string; text: string }
type WidgetLanguagePreset = {
  text_contents?: WidgetTextContents | null
  text_contents_translation?: WidgetTextContentsTranslation | null
  terms_text?: string | null
  terms_html?: string | null
  terms_key?: string | null
  terms_translation?: WidgetTermsTranslation | null
}
type WidgetConfigInput = {
  variant?: EmbedVariant
  placement?: WidgetPlacement
  expandable?: WidgetExpandable
  avatar?: OrbAvatar | URLAvatar | ImageAvatar
  feedback_mode?: WidgetFeedbackMode
  end_feedback?: WidgetEndFeedbackConfig | null
  bg_color?: string
  text_color?: string
  btn_color?: string
  btn_text_color?: string
  border_color?: string
  focus_color?: string
  border_radius?: number | null
  btn_radius?: number | null
  action_text?: string | null
  start_call_text?: string | null
  end_call_text?: string | null
  expand_text?: string | null
  listening_text?: string | null
  speaking_text?: string | null
  shareable_page_text?: string | null
  shareable_page_show_terms?: boolean
  terms_text?: string | null
  terms_html?: string | null
  terms_key?: string | null
  show_avatar_when_collapsed?: boolean | null
  disable_banner?: boolean
  override_link?: string | null
  markdown_link_allowed_hosts?: AllowlistItem[]
  markdown_link_include_www?: boolean
  markdown_link_allow_http?: boolean
  mic_muting_enabled?: boolean
  transcript_enabled?: boolean
  text_input_enabled?: boolean
  conversation_mode_toggle_enabled?: boolean
  default_expanded?: boolean
  always_expanded?: boolean
  dismissible?: boolean
  start_collapsed?: WidgetStartCollapsed
  show_agent_status?: boolean
  show_conversation_id?: boolean
  strip_audio_tags?: boolean
  syntax_highlight_theme?: 'light' | 'dark' | null
  text_contents?: WidgetTextContents
  styles?: WidgetStyles
  show_resize_button?: boolean
  end_confirmation_enabled?: boolean
  mobile_fullscreen?: boolean
  transcript_speech_sync_enabled?: boolean
  layout?: WidgetLayout
  language_selector?: boolean
  supports_text_only?: boolean
  custom_avatar_path?: string | null
  language_presets?: { [key: string]: WidgetLanguagePreset }
}
type AnalysisProperty = {
  type: 'boolean' | 'string' | 'integer' | 'number'
  description?: string
  enum?: string[] | null
  is_system_provided?: boolean
  dynamic_variable?: string
  allowed_values?: AllowedValues | null
  allowed_values_dynamic_variable?: string
  constant_value?: string | number | number | boolean | null
  is_omitted?: boolean
  name?: string | null
  llm?: LLM | null
}
type AttachedUserEvaluationRef = {
  source: 'user'
  analysis_item_id: string
  version_id?: string
  additional_version_ids?: string[]
  scope?: AnalysisScope
  weight?: number | null
}
type SystemEvaluationId = '__system_eval_criteria_sentiment' | '__system_eval_criteria_frustration'
type AttachedSystemEvaluationRef = {
  source: 'system'
  analysis_item_id: SystemEvaluationId
  scope?: AnalysisScope
  weight?: number | null
}
type AttachedUserDataCollectionRef = {
  source: 'user'
  analysis_item_id: string
  version_id?: string
  scope?: AnalysisScope
}
type SystemDataCollectionId = '__system_data_collection_topic'
type AttachedSystemDataCollectionRef = {
  source: 'system'
  analysis_item_id: SystemDataCollectionId
  scope?: AnalysisScope
}
type AgentAnalysisItemsInput = {
  evaluation_criteria?: (AttachedUserEvaluationRef | AttachedSystemEvaluationRef)[]
  data_collection?: (AttachedUserDataCollectionRef | AttachedSystemDataCollectionRef)[]
}
type ASRConversationalConfigOverrideConfig = { keywords?: boolean }
type SoftTimeoutConfigOverrideConfig = {
  message?: boolean
  additional_soft_timeout_messages?: boolean
}
type TurnConfigOverrideConfig = {
  soft_timeout_config?: SoftTimeoutConfigOverrideConfig
  noisy_environment_message?: boolean
}
type TTSConversationalConfigOverrideConfig = {
  model_id?: boolean
  voice_id?: boolean
  supported_voices?: boolean
  stability?: boolean
  speed?: boolean
  similarity_boost?: boolean
  clone_strength?: boolean
  pronunciation_dictionary_locators?: boolean
}
type ConversationConfigOverrideConfig = { text_only?: boolean; max_duration_seconds?: boolean }
type PromptAgentAPIModelOverrideConfig = {
  prompt?: boolean
  llm?: boolean
  reasoning_effort?: boolean
  tool_ids?: boolean
  tool_ids_strict?: boolean
  native_mcp_server_ids?: boolean
  knowledge_base?: boolean
}
type AgentConfigOverrideConfig = {
  first_message?: boolean
  language?: boolean
  max_conversation_duration_message?: boolean
  prompt?: PromptAgentAPIModelOverrideConfig
}
type ConversationConfigClientOverrideConfigInput = {
  asr?: ASRConversationalConfigOverrideConfig
  turn?: TurnConfigOverrideConfig
  tts?: TTSConversationalConfigOverrideConfig
  conversation?: ConversationConfigOverrideConfig
  agent?: AgentConfigOverrideConfig
}
type ConversationInitiationClientDataConfigInput = {
  conversation_config_override?: ConversationConfigClientOverrideConfigInput
  custom_llm_extra_body?: boolean
  enable_conversation_initiation_client_data_from_webhook?: boolean
  enable_starting_workflow_node_id_from_client?: boolean
  enable_procedure_ids_from_client?: boolean
}
type ConversationInitiationClientDataWebhook = {
  url: string
  request_headers: { [key: string]: string | ConvAISecretLocator | ConvAIEnvVarLocator }
}
type WebhookEventType =
  | 'transcript'
  | 'audio'
  | 'call_initiation_failure'
  | 'answering_machine_detection'
  | 'unredacted_transcript'
  | 'unredacted_audio'
type WebhookTranscriptFormat = 'json' | 'opentelemetry'
type ConvAIWebhooks = {
  post_call_webhook_id?: string | null
  events?: WebhookEventType[]
  transcript_format?: WebhookTranscriptFormat
  include_envelope?: boolean
  exclude_transcript?: boolean
  send_audio?: boolean | null
}
type AgentWorkspaceOverridesInput = {
  conversation_initiation_client_data_webhook?: ConversationInitiationClientDataWebhook | null
  webhooks?: ConvAIWebhooks
}
type AttachedTestModel = { test_id: string; workflow_node_id?: string | null }
type AgentTestingSettings = { attached_tests?: AttachedTestModel[] }
type FocusGuardrail = { is_enabled?: boolean }
type PromptInjectionGuardrail = { is_enabled?: boolean }
type GuardrailExecutionMode = 'streaming' | 'blocking'
type ContentThresholdGuardrail = {
  is_enabled?: boolean
  threshold?: number | 'low' | 'medium' | 'high'
}
type ContentConfig = {
  sexual?: ContentThresholdGuardrail
  violence?: ContentThresholdGuardrail
  harassment?: ContentThresholdGuardrail
  self_harm?: ContentThresholdGuardrail
  profanity?: ContentThresholdGuardrail
  religion_or_politics?: ContentThresholdGuardrail
  medical_and_legal_information?: ContentThresholdGuardrail
}
type EndCallTriggerAction = { type?: 'end_call' }
type RetryTriggerAction = { type?: 'retry'; feedback?: string }
type ContentGuardrailInput = {
  execution_mode?: GuardrailExecutionMode
  config?: ContentConfig
  trigger_action?: EndCallTriggerAction | RetryTriggerAction
}
type ThresholdGuardrail = { is_enabled?: boolean; threshold?: number }
type ModerationConfig = {
  sexual?: ThresholdGuardrail
  violence?: ThresholdGuardrail
  violence_graphic?: ThresholdGuardrail
  harassment?: ThresholdGuardrail
  harassment_threatening?: ThresholdGuardrail
  hate?: ThresholdGuardrail
  hate_threatening?: ThresholdGuardrail
  self_harm_instructions?: ThresholdGuardrail
  self_harm?: ThresholdGuardrail
  self_harm_intent?: ThresholdGuardrail
  sexual_minors?: ThresholdGuardrail
}
type ModerationGuardrailInput = {
  execution_mode?: GuardrailExecutionMode
  config?: ModerationConfig
}
type CustomGuardrailConfig = {
  is_enabled?: boolean
  name: string
  prompt: string
  execution_mode?: GuardrailExecutionMode
  model?:
    | 'gemini-2.5-flash-lite'
    | 'gemini-2.5-flash'
    | 'gemini-3.1-flash-lite'
    | 'gemini-3.5-flash'
    | 'claude-haiku-4-5'
    | 'claude-sonnet-4-6'
    | 'gpt-5.4-nano'
    | 'gpt-5.4-mini'
  service_tier?: LLMServiceTier
  history_message_count?: number
  history_include_tool_calls?: boolean
  trigger_action?: EndCallTriggerAction | RetryTriggerAction
  include_rationale?: boolean
  evaluate_full_response_only?: boolean
}
type CustomGuardrailsConfigInput = { configs?: CustomGuardrailConfig[] }
type CustomGuardrailInput = { config?: CustomGuardrailsConfigInput }
type GuardrailsV1Input = {
  version?: '1'
  focus?: FocusGuardrail
  prompt_injection?: PromptInjectionGuardrail
  content?: ContentGuardrailInput
  moderation?: ModerationGuardrailInput | null
  custom?: CustomGuardrailInput
}
type AuthSettings = {
  enable_auth?: boolean
  allowlist?: AllowlistItem[]
  require_origin_header?: boolean
  shareable_token?: string | null
}
type AgentCallLimits = {
  agent_concurrency_limit?: number
  daily_limit?: number
  bursting_enabled?: boolean
}
type AgentHoldAudioConfig = {
  audio_path: string
  audio_url: string
  original_filename: string
  duration_secs: number
  size_bytes: number
}
type AgentQueueingConfig = {
  enabled?: boolean
  wait_timeout_seconds?: number
  hold_audio?: AgentHoldAudioConfig | null
}
type ConfigEntityType =
  | 'name'
  | 'name.name_given'
  | 'name.name_family'
  | 'name.name_other'
  | 'email_address'
  | 'contact_number'
  | 'dob'
  | 'age'
  | 'religious_belief'
  | 'political_opinion'
  | 'sexual_orientation'
  | 'ethnicity_race'
  | 'marital_status'
  | 'occupation'
  | 'physical_attribute'
  | 'language'
  | 'criminal_record'
  | 'username'
  | 'password'
  | 'url'
  | 'organization'
  | 'financial_id'
  | 'financial_id.payment_card'
  | 'financial_id.payment_card.payment_card_number'
  | 'financial_id.payment_card.payment_card_expiration_date'
  | 'financial_id.payment_card.payment_card_cvv'
  | 'financial_id.bank_account'
  | 'financial_id.bank_account.bank_account_number'
  | 'financial_id.bank_account.bank_routing_number'
  | 'financial_id.bank_account.swift_bic_code'
  | 'financial_id.financial_id_other'
  | 'location'
  | 'location.location_address'
  | 'location.location_city'
  | 'location.location_postal_code'
  | 'location.location_coordinate'
  | 'location.location_state'
  | 'location.location_country'
  | 'location.location_other'
  | 'date'
  | 'date_interval'
  | 'unique_id'
  | 'unique_id.government_issued_id'
  | 'unique_id.account_number'
  | 'unique_id.vehicle_id'
  | 'unique_id.healthcare_number'
  | 'unique_id.healthcare_number.medical_record_number'
  | 'unique_id.healthcare_number.health_plan_beneficiary_number'
  | 'unique_id.device_id'
  | 'unique_id.unique_id_other'
  | 'medical'
  | 'medical.medical_condition'
  | 'medical.medication'
  | 'medical.medical_procedure'
  | 'medical.medical_measurement'
  | 'medical.medical_other'
type ConversationHistoryRedactionConfig = {
  enabled?: boolean
  entities?: ConfigEntityType[]
  excluded_data_collection_ids?: string[]
}
type UserMemoryScale = 'minimal' | 'balanced' | 'maximum'
type IdentityVerificationMethod =
  | 'unverified'
  | 'workspace_asserted'
  | 'provider_asserted'
  | 'challenge_verified'
type IdentityPolicyRule = { verification_method: IdentityVerificationMethod }
type IdentityPolicyInput = { rules: IdentityPolicyRule[] }
type UserMemorySettingsInput = {
  enabled?: boolean
  scale?: UserMemoryScale
  identity_policy?: IdentityPolicyInput
}
type PrivacyConfigInput = {
  record_voice?: boolean
  retention_days?: number
  delete_transcript_and_pii?: boolean
  delete_audio?: boolean
  apply_to_existing_conversations?: boolean
  zero_retention_mode?: boolean
  conversation_history_redaction?: ConversationHistoryRedactionConfig
  user_memory?: UserMemorySettingsInput
}
type AgentTrustContext = 'unknown' | 'low' | 'high'
type TopicDiscoverySettings = { [key: string]: unknown }
type SentimentAnalysisSettings = { [key: string]: unknown }
type AlertingMonitorConfig = {
  enabled?: boolean | null
  threshold?: number | null
  relative_increase_threshold?: number | null
  min_failure_count?: number | null
  min_history_bucket_count?: number | null
  min_sample_count?: number | null
  suspect_trigger_threshold?: number | null
  auto_resolve_after_inactive_minutes?: number | null
}
type AlertingWebhookNotifier = { type?: 'webhook'; webhook_id: string }
type AlertingPagerDutyNotifier = {
  type?: 'integration'
  integration_type?: 'pagerduty'
  connection_id: string
}
type AlertingSlackNotifier = {
  type?: 'integration'
  integration_type?: 'slack'
  connection_id: string
  channel_id: string
}
type AlertingSettings = {
  monitor_configs?: { [key: string]: AlertingMonitorConfig }
  auto_resolve_after_inactive_minutes?: number | null
  environments?: string[] | null
  notifiers?: (AlertingWebhookNotifier | AlertingPagerDutyNotifier | AlertingSlackNotifier)[]
}
type AgentPlatformSettingsRequestModel = {
  evaluation?: EvaluationSettingsInput
  widget?: WidgetConfigInput
  data_collection?: { [key: string]: AnalysisProperty }
  data_collection_scopes?: { [key: string]: AnalysisScope }
  analysis_items?: AgentAnalysisItemsInput | null
  overrides?: ConversationInitiationClientDataConfigInput
  workspace_overrides?: AgentWorkspaceOverridesInput
  testing?: AgentTestingSettings
  archived?: boolean
  guardrails?: GuardrailsV1Input
  summary_language?: string | null
  auto_translate_transcript_to_app_language?: boolean | null
  auth?: AuthSettings
  call_limits?: AgentCallLimits
  queueing_config?: AgentQueueingConfig
  privacy?: PrivacyConfigInput
  trust_context?: AgentTrustContext
  analysis_llm?: LLM
  topic_discovery?: TopicDiscoverySettings
  sentiment_analysis?: SentimentAnalysisSettings
  alerting?: AlertingSettings | null
}
type WorkflowUnconditionalModelInput = { label?: string | null; type?: 'unconditional' }
type WorkflowLLMConditionModelInput = { label?: string | null; type?: 'llm'; condition: string }
type WorkflowResultConditionModelInput = {
  label?: string | null
  type?: 'result'
  successful: boolean
}
type WorkflowExpressionConditionModelInput = {
  label?: string | null
  type?: 'expression'
  expression: ASTNodeInput
}
type PositionInput = { x?: number; y?: number }
type WorkflowEdgeModelInput = {
  source: string
  target: string
  forward_condition?:
    | (
        | WorkflowUnconditionalModelInput
        | WorkflowLLMConditionModelInput
        | WorkflowResultConditionModelInput
        | WorkflowExpressionConditionModelInput
      )
    | null
  backward_condition?:
    | (
        | WorkflowUnconditionalModelInput
        | WorkflowLLMConditionModelInput
        | WorkflowResultConditionModelInput
        | WorkflowExpressionConditionModelInput
      )
    | null
  reroutes?: PositionInput[]
}
type WorkflowStartNodeModelInput = {
  type?: 'start'
  position?: PositionInput
  edge_order?: string[]
}
type WorkflowEndNodeOutcome = 'success' | 'failure'
type WorkflowEndNodeModelInput = {
  type?: 'end'
  position?: PositionInput
  edge_order?: string[]
  outcome?: WorkflowEndNodeOutcome
}
type WorkflowPhoneNumberNodeModelInput = {
  custom_sip_headers?: (CustomSIPHeader | CustomSIPHeaderWithDynamicVariable)[]
  transfer_destination:
    | PhoneNumberTransferDestination
    | SIPUriTransferDestination
    | PhoneNumberDynamicVariableTransferDestination
    | SIPUriDynamicVariableTransferDestination
  transfer_type?: TransferTypeEnum
  sip_refer_play_dialtone?: boolean
  uui?: UUITransferConfig | null
  post_dial_digits?: (PostDialDigitsStatic | PostDialDigitsDynamicVariable) | null
  type?: 'phone_number'
  position?: PositionInput
  edge_order?: string[]
  provider_configs?: (TwilioTransferInput | SIPTransferInput | ExotelTransferInput)[]
}
type ASRConversationalConfigWorkflowOverride = {
  quality?: ASRQuality | null
  provider?: ASRProvider | null
  user_input_audio_format?: ASRInputFormat | null
  keywords?: string[] | null
}
type SoftTimeoutConfigWorkflowOverride = {
  timeout_seconds?: number | null
  message?: string | null
  additional_soft_timeout_messages?: string[] | null
  use_llm_generated_message?: boolean | null
  randomize_fillers?: boolean | null
  max_soft_timeouts_per_generation?: number | null
  pause_after_filler?: boolean | null
  llm_generated_message_prompt_override?: string | null
  disable_until_first_user_message?: boolean | null
}
type TurnConfigWorkflowOverride = {
  turn_timeout?: number | null
  initial_wait_time?: number | null
  silence_end_call_timeout?: number | null
  mode?: TurnMode | null
  turn_eagerness?: TurnEagerness | null
  spelling_patience?: SpellingPatience | null
  speculative_turn?: boolean | null
  retranscribe_on_turn_timeout?: boolean | null
  turn_model?: TurnModel | null
  interruption_ignore_terms?: string[] | null
  interruption_ignore_term_languages?: string[] | null
  merge_with_default_ignore_terms?: boolean | null
  transcribe_on_disabled_interruptions?: boolean | null
  soft_timeout_config?: SoftTimeoutConfigWorkflowOverride | null
  noisy_environment_message?: string | null
}
type TTSConversationalConfigWorkflowOverrideInput = {
  model_id?: TTSConversationalModel | null
  voice_id?: string | null
  supported_voices?: SupportedVoice[] | null
  expressive_mode?: boolean | null
  suggested_audio_tags?: SuggestedAudioTag[] | null
  agent_output_audio_format?: TTSOutputFormat | null
  optimize_streaming_latency?: TTSOptimizeStreamingLatency | null
  stability?: number | null
  speed?: number | null
  similarity_boost?: number | null
  clone_strength?: number | null
  text_normalisation_type?: TextNormalisationType | null
  pronunciation_dictionary_locators?: PydanticPronunciationDictionaryVersionLocator[] | null
  enable_phoneme_tags?: boolean | null
  audio_effects?: EffectsSpecInput | null
}
type FileInputConfigWorkflowOverride = {
  enabled?: boolean | null
  max_files_in_memory?: number | null
  max_files_per_conversation?: number | null
}
type BackgroundSoundConfigWorkflowOverride = {
  source_type?: BackgroundSoundSourceType | null
  source_id?: BackgroundSoundPresetId | null
  volume?: number | null
  crossfade_loop?: boolean | null
}
type ConversationConfigWorkflowOverrideInput = {
  text_only?: boolean | null
  max_duration_seconds?: number | null
  client_events?: ClientEvent[] | null
  file_input?: FileInputConfigWorkflowOverride | null
  monitoring_enabled?: boolean | null
  monitoring_events?: ClientEvent[] | null
  dtmf_input_settings?: DTMFInputConfig | null
  background_sound?: BackgroundSoundConfigWorkflowOverride | null
  source_attribution?: boolean | null
}
type VADConfigWorkflowOverride = { background_voice_detection?: boolean | null }
type DynamicVariablesConfigWorkflowOverride = {
  dynamic_variable_placeholders?: { [key: string]: unknown } | null
}
type BuiltInToolsWorkflowOverrideInput = {
  transfer_to_agent?: SystemToolConfigInput | null
  update_state?: SystemToolConfigInput | null
  end_call?: SystemToolConfigInput | null
  language_detection?: SystemToolConfigInput | null
  transfer_to_number?: SystemToolConfigInput | null
  skip_turn?: SystemToolConfigInput | null
  play_keypad_touch_tone?: SystemToolConfigInput | null
  voicemail_detection?: SystemToolConfigInput | null
}
type RagConfigWorkflowOverrideInput = {
  enabled?: boolean | null
  embedding_model?: EmbeddingModelEnum | null
  max_vector_distance?: number | null
  max_documents_length?: number | null
  max_retrieved_rag_chunks_count?: number | null
  num_candidates?: number | null
  query_rewrite_prompt_override?: string | null
  knowledge_base_tool_info?: KnowledgeBaseToolInfo | null
}
type PromptAgentAPIModelWorkflowOverrideInput = {
  prompt?: string | null
  llm?: LLM | null
  reasoning_effort?: LLMReasoningEffort | null
  service_tier?: LLMServiceTier | null
  thinking_budget?: number | null
  enable_reasoning_summary?: boolean | null
  temperature?: number | null
  max_tokens?: number | null
  tool_ids?: string[] | null
  tool_ids_strict?: boolean | null
  built_in_tools?: BuiltInToolsWorkflowOverrideInput | null
  enable_parallel_tool_calls?: boolean | null
  mcp_server_ids?: string[] | null
  native_mcp_server_ids?: string[] | null
  knowledge_base?: KnowledgeBaseLocator[] | null
  custom_llm?: CustomLLM | null
  ignore_default_personality?: boolean | null
  rag?: RagConfigWorkflowOverrideInput | null
  timezone?: string | null
  backup_llm_config?: BackupLLMDefault | BackupLLMDisabled | BackupLLMOverride | null
  cascade_timeout_seconds?: number | null
  tools?:
    | (
        | WebhookToolConfigInput
        | ClientToolConfigInput
        | SystemToolConfigInput
        | MCPToolConfigInput
        | ApiIntegrationWebhookToolConfigInput
        | SMBToolConfig
      )[]
    | null
}
type AgentConfigAPIModelWorkflowOverrideInput = {
  first_message?: string | null
  language?: string | null
  hinglish_mode?: boolean | null
  dynamic_variables?: DynamicVariablesConfigWorkflowOverride | null
  disable_first_message_interruptions?: boolean | null
  max_conversation_duration_message?: string | null
  text_behavior_overrides?: { [key: string]: BehaviorOverride } | null
  prompt?: PromptAgentAPIModelWorkflowOverrideInput | null
}
type ConversationalConfigAPIModelWorkflowOverrideInput = {
  asr?: ASRConversationalConfigWorkflowOverride | null
  turn?: TurnConfigWorkflowOverride | null
  tts?: TTSConversationalConfigWorkflowOverrideInput | null
  conversation?: ConversationConfigWorkflowOverrideInput | null
  language_presets?: { [key: string]: LanguagePresetInput } | null
  vad?: VADConfigWorkflowOverride | null
  agent?: AgentConfigAPIModelWorkflowOverrideInput | null
}
type EntryBehavior = 'generate_immediately' | 'wait_for_user' | 'auto'
type WorkflowOverrideAgentNodeModelInput = {
  type?: 'override_agent'
  position?: PositionInput
  edge_order?: string[]
  conversation_config?: ConversationalConfigAPIModelWorkflowOverrideInput
  additional_prompt?: string
  additional_knowledge_base?: KnowledgeBaseLocator[]
  additional_tool_ids?: string[]
  label: string
  entry_behavior?: EntryBehavior
  allow_interruptions_on_entry?: boolean
}
type WorkflowStandaloneAgentNodeModelInput = {
  type?: 'standalone_agent'
  position?: PositionInput
  edge_order?: string[]
  agent_id?: string | null
  branch_id?: string | null
  node_id?: string | null
  delay_ms?: number
  transfer_message?: string | null
  enable_transferred_agent_first_message?: boolean
  preserve_client_tts_overrides?: boolean
  preserve_voice_settings?: boolean
}
type TranslatedString = { value: string }
type SayNodeLiteralMessageInput = {
  type?: 'literal'
  text: string
  text_translations?: { [key: string]: TranslatedString }
}
type SayNodePromptMessageInput = { type?: 'prompt'; prompt: string }
type WorkflowSayNodeModelInput = {
  type?: 'say'
  position?: PositionInput
  edge_order?: string[]
  conversation_config?: ConversationalConfigAPIModelWorkflowOverrideInput
  additional_prompt?: string
  additional_knowledge_base?: KnowledgeBaseLocator[]
  additional_tool_ids?: string[]
  label: string
  message: SayNodeLiteralMessageInput | SayNodePromptMessageInput
  wait_for_speech_completion?: boolean
  wait_for_user_response?: boolean
}
type WorkflowToolLocator = {
  tool_id: string
  schema_overrides?: {
    [key: string]:
      | ConstantSchemaOverride
      | DynamicVariableSchemaOverride
      | LLMSchemaOverride
      | OmitSchemaOverride
  } | null
}
type WorkflowToolNodeModelInput = {
  type?: 'tool'
  position?: PositionInput
  edge_order?: string[]
  tools?: WorkflowToolLocator[]
}
type WorkflowUpdateStateNodeModelInput = {
  type?: 'update_state'
  position?: PositionInput
  edge_order?: string[]
  label: string
  updates: StateUpdateInput[]
}
type WorkflowStartProcedureNodeModelInput = {
  type?: 'start_procedure'
  position?: PositionInput
  edge_order?: string[]
  procedure_id: string
}
type AgentWorkflowRequestModel = {
  edges?: { [key: string]: WorkflowEdgeModelInput }
  nodes?: {
    [key: string]:
      | WorkflowStartNodeModelInput
      | WorkflowEndNodeModelInput
      | WorkflowPhoneNumberNodeModelInput
      | WorkflowOverrideAgentNodeModelInput
      | WorkflowStandaloneAgentNodeModelInput
      | WorkflowSayNodeModelInput
      | WorkflowToolNodeModelInput
      | WorkflowUpdateStateNodeModelInput
      | WorkflowStartProcedureNodeModelInput
  }
  prevent_subagent_loops?: boolean
}
type BodyCreateAgentV1ConvaiAgentsCreatePost = {
  conversation_config: ConversationalConfigAPIModelInput
  platform_settings?: AgentPlatformSettingsRequestModel | null
  workflow?: AgentWorkflowRequestModel
  name?: string | null
  tags?: string[] | null
}
type CreateAgentResponseModel = { agent_id: string }
type ResourceAccessInfo = {
  is_creator: boolean
  creator_name: string
  creator_email: string
  role: 'admin' | 'editor' | 'commenter' | 'viewer'
  anonymous_access_level_override?: 'admin' | 'editor' | 'commenter' | 'viewer' | null
  access_source?: 'creator' | 'explicit' | 'workspace_admin' | 'workspace_default' | null
}
type AgentSummaryResponseModel = {
  agent_id: string
  name: string
  voice_id: string
  tags: string[]
  created_at_unix_secs: number
  updated_at_unix_secs: number
  access_info: ResourceAccessInfo
  last_call_time_unix_secs?: number | null
  archived?: boolean
}
type AgentSummaryBatchSuccessfulResponseModel = {
  status: 'success'
  data: AgentSummaryResponseModel
}
type BatchFailureResponseModel = {
  status: 'failure'
  error_code: number
  error_status: string
  error_message: string
}
type EffectsSpecOutput = {
  filter_preset_id: string | null
  distance: number
  environment_id: string | null
  background_noise_id: string | null
  send_level: number
  pan: number
}
type TTSConversationalConfigOutput = {
  model_id?: TTSConversationalModel
  voice_id?: string
  supported_voices?: SupportedVoice[]
  expressive_mode?: boolean
  suggested_audio_tags?: SuggestedAudioTag[]
  agent_output_audio_format?: TTSOutputFormat
  optimize_streaming_latency?: TTSOptimizeStreamingLatency
  stability?: number
  speed?: number
  similarity_boost?: number
  clone_strength?: number
  text_normalisation_type?: TextNormalisationType
  pronunciation_dictionary_locators?: PydanticPronunciationDictionaryVersionLocator[]
  enable_phoneme_tags?: boolean
  audio_effects?: EffectsSpecOutput | null
}
type ConversationConfigOutput = {
  text_only?: boolean
  max_duration_seconds?: number
  max_duration_warning_seconds?: number | null
  client_events?: ClientEvent[]
  file_input?: FileInputConfig
  monitoring_enabled?: boolean
  monitoring_events?: ClientEvent[]
  dtmf_input_settings?: DTMFInputConfig | null
  background_sound?: BackgroundSoundConfig
  source_attribution?: boolean
}
type PromptAgentAPIModelOverrideOutput = {
  prompt?: string | null
  llm?: LLM | null
  reasoning_effort?: LLMReasoningEffort | null
  tool_ids?: string[] | null
  tool_ids_strict?: boolean | null
  native_mcp_server_ids?: string[] | null
  knowledge_base?: KnowledgeBaseLocator[] | null
}
type AgentConfigOverrideOutput = {
  first_message?: string | null
  language?: string | null
  max_conversation_duration_message?: string | null
  prompt?: PromptAgentAPIModelOverrideOutput | null
}
type ConversationConfigClientOverrideOutput = {
  asr?: ASRConversationalConfigOverride | null
  turn?: TurnConfigOverride | null
  tts?: TTSConversationalConfigOverride | null
  conversation?: ConversationConfigOverride | null
  agent?: AgentConfigOverrideOutput | null
}
type LanguagePresetOutput = {
  overrides: ConversationConfigClientOverrideOutput
  first_message_translation?: LanguagePresetTranslation | null
  soft_timeout_translation?: LanguagePresetTranslation | null
  noisy_environment_message_translation?: LanguagePresetTranslation | null
}
type AnyOfJsonSchemaPropertyOutput = {
  any_of: ObjectJsonSchemaPropertyOutput[]
  discriminator: string
  description?: string
}
type ArrayJsonSchemaPropertyOutput = {
  description?: string
  dynamic_variable?: string
  constant_value?: any[] | null
  is_omitted?: boolean
  type?: 'array'
  items?:
    | LiteralJsonSchemaProperty
    | ObjectJsonSchemaPropertyOutput
    | ArrayJsonSchemaPropertyOutput
    | AnyOfJsonSchemaPropertyOutput
}
type ObjectJsonSchemaPropertyOutput = {
  description?: string
  dynamic_variable?: string
  constant_value?: { [key: string]: unknown } | null
  is_omitted?: boolean
  type?: 'object'
  required?: string[]
  properties?: {
    [key: string]:
      | LiteralJsonSchemaProperty
      | ObjectJsonSchemaPropertyOutput
      | ArrayJsonSchemaPropertyOutput
      | AnyOfJsonSchemaPropertyOutput
  }
  required_constraints?: RequiredConstraints | null
  additional_properties?:
    | (
        | LiteralJsonSchemaProperty
        | ObjectJsonSchemaPropertyOutput
        | ArrayJsonSchemaPropertyOutput
        | AnyOfJsonSchemaPropertyOutput
      )
    | null
}
type SubAgentOutput = {
  execution_mode?: 'immediate' | 'async'
  timeout_secs?: number
  agent_id: string
  branch_id?: string | null
  description: string
  parameters?: ObjectJsonSchemaPropertyOutput | null
}
type SubagentConfigOutput = { agents?: SubAgentOutput[]; self_subagent?: SelfSubagent | null }
type AgentTransferOutput = {
  agent_id?: string | null
  branch_id?: string | null
  node_id?: string | null
  condition: string
  delay_ms?: number
  transfer_message?: string | null
  enable_transferred_agent_first_message?: boolean
  is_workflow_node_transfer?: boolean
  preserve_client_tts_overrides?: boolean
  preserve_voice_settings?: boolean
}
type TransferToAgentToolConfigOutput = {
  system_tool_type?: 'transfer_to_agent'
  transfers: AgentTransferOutput[]
}
type PhoneDestinationOutput = { destination: string; type: 'phone' }
type PhoneDynamicVariableDestinationOutput = { destination: string; type: 'phone_dynamic_variable' }
type TwilioWarmConferenceTransferConfigOutput = {
  transfer_destination: PhoneDestinationOutput | PhoneDynamicVariableDestinationOutput
  post_dial_digits: (PostDialDigitsStatic | PostDialDigitsDynamicVariable) | null
  type: 'twilio_warm_conference_transfer'
}
type TwilioColdBlindTransferConfigOutput = {
  transfer_destination: PhoneDestinationOutput | PhoneDynamicVariableDestinationOutput
  post_dial_digits: (PostDialDigitsStatic | PostDialDigitsDynamicVariable) | null
  type: 'twilio_cold_blind_transfer'
}
type TwilioTransferOutput = {
  type: 'twilio'
  config: TwilioWarmConferenceTransferConfigOutput | TwilioColdBlindTransferConfigOutput
}
type SIPColdConferenceTransferConfigOutput = {
  custom_sip_headers: (CustomSIPHeader | CustomSIPHeaderWithDynamicVariable)[]
  transfer_destination: PhoneDestinationOutput | PhoneDynamicVariableDestinationOutput
  type: 'sip_cold_conference_transfer'
}
type SipUriDestinationOutput = { destination: string; type: 'sip_uri' }
type SipUriDynamicVariableDestinationOutput = {
  destination: string
  type: 'sip_uri_dynamic_variable'
}
type SIPColdReferTransferConfigOutput = {
  custom_sip_headers: (CustomSIPHeader | CustomSIPHeaderWithDynamicVariable)[]
  transfer_destination:
    | PhoneDestinationOutput
    | SipUriDestinationOutput
    | PhoneDynamicVariableDestinationOutput
    | SipUriDynamicVariableDestinationOutput
  type: 'sip_cold_refer_transfer'
  uui: UUITransferConfig | null
  play_dialtone: boolean
}
type SIPTransferOutput = {
  type: 'sip_trunk'
  config: SIPColdConferenceTransferConfigOutput | SIPColdReferTransferConfigOutput
}
type ExotelColdBlindTransferConfigOutput = {
  transfer_destination: PhoneDestinationOutput | PhoneDynamicVariableDestinationOutput
  type: 'exotel_cold_blind_transfer'
}
type ExotelWarmTransferConfigOutput = {
  transfer_destination: PhoneDestinationOutput | PhoneDynamicVariableDestinationOutput
  type: 'exotel_warm_transfer'
}
type ExotelTransferOutput = {
  type: 'exotel'
  config: ExotelColdBlindTransferConfigOutput | ExotelWarmTransferConfigOutput
}
type TransferRuleOutput = {
  provider_configs: (TwilioTransferOutput | SIPTransferOutput | ExotelTransferOutput)[]
  condition: string
}
type TransferToNumberToolConfigOutput = {
  system_tool_type?: 'transfer_to_number'
  transfers: PhoneNumberTransfer[]
  transfer_rules?: TransferRuleOutput[]
  enable_client_message?: boolean
}
type ASTStringNodeOutput = { type: 'string_literal'; value: string }
type ASTNumberNodeOutput = { type: 'number_literal'; value: number | number }
type ASTBooleanNodeOutput = { type: 'boolean_literal'; value: boolean }
type ASTNullNodeOutput = { type: 'null_literal' }
type ASTLLMNodeOutput = { type: 'llm'; value_schema: LLMLiteralJsonSchemaProperty; prompt: string }
type ASTDynamicVariableNodeOutput = { type: 'dynamic_variable'; name: string }
type ASTOrOperatorNodeOutput = { type: 'or_operator'; children: ASTNodeOutput[] }
type ASTAndOperatorNodeOutput = { type: 'and_operator'; children: ASTNodeOutput[] }
type ASTEqualsOperatorNodeOutput = {
  type: 'eq_operator'
  left: ASTNodeOutput
  right: ASTNodeOutput
}
type ASTNotEqualsOperatorNodeOutput = {
  type: 'neq_operator'
  left: ASTNodeOutput
  right: ASTNodeOutput
}
type ASTGreaterThanOperatorNodeOutput = {
  type: 'gt_operator'
  left: ASTNodeOutput
  right: ASTNodeOutput
}
type ASTLessThanOperatorNodeOutput = {
  type: 'lt_operator'
  left: ASTNodeOutput
  right: ASTNodeOutput
}
type ASTGreaterThanOrEqualsOperatorNodeOutput = {
  type: 'gte_operator'
  left: ASTNodeOutput
  right: ASTNodeOutput
}
type ASTLessThanOrEqualsOperatorNodeOutput = {
  type: 'lte_operator'
  left: ASTNodeOutput
  right: ASTNodeOutput
}
type ASTAdditionOperatorNodeOutput = {
  type: 'add_operator'
  left: ASTNodeOutput
  right: ASTNodeOutput
}
type ASTSubtractionOperatorNodeOutput = {
  type: 'sub_operator'
  left: ASTNodeOutput
  right: ASTNodeOutput
}
type ASTMultiplicationOperatorNodeOutput = {
  type: 'mul_operator'
  left: ASTNodeOutput
  right: ASTNodeOutput
}
type ASTDivisionOperatorNodeOutput = {
  type: 'div_operator'
  left: ASTNodeOutput
  right: ASTNodeOutput
}
type ASTConditionalOperatorNodeOutput = {
  type: 'conditional_operator'
  condition: ASTNodeOutput
  trueExpression: ASTNodeOutput
  falseExpression: ASTNodeOutput
}
type ASTNodeOutput =
  | ASTStringNodeOutput
  | ASTNumberNodeOutput
  | ASTBooleanNodeOutput
  | ASTNullNodeOutput
  | ASTLLMNodeOutput
  | ASTDynamicVariableNodeOutput
  | ASTOrOperatorNodeOutput
  | ASTAndOperatorNodeOutput
  | ASTEqualsOperatorNodeOutput
  | ASTNotEqualsOperatorNodeOutput
  | ASTGreaterThanOperatorNodeOutput
  | ASTLessThanOperatorNodeOutput
  | ASTGreaterThanOrEqualsOperatorNodeOutput
  | ASTLessThanOrEqualsOperatorNodeOutput
  | ASTAdditionOperatorNodeOutput
  | ASTSubtractionOperatorNodeOutput
  | ASTMultiplicationOperatorNodeOutput
  | ASTDivisionOperatorNodeOutput
  | ASTConditionalOperatorNodeOutput
type StateUpdateOutput = {
  type: 'dynamic_variable'
  variable_name: string
  expression: ASTNodeOutput
  required: boolean
}
type UpdateStateToolConfigOutput = {
  system_tool_type: 'update_state'
  updates: StateUpdateOutput[]
}
type SystemToolConfigOutput = {
  type?: 'system'
  name: string
  description?: string
  response_timeout_secs?: number
  disable_interruptions?: boolean
  interruption_mode?: ToolInterruptionMode
  force_pre_tool_speech?: boolean
  pre_tool_speech?: PreToolSpeechMode
  assignments?: DynamicVariableAssignment[]
  tool_call_sound?: ToolCallSoundType | null
  tool_call_sound_behavior?: ToolCallSoundBehavior
  tool_error_handling_mode?: ToolErrorHandlingMode
  params:
    | EndCallToolConfig
    | LanguageDetectionToolConfig
    | TransferToAgentToolConfigOutput
    | TransferToNumberToolConfigOutput
    | SkipTurnToolConfig
    | PlayDTMFToolConfig
    | VoicemailDetectionToolConfig
    | UpdateStateToolConfigOutput
    | KnowledgeBaseRagToolConfig
    | KnowledgeBaseToolConfig
    | StartProcedureToolConfig
    | EndProcedureToolConfig
}
type BuiltInToolsOutput = {
  transfer_to_agent?: SystemToolConfigOutput | null
  update_state?: SystemToolConfigOutput | null
  end_call?: SystemToolConfigOutput | null
  language_detection?: SystemToolConfigOutput | null
  transfer_to_number?: SystemToolConfigOutput | null
  skip_turn?: SystemToolConfigOutput | null
  play_keypad_touch_tone?: SystemToolConfigOutput | null
  voicemail_detection?: SystemToolConfigOutput | null
}
type RagConfigOutput = {
  enabled?: boolean
  embedding_model?: EmbeddingModelEnum
  max_vector_distance?: number
  max_documents_length?: number
  max_retrieved_rag_chunks_count?: number
  num_candidates?: number | null
  query_rewrite_prompt_override?: string | null
  knowledge_base_tool_info?: KnowledgeBaseToolInfo | null
}
type QueryArrayJsonSchemaPropertyOutput = {
  description?: string
  dynamic_variable?: string
  constant_value?: any[] | null
  is_omitted?: boolean
  type: 'array'
  items?:
    | LiteralJsonSchemaProperty
    | ObjectJsonSchemaPropertyOutput
    | ArrayJsonSchemaPropertyOutput
    | AnyOfJsonSchemaPropertyOutput
}
type QueryParamsJsonSchemaOutput = {
  properties: { [key: string]: LiteralJsonSchemaProperty | QueryArrayJsonSchemaPropertyOutput }
  required?: string[]
}
type WebhookToolApiSchemaConfigOutput = {
  request_headers?: {
    [key: string]: string | ConvAISecretLocator | ConvAIDynamicVariable | ConvAIEnvVarLocator
  }
  url: string
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  path_params_schema?: { [key: string]: LiteralJsonSchemaProperty }
  query_params_schema?: QueryParamsJsonSchemaOutput | null
  request_body_schema?: ObjectJsonSchemaPropertyOutput | null
  response_body_schema?: ObjectJsonSchemaPropertyOutput | null
  response_filter?: ResponseFilter | null
  content_type?: 'application/json' | 'application/x-www-form-urlencoded'
  auth_resolved_params?: string[]
  auth_connection?: AuthConnectionLocator | EnvironmentAuthConnectionLocator | null
}
type WebhookToolConfigOutput = {
  type?: 'webhook'
  name: string
  description: string
  response_timeout_secs?: number
  disable_interruptions?: boolean
  interruption_mode?: ToolInterruptionMode
  force_pre_tool_speech?: boolean
  pre_tool_speech?: PreToolSpeechMode
  assignments?: DynamicVariableAssignment[]
  tool_call_sound?: ToolCallSoundType | null
  tool_call_sound_behavior?: ToolCallSoundBehavior
  tool_error_handling_mode?: ToolErrorHandlingMode
  dynamic_variables?: DynamicVariablesConfig
  execution_mode?: ToolExecutionMode
  api_schema: WebhookToolApiSchemaConfigOutput
  follow_redirects?: boolean
  follow_redirects_allowed_domains?: string[]
}
type ClientToolConfigOutput = {
  type?: 'client'
  name: string
  description: string
  response_timeout_secs?: number
  disable_interruptions?: boolean
  interruption_mode?: ToolInterruptionMode
  force_pre_tool_speech?: boolean
  pre_tool_speech?: PreToolSpeechMode
  assignments?: DynamicVariableAssignment[]
  tool_call_sound?: ToolCallSoundType | null
  tool_call_sound_behavior?: ToolCallSoundBehavior
  tool_error_handling_mode?: ToolErrorHandlingMode
  parameters?: ObjectJsonSchemaPropertyOutput | null
  expects_response?: boolean
  dynamic_variables?: DynamicVariablesConfig
  execution_mode?: ToolExecutionMode
}
type MCPToolConfigOutput = {
  type?: 'mcp'
  name: string
  description: string
  response_timeout_secs?: number
  disable_interruptions?: boolean
  interruption_mode?: ToolInterruptionMode
  force_pre_tool_speech?: boolean
  pre_tool_speech?: PreToolSpeechMode
  assignments?: DynamicVariableAssignment[]
  tool_call_sound?: ToolCallSoundType | null
  tool_call_sound_behavior?: ToolCallSoundBehavior
  tool_error_handling_mode?: ToolErrorHandlingMode
  integration_type: IntegrationType
  parameters?: ObjectJsonSchemaPropertyOutput | null
  approval_policy?: MCPApprovalPolicy
  mcp_tool_name: string
  mcp_tool_description: string
  mcp_server_id: string
  mcp_server_name: string
  mcp_input_schema?: { [key: string]: unknown } | null
  execution_mode?: ToolExecutionMode
  input_overrides?: {
    [key: string]:
      | ConstantSchemaOverride
      | DynamicVariableSchemaOverride
      | LLMSchemaOverride
      | OmitSchemaOverride
  } | null
}
type ApiIntegrationWebhookToolConfigOutput = {
  type: 'api_integration_webhook'
  name: string
  description: string
  response_timeout_secs: number
  disable_interruptions: boolean
  interruption_mode: ToolInterruptionMode
  force_pre_tool_speech: boolean
  pre_tool_speech: PreToolSpeechMode
  assignments: DynamicVariableAssignment[]
  tool_call_sound: ToolCallSoundType | null
  tool_call_sound_behavior: ToolCallSoundBehavior
  tool_error_handling_mode: ToolErrorHandlingMode
  dynamic_variables: DynamicVariablesConfig
  execution_mode: ToolExecutionMode
  tool_version: string
  api_integration_id: string
  api_integration_connection_id: string
  api_schema_overrides: ApiIntegrationWebhookOverrides | null
}
type PromptAgentAPIModelOutput = {
  prompt?: string
  llm?: LLM
  reasoning_effort?: LLMReasoningEffort | null
  service_tier?: LLMServiceTier
  thinking_budget?: number | null
  enable_reasoning_summary?: boolean
  temperature?: number | null
  max_tokens?: number
  tool_ids?: string[]
  tool_ids_strict?: boolean
  built_in_tools?: BuiltInToolsOutput
  enable_parallel_tool_calls?: boolean
  mcp_server_ids?: string[]
  native_mcp_server_ids?: string[]
  knowledge_base?: KnowledgeBaseLocator[]
  custom_llm?: CustomLLM | null
  ignore_default_personality?: boolean | null
  rag?: RagConfigOutput
  timezone?: string | null
  backup_llm_config?: BackupLLMDefault | BackupLLMDisabled | BackupLLMOverride
  cascade_timeout_seconds?: number
  tools?: (
    | WebhookToolConfigOutput
    | ClientToolConfigOutput
    | SystemToolConfigOutput
    | MCPToolConfigOutput
    | ApiIntegrationWebhookToolConfigOutput
    | SMBToolConfig
  )[]
}
type AgentConfigAPIModelOutput = {
  first_message?: string
  language?: string
  hinglish_mode?: boolean
  dynamic_variables?: DynamicVariablesConfig
  disable_first_message_interruptions?: boolean
  max_conversation_duration_message?: string
  text_behavior_overrides?: { [key: string]: BehaviorOverride } | null
  subagent_config?: SubagentConfigOutput
  prompt?: PromptAgentAPIModelOutput
}
type ConversationalConfigAPIModelOutput = {
  asr?: ASRConversationalConfig
  turn?: TurnConfig
  tts?: TTSConversationalConfigOutput
  conversation?: ConversationConfigOutput
  language_presets?: { [key: string]: LanguagePresetOutput }
  vad?: VADConfig
  agent?: AgentConfigAPIModelOutput
}
type AgentMetadataResponseModel = { created_at_unix_secs: number; updated_at_unix_secs: number }
type EvaluationSettingsOutput = { criteria?: PromptEvaluationCriteria[] }
type WidgetConfigOutput = {
  variant?: EmbedVariant
  placement?: WidgetPlacement
  expandable?: WidgetExpandable
  avatar?: OrbAvatar | URLAvatar | ImageAvatar
  feedback_mode?: WidgetFeedbackMode
  end_feedback?: WidgetEndFeedbackConfig | null
  bg_color?: string
  text_color?: string
  btn_color?: string
  btn_text_color?: string
  border_color?: string
  focus_color?: string
  border_radius?: number | null
  btn_radius?: number | null
  action_text?: string | null
  start_call_text?: string | null
  end_call_text?: string | null
  expand_text?: string | null
  listening_text?: string | null
  speaking_text?: string | null
  shareable_page_text?: string | null
  shareable_page_show_terms?: boolean
  terms_text?: string | null
  terms_html?: string | null
  terms_key?: string | null
  show_avatar_when_collapsed?: boolean | null
  disable_banner?: boolean
  override_link?: string | null
  markdown_link_allowed_hosts?: AllowlistItem[]
  markdown_link_include_www?: boolean
  markdown_link_allow_http?: boolean
  mic_muting_enabled?: boolean
  transcript_enabled?: boolean
  text_input_enabled?: boolean
  conversation_mode_toggle_enabled?: boolean
  default_expanded?: boolean
  always_expanded?: boolean
  dismissible?: boolean
  start_collapsed?: WidgetStartCollapsed
  show_agent_status?: boolean
  show_conversation_id?: boolean
  strip_audio_tags?: boolean
  syntax_highlight_theme?: 'light' | 'dark' | null
  text_contents?: WidgetTextContents
  styles?: WidgetStyles
  show_resize_button?: boolean
  end_confirmation_enabled?: boolean
  mobile_fullscreen?: boolean
  transcript_speech_sync_enabled?: boolean
  layout?: WidgetLayout
  language_selector?: boolean
  supports_text_only?: boolean
  custom_avatar_path?: string | null
  language_presets?: { [key: string]: WidgetLanguagePreset }
}
type AgentAnalysisItemsOutput = {
  evaluation_criteria?: (AttachedUserEvaluationRef | AttachedSystemEvaluationRef)[]
  data_collection?: (AttachedUserDataCollectionRef | AttachedSystemDataCollectionRef)[]
}
type ConversationConfigClientOverrideConfigOutput = {
  asr?: ASRConversationalConfigOverrideConfig
  turn?: TurnConfigOverrideConfig
  tts?: TTSConversationalConfigOverrideConfig
  conversation?: ConversationConfigOverrideConfig
  agent?: AgentConfigOverrideConfig
}
type ConversationInitiationClientDataConfigOutput = {
  conversation_config_override?: ConversationConfigClientOverrideConfigOutput
  custom_llm_extra_body?: boolean
  enable_conversation_initiation_client_data_from_webhook?: boolean
  enable_starting_workflow_node_id_from_client?: boolean
  enable_procedure_ids_from_client?: boolean
}
type AgentWorkspaceOverridesOutput = {
  conversation_initiation_client_data_webhook?: ConversationInitiationClientDataWebhook | null
  webhooks?: ConvAIWebhooks
}
type ContentGuardrailOutput = {
  execution_mode?: GuardrailExecutionMode
  config?: ContentConfig
  trigger_action?: EndCallTriggerAction | RetryTriggerAction
}
type ModerationGuardrailOutput = {
  execution_mode?: GuardrailExecutionMode
  config?: ModerationConfig
}
type CustomGuardrailsConfigOutput = { configs?: CustomGuardrailConfig[] }
type CustomGuardrailOutput = { config?: CustomGuardrailsConfigOutput }
type GuardrailsV1Output = {
  version?: '1'
  focus?: FocusGuardrail
  prompt_injection?: PromptInjectionGuardrail
  content?: ContentGuardrailOutput
  moderation?: ModerationGuardrailOutput | null
  custom?: CustomGuardrailOutput
}
type IdentityPolicyOutput = { rules: IdentityPolicyRule[] }
type UserMemorySettingsOutput = {
  enabled?: boolean
  scale?: UserMemoryScale
  identity_policy?: IdentityPolicyOutput
}
type PrivacyConfigOutput = {
  record_voice?: boolean
  retention_days?: number
  delete_transcript_and_pii?: boolean
  delete_audio?: boolean
  apply_to_existing_conversations?: boolean
  zero_retention_mode?: boolean
  conversation_history_redaction?: ConversationHistoryRedactionConfig
  user_memory?: UserMemorySettingsOutput
}
type AlertingWebhookNotifierResponse = { type?: 'webhook'; webhook_id: string }
type AlertingPagerDutyNotifierResponse = {
  type?: 'integration'
  integration_type?: 'pagerduty'
  connection_id: string
}
type AlertingSlackNotifierResponse = {
  type?: 'integration'
  integration_type?: 'slack'
  connection_id: string
  channel_id: string
}
type AlertingSettingsResponse = {
  monitor_configs?: { [key: string]: AlertingMonitorConfig }
  auto_resolve_after_inactive_minutes?: number | null
  environments?: string[] | null
  notifiers?: (
    | AlertingWebhookNotifierResponse
    | AlertingPagerDutyNotifierResponse
    | AlertingSlackNotifierResponse
  )[]
}
type SafetyResponseModel = {
  is_blocked_ivc?: boolean
  is_blocked_non_ivc?: boolean
  ignore_safety_evaluation?: boolean
}
type AgentPlatformSettingsResponseModel = {
  evaluation?: EvaluationSettingsOutput
  widget?: WidgetConfigOutput
  data_collection?: { [key: string]: AnalysisProperty }
  data_collection_scopes?: { [key: string]: AnalysisScope }
  analysis_items?: AgentAnalysisItemsOutput | null
  overrides?: ConversationInitiationClientDataConfigOutput
  workspace_overrides?: AgentWorkspaceOverridesOutput
  testing?: AgentTestingSettings
  archived?: boolean
  guardrails?: GuardrailsV1Output
  summary_language?: string | null
  auto_translate_transcript_to_app_language?: boolean | null
  auth?: AuthSettings
  call_limits?: AgentCallLimits
  queueing_config?: AgentQueueingConfig
  privacy?: PrivacyConfigOutput
  trust_context?: AgentTrustContext
  analysis_llm?: LLM
  topic_discovery?: TopicDiscoverySettings
  sentiment_analysis?: SentimentAnalysisSettings
  alerting?: AlertingSettingsResponse | null
  safety?: SafetyResponseModel
}
type PhoneNumberAgentInfo = {
  agent_id: string
  agent_name: string
  environment?: string | null
  branch_id?: string | null
}
type GetPhoneNumberTwilioResponseModel = {
  phone_number: string
  label: string
  supports_inbound?: boolean
  supports_outbound?: boolean
  phone_number_id: string
  assigned_agent?: PhoneNumberAgentInfo | null
  provider?: 'twilio'
}
type GetPhoneNumberExotelResponseModel = {
  phone_number: string
  label: string
  supports_inbound?: boolean
  supports_outbound?: boolean
  phone_number_id: string
  assigned_agent?: PhoneNumberAgentInfo | null
  provider?: 'exotel'
}
type SIPTrunkTransportEnum = 'auto' | 'udp' | 'tcp' | 'tls'
type SIPMediaEncryptionEnum = 'disabled' | 'allowed' | 'required'
type MediaCodec = 'G722/8000' | 'PCMU/8000' | 'PCMA/8000'
type GetPhoneNumberOutboundSIPTrunkConfigResponseModel = {
  address: string
  transport: SIPTrunkTransportEnum
  media_encryption: SIPMediaEncryptionEnum
  headers?: { [key: string]: string }
  attributes_to_headers?: { [key: string]: string }
  has_auth_credentials: boolean
  username?: string | null
  has_outbound_trunk?: boolean
  enabled_codecs?: MediaCodec[]
}
type GetPhoneNumberInboundSIPTrunkConfigResponseModel = {
  allowed_addresses: string[]
  allowed_numbers: string[] | null
  media_encryption: SIPMediaEncryptionEnum
  has_auth_credentials: boolean
  username?: string | null
  remote_domains?: string[] | null
  attributes_to_headers?: { [key: string]: string }
}
type LivekitStackType = 'standard' | 'static'
type GetPhoneNumberSIPTrunkResponseModel = {
  phone_number: string
  label: string
  supports_inbound?: boolean
  supports_outbound?: boolean
  phone_number_id: string
  assigned_agent?: PhoneNumberAgentInfo | null
  provider?: 'sip_trunk'
  provider_config?: GetPhoneNumberOutboundSIPTrunkConfigResponseModel | null
  outbound_trunk?: GetPhoneNumberOutboundSIPTrunkConfigResponseModel | null
  inbound_trunk?: GetPhoneNumberInboundSIPTrunkConfigResponseModel | null
  livekit_stack: LivekitStackType
  store_sip_messages?: boolean
}
type WhatsAppAccountType = 'cloud_api' | 'coexistence'
type GetWhatsAppAccountResponse = {
  business_account_id: string
  phone_number_id: string
  business_account_name: string
  phone_number_name: string
  phone_number: string
  account_type?: WhatsAppAccountType
  assigned_agent_id?: string | null
  enable_messaging?: boolean
  enable_audio_message_response?: boolean
  enable_typing_indicator?: boolean
  assigned_agent_name: string | null
  is_token_expired?: boolean
}
type WorkflowUnconditionalModelOutput = { label: string | null; type: 'unconditional' }
type WorkflowLLMConditionModelOutput = { label: string | null; type: 'llm'; condition: string }
type WorkflowResultConditionModelOutput = {
  label: string | null
  type: 'result'
  successful: boolean
}
type WorkflowExpressionConditionModelOutput = {
  label: string | null
  type: 'expression'
  expression: ASTNodeOutput
}
type PositionOutput = { x: number; y: number }
type WorkflowEdgeModelOutput = {
  source: string
  target: string
  forward_condition:
    | (
        | WorkflowUnconditionalModelOutput
        | WorkflowLLMConditionModelOutput
        | WorkflowResultConditionModelOutput
        | WorkflowExpressionConditionModelOutput
      )
    | null
  backward_condition:
    | (
        | WorkflowUnconditionalModelOutput
        | WorkflowLLMConditionModelOutput
        | WorkflowResultConditionModelOutput
        | WorkflowExpressionConditionModelOutput
      )
    | null
  reroutes: PositionOutput[]
}
type WorkflowStartNodeModelOutput = {
  type: 'start'
  position: PositionOutput
  edge_order: string[]
}
type WorkflowEndNodeModelOutput = {
  type: 'end'
  position: PositionOutput
  edge_order: string[]
  outcome: WorkflowEndNodeOutcome
}
type WorkflowPhoneNumberNodeModelOutput = {
  custom_sip_headers: (CustomSIPHeader | CustomSIPHeaderWithDynamicVariable)[]
  transfer_destination:
    | PhoneNumberTransferDestination
    | SIPUriTransferDestination
    | PhoneNumberDynamicVariableTransferDestination
    | SIPUriDynamicVariableTransferDestination
  transfer_type: TransferTypeEnum
  sip_refer_play_dialtone: boolean
  uui: UUITransferConfig | null
  post_dial_digits: (PostDialDigitsStatic | PostDialDigitsDynamicVariable) | null
  type: 'phone_number'
  position: PositionOutput
  edge_order: string[]
  provider_configs: (TwilioTransferOutput | SIPTransferOutput | ExotelTransferOutput)[]
}
type TTSConversationalConfigWorkflowOverrideOutput = {
  model_id?: TTSConversationalModel | null
  voice_id?: string | null
  supported_voices?: SupportedVoice[] | null
  expressive_mode?: boolean | null
  suggested_audio_tags?: SuggestedAudioTag[] | null
  agent_output_audio_format?: TTSOutputFormat | null
  optimize_streaming_latency?: TTSOptimizeStreamingLatency | null
  stability?: number | null
  speed?: number | null
  similarity_boost?: number | null
  clone_strength?: number | null
  text_normalisation_type?: TextNormalisationType | null
  pronunciation_dictionary_locators?: PydanticPronunciationDictionaryVersionLocator[] | null
  enable_phoneme_tags?: boolean | null
  audio_effects?: EffectsSpecOutput | null
}
type ConversationConfigWorkflowOverrideOutput = {
  text_only?: boolean | null
  max_duration_seconds?: number | null
  client_events?: ClientEvent[] | null
  file_input?: FileInputConfigWorkflowOverride | null
  monitoring_enabled?: boolean | null
  monitoring_events?: ClientEvent[] | null
  dtmf_input_settings?: DTMFInputConfig | null
  background_sound?: BackgroundSoundConfigWorkflowOverride | null
  source_attribution?: boolean | null
}
type BuiltInToolsWorkflowOverrideOutput = {
  transfer_to_agent?: SystemToolConfigOutput | null
  update_state?: SystemToolConfigOutput | null
  end_call?: SystemToolConfigOutput | null
  language_detection?: SystemToolConfigOutput | null
  transfer_to_number?: SystemToolConfigOutput | null
  skip_turn?: SystemToolConfigOutput | null
  play_keypad_touch_tone?: SystemToolConfigOutput | null
  voicemail_detection?: SystemToolConfigOutput | null
}
type RagConfigWorkflowOverrideOutput = {
  enabled?: boolean | null
  embedding_model?: EmbeddingModelEnum | null
  max_vector_distance?: number | null
  max_documents_length?: number | null
  max_retrieved_rag_chunks_count?: number | null
  num_candidates?: number | null
  query_rewrite_prompt_override?: string | null
  knowledge_base_tool_info?: KnowledgeBaseToolInfo | null
}
type PromptAgentAPIModelWorkflowOverrideOutput = {
  prompt?: string | null
  llm?: LLM | null
  reasoning_effort?: LLMReasoningEffort | null
  service_tier?: LLMServiceTier | null
  thinking_budget?: number | null
  enable_reasoning_summary?: boolean | null
  temperature?: number | null
  max_tokens?: number | null
  tool_ids?: string[] | null
  tool_ids_strict?: boolean | null
  built_in_tools?: BuiltInToolsWorkflowOverrideOutput | null
  enable_parallel_tool_calls?: boolean | null
  mcp_server_ids?: string[] | null
  native_mcp_server_ids?: string[] | null
  knowledge_base?: KnowledgeBaseLocator[] | null
  custom_llm?: CustomLLM | null
  ignore_default_personality?: boolean | null
  rag?: RagConfigWorkflowOverrideOutput | null
  timezone?: string | null
  backup_llm_config?: BackupLLMDefault | BackupLLMDisabled | BackupLLMOverride | null
  cascade_timeout_seconds?: number | null
  tools?:
    | (
        | WebhookToolConfigOutput
        | ClientToolConfigOutput
        | SystemToolConfigOutput
        | MCPToolConfigOutput
        | ApiIntegrationWebhookToolConfigOutput
        | SMBToolConfig
      )[]
    | null
}
type AgentConfigAPIModelWorkflowOverrideOutput = {
  first_message?: string | null
  language?: string | null
  hinglish_mode?: boolean | null
  dynamic_variables?: DynamicVariablesConfigWorkflowOverride | null
  disable_first_message_interruptions?: boolean | null
  max_conversation_duration_message?: string | null
  text_behavior_overrides?: { [key: string]: BehaviorOverride } | null
  prompt?: PromptAgentAPIModelWorkflowOverrideOutput | null
}
type ConversationalConfigAPIModelWorkflowOverrideOutput = {
  asr?: ASRConversationalConfigWorkflowOverride | null
  turn?: TurnConfigWorkflowOverride | null
  tts?: TTSConversationalConfigWorkflowOverrideOutput | null
  conversation?: ConversationConfigWorkflowOverrideOutput | null
  language_presets?: { [key: string]: LanguagePresetOutput } | null
  vad?: VADConfigWorkflowOverride | null
  agent?: AgentConfigAPIModelWorkflowOverrideOutput | null
}
type WorkflowOverrideAgentNodeModelOutput = {
  type: 'override_agent'
  position: PositionOutput
  edge_order: string[]
  conversation_config: ConversationalConfigAPIModelWorkflowOverrideOutput
  additional_prompt: string
  additional_knowledge_base: KnowledgeBaseLocator[]
  additional_tool_ids: string[]
  label: string
  entry_behavior: EntryBehavior
  allow_interruptions_on_entry: boolean
}
type WorkflowStandaloneAgentNodeModelOutput = {
  type: 'standalone_agent'
  position: PositionOutput
  edge_order: string[]
  agent_id: string | null
  branch_id: string | null
  node_id: string | null
  delay_ms: number
  transfer_message: string | null
  enable_transferred_agent_first_message: boolean
  preserve_client_tts_overrides: boolean
  preserve_voice_settings: boolean
}
type SayNodeLiteralMessageOutput = {
  type: 'literal'
  text: string
  text_translations: { [key: string]: TranslatedString }
}
type SayNodePromptMessageOutput = { type: 'prompt'; prompt: string }
type WorkflowSayNodeModelOutput = {
  type: 'say'
  position: PositionOutput
  edge_order: string[]
  conversation_config: ConversationalConfigAPIModelWorkflowOverrideOutput
  additional_prompt: string
  additional_knowledge_base: KnowledgeBaseLocator[]
  additional_tool_ids: string[]
  label: string
  message: SayNodeLiteralMessageOutput | SayNodePromptMessageOutput
  wait_for_speech_completion: boolean
  wait_for_user_response: boolean
}
type WorkflowToolNodeModelOutput = {
  type: 'tool'
  position: PositionOutput
  edge_order: string[]
  tools: WorkflowToolLocator[]
}
type WorkflowUpdateStateNodeModelOutput = {
  type: 'update_state'
  position: PositionOutput
  edge_order: string[]
  label: string
  updates: StateUpdateOutput[]
}
type WorkflowStartProcedureNodeModelOutput = {
  type: 'start_procedure'
  position: PositionOutput
  edge_order: string[]
  procedure_id: string
}
type AgentWorkflowResponseModel = {
  edges: { [key: string]: WorkflowEdgeModelOutput }
  nodes: {
    [key: string]:
      | WorkflowStartNodeModelOutput
      | WorkflowEndNodeModelOutput
      | WorkflowPhoneNumberNodeModelOutput
      | WorkflowOverrideAgentNodeModelOutput
      | WorkflowStandaloneAgentNodeModelOutput
      | WorkflowSayNodeModelOutput
      | WorkflowToolNodeModelOutput
      | WorkflowUpdateStateNodeModelOutput
      | WorkflowStartProcedureNodeModelOutput
  }
  prevent_subagent_loops: boolean
}
type ProcedureType = 'free_form' | 'deterministic' | 'folder'
type ProcedureVisibilityOutput = { expression: ASTNodeOutput }
type ProcedureRefResponseModel = {
  procedure_id: string
  version_id?: string | null
  name?: string
  type: ProcedureType
  trigger?: string
  referenced_tool_ids?: string[]
  referenced_kb_ids?: string[]
  referenced_procedure_ids?: string[]
  referenced_dynamic_variables?: string[]
  written_dynamic_variables?: string[]
  folder_parent_id?: string | null
  visibility?: ProcedureVisibilityOutput | null
}
type GetAgentResponseModel = {
  agent_id: string
  name: string
  conversation_config: ConversationalConfigAPIModelOutput
  metadata: AgentMetadataResponseModel
  platform_settings?: AgentPlatformSettingsResponseModel
  phone_numbers?: (
    | GetPhoneNumberTwilioResponseModel
    | GetPhoneNumberExotelResponseModel
    | GetPhoneNumberSIPTrunkResponseModel
  )[]
  whatsapp_accounts?: GetWhatsAppAccountResponse[]
  workflow?: AgentWorkflowResponseModel
  access_info?: ResourceAccessInfo | null
  tags?: string[]
  version_id?: string | null
  branch_id?: string | null
  main_branch_id?: string | null
  procedures?: { [key: string]: ProcedureRefResponseModel }
  default_hold_audio_url?: string
}
type BodyPatchesAnAgentSettingsV1ConvaiAgentsAgentIdPatch = {
  conversation_config?: { [key: string]: unknown } | null
  platform_settings?: { [key: string]: unknown } | null
  workflow?: AgentWorkflowRequestModel
  name?: string | null
  tags?: string[] | null
  version_description?: string | null
  procedures?: { [key: string]: ProcedureVersionRef } | null
}
type DependentAvailableAgentIdentifier = {
  referenced_resource_ids?: string[]
  id: string
  name: string
  type?: 'available'
  created_at_unix_secs: number
  access_level: 'admin' | 'editor' | 'commenter' | 'viewer'
}
type DependentUnknownAgentIdentifier = {
  referenced_resource_ids?: string[]
  id: string
  type?: 'unknown'
}
type DependentBranchInfo = {
  agent_id: string
  agent_name: string
  branch_id: string
  branch_name: string
  is_main: boolean
}
type GetAgentSubagentDependentsResponseModel = {
  agents: (DependentAvailableAgentIdentifier | DependentUnknownAgentIdentifier)[]
  branches?: DependentBranchInfo[]
  next_cursor?: string | null
  has_more: boolean
}
type WidgetLanguagePresetResponse = {
  first_message?: string | null
  text_contents?: WidgetTextContents | null
  terms_text?: string | null
  terms_html?: string | null
  terms_key?: string | null
}
type WidgetConfigResponseModel = {
  variant?: EmbedVariant
  placement?: WidgetPlacement
  expandable?: WidgetExpandable
  avatar?: OrbAvatar | URLAvatar | ImageAvatar
  feedback_mode?: WidgetFeedbackMode
  end_feedback?: WidgetEndFeedbackConfig | null
  bg_color?: string
  text_color?: string
  btn_color?: string
  btn_text_color?: string
  border_color?: string
  focus_color?: string
  border_radius?: number | null
  btn_radius?: number | null
  action_text?: string | null
  start_call_text?: string | null
  end_call_text?: string | null
  expand_text?: string | null
  listening_text?: string | null
  speaking_text?: string | null
  shareable_page_text?: string | null
  shareable_page_show_terms?: boolean
  terms_text?: string | null
  terms_html?: string | null
  terms_key?: string | null
  show_avatar_when_collapsed?: boolean | null
  disable_banner?: boolean
  override_link?: string | null
  markdown_link_allowed_hosts?: AllowlistItem[]
  markdown_link_include_www?: boolean
  markdown_link_allow_http?: boolean
  mic_muting_enabled?: boolean
  transcript_enabled?: boolean
  text_input_enabled?: boolean
  conversation_mode_toggle_enabled?: boolean
  default_expanded?: boolean
  always_expanded?: boolean
  dismissible?: boolean
  start_collapsed?: WidgetStartCollapsed
  show_agent_status?: boolean
  show_conversation_id?: boolean
  strip_audio_tags?: boolean
  syntax_highlight_theme?: 'light' | 'dark' | null
  text_contents?: WidgetTextContents
  styles?: WidgetStyles
  show_resize_button?: boolean
  end_confirmation_enabled?: boolean
  mobile_fullscreen?: boolean
  transcript_speech_sync_enabled?: boolean
  layout?: WidgetLayout
  language: string
  supported_language_overrides?: string[] | null
  language_presets?: { [key: string]: WidgetLanguagePresetResponse }
  text_only?: boolean
  supports_text_only?: boolean
  first_message?: string | null
  use_rtc?: boolean | null
  file_input_config?: FileInputConfig
}
type GetAgentEmbedResponseModel = { agent_id: string; widget_config: WidgetConfigResponseModel }
type ConversationTokenPurpose = 'signed_url' | 'shareable_link'
type ConversationTokenResponseModel = {
  agent_id: string
  conversation_token: string
  expiration_time_unix_secs?: number | null
  conversation_id?: string | null
  purpose: ConversationTokenPurpose
  token_requester_user_id?: string | null
}
type GetAgentLinkResponseModel = { agent_id: string; token?: ConversationTokenResponseModel | null }
type BodyPostAgentAvatarV1ConvaiAgentsAgentIdAvatarPost = { avatar_file: File }
type PostAgentAvatarResponseModel = { agent_id: string; avatar_url?: string | null }
type BodyPostAgentHoldAudioV1ConvaiAgentsAgentIdHoldAudioPost = { hold_audio_file: File }
type PostAgentHoldAudioResponseModel = { agent_id: string; hold_audio: AgentHoldAudioConfig }
type DeleteAgentHoldAudioResponseModel = { agent_id: string }
type SortDirection = 'asc' | 'desc'
type GetAgentsPageResponseModel = {
  agents: AgentSummaryResponseModel[]
  next_cursor?: string | null
  has_more: boolean
}
type GetAgentKnowledgebaseSizeResponseModel = { number_of_pages: number }
type LLMUsageCalculatorRequestModel = {
  prompt_length?: number | null
  number_of_pages?: number | null
  rag_enabled?: boolean | null
  service_tier?: LLMServiceTier | null
}
type LLMUsageCalculatorLLMResponseModel = {
  llm: LLM
  price_per_minute: number
  price_per_message: number
}
type LLMUsageCalculatorResponseModel = { llm_prices: LLMUsageCalculatorLLMResponseModel[] }
type BodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePost = { name?: string | null }
type ToolMockConfig = { default_return_value?: string; default_is_error?: boolean }
type AgentMetadata = {
  agent_id: string
  branch_id?: string | null
  workflow_node_id?: string | null
  version_id?: string | null
}
type ConversationHistoryMultivoiceMessagePartModel = {
  text: string
  voice_label: string | null
  time_in_call_secs: number | null
}
type ConversationHistoryMultivoiceMessageModel = {
  parts: ConversationHistoryMultivoiceMessagePartModel[]
}
type ToolType =
  | 'system'
  | 'webhook'
  | 'client'
  | 'mcp'
  | 'workflow'
  | 'api_integration_webhook'
  | 'smb'
type ConversationHistoryTranscriptToolCallWebhookDetails = {
  type?: 'webhook'
  method: string
  url: string
  headers?: { [key: string]: string }
  path_params?: { [key: string]: string }
  query_params?: { [key: string]: string }
  body?: string | null
}
type ConversationHistoryTranscriptToolCallClientDetails = { type?: 'client'; parameters: string }
type ConversationHistoryTranscriptToolCallMCPDetails = {
  type?: 'mcp'
  mcp_server_id: string
  mcp_server_name: string
  integration_type: string
  parameters?: { [key: string]: string }
  approval_policy: string
  requires_approval?: boolean
  mcp_tool_name?: string
  mcp_tool_description?: string
}
type ConversationHistoryTranscriptToolCallIntegrationFunctionDetails = {
  resolved_parameters: { [key: string]: string }
}
type ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInput = {
  type?: 'api_integration_webhook'
  integration_id?: string
  credential_id?: string
  integration_connection_id?: string
  webhook_details: ConversationHistoryTranscriptToolCallWebhookDetails
  function_details?: ConversationHistoryTranscriptToolCallIntegrationFunctionDetails | null
}
type ConversationHistoryTranscriptToolCallCommonModelInput = {
  type?: ToolType | null
  request_id: string
  tool_name: string
  tool_id?: string | null
  params_as_json: string
  tool_has_been_called: boolean
  tool_details?:
    | (
        | ConversationHistoryTranscriptToolCallWebhookDetails
        | ConversationHistoryTranscriptToolCallClientDetails
        | ConversationHistoryTranscriptToolCallMCPDetails
        | ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInput
      )
    | null
}
type DynamicVariableUpdateCommonModel = {
  variable_name: string
  old_value: string | null
  new_value: string
  updated_at: number
  tool_name: string
  tool_request_id: string
}
type ConversationHistoryTranscriptOtherToolsResultCommonModel = {
  request_id: string
  tool_name: string
  tool_id?: string | null
  result_value: string
  is_error: boolean
  is_blocked?: boolean
  tool_has_been_called: boolean
  tool_latency_secs?: number
  error_type?: string
  raw_error_message?: string
  dynamic_variable_updates?: DynamicVariableUpdateCommonModel[]
  type?: 'client' | 'webhook' | 'mcp' | 'code' | null
}
type EndCallToolResultModel = {
  result_type?: 'end_call_success'
  status?: 'success'
  reason?: string | null
  message?: string | null
}
type LanguageDetectionToolResultModel = {
  result_type?: 'language_detection_success'
  status?: 'success'
  reason?: string | null
  language?: string | null
}
type TransferBranchInfoConfigured = { branch_reason: 'configured'; branch_id: string }
type TransferBranchInfoTrafficSplit = {
  branch_reason: 'traffic_split'
  branch_id: string
  traffic_percentage: number
}
type TransferBranchInfoDefaultingToMain = { branch_reason: 'defaulting_to_main'; branch_id: string }
type TransferToAgentToolResultSuccessModelInput = {
  result_type?: 'transfer_to_agent_success'
  status?: 'success'
  from_agent: string
  to_agent: string
  to_node?: string | null
  condition: string
  delay_ms?: number
  transfer_message?: string | null
  enable_transferred_agent_first_message?: boolean
  branch_info?:
    | (
        | TransferBranchInfoConfigured
        | TransferBranchInfoTrafficSplit
        | TransferBranchInfoDefaultingToMain
      )
    | null
  preserve_client_tts_overrides?: boolean
  preserve_voice_settings?: boolean
}
type TransferToAgentToolResultErrorModel = {
  result_type?: 'transfer_to_agent_error'
  status?: 'error'
  from_agent: string
  error: string
}
type TransferToNumberResultTwilioSuccessModel = {
  result_type?: 'transfer_to_number_twilio_success'
  status?: 'success'
  transfer_number: string
  reason?: string | null
  client_message?: string | null
  agent_message: string
  conference_name: string
  post_dial_digits?: string | null
  note?: string | null
}
type TransferToNumberResultSipSuccessModel = {
  result_type?: 'transfer_to_number_sip_success'
  status?: 'success'
  transfer_number: string
  reason?: string | null
  note?: string | null
  conference_transfer_sip_call_id?: string | null
}
type TransferToNumberResultExotelSuccessModel = {
  result_type?: 'transfer_to_number_exotel_success'
  status?: 'success'
  transfer_number: string
  reason?: string | null
  agent_message?: string | null
  note?: string | null
}
type TransferToNumberResultAmazonConnectSuccessModel = {
  result_type?: 'transfer_to_number_amazon_connect_success'
  status?: 'success'
  reason?: string | null
  client_message?: string | null
  note?: string | null
}
type TransferToNumberResultErrorModel = {
  result_type?: 'transfer_to_number_error'
  status?: 'error'
  error: string
  details?: string | null
  conference_transfer_sip_call_id?: string | null
}
type SkipTurnToolResponseModel = {
  result_type?: 'skip_turn_success'
  status?: 'success'
  reason?: string | null
}
type PlayDTMFResultSuccessModel = {
  result_type?: 'play_dtmf_success'
  status?: 'success'
  dtmf_tones: string
  reason?: string | null
}
type PlayDTMFResultErrorModel = {
  result_type?: 'play_dtmf_error'
  status?: 'error'
  error: string
  details?: string | null
}
type VoiceMailDetectionResultSuccessModel = {
  result_type?: 'voicemail_detection_success'
  status?: 'success'
  voicemail_message?: string | null
  reason?: string | null
}
type TestToolResultModel = {
  result_type?: 'testing_tool_result'
  status?: 'success'
  reason?: string
  to_agent?: string | null
  to_node?: string | null
}
type UpdateStateToolSuccessModelInput = {
  result_type?: 'update_state_success'
  status?: 'success'
  updates?: { [key: string]: unknown }
}
type UpdateStateToolErrorModelInput = {
  result_type?: 'update_state_error'
  status?: 'error'
  error: string
}
type KnowledgeBaseRagToolStatus = 'success' | 'no_documents' | 'no_results'
type KnowledgeBaseRagChunkModel = { chunk_id: string; document_id: string; content: string }
type KnowledgeBaseRagToolResultModel = {
  result_type?: 'knowledge_base_rag_success'
  status?: KnowledgeBaseRagToolStatus
  chunk_count?: number
  message?: string
  chunks?: KnowledgeBaseRagChunkModel[]
}
type KnowledgeBaseToolStatus = 'success' | 'no_matching_documents' | 'no_results'
type KnowledgeBaseToolResultModel = {
  result_type?: 'knowledge_base_success'
  status?: KnowledgeBaseToolStatus
  chunk_count?: number
  message?: string
}
type StartProcedureToolResultSuccessModel = {
  result_type?: 'start_procedure_success'
  status?: 'success'
  procedure_id: string
  procedure_name: string
  procedure_entry_workflow_node?: string | null
  procedure_return_workflow_node?: string | null
  message?: string
}
type StartProcedureToolErrorStatus = 'not_found' | 'invalid_name' | 'already_active'
type StartProcedureToolResultErrorModel = {
  result_type?: 'start_procedure_error'
  status: StartProcedureToolErrorStatus
  procedure_id?: string | null
  message: string
}
type EndProcedureToolResultSuccessModel = {
  result_type?: 'end_procedure_success'
  status?: 'success'
  procedure_id: string
  procedure_name: string
  message?: string
}
type EndProcedureToolErrorStatus = 'not_found' | 'invalid_id'
type EndProcedureToolResultErrorModel = {
  result_type?: 'end_procedure_error'
  status: EndProcedureToolErrorStatus
  procedure_id?: string | null
  message: string
}
type DummyToolResultModel = { result_type?: 'dummy' }
type ConversationHistoryTranscriptSystemToolResultCommonModelInput = {
  request_id: string
  tool_name: string
  tool_id?: string | null
  result_value: string
  is_error: boolean
  is_blocked?: boolean
  tool_has_been_called: boolean
  tool_latency_secs?: number
  error_type?: string
  raw_error_message?: string
  dynamic_variable_updates?: DynamicVariableUpdateCommonModel[]
  type: 'system'
  result?:
    | (
        | EndCallToolResultModel
        | LanguageDetectionToolResultModel
        | TransferToAgentToolResultSuccessModelInput
        | TransferToAgentToolResultErrorModel
        | TransferToNumberResultTwilioSuccessModel
        | TransferToNumberResultSipSuccessModel
        | TransferToNumberResultExotelSuccessModel
        | TransferToNumberResultAmazonConnectSuccessModel
        | TransferToNumberResultErrorModel
        | SkipTurnToolResponseModel
        | PlayDTMFResultSuccessModel
        | PlayDTMFResultErrorModel
        | VoiceMailDetectionResultSuccessModel
        | TestToolResultModel
        | UpdateStateToolSuccessModelInput
        | UpdateStateToolErrorModelInput
        | KnowledgeBaseRagToolResultModel
        | KnowledgeBaseToolResultModel
        | StartProcedureToolResultSuccessModel
        | StartProcedureToolResultErrorModel
        | EndProcedureToolResultSuccessModel
        | EndProcedureToolResultErrorModel
        | DummyToolResultModel
      )
    | null
}
type ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelInput = {
  request_id: string
  tool_name: string
  tool_id?: string | null
  result_value: string
  is_error: boolean
  is_blocked?: boolean
  tool_has_been_called: boolean
  tool_latency_secs?: number
  error_type?: string
  raw_error_message?: string
  dynamic_variable_updates?: DynamicVariableUpdateCommonModel[]
  type: 'api_integration_webhook'
  integration_id?: string
  credential_id?: string
  integration_connection_id?: string
}
type WorkflowToolEdgeStepModel = {
  step_latency_secs: number
  type?: 'edge'
  edge_id: string
  target_node_id: string
}
type WorkflowToolNestedToolsStepModelInput = {
  step_latency_secs: number
  type?: 'nested_tools'
  node_id: string
  requests: ConversationHistoryTranscriptToolCallCommonModelInput[]
  results: (
    | ConversationHistoryTranscriptOtherToolsResultCommonModel
    | ConversationHistoryTranscriptSystemToolResultCommonModelInput
    | ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelInput
    | ConversationHistoryTranscriptWorkflowToolsResultCommonModelInput
  )[]
  is_successful: boolean
}
type WorkflowToolMaxIterationsExceededStepModel = {
  step_latency_secs: number
  type?: 'max_iterations_exceeded'
  max_iterations: number
}
type WorkflowToolResponseModelInput = {
  steps?: (
    | WorkflowToolEdgeStepModel
    | WorkflowToolNestedToolsStepModelInput
    | WorkflowToolMaxIterationsExceededStepModel
  )[]
}
type ConversationHistoryTranscriptWorkflowToolsResultCommonModelInput = {
  request_id: string
  tool_name: string
  tool_id?: string | null
  result_value: string
  is_error: boolean
  is_blocked?: boolean
  tool_has_been_called: boolean
  tool_latency_secs?: number
  error_type?: string
  raw_error_message?: string
  dynamic_variable_updates?: DynamicVariableUpdateCommonModel[]
  type: 'workflow'
  result?: WorkflowToolResponseModelInput | null
}
type UserFeedbackScore = 'like' | 'dislike'
type UserFeedback = { score: UserFeedbackScore; time_in_call_secs: number }
type MetricRecord = { elapsed_time: number }
type ConversationTurnMetrics = {
  metrics?: { [key: string]: MetricRecord }
  convai_asr_provider?: string | null
  convai_tts_model?: string | null
  convai_tts_cascade?: string | null
  voice_id?: string | null
}
type RagChunkMetadata = { document_id: string; chunk_id: string; vector_distance: number }
type RagRetrievalInfo = {
  chunks: RagChunkMetadata[]
  embedding_model: EmbeddingModelEnum
  retrieval_query: string
  rag_latency_secs: number
  used_chunk_ids?: string[]
}
type LLMTokensCategoryUsage = { tokens?: number; price?: number }
type LLMInputOutputTokensUsage = {
  input?: LLMTokensCategoryUsage
  input_cache_read?: LLMTokensCategoryUsage
  input_cache_write?: LLMTokensCategoryUsage
  output_total?: LLMTokensCategoryUsage
  output_total_reasoning_portion?: LLMTokensCategoryUsage
}
type LLMUsageInput = { model_usage?: { [key: string]: LLMInputOutputTokensUsage } }
type TranscriptPlatformEvent = 'user_turn_timeout' | 'skip_turn_wait_elapsed' | 'turn_stopped'
type ConversationReasoningModel = { summary?: string | null; provider_redact?: boolean }
type ChatSourceMedium = 'audio' | 'dtmf' | 'text' | 'image' | 'file'
type GuardrailType =
  | 'custom'
  | 'prompt_injection'
  | 'self_harm_intent'
  | 'violence_graphic'
  | 'sexual'
  | 'violence'
  | 'harassment'
  | 'sexual_minors'
  | 'self_harm'
  | 'self_harm_instructions'
  | 'harassment_threatening'
  | 'hate'
  | 'hate_threatening'
  | 'profanity'
  | 'religion_or_politics'
  | 'medical_and_legal'
  | 'guardrail'
type GuardrailLLMVerdict = { type?: 'llm'; rationale: string }
type GuardrailClassifierVerdict = { type?: 'classifier'; score: number; threshold: number }
type GuardrailUnknownVerdict = { type?: 'unknown' }
type TriggeredGuardrailCommonModel = {
  guardrail_type: GuardrailType
  guardrail_name?: string | null
  execution_mode?: GuardrailExecutionMode | null
  guardrail_details?:
    | (GuardrailLLMVerdict | GuardrailClassifierVerdict | GuardrailUnknownVerdict)
    | null
}
type ConversationHistoryTranscriptCommonModelInput = {
  role: 'user' | 'agent'
  agent_metadata?: AgentMetadata | null
  message?: string | null
  multivoice_message?: ConversationHistoryMultivoiceMessageModel | null
  tool_calls?: ConversationHistoryTranscriptToolCallCommonModelInput[]
  tool_results?: (
    | ConversationHistoryTranscriptOtherToolsResultCommonModel
    | ConversationHistoryTranscriptSystemToolResultCommonModelInput
    | ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelInput
    | ConversationHistoryTranscriptWorkflowToolsResultCommonModelInput
  )[]
  feedback?: UserFeedback | null
  llm_override?: string | null
  producing_llm?: string | null
  time_in_call_secs: number
  conversation_turn_metrics?: ConversationTurnMetrics | null
  rag_retrieval_info?: RagRetrievalInfo | null
  llm_usage?: LLMUsageInput | null
  interrupted?: boolean
  ignored_as_backchannel?: boolean
  platform_event?: TranscriptPlatformEvent | null
  original_message?: string | null
  reasoning?: ConversationReasoningModel[]
  source_medium?: ChatSourceMedium | null
  source_event_id?: number | null
  used_static_kb_document_ids?: string[]
  user_identifier?: string | null
  id?: string | null
  created_at_unix_ms?: number | null
  triggered_guardrails?: TriggeredGuardrailCommonModel[]
}
type ConversationSimulationSpecification = {
  simulated_user_config: AgentConfigAPIModelInput
  tool_mock_config?: { [key: string]: ToolMockConfig }
  partial_conversation_history?: ConversationHistoryTranscriptCommonModelInput[]
  dynamic_variables?: { [key: string]: unknown }
}
type BodySimulatesAConversationV1ConvaiAgentsAgentIdSimulateConversationPost = {
  simulation_specification: ConversationSimulationSpecification
  extra_evaluation_criteria?: PromptEvaluationCriteria[] | null
  new_turns_limit?: number
}
type ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutput = {
  type: 'api_integration_webhook'
  integration_id: string
  credential_id: string
  integration_connection_id: string
  webhook_details: ConversationHistoryTranscriptToolCallWebhookDetails
  function_details: ConversationHistoryTranscriptToolCallIntegrationFunctionDetails | null
}
type ConversationHistoryTranscriptToolCallCommonModelOutput = {
  type?: ToolType | null
  request_id: string
  tool_name: string
  tool_id?: string | null
  params_as_json: string
  tool_has_been_called: boolean
  tool_details?:
    | (
        | ConversationHistoryTranscriptToolCallWebhookDetails
        | ConversationHistoryTranscriptToolCallClientDetails
        | ConversationHistoryTranscriptToolCallMCPDetails
        | ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutput
      )
    | null
}
type TransferToAgentToolResultSuccessModelOutput = {
  result_type?: 'transfer_to_agent_success'
  status?: 'success'
  from_agent: string
  to_agent: string
  to_node?: string | null
  condition: string
  delay_ms?: number
  transfer_message?: string | null
  enable_transferred_agent_first_message?: boolean
  branch_info?:
    | (
        | TransferBranchInfoConfigured
        | TransferBranchInfoTrafficSplit
        | TransferBranchInfoDefaultingToMain
      )
    | null
  preserve_client_tts_overrides?: boolean
  preserve_voice_settings?: boolean
}
type UpdateStateToolSuccessModelOutput = {
  result_type: 'update_state_success'
  status: 'success'
  updates: { [key: string]: unknown }
}
type UpdateStateToolErrorModelOutput = {
  result_type: 'update_state_error'
  status: 'error'
  error: string
}
type ConversationHistoryTranscriptSystemToolResultCommonModelOutput = {
  request_id: string
  tool_name: string
  tool_id?: string | null
  result_value: string
  is_error: boolean
  is_blocked?: boolean
  tool_has_been_called: boolean
  tool_latency_secs?: number
  error_type?: string
  raw_error_message?: string
  dynamic_variable_updates?: DynamicVariableUpdateCommonModel[]
  type: 'system'
  result?:
    | (
        | EndCallToolResultModel
        | LanguageDetectionToolResultModel
        | TransferToAgentToolResultSuccessModelOutput
        | TransferToAgentToolResultErrorModel
        | TransferToNumberResultTwilioSuccessModel
        | TransferToNumberResultSipSuccessModel
        | TransferToNumberResultExotelSuccessModel
        | TransferToNumberResultAmazonConnectSuccessModel
        | TransferToNumberResultErrorModel
        | SkipTurnToolResponseModel
        | PlayDTMFResultSuccessModel
        | PlayDTMFResultErrorModel
        | VoiceMailDetectionResultSuccessModel
        | TestToolResultModel
        | UpdateStateToolSuccessModelOutput
        | UpdateStateToolErrorModelOutput
        | KnowledgeBaseRagToolResultModel
        | KnowledgeBaseToolResultModel
        | StartProcedureToolResultSuccessModel
        | StartProcedureToolResultErrorModel
        | EndProcedureToolResultSuccessModel
        | EndProcedureToolResultErrorModel
        | DummyToolResultModel
      )
    | null
}
type ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput = {
  request_id: string
  tool_name: string
  tool_id: string | null
  result_value: string
  is_error: boolean
  is_blocked: boolean
  tool_has_been_called: boolean
  tool_latency_secs: number
  error_type: string
  raw_error_message: string
  dynamic_variable_updates: DynamicVariableUpdateCommonModel[]
  type: 'api_integration_webhook'
  integration_id: string
  credential_id: string
  integration_connection_id: string
}
type WorkflowToolNestedToolsStepModelOutput = {
  step_latency_secs: number
  type?: 'nested_tools'
  node_id: string
  requests: ConversationHistoryTranscriptToolCallCommonModelOutput[]
  results: (
    | ConversationHistoryTranscriptOtherToolsResultCommonModel
    | ConversationHistoryTranscriptSystemToolResultCommonModelOutput
    | ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput
    | ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutput
  )[]
  is_successful: boolean
}
type WorkflowToolResponseModelOutput = {
  steps?: (
    | WorkflowToolEdgeStepModel
    | WorkflowToolNestedToolsStepModelOutput
    | WorkflowToolMaxIterationsExceededStepModel
  )[]
}
type ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutput = {
  request_id: string
  tool_name: string
  tool_id?: string | null
  result_value: string
  is_error: boolean
  is_blocked?: boolean
  tool_has_been_called: boolean
  tool_latency_secs?: number
  error_type?: string
  raw_error_message?: string
  dynamic_variable_updates?: DynamicVariableUpdateCommonModel[]
  type: 'workflow'
  result?: WorkflowToolResponseModelOutput | null
}
type LLMUsageOutput = { model_usage?: { [key: string]: LLMInputOutputTokensUsage } }
type ConversationHistoryTranscriptFileInputResponseModel = {
  file_id: string
  original_filename: string
  mime_type: string
  file_url: string
}
type ContextualUpdateInfo = { context_id: string; is_superseded?: boolean }
type ConversationHistoryTranscriptResponseModel = {
  role: 'user' | 'agent'
  agent_metadata?: AgentMetadata | null
  message?: string | null
  multivoice_message?: ConversationHistoryMultivoiceMessageModel | null
  tool_calls?: ConversationHistoryTranscriptToolCallCommonModelOutput[]
  tool_results?: (
    | ConversationHistoryTranscriptOtherToolsResultCommonModel
    | ConversationHistoryTranscriptSystemToolResultCommonModelOutput
    | ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput
    | ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutput
  )[]
  feedback?: UserFeedback | null
  llm_override?: string | null
  producing_llm?: string | null
  time_in_call_secs: number
  conversation_turn_metrics?: ConversationTurnMetrics | null
  rag_retrieval_info?: RagRetrievalInfo | null
  llm_usage?: LLMUsageOutput | null
  interrupted?: boolean
  ignored_as_backchannel?: boolean
  platform_event?: TranscriptPlatformEvent | null
  original_message?: string | null
  reasoning?: ConversationReasoningModel[]
  source_medium?: ChatSourceMedium | null
  source_event_id?: number | null
  used_static_kb_document_ids?: string[]
  user_identifier?: string | null
  id?: string | null
  created_at_unix_ms?: number | null
  triggered_guardrails?: TriggeredGuardrailCommonModel[]
  file_input?: ConversationHistoryTranscriptFileInputResponseModel | null
  file_inputs?: ConversationHistoryTranscriptFileInputResponseModel[]
  contextual_update_info?: ContextualUpdateInfo | null
  reasoned?: boolean
}
type EvaluationSuccessResult = 'success' | 'failure' | 'unknown'
type ConversationHistoryEvaluationCriteriaResultCommonModel = {
  criteria_id: string
  result: EvaluationSuccessResult
  rationale: string
  scoring_mode?: CriteriaScoringMode | null
  score?: number | null
  max_score?: number | null
}
type DataCollectionResultCommonModel = {
  data_collection_id: string
  name?: string | null
  value?: any
  json_schema?: LiteralJsonSchemaProperty | null
  rationale: string
}
type ScopedAnalysisResult = {
  scope: AnalysisScope
  source_agent_id: string
  source_branch_id?: string | null
  evaluation_criteria_results?: {
    [key: string]: ConversationHistoryEvaluationCriteriaResultCommonModel
  }
  data_collection_results?: { [key: string]: DataCollectionResultCommonModel }
  successful: EvaluationSuccessResult
  success_score?: number | null
}
type ConversationHistoryAnalysisCommonModel = {
  evaluation_criteria_results?: {
    [key: string]: ConversationHistoryEvaluationCriteriaResultCommonModel
  }
  data_collection_results?: { [key: string]: DataCollectionResultCommonModel }
  evaluation_criteria_results_list?: ConversationHistoryEvaluationCriteriaResultCommonModel[]
  data_collection_results_list?: DataCollectionResultCommonModel[]
  call_successful: EvaluationSuccessResult
  call_success_score?: number | null
  transcript_summary: string
  call_summary_title?: string | null
  scoped?: ScopedAnalysisResult[]
}
type AgentSimulatedChatTestResponseModel = {
  simulated_conversation: ConversationHistoryTranscriptResponseModel[]
  analysis: ConversationHistoryAnalysisCommonModel
}
type BodySimulatesAConversationStreamV1ConvaiAgentsAgentIdSimulateConversationStreamPost = {
  simulation_specification: ConversationSimulationSpecification
  extra_evaluation_criteria?: PromptEvaluationCriteria[] | null
  new_turns_limit?: number
}
type TestFromConversationMetadataInput = {
  conversation_id: string
  agent_id: string
  branch_id?: string | null
  workflow_node_id?: string | null
  original_agent_reply?: ConversationHistoryTranscriptCommonModelInput[]
}
type AgentSuccessfulResponseExample = { response: string; type: 'success' }
type AgentFailureResponseExample = { response: string; type: 'failure' }
type CreateResponseUnitTestRequest = {
  from_conversation_metadata?: TestFromConversationMetadataInput | null
  dynamic_variables?: { [key: string]: unknown }
  chat_history?: ConversationHistoryTranscriptCommonModelInput[]
  conversation_initiation_source?: ConversationInitiationSource | null
  environment?: string | null
  type?: 'llm'
  success_condition?: string
  success_examples?: AgentSuccessfulResponseExample[]
  failure_examples?: AgentFailureResponseExample[]
  name: string
  parent_folder_id?: string | null
}
type LLMParameterEvaluationStrategy = { type: 'llm'; description: string }
type RegexParameterEvaluationStrategy = { type: 'regex'; pattern: string }
type ExactParameterEvaluationStrategy = { type: 'exact'; expected_value: string }
type MatchAnythingParameterEvaluationStrategy = { type: 'anything' }
type UnitTestToolCallParameter = {
  eval:
    | LLMParameterEvaluationStrategy
    | RegexParameterEvaluationStrategy
    | ExactParameterEvaluationStrategy
    | MatchAnythingParameterEvaluationStrategy
  path: string
}
type ReferencedToolCommonModel = {
  id: string
  type: 'system' | 'webhook' | 'client' | 'workflow' | 'api_integration_webhook' | 'mcp' | 'code'
}
type UnitTestWorkflowNodeTransitionEvaluationNodeId = {
  type?: 'node_id'
  agent_id: string
  target_node_id: string
}
type UnitTestGuardrailTriggerEvaluationModel = { type?: 'any' }
type UnitTestToolCallEvaluationModelInput = {
  parameters?: UnitTestToolCallParameter[]
  referenced_tool?: ReferencedToolCommonModel | null
  verify_absence?: boolean
  workflow_node_transition?: UnitTestWorkflowNodeTransitionEvaluationNodeId | null
  guardrail_trigger?: UnitTestGuardrailTriggerEvaluationModel | null
}
type CreateToolCallUnitTestRequest = {
  from_conversation_metadata?: TestFromConversationMetadataInput | null
  dynamic_variables?: { [key: string]: unknown }
  chat_history?: ConversationHistoryTranscriptCommonModelInput[]
  conversation_initiation_source?: ConversationInitiationSource | null
  environment?: string | null
  type?: 'tool'
  tool_call_parameters?: UnitTestToolCallEvaluationModelInput | null
  check_any_tool_matches?: boolean | null
  name: string
  parent_folder_id?: string | null
}
type MockingStrategy = 'all' | 'selected' | 'none'
type MockNoMatchBehavior = 'call_real_tool' | 'raise_error'
type SimulationToolMockBehaviorConfig = {
  mocking_strategy?: MockingStrategy
  fallback_strategy?: MockNoMatchBehavior
  mocked_tool_ids?: string[]
}
type ToolResponseMockConfigInput = {
  parameter_conditions?: UnitTestToolCallParameter[]
  mock_result: string
  is_error?: boolean
}
type CreateSimulationTestRequest = {
  from_conversation_metadata?: TestFromConversationMetadataInput | null
  dynamic_variables?: { [key: string]: unknown }
  chat_history?: ConversationHistoryTranscriptCommonModelInput[]
  conversation_initiation_source?: ConversationInitiationSource | null
  environment?: string | null
  type?: 'simulation'
  success_condition?: string | null
  success_conditions?: string[]
  simulation_scenario?: string
  simulation_max_turns?: number
  simulation_environment?: string | null
  tool_mock_config?: SimulationToolMockBehaviorConfig
  tool_mock_overrides?: { [key: string]: ToolResponseMockConfigInput[] }
  evaluation_model?: LLM | null
  simulated_user_model?: LLM | null
  name: string
  parent_folder_id?: string | null
}
type CreateAgentTestResponseModel = { id: string }
type BodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPost = {
  name: string
  parent_folder_id?: string | null
}
type CreateAgentTestFolderResponseModel = { id: string; name: string }
type AgentTestFolderPathSegmentResponseModel = { id: string; name?: string }
type GetAgentTestFolderResponseModel = {
  id: string
  name: string
  folder_path?: AgentTestFolderPathSegmentResponseModel[]
  children_count?: number
}
type BodyUpdateAgentTestFolderV1ConvaiAgentTestingFoldersFolderIdPatch = { name: string }
type BodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePost = {
  entity_ids: string[]
  move_to?: string | null
}
type ConversationHistoryTranscriptCommonModelOutput = {
  role: 'user' | 'agent'
  agent_metadata?: AgentMetadata | null
  message?: string | null
  multivoice_message?: ConversationHistoryMultivoiceMessageModel | null
  tool_calls?: ConversationHistoryTranscriptToolCallCommonModelOutput[]
  tool_results?: (
    | ConversationHistoryTranscriptOtherToolsResultCommonModel
    | ConversationHistoryTranscriptSystemToolResultCommonModelOutput
    | ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput
    | ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutput
  )[]
  feedback?: UserFeedback | null
  llm_override?: string | null
  producing_llm?: string | null
  time_in_call_secs: number
  conversation_turn_metrics?: ConversationTurnMetrics | null
  rag_retrieval_info?: RagRetrievalInfo | null
  llm_usage?: LLMUsageOutput | null
  interrupted?: boolean
  ignored_as_backchannel?: boolean
  platform_event?: TranscriptPlatformEvent | null
  original_message?: string | null
  reasoning?: ConversationReasoningModel[]
  source_medium?: ChatSourceMedium | null
  source_event_id?: number | null
  used_static_kb_document_ids?: string[]
  user_identifier?: string | null
  id?: string | null
  created_at_unix_ms?: number | null
  triggered_guardrails?: TriggeredGuardrailCommonModel[]
}
type TestFromConversationMetadataOutput = {
  conversation_id: string
  agent_id: string
  branch_id?: string | null
  workflow_node_id?: string | null
  original_agent_reply?: ConversationHistoryTranscriptCommonModelOutput[]
}
type GetResponseUnitTestResponseModel = {
  access_info?: ResourceAccessInfo | null
  from_conversation_metadata?: TestFromConversationMetadataOutput | null
  dynamic_variables?: { [key: string]: unknown }
  chat_history?: ConversationHistoryTranscriptCommonModelOutput[]
  conversation_initiation_source?: ConversationInitiationSource | null
  environment?: string | null
  type?: 'llm'
  success_condition?: string
  success_examples?: AgentSuccessfulResponseExample[]
  failure_examples?: AgentFailureResponseExample[]
  id: string
  name: string
}
type UnitTestToolCallEvaluationModelOutput = {
  parameters?: UnitTestToolCallParameter[]
  referenced_tool?: ReferencedToolCommonModel | null
  verify_absence?: boolean
  workflow_node_transition?: UnitTestWorkflowNodeTransitionEvaluationNodeId | null
  guardrail_trigger?: UnitTestGuardrailTriggerEvaluationModel | null
}
type GetToolCallUnitTestResponseModel = {
  access_info?: ResourceAccessInfo | null
  from_conversation_metadata?: TestFromConversationMetadataOutput | null
  dynamic_variables?: { [key: string]: unknown }
  chat_history?: ConversationHistoryTranscriptCommonModelOutput[]
  conversation_initiation_source?: ConversationInitiationSource | null
  environment?: string | null
  type?: 'tool'
  tool_call_parameters?: UnitTestToolCallEvaluationModelOutput | null
  check_any_tool_matches?: boolean | null
  id: string
  name: string
}
type ToolResponseMockConfigOutput = {
  parameter_conditions?: UnitTestToolCallParameter[]
  mock_result: string
  is_error?: boolean
}
type GetSimulationTestResponseModel = {
  access_info?: ResourceAccessInfo | null
  from_conversation_metadata?: TestFromConversationMetadataOutput | null
  dynamic_variables?: { [key: string]: unknown }
  chat_history?: ConversationHistoryTranscriptCommonModelOutput[]
  conversation_initiation_source?: ConversationInitiationSource | null
  environment?: string | null
  type?: 'simulation'
  success_condition?: string | null
  success_conditions?: string[]
  simulation_scenario?: string
  simulation_max_turns?: number
  simulation_environment?: string | null
  tool_mock_config?: SimulationToolMockBehaviorConfig
  tool_mock_overrides?: { [key: string]: ToolResponseMockConfigOutput[] }
  evaluation_model?: LLM | null
  simulated_user_model?: LLM | null
  id: string
  name: string
}
type UpdateResponseUnitTestRequest = {
  from_conversation_metadata?: TestFromConversationMetadataInput | null
  dynamic_variables?: { [key: string]: unknown }
  chat_history?: ConversationHistoryTranscriptCommonModelInput[]
  conversation_initiation_source?: ConversationInitiationSource | null
  environment?: string | null
  type?: 'llm'
  success_condition?: string
  success_examples?: AgentSuccessfulResponseExample[]
  failure_examples?: AgentFailureResponseExample[]
  name: string
  parent_folder_id?: string | null
}
type UpdateToolCallUnitTestRequest = {
  from_conversation_metadata?: TestFromConversationMetadataInput | null
  dynamic_variables?: { [key: string]: unknown }
  chat_history?: ConversationHistoryTranscriptCommonModelInput[]
  conversation_initiation_source?: ConversationInitiationSource | null
  environment?: string | null
  type?: 'tool'
  tool_call_parameters?: UnitTestToolCallEvaluationModelInput | null
  check_any_tool_matches?: boolean | null
  name: string
  parent_folder_id?: string | null
}
type UpdateSimulationTestRequest = {
  from_conversation_metadata?: TestFromConversationMetadataInput | null
  dynamic_variables?: { [key: string]: unknown }
  chat_history?: ConversationHistoryTranscriptCommonModelInput[]
  conversation_initiation_source?: ConversationInitiationSource | null
  environment?: string | null
  type?: 'simulation'
  success_condition?: string | null
  success_conditions?: string[]
  simulation_scenario?: string
  simulation_max_turns?: number
  simulation_environment?: string | null
  tool_mock_config?: SimulationToolMockBehaviorConfig
  tool_mock_overrides?: { [key: string]: ToolResponseMockConfigInput[] }
  evaluation_model?: LLM | null
  simulated_user_model?: LLM | null
  name: string
  parent_folder_id?: string | null
}
type ListTestsByIdsRequestModel = { test_ids: string[] }
type TestType = 'llm' | 'tool' | 'simulation' | 'folder'
type AgentTestEntityType = 'test' | 'folder'
type UnitTestSummaryResponseModel = {
  id: string
  name: string
  access_info?: ResourceAccessInfo | null
  created_at_unix_secs: number
  last_updated_at_unix_secs: number
  type: TestType
  entity_type?: AgentTestEntityType
  folder_parent_id?: string | null
  folder_path?: AgentTestFolderPathSegmentResponseModel[]
  children_count?: number | null
  conversation_initiation_source?: ConversationInitiationSource | null
}
type GetTestsSummariesByIdsResponseModel = {
  tests: { [key: string]: UnitTestSummaryResponseModel }
}
type TestSharingMode = 'all' | 'shared_with_me'
type GetTestsPageResponseModel = {
  tests: UnitTestSummaryResponseModel[]
  next_cursor?: string | null
  has_more: boolean
}
type ListResponseMeta = { total?: number | null; page?: number | null; page_size?: number | null }
type TestInvocationSummaryResponseModel = {
  id: string
  name?: string | null
  agent_id?: string | null
  branch_id?: string | null
  version_id?: string | null
  ran_against_draft?: boolean
  runs_diverged_from_version?: boolean
  created_at_unix_secs: number
  test_run_count: number
  passed_count: number
  failed_count: number
  pending_count: number
  cancelled_count: number
  title: string
  access_info?: ResourceAccessInfo | null
  repeat_count?: number
  cancelled?: boolean
  credits_used?: number | null
  total_price?: number | null
}
type GetTestInvocationsPageResponseModel = {
  meta?: ListResponseMeta
  results: TestInvocationSummaryResponseModel[]
  next_cursor?: string | null
  has_more: boolean
}
type SingleTestRunRequestModel = {
  test_id: string
  workflow_node_id?: string | null
  root_folder_id?: string | null
  root_folder_name?: string | null
}
type AdhocAgentConfigOverrideForTestRequestModel = {
  conversation_config?: ConversationalConfigAPIModelInput
  platform_settings?: AgentPlatformSettingsRequestModel
  workflow?: AgentWorkflowRequestModel | null
}
type RunAgentTestsRequestModel = {
  name?: string | null
  tests: SingleTestRunRequestModel[]
  agent_config_override?: AdhocAgentConfigOverrideForTestRequestModel | null
  branch_id?: string | null
  repeat_count?: number
}
type BucketingStatus = 'pending' | 'completed' | 'failed'
type TestRunStatus = 'pending' | 'passed' | 'failed' | 'cancelled'
type TestRunResultBucket = {
  test_run_ids: string[]
  title: string
  reason: string
  status: TestRunStatus
}
type TestRunResultSummary = {
  test_id: string
  test_name: string
  workflow_node_id?: string | null
  buckets: TestRunResultBucket[]
}
type ResponseUnitTestModel = {
  from_conversation_metadata?: TestFromConversationMetadataOutput | null
  dynamic_variables?: { [key: string]: unknown }
  chat_history?: ConversationHistoryTranscriptCommonModelOutput[]
  conversation_initiation_source?: ConversationInitiationSource | null
  environment?: string | null
  type?: 'llm'
  success_condition?: string
  success_examples?: AgentSuccessfulResponseExample[]
  failure_examples?: AgentFailureResponseExample[]
}
type ToolCallUnitTestModel = {
  from_conversation_metadata?: TestFromConversationMetadataOutput | null
  dynamic_variables?: { [key: string]: unknown }
  chat_history?: ConversationHistoryTranscriptCommonModelOutput[]
  conversation_initiation_source?: ConversationInitiationSource | null
  environment?: string | null
  type?: 'tool'
  tool_call_parameters?: UnitTestToolCallEvaluationModelOutput | null
  check_any_tool_matches?: boolean | null
}
type SimulationTestModel = {
  from_conversation_metadata?: TestFromConversationMetadataOutput | null
  dynamic_variables?: { [key: string]: unknown }
  chat_history?: ConversationHistoryTranscriptCommonModelOutput[]
  conversation_initiation_source?: ConversationInitiationSource | null
  environment?: string | null
  type?: 'simulation'
  success_condition?: string | null
  success_conditions?: string[]
  simulation_scenario?: string
  simulation_max_turns?: number
  simulation_environment?: string | null
  tool_mock_config?: SimulationToolMockBehaviorConfig
  tool_mock_overrides?: { [key: string]: ToolResponseMockConfigOutput[] }
  evaluation_model?: LLM | null
  simulated_user_model?: LLM | null
}
type TestConditionRationaleCommonModel = { messages?: string[]; summary?: string }
type TestConditionResultCommonModel = {
  result: EvaluationSuccessResult
  rationale?: TestConditionRationaleCommonModel | null
}
type TestRunMetadata = {
  workspace_id: string
  test_name: string
  ran_by_user_email: string
  test_type?: 'llm' | 'tool_call' | 'simulation'
}
type LLMCategoryUsage = {
  irreversible_generation?: LLMUsageOutput
  initiated_generation?: LLMUsageOutput
}
type PlatformCategoryUsage = { credits?: number; price?: number; quantity?: number }
type PlatformUsage = { category_usage?: { [key: string]: PlatformCategoryUsage } }
type ConversationVoiceUsageModel = { voice_id: string; audio_output_seconds?: number }
type ConversationTTSUsageModel = {
  primary_tts_model?: string | null
  total_audio_output_seconds?: number
  total_characters?: number
  per_voice_usage?: ConversationVoiceUsageModel[]
}
type ConversationASRUsageModel = {
  asr_model?: string | null
  total_transcription_calls?: number
  total_audio_input_seconds?: number
}
type AnalysisRunningTotal = {
  price?: number
  charge?: number
  runs?: number
  price_per_feature?: { [key: string]: number }
  charge_per_feature?: { [key: string]: number }
}
type AnalysisRunSnapshot = {
  price?: number
  charge?: number
  price_per_feature?: { [key: string]: number }
  charge_per_feature?: { [key: string]: number }
}
type AnalysisCharging = { total: AnalysisRunningTotal; last_run: AnalysisRunSnapshot }
type ConversationChargingCommonModel = {
  dev_discount?: boolean
  is_burst?: boolean
  tier?: string | null
  llm_usage?: LLMCategoryUsage
  llm_price?: number | null
  llm_charge?: number | null
  call_charge?: number | null
  platform_charge?: number | null
  platform_usage?: PlatformUsage
  platform_price?: number | null
  free_minutes_consumed?: number
  free_llm_dollars_consumed?: number
  tts_usage?: ConversationTTSUsageModel | null
  asr_usage?: ConversationASRUsageModel | null
  analysis?: AnalysisCharging | null
  voice_surcharge_charge?: number | null
}
type UnitTestRunResponseModel = {
  test_run_id: string
  test_info?: (ResponseUnitTestModel | ToolCallUnitTestModel | SimulationTestModel) | null
  test_invocation_id: string
  agent_id: string
  branch_id?: string | null
  version_id?: string | null
  ran_against_draft?: boolean
  workflow_node_id?: string | null
  status: TestRunStatus
  agent_responses?: ConversationHistoryTranscriptCommonModelOutput[] | null
  triggered_guardrails?: TriggeredGuardrailCommonModel[]
  test_id: string
  test_name?: string
  condition_result?: TestConditionResultCommonModel | null
  last_updated_at_unix?: number
  metadata?: TestRunMetadata | null
  root_folder_id?: string | null
  root_folder_name?: string | null
  environment?: string | null
  credits_used?: number | null
  charging?: ConversationChargingCommonModel | null
}
type GetTestSuiteInvocationResponseModel = {
  id: string
  name?: string | null
  agent_id?: string | null
  branch_id?: string | null
  version_id?: string | null
  ran_against_draft?: boolean
  created_at?: number
  folder_id?: string | null
  repeat_count?: number
  cancelled?: boolean
  bucketing_status?: BucketingStatus | null
  result_groups?: TestRunResultSummary[]
  test_runs: UnitTestRunResponseModel[]
}
type UpdateTestSuiteInvocationRequestModel = { name: string | null }
type ResubmitTestsRequestModel = {
  test_run_ids: string[]
  agent_config_override?: AdhocAgentConfigOverrideForTestRequestModel | null
  agent_id: string
  branch_id?: string | null
}
type ConversationSentimentAnalysis = {
  overall_label: 'positive' | 'neutral' | 'negative'
  overall_sentiment_score: number
  overall_frustration_score: number
  min_user_sentiment_score: number
  max_user_frustration_score: number
  num_scored_user_turns: number
}
type EvaluationCriteriaSummaryResult = {
  result: EvaluationSuccessResult
  score?: number | null
  max_score?: number | null
}
type ConversationSummaryResponseModel = {
  agent_id: string
  branch_id?: string | null
  version_id?: string | null
  agent_name?: string | null
  conversation_id: string
  start_time_unix_secs: number
  call_duration_secs: number
  cost?: number | null
  cost_fiat?: number | null
  message_count: number
  user_message_count?: number | null
  agent_message_count?: number | null
  status: 'initiated' | 'in-progress' | 'processing' | 'done' | 'failed'
  termination_reason?: string
  call_successful: EvaluationSuccessResult
  call_success_score?: number | null
  transcript_summary?: string | null
  call_summary_title?: string | null
  main_language?: string | null
  conversation_initiation_source?: ConversationInitiationSource | null
  tool_names?: string[] | null
  direction?: TelephonyDirection | null
  rating?: number | null
  sentiment_analysis?: ConversationSentimentAnalysis | null
  data_collection_results?: { [key: string]: unknown } | null
  evaluation_criteria_results?: { [key: string]: EvaluationCriteriaSummaryResult } | null
  tag_ids?: string[]
}
type GetConversationsPageResponseModel = {
  conversations: ConversationSummaryResponseModel[]
  next_cursor?: string | null
  has_more: boolean
}
type AgentMessagesOverrides = {
  prompt?: string | null
  llm?: LLM | null
  language?: string | null
  tool_ids?: string[] | null
  native_mcp_server_ids?: string[] | null
  knowledge_base_ids?: string[] | null
  procedure_ids?: string[] | null
  custom_llm_extra_body?: { [key: string]: unknown } | null
}
type AgentMessagesPersistedAgent = {
  type: 'persisted'
  agent_id: string
  branch_id?: string | null
  overrides?: AgentMessagesOverrides
}
type CreateAgentConversationRequest = {
  agent: AgentMessagesPersistedAgent
  environment?: string | null
  user_id?: string | null
  dynamic_variables?: { [key: string]: unknown }
}
type CreateAgentConversationResponse = { conversation_id: string }
type UsersSortBy = 'last_contact_unix_secs' | 'conversation_count' | 'average_sentiment_score'
type SentimentAggregate = {
  scored_conversation_count: number
  positive_count: number
  neutral_count: number
  negative_count: number
  average_sentiment_score: number | null
  average_frustration_score: number | null
  recent_scored_conversation_count: number
  recent_positive_count: number
  recent_neutral_count: number
  recent_negative_count: number
  recent_average_sentiment_score: number | null
  recent_average_frustration_score: number | null
}
type FrustratedConversationRef = {
  conversation_id: string
  agent_id: string
  start_time_unix_secs: number
  overall_label: 'positive' | 'neutral' | 'negative'
  overall_sentiment_score: number
  overall_frustration_score: number
}
type ConversationUserResponseModel = {
  user_id: string
  last_contact_unix_secs: number
  first_contact_unix_secs: number
  conversation_count: number
  last_contact_agent_id?: string | null
  last_contact_conversation_id: string
  last_contact_agent_name?: string | null
  sentiment: SentimentAggregate
  most_frustrated_conversations?: FrustratedConversationRef[]
}
type GetConversationUsersPageResponseModel = {
  users: ConversationUserResponseModel[]
  next_cursor?: string | null
  has_more: boolean
}
type ConversationDeletionSettings = {
  deletion_time_unix_secs?: number | null
  deleted_logs_at_time_unix_secs?: number | null
  deleted_audio_at_time_unix_secs?: number | null
  deleted_transcript_at_time_unix_secs?: number | null
  delete_transcript_and_pii?: boolean
  delete_audio?: boolean
}
type ConversationFeedbackType = 'thumbs' | 'rating'
type ConversationHistoryFeedbackCommonModel = {
  type?: ConversationFeedbackType | null
  overall_score?: UserFeedbackScore | null
  likes?: number
  dislikes?: number
  rating?: number | null
  comment?: string | null
}
type AuthorizationMethod =
  | 'invalid'
  | 'public'
  | 'authorization_header'
  | 'signed_url'
  | 'shareable_link'
  | 'livekit_token'
  | 'livekit_token_website'
  | 'genesys_api_key'
  | 'avaya_api_key'
  | 'audiocodes_api_key'
  | 'whatsapp'
  | 'sms'
type CallResult = 'answered' | 'voicemail' | 'busy' | 'no_answer' | 'failed'
type ConversationHistoryTwilioPhoneCallModel = {
  direction: TelephonyDirection
  phone_number_id: string
  agent_number: string
  external_number: string
  call_result?: CallResult | null
  type: 'twilio'
  stream_sid: string
  call_sid: string
}
type ConversationHistoryExotelPhoneCallModel = {
  direction: TelephonyDirection
  phone_number_id: string
  agent_number: string
  external_number: string
  call_result?: CallResult | null
  type?: 'exotel'
  stream_sid: string
  call_sid: string
}
type ConversationHistorySIPTrunkingPhoneCallModel = {
  direction: TelephonyDirection
  phone_number_id: string
  agent_number: string
  external_number: string
  call_result?: CallResult | null
  type: 'sip_trunking'
  call_id?: string | null
  call_sid: string
  conference_transfer_sip_call_id?: string | null
  sip_header_dynamic_variables?: { [key: string]: string }
}
type CampaignConversationType = 'initial' | 'retry' | 'callback' | 'redirect'
type BatchCallingCampaignInformation = {
  campaign_id: string
  campaign_lead_id: string
  cold_attempt?: number | null
  conversation_type?: CampaignConversationType | null
}
type ConversationHistoryBatchCallModel = {
  batch_call_id: string
  batch_call_recipient_id: string
  campaign?: BatchCallingCampaignInformation | null
}
type ConversationHistoryErrorCommonModel = { code: number; reason?: string | null }
type ConversationHistoryRagUsageCommonModel = { usage_count: number; embedding_model: string }
type FeatureStatusCommonModel = { enabled?: boolean; used?: boolean }
type WorkflowFeaturesUsageCommonModel = {
  enabled?: boolean
  tool_node?: FeatureStatusCommonModel
  standalone_agent_node?: FeatureStatusCommonModel
  phone_number_node?: FeatureStatusCommonModel
  end_node?: FeatureStatusCommonModel
  override_agent_node?: FeatureStatusCommonModel
}
type TestsFeatureUsageCommonModel = {
  enabled?: boolean
  tests_ran_after_last_modification?: boolean
  tests_ran_in_last_7_days?: boolean
}
type FeaturesUsageCommonModel = {
  language_detection?: FeatureStatusCommonModel
  transfer_to_agent?: FeatureStatusCommonModel
  transfer_to_number?: FeatureStatusCommonModel
  multivoice?: FeatureStatusCommonModel
  dtmf_tones?: FeatureStatusCommonModel
  external_mcp_servers?: FeatureStatusCommonModel
  pii_zrm_workspace?: boolean
  pii_zrm_agent?: boolean
  tool_dynamic_variable_updates?: FeatureStatusCommonModel
  is_livekit?: boolean
  voicemail_detection?: FeatureStatusCommonModel
  dtmf_input?: FeatureStatusCommonModel
  workflow?: WorkflowFeaturesUsageCommonModel
  agent_testing?: TestsFeatureUsageCommonModel
  versioning?: FeatureStatusCommonModel
  file_input?: FeatureStatusCommonModel
  freeform_procedure?: FeatureStatusCommonModel
  structured_procedure?: FeatureStatusCommonModel
}
type ConversationHistoryElevenAssistantCommonModel = { is_eleven_assistant?: boolean }
type PlainPlatformMetadata = {
  conversation_initiation_source?: 'plain_integration'
  thread_id: string
  workspace_id: string
}
type ZendeskPlatformMetadata = {
  conversation_initiation_source?: 'zendesk_integration'
  ticket_id: string
}
type SlackPlatformMetadata = {
  conversation_initiation_source?: 'slack_integration'
  channel_id: string
  thread_ts: string
  slack_user_id: string
  team_id: string
  trigger_message_ts: string
  channel_type: string | null
}
type AsyncConversationMetadata = {
  delivery_status: 'pending' | 'success' | 'failed'
  delivery_timestamp: number
  delivery_error?: string | null
  external_system: string
  external_id: string
  external_link?: string | null
  retry_count?: number
  last_retry_timestamp?: number | null
  last_processed_external_message_id?: string | null
  integration_trigger_id?: string | null
  platform_metadata?:
    | (PlainPlatformMetadata | ZendeskPlatformMetadata | SlackPlatformMetadata)
    | null
}
type WhatsAppRecipient = { phone?: string | null; bsuid?: string | null }
type WhatsAppCallPermissionRequestState = 'blocked' | 'sent' | 'accepted' | 'declined'
type WhatsAppCallPermissionRequest = {
  state: WhatsAppCallPermissionRequestState
  requested_at_unix?: number | null
  responded_at_unix?: number | null
  permanent?: boolean | null
  granted_by_user_call?: boolean | null
}
type WhatsAppOpeningMessage = {
  template_name: string
  wamid?: string | null
  sent_at_unix: number
  delivered_at_unix?: number | null
  read_at_unix?: number | null
  replied_at_unix?: number | null
  failed_at_unix?: number | null
  error_code?: string | null
  pricing_category?: string | null
  billable?: boolean | null
}
type WhatsAppConversationInfo = {
  direction?: 'inbound' | 'outbound' | 'unknown'
  whatsapp_phone_number_id?: string | null
  whatsapp_user_id: string
  awaiting_first_user_message?: boolean | null
  recipient?: WhatsAppRecipient | null
  call_permission_request?: WhatsAppCallPermissionRequest | null
  call_result?: CallResult | null
  opening_message?: WhatsAppOpeningMessage | null
}
type SMSConversationInfo = {
  direction: 'inbound' | 'outbound'
  phone_number_id?: string | null
  sms_user_phone_number: string
  agent_phone_number?: string | null
}
type AgentDefinitionSource = 'cli' | 'ui' | 'api' | 'template' | 'architect' | 'mcp' | 'unknown'
type ConversationVoiceRewardModel = { voice_id: string; reward_usd_cents: number }
type ConversationHistoryMetadataCommonModel = {
  start_time_unix_secs: number
  accepted_time_unix_secs?: number | null
  call_duration_secs: number
  queue_wait_secs?: number | null
  cost?: number | null
  deletion_settings?: ConversationDeletionSettings
  feedback?: ConversationHistoryFeedbackCommonModel
  authorization_method?: AuthorizationMethod
  charging?: ConversationChargingCommonModel
  phone_call?:
    | (
        | ConversationHistoryTwilioPhoneCallModel
        | ConversationHistoryExotelPhoneCallModel
        | ConversationHistorySIPTrunkingPhoneCallModel
      )
    | null
  batch_call?: ConversationHistoryBatchCallModel | null
  termination_reason?: string
  error?: ConversationHistoryErrorCommonModel | null
  warnings?: string[]
  main_language?: string | null
  rag_usage?: ConversationHistoryRagUsageCommonModel | null
  text_only?: boolean
  features_usage?: FeaturesUsageCommonModel
  eleven_assistant?: ConversationHistoryElevenAssistantCommonModel
  initiator_id?: string | null
  conversation_initiation_source?: ConversationInitiationSource
  conversation_initiation_source_version?: string | null
  timezone?: string | null
  async_metadata?: AsyncConversationMetadata | null
  whatsapp?: WhatsAppConversationInfo | null
  sms?: SMSConversationInfo | null
  agent_created_from?: AgentDefinitionSource
  agent_last_updated_from?: AgentDefinitionSource
  voice_rewards?: ConversationVoiceRewardModel[]
  cost_fiat: number | null
}
type VisitedAgentRef = { agent_id: string; branch_id?: string | null }
type ConversationInitiationClientDataRequestOutput = {
  conversation_config_override?: ConversationConfigClientOverrideOutput
  custom_llm_extra_body?: { [key: string]: unknown }
  user_id?: string | null
  source_info?: ConversationInitiationSourceInfo
  branch_id?: string | null
  environment?: string | null
  starting_workflow_node_id?: string | null
  procedure_ids?: string[] | null
  start_procedure_ids?: string[] | null
  dynamic_variables?: { [key: string]: unknown }
}
type GetConversationResponseModel = {
  agent_id: string
  agent_name?: string | null
  conversation_product?: string
  status: 'initiated' | 'in-progress' | 'processing' | 'done' | 'failed'
  user_id?: string | null
  branch_id?: string | null
  version_id?: string | null
  metadata: ConversationHistoryMetadataCommonModel
  analysis?: ConversationHistoryAnalysisCommonModel | null
  user_message_count?: number | null
  agent_message_count?: number | null
  visited_agents?: VisitedAgentRef[]
  conversation_initiation_client_data?: ConversationInitiationClientDataRequestOutput
  environment?: string
  conversation_id: string
  has_audio: boolean
  has_user_audio: boolean
  has_response_audio: boolean
  has_auxiliary_audio: boolean
  transcript: ConversationHistoryTranscriptResponseModel[]
  tag_ids?: string[]
  otlp_traces?: { [key: string]: unknown } | null
}
type ConversationSummaryMessageModel = { role: 'user' | 'agent'; message: string }
type GetConversationSummaryResponseModel = {
  conversation_id: string
  agent_id: string
  status: 'initiated' | 'in-progress' | 'processing' | 'done' | 'failed'
  call_summary_title?: string | null
  transcript_summary?: string | null
  call_successful?: EvaluationSuccessResult | null
  message_count: number
  messages?: ConversationSummaryMessageModel[] | null
  messages_omitted?: boolean
  note: string
}
type SIPLogMessageDirection = 'in' | 'out'
type SIPLogMessage = {
  call_id: string
  phone_numbers: string[]
  local_address: string
  remote_address: string
  transport: string
  raw_message: string
  error_message: string
  direction: SIPLogMessageDirection
  created_at_unix_micro: number
}
type GetSIPLogMessagesResponse = {
  sip_messages: SIPLogMessage[]
  next_cursor?: string | null
  has_more?: boolean
}
type ConvAIFileUploadResponseModel = { file_id: string }
type ConversationFeedbackRequestModel = { feedback?: UserFeedbackScore | null }
type MessageSearchSortBy = 'search_score' | 'created_at'
type SearchHighlightSegment = { value: string; is_hit: boolean }
type MessagesSearchResult = {
  conversation_id: string
  agent_id: string
  agent_name?: string | null
  transcript_index: number
  chunk_text: string
  chunk_highlights?: SearchHighlightSegment[] | null
  score: number
  conversation_start_time_unix_secs: number
}
type MessagesSearchResponse = {
  meta?: ListResponseMeta
  results: MessagesSearchResult[]
  next_cursor?: string | null
  has_more: boolean
}
type AssignConversationTagsRequestModel = { tag_ids: string[] }
type ConversationTagResponseModel = {
  tag_id: string
  workspace_id: string
  owner_user_id: string
  title: string
  description: string | null
  created_at_unix_secs: number
}
type GetConversationTagsPageResponseModel = {
  conversation_tags: ConversationTagResponseModel[]
  next_cursor?: string | null
  has_more: boolean
}
type CreateConversationTagRequestModel = { title: string; description?: string | null }
type PatchConversationTagRequestModel = { title?: string | null; description?: string | null }
type AgentIssueSource = 'qa' | 'agent' | 'manual'
type AgentIssuePriority = 'low' | 'medium' | 'high' | 'urgent'
type AgentIssueSortBy = 'created_at' | 'priority' | 'last_reported'
type IssueCommentResponseModel = {
  comment: string
  created_at_unix_secs: number
  owner_user_id: string | null
}
type TurnCommentResponseModel = {
  turn_index: number
  comment: string
  created_at_unix_secs: number
  owner_user_id: string | null
}
type AgentIssueStatus = 'open' | 'in_progress' | 'resolved' | 'cancelled' | 'merged'
type IssuePriorityChangeResponseModel = {
  priority: AgentIssuePriority | null
  changed_by_user_id: string
  changed_at_unix_secs: number
}
type IssueStatusChangeResponseModel = {
  status: AgentIssueStatus
  changed_by_user_id: string | null
  changed_at_unix_secs: number
}
type IssueSearchMatchField = 'title' | 'description' | 'comment' | 'turn_comment'
type IssueSearchMatchResponseModel = {
  field: IssueSearchMatchField
  snippet: string
  highlight_start: number
  highlight_end: number
  turn_index?: number | null
}
type AgentIssueResponseModel = {
  issue_id: string
  agentqa_ticket_id: string
  workspace_id: string
  owner_user_id: string
  agent_id: string
  needs_clustering: boolean
  title: string | null
  issue_type?: null
  labels: string[]
  conversation_ids: string[]
  first_seen_unix_secs: number | null
  last_seen_unix_secs: number | null
  qa_comment: string | null
  comments: IssueCommentResponseModel[]
  ticket_comments: IssueCommentResponseModel[]
  turn_comments: TurnCommentResponseModel[]
  status: AgentIssueStatus
  priority: AgentIssuePriority | null
  priority_changes: IssuePriorityChangeResponseModel[]
  status_changes: IssueStatusChangeResponseModel[]
  merged_into_issue_id?: string | null
  merged_into_ticket_id?: string | null
  source: AgentIssueSource
  assignee_user_id: string | null
  created_at_unix_secs: number
  updated_at_unix_secs: number
  search_match?: IssueSearchMatchResponseModel | null
}
type GetAgentIssuesPageResponseModel = {
  issues: AgentIssueResponseModel[]
  agent_conversation_tickets: AgentIssueResponseModel[]
  next_cursor?: string | null
  has_more: boolean
}
type CreateManualIssueRequestModel = {
  title?: string | null
  qa_comment: string
  priority?: AgentIssuePriority | null
}
type TurnCommentRequestModel = { turn_index: number; comment: string }
type CreateAgentIssueRequestModel = {
  conversation_id: string
  title?: string | null
  qa_comment?: string | null
  turn_comments?: TurnCommentRequestModel[]
  priority?: AgentIssuePriority | null
}
type AssignableUserResponseModel = {
  user_id: string
  email: string
  first_name: string | null
  is_service_account: boolean
  has_access: boolean
}
type PatchAgentIssueRequestModel = {
  title?: string | null
  qa_comment?: string | null
  status?: AgentIssueStatus | null
  assignee_user_id?: string | null
  priority?: AgentIssuePriority | null
}
type AddIssueCommentRequestModel = { comment: string }
type MergeAgentIssuesRequestModel = {
  source_issue_ids: string[]
  source_ticket_ids?: string[] | null
}
type AddTurnCommentRequestModel = { turn_index: number; comment: string }
type TwilioRegionId = 'us1' | 'ie1' | 'au1'
type TwilioEdgeLocation =
  | 'ashburn'
  | 'dublin'
  | 'frankfurt'
  | 'sao-paulo'
  | 'singapore'
  | 'sydney'
  | 'tokyo'
  | 'umatilla'
  | 'roaming'
type RegionConfigRequest = {
  region_id: TwilioRegionId
  token: string
  edge_location: TwilioEdgeLocation
}
type CreateTwilioPhoneNumberRequest = {
  phone_number: string
  label: string
  supports_inbound?: boolean
  supports_outbound?: boolean
  provider?: 'twilio'
  agent_id?: string | null
  sid: string
  token: string
  account_auth_token?: string | null
  region_config?: RegionConfigRequest | null
  enable_sms?: boolean
}
type ExotelApiSubdomain = 'api.in.exotel.com' | 'api.exotel.com'
type CreateExotelPhoneNumberRequest = {
  phone_number: string
  label: string
  supports_inbound?: boolean
  supports_outbound?: boolean
  provider?: 'exotel'
  agent_id?: string | null
  account_sid: string
  api_key: string
  api_token: string
  api_subdomain: ExotelApiSubdomain
  app_id: string
  applet_url?: string | null
}
type SIPTrunkCredentialsRequestModel = { username: string; password?: string | null }
type InboundSIPTrunkConfigRequestModel = {
  allowed_addresses?: string[] | null
  allowed_numbers?: string[] | null
  media_encryption?: SIPMediaEncryptionEnum
  credentials?: SIPTrunkCredentialsRequestModel | null
  remote_domains?: string[] | null
  attributes_to_headers?: { [key: string]: string }
}
type OutboundSIPTrunkConfigRequestModel = {
  address: string
  transport?: SIPTrunkTransportEnum
  media_encryption?: SIPMediaEncryptionEnum
  headers?: { [key: string]: string }
  attributes_to_headers?: { [key: string]: string }
  credentials?: SIPTrunkCredentialsRequestModel | null
  enabled_codecs?: MediaCodec[]
}
type CreateSIPTrunkPhoneNumberRequestV2 = {
  phone_number: string
  label: string
  supports_inbound?: boolean
  supports_outbound?: boolean
  provider?: 'sip_trunk'
  agent_id?: string | null
  inbound_trunk_config?: InboundSIPTrunkConfigRequestModel | null
  outbound_trunk_config?: OutboundSIPTrunkConfigRequestModel | null
}
type CreatePhoneNumberResponseModel = { phone_number_id: string }
type UpdatePhoneNumberRequest = {
  agent_id?: string | null
  label?: string | null
  inbound_trunk_config?: InboundSIPTrunkConfigRequestModel | null
  outbound_trunk_config?: OutboundSIPTrunkConfigRequestModel | null
  livekit_stack?: LivekitStackType | null
  store_sip_messages?: boolean | null
  environment?: string | null
  branch_id?: string | null
}
type GetPhoneNumbersPageResponseModel = {
  phone_numbers: (
    | GetPhoneNumberTwilioResponseModel
    | GetPhoneNumberExotelResponseModel
    | GetPhoneNumberSIPTrunkResponseModel
  )[]
  next_cursor?: string | null
  has_more?: boolean
}
type LLMUsageCalculatorPublicRequestModel = {
  prompt_length: number
  number_of_pages: number
  rag_enabled: boolean
  service_tier?: LLMServiceTier | null
}
type LLMDeprecationConfigModel = {
  warning_start_days: number
  fallback_start_days: number
  fallback_complete_days: number
  fallback_start_percentage: number
  fallback_complete_percentage: number
}
type LLMDeprecationInfoModel = {
  llm: LLM
  is_deprecated: boolean
  is_in_warning_period?: boolean
  is_in_fallback_period?: boolean
  fallback_percentage?: number
  provider_deprecation_date?: string | null
  replacement_model?: LLM | null
  deprecation_config?: LLMDeprecationConfigModel | null
}
type RegionalProcessingSurchargeInfo = { multiplier: number }
type LLMInfoModel = {
  llm: LLM
  is_checkpoint: boolean
  max_tokens_limit: number
  max_context_limit: number
  supports_image_input: boolean
  supports_document_input: boolean
  supports_parallel_tool_calls: boolean
  available_reasoning_efforts?: LLMReasoningEffort[] | null
  available_service_tiers: LLMServiceTier[]
  deprecation_info?: LLMDeprecationInfoModel | null
  regional_processing_surcharge?: RegionalProcessingSurchargeInfo | null
}
type LLMListResponseModel = {
  llms: LLMInfoModel[]
  default_deprecation_config: LLMDeprecationConfigModel
}
type BodyUploadFileV1ConvaiConversationsConversationIdFilesPost = { file: File }
type GetLiveCountResponse = { count: number }
type KnowledgeBaseDocumentMetadataResponseModel = {
  created_at_unix_secs: number
  last_updated_at_unix_secs: number
  size_bytes: number
}
type ChunkingOverride = {
  max_chunk_size: number | null
  overlap_percentage: number | null
  custom_separators: string[] | null
}
type KnowledgeBaseFolderPathSegmentSummaryResponseModel = { id: string }
type AutoSyncInfo = {
  minimum_frequency_days?: number
  auto_remove?: boolean
  consec_failures?: number
  next_refresh_by?: number | null
}
type GetKnowledgeBaseSummaryURLResponseModel = {
  id: string
  name: string
  metadata: KnowledgeBaseDocumentMetadataResponseModel
  supported_usages: DocumentUsageModeEnum[]
  access_info: ResourceAccessInfo
  folder_parent_id?: string | null
  chunking_override?: ChunkingOverride | null
  folder_path?: KnowledgeBaseFolderPathSegmentSummaryResponseModel[]
  dependent_agents: (DependentAvailableAgentIdentifier | DependentUnknownAgentIdentifier)[]
  type: 'url'
  url: string
  auto_sync_info?: AutoSyncInfo | null
}
type ExternalSyncProvider = 'google_drive' | 'sharepoint'
type ExternalFileSyncInfo = {
  type: ExternalSyncProvider
  source_entity_id: string
  integration_connection_id: string
  source_parent_entity_id: string
  source_mime_type: string
  source_modified_time: string
  root_folder_id?: string | null
}
type CrawlStatus = 'queued' | 'processing' | 'succeeded' | 'failed' | 'skipped' | 'cancelled'
type FileRefreshStatus = {
  status?: CrawlStatus
  enqueued_at?: number | null
  started_at?: number | null
  completed_at?: number | null
  last_synced_at?: number | null
  error_message?: string | null
}
type GetKnowledgeBaseSummaryFileResponseModel = {
  id: string
  name: string
  metadata: KnowledgeBaseDocumentMetadataResponseModel
  supported_usages: DocumentUsageModeEnum[]
  access_info: ResourceAccessInfo
  folder_parent_id?: string | null
  chunking_override?: ChunkingOverride | null
  folder_path?: KnowledgeBaseFolderPathSegmentSummaryResponseModel[]
  dependent_agents: (DependentAvailableAgentIdentifier | DependentUnknownAgentIdentifier)[]
  type: 'file'
  external_sync_info?: ExternalFileSyncInfo | null
  auto_sync_info?: AutoSyncInfo | null
  refresh_status?: FileRefreshStatus | null
  is_frozen?: boolean
}
type GetKnowledgeBaseSummaryTextResponseModel = {
  id: string
  name: string
  metadata: KnowledgeBaseDocumentMetadataResponseModel
  supported_usages: DocumentUsageModeEnum[]
  access_info: ResourceAccessInfo
  folder_parent_id?: string | null
  chunking_override?: ChunkingOverride | null
  folder_path?: KnowledgeBaseFolderPathSegmentSummaryResponseModel[]
  dependent_agents: (DependentAvailableAgentIdentifier | DependentUnknownAgentIdentifier)[]
  type: 'text'
}
type ExternalFolderSyncInfo = {
  type: ExternalSyncProvider
  source_entity_id: string
  integration_connection_id: string
  root_folder_id?: string | null
  sync_cursor?: string | null
  last_sync_at?: number | null
}
type GetKnowledgeBaseSummaryFolderResponseModel = {
  id: string
  name: string
  metadata: KnowledgeBaseDocumentMetadataResponseModel
  supported_usages: DocumentUsageModeEnum[]
  access_info: ResourceAccessInfo
  folder_parent_id?: string | null
  chunking_override?: ChunkingOverride | null
  folder_path?: KnowledgeBaseFolderPathSegmentSummaryResponseModel[]
  dependent_agents: (DependentAvailableAgentIdentifier | DependentUnknownAgentIdentifier)[]
  type: 'folder'
  children_count: number
  document_count: number
  auto_sync_info?: AutoSyncInfo | null
  external_sync_info?: ExternalFolderSyncInfo | null
  is_frozen?: boolean
}
type KnowledgeBaseSummaryBatchSuccessfulResponseModel = {
  status: 'success'
  data:
    | GetKnowledgeBaseSummaryURLResponseModel
    | GetKnowledgeBaseSummaryFileResponseModel
    | GetKnowledgeBaseSummaryTextResponseModel
    | GetKnowledgeBaseSummaryFolderResponseModel
}
type BodyAddToKnowledgeBaseV1ConvaiKnowledgeBasePost = {
  name?: string | null
  url?: string
  file?: File
}
type AddKnowledgeBaseResponseModel = {
  id: string
  name: string
  folder_path?: KnowledgeBaseFolderPathSegmentSummaryResponseModel[]
}
type GetKnowledgeBaseListResponseModel = {
  documents: (
    | GetKnowledgeBaseSummaryURLResponseModel
    | GetKnowledgeBaseSummaryFileResponseModel
    | GetKnowledgeBaseSummaryTextResponseModel
    | GetKnowledgeBaseSummaryFolderResponseModel
  )[]
  next_cursor?: string | null
  has_more: boolean
}
type BodyCreateURLDocumentV1ConvaiKnowledgeBaseUrlPost = {
  url: string
  name?: string | null
  parent_folder_id?: string | null
  enable_auto_sync?: boolean
  auto_remove?: boolean
  minimum_frequency_days?: number | null
}
type BodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPost = {
  url: string
  max_depth?: number
  max_pages?: number
  pattern?: string | null
  exclude_patterns?: string[] | null
  sitemap_urls?: string[] | null
  parent_folder_id?: string | null
  enable_auto_sync?: boolean
  auto_remove?: boolean
  auto_discover?: boolean
  minimum_frequency_days?: number | null
}
type CrawlType = 'discovery' | 'sitemap'
type CreateCrawlJobResponseModel = {
  id: string
  type: CrawlType
  root_folder_id: string
  status: string
  created_at: number
  folder_path?: KnowledgeBaseFolderPathSegmentSummaryResponseModel[]
}
type GetCrawlJobResponseModel = {
  type?: CrawlType
  seed_url: string
  pattern?: string | null
  exclude_patterns?: string[]
  max_pages: number
  auto_discover?: boolean
  status?: CrawlStatus
  pages_identified?: number
  pages_scraped?: number
  pages_skipped?: number
  pages_failed?: number
  root_folder_id: string
  updated_at: number
  id: string
  created_at: number
}
type ListCrawlJobsResponseModel = {
  crawl_jobs: GetCrawlJobResponseModel[]
  next_cursor?: string | null
}
type BodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePost = {
  file: File
  name?: string | null
  parent_folder_id?: string | null
}
type BodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPost = {
  text: string
  name?: string | null
  parent_folder_id?: string | null
}
type BodyCreateFolderV1ConvaiKnowledgeBaseFolderPost = {
  name: string
  parent_folder_id?: string | null
  enable_auto_sync?: boolean
  auto_remove?: boolean
  minimum_frequency_days?: number | null
}
type BodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatch = {
  name?: string | null
  content?: string | null
  enable_auto_sync?: boolean | null
  auto_remove?: boolean | null
  minimum_frequency_days?: number | null
  tighten_only?: boolean
}
type KnowledgeBaseFolderPathSegmentResponseModel = { id: string; name: string | null }
type ContentFormat = 'html' | 'markdown'
type GetKnowledgeBaseURLResponseModel = {
  id: string
  name: string
  metadata: KnowledgeBaseDocumentMetadataResponseModel
  supported_usages: DocumentUsageModeEnum[]
  access_info: ResourceAccessInfo
  folder_parent_id?: string | null
  chunking_override?: ChunkingOverride | null
  folder_path?: KnowledgeBaseFolderPathSegmentResponseModel[]
  type: 'url'
  url: string
  extracted_inner_html: string
  content_format?: ContentFormat
  auto_sync_info?: AutoSyncInfo | null
}
type GetKnowledgeBaseFileResponseModel = {
  id: string
  name: string
  metadata: KnowledgeBaseDocumentMetadataResponseModel
  supported_usages: DocumentUsageModeEnum[]
  access_info: ResourceAccessInfo
  folder_parent_id?: string | null
  chunking_override?: ChunkingOverride | null
  folder_path?: KnowledgeBaseFolderPathSegmentResponseModel[]
  type: 'file'
  extracted_inner_html: string
  content_format?: ContentFormat
  filename: string
  external_sync_info?: ExternalFileSyncInfo | null
  auto_sync_info?: AutoSyncInfo | null
  refresh_status?: FileRefreshStatus | null
  is_frozen?: boolean
}
type GetKnowledgeBaseTextResponseModel = {
  id: string
  name: string
  metadata: KnowledgeBaseDocumentMetadataResponseModel
  supported_usages: DocumentUsageModeEnum[]
  access_info: ResourceAccessInfo
  folder_parent_id?: string | null
  chunking_override?: ChunkingOverride | null
  folder_path?: KnowledgeBaseFolderPathSegmentResponseModel[]
  type: 'text'
  extracted_inner_html: string
  content_format?: ContentFormat
}
type ExternalSyncJobTrigger = 'on_demand' | 'on_connect' | 'auto'
type ExternalSyncJobType = 'full' | 'incremental'
type KbExternalSyncJob = {
  type: ExternalSyncProvider
  folder_id: string
  integration_connection_id: string
  triggered_by: ExternalSyncJobTrigger
  status?: CrawlStatus
  sync_type?: ExternalSyncJobType | null
  items_identified?: number
  items_processed?: number
  error_message?: string | null
  started_at?: number | null
  completed_at?: number | null
  updated_at: number
  id: string
  created_at: number
}
type GetKnowledgeBaseFolderResponseModel = {
  id: string
  name: string
  metadata: KnowledgeBaseDocumentMetadataResponseModel
  supported_usages: DocumentUsageModeEnum[]
  access_info: ResourceAccessInfo
  folder_parent_id?: string | null
  chunking_override?: ChunkingOverride | null
  folder_path?: KnowledgeBaseFolderPathSegmentResponseModel[]
  type: 'folder'
  children_count: number
  document_count: number
  auto_sync_info?: AutoSyncInfo | null
  external_sync_info?: ExternalFolderSyncInfo | null
  is_frozen?: boolean
  active_sync_job?: KbExternalSyncJob | null
}
type GetDocumentChunkingOverrideResponseModel = {
  id: string
  chunking_override: ChunkingOverride | null
  effective_chunking_override: ChunkingOverride
  inherited_chunking_override: ChunkingOverride
}
type ChunkingOverrideRequestModel = {
  max_chunk_size?: number | null
  overlap_percentage?: number | null
  custom_separators?: string[] | null
}
type UpdateDocumentChunkingOverrideRequestModel = {
  chunking_override: ChunkingOverrideRequestModel | null
}
type UpdateDocumentChunkingOverrideResponseModel = {
  id: string
  chunking_override: ChunkingOverride | null
  reindex_queued: boolean
}
type BodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatch = { file: File }
type GetOrCreateRAGIndexRequestModel = {
  document_id: string
  create_if_missing: boolean
  model: EmbeddingModelEnum
}
type BodyComputeRAGIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPost = {
  items: GetOrCreateRAGIndexRequestModel[]
}
type RAGIndexStatus =
  | 'new'
  | 'created'
  | 'processing'
  | 'failed'
  | 'succeeded'
  | 'rag_limit_exceeded'
  | 'document_too_small'
  | 'cannot_index_folder'
type RAGDocumentIndexUsage = { used_bytes: number }
type RAGDocumentIndexResponseModel = {
  id: string
  model: EmbeddingModelEnum
  status: RAGIndexStatus
  progress_percentage: number
  document_model_index_usage: RAGDocumentIndexUsage
}
type RAGIndexBatchSuccessfulResponseModel = {
  status: 'success'
  data: RAGDocumentIndexResponseModel
}
type RAGIndexOverviewEmbeddingModelResponseModel = { model: EmbeddingModelEnum; used_bytes: number }
type RAGIndexOverviewResponseModel = {
  total_used_bytes: number
  total_max_bytes: number
  models: RAGIndexOverviewEmbeddingModelResponseModel[]
}
type RAGIndexRequestModel = { model: EmbeddingModelEnum }
type RAGDocumentIndexesResponseModel = { indexes: RAGDocumentIndexResponseModel[] }
type KnowledgeBaseContentSearchResult = {
  document:
    | GetKnowledgeBaseSummaryURLResponseModel
    | GetKnowledgeBaseSummaryFileResponseModel
    | GetKnowledgeBaseSummaryTextResponseModel
    | GetKnowledgeBaseSummaryFolderResponseModel
  search_snippet?: SearchHighlightSegment[] | null
  score: number
}
type KnowledgeBaseContentSearchResponseModel = {
  results: KnowledgeBaseContentSearchResult[]
  next_cursor?: string | null
}
type AgentKnowledgeBaseRagQueryRequestModel = {
  strategy?: SearchStrategy
  query?: string | null
  documents?: string[] | null
  use_agent_defaults?: boolean
  max_documents_length?: number | null
  max_retrieved_rag_chunks_count?: number | null
}
type AgentKnowledgeBaseRagChunkResponseModel = {
  document_id: string
  document_name: string
  source_url: string | null
  chunk_id: string
  text: string
  vector_distance: number | null
  content_format: ContentFormat
  document_type: KnowledgeBaseDocumentType
}
type AgentKnowledgeBaseRagDocumentResponseModel = {
  document_id: string
  document_name: string
  source_url: string | null
  content: string
  truncated: boolean
  content_format: ContentFormat
  document_type: KnowledgeBaseDocumentType
}
type AgentKnowledgeBaseRagListingEntryResponseModel = {
  id: string
  name: string
  is_folder: boolean
}
type AgentKnowledgeBaseRagListingResponseModel = {
  entries: AgentKnowledgeBaseRagListingEntryResponseModel[]
  total_count: number
}
type AgentKnowledgeBaseRagQueryResponseModel = {
  strategy: SearchStrategy
  retrieval_query: string | null
  chunks: AgentKnowledgeBaseRagChunkResponseModel[]
  document?: AgentKnowledgeBaseRagDocumentResponseModel | null
  listing?: AgentKnowledgeBaseRagListingResponseModel | null
}
type KnowledgeBaseDependentType = 'direct' | 'transitive' | 'all'
type GetKnowledgeBaseDependentAgentsResponseModel = {
  agents: (DependentAvailableAgentIdentifier | DependentUnknownAgentIdentifier)[]
  branches?: DependentBranchInfo[]
  next_cursor?: string | null
  has_more: boolean
}
type BodyGetDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPost = {
  document_ids: string[]
}
type KnowledgeBaseSourceFileUrlResponseModel = { signed_url: string }
type KnowledgeBaseDocumentChunkResponseModel = { id: string; name: string; content: string }
type KnowledgeBaseDocumentChunksResponseModel = {
  chunks: KnowledgeBaseDocumentChunkResponseModel[]
  next_cursor?: string | null
}
type BodyMoveEntityToFolderV1ConvaiKnowledgeBaseDocumentIdMovePost = { move_to?: string | null }
type BodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePost = {
  document_ids: string[]
  move_to?: string | null
}
type BodyBulkDeleteKnowledgeBaseDocumentsV1ConvaiKnowledgeBaseBulkDeletePost = {
  document_ids: string[]
  force?: boolean
}
type KnowledgeBaseDeletedResponseModel = { id: string }
type KnowledgeBaseBulkDeleteSuccessfulResponseModel = {
  status: 'success'
  data: KnowledgeBaseDeletedResponseModel
}
type TopicSortBy = 'conversations' | 'sentiment' | 'success_rate' | 'frustration'
type NumericDistributionAggregate = {
  count?: number
  sum?: number
  min?: number | null
  max?: number | null
}
type TopicSentimentAggregate = {
  sentiment?: NumericDistributionAggregate
  frustration?: NumericDistributionAggregate
  positive_count?: number
  neutral_count?: number
  negative_count?: number
}
type TopicEvaluationCriteriaAggregate = {
  criteria_id: string
  success_count?: number
  failure_count?: number
  unknown_count?: number
}
type TopicMetricsAggregate = {
  conversation_count?: number
  sentiment?: TopicSentimentAggregate | null
  evaluation_criteria?: TopicEvaluationCriteriaAggregate[]
}
type AgentTopicResponseModel = {
  topic_id: string
  label: string
  description: string
  conversation_count: number
  parent_topic_id?: string | null
  x_2d?: number | null
  y_2d?: number | null
  metrics?: TopicMetricsAggregate | null
  success_rate?: number | null
}
type GetAgentTopicsResponseModel = {
  topics: AgentTopicResponseModel[]
  window_start_unix_secs: number
  window_end_unix_secs: number
  aggregated_run_count?: number
  has_more?: boolean
  next_cursor?: string | null
}
type ToolRequestModel = {
  tool_config:
    | WebhookToolConfigInput
    | ClientToolConfigInput
    | SystemToolConfigInput
    | MCPToolConfigInput
  response_mocks?: ToolResponseMockConfigInput[] | null
}
type ToolUsageStatsResponseModel = { total_calls?: number; avg_latency_secs: number }
type ToolResponseModel = {
  id: string
  tool_config:
    | WebhookToolConfigOutput
    | ClientToolConfigOutput
    | SystemToolConfigOutput
    | MCPToolConfigOutput
  access_info: ResourceAccessInfo
  usage_stats: ToolUsageStatsResponseModel
  response_mocks?: ToolResponseMockConfigOutput[] | null
}
type ToolTypeFilter = 'webhook' | 'client' | 'api_integration_webhook'
type ToolsResponseModel = {
  tools: ToolResponseModel[]
  next_cursor?: string | null
  has_more: boolean
}
type GetToolDependentAgentsResponseModel = {
  agents: (DependentAvailableAgentIdentifier | DependentUnknownAgentIdentifier)[]
  branches?: DependentBranchInfo[]
  next_cursor?: string | null
  has_more: boolean
}
type ToolExecutionResponseModel = {
  tool_id: string
  tool_request_id: string
  conversation_id: string
  agent_id: string
  branch_id?: string | null
  timestamp: number
  latency_secs: number
  is_error?: boolean
  request_payload?: string | null
  response_payload?: string | null
  error_message?: string | null
  error_type?: string | null
  id: string
  tool_call_details?:
    | (
        | ConversationHistoryTranscriptToolCallWebhookDetails
        | ConversationHistoryTranscriptToolCallClientDetails
        | ConversationHistoryTranscriptToolCallMCPDetails
        | ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutput
      )
    | null
}
type GetToolExecutionsPageResponseModel = {
  executions: ToolExecutionResponseModel[]
  next_cursor?: string | null
  has_more: boolean
}
type BinaryScoring = { mode?: 'binary' }
type NumericUniformScoring = {
  mode?: 'numeric_uniform'
  max_score: number
  instructions?: string | null
}
type UserEvaluationAnalysisItem = {
  name: string
  source?: 'user'
  llm?: LLM | null
  kind?: 'evaluation'
  conversation_goal_prompt: string
  use_knowledge_base?: boolean
  scoring?: BinaryScoring | NumericUniformScoring
}
type DataCollectionValueSchema = {
  type: 'boolean' | 'string' | 'integer' | 'number' | string[]
  description?: string
  enum?: string[] | null
  is_system_provided?: boolean
  dynamic_variable?: string
  allowed_values?: AllowedValues | null
  allowed_values_dynamic_variable?: string
  constant_value?: string | number | number | boolean | null
  is_omitted?: boolean
}
type UserDataCollectionAnalysisItemInput = {
  name: string
  source?: 'user'
  llm?: LLM | null
  kind?: 'data_collection'
  value_schema: DataCollectionValueSchema
}
type UserDataCollectionAnalysisItemOutput = {
  name: string
  source?: 'user'
  llm?: LLM | null
  kind?: 'data_collection'
  value_schema: DataCollectionValueSchema
}
type AnalysisItemResponseModel = {
  id: string
  definition: UserEvaluationAnalysisItem | UserDataCollectionAnalysisItemOutput
  access_info: ResourceAccessInfo
  created_at_unix_secs: number
  updated_at_unix_secs: number
  current_version_id: string
  legacy_source_id?: string | null
}
type AnalysisItemsResponseModel = {
  analysis_items: AnalysisItemResponseModel[]
  next_cursor?: string | null
  has_more: boolean
}
type AnalysisItemSource = 'user' | 'system'
type AnalysisItemAttachmentDestination = { agent_id: string; branch_id: string }
type UpdateAnalysisItemAttachmentsRequestModel = {
  source: AnalysisItemSource
  attach?: AnalysisItemAttachmentDestination[]
  detach?: AnalysisItemAttachmentDestination[]
}
type AnalysisItemAttachmentAction = 'attach' | 'detach'
type AnalysisItemAttachmentResultData = {
  agent_id: string
  branch_id: string
  action: AnalysisItemAttachmentAction
  changed: boolean
}
type BatchSuccessResponseModelAnalysisItemAttachmentResultData = {
  status: 'success'
  data: AnalysisItemAttachmentResultData
}
type UpdateAnalysisItemAttachmentsResponseModel = {
  results: (BatchSuccessResponseModelAnalysisItemAttachmentResultData | BatchFailureResponseModel)[]
}
type AnalysisItemVersionResponseModel = {
  id: string
  version_number: number
  created_at_unix_secs: number
  definition: UserEvaluationAnalysisItem | UserDataCollectionAnalysisItemOutput
}
type AnalysisItemVersionsResponseModel = {
  versions: AnalysisItemVersionResponseModel[]
  current_version_id: string
  next_cursor?: string | null
  has_more: boolean
}
type GetAnalysisItemDependentAgentsResponseModel = {
  agents: (DependentAvailableAgentIdentifier | DependentUnknownAgentIdentifier)[]
  branches?: DependentBranchInfo[]
  next_cursor?: string | null
  has_more: boolean
}
type WorkspaceUserMemorySettings = { retention_days?: number | null }
type GetConvAISettingsResponseModel = {
  conversation_initiation_client_data_webhook?: ConversationInitiationClientDataWebhook | null
  webhooks?: ConvAIWebhooks
  can_use_mcp_servers?: boolean
  rag_retention_period_days?: number
  conversation_embedding_retention_days?: number | null
  default_livekit_stack?: LivekitStackType
  user_memory?: WorkspaceUserMemorySettings
}
type PatchConvAISettingsRequest = {
  conversation_initiation_client_data_webhook?: ConversationInitiationClientDataWebhook | null
  webhooks?: ConvAIWebhooks
  can_use_mcp_servers?: boolean
  rag_retention_period_days?: number
  conversation_embedding_retention_days?: number | null
  default_livekit_stack?: LivekitStackType
  user_memory?: WorkspaceUserMemorySettings
}
type DashboardCallSuccessChartModel = { name: string; type?: 'call_success' }
type DashboardCriteriaChartModel = { name: string; type?: 'criteria'; criteria_id: string }
type DashboardDataCollectionChartModel = {
  name: string
  type?: 'data_collection'
  data_collection_id: string
}
type GetConvAIDashboardSettingsResponseModel = {
  charts?: (
    | DashboardCallSuccessChartModel
    | DashboardCriteriaChartModel
    | DashboardDataCollectionChartModel
  )[]
}
type PatchConvAIDashboardSettingsRequest = {
  charts?: (
    | DashboardCallSuccessChartModel
    | DashboardCriteriaChartModel
    | DashboardDataCollectionChartModel
  )[]
}
type PostWorkspaceSecretRequest = { type: 'new'; name: string; value: string }
type PostWorkspaceSecretResponseModel = { type: 'stored'; secret_id: string; name: string }
type TelephonyProvider = 'twilio' | 'sip_trunk' | 'exotel'
type DependentPhoneNumberIdentifier = {
  phone_number_id: string
  phone_number: string
  label: string
  provider: TelephonyProvider
}
type SecretDependencyType = 'conversation_initiation_webhook'
type ConvAIStoredSecretDependencies = {
  tools: (DependentAvailableToolIdentifier | DependentUnknownToolIdentifier)[]
  tools_has_more?: boolean
  agents: (DependentAvailableAgentIdentifier | DependentUnknownAgentIdentifier)[]
  agents_has_more?: boolean
  phone_numbers?: DependentPhoneNumberIdentifier[]
  phone_numbers_has_more?: boolean
  mcp_servers?: (DependentAvailableMCPServerIdentifier | DependentUnknownMCPServerIdentifier)[]
  others: SecretDependencyType[]
}
type ConvAIWorkspaceStoredSecretConfig = {
  type: 'stored'
  secret_id: string
  name: string
  used_by: ConvAIStoredSecretDependencies
}
type GetWorkspaceSecretsResponseModel = {
  secrets: ConvAIWorkspaceStoredSecretConfig[]
  next_cursor?: string | null
}
type PatchWorkspaceSecretRequest = { type: 'update'; name: string; value: string }
type SecretDependencyResourceType = 'tools' | 'agents' | 'phone_numbers'
type GetSecretDependenciesResponseModel = {
  dependencies:
    | (DependentAvailableToolIdentifier | DependentUnknownToolIdentifier)[]
    | (DependentAvailableAgentIdentifier | DependentUnknownAgentIdentifier)[]
    | DependentPhoneNumberIdentifier[]
  next_cursor?: string | null
}
type OutboundCallRecipient = {
  id?: string | null
  phone_number?: string | null
  whatsapp_user_id?: string | null
  conversation_initiation_client_data?: ConversationInitiationClientDataRequestInput | null
}
type BatchCallWhatsAppParams = {
  whatsapp_phone_number_id?: string | null
  whatsapp_call_permission_request_template_name: string
  whatsapp_call_permission_request_template_language_code: string
}
type BodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPost = {
  call_name: string
  agent_id: string
  recipients: OutboundCallRecipient[]
  scheduled_time_unix?: number | null
  agent_phone_number_id?: string | null
  whatsapp_params?: BatchCallWhatsAppParams | null
  timezone?: string | null
  branch_id?: string | null
  environment?: string | null
  telephony_call_config?: TelephonyCallConfigInput
  target_concurrency_limit?: number | null
}
type BatchCallStatus = 'pending' | 'in_progress' | 'completed' | 'failed' | 'cancelled'
type TelephonyCallConfigOutput = {
  ringing_timeout_secs?: number
  twilio_call_recording_enabled?: boolean
  twilio_machine_detection?: TwilioMachineDetectionConfig | null
}
type BatchCallResponse = {
  id: string
  phone_number_id: string | null
  phone_provider: TelephonyProvider | null
  whatsapp_params: BatchCallWhatsAppParams | null
  name: string
  agent_id: string
  branch_id: string | null
  environment: string | null
  created_at_unix: number
  scheduled_time_unix: number
  timezone: string | null
  total_calls_dispatched: number
  total_calls_scheduled: number
  total_calls_finished: number
  last_updated_at_unix: number
  status: BatchCallStatus
  retry_count: number
  telephony_call_config: TelephonyCallConfigOutput
  target_concurrency_limit: number | null
  agent_name: string
  branch_name: string | null
}
type WorkspaceBatchCallsResponse = {
  batch_calls: BatchCallResponse[]
  next_doc?: string | null
  has_more?: boolean
}
type BatchCallRecipientStatus =
  | 'pending'
  | 'dispatched'
  | 'initiated'
  | 'in_progress'
  | 'completed'
  | 'failed'
  | 'cancelled'
  | 'voicemail'
type DynamicVariableInternalValueType = any
type OrchestratorToolMockBehaviorConfig = {
  mocking_strategy?: MockingStrategy
  fallback_strategy?: MockNoMatchBehavior
  mocked_tool_names?: string[]
}
type ConversationInitiationClientDataInternal = {
  conversation_config_override?: ConversationConfigClientOverrideOutput
  custom_llm_extra_body?: { [key: string]: unknown }
  user_id?: string | null
  source_info?: ConversationInitiationSourceInfo
  branch_id?: string | null
  environment?: string | null
  starting_workflow_node_id?: string | null
  procedure_ids?: string[] | null
  start_procedure_ids?: string[] | null
  dynamic_variables?: { [key: string]: DynamicVariableInternalValueType }
  tool_mock_config?: OrchestratorToolMockBehaviorConfig
  tool_mock_overrides?: { [key: string]: ToolResponseMockConfigOutput[] }
}
type OutboundCallRecipientResponseModel = {
  id: string
  phone_number?: string | null
  whatsapp_user_id?: string | null
  status: BatchCallRecipientStatus
  created_at_unix: number
  updated_at_unix: number
  conversation_id: string | null
  conversation_initiation_client_data?: ConversationInitiationClientDataInternal | null
}
type BatchCallDetailedResponse = {
  id: string
  phone_number_id: string | null
  phone_provider: TelephonyProvider | null
  whatsapp_params: BatchCallWhatsAppParams | null
  name: string
  agent_id: string
  branch_id: string | null
  environment: string | null
  created_at_unix: number
  scheduled_time_unix: number
  timezone: string | null
  total_calls_dispatched: number
  total_calls_scheduled: number
  total_calls_finished: number
  last_updated_at_unix: number
  status: BatchCallStatus
  retry_count: number
  telephony_call_config: TelephonyCallConfigOutput
  target_concurrency_limit: number | null
  agent_name: string
  branch_name: string | null
  recipients: OutboundCallRecipientResponseModel[]
}
type BodyHandleAnOutboundCallViaSIPTrunkV1ConvaiSipTrunkOutboundCallPost = {
  agent_id: string
  agent_phone_number_id: string
  to_number: string
  conversation_initiation_client_data?: ConversationInitiationClientDataRequestInput | null
  telephony_call_config?: TelephonyCallConfigInput
  async?: boolean
}
type SIPTrunkOutboundCallResponse = {
  success: boolean
  message: string
  conversation_id: string | null
  sip_call_id: string | null
}
type MCPToolApprovalPolicy = 'auto_approved' | 'requires_approval'
type MCPToolApprovalHash = {
  tool_name: string
  tool_hash: string
  approval_policy?: MCPToolApprovalPolicy
}
type MCPServerTransport = 'SSE' | 'STREAMABLE_HTTP'
type ConvAIUserSecretDBModel = { name: string; encrypted_value: string; nonce: string; id: string }
type MCPToolConfigOverrideInput = {
  tool_name: string
  force_pre_tool_speech?: boolean | null
  pre_tool_speech?: PreToolSpeechMode | null
  disable_interruptions?: boolean | null
  interruption_mode?: ToolInterruptionMode | null
  tool_call_sound?: ToolCallSoundType | 'off' | null
  tool_call_sound_behavior?: ToolCallSoundBehavior | null
  execution_mode?: ToolExecutionMode | null
  response_timeout_secs?: number | null
  assignments?: DynamicVariableAssignment[]
  input_overrides?: {
    [key: string]:
      | ConstantSchemaOverride
      | DynamicVariableSchemaOverride
      | LLMSchemaOverride
      | OmitSchemaOverride
  } | null
  response_mocks?: ToolResponseMockConfigInput[] | null
}
type MCPServerConfigInput = {
  approval_policy?: MCPApprovalPolicy
  tool_approval_hashes?: MCPToolApprovalHash[]
  transport?: MCPServerTransport
  url: string | ConvAISecretLocator
  secret_token?: ConvAISecretLocator | ConvAIUserSecretDBModel | null
  request_headers?: {
    [key: string]: string | ConvAISecretLocator | ConvAIDynamicVariable | ConvAIEnvVarLocator
  }
  request_meta?: {
    [key: string]:
      | string
      | number
      | number
      | boolean
      | ConvAISecretLocator
      | ConvAIDynamicVariable
      | ConvAIEnvVarLocator
  }
  auth_connection?: AuthConnectionLocator | EnvironmentAuthConnectionLocator | null
  name: string
  description?: string
  force_pre_tool_speech?: boolean
  pre_tool_speech?: PreToolSpeechMode
  disable_interruptions?: boolean
  interruption_mode?: ToolInterruptionMode
  tool_call_sound?: ToolCallSoundType | null
  tool_call_sound_behavior?: ToolCallSoundBehavior
  execution_mode?: ToolExecutionMode
  response_timeout_secs?: number
  tool_config_overrides?: MCPToolConfigOverrideInput[]
  disable_compression?: boolean
}
type MCPServerRequestModel = { config: MCPServerConfigInput }
type MCPToolConfigOverrideOutput = {
  tool_name: string
  force_pre_tool_speech?: boolean | null
  pre_tool_speech?: PreToolSpeechMode | null
  disable_interruptions?: boolean | null
  interruption_mode?: ToolInterruptionMode | null
  tool_call_sound?: ToolCallSoundType | 'off' | null
  tool_call_sound_behavior?: ToolCallSoundBehavior | null
  execution_mode?: ToolExecutionMode | null
  response_timeout_secs?: number | null
  assignments?: DynamicVariableAssignment[]
  input_overrides?: {
    [key: string]:
      | ConstantSchemaOverride
      | DynamicVariableSchemaOverride
      | LLMSchemaOverride
      | OmitSchemaOverride
  } | null
  response_mocks?: ToolResponseMockConfigOutput[] | null
}
type MCPServerConfigOutput = {
  approval_policy?: MCPApprovalPolicy
  tool_approval_hashes?: MCPToolApprovalHash[]
  transport?: MCPServerTransport
  url: string | ConvAISecretLocator
  secret_token?: ConvAISecretLocator | ConvAIUserSecretDBModel | null
  request_headers?: {
    [key: string]: string | ConvAISecretLocator | ConvAIDynamicVariable | ConvAIEnvVarLocator
  }
  request_meta?: {
    [key: string]:
      | string
      | number
      | number
      | boolean
      | ConvAISecretLocator
      | ConvAIDynamicVariable
      | ConvAIEnvVarLocator
  }
  auth_connection?: AuthConnectionLocator | EnvironmentAuthConnectionLocator | null
  name: string
  description?: string
  force_pre_tool_speech?: boolean
  pre_tool_speech?: PreToolSpeechMode
  disable_interruptions?: boolean
  interruption_mode?: ToolInterruptionMode
  tool_call_sound?: ToolCallSoundType | null
  tool_call_sound_behavior?: ToolCallSoundBehavior
  execution_mode?: ToolExecutionMode
  response_timeout_secs?: number
  tool_config_overrides?: MCPToolConfigOverrideOutput[]
  disable_compression?: boolean
}
type MCPServerMetadataResponseModel = { created_at: number; owner_user_id?: string | null }
type MCPServerResponseModel = {
  id: string
  config: MCPServerConfigOutput
  access_info?: ResourceAccessInfo | null
  dependent_agents?: (DependentAvailableAgentIdentifier | DependentUnknownAgentIdentifier)[]
  metadata: MCPServerMetadataResponseModel
}
type MCPServersResponseModel = { mcp_servers: MCPServerResponseModel[] }
type MCPServerConfigUpdateRequestModel = {
  approval_policy?: MCPApprovalPolicy | null
  force_pre_tool_speech?: boolean | null
  pre_tool_speech?: PreToolSpeechMode | null
  disable_interruptions?: boolean | null
  interruption_mode?: ToolInterruptionMode | null
  tool_call_sound?: ToolCallSoundType | null
  tool_call_sound_behavior?: ToolCallSoundBehavior | null
  execution_mode?: ToolExecutionMode | null
  response_timeout_secs?: number | null
  request_headers?: {
    [key: string]: string | ConvAISecretLocator | ConvAIDynamicVariable | ConvAIEnvVarLocator
  } | null
  request_meta?: {
    [key: string]:
      | string
      | number
      | number
      | boolean
      | ConvAISecretLocator
      | ConvAIDynamicVariable
      | ConvAIEnvVarLocator
  } | null
  disable_compression?: boolean | null
  secret_token?: ConvAISecretLocator | null
  auth_connection?: AuthConnectionLocator | EnvironmentAuthConnectionLocator | null
}
type ToolExecution = { taskSupport?: 'forbidden' | 'optional' | 'required' | null }
type Icon = {
  src: string
  mimeType?: string | null
  sizes?: string[] | null
  theme?: 'light' | 'dark' | null
}
type ToolAnnotations = {
  title?: string | null
  readOnlyHint?: boolean | null
  destructiveHint?: boolean | null
  idempotentHint?: boolean | null
  openWorldHint?: boolean | null
}
type Tool = {
  name: string
  title?: string | null
  description?: string | null
  inputSchema: { [key: string]: unknown }
  execution?: ToolExecution | null
  outputSchema?: { [key: string]: unknown } | null
  icons?: Icon[] | null
  annotations?: ToolAnnotations | null
  _meta?: { [key: string]: unknown } | null
}
type MCPToolApprovalState = 'up_to_date' | 'needs_review' | 'not_approved'
type MCPApprovedToolDefinition = { description?: string; input_schema?: { [key: string]: unknown } }
type MCPToolApprovalStatus = {
  tool_id: string
  state: MCPToolApprovalState
  approval_policy?: MCPToolApprovalPolicy | null
  approved_definition?: MCPApprovedToolDefinition | null
}
type ListMCPToolsResponseModel = {
  success: boolean
  tools: Tool[]
  tool_approval_statuses?: MCPToolApprovalStatus[]
  error_message?: string | null
}
type MCPApprovalPolicyUpdateRequestModel = { approval_policy: MCPApprovalPolicy }
type MCPToolAddApprovalRequestModel = {
  tool_name: string
  tool_description: string
  input_schema?: { [key: string]: unknown }
  approval_policy?: MCPToolApprovalPolicy
}
type MCPToolConfigOverrideCreateRequestModel = {
  force_pre_tool_speech?: boolean | null
  pre_tool_speech?: PreToolSpeechMode | null
  disable_interruptions?: boolean | null
  interruption_mode?: ToolInterruptionMode | null
  tool_call_sound?: ToolCallSoundType | 'off' | null
  tool_call_sound_behavior?: ToolCallSoundBehavior | null
  execution_mode?: ToolExecutionMode | null
  response_timeout_secs?: number | null
  assignments?: DynamicVariableAssignment[] | null
  input_overrides?: {
    [key: string]:
      | ConstantSchemaOverride
      | DynamicVariableSchemaOverride
      | LLMSchemaOverride
      | OmitSchemaOverride
  } | null
  response_mocks?: ToolResponseMockConfigInput[] | null
  tool_name: string
}
type MCPToolConfigOverrideUpdateRequestModel = {
  force_pre_tool_speech?: boolean | null
  pre_tool_speech?: PreToolSpeechMode | null
  disable_interruptions?: boolean | null
  interruption_mode?: ToolInterruptionMode | null
  tool_call_sound?: ToolCallSoundType | 'off' | null
  tool_call_sound_behavior?: ToolCallSoundBehavior | null
  execution_mode?: ToolExecutionMode | null
  response_timeout_secs?: number | null
  assignments?: DynamicVariableAssignment[] | null
  input_overrides?: {
    [key: string]:
      | ConstantSchemaOverride
      | DynamicVariableSchemaOverride
      | LLMSchemaOverride
      | OmitSchemaOverride
  } | null
  response_mocks?: ToolResponseMockConfigInput[] | null
}
type UpdateWhatsAppAccountRequest = {
  assigned_agent_id?: string | null
  enable_messaging?: boolean | null
  enable_audio_message_response?: boolean | null
  enable_typing_indicator?: boolean | null
}
type ListWhatsAppAccountsResponse = { items: GetWhatsAppAccountResponse[] }
type BodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPost = {
  parent_version_id: string
  name: string
  description: string
  conversation_config?: { [key: string]: unknown } | null
  platform_settings?: { [key: string]: unknown } | null
  workflow?: AgentWorkflowRequestModel | null
  include_draft?: boolean
}
type CreateAgentBranchResponseModel = { created_branch_id: string; created_version_id: string }
type BranchProtectionStatus = 'writer_perms_required' | 'admin_perms_required'
type AutoRebaseOutcome = 'succeeded' | 'conflict' | 'no_common_ancestor' | 'rejected' | 'error'
type AutoRebaseAttempt = { outcome: AutoRebaseOutcome; attempted_at: number }
type BranchSyncStatus = { branch_id: string; last_attempt?: AutoRebaseAttempt | null }
type AgentBranchSummary = {
  id: string
  name: string
  agent_id: string
  description: string
  created_at: number
  last_committed_at: number
  is_archived: boolean
  protection_status?: BranchProtectionStatus
  auto_rebase?: boolean
  sync_status?: BranchSyncStatus | null
  access_info?: ResourceAccessInfo | null
  current_live_percentage?: number
  parent_branch_id?: string | null
  base_branch_id?: string | null
  draft_exists?: boolean
  draft_created_at?: number | null
  draft_is_behind_tip?: boolean
  calls_7d?: number
  commits_ahead?: number | null
  commits_behind?: number | null
  merged_into_branch_id?: string | null
}
type ListResponseAgentBranchSummary = { meta?: ListResponseMeta; results: AgentBranchSummary[] }
type AgentBranchBasicInfo = { id: string; name: string }
type AgentVersionParents = {
  in_branch_parent_id?: string | null
  out_of_branch_parent_id?: string | null
  merged_into_branch_id?: string | null
  merged_from_branch_id?: string | null
  merged_from_version_id?: string | null
  rebased_from_version_id?: string | null
}
type AgentVersionMetadata = {
  id: string
  agent_id: string
  branch_id: string
  version_description: string
  seq_no_in_branch: number
  time_committed_secs: number
  parents: AgentVersionParents
  access_info?: ResourceAccessInfo | null
  merged_authors?: ResourceAccessInfo[] | null
}
type AgentBranchResponse = {
  id: string
  name: string
  agent_id: string
  description: string
  created_at: number
  last_committed_at: number
  is_archived: boolean
  protection_status?: BranchProtectionStatus
  auto_rebase?: boolean
  sync_status?: BranchSyncStatus | null
  access_info?: ResourceAccessInfo | null
  current_live_percentage?: number
  parent_branch?: AgentBranchBasicInfo | null
  most_recent_versions?: AgentVersionMetadata[]
}
type BodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatch = {
  name?: string | null
  description?: string | null
  is_archived?: boolean | null
  protection_status?: BranchProtectionStatus | null
  auto_rebase?: boolean | null
  sync_branch_id?: string | null
}
type ConflictSection = 'conversation_config' | 'platform_settings' | 'procedures' | 'workflow'
type FieldConflict = {
  path: string
  section: ConflictSection
  base_value?: any
  source_value?: any
  target_value?: any
  id: string
  accepts_custom_value: boolean
}
type MergePreviewResponseModel = {
  agent_id: string
  name: string
  conversation_config: ConversationalConfigAPIModelOutput
  metadata: AgentMetadataResponseModel
  platform_settings?: AgentPlatformSettingsResponseModel
  phone_numbers?: (
    | GetPhoneNumberTwilioResponseModel
    | GetPhoneNumberExotelResponseModel
    | GetPhoneNumberSIPTrunkResponseModel
  )[]
  whatsapp_accounts?: GetWhatsAppAccountResponse[]
  workflow?: AgentWorkflowResponseModel
  access_info?: ResourceAccessInfo | null
  tags?: string[]
  version_id?: string | null
  branch_id?: string | null
  main_branch_id?: string | null
  procedures?: { [key: string]: ProcedureRefResponseModel }
  default_hold_audio_url?: string
  overridden_fields?: string[]
  conflicts?: FieldConflict[]
  source_identical_to_target?: boolean
  source_tip_version_id?: string | null
  target_tip_version_id?: string | null
  merge_error?: string | null
}
type ConflictResolutionChoice = 'source' | 'target' | 'custom'
type ConflictResolution = {
  conflict_id: string
  choice: ConflictResolutionChoice
  custom_value?: string | null
}
type BodyMergeABranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePost = {
  archive_source_branch?: boolean
  force?: boolean
  conflict_resolutions?: ConflictResolution[] | null
  source_tip_id?: string | null
  target_tip_id?: string | null
}
type BodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePost = {
  conflict_resolutions?: ConflictResolution[] | null
  branch_tip_id?: string | null
  source_tip_id?: string | null
}
type AgentDeploymentPercentageStrategy = { type?: 'percentage'; traffic_percentage: number }
type AgentDeploymentRequestItem = {
  branch_id: string
  deployment_strategy: AgentDeploymentPercentageStrategy
}
type AgentDeploymentRequest = { requests: AgentDeploymentRequestItem[] }
type BodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPost = {
  deployment_request: AgentDeploymentRequest
}
type AgentDeploymentResponse = { traffic_percentage_branch_id_map?: { [key: string]: number } }
type AgentDeploymentSource = 'manual' | 'branch_merge' | 'duplicate'
type AgentDeploymentHistoryItem = {
  id: string
  traffic_percentage_branch_id_map?: { [key: string]: number }
  deployed_at_unix_secs: number
  is_active: boolean
  source?: AgentDeploymentSource | null
  access_info?: ResourceAccessInfo | null
}
type ListResponseAgentDeploymentHistoryItem = {
  meta?: ListResponseMeta
  results: AgentDeploymentHistoryItem[]
}
type BodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPost = {
  conversation_config: { [key: string]: unknown }
  platform_settings: { [key: string]: unknown }
  workflow: AgentWorkflowRequestModel
  name: string
  tags?: string[] | null
}
type BodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPost = {
  source_branch_id: string
  target_branch_id: string
  title: string
  description?: string
  requested_reviewer_user_ids?: string[] | null
  issue_id?: string | null
  triage_ticket_id?: string | null
}
type CreateAgentMergeProposalResponseModel = { created_merge_proposal_id: string }
type MergeProposalReviewState = 'approved' | 'changes_requested'
type MergeProposalReview = {
  user_id: string
  state: MergeProposalReviewState
  submitted_at: number
  comment?: string
  reviewer_role?: 'admin' | 'editor' | 'commenter' | 'viewer' | null
}
type MergeProposalComment = { id: string; user_id: string; body: string; created_at: number }
type OpenOutcome = { status?: 'open' }
type MergedOutcome = {
  status?: 'merged'
  version_id: string
  at: number
  by_user_id: string | null
}
type MergeProposalCloseReason = 'withdrawn' | 'rejected' | 'branch_archived'
type ClosedOutcome = {
  status?: 'closed'
  reason: MergeProposalCloseReason
  at: number
  by_user_id: string | null
}
type AgentMergeProposalResponse = {
  id: string
  agent_id: string
  source_branch_id: string
  target_branch_id: string
  source_tip_version_id_at_creation: string
  title: string
  description?: string
  requested_reviewer_user_ids?: string[]
  reviews?: MergeProposalReview[]
  comments?: MergeProposalComment[]
  outcome?: OpenOutcome | MergedOutcome | ClosedOutcome
  created_at: number
  updated_at: number
  author_user_id?: string | null
  access_info?: ResourceAccessInfo | null
}
type PaginatedResultAgentMergeProposalResponse = {
  results: AgentMergeProposalResponse[]
  next_cursor: string | null
  has_more: boolean
}
type BodyUpdateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatch = {
  title?: string | null
  description?: string | null
  requested_reviewer_user_ids?: string[] | null
  close?: boolean
}
type BodyReviewAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPost = {
  state: MergeProposalReviewState
  comment?: string
}
type BodyCommentOnAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPost = {
  body: string
}
type BodyMergeAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePost = {
  archive_source_branch?: boolean
  force?: boolean
}
type IntervalPlacement = 'start' | 'random' | 'rotate'
type RetryPolicy = {
  retry_delay_seconds?: number
  max_short_retries?: number
  max_total_calls?: number
  max_callbacks?: number
  max_redirects?: number
  interval_placement?: IntervalPlacement
  rotate_step_seconds?: number
  max_consecutive_failures_per_number?: number | null
}
type CallingIntervalPolicy = { start: string; end: string }
type CallingPeriod = { weekdays: number[]; intervals: CallingIntervalPolicy[] }
type DateOverride = {
  start_date: string
  end_date: string
  intervals?: CallingIntervalPolicy[]
  name?: string | null
}
type DataCollectionConfig = {
  callback_time?: string | null
  redirect_phone_number?: string | null
  stop?: string | null
  mappings?: { [key: string]: string }
}
type FollowupContextPolicy = {
  call_type?: boolean
  previous_conversation_id?: boolean
  previous_summary?: boolean
  previous_transcript?: boolean
}
type PolicyConfigOutput = {
  timezone?: string
  retry?: RetryPolicy
  calling_periods?: CallingPeriod[]
  date_overrides?: DateOverride[]
  data_collection?: DataCollectionConfig
  followup_context?: FollowupContextPolicy
}
type AgentPolicyOverrideOutput = {
  timezone?: string | null
  retry?: RetryPolicy | null
  calling_periods?: CallingPeriod[] | null
  date_overrides?: DateOverride[] | null
  data_collection?: DataCollectionConfig | null
  followup_context?: FollowupContextPolicy | null
}
type CampaignConfigOutput = {
  policy?: PolicyConfigOutput
  agent_policies?: { [key: string]: AgentPolicyOverrideOutput }
  whatsapp_voice_policy?: AgentPolicyOverrideOutput | null
}
type WorkspaceConfigResponse = { version: number; config: CampaignConfigOutput }
type PolicyConfigInput = {
  timezone?: string
  retry?: RetryPolicy
  calling_periods?: CallingPeriod[]
  date_overrides?: DateOverride[]
  data_collection?: DataCollectionConfig
  followup_context?: FollowupContextPolicy
}
type AgentPolicyOverrideInput = {
  timezone?: string | null
  retry?: RetryPolicy | null
  calling_periods?: CallingPeriod[] | null
  date_overrides?: DateOverride[] | null
  data_collection?: DataCollectionConfig | null
  followup_context?: FollowupContextPolicy | null
}
type CampaignConfigInput = {
  policy?: PolicyConfigInput
  agent_policies?: { [key: string]: AgentPolicyOverrideInput }
  whatsapp_voice_policy?: AgentPolicyOverrideInput | null
}
type ReplaceWorkspaceConfigRequest = {
  expected_version?: number | null
  config: CampaignConfigInput
}
type CampaignStatus =
  | 'draft'
  | 'active'
  | 'paused'
  | 'stopping'
  | 'stopped'
  | 'completed'
  | 'failed'
  | 'attention'
type PhoneVoiceConfigOutput = {
  ringing_timeout_secs?: number
  twilio_call_recording_enabled?: boolean
  twilio_machine_detection?: TwilioMachineDetectionConfig | null
  mode?: 'voice'
}
type PhoneChannelConfigOutput = {
  channel?: 'phone'
  agent_phone_number_id: string
  mode_config?: PhoneVoiceConfigOutput
}
type WhatsAppVoiceConfig = {
  mode?: 'voice'
  whatsapp_call_permission_request_template_name: string
  whatsapp_call_permission_request_template_language_code: string
}
type WhatsAppTemplateComponentButton = { type: string; text?: string | null; url?: string | null }
type WhatsAppTemplateComponent = {
  type: string
  format?: string | null
  text?: string | null
  buttons?: WhatsAppTemplateComponentButton[] | null
}
type WhatsAppTemplate = {
  name: string
  language: string
  parameter_format?: 'POSITIONAL' | 'NAMED'
  components: WhatsAppTemplateComponent[]
  category?: string | null
}
type WhatsAppMessageConfig = { mode?: 'message'; template: WhatsAppTemplate }
type WhatsAppChannelConfig = {
  channel?: 'whatsapp'
  whatsapp_phone_number_id: string
  mode_config: WhatsAppVoiceConfig | WhatsAppMessageConfig
}
type CallingPeriodPolicy = { weekdays: number[]; intervals: CallingIntervalPolicy[] }
type DateOverridePolicy = {
  start_date: string
  end_date: string
  intervals?: CallingIntervalPolicy[]
  name?: string | null
}
type DataCollectionPolicy = {
  callback_time?: string | null
  redirect_phone_number?: string | null
  stop?: string | null
  mappings?: { [key: string]: string }
}
type CampaignPolicySnapshot = {
  timezone: string
  retry: RetryPolicy
  calling_periods: CallingPeriodPolicy[]
  date_overrides?: DateOverridePolicy[]
  data_collection: DataCollectionPolicy
  followup_context: FollowupContextPolicy
}
type CampaignVariant = 'simple' | 'advanced'
type CampaignSource = 'ui' | 'api'
type OutboundChannel = 'phone' | 'whatsapp'
type OutboundMode = 'voice' | 'message'
type RecipientDeliveryCounts = {
  sent?: number
  delivered?: number
  read?: number
  replied?: number
  failed?: number
}
type CampaignSummaryCounts = {
  leads: number
  terminal_leads: number
  open_attention: number
  delivery?: RecipientDeliveryCounts | null
}
type CampaignResponse = {
  campaign_id: string
  call_name: string
  agent_id: string
  channel_config: PhoneChannelConfigOutput | WhatsAppChannelConfig
  status: CampaignStatus
  policy: CampaignPolicySnapshot
  variant: CampaignVariant
  source: CampaignSource | null
  created_at_unix: number
  scheduled_time_unix: number | null
  updated_at_unix: number
  branch_id: string | null
  environment: string | null
  target_concurrency_limit: number | null
  channel: OutboundChannel
  mode: OutboundMode
  counts: CampaignSummaryCounts
  agent_name: string
}
type CampaignPageResponse = {
  campaigns: CampaignResponse[]
  next_cursor: string | null
  has_more: boolean
}
type PauseAllCampaignsResponse = { paused_campaign_ids: string[] }
type StopAllCampaignsResponse = { stopped_campaign_ids: string[]; stopping_campaign_ids: string[] }
type SubmitCampaignRecipient = {
  phone_number?: string | null
  phone_numbers?: string[] | null
  whatsapp_user_id?: string | null
  id?: string | null
  timezone_override?: string | null
  conversation_initiation_client_data?: ConversationInitiationClientDataRequestInput | null
}
type PhoneVoiceConfigInput = {
  ringing_timeout_secs?: number
  twilio_call_recording_enabled?: boolean
  twilio_machine_detection?: TwilioMachineDetectionConfig | null
  mode?: 'voice'
}
type PhoneChannelConfigInput = {
  channel?: 'phone'
  agent_phone_number_id: string
  mode_config?: PhoneVoiceConfigInput
}
type SubmitWhatsAppTemplateRef = { name: string; language: string }
type SubmitWhatsAppMessageConfig = { mode?: 'message'; template: SubmitWhatsAppTemplateRef }
type SubmitWhatsAppChannelConfig = {
  channel?: 'whatsapp'
  whatsapp_phone_number_id: string
  mode_config: WhatsAppVoiceConfig | SubmitWhatsAppMessageConfig
}
type SubmitCampaignRequest = {
  call_name: string
  agent_id: string
  recipients: SubmitCampaignRecipient[]
  scheduled_time_unix?: number | null
  timezone?: string | null
  branch_id?: string | null
  environment?: string | null
  target_concurrency_limit?: number | null
  idempotency_key?: string | null
  policy?: PolicyConfigInput | null
  variant?: CampaignVariant | null
  channel_config: PhoneChannelConfigInput | SubmitWhatsAppChannelConfig
}
type SubmitCampaignResponse = {
  campaign: CampaignResponse
  created: boolean
  within_calling_window: boolean
}
type AddLeadsRequest = { recipients: SubmitCampaignRecipient[] }
type AddLeadsResponse = { campaign: CampaignResponse; added: number }
type TerminalDisposition =
  | 'campaign_ended'
  | 'removed'
  | 'do_not_call'
  | 'completed'
  | 'cancelled'
  | 'suppressed'
  | 'attempt_ceiling_reached'
  | 'callback_ceiling_reached'
  | 'redirect_ceiling_reached'
  | 'permission_not_granted'
  | 'permission_declined'
  | 'permission_request_blocked'
  | 'permission_expired'
  | 'callback_time_invalid'
  | 'redirect_number_invalid'
  | 'couldnt_process'
type FlattenedConfigOverrides = {
  language?: string | null
  first_message?: string | null
  prompt?: string | null
  voice_id?: string | null
}
type LeadDeliveryView = {
  status: BatchCallRecipientStatus
  stage: 'queued' | 'sent' | 'delivered' | 'read' | 'replied' | 'failed'
  sent_at_unix: number | null
  delivered_at_unix: number | null
  read_at_unix: number | null
  replied_at_unix: number | null
  failed_at_unix: number | null
  error_message: string | null
}
type LeadView = {
  lead_id: string
  recipient_id: string | null
  phone_number: string
  phone_numbers?: string[]
  phone_numbers_index: number
  timezone_override?: string | null
  user_id: string
  attempt_count: number
  failure_count: number
  callback_count: number
  redirect_count: number
  do_not_call: boolean
  terminal_disposition: TerminalDisposition | null
  created_at_unix: number | null
  updated_at_unix: number
  dynamic_variables: { [key: string]: unknown }
  overrides: FlattenedConfigOverrides
  delivery?: LeadDeliveryView | null
}
type CampaignLeadsResponse = { leads: LeadView[]; next_cursor: string | null; has_more: boolean }
type LeadsProgress = {
  total: number
  uncalled: number
  leads_needing_attention: number
  active: number
  finished: number
  finished_by_disposition: { [key: string]: number }
}
type ConversationProgress = {
  scheduled: number
  scheduled_by_type: { [key: string]: number }
  awaiting_permission: number
  in_progress: number
  awaiting_analysis: number
}
type CampaignProgressResponse = {
  leads: LeadsProgress
  conversations: ConversationProgress
  next_call_time_unix: number | null
}
type CallStatus = 'queued' | 'submitted' | 'completed' | 'cancelled' | 'attention'
type DecisionDisposition =
  | 'completed'
  | 'retry_queued'
  | 'callback_queued'
  | 'redirect_queued'
  | 'attention'
  | 'cancelled'
  | 'do_not_call'
  | 'suppressed'
  | 'window_suspended'
  | 'attempt_ceiling_reached'
  | 'callback_ceiling_reached'
  | 'redirect_ceiling_reached'
  | 'callback_time_invalid'
  | 'redirect_number_invalid'
  | 'couldnt_process'
  | 'suppressed_do_not_call'
  | 'suppressed_after_stop'
  | 'permission_not_granted'
  | 'permission_declined'
  | 'permission_request_blocked'
  | 'permission_expired'
type CallView = {
  intent_id: string
  lead_id: string
  intent_type: CampaignConversationType
  cold_attempt: number | null
  status: CallStatus
  phone_number: string
  scheduled_time_unix: number
  conversation_id: string | null
  outcome: BatchCallRecipientStatus | null
  call_result: CallResult | null
  outcome_at_unix: number | null
  decision_disposition: DecisionDisposition | null
  collected_dynamic_variables?: { [key: string]: unknown }
  delivery?: LeadDeliveryView | null
}
type CampaignCallsResponse = { calls: CallView[]; next_cursor: string | null; has_more: boolean }
type FollowUpRequestCounts = {
  requested: number
  requested_by_disposition: { [key: string]: number }
  distinct_leads: number
}
type CampaignFollowUpRequestsResponse = {
  callbacks: FollowUpRequestCounts
  redirects: FollowUpRequestCounts
}
type LeadDetailResponse = {
  lead_id: string
  recipient_id: string | null
  phone_number: string
  phone_numbers?: string[]
  phone_numbers_index: number
  timezone_override?: string | null
  user_id: string
  attempt_count: number
  failure_count: number
  callback_count: number
  redirect_count: number
  do_not_call: boolean
  terminal_disposition: TerminalDisposition | null
  created_at_unix: number | null
  updated_at_unix: number
  dynamic_variables: { [key: string]: unknown }
  overrides: FlattenedConfigOverrides
  delivery?: LeadDeliveryView | null
}
type SuppressLeadResponse = { campaign_id: string; lead_id: string; has_calls_in_flight: boolean }
type AttentionStatus = 'open' | 'resolved' | 'retrying'
type AttentionView = {
  attention_id: string
  campaign_id: string
  reason: string
  detail: string
  status: AttentionStatus
  retryable: boolean
  resolution: string | null
  created_at_unix: number
  updated_at_unix: number
}
type AttentionPageResponse = {
  attention: AttentionView[]
  next_cursor: string | null
  has_more: boolean
}
type AttentionResolutionRequest = { resolution: string }
type SpeechEngineSummaryResponse = {
  speech_engine_id: string
  name: string
  voice_id: string
  created_at_unix_secs: number
  updated_at_unix_secs: number
  tags: string[]
  access_info: ResourceAccessInfo
}
type ListSpeechEnginesResponse = {
  speech_engines: SpeechEngineSummaryResponse[]
  next_cursor?: string | null
  has_more: boolean
}
type SpeechEngineConfig = {
  ws_url: string
  request_headers?: { [key: string]: string | ConvAISecretLocator | ConvAIDynamicVariable }
}
type BaseTurnConfig = {
  turn_timeout?: number
  initial_wait_time?: number | null
  silence_end_call_timeout?: number
  mode?: TurnMode
  turn_eagerness?: TurnEagerness
  spelling_patience?: SpellingPatience
  speculative_turn?: boolean
  retranscribe_on_turn_timeout?: boolean
  turn_model?: TurnModel
  interruption_ignore_terms?: string[]
  interruption_ignore_term_languages?: string[]
  merge_with_default_ignore_terms?: boolean
  transcribe_on_disabled_interruptions?: boolean
}
type SpeechEngineAuthConfig = { enable_auth?: boolean }
type SpeechEngineConversationInitiationClientDataConfig = { first_message?: boolean }
type CreateSpeechEngineRequest = {
  name?: string
  speech_engine: SpeechEngineConfig
  asr?: ASRConversationalConfig
  tts?: TTSConversationalConfigInput
  turn?: BaseTurnConfig
  vad?: VADConfig
  conversation?: ConversationConfigInput
  privacy?: PrivacyConfigInput
  call_limits?: AgentCallLimits
  auth?: SpeechEngineAuthConfig
  language?: string
  cascade_timeout_seconds?: number
  tags?: string[]
  overrides?: SpeechEngineConversationInitiationClientDataConfig
}
type AgentMetadataDBModel = {
  created_at_unix_secs: number
  updated_at_unix_secs: number
  created_from?: AgentDefinitionSource
  last_updated_from?: AgentDefinitionSource
}
type SpeechEngineResponse = {
  speech_engine_id: string
  name: string
  speech_engine: SpeechEngineConfig
  asr: ASRConversationalConfig
  tts: TTSConversationalConfigOutput
  turn: BaseTurnConfig
  vad: VADConfig
  conversation: ConversationConfigOutput
  privacy: PrivacyConfigOutput
  call_limits: AgentCallLimits
  auth: SpeechEngineAuthConfig
  language: string
  cascade_timeout_seconds: number
  tags: string[]
  overrides: SpeechEngineConversationInitiationClientDataConfig
  metadata: AgentMetadataDBModel
  access_info?: ResourceAccessInfo | null
}
type UpdateSpeechEngineRequest = {
  name?: string | null
  speech_engine?: SpeechEngineConfig | null
  asr?: ASRConversationalConfig | null
  tts?: TTSConversationalConfigInput | null
  turn?: BaseTurnConfig | null
  vad?: VADConfig | null
  conversation?: ConversationConfigInput | null
  privacy?: PrivacyConfigInput | null
  call_limits?: AgentCallLimits | null
  auth?: SpeechEngineAuthConfig | null
  language?: string | null
  cascade_timeout_seconds?: number | null
  tags?: string[] | null
  overrides?: SpeechEngineConversationInitiationClientDataConfig | null
}
type DuplicateSpeechEngineRequest = { name?: string | null }
type TextContentPart = { type: 'text'; text: string }
type FileInputMimeType =
  | 'image/png'
  | 'image/jpeg'
  | 'image/gif'
  | 'image/webp'
  | 'application/pdf'
  | 'text/plain'
type Base64FileSource = {
  type: 'base64'
  filename: string
  media_type: FileInputMimeType
  data: string
}
type FileIdSource = { type: 'file_id'; file_id: string }
type FileContentPart = { type: 'file'; source: Base64FileSource | FileIdSource }
type UserMessageInputItem = { type: 'user_message'; content: (TextContentPart | FileContentPart)[] }
type ClientToolResultItem = {
  type: 'client_tool_result'
  tool_call_id: string
  result: string
  is_error: boolean
  error_type?:
    | 'user_rejected'
    | 'external_server'
    | 'external_client'
    | 'customer_auth'
    | 'client_timeout'
    | 'unknown'
    | null
  files?: FileContentPart[]
}
type ContextualUpdatePlacement = 'in_place' | 'end'
type ContextualUpdateInputItem = {
  type: 'contextual_update'
  text: string
  context_id: string
  placement?: ContextualUpdatePlacement
}
type SendConversationMessageRequest = {
  input: (UserMessageInputItem | ClientToolResultItem | ContextualUpdateInputItem)[]
  background?: boolean
}
type AgentOutputStatus =
  | 'in_progress'
  | 'completed'
  | 'requires_action'
  | 'failed'
  | 'timed_out'
  | 'interrupted'
type TextOutputItem = {
  type?: 'text'
  role: 'agent'
  id?: string | null
  text: string
  created_at_unix_ms?: number | null
}
type AgentOutputError = { type: string; code: string; message: string }
type ClientToolCallRequiredAction = {
  type?: 'client_tool_call'
  tool_call_id: string
  tool_name: string
  parameters: { [key: string]: unknown }
}
type ConversationTurn = {
  turn_id: string
  status: AgentOutputStatus
  output?: TextOutputItem[]
  error?: AgentOutputError | null
  required_actions?: ClientToolCallRequiredAction[]
  stream_cursor?: string | null
}
type SendConversationMessageStreamRequest = {
  input: (UserMessageInputItem | ClientToolResultItem | ContextualUpdateInputItem)[]
}
type StreamEndedData = {
  status: AgentOutputStatus
  error?: AgentOutputError | null
  required_actions?: ClientToolCallRequiredAction[]
}
type StreamEndedEvent = { type?: 'stream_ended'; stream_ended_event: StreamEndedData }
type AgentChatResponsePartType = 'start' | 'delta' | 'stop'
type AgentChatResponsePartClientEventData = {
  text: string
  type: AgentChatResponsePartType
  event_id: number
  response_id: string
}
type AgentChatResponsePartClientEvent = {
  text_response_part: AgentChatResponsePartClientEventData
  type?: 'agent_chat_response_part'
}
type AgentReasoningResponsePartClientEventData = {
  text: string
  type: AgentChatResponsePartType
  event_id: number
}
type AgentReasoningResponsePartClientEvent = {
  reasoning_response_part: AgentReasoningResponsePartClientEventData
  type?: 'agent_reasoning_response_part'
}
type AgentResponseType = 'text' | 'voice'
type AgentResponseAttachment = { url: string; name: string; mime_type?: string | null }
type AgentResponseClientEventData = {
  agent_response: string
  event_id: number
  response_id: string
  in_response_to_ids?: string[]
  response_type?: AgentResponseType
  attachments?: AgentResponseAttachment[]
}
type AgentResponseClientEvent = {
  agent_response_event: AgentResponseClientEventData
  type?: 'agent_response'
}
type AgentToolRequestClientEventData = {
  tool_name: string
  tool_call_id: string
  tool_type: string
  event_id: number
  expects_response: boolean
  disable_interruptions: boolean
  response_timeout_secs: number
  execution_mode: string
}
type AgentToolRequestStreamedEvent = {
  agent_tool_request: AgentToolRequestClientEventData
  type?: 'agent_tool_request'
}
type AgentToolResponseStatus = 'success' | 'error' | 'blocked' | 'skipped'
type AgentToolResponseClientEventData = {
  tool_name: string
  tool_call_id: string
  tool_type: string
  is_error: boolean
  is_blocked?: boolean
  event_id: number
  is_called: boolean
  status: AgentToolResponseStatus
}
type AgentToolResponseStreamedEvent = {
  agent_tool_response: AgentToolResponseClientEventData
  type?: 'agent_tool_response'
}
type ClientToolCallClientEventData = {
  tool_name: string
  tool_call_id: string
  parameters: { [key: string]: unknown }
  event_id: number
  expects_response: boolean
}
type ClientToolCallEvent = {
  type?: 'client_tool_call'
  client_tool_call: ClientToolCallClientEventData
}
type ContextUsageClientEventData = {
  event_id: number
  model: string
  context_tokens: number
  context_limit_tokens: number
}
type ContextUsageClientEvent = {
  context_usage_event: ContextUsageClientEventData
  type?: 'context_usage'
}
type MCPToolCallClientEventLoadingData = {
  service_id: string
  tool_call_id: string
  tool_name: string
  tool_description?: string | null
  parameters: { [key: string]: unknown }
  timestamp?: string
  state: 'loading'
}
type MCPToolCallClientEventAwaitingApprovalData = {
  service_id: string
  tool_call_id: string
  tool_name: string
  tool_description?: string | null
  parameters: { [key: string]: unknown }
  timestamp?: string
  state: 'awaiting_approval'
  approval_timeout_secs?: number
}
type MCPToolCallClientEventSuccessData = {
  service_id: string
  tool_call_id: string
  tool_name: string
  tool_description?: string | null
  parameters: { [key: string]: unknown }
  timestamp?: string
  state: 'success'
  result: { [key: string]: unknown }[]
}
type MCPToolCallClientEventFailureData = {
  service_id: string
  tool_call_id: string
  tool_name: string
  tool_description?: string | null
  parameters: { [key: string]: unknown }
  timestamp?: string
  state: 'failure'
  error_message: string
}
type MCPToolCallClientEvent = {
  mcp_tool_call:
    | MCPToolCallClientEventLoadingData
    | MCPToolCallClientEventAwaitingApprovalData
    | MCPToolCallClientEventSuccessData
    | MCPToolCallClientEventFailureData
  type?: 'mcp_tool_call'
}
type AgentToolResponseFullPayloadClientEventData = {
  tool_name: string
  tool_call_id: string
  tool_type: string
  is_error: boolean
  is_blocked?: boolean
  event_id: number
  is_called: boolean
  full_tool_result: string
  truncated?: boolean
  status: AgentToolResponseStatus
}
type AgentToolResponseFullPayloadStreamedEvent = {
  agent_tool_response_full_payload: AgentToolResponseFullPayloadClientEventData
  type?: 'agent_tool_response_full_payload'
}
type AgentResponseMetadataClientEventData = {
  metadata: { [key: string]: unknown }
  event_id: number
}
type AgentResponseMetadataStreamedEvent = {
  agent_response_metadata_event: AgentResponseMetadataClientEventData
  type?: 'agent_response_metadata'
}
type StreamEnvelope = {
  conversation_id: string
  turn_id: string
  created_at_unix_ms: number
  event:
    | StreamEndedEvent
    | AgentChatResponsePartClientEvent
    | AgentReasoningResponsePartClientEvent
    | AgentResponseClientEvent
    | AgentToolRequestStreamedEvent
    | AgentToolResponseStreamedEvent
    | ClientToolCallEvent
    | ContextUsageClientEvent
    | MCPToolCallClientEvent
    | AgentToolResponseFullPayloadStreamedEvent
    | AgentResponseMetadataStreamedEvent
}
type StopConversationTurnRequest = { turn_id?: string | null }
type ProcedureVisibilityInput = { expression: ASTNodeInput }
type CreateProcedureRequestModel = {
  name?: string
  content?: string
  type?: ProcedureType
  trigger?: string | null
  folder_parent_id?: string | null
  visibility?: ProcedureVisibilityInput | null
}
type CreateProcedureResponseModel = { procedure_id: string }
type ProcedureListItemResponseModel = {
  procedure_id: string
  version_id?: string | null
  name?: string
  type: ProcedureType
  trigger?: string
  referenced_tool_ids?: string[]
  referenced_kb_ids?: string[]
  referenced_procedure_ids?: string[]
  referenced_dynamic_variables?: string[]
  written_dynamic_variables?: string[]
  folder_parent_id?: string | null
  visibility?: ProcedureVisibilityOutput | null
  has_draft: boolean
}
type ListProceduresResponseModel = { procedures: ProcedureListItemResponseModel[] }
type CompileProceduresResponseModel = { workflow: AgentWorkflowResponseModel }
type ProcedureValidationError = { path: string; message: string }
type CompileProceduresValidationErrorResponseModel = {
  errors: { [key: string]: ProcedureValidationError[] }
}
type ProcedureAtVersionResponseModel = {
  procedure_id: string
  version_id?: string | null
  name: string
  content: string
  type: ProcedureType
  trigger?: string
  folder_parent_id?: string | null
  visibility?: ProcedureVisibilityOutput | null
}
type ProcedureDraftResponseModel = {
  procedure_id: string
  name: string
  content: string
  type: ProcedureType
  trigger?: string
  folder_parent_id?: string | null
  visibility?: ProcedureVisibilityOutput | null
}
type UpdateProcedureDraftRequestModel = {
  name: string
  content: string
  type: ProcedureType
  trigger?: string | null
}
type UpdateProcedureVisibilityRequestModel = { visibility: ProcedureVisibilityInput | null }
type RunConversationEvaluationsRequest = {
  evaluation_id: string
  scope?: AnalysisScope
  evaluated_agent_id?: string | null
  evaluated_branch_id?: string | null
}
type EraseUserMemoryRequestModel = { user_id: string; opt_out?: boolean | null }
type EraseUserMemoryResponseModel = { erased_at_unix_secs: number; opted_out: boolean }
type ExportUserMemoryRequestModel = { user_id: string }
type RenderedUserMemoryFact = {
  id: string
  attribute: string
  text: string
  valid_from?: string | null
  valid_to?: string | null
  learned_at_unix_secs: number
  invalidated_at_unix_secs?: number | null
  reference_count: number
  last_seen_conversation_id: string
}
type RenderedUserMemoryEntity = {
  id: string
  name: string
  type: string
  is_user: boolean
  relations: RenderedUserMemoryFact[]
  facts: RenderedUserMemoryFact[]
  events: RenderedUserMemoryFact[]
}
type ExportUserMemoryResponseModel = {
  agent_id: string
  user_id: string
  exported_at_unix_secs: number
  entities: RenderedUserMemoryEntity[]
}
type FindAgentsUserByIdentityRequestModel = { namespace?: string; value: string }
type FindAgentsUserByIdentityResponseModel = { user_id: string; identity_id: string }
type EnvironmentVariableSecretValue = { secret_id: string }
type EnvironmentVariableAuthConnectionValue = { auth_connection_id: string }
type EnvironmentVariableResponse = {
  label: string
  created_at_unix_secs: number
  updated_at_unix_secs: number
  created_by_user_id?: string | null
  type: 'string' | 'secret' | 'auth_connection'
  id: string
  workspace_id: string
  values:
    | { [key: string]: string }
    | { [key: string]: EnvironmentVariableSecretValue }
    | { [key: string]: EnvironmentVariableAuthConnectionValue }
}
type EnvironmentVariablesListResponse = {
  environment_variables: EnvironmentVariableResponse[]
  next_cursor?: string | null
  has_more: boolean
}
type CreateStringEnvironmentVariableRequest = {
  type: 'string'
  label: string
  values: { [key: string]: string }
}
type EnvironmentVariableSecretValueRequest = { secret_id: string }
type CreateSecretEnvironmentVariableRequest = {
  type: 'secret'
  label: string
  values: { [key: string]: EnvironmentVariableSecretValueRequest }
}
type EnvironmentVariableAuthConnectionValueRequest = { auth_connection_id: string }
type CreateAuthConnectionEnvironmentVariableRequest = {
  type: 'auth_connection'
  label: string
  values: { [key: string]: EnvironmentVariableAuthConnectionValueRequest }
}
type UpdateEnvironmentVariableRequest = {
  values: {
    [key: string]:
      | string
      | EnvironmentVariableSecretValueRequest
      | EnvironmentVariableAuthConnectionValueRequest
      | null
  }
}
type EnvironmentResponse = {
  name: string
  updated_at_unix_secs?: number | null
  created_by_user_id?: string | null
}
type EnvironmentsListResponse = { environments: EnvironmentResponse[] }
type CreateEnvironmentRequest = { name: string }
type TicketRequesterResponse = {
  id: string
  first_name: string | null
  last_name: string | null
  full_name: string | null
  email: string | null
}
type PaginatedResultTicketRequesterResponse = {
  results: TicketRequesterResponse[]
  next_cursor: string | null
  has_more: boolean
}
type SyncSlackRequestersRequest = { integration_connection_id: string }
type SyncSlackRequestersResponse = {
  created_count: number
  existing_count: number
  skipped_count: number
}
type CreateTicketTagRequest = { name: string }
type TicketTagResponse = { id: string; name: string; archived: boolean }
type PaginatedResultTicketTagResponse = {
  results: TicketTagResponse[]
  next_cursor: string | null
  has_more: boolean
}
type UpdateTicketTagRequest = { name?: string | null; archived?: boolean | null }
type SLAMetric = 'first_response' | 'resolution' | 'next_response'
type TicketPriority = 'low' | 'medium' | 'high' | 'urgent'
type TicketSLAPolicyTargetInput = {
  metric: SLAMetric
  priority?: TicketPriority | null
  duration_secs: number
}
type CreateTicketSLAPolicyRequest = {
  name: string
  description?: string | null
  targets: TicketSLAPolicyTargetInput[]
}
type TicketSLAPolicyTargetOutput = {
  metric: SLAMetric
  priority: TicketPriority | null
  duration_secs: number
}
type TicketSLAPolicyResponse = {
  id: string
  name: string
  description: string | null
  targets: TicketSLAPolicyTargetOutput[]
  archived: boolean
  created_at_unix_secs: number
  updated_at_unix_secs: number
}
type PaginatedResultTicketSLAPolicyResponse = {
  results: TicketSLAPolicyResponse[]
  next_cursor: string | null
  has_more: boolean
}
type UpdateTicketSLAPolicyRequest = {
  name?: string | null
  description?: string | null
  targets?: TicketSLAPolicyTargetInput[] | null
  archived?: boolean | null
}
type TicketRequesterByUserIdRequest = { type?: 'user_id'; value: string }
type TicketRequesterByEmailRequest = { type?: 'email'; value: string; full_name?: string | null }
type TicketRequesterBySlackRequest = {
  type?: 'slack'
  team_id: string
  user_id: string
  full_name?: string | null
}
type TicketRequesterAuthorRequest = { type?: 'requester' }
type TicketHumanAgentAuthorRequest = { type?: 'human_agent' }
type TicketAIAgentAssigneeRequest = { type?: 'ai_agent'; id: string }
type TicketHumanAgentAssigneeRequest = { type?: 'human_agent'; id: string }
type TicketSubscriberRequest = { type?: 'human_agent'; id: string }
type CreateTicketRequest = {
  requester:
    | TicketRequesterByUserIdRequest
    | TicketRequesterByEmailRequest
    | TicketRequesterBySlackRequest
  author: TicketRequesterAuthorRequest | TicketHumanAgentAuthorRequest
  subject: string
  description?: string | null
  priority?: TicketPriority | null
  deadline_at_unix_secs?: number | null
  tag_ids?: string[]
  assignee?: (TicketAIAgentAssigneeRequest | TicketHumanAgentAssigneeRequest) | null
  secondary_assignee?: (TicketAIAgentAssigneeRequest | TicketHumanAgentAssigneeRequest) | null
  subscribers?: TicketSubscriberRequest[]
}
type TicketStatus = 'open' | 'pending' | 'waiting' | 'resolved'
type TicketAIAgentAssigneeResponse = { type: 'ai_agent'; id: string; name: string | null }
type TicketHumanAgentAssigneeResponse = {
  type: 'human_agent'
  id: string
  name: string | null
  email: string | null
}
type TicketSubscriberResponse = {
  type: 'human_agent'
  id: string
  name: string | null
  email: string | null
}
type TicketSLASummaryResponse = {
  metric: SLAMetric
  duration_secs: number
  started_at_unix_secs: number
  due_at_unix_secs: number
}
type TicketEventVisibility = 'public' | 'internal'
type TicketEventRequesterAuthorResponse = {
  id: string
  first_name: string | null
  last_name: string | null
  full_name: string | null
  email: string | null
  type: 'requester'
}
type TicketEventAIAgentAuthorResponse = { type: 'ai_agent'; id: string; name: string | null }
type TicketEventHumanAgentAuthorResponse = {
  type: 'human_agent'
  id: string
  name: string | null
  email: string | null
}
type TicketMessageEventResponse = {
  id: string
  visibility: TicketEventVisibility
  author:
    | TicketEventRequesterAuthorResponse
    | TicketEventAIAgentAuthorResponse
    | TicketEventHumanAgentAuthorResponse
  created_at_unix_secs: number
  type: 'message'
  body: string
}
type TicketCreatedEventResponse = {
  id: string
  visibility: TicketEventVisibility
  author:
    | TicketEventRequesterAuthorResponse
    | TicketEventAIAgentAuthorResponse
    | TicketEventHumanAgentAuthorResponse
  created_at_unix_secs: number
  type: 'ticket_created'
  priority: TicketPriority | null
}
type TicketDeletedEventResponse = {
  id: string
  visibility: TicketEventVisibility
  author:
    | TicketEventRequesterAuthorResponse
    | TicketEventAIAgentAuthorResponse
    | TicketEventHumanAgentAuthorResponse
  created_at_unix_secs: number
  type: 'ticket_deleted'
}
type TicketAssigneeChangedEventResponse = {
  id: string
  visibility: TicketEventVisibility
  author:
    | TicketEventRequesterAuthorResponse
    | TicketEventAIAgentAuthorResponse
    | TicketEventHumanAgentAuthorResponse
  created_at_unix_secs: number
  type: 'assignee_changed'
  before: (TicketAIAgentAssigneeResponse | TicketHumanAgentAssigneeResponse) | null
  after: (TicketAIAgentAssigneeResponse | TicketHumanAgentAssigneeResponse) | null
}
type TicketSecondaryAssigneeChangedEventResponse = {
  id: string
  visibility: TicketEventVisibility
  author:
    | TicketEventRequesterAuthorResponse
    | TicketEventAIAgentAuthorResponse
    | TicketEventHumanAgentAuthorResponse
  created_at_unix_secs: number
  type: 'secondary_assignee_changed'
  before: (TicketAIAgentAssigneeResponse | TicketHumanAgentAssigneeResponse) | null
  after: (TicketAIAgentAssigneeResponse | TicketHumanAgentAssigneeResponse) | null
}
type TicketSubscribersChangedEventResponse = {
  id: string
  visibility: TicketEventVisibility
  author:
    | TicketEventRequesterAuthorResponse
    | TicketEventAIAgentAuthorResponse
    | TicketEventHumanAgentAuthorResponse
  created_at_unix_secs: number
  type: 'subscribers_changed'
  before: TicketSubscriberResponse[]
  after: TicketSubscriberResponse[]
}
type TicketSubjectChangedEventResponse = {
  id: string
  visibility: TicketEventVisibility
  author:
    | TicketEventRequesterAuthorResponse
    | TicketEventAIAgentAuthorResponse
    | TicketEventHumanAgentAuthorResponse
  created_at_unix_secs: number
  type: 'subject_changed'
  before: string
  after: string
}
type TicketPriorityChangedEventResponse = {
  id: string
  visibility: TicketEventVisibility
  author:
    | TicketEventRequesterAuthorResponse
    | TicketEventAIAgentAuthorResponse
    | TicketEventHumanAgentAuthorResponse
  created_at_unix_secs: number
  type: 'priority_changed'
  before: TicketPriority | null
  after: TicketPriority | null
}
type TicketStatusChangedEventResponse = {
  id: string
  visibility: TicketEventVisibility
  author:
    | TicketEventRequesterAuthorResponse
    | TicketEventAIAgentAuthorResponse
    | TicketEventHumanAgentAuthorResponse
  created_at_unix_secs: number
  type: 'status_changed'
  before: TicketStatus
  after: TicketStatus
}
type TicketDeadlineChangedEventResponse = {
  id: string
  visibility: TicketEventVisibility
  author:
    | TicketEventRequesterAuthorResponse
    | TicketEventAIAgentAuthorResponse
    | TicketEventHumanAgentAuthorResponse
  created_at_unix_secs: number
  type: 'deadline_changed'
  before: number | null
  after: number | null
}
type TicketTagIdsChangedEventResponse = {
  id: string
  visibility: TicketEventVisibility
  author:
    | TicketEventRequesterAuthorResponse
    | TicketEventAIAgentAuthorResponse
    | TicketEventHumanAgentAuthorResponse
  created_at_unix_secs: number
  type: 'tag_ids_changed'
  before: string[]
  after: string[]
}
type GetTicketResponse = {
  id: string
  subject: string
  description: string | null
  status: TicketStatus
  priority: TicketPriority | null
  requester: TicketRequesterResponse
  tag_ids: string[]
  assignee: (TicketAIAgentAssigneeResponse | TicketHumanAgentAssigneeResponse) | null
  secondary_assignee: (TicketAIAgentAssigneeResponse | TicketHumanAgentAssigneeResponse) | null
  subscribers: TicketSubscriberResponse[]
  sla: TicketSLASummaryResponse | null
  deadline_at_unix_secs: number | null
  created_at_unix_secs: number
  updated_at_unix_secs: number
  events: (
    | TicketMessageEventResponse
    | TicketCreatedEventResponse
    | TicketDeletedEventResponse
    | TicketAssigneeChangedEventResponse
    | TicketSecondaryAssigneeChangedEventResponse
    | TicketSubscribersChangedEventResponse
    | TicketSubjectChangedEventResponse
    | TicketPriorityChangedEventResponse
    | TicketStatusChangedEventResponse
    | TicketDeadlineChangedEventResponse
    | TicketTagIdsChangedEventResponse
  )[]
}
type TicketSLAStatus = 'overdue' | 'on_track'
type TicketDeadlineStatus = 'overdue' | 'on_track'
type TicketSortBy = 'updated_at'
type TicketListItemResponse = {
  id: string
  subject: string
  status: TicketStatus
  priority: TicketPriority | null
  requester: TicketRequesterResponse
  assignee: (TicketAIAgentAssigneeResponse | TicketHumanAgentAssigneeResponse) | null
  secondary_assignee: (TicketAIAgentAssigneeResponse | TicketHumanAgentAssigneeResponse) | null
  subscribers: TicketSubscriberResponse[]
  tag_ids: string[]
  sla: TicketSLASummaryResponse | null
  deadline_at_unix_secs: number | null
  created_at_unix_secs: number
  updated_at_unix_secs: number
}
type PaginatedResultTicketListItemResponse = {
  results: TicketListItemResponse[]
  next_cursor: string | null
  has_more: boolean
}
type CreateTicketMessageRequest = {
  author: TicketRequesterAuthorRequest | TicketHumanAgentAuthorRequest
  body: string
  visibility: TicketEventVisibility
  status?: TicketStatus | null
}
type CreateTicketMessageResponse = { ticket_id: string; event: TicketMessageEventResponse }
type UpdateTicketRequest = {
  subject?: string | null
  status?: TicketStatus | null
  priority?: TicketPriority | null
  deadline_at_unix_secs?: number | null
  tag_ids?: string[] | null
  assignee?: (TicketAIAgentAssigneeRequest | TicketHumanAgentAssigneeRequest) | null
  secondary_assignee?: (TicketAIAgentAssigneeRequest | TicketHumanAgentAssigneeRequest) | null
  subscribers?: TicketSubscriberRequest[] | null
}
type RealtimeConversationGroupSharingSummary = {
  people_count: number
  shared_with_everyone?: boolean
  everyone_role?: 'admin' | 'editor' | 'commenter' | 'viewer' | null
}
type RealtimeConversationGroupResponseModel = {
  id: string
  title: string
  description: string | null
  access_info: ResourceAccessInfo
  sharing: RealtimeConversationGroupSharingSummary
  created_at_unix_secs: number
}
type RealtimeConversationGroupsResponseModel = {
  conversation_groups: RealtimeConversationGroupResponseModel[]
  next_cursor?: string | null
  has_more?: boolean
}
type CreateRealtimeConversationGroupRequestModel = { title: string; description?: string | null }
type UpdateRealtimeConversationGroupRequestModel = {
  title?: string | null
  description?: string | null
}
type SetConversationGroupRequestModel = { conversation_group_id: string }
type RealtimeModel = 'eleven_realtime_v1_mini' | 'eleven_realtime_v1_max'
type AudioFormat = 'audio/pcm' | 'audio/pcmu'
type OpenAIAudioInputFormat = { type?: AudioFormat; rate?: number }
type OpenAIAudioInputTranscription = { language?: string | null }
type TurnDetectionType = 'semantic_vad' | 'server_vad'
type Eagerness = 'low' | 'medium' | 'high'
type OpenAITurnDetection = {
  type?: TurnDetectionType
  eagerness?: Eagerness
  create_response?: boolean
  interrupt_response?: boolean
  threshold?: number | null
  prefix_padding_ms?: number | null
  silence_duration_ms?: number | null
  turn_timeout?: number
}
type AudioInputPacing = 'realtime' | 'bursty'
type OpenAIAudioInputConfigInput = {
  format?: OpenAIAudioInputFormat
  transcription?: OpenAIAudioInputTranscription | null
  turn_detection?: OpenAITurnDetection | null
  pacing?: AudioInputPacing
}
type OpenAIAudioOutputFormat = { type?: AudioFormat }
type OpenAIAudioOutputConfigInput = { format?: OpenAIAudioOutputFormat; voice?: string }
type OpenAIAudioConfigInput = {
  input?: OpenAIAudioInputConfigInput
  output?: OpenAIAudioOutputConfigInput
}
type OpenAIFunctionTool = {
  type?: 'function'
  name: string
  description?: string
  parameters?: { [key: string]: unknown }
}
type OpenAIMCPTool = {
  type?: 'mcp'
  server_label: string
  server_url: string
  authorization?: string | null
  allowed_tools?: string[] | null
  require_approval?: 'never' | 'always'
}
type OpenAIToolChoiceFunctionInner = { name: string }
type OpenAIToolChoiceFunction = { type?: 'function'; function: OpenAIToolChoiceFunctionInner }
type OpenAITracingConfiguration = {
  group_id?: string | null
  workflow_name?: string | null
  metadata?: { [key: string]: unknown } | null
}
type OpenAISessionConfigInput = {
  type?: 'realtime'
  model?: RealtimeModel
  instructions?: string
  output_modalities?: string[]
  audio?: OpenAIAudioConfigInput
  tools?: (OpenAIFunctionTool | OpenAIMCPTool)[]
  tool_choice?: string | OpenAIToolChoiceFunction
  temperature?: number
  max_response_output_tokens?: number | 'inf'
  max_duration_seconds?: number
  turn_detection?: OpenAITurnDetection | string | null
  tracing?: ('auto' | OpenAITracingConfiguration) | null
  include?: string[] | null
  parallel_tool_calls?: boolean | null
  reasoning?: { [key: string]: unknown } | null
  truncation?: string | { [key: string]: unknown } | null
  prompt?: { [key: string]: unknown } | null
}
type ExpiresAfter = { anchor?: 'created_at'; seconds: number }
type CreateClientSecretRequest = {
  session?: OpenAISessionConfigInput | null
  expires_after?: ExpiresAfter | null
}
type OpenAIAudioInputConfigOutput = {
  format?: OpenAIAudioInputFormat
  transcription?: OpenAIAudioInputTranscription | null
  turn_detection?: OpenAITurnDetection | null
  pacing?: AudioInputPacing
}
type OpenAIAudioOutputConfigOutput = { format?: OpenAIAudioOutputFormat; voice?: string }
type OpenAIAudioConfigOutput = {
  input?: OpenAIAudioInputConfigOutput
  output?: OpenAIAudioOutputConfigOutput
}
type OpenAISessionConfigOutput = {
  type?: 'realtime'
  model?: RealtimeModel
  instructions?: string
  output_modalities?: string[]
  audio?: OpenAIAudioConfigOutput
  tools?: (OpenAIFunctionTool | OpenAIMCPTool)[]
  tool_choice?: string | OpenAIToolChoiceFunction
  temperature?: number
  max_response_output_tokens?: number | 'inf'
  max_duration_seconds?: number
  tracing?: ('auto' | OpenAITracingConfiguration) | null
}
type ClientSecretResponse = {
  value: string
  expires_at: number
  session?: OpenAISessionConfigOutput | null
}
type TimeRange = { start_ms: number; end_ms: number }
type SectionSource = { song_id: string; range: TimeRange; negative_ranges?: TimeRange[] }
type SongSection = {
  section_name: string
  positive_local_styles: string[]
  negative_local_styles: string[]
  duration_ms: number
  lines: string[]
  source_from?: SectionSource | null
}
type MusicPrompt = {
  positive_global_styles: string[]
  negative_global_styles: string[]
  sections: SongSection[]
}
type AudioRefChunk = { song_id: string; range: TimeRange }
type ConditionStrength = 'low' | 'medium' | 'high' | 'xhigh'
type GenerationChunkInput = {
  text: string
  duration_ms: number
  positive_styles: string[]
  negative_styles?: string[]
  context_adherence?: 'low' | 'medium' | 'high'
  conditioning_ref?: AudioRefChunk | null
  condition_strength?: ConditionStrength | null
}
type CompositionPlan = { chunks: (GenerationChunkInput | AudioRefChunk)[] }
type BodyGenerateCompositionPlanV1MusicPlanPost = {
  prompt: string
  music_length_ms?: number | null
  source_composition_plan?: MusicPrompt | CompositionPlan | null
  model_id?: MusicModelID
}
type MusicGenerationMode = 'track' | 'loop' | 'ambience' | 'video_to_music'
type BodyComposeMusicV1MusicPost = {
  prompt?: string | null
  generation_mode?: MusicGenerationMode | null
  music_prompt?: MusicPrompt | null
  lyrics_text?: string | null
  composition_plan?: (MusicPrompt | CompositionPlan) | null
  music_length_ms?: number | null
  model_id?: MusicModelID
  seed?: number | null
  force_instrumental?: boolean
  finetune_id?: string | null
  finetune_strength?: number
  use_phonetic_names?: boolean
  respect_sections_durations?: boolean
  store_for_inpainting?: boolean
  sign_with_c2pa?: boolean
}
type BodyComposeMusicWithADetailedResponseV1MusicDetailedPost = {
  prompt?: string | null
  generation_mode?: MusicGenerationMode | null
  music_prompt?: MusicPrompt | null
  lyrics_text?: string | null
  composition_plan?: (MusicPrompt | CompositionPlan) | null
  music_length_ms?: number | null
  model_id?: MusicModelID
  seed?: number | null
  force_instrumental?: boolean
  finetune_id?: string | null
  finetune_strength?: number
  use_phonetic_names?: boolean
  respect_sections_durations?: boolean
  store_for_inpainting?: boolean
  with_timestamps?: boolean
  with_waveform_visual?: boolean
  sign_with_c2pa?: boolean
  model_style_prefix?: 'music' | 'sfx'
}
type BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPost = {
  prompt?: string | null
  generation_mode?: MusicGenerationMode | null
  music_prompt?: MusicPrompt | null
  lyrics_text?: string | null
  composition_plan?: (MusicPrompt | CompositionPlan) | null
  music_length_ms?: number | null
  model_id?: MusicModelID
  seed?: number | null
  force_instrumental?: boolean
  finetune_id?: string | null
  finetune_strength?: number
  use_phonetic_names?: boolean
  store_for_inpainting?: boolean
  with_timestamps?: boolean
  with_waveform_visual?: boolean
}
type BodyStreamComposedMusicV1MusicStreamPost = {
  prompt?: string | null
  generation_mode?: MusicGenerationMode | null
  music_prompt?: MusicPrompt | null
  lyrics_text?: string | null
  composition_plan?: (MusicPrompt | CompositionPlan) | null
  music_length_ms?: number | null
  model_id?: MusicModelID
  seed?: number | null
  force_instrumental?: boolean
  finetune_id?: string | null
  finetune_strength?: number
  use_phonetic_names?: boolean
  store_for_inpainting?: boolean
}
type BodyUploadMusicV1MusicUploadPost = {
  file: File
  extract_composition_plan?: boolean | MusicModelID
  with_timestamps?: boolean
  with_waveform_visual?: boolean
}
type WordTimestamp = { word: string; start_ms: number; end_ms: number }
type MusicUploadResponse = {
  song_id: string
  composition_plan?: MusicPrompt | CompositionPlan | null
  words_timestamps?: WordTimestamp[] | null
  waveform_visual?: number[] | null
}
type BodyStemSeparationV1MusicStemSeparationPost = {
  file: File
  stem_variation_id?: 'two_stems_v1' | 'six_stems_v1'
  sign_with_c2pa?: boolean
}
type FinetuneVisibility = 'private' | 'workspace' | 'public'
type FinetuneCreatedBy = 'self' | 'workspace' | 'elevenlabs'
type MusicFinetuneStatus = 'pending' | 'in_progress' | 'completed' | 'failed' | 'blocked'
type MusicFinetuneFailureReason =
  | 'audio_processing_failed'
  | 'copyright_violation'
  | 'training_failed'
type MusicFinetuneResponseModel = {
  id: string
  name: string
  tags: string[]
  primary_genre?: string | null
  model_id: string
  created_at: string
  visibility: FinetuneVisibility
  created_by: FinetuneCreatedBy
  status: MusicFinetuneStatus
  training_progress: number
  failure_reason?: MusicFinetuneFailureReason | null
}
type MusicFinetunePageResponseModel = {
  finetunes: MusicFinetuneResponseModel[]
  next_cursor: string | null
  has_more: boolean
}
type BodyCreateMusicFinetuneV1MusicFinetunesPost = {
  name: string
  primary_genre: string
  files?: File[]
  tags?: string[]
  visibility?: 'private' | 'workspace' | null
  model_id?: MusicModelID
}
type UpdateMusicFinetuneRequestModel = {
  name?: string | null
  tags?: string[] | null
  primary_genre?: string | null
  visibility?: 'private' | 'workspace' | null
}
type CreateOrderRequest = { sandbox?: boolean }
type OrderId = string
type CreateOrderResponse = { order_id: OrderId; sandbox?: boolean }
type OrderState =
  | 'open'
  | 'submitted'
  | 'paid'
  | 'accepted'
  | 'rejected'
  | 'done'
  | 'cancelling'
  | 'cancelled'
  | 'expired'
  | 'merged'
type OrderSummary = {
  order_id: OrderId
  name: string
  state: OrderState
  total_amount_usd?: number | null
  sandbox?: boolean
  submitted_at?: string | null
  updated_at?: string | null
  cancel_reason?: string | null
}
type ListOrdersResponse = { orders: OrderSummary[] }
type ItemId = string
type MediaId = string
type DubOrderItemRequest = {
  kind?: 'dub'
  media_id: MediaId
  source_language: string
  destination_languages: string[]
  include_captions: boolean
  include_source_captions: boolean
  instructions?: string | null
  captions_sdh?: boolean | null
}
type CueOptionsRequest = {
  min_duration_ms?: number
  max_duration_ms?: number
  max_lines_per_cue?: number
  max_chars_per_line?: number
  max_chars_per_s?: number | null
  min_gap_between_cues_frames?: number | null
}
type SubtitleOrderItemRequest = {
  kind?: 'subtitles'
  media_ids: MediaId[]
  source_language: string
  destination_languages: string[]
  cue_options?: CueOptionsRequest
  sdh?: boolean
  instructions?: string | null
}
type TranscriptionOrderItemRequest = {
  kind?: 'transcription'
  media_ids: MediaId[]
  source_language: string
  verbatim?: boolean
  instructions?: string | null
}
type OrderItemRequestOutput =
  | DubOrderItemRequest
  | SubtitleOrderItemRequest
  | TranscriptionOrderItemRequest
type QuoteInfo = { amount_usd: number }
type OrderItemInfo = { item_id: ItemId; item: OrderItemRequestOutput; quote?: QuoteInfo | null }
type OrderResponse = {
  order_id: OrderId
  name: string
  state: OrderState
  items: OrderItemInfo[]
  total_amount_usd?: number | null
  sandbox?: boolean
  created_at: string
  submitted_at?: string | null
  paid_at?: string | null
  accepted_at?: string | null
  completed_at?: string | null
  cancel_reason?: string | null
}
type UpdateOrderRequest = { name: string }
type BodyUpdateOrderV1ProductionsOrdersOrderIdPatch = { request: UpdateOrderRequest }
type UpdateOrderResponse = { name: string }
type BodyRegisterMediaV1ProductionsOrdersOrderIdMediaPost = {
  declared_language: string
  media?: File | null
  media_url?: string | null
  media_url_filename?: string | null
  media_url_content_type?: string | null
}
type RegisterMediaResponse = { media_id: MediaId }
type OrderMediaResponse = {
  media_id: MediaId
  name: string
  content_type: string
  language?: string | null
  signed_url: string
}
type OrderItemRequestInput =
  | DubOrderItemRequest
  | SubtitleOrderItemRequest
  | TranscriptionOrderItemRequest
type UpsertOrderItemRequest = { item: OrderItemRequestInput; item_id?: ItemId | null }
type BodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPost = { request: UpsertOrderItemRequest }
type UpsertOrderItemResponse = { item_id: ItemId; quote?: QuoteInfo | null }
type RemoveOrderItemResponse = { success: boolean }
type SubmitOrderResponse = { order_id: OrderId; state: OrderState; submitted_at: string }
type DeliverableInfo = { signed_url: string; content_type: string; name: string; version?: number }
type OrderDeliverablesResponse = { deliverables: DeliverableInfo[] }
type OrderItemKind = 'dub' | 'subtitles' | 'transcription'
type LanguageInfo = { code: string; label: string }
type LanguagePairInfo = { source_language: LanguageInfo; destination_languages: LanguageInfo[] }
type PairedLanguagesResponse = { kind?: 'pair'; language_pairs: LanguagePairInfo[] }
type SingleLanguagesResponse = { kind?: 'single'; languages: LanguageInfo[] }
type LanguagesResponse = PairedLanguagesResponse | SingleLanguagesResponse
type BodyCreatePVCVoiceV1VoicesPvcPost = {
  name: string
  language: string
  description?: string | null
  labels?: { [key: string]: string } | null
}
type BodyEditPVCVoiceV1VoicesPvcVoiceIdPost = {
  name?: string
  language?: string
  description?: string | null
  labels?: { [key: string]: string } | null
}
type BodyAddSamplesToPVCVoiceV1VoicesPvcVoiceIdSamplesPost = {
  files: File[]
  remove_background_noise?: boolean
}
type BodyUpdatePVCVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPost = {
  remove_background_noise?: boolean
  selected_speaker_ids?: string[] | null
  trim_start_time?: number | null
  trim_end_time?: number | null
  file_name?: string | null
}
type DeleteVoiceSampleResponseModel = { status: string }
type VoiceSamplePreviewResponseModel = {
  audio_base_64: string
  voice_id: string
  sample_id: string
  media_type: string
  duration_secs?: number | null
}
type VoiceSampleVisualWaveformResponseModel = { sample_id: string; visual_waveform: number[] }
type StartSpeakerSeparationResponseModel = { status: string }
type SpeakerAudioResponseModel = {
  audio_base_64: string
  media_type: string
  duration_secs: number
}
type BodyVerifyPVCVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPost = { recording: File }
type VerifyPVCVoiceCaptchaResponseModel = { status: string }
type BodyRunPVCTrainingV1VoicesPvcVoiceIdTrainPost = { model_id?: string | null }
type StartPVCVoiceTrainingResponseModel = { status: string }
type BodyRequestManualVerificationV1VoicesPvcVoiceIdVerificationPost = {
  files: File[]
  extra_text?: string | null
}
type RequestPVCManualVerificationResponseModel = { status: string }
type WebhookTargetAll = { type: 'all' }
type WebhookTargetIds = { type: 'ids'; ids: string[] }
type WebhookTarget = WebhookTargetAll | WebhookTargetIds
type GenerationReference = { type: 'generation'; generation_id: string }
type StaticAssetReference = { type: 'asset'; asset_id: string }
type InlineImageReference = {
  type: 'inline_base64'
  content_base64: string
  mime_type: 'image/jpeg' | 'image/png' | 'image/webp' | 'image/heic' | 'image/heif'
}
type ImageReference = GenerationReference | StaticAssetReference | InlineImageReference
type InlineAudioReference = {
  type: 'inline_base64'
  content_base64: string
  mime_type: 'audio/mpeg' | 'audio/wav'
}
type AudioReference = GenerationReference | StaticAssetReference | InlineAudioReference
type CreatifyAuroraRequest = {
  webhook?: WebhookTarget | null
  model_id: 'creatify-aurora'
  image: ImageReference
  audio: AudioReference
  resolution?: '480p' | '720p'
  guidance_scale?: number | null
  audio_guidance_scale?: number | null
}
type CreatifyAurora2Request = {
  webhook?: WebhookTarget | null
  model_id: 'creatify-aurora-2'
  image: ImageReference
  audio: AudioReference
  resolution?: '480p' | '720p' | '1080p' | '2K'
}
type VeoImageReference = { image: ImageReference; role: 'subject' | 'style' }
type Veo3_1Request = {
  webhook?: WebhookTarget | null
  prompt: string
  negative_prompt?: string | null
  seed?: number | null
  enhance_prompt?: boolean
  duration_secs?: 4 | 6 | 8
  aspect_ratio?: '16:9' | '9:16'
  resolution?: '720p' | '1080p' | '4K'
  generate_audio?: boolean
  start_frame?: ImageReference | null
  end_frame?: ImageReference | null
  images?: VeoImageReference[]
  model_id: 'veo-3.1-generate-001'
}
type Veo3_1FastRequest = {
  webhook?: WebhookTarget | null
  prompt: string
  negative_prompt?: string | null
  seed?: number | null
  enhance_prompt?: boolean
  duration_secs?: 4 | 6 | 8
  aspect_ratio?: '16:9' | '9:16'
  resolution?: '720p' | '1080p' | '4K'
  generate_audio?: boolean
  start_frame?: ImageReference | null
  end_frame?: ImageReference | null
  images?: VeoImageReference[]
  model_id: 'veo-3.1-fast-generate-001'
}
type InlineVideoReference = {
  type: 'inline_base64'
  content_base64: string
  mime_type: 'video/mp4' | 'video/quicktime' | 'video/webm'
}
type VideoReference = GenerationReference | StaticAssetReference | InlineVideoReference
type BytedanceSeedance2Request = {
  webhook?: WebhookTarget | null
  prompt: string
  aspect_ratio?: 'auto' | '21:9' | '16:9' | '4:3' | '1:1' | '3:4' | '9:16'
  duration_secs?: number
  seed?: number | null
  generate_audio?: boolean
  start_frame?: ImageReference | null
  end_frame?: ImageReference | null
  images?: ImageReference[]
  videos?: VideoReference[]
  audios?: AudioReference[]
  model_id: 'bytedance-seedance-v2'
  resolution?: '480p' | '720p' | '1080p' | '4k'
}
type BytedanceSeedance2FastRequest = {
  webhook?: WebhookTarget | null
  prompt: string
  aspect_ratio?: 'auto' | '21:9' | '16:9' | '4:3' | '1:1' | '3:4' | '9:16'
  duration_secs?: number
  seed?: number | null
  generate_audio?: boolean
  start_frame?: ImageReference | null
  end_frame?: ImageReference | null
  images?: ImageReference[]
  videos?: VideoReference[]
  audios?: AudioReference[]
  model_id: 'bytedance-seedance-v2-fast'
  resolution?: '480p' | '720p'
}
type BytedanceSeedance2MiniRequest = {
  webhook?: WebhookTarget | null
  prompt: string
  aspect_ratio?: 'auto' | '21:9' | '16:9' | '4:3' | '1:1' | '3:4' | '9:16'
  duration_secs?: number
  seed?: number | null
  generate_audio?: boolean
  start_frame?: ImageReference | null
  end_frame?: ImageReference | null
  images?: ImageReference[]
  videos?: VideoReference[]
  audios?: AudioReference[]
  model_id: 'bytedance-seedance-v2-mini'
  resolution?: '480p' | '720p'
}
type BytedanceSeedance25Request = {
  webhook?: WebhookTarget | null
  model_id: 'bytedance-seedance-v2.5'
  prompt: string
  aspect_ratio?: 'auto' | '21:9' | '16:9' | '4:3' | '1:1' | '3:4' | '9:16'
  resolution?: '480p' | '720p' | '1080p' | '4k'
  duration_secs?: number
  generate_audio?: boolean
  start_frame?: ImageReference | null
  end_frame?: ImageReference | null
  images?: ImageReference[]
  videos?: VideoReference[]
  audios?: AudioReference[]
}
type VideoGenerationRequest =
  | CreatifyAuroraRequest
  | CreatifyAurora2Request
  | Veo3_1Request
  | Veo3_1FastRequest
  | BytedanceSeedance2Request
  | BytedanceSeedance2FastRequest
  | BytedanceSeedance2MiniRequest
  | BytedanceSeedance25Request
type MediaGenerationCreateResponse = { id: string; status: 'pending' }
type MediaGenerationInProgressResponse = { id: string; status: 'pending' | 'generating' }
type MediaGenerationCompletedResponse = {
  id: string
  status: 'completed'
  content_url: string
  content_mime_type: string
}
type MediaGenerationFailedResponse = {
  id: string
  status: 'failed'
  failure_reason:
    | 'timeout'
    | 'model_error'
    | 'moderated'
    | 'invalid_parameters'
    | 'dependency_failed'
    | 'charging_failed'
    | 'internal_error'
  error_message: string
}
type MediaGenerationResponse =
  | MediaGenerationInProgressResponse
  | MediaGenerationCompletedResponse
  | MediaGenerationFailedResponse
type MediaGenerationListResponse = {
  generations: MediaGenerationResponse[]
  next_cursor: string | null
  has_more: boolean
}
type GPTImage1Request = {
  webhook?: WebhookTarget | null
  prompt: string
  images?: ImageReference[]
  mask?: ImageReference | null
  quality?: 'low' | 'medium' | 'high'
  background?: 'transparent' | 'opaque' | 'auto'
  aspect_ratio?: '1:1' | '3:2' | '2:3'
  model_id: 'gpt-image-1'
}
type GPTImage1_5Request = {
  webhook?: WebhookTarget | null
  prompt: string
  images?: ImageReference[]
  mask?: ImageReference | null
  quality?: 'low' | 'medium' | 'high'
  background?: 'transparent' | 'opaque' | 'auto'
  aspect_ratio?: '1:1' | '3:2' | '2:3'
  model_id: 'gpt-image-1.5'
}
type GPTImage2Request = {
  webhook?: WebhookTarget | null
  prompt: string
  images?: ImageReference[]
  mask?: ImageReference | null
  quality?: 'low' | 'medium' | 'high'
  model_id: 'gpt-image-2'
  aspect_ratio?:
    | 'auto'
    | '1:1'
    | '4:5'
    | '5:4'
    | '3:4'
    | '4:3'
    | '2:3'
    | '3:2'
    | '1:2'
    | '2:1'
    | '9:16'
    | '16:9'
    | '21:9'
    | '1:3'
    | '3:1'
  resolution?: '1K' | '2K' | '4K'
}
type GPTImage25SunburstRequest = {
  webhook?: WebhookTarget | null
  prompt: string
  images?: ImageReference[]
  mask?: ImageReference | null
  quality?: 'low' | 'medium' | 'high' | 'xhigh' | 'max'
  aspect_ratio?:
    | 'auto'
    | '1:1'
    | '4:5'
    | '5:4'
    | '3:4'
    | '4:3'
    | '2:3'
    | '3:2'
    | '1:2'
    | '2:1'
    | '9:16'
    | '16:9'
    | '21:9'
    | '1:3'
    | '3:1'
  resolution?: '1K' | '2K' | '4K'
  background?: 'transparent' | 'opaque' | 'auto'
  model_id: 'gpt-image-2.5-sunburst'
}
type GPTImage25FlareRequest = {
  webhook?: WebhookTarget | null
  prompt: string
  images?: ImageReference[]
  mask?: ImageReference | null
  quality?: 'low' | 'medium' | 'high' | 'xhigh' | 'max'
  aspect_ratio?:
    | 'auto'
    | '1:1'
    | '4:5'
    | '5:4'
    | '3:4'
    | '4:3'
    | '2:3'
    | '3:2'
    | '1:2'
    | '2:1'
    | '9:16'
    | '16:9'
    | '21:9'
    | '1:3'
    | '3:1'
  resolution?: '1K' | '2K' | '4K'
  background?: 'transparent' | 'opaque' | 'auto'
  model_id: 'gpt-image-2.5-flare'
}
type GPTImage26SunburstRequest = {
  webhook?: WebhookTarget | null
  prompt: string
  images?: ImageReference[]
  mask?: ImageReference | null
  quality?: 'low' | 'medium' | 'high' | 'xhigh' | 'max'
  aspect_ratio?:
    | 'auto'
    | '1:1'
    | '4:5'
    | '5:4'
    | '3:4'
    | '4:3'
    | '2:3'
    | '3:2'
    | '1:2'
    | '2:1'
    | '9:16'
    | '16:9'
    | '21:9'
    | '1:3'
    | '3:1'
  resolution?: '1K' | '2K' | '4K'
  background?: 'transparent' | 'opaque' | 'auto'
  model_id: 'gpt-image-2.6-sunburst'
}
type GPTImage26FlareRequest = {
  webhook?: WebhookTarget | null
  prompt: string
  images?: ImageReference[]
  mask?: ImageReference | null
  quality?: 'low' | 'medium' | 'high' | 'xhigh' | 'max'
  aspect_ratio?:
    | 'auto'
    | '1:1'
    | '4:5'
    | '5:4'
    | '3:4'
    | '4:3'
    | '2:3'
    | '3:2'
    | '1:2'
    | '2:1'
    | '9:16'
    | '16:9'
    | '21:9'
    | '1:3'
    | '3:1'
  resolution?: '1K' | '2K' | '4K'
  background?: 'transparent' | 'opaque' | 'auto'
  model_id: 'gpt-image-2.6-flare'
}
type Gemini25FlashImageRequest = {
  webhook?: WebhookTarget | null
  prompt: string
  model_id: 'gemini-2.5-flash-image'
  images?: ImageReference[]
  aspect_ratio?:
    | 'auto'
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
type Gemini3ProImageRequest = {
  webhook?: WebhookTarget | null
  prompt: string
  model_id: 'gemini-3-pro-image'
  images?: ImageReference[]
  aspect_ratio?:
    | 'auto'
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
  resolution?: '1K' | '2K' | '4K'
}
type Gemini31FlashImageRequest = {
  webhook?: WebhookTarget | null
  prompt: string
  model_id: 'gemini-3.1-flash-image'
  images?: ImageReference[]
  aspect_ratio?:
    | 'auto'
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
    | '1:4'
    | '4:1'
    | '1:8'
    | '8:1'
  resolution?: '512' | '1K' | '2K' | '4K'
}
type Gemini31FlashLiteImageRequest = {
  webhook?: WebhookTarget | null
  prompt: string
  model_id: 'gemini-3.1-flash-lite-image'
  images?: ImageReference[]
  aspect_ratio?:
    | 'auto'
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
  resolution?: '1K'
}
type BytedanceSeedream5LiteRequest = {
  webhook?: WebhookTarget | null
  prompt: string
  images?: ImageReference[]
  aspect_ratio?: 'auto' | '1:1' | '3:4' | '16:9' | '4:3' | '9:16'
  seed?: number | null
  model_id: 'bytedance-seedream-5-lite'
  resolution?: '2K' | '3K'
}
type BytedanceSeedream5ProRequest = {
  webhook?: WebhookTarget | null
  prompt: string
  images?: ImageReference[]
  aspect_ratio?: 'auto' | '1:1' | '3:4' | '16:9' | '4:3' | '9:16'
  seed?: number | null
  model_id: 'bytedance-seedream-5-pro'
  resolution?: '1K' | '2K'
}
type ImageGenerationRequest =
  | GPTImage1Request
  | GPTImage1_5Request
  | GPTImage2Request
  | GPTImage25SunburstRequest
  | GPTImage25FlareRequest
  | GPTImage26SunburstRequest
  | GPTImage26FlareRequest
  | Gemini25FlashImageRequest
  | Gemini3ProImageRequest
  | Gemini31FlashImageRequest
  | Gemini31FlashLiteImageRequest
  | BytedanceSeedream5LiteRequest
  | BytedanceSeedream5ProRequest
type PronunciationDictionaryVersionLocator = {
  pronunciation_dictionary_id: string
  version_id?: string | null
}
type ElevenFlashV2_5VoiceSettings = {
  stability?: number | null
  similarity_boost?: number | null
  speed?: number | null
}
type ElevenFlashV2_5Request = {
  webhook?: WebhookTarget | null
  text: string
  voice: string
  output_format?:
    | 'mp3_22050_32'
    | 'mp3_24000_48'
    | 'mp3_44100_32'
    | 'mp3_44100_64'
    | 'mp3_44100_96'
    | 'mp3_44100_128'
    | 'mp3_44100_192'
  pronunciation_dictionary_locators?: PronunciationDictionaryVersionLocator[]
  model_id: 'eleven_flash_v2_5'
  language_code?: string | null
  voice_settings?: ElevenFlashV2_5VoiceSettings | null
}
type TtsVoiceSettings = {
  stability?: number | null
  similarity_boost?: number | null
  style?: number | null
  use_speaker_boost?: boolean | null
  speed?: number | null
}
type ElevenMultilingualV2Request = {
  webhook?: WebhookTarget | null
  text: string
  voice: string
  output_format?:
    | 'mp3_22050_32'
    | 'mp3_24000_48'
    | 'mp3_44100_32'
    | 'mp3_44100_64'
    | 'mp3_44100_96'
    | 'mp3_44100_128'
    | 'mp3_44100_192'
  pronunciation_dictionary_locators?: PronunciationDictionaryVersionLocator[]
  model_id: 'eleven_multilingual_v2'
  voice_settings?: TtsVoiceSettings | null
}
type ElevenV3VoiceSettings = { stability?: number | null }
type ElevenV3Request = {
  webhook?: WebhookTarget | null
  text: string
  voice: string
  output_format?:
    | 'mp3_22050_32'
    | 'mp3_24000_48'
    | 'mp3_44100_32'
    | 'mp3_44100_64'
    | 'mp3_44100_96'
    | 'mp3_44100_128'
    | 'mp3_44100_192'
  pronunciation_dictionary_locators?: PronunciationDictionaryVersionLocator[]
  model_id: 'eleven_v3'
  language_code?: string | null
  voice_settings?: ElevenV3VoiceSettings | null
}
type TextToSpeechGenerationRequest =
  | ElevenFlashV2_5Request
  | ElevenMultilingualV2Request
  | ElevenV3Request
type VoiceReference = { type: 'voice'; voice_id: string }
type InlineBase64Reference = {
  type: 'inline_base64'
  content_base64: string
  mime_type:
    | 'image/jpeg'
    | 'image/png'
    | 'image/webp'
    | 'image/heic'
    | 'image/heif'
    | 'audio/mpeg'
    | 'audio/wav'
    | 'video/mp4'
    | 'video/quicktime'
    | 'video/webm'
}
type TemplateInputReference =
  | GenerationReference
  | StaticAssetReference
  | VoiceReference
  | InlineBase64Reference
type TemplateRunInput =
  | string
  | boolean
  | number
  | number
  | TemplateInputReference
  | TemplateRunInput[]
type TemplateRunCreateRequest = {
  inputs: { [key: string]: TemplateRunInput }
  version_id?: string | null
  webhook?: WebhookTarget | null
}
type TemplateRunStatus = 'pending' | 'generating' | 'completed' | 'failed'
type TemplateImageOutput = {
  id: string
  status: TemplateRunStatus
  failure_reason?:
    | 'timeout'
    | 'model_error'
    | 'moderated'
    | 'invalid_parameters'
    | 'dependency_failed'
    | 'charging_failed'
    | 'internal_error'
    | null
  error_message?: string | null
  content_url?: string | null
  content_mime_type?: string | null
  type: 'image'
}
type TemplateVideoOutput = {
  id: string
  status: TemplateRunStatus
  failure_reason?:
    | 'timeout'
    | 'model_error'
    | 'moderated'
    | 'invalid_parameters'
    | 'dependency_failed'
    | 'charging_failed'
    | 'internal_error'
    | null
  error_message?: string | null
  content_url?: string | null
  content_mime_type?: string | null
  type: 'video'
}
type TemplateAudioOutput = {
  id: string
  status: TemplateRunStatus
  failure_reason?:
    | 'timeout'
    | 'model_error'
    | 'moderated'
    | 'invalid_parameters'
    | 'dependency_failed'
    | 'charging_failed'
    | 'internal_error'
    | null
  error_message?: string | null
  content_url?: string | null
  content_mime_type?: string | null
  type: 'audio'
}
type TemplateStringOutput = {
  id: string
  status: TemplateRunStatus
  failure_reason?:
    | 'timeout'
    | 'model_error'
    | 'moderated'
    | 'invalid_parameters'
    | 'dependency_failed'
    | 'charging_failed'
    | 'internal_error'
    | null
  error_message?: string | null
  type: 'string'
  content?: string | null
}
type TemplateIntegerOutput = {
  id: string
  status: TemplateRunStatus
  failure_reason?:
    | 'timeout'
    | 'model_error'
    | 'moderated'
    | 'invalid_parameters'
    | 'dependency_failed'
    | 'charging_failed'
    | 'internal_error'
    | null
  error_message?: string | null
  type: 'integer'
  content?: number | null
}
type TemplateNumberOutput = {
  id: string
  status: TemplateRunStatus
  failure_reason?:
    | 'timeout'
    | 'model_error'
    | 'moderated'
    | 'invalid_parameters'
    | 'dependency_failed'
    | 'charging_failed'
    | 'internal_error'
    | null
  error_message?: string | null
  type: 'number'
  content?: number | null
}
type TemplateBooleanOutput = {
  id: string
  status: TemplateRunStatus
  failure_reason?:
    | 'timeout'
    | 'model_error'
    | 'moderated'
    | 'invalid_parameters'
    | 'dependency_failed'
    | 'charging_failed'
    | 'internal_error'
    | null
  error_message?: string | null
  type: 'boolean'
  content?: boolean | null
}
type TemplateArrayOutput = {
  id: string
  status: TemplateRunStatus
  failure_reason?:
    | 'timeout'
    | 'model_error'
    | 'moderated'
    | 'invalid_parameters'
    | 'dependency_failed'
    | 'charging_failed'
    | 'internal_error'
    | null
  error_message?: string | null
  type: 'array'
  content?: TemplateOutput[] | null
  next_cursor?: string | null
  has_more: boolean
}
type TemplateObjectOutput = {
  id: string
  status: TemplateRunStatus
  failure_reason?:
    | 'timeout'
    | 'model_error'
    | 'moderated'
    | 'invalid_parameters'
    | 'dependency_failed'
    | 'charging_failed'
    | 'internal_error'
    | null
  error_message?: string | null
  type: 'object'
  content?: { [key: string]: TemplateOutput } | null
}
type TemplateOutput =
  | TemplateImageOutput
  | TemplateVideoOutput
  | TemplateAudioOutput
  | TemplateStringOutput
  | TemplateIntegerOutput
  | TemplateNumberOutput
  | TemplateBooleanOutput
  | TemplateArrayOutput
  | TemplateObjectOutput
type TemplateRunResponse = {
  id: string
  template_id: string
  version_id: string
  status: TemplateRunStatus
  outputs: { [key: string]: TemplateOutput }
}
type TemplateRunListResponse = {
  runs: TemplateRunResponse[]
  next_cursor: string | null
  has_more: boolean
}
type StringSchema = {
  title?: string | null
  description?: string | null
  type?: 'string'
  enum?: string[] | null
}
type NumberSchema = {
  title?: string | null
  description?: string | null
  type?: 'number'
  enum?: number[] | null
}
type IntegerSchema = { title?: string | null; description?: string | null; type?: 'integer' }
type BooleanSchema = { title?: string | null; description?: string | null; type?: 'boolean' }
type ImageSchema = { title?: string | null; description?: string | null; type?: 'image' }
type VideoSchema = { title?: string | null; description?: string | null; type?: 'video' }
type AudioSchema = { title?: string | null; description?: string | null; type?: 'audio' }
type VoiceSchema = { title?: string | null; description?: string | null; type?: 'voice' }
type ObjectSchema = {
  title?: string | null
  description?: string | null
  type?: 'object'
  properties?: { [key: string]: ContentSchema }
  required?: string[]
}
type ArraySchema = {
  title?: string | null
  description?: string | null
  type?: 'array'
  items: ContentSchema
}
type ContentSchema =
  | StringSchema
  | NumberSchema
  | IntegerSchema
  | BooleanSchema
  | ImageSchema
  | VideoSchema
  | AudioSchema
  | VoiceSchema
  | ObjectSchema
  | ArraySchema
type TemplatePort = { id: string; content_schema: ContentSchema }
type TemplateVersion = {
  version_id: string
  published_at_unix: number
  is_latest: boolean
  inputs: TemplatePort[]
  outputs: TemplatePort[]
}
type TemplateSummary = {
  id: string
  name: string
  description?: string | null
  versions: TemplateVersion[]
  has_more_versions: boolean
}
type TemplateListResponse = {
  templates: TemplateSummary[]
  next_cursor: string | null
  has_more: boolean
}
type BodyUploadAssetV1AssetsPost = { asset: File; name: string }
type AssetResponse = {
  asset_id: string
  name: string
  mime_type: string
  created_at_unix: number
  content_url: string | null
}
type AssetListResponse = { assets: AssetResponse[]; next_cursor: string | null; has_more: boolean }
type ColumnFilter = {
  column: string
  operation: 'in' | 'not_in' | 'le' | 'ge' | 'lt' | 'gt' | 'eq' | 'neq'
  values: (string | number | number | string | boolean | null)[]
}
type BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePost = {
  start_time: number
  end_time: number
  interval_seconds?: number
  group_by?:
    | (
        | 'product_type'
        | 'model'
        | 'voice_id'
        | 'user_id'
        | 'fiat_currency'
        | 'fiat_charge_type'
        | 'region'
        | 'reporting_workspace_id'
        | 'request_source'
        | 'resource_id'
        | 'subresource_id'
        | 'request_queue_type'
        | 'voice_multiplier'
        | 'hashed_xi_api_key'
        | 'billing_group_id'
        | 'surface'
        | 'actor'
      )[]
    | null
  filters?: ColumnFilter[] | null
  time_zone?: string
}
type ColumnUnit =
  | 'ms'
  | 's'
  | 'min'
  | 'duration'
  | 'credits'
  | 'usd'
  | 'eur'
  | 'inr'
  | 'pln'
  | 'gbp'
  | 'ratio'
  | 'rating'
type WorkspaceAnalyticsQueryResponseModel = {
  columns: string[]
  column_types: ('String' | 'Float' | 'DateTime' | 'Int' | 'Bool' | 'JSON' | 'Map' | 'Array')[]
  rows: (string | number | number | boolean | string | null)[][]
  column_units: (ColumnUnit | null)[]
}
type MetronomeUsageColumnFilter = {
  column:
    | 'model'
    | 'request_source'
    | 'fiat_charge_type'
    | 'fiat_currency'
    | 'user_id'
    | 'hashed_xi_api_key'
    | 'region'
    | 'reporting_workspace_id'
    | 'billing_group_id'
    | 'product_type'
    | 'surface'
    | 'actor'
  operation: 'eq' | 'in' | 'neq' | 'not_in'
  values: (string | number | number | string | boolean | null)[]
}
type BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePost = {
  start_time: number
  end_time: number
  interval_seconds: number
  group_by?:
    | (
        | 'model'
        | 'request_source'
        | 'fiat_charge_type'
        | 'fiat_currency'
        | 'user_id'
        | 'hashed_xi_api_key'
        | 'region'
        | 'reporting_workspace_id'
        | 'billing_group_id'
        | 'product_type'
        | 'surface'
        | 'actor'
      )[]
    | null
  filters?: MetronomeUsageColumnFilter[] | null
}
type BodyListAPIRequestsV1WorkspaceAnalyticsRequestsPost = {
  start_time?: number | null
  end_time?: number | null
  limit?: number
  sort?: 'asc' | 'desc' | null
  filters?: ColumnFilter[] | null
  search?: string | null
}
type WebhookTypes =
  | 'project_conversion_status'
  | 'chapter_conversion_status'
  | 'post_call_transcription'
  | 'post_call_transcription_otel'
  | 'post_call_audio'
  | 'post_call_unredacted_transcription'
  | 'post_call_unredacted_transcription_otel'
  | 'post_call_unredacted_audio'
  | 'post_call_analysis'
  | 'call_initiation_failure'
  | 'conversation_initiation_client_data'
  | 'answering_machine_detection'
  | 'voice_removal_notice'
  | 'voice_removal_notice_withdrawn'
  | 'voice_removed'
  | 'speech_to_text_transcription'
  | 'webhook_error'
  | 'speech_to_text_batch'
  | 'agent_qa_evaluation_completed'
  | 'convai_alerting_notification'
  | 'flows_generation'
  | 'flows_template_run'
  | 'dubbing_project_ready'
  | 'dubbing_project_failed'
  | 'dubbing_language_completed'
  | 'dubbing_language_failed'
  | 'support_ticket_message_added'
type BodySendTestWebhookEventV1WorkspaceWebhooksWebhookIdTestPost = { webhook_type: WebhookTypes }
type WebhookOutcome =
  | 'delivered'
  | 'failed_retry_scheduled'
  | 'failed_exhausted'
  | 'failed_no_retry'
  | 'failed_retry_error'
  | 'dropped_queue_full'
  | 'dropped_payload_too_large'
  | 'skipped_disabled'
  | 'not_sent_configuration'
type WebhookSendResultResponseModel = {
  delivery_id: string
  outcome: WebhookOutcome
  response_code: number | null
  latency_ms: number | null
  response_content_type: string | null
  response_body_bytes: number | null
  failure_origin: string | null
}
type PricingMode = 'fixed' | 'quote'
type StrippedStr = string
type IntakeQuestionKind = 'text' | 'number' | 'choice'
type ReceptionIntakeQuestion = {
  id?: string
  label: StrippedStr
  kind?: IntakeQuestionKind
  options?: StrippedStr[]
  required?: boolean
  is_active?: boolean
}
type ReceptionGroupMembership = { label: StrippedStr; rank?: number }
type ReceptionServiceVariant = {
  id?: string
  duration_minutes: number
  price?: number | null
  is_active?: boolean
}
type ReceptionServiceKind = 'classic' | 'rental' | 'group'
type ServiceLocationType = 'business' | 'customer'
type ReceptionAddOn = {
  id?: string
  name: StrippedStr
  description?: StrippedStr
  add_duration_minutes?: number
  add_price?: number
}
type PromotionTarget = 'service' | 'add_on'
type ReceptionServicePromotion = {
  id?: string
  name: StrippedStr
  target?: PromotionTarget
  variant_id?: string | null
  add_on_id?: string | null
  promotional_price: number
  days_of_week?: number[]
  start_date: string
  end_date: string
  is_active?: boolean
}
type UnixTimestamp = number
type ReceptionService = {
  pricing_mode?: PricingMode
  intake_questions?: ReceptionIntakeQuestion[]
  groups?: ReceptionGroupMembership[]
  ungrouped_rank?: number | null
  name: StrippedStr
  description?: StrippedStr
  variants: ReceptionServiceVariant[]
  kind?: ReceptionServiceKind
  buffer_minutes?: number
  service_location?: ServiceLocationType
  add_ons?: ReceptionAddOn[]
  max_participants?: number | null
  capacity?: number | null
  is_active?: boolean
  any_staff_member?: boolean
  staff_ids?: string[]
  asset_ids?: string[]
  advance_booking_minutes?: number
  location_ids?: string[]
  display_on_booking_page?: boolean
  travel_minutes?: number
  travel_before?: boolean
  travel_after?: boolean
  promotions?: ReceptionServicePromotion[]
  id: string
  created_at_unix?: UnixTimestamp
  updated_at_unix?: UnixTimestamp
  duration_minutes: number
  price: number | null
}
type ReceptionCreateServiceRequest = {
  pricing_mode?: PricingMode
  intake_questions?: ReceptionIntakeQuestion[]
  groups?: ReceptionGroupMembership[]
  ungrouped_rank?: number | null
  name: StrippedStr
  description?: StrippedStr
  variants?: ReceptionServiceVariant[]
  kind?: ReceptionServiceKind
  buffer_minutes?: number
  service_location?: ServiceLocationType
  add_ons?: ReceptionAddOn[]
  max_participants?: number | null
  capacity?: number | null
  is_active?: boolean
  any_staff_member?: boolean
  staff_ids?: string[]
  asset_ids?: string[]
  advance_booking_minutes?: number
  location_ids?: string[]
  display_on_booking_page?: boolean
  travel_minutes?: number
  travel_before?: boolean
  travel_after?: boolean
  promotions?: ReceptionServicePromotion[]
}
type ReceptionUpdateServiceRequestPatch = {
  pricing_mode?: PricingMode
  intake_questions?: ReceptionIntakeQuestion[]
  groups?: ReceptionGroupMembership[]
  ungrouped_rank?: number | null
  name?: StrippedStr
  description?: StrippedStr
  variants?: ReceptionServiceVariant[]
  kind?: ReceptionServiceKind
  buffer_minutes?: number
  service_location?: ServiceLocationType
  add_ons?: ReceptionAddOn[]
  max_participants?: number | null
  capacity?: number | null
  is_active?: boolean
  any_staff_member?: boolean
  staff_ids?: string[]
  asset_ids?: string[]
  advance_booking_minutes?: number
  location_ids?: string[]
  display_on_booking_page?: boolean
  travel_minutes?: number
  travel_before?: boolean
  travel_after?: boolean
  promotions?: ReceptionServicePromotion[]
  duration_minutes?: number | null
  price?: number | null
}
type ReceptionServiceUpdateResponse = {
  service?: ReceptionService | null
  has_affected_events: boolean
}
type ReceptionConfirmServiceUpdateRequest = {
  pricing_mode?: PricingMode
  intake_questions?: ReceptionIntakeQuestion[]
  groups?: ReceptionGroupMembership[]
  ungrouped_rank?: number | null
  name?: StrippedStr
  description?: StrippedStr
  variants?: ReceptionServiceVariant[]
  kind?: ReceptionServiceKind
  buffer_minutes?: number
  service_location?: ServiceLocationType
  add_ons?: ReceptionAddOn[]
  max_participants?: number | null
  capacity?: number | null
  is_active?: boolean
  any_staff_member?: boolean
  staff_ids?: string[]
  asset_ids?: string[]
  advance_booking_minutes?: number
  location_ids?: string[]
  display_on_booking_page?: boolean
  travel_minutes?: number
  travel_before?: boolean
  travel_after?: boolean
  promotions?: ReceptionServicePromotion[]
  duration_minutes?: number | null
  price?: number | null
}
type TimeRangeModel = {
  start_hour: number
  start_minute: number
  end_hour: number
  end_minute: number
}
type WorkingHours = { hours?: { [key: string]: TimeRangeModel[] }; timezone?: string | null }
type ReceptionAssetResource = {
  groups?: ReceptionGroupMembership[]
  ungrouped_rank?: number | null
  name: StrippedStr
  description?: StrippedStr
  is_active?: boolean
  available_hours?: WorkingHours | null
  photo_url?: string | null
  location_id?: string | null
  customer_facing_name?: StrippedStr
  id: string
  created_at_unix?: UnixTimestamp
  updated_at_unix?: UnixTimestamp
}
type ReceptionCreateAssetRequest = {
  groups?: ReceptionGroupMembership[]
  ungrouped_rank?: number | null
  name: StrippedStr
  description?: StrippedStr
  is_active?: boolean
  available_hours?: WorkingHours | null
  photo_url?: string | null
  location_id?: string | null
  customer_facing_name?: StrippedStr
}
type ReceptionUpdateAssetRequestPatch = {
  groups?: ReceptionGroupMembership[]
  ungrouped_rank?: number | null
  name?: StrippedStr
  description?: StrippedStr
  is_active?: boolean
  available_hours?: WorkingHours | null
  photo_url?: string | null
  location_id?: string | null
  customer_facing_name?: StrippedStr
}
type OrderFulfillmentType = 'pickup' | 'delivery' | 'digital'
type ReceptionProduct = {
  pricing_mode?: PricingMode
  intake_questions?: ReceptionIntakeQuestion[]
  groups?: ReceptionGroupMembership[]
  ungrouped_rank?: number | null
  name: StrippedStr
  description?: StrippedStr
  price?: number | null
  is_active?: boolean
  orderable?: boolean
  allowed_fulfillment_types?: OrderFulfillmentType[]
  location_ids?: string[]
  stock?: { [key: string]: number } | null
  id: string
  created_at_unix?: UnixTimestamp
  updated_at_unix?: UnixTimestamp
}
type ReceptionCreateProductRequest = {
  pricing_mode?: PricingMode
  intake_questions?: ReceptionIntakeQuestion[]
  groups?: ReceptionGroupMembership[]
  ungrouped_rank?: number | null
  name: StrippedStr
  description?: StrippedStr
  price?: number | null
  is_active?: boolean
  orderable?: boolean
  allowed_fulfillment_types?: OrderFulfillmentType[]
  location_ids?: string[]
  track_quantity?: boolean
}
type ReceptionUpdateProductRequestPatch = {
  pricing_mode?: PricingMode
  intake_questions?: ReceptionIntakeQuestion[]
  groups?: ReceptionGroupMembership[]
  ungrouped_rank?: number | null
  name?: StrippedStr
  description?: StrippedStr
  price?: number | null
  is_active?: boolean
  orderable?: boolean
  allowed_fulfillment_types?: OrderFulfillmentType[]
  location_ids?: string[]
  track_quantity?: boolean
}
type ReceptionUpdateProductStockRequest = {
  location_id: string
  on_hand: number
  expected_on_hand: number
}
type ReceptionAdjustProductStockRequest = { location_id: string; delta: number }
type PhoneNumberOptional = string
type ReceptionStaffResource = {
  groups?: ReceptionGroupMembership[]
  ungrouped_rank?: number | null
  name: StrippedStr
  description?: StrippedStr
  is_active?: boolean
  email?: string
  phone?: PhoneNumberOptional
  sms_notifications_opted_in?: boolean
  photo_url?: string | null
  location_id?: string | null
  working_hours?: WorkingHours | null
  display_on_booking_page?: boolean
  customer_facing_name?: StrippedStr
  id: string
  created_at_unix?: UnixTimestamp
  updated_at_unix?: UnixTimestamp
}
type ReceptionCreateStaffRequest = {
  groups?: ReceptionGroupMembership[]
  ungrouped_rank?: number | null
  name: StrippedStr
  description?: StrippedStr
  is_active?: boolean
  email?: string
  phone?: PhoneNumberOptional
  sms_notifications_opted_in?: boolean
  photo_url?: string | null
  location_id?: string | null
  working_hours?: WorkingHours | null
  display_on_booking_page?: boolean
  customer_facing_name?: StrippedStr
}
type ReceptionUpdateStaffRequestPatch = {
  groups?: ReceptionGroupMembership[]
  ungrouped_rank?: number | null
  name?: StrippedStr
  description?: StrippedStr
  is_active?: boolean
  email?: string
  phone?: PhoneNumberOptional
  sms_notifications_opted_in?: boolean
  photo_url?: string | null
  location_id?: string | null
  working_hours?: WorkingHours | null
  display_on_booking_page?: boolean
  customer_facing_name?: StrippedStr
}
type ReceptionTurnEagerness = 'patient' | 'normal' | 'eager'
type SupportedLang = string
type FirstMessageMode = 'interruptible' | 'uninterruptible' | 'recording_notice'
type RulePriority = 'strict' | 'suggestion'
type AgentRule = {
  title: StrippedStr
  description: StrippedStr
  priority?: RulePriority
  id?: string
  created_at_unix?: UnixTimestamp
}
type PhoneNumber = string
type ReceptionTransferRule = {
  label: StrippedStr
  phone_number: PhoneNumber
  condition: StrippedStr
  post_dial_digits?: string | null
  id?: string
  created_at_unix?: UnixTimestamp
}
type ReceptionProcedure = {
  name: StrippedStr
  trigger: StrippedStr
  body?: string
  id?: string
  created_at_unix?: UnixTimestamp
  source_key?: string | null
}
type ReceptionCustomerFacingConfigOutput = {
  additional_instructions?: StrippedStr
  tone_traits?: StrippedStr[]
  details_to_collect?: StrippedStr[]
  llm?: LLM | null
  reasoning_effort?: LLMReasoningEffort | null
  disable_rag?: boolean
  background_voice_detection?: boolean
  turn_eagerness?: ReceptionTurnEagerness
  voice_id?: string
  language?: SupportedLang
  additional_languages?: SupportedLang[]
  first_message?: string
  first_message_mode?: FirstMessageMode
  enable_end_call_tool?: boolean
  enable_skip_turn_tool?: boolean
  enable_play_keypad_touch_tone_tool?: boolean
  agent_rules?: AgentRule[]
  transfer_rules?: ReceptionTransferRule[]
  hide_caller_number_on_transfers?: boolean
  record_after_transfers?: boolean
  procedures?: ReceptionProcedure[]
  enable_secure_mode?: boolean
  enable_spam_protection?: boolean
}
type ReceptionCustomerFacingAgentDeactivationReason = 'tier_downgrade' | 'user'
type ReceptionWidgetAppearance = {
  orb_color_1: string
  orb_color_2: string
  variant: 'tiny' | 'compact' | 'full'
  placement: 'top-left' | 'top' | 'top-right' | 'bottom-left' | 'bottom' | 'bottom-right'
  dismissible: boolean
  main_label?: string | null
  start_call?: string | null
}
type ReceptionCustomerFacingAgentResponse = {
  agent_id?: string
  config?: ReceptionCustomerFacingConfigOutput
  deactivated_at_unix?: number | null
  deactivation_reason?: ReceptionCustomerFacingAgentDeactivationReason | null
  name?: string
  agent_exists?: boolean
  is_transfer_allowed?: boolean
  widget?: ReceptionWidgetAppearance | null
  is_active: boolean
}
type ReceptionCustomerFacingConfigPatch = {
  additional_instructions?: StrippedStr
  tone_traits?: StrippedStr[]
  details_to_collect?: StrippedStr[]
  llm?: LLM | null
  reasoning_effort?: LLMReasoningEffort | null
  disable_rag?: boolean
  background_voice_detection?: boolean
  turn_eagerness?: ReceptionTurnEagerness
  voice_id?: string
  language?: SupportedLang
  additional_languages?: SupportedLang[]
  first_message?: string
  first_message_mode?: FirstMessageMode
  enable_end_call_tool?: boolean
  enable_skip_turn_tool?: boolean
  enable_play_keypad_touch_tone_tool?: boolean
  hide_caller_number_on_transfers?: boolean
  record_after_transfers?: boolean
  enable_secure_mode?: boolean
  enable_spam_protection?: boolean
}
type ReceptionUpdateCustomerFacingAgentRequest = {
  config?: ReceptionCustomerFacingConfigPatch | null
  name?: string | null
  widget?: ReceptionWidgetAppearance | null
}
type ReceptionCreateAgentRuleRequest = {
  title: StrippedStr
  description: StrippedStr
  priority?: RulePriority
}
type ReceptionUpdateAgentRuleRequest = {
  title: StrippedStr
  description: StrippedStr
  priority?: RulePriority
}
type ReceptionProcedureResponse = {
  name: StrippedStr
  trigger: StrippedStr
  body?: string
  id?: string
  created_at_unix?: UnixTimestamp
  source_key?: string | null
  missing_tools?: string[]
}
type ReceptionCreateProcedureRequest = { name: StrippedStr; trigger: StrippedStr; body?: string }
type ReceptionUpdateProcedureRequest = { name: StrippedStr; trigger: StrippedStr; body?: string }
type ReceptionCreateTransferRuleRequest = {
  label: StrippedStr
  phone_number: PhoneNumber
  condition: StrippedStr
  post_dial_digits?: string | null
}
type ReceptionUpdateTransferRuleRequest = {
  label: StrippedStr
  phone_number: PhoneNumber
  condition: StrippedStr
  post_dial_digits?: string | null
}
type ReceptionPronunciationRule = { word: StrippedStr; pronunciation: StrippedStr }
type ReceptionPronunciationRulesResponse = { rules?: ReceptionPronunciationRule[] }
type ReceptionSetPronunciationRulesRequest = { rules: ReceptionPronunciationRule[] }
type ReceptionPhoneProvider = 'twilio' | 'sip_trunk'
type ReceptionPhoneAssignmentDeactivationReason = 'tier_downgrade' | 'no_entitlement' | 'user'
type ReceptionPhoneRegulatoryStatus = 'held' | 'approved'
type ApplicationNumberType = 'local' | 'mobile'
type CountryCode = string
type ReceptionPhoneAssignment = {
  phone_number?: PhoneNumber | null
  is_byo?: boolean
  provider?: ReceptionPhoneProvider
  nanp_area_code?: number
  customer_facing_agent_id?: string | null
  deactivated_at_unix?: number | null
  deactivation_reason?: ReceptionPhoneAssignmentDeactivationReason | null
  regulatory_status?: ReceptionPhoneRegulatoryStatus | null
  regulatory_number_type?: ApplicationNumberType | null
  regulatory_country?: CountryCode | null
  id: string
  created_at_unix?: UnixTimestamp
  updated_at_unix?: UnixTimestamp
  is_active: boolean
  accepts_public_calls: boolean
}
type CreatePhoneAssignmentRequest = {
  customer_facing_agent_id: string
  area_codes?: string[] | null
  number_type?: ApplicationNumberType | null
  idempotency_key?: string | null
}
type ReassignPhoneRequest = { customer_facing_agent_id: string }
type DateModel = { year: number; month: number; day: number }
type HolidayType = 'closed' | 'override'
type TimeOffType = 'staff' | 'asset' | 'location'
type HolidayResponseModel = {
  name: string
  start_date: DateModel
  end_date: DateModel
  holiday_type?: HolidayType
  override_hours?: TimeRangeModel[] | null
  time_off_type: TimeOffType
  resource_id?: string | null
  location_id?: string | null
  reason?: string | null
  id: string
  created_at_unix: number
  updated_at_unix: number
}
type ReceptionCreateHolidayRequest = {
  name: string
  start_date: DateModel
  end_date: DateModel
  holiday_type?: HolidayType
  override_hours?: TimeRangeModel[] | null
  time_off_type: TimeOffType
  resource_id?: string | null
  location_id?: string | null
  reason?: string | null
}
type ReceptionUpdateHolidayRequestPatch = {
  name?: string
  start_date?: DateModel
  end_date?: DateModel
  holiday_type?: HolidayType
  override_hours?: TimeRangeModel[] | null
  time_off_type?: TimeOffType
  resource_id?: string | null
  location_id?: string | null
  reason?: string | null
}
type ReceptionLocationDeactivationReason = 'tier_downgrade' | 'user'
type ReceptionLocationResponse = {
  name: StrippedStr
  address?: StrippedStr
  notes?: StrippedStr
  operating_hours?: WorkingHours
  customer_facing_name?: StrippedStr
  max_concurrent_appointments?: number
  id: string
  deactivated_at_unix?: number | null
  deactivation_reason?: ReceptionLocationDeactivationReason | null
  is_active: boolean
}
type ReceptionLocationRequest = {
  name: StrippedStr
  address?: StrippedStr
  notes?: StrippedStr
  operating_hours?: WorkingHours | null
  customer_facing_name?: StrippedStr
  max_concurrent_appointments?: number
  is_active?: boolean
}
type ReceptionLocationRequestPatch = {
  name?: StrippedStr
  address?: StrippedStr
  notes?: StrippedStr
  operating_hours?: WorkingHours | null
  customer_facing_name?: StrippedStr
  max_concurrent_appointments?: number
  is_active?: boolean
}
type WorkspaceNow = { today: DateModel; hour: number; minute: number; fetched_at_ms: number }
type ReceptionAgentInfoResponse = {
  business_name?: string
  business_country?: CountryCode | null
  business_description?: string
  timezone?: string
  currency?:
    | 'USD'
    | 'EUR'
    | 'GBP'
    | 'PLN'
    | 'CAD'
    | 'AUD'
    | 'CHF'
    | 'SEK'
    | 'NOK'
    | 'DKK'
    | 'ISK'
    | 'CZK'
    | 'HUF'
    | 'RON'
    | 'BGN'
    | 'JPY'
    | 'CNY'
    | 'TWD'
    | 'INR'
    | 'BRL'
    | 'MXN'
    | 'KRW'
    | 'SGD'
    | 'HKD'
    | 'NZD'
    | 'ZAR'
    | 'AED'
    | 'SAR'
    | 'QAR'
    | 'KWD'
    | 'ILS'
    | 'TRY'
    | 'THB'
    | 'IDR'
    | 'MYR'
    | 'PHP'
    | 'VND'
    | 'BDT'
    | 'RUB'
    | 'UAH'
    | 'CLP'
    | 'COP'
    | 'ARS'
    | 'PEN'
    | 'EGP'
    | 'NGN'
    | 'KES'
    | 'PKR'
    | 'GEL'
  operating_hours?: WorkingHours
  tool_call_sound?: ToolCallSoundType | null
  id: string
  created_at_unix: number
  updated_at_unix: number
  workspace_now: WorkspaceNow
}
type ReceptionUpdateAgentInfoRequest = {
  business_name?: string
  business_country?: CountryCode | null
  business_description?: string
  timezone?: string
  currency?:
    | 'USD'
    | 'EUR'
    | 'GBP'
    | 'PLN'
    | 'CAD'
    | 'AUD'
    | 'CHF'
    | 'SEK'
    | 'NOK'
    | 'DKK'
    | 'ISK'
    | 'CZK'
    | 'HUF'
    | 'RON'
    | 'BGN'
    | 'JPY'
    | 'CNY'
    | 'TWD'
    | 'INR'
    | 'BRL'
    | 'MXN'
    | 'KRW'
    | 'SGD'
    | 'HKD'
    | 'NZD'
    | 'ZAR'
    | 'AED'
    | 'SAR'
    | 'QAR'
    | 'KWD'
    | 'ILS'
    | 'TRY'
    | 'THB'
    | 'IDR'
    | 'MYR'
    | 'PHP'
    | 'VND'
    | 'BDT'
    | 'RUB'
    | 'UAH'
    | 'CLP'
    | 'COP'
    | 'ARS'
    | 'PEN'
    | 'EGP'
    | 'NGN'
    | 'KES'
    | 'PKR'
    | 'GEL'
  operating_hours?: WorkingHours
  tool_call_sound?: ToolCallSoundType | null
}
type KnowledgeSourceType = 'file' | 'url'
type KnowledgeSourceStatus = 'processing' | 'ready' | 'error'
type IngestFailure =
  | 'blocked_url'
  | 'dns_failure'
  | 'host_unreachable'
  | 'access_refused'
  | 'crawl_timeout'
  | 'no_pages'
  | 'no_content'
  | 'upstream_timeout'
  | 'upstream_error'
  | 'unknown'
type ReceptionKnowledgeSource = {
  source_type?: KnowledgeSourceType
  source_url?: string | null
  last_scraped_at_unix?: number | null
  original_filename?: string
  content_type?: string
  file_size_bytes?: number
  status?: KnowledgeSourceStatus
  error_message?: string | null
  failure_reason?: IngestFailure | null
  crawl_entire_site?: boolean
  scraped_pages_count?: number
  content_preview?: string | null
  processing_started_at_unix?: number | null
  id: string
  created_at_unix?: UnixTimestamp
  updated_at_unix?: UnixTimestamp
}
type BodySmbUploadKnowledgeSource = { file: File }
type AddUrlRequest = { url: string; crawl_entire_site?: boolean }
type ResellerWorkspaceSort = 'newest' | 'oldest' | 'name'
type ResellerWorkspaceSubscription = {
  tier_id: string
  subscription_price_usd?: number | null
  billing_period: 'monthly_period' | 'annual_period' | null
  billing_period_end_unix: number
  cancel_at_unix?: number | null
  pending_downgrade_tier?: string | null
  pending_downgrade_at_unix?: number | null
}
type ResellerWorkspaceSummary = {
  workspace_id: string
  business_name: string
  billing_tier: string | null
  receptionist_count: number
  calls_last_30_days: number
  created_at_unix: number
  subscription?: ResellerWorkspaceSubscription | null
  charge_customer?: boolean
  can_delete?: boolean
  has_payment_issue?: boolean
  owner_email?: string | null
  onboarding_completed_at_unix?: number | null
  metadata?: { [key: string]: string }
}
type ResellerWorkspacesResponse = {
  workspaces: ResellerWorkspaceSummary[]
  total: number
  next_cursor?: string | null
  has_more?: boolean
}
type ReceptionVertical =
  | 'salon_barbershop'
  | 'nail_beauty'
  | 'spa'
  | 'medical'
  | 'veterinary'
  | 'fitness'
  | 'home_services'
  | 'photography'
  | 'consulting'
  | 'restaurant'
  | 'dental'
  | 'auto_service'
  | 'tutoring'
  | 'legal'
  | 'real_estate'
  | 'other'
type ProvisionResellerWorkspaceSubscription = {
  tier_id: string
  billing_period?: 'monthly_period' | 'annual_period'
}
type TeamInviteRequest = { email: string; role?: 'workspace_admin' | 'workspace_member' }
type ReceptionProvisionResellerWorkspaceRequest = {
  business_name: string
  vertical?: ReceptionVertical | null
  charge_customer?: boolean
  subscription?: ProvisionResellerWorkspaceSubscription | null
  phone_number?: string | null
  members?: TeamInviteRequest[]
  complete_onboarding?: boolean
  metadata?: { [key: string]: string }
  idempotency_key?: string | null
}
type TeamInviteOutcome = 'invited' | 'failed'
type TeamInviteResult = { email: string; outcome: TeamInviteOutcome; error_status?: string | null }
type ProvisionResellerWorkspaceResponse = {
  workspace_id: string
  business_name: string
  billing_tier: string | null
  receptionist_count: number
  calls_last_30_days: number
  created_at_unix: number
  subscription?: ResellerWorkspaceSubscription | null
  charge_customer?: boolean
  can_delete?: boolean
  has_payment_issue?: boolean
  owner_email?: string | null
  onboarding_completed_at_unix?: number | null
  metadata?: { [key: string]: string }
  member_results?: TeamInviteResult[]
}
type UpdateResellerWorkspaceRequest = { metadata?: { [key: string]: string } }
type ResellerWorkspaceOnboardingResponse = {
  onboarding_completed_at_unix: number | null
  customer_facing_agent_id: string
}
type ReceptionTeamMemberResponse = {
  user_id: string
  email: string
  first_name?: string | null
  is_owner: boolean
  is_admin: boolean
  picture_url?: string | null
  is_suspended?: boolean
}
type ReceptionTeamInviteResponse = {
  email: string
  seat_type: SeatType
  inviting_user_email?: string | null
  created_at_unix?: number | null
}
type ReceptionResellerWorkspaceTeamResponse = {
  members: ReceptionTeamMemberResponse[]
  invites: ReceptionTeamInviteResponse[]
  max_team_members: number
  seats_used: number
}
type CreateTeamInviteRequest = { email: string; role?: 'workspace_admin' | 'workspace_member' }
type BodySmbResellerResendWorkspaceInvite = { email: string }
type BodySmbResellerRevokeWorkspaceInvite = { email: string }
type AssignResellerTierRequest = {
  tier_id: string
  billing_period?: 'monthly_period' | 'annual_period'
  idempotency_key?: string | null
}
type ChangeResellerTierRequest = {
  tier_id: string
  billing_period?: 'monthly_period' | 'annual_period'
  idempotency_key?: string | null
}
type ResellerTierEconomics = {
  monthly_price_usd: number
  annual_price_usd: number | null
  included_minutes_per_month: number
  overage_price_per_minute_usd: number | null
  max_phone_numbers: number
  concurrent_calls: number
  max_active_locations: number
  max_customer_facing_agents: number
  max_team_members: number
  assistant_daily_messages: number
}
type ResellerTierResponse = {
  tier_id: string
  display_name: string
  currency:
    | 'USD'
    | 'EUR'
    | 'GBP'
    | 'PLN'
    | 'CAD'
    | 'AUD'
    | 'CHF'
    | 'SEK'
    | 'NOK'
    | 'DKK'
    | 'ISK'
    | 'CZK'
    | 'HUF'
    | 'RON'
    | 'BGN'
    | 'JPY'
    | 'CNY'
    | 'TWD'
    | 'INR'
    | 'BRL'
    | 'MXN'
    | 'KRW'
    | 'SGD'
    | 'HKD'
    | 'NZD'
    | 'ZAR'
    | 'AED'
    | 'SAR'
    | 'QAR'
    | 'KWD'
    | 'ILS'
    | 'TRY'
    | 'THB'
    | 'IDR'
    | 'MYR'
    | 'PHP'
    | 'VND'
    | 'BDT'
    | 'RUB'
    | 'UAH'
    | 'CLP'
    | 'COP'
    | 'ARS'
    | 'PEN'
    | 'EGP'
    | 'NGN'
    | 'KES'
    | 'PKR'
    | 'GEL'
  tier_economics: ResellerTierEconomics
}
type ResellerInvoiceStatus = 'paid' | 'open' | 'void'
type ResellerInvoiceSummary = {
  invoice_id: string
  workspace_id: string | null
  workspace_name: string
  status: ResellerInvoiceStatus
  amount_cents: number
  currency: string
  created_unix: number
  paid_unix?: number | null
  pay_url?: string | null
  pdf_url?: string | null
}
type ResellerInvoicesResponse = {
  invoices: ResellerInvoiceSummary[]
  next_cursor?: string | null
  has_more?: boolean
}
type ResellerInvoiceLineKind = 'plan' | 'telephony' | 'overage' | 'proration' | 'adjustment'
type ResellerInvoiceLine = {
  kind: ResellerInvoiceLineKind
  description: string
  quantity?: number | null
  amount_cents: number
  period_start_unix: number
  period_end_unix: number
}
type ResellerInvoiceDetail = {
  invoice_id: string
  workspace_id: string | null
  workspace_name: string
  status: ResellerInvoiceStatus
  amount_cents: number
  currency: string
  created_unix: number
  paid_unix?: number | null
  pay_url?: string | null
  pdf_url?: string | null
  lines: ResellerInvoiceLine[]
}
type ResellerUpcomingPayment = {
  workspace_id: string
  workspace_name: string
  subscription: ResellerWorkspaceSubscription
  plan_usd: number
  overage_so_far_usd: number
}
type ResellerUpcomingPaymentsResponse = { payments: ResellerUpcomingPayment[] }
type CreateBulkOperationRequest = {
  operation: string
  idempotency_key: string
  rows: { [key: string]: unknown }[]
}
type BulkOperationStatus = 'pending' | 'running' | 'completed' | 'completed_with_errors' | 'failed'
type BulkOperationError = { code: string; message: string }
type BulkOperationCounts = { total: number; succeeded: number; failed: number; pending: number }
type BulkRowStatus = 'pending' | 'running' | 'succeeded' | 'failed'
type BulkOperationRowResponse = {
  row: number
  status: BulkRowStatus
  workspace_id?: string | null
  error?: BulkOperationError | null
  result?: { [key: string]: unknown } | null
}
type BulkOperationResponse = {
  batch_id: string
  operation: string
  status: BulkOperationStatus
  error?: BulkOperationError | null
  counts: BulkOperationCounts
  created_at_unix: number
  updated_at_unix: number
  completed_at_unix?: number | null
  rows: BulkOperationRowResponse[]
}
type BulkOperationSummary = {
  batch_id: string
  operation: string
  status: BulkOperationStatus
  error?: BulkOperationError | null
  counts: BulkOperationCounts
  created_at_unix: number
  updated_at_unix: number
  completed_at_unix?: number | null
}
type BulkOperationsResponse = {
  bulk_operations: BulkOperationSummary[]
  next_cursor?: string | null
  has_more?: boolean
}
type BodySmbCancelTeamInvite = { email: string }
type BodySmbUpdateTeamMemberRole = { role: 'workspace_admin' | 'workspace_member' }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/v1/history': {
      $get:
        | {
            input: {
              query: {
                page_size?: unknown
                start_after_history_item_id?: unknown
                voice_id?: unknown
                model_id?: unknown
                date_before_unix?: unknown
                date_after_unix?: unknown
                sort_direction?: unknown
                search?: unknown
                source?: unknown
                sources?: ('TTS' | 'STS' | 'Flows')[] | null
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: GetSpeechHistoryResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                page_size?: unknown
                start_after_history_item_id?: unknown
                voice_id?: unknown
                model_id?: unknown
                date_before_unix?: unknown
                date_after_unix?: unknown
                sort_direction?: unknown
                search?: unknown
                source?: unknown
                sources?: ('TTS' | 'STS' | 'Flows')[] | null
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/history/:history_item_id': {
      $get:
        | {
            input: { param: { history_item_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: SpeechHistoryItemResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { history_item_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { history_item_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: DeleteHistoryItemResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { history_item_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/history/:history_item_id/audio': {
      $get:
        | {
            input: { param: { history_item_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { history_item_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/history/download': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyDownloadHistoryItemsV1HistoryDownloadPost
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyDownloadHistoryItemsV1HistoryDownloadPost
            }
            output: { error?: string; message?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyDownloadHistoryItemsV1HistoryDownloadPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/sound-generation': {
      $post:
        | {
            input: { query: { output_format?: unknown; enable_logging?: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: BodySoundGenerationV1SoundGenerationPost }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { query: { output_format?: unknown; enable_logging?: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: BodySoundGenerationV1SoundGenerationPost }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/audio-isolation': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              form: BodyAudioIsolationV1AudioIsolationPost
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              form: BodyAudioIsolationV1AudioIsolationPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/audio-isolation/history': {
      $get:
        | {
            input: { query: { page_size?: unknown; page?: unknown; search?: unknown } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: GetAudioIsolationHistoryResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { page_size?: unknown; page?: unknown; search?: unknown } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/audio-isolation/history/:history_item_id': {
      $delete:
        | {
            input: { param: { history_item_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { history_item_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/audio-isolation/stream': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              form: BodyAudioIsolationStreamV1AudioIsolationStreamPost
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              form: BodyAudioIsolationStreamV1AudioIsolationStreamPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/audio-effects/catalog': {
      $get:
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: AudioEffectsCatalogResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/voices/:voice_id/samples/:sample_id': {
      $delete:
        | {
            input: { param: { voice_id: string; sample_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: DeleteSampleResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { voice_id: string; sample_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/voices/:voice_id/samples/:sample_id/audio': {
      $get:
        | {
            input: { param: { voice_id: string; sample_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { voice_id: string; sample_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/text-to-speech/:voice_id': {
      $post:
        | {
            input: { param: { voice_id: string } } & {
              query: {
                enable_logging?: string
                optimize_streaming_latency?: unknown
                output_format?:
                  | 'alaw_8000'
                  | 'mp3_22050_32'
                  | 'mp3_24000_48'
                  | 'mp3_44100_128'
                  | 'mp3_44100_192'
                  | 'mp3_44100_32'
                  | 'mp3_44100_64'
                  | 'mp3_44100_96'
                  | 'opus_48000_128'
                  | 'opus_48000_192'
                  | 'opus_48000_32'
                  | 'opus_48000_64'
                  | 'opus_48000_96'
                  | 'pcm_16000'
                  | 'pcm_22050'
                  | 'pcm_24000'
                  | 'pcm_32000'
                  | 'pcm_44100'
                  | 'pcm_48000'
                  | 'pcm_8000'
                  | 'ulaw_8000'
                  | 'wav_16000'
                  | 'wav_22050'
                  | 'wav_24000'
                  | 'wav_32000'
                  | 'wav_44100'
                  | 'wav_48000'
                  | 'wav_8000'
              }
            } & { header: { 'xi-api-key'?: unknown } } & { json: BodyTextToSpeechFull }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { voice_id: string } } & {
              query: {
                enable_logging?: string
                optimize_streaming_latency?: unknown
                output_format?:
                  | 'alaw_8000'
                  | 'mp3_22050_32'
                  | 'mp3_24000_48'
                  | 'mp3_44100_128'
                  | 'mp3_44100_192'
                  | 'mp3_44100_32'
                  | 'mp3_44100_64'
                  | 'mp3_44100_96'
                  | 'opus_48000_128'
                  | 'opus_48000_192'
                  | 'opus_48000_32'
                  | 'opus_48000_64'
                  | 'opus_48000_96'
                  | 'pcm_16000'
                  | 'pcm_22050'
                  | 'pcm_24000'
                  | 'pcm_32000'
                  | 'pcm_44100'
                  | 'pcm_48000'
                  | 'pcm_8000'
                  | 'ulaw_8000'
                  | 'wav_16000'
                  | 'wav_22050'
                  | 'wav_24000'
                  | 'wav_32000'
                  | 'wav_44100'
                  | 'wav_48000'
                  | 'wav_8000'
              }
            } & { header: { 'xi-api-key'?: unknown } } & { json: BodyTextToSpeechFull }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/text-to-speech/:voice_id/with-timestamps': {
      $post:
        | {
            input: { param: { voice_id: string } } & {
              query: {
                enable_logging?: string
                optimize_streaming_latency?: unknown
                output_format?:
                  | 'alaw_8000'
                  | 'mp3_22050_32'
                  | 'mp3_24000_48'
                  | 'mp3_44100_128'
                  | 'mp3_44100_192'
                  | 'mp3_44100_32'
                  | 'mp3_44100_64'
                  | 'mp3_44100_96'
                  | 'opus_48000_128'
                  | 'opus_48000_192'
                  | 'opus_48000_32'
                  | 'opus_48000_64'
                  | 'opus_48000_96'
                  | 'pcm_16000'
                  | 'pcm_22050'
                  | 'pcm_24000'
                  | 'pcm_32000'
                  | 'pcm_44100'
                  | 'pcm_48000'
                  | 'pcm_8000'
                  | 'ulaw_8000'
                  | 'wav_16000'
                  | 'wav_22050'
                  | 'wav_24000'
                  | 'wav_32000'
                  | 'wav_44100'
                  | 'wav_48000'
                  | 'wav_8000'
              }
            } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyTextToSpeechFullWithTimestamps
            }
            output: AudioWithTimestampsResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { voice_id: string } } & {
              query: {
                enable_logging?: string
                optimize_streaming_latency?: unknown
                output_format?:
                  | 'alaw_8000'
                  | 'mp3_22050_32'
                  | 'mp3_24000_48'
                  | 'mp3_44100_128'
                  | 'mp3_44100_192'
                  | 'mp3_44100_32'
                  | 'mp3_44100_64'
                  | 'mp3_44100_96'
                  | 'opus_48000_128'
                  | 'opus_48000_192'
                  | 'opus_48000_32'
                  | 'opus_48000_64'
                  | 'opus_48000_96'
                  | 'pcm_16000'
                  | 'pcm_22050'
                  | 'pcm_24000'
                  | 'pcm_32000'
                  | 'pcm_44100'
                  | 'pcm_48000'
                  | 'pcm_8000'
                  | 'ulaw_8000'
                  | 'wav_16000'
                  | 'wav_22050'
                  | 'wav_24000'
                  | 'wav_32000'
                  | 'wav_44100'
                  | 'wav_48000'
                  | 'wav_8000'
              }
            } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyTextToSpeechFullWithTimestamps
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/text-to-speech/:voice_id/stream': {
      $post:
        | {
            input: { param: { voice_id: string } } & {
              query: {
                enable_logging?: string
                optimize_streaming_latency?: unknown
                output_format?:
                  | 'mp3_22050_32'
                  | 'mp3_24000_48'
                  | 'mp3_44100_32'
                  | 'mp3_44100_64'
                  | 'mp3_44100_96'
                  | 'mp3_44100_128'
                  | 'mp3_44100_192'
                  | 'pcm_8000'
                  | 'pcm_16000'
                  | 'pcm_22050'
                  | 'pcm_24000'
                  | 'pcm_32000'
                  | 'pcm_44100'
                  | 'pcm_48000'
                  | 'ulaw_8000'
                  | 'alaw_8000'
                  | 'opus_48000_32'
                  | 'opus_48000_64'
                  | 'opus_48000_96'
                  | 'opus_48000_128'
                  | 'opus_48000_192'
              }
            } & { header: { 'xi-api-key'?: unknown } } & { json: BodyTextToSpeechStream }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { voice_id: string } } & {
              query: {
                enable_logging?: string
                optimize_streaming_latency?: unknown
                output_format?:
                  | 'mp3_22050_32'
                  | 'mp3_24000_48'
                  | 'mp3_44100_32'
                  | 'mp3_44100_64'
                  | 'mp3_44100_96'
                  | 'mp3_44100_128'
                  | 'mp3_44100_192'
                  | 'pcm_8000'
                  | 'pcm_16000'
                  | 'pcm_22050'
                  | 'pcm_24000'
                  | 'pcm_32000'
                  | 'pcm_44100'
                  | 'pcm_48000'
                  | 'ulaw_8000'
                  | 'alaw_8000'
                  | 'opus_48000_32'
                  | 'opus_48000_64'
                  | 'opus_48000_96'
                  | 'opus_48000_128'
                  | 'opus_48000_192'
              }
            } & { header: { 'xi-api-key'?: unknown } } & { json: BodyTextToSpeechStream }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/text-to-speech/:voice_id/stream/with-timestamps': {
      $post:
        | {
            input: { param: { voice_id: string } } & {
              query: {
                enable_logging?: string
                optimize_streaming_latency?: unknown
                output_format?:
                  | 'mp3_22050_32'
                  | 'mp3_24000_48'
                  | 'mp3_44100_32'
                  | 'mp3_44100_64'
                  | 'mp3_44100_96'
                  | 'mp3_44100_128'
                  | 'mp3_44100_192'
                  | 'pcm_8000'
                  | 'pcm_16000'
                  | 'pcm_22050'
                  | 'pcm_24000'
                  | 'pcm_32000'
                  | 'pcm_44100'
                  | 'pcm_48000'
                  | 'ulaw_8000'
                  | 'alaw_8000'
                  | 'opus_48000_32'
                  | 'opus_48000_64'
                  | 'opus_48000_96'
                  | 'opus_48000_128'
                  | 'opus_48000_192'
              }
            } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyTextToSpeechStreamWithTimestamps
            }
            output: StreamingAudioChunkWithTimestampsResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { voice_id: string } } & {
              query: {
                enable_logging?: string
                optimize_streaming_latency?: unknown
                output_format?:
                  | 'mp3_22050_32'
                  | 'mp3_24000_48'
                  | 'mp3_44100_32'
                  | 'mp3_44100_64'
                  | 'mp3_44100_96'
                  | 'mp3_44100_128'
                  | 'mp3_44100_192'
                  | 'pcm_8000'
                  | 'pcm_16000'
                  | 'pcm_22050'
                  | 'pcm_24000'
                  | 'pcm_32000'
                  | 'pcm_44100'
                  | 'pcm_48000'
                  | 'ulaw_8000'
                  | 'alaw_8000'
                  | 'opus_48000_32'
                  | 'opus_48000_64'
                  | 'opus_48000_96'
                  | 'opus_48000_128'
                  | 'opus_48000_192'
              }
            } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyTextToSpeechStreamWithTimestamps
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/text-to-dialogue': {
      $post:
        | {
            input: { query: { output_format?: unknown; enable_logging?: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: BodyTextToDialogueMultiVoiceV1TextToDialoguePost }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { query: { output_format?: unknown; enable_logging?: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: BodyTextToDialogueMultiVoiceV1TextToDialoguePost }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/text-to-dialogue/stream': {
      $post:
        | {
            input: { query: { output_format?: AllowedOutputFormats; enable_logging?: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPost }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { query: { output_format?: AllowedOutputFormats; enable_logging?: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPost }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/text-to-dialogue/stream/with-timestamps': {
      $post:
        | {
            input: { query: { output_format?: AllowedOutputFormats; enable_logging?: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: BodyTextToDialogueStreamWithTimestamps }
            output: StreamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { output_format?: AllowedOutputFormats; enable_logging?: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: BodyTextToDialogueStreamWithTimestamps }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/text-to-dialogue/with-timestamps': {
      $post:
        | {
            input: { query: { output_format?: unknown; enable_logging?: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: BodyTextToDialogueFullWithTimestamps }
            output: AudioWithTimestampsAndVoiceSegmentsResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { output_format?: unknown; enable_logging?: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: BodyTextToDialogueFullWithTimestamps }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/voice-changer/:voice_id': {
      $post:
        | {
            input: { param: { voice_id: string } } & {
              query: {
                enable_logging?: string
                optimize_streaming_latency?: unknown
                output_format?:
                  | 'alaw_8000'
                  | 'mp3_22050_32'
                  | 'mp3_24000_48'
                  | 'mp3_44100_128'
                  | 'mp3_44100_192'
                  | 'mp3_44100_32'
                  | 'mp3_44100_64'
                  | 'mp3_44100_96'
                  | 'opus_48000_128'
                  | 'opus_48000_192'
                  | 'opus_48000_32'
                  | 'opus_48000_64'
                  | 'opus_48000_96'
                  | 'pcm_16000'
                  | 'pcm_22050'
                  | 'pcm_24000'
                  | 'pcm_32000'
                  | 'pcm_44100'
                  | 'pcm_48000'
                  | 'pcm_8000'
                  | 'ulaw_8000'
                  | 'wav_16000'
                  | 'wav_22050'
                  | 'wav_24000'
                  | 'wav_32000'
                  | 'wav_44100'
                  | 'wav_48000'
                  | 'wav_8000'
              }
            } & { header: { 'xi-api-key'?: unknown } } & {
              form: BodyVoiceChangerV1VoiceChangerVoiceIdPost
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { voice_id: string } } & {
              query: {
                enable_logging?: string
                optimize_streaming_latency?: unknown
                output_format?:
                  | 'alaw_8000'
                  | 'mp3_22050_32'
                  | 'mp3_24000_48'
                  | 'mp3_44100_128'
                  | 'mp3_44100_192'
                  | 'mp3_44100_32'
                  | 'mp3_44100_64'
                  | 'mp3_44100_96'
                  | 'opus_48000_128'
                  | 'opus_48000_192'
                  | 'opus_48000_32'
                  | 'opus_48000_64'
                  | 'opus_48000_96'
                  | 'pcm_16000'
                  | 'pcm_22050'
                  | 'pcm_24000'
                  | 'pcm_32000'
                  | 'pcm_44100'
                  | 'pcm_48000'
                  | 'pcm_8000'
                  | 'ulaw_8000'
                  | 'wav_16000'
                  | 'wav_22050'
                  | 'wav_24000'
                  | 'wav_32000'
                  | 'wav_44100'
                  | 'wav_48000'
                  | 'wav_8000'
              }
            } & { header: { 'xi-api-key'?: unknown } } & {
              form: BodyVoiceChangerV1VoiceChangerVoiceIdPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/voice-changer/:voice_id/stream': {
      $post:
        | {
            input: { param: { voice_id: string } } & {
              query: {
                enable_logging?: string
                optimize_streaming_latency?: unknown
                output_format?:
                  | 'mp3_22050_32'
                  | 'mp3_24000_48'
                  | 'mp3_44100_32'
                  | 'mp3_44100_64'
                  | 'mp3_44100_96'
                  | 'mp3_44100_128'
                  | 'mp3_44100_192'
                  | 'pcm_8000'
                  | 'pcm_16000'
                  | 'pcm_22050'
                  | 'pcm_24000'
                  | 'pcm_32000'
                  | 'pcm_44100'
                  | 'pcm_48000'
                  | 'ulaw_8000'
                  | 'alaw_8000'
                  | 'opus_48000_32'
                  | 'opus_48000_64'
                  | 'opus_48000_96'
                  | 'opus_48000_128'
                  | 'opus_48000_192'
              }
            } & { header: { 'xi-api-key'?: unknown } } & {
              form: BodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPost
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { voice_id: string } } & {
              query: {
                enable_logging?: string
                optimize_streaming_latency?: unknown
                output_format?:
                  | 'mp3_22050_32'
                  | 'mp3_24000_48'
                  | 'mp3_44100_32'
                  | 'mp3_44100_64'
                  | 'mp3_44100_96'
                  | 'mp3_44100_128'
                  | 'mp3_44100_192'
                  | 'pcm_8000'
                  | 'pcm_16000'
                  | 'pcm_22050'
                  | 'pcm_24000'
                  | 'pcm_32000'
                  | 'pcm_44100'
                  | 'pcm_48000'
                  | 'ulaw_8000'
                  | 'alaw_8000'
                  | 'opus_48000_32'
                  | 'opus_48000_64'
                  | 'opus_48000_96'
                  | 'opus_48000_128'
                  | 'opus_48000_192'
              }
            } & { header: { 'xi-api-key'?: unknown } } & {
              form: BodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/text-to-voice/create-previews': {
      $post:
        | {
            input: { query: { output_format?: AllowedOutputFormats } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: VoicePreviewsRequestModel }
            output: VoicePreviewsResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { output_format?: AllowedOutputFormats } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: VoicePreviewsRequestModel }
            output: {}
            outputFormat: string
            status: 409
          }
        | {
            input: { query: { output_format?: AllowedOutputFormats } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: VoicePreviewsRequestModel }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/text-to-voice': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyCreateANewVoiceFromVoicePreviewV1TextToVoicePost
            }
            output: VoiceResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyCreateANewVoiceFromVoicePreviewV1TextToVoicePost
            }
            output: {}
            outputFormat: string
            status: 409
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyCreateANewVoiceFromVoicePreviewV1TextToVoicePost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/text-to-voice/design': {
      $post:
        | {
            input: { query: { output_format?: AllowedOutputFormats } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: VoiceDesignRequestModel }
            output: VoicePreviewsResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { output_format?: AllowedOutputFormats } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: VoiceDesignRequestModel }
            output: {}
            outputFormat: string
            status: 409
          }
        | {
            input: { query: { output_format?: AllowedOutputFormats } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: VoiceDesignRequestModel }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/text-to-voice/:voice_id/remix': {
      $post:
        | {
            input: { param: { voice_id: string } } & {
              query: { output_format?: AllowedOutputFormats }
            } & { header: { 'xi-api-key'?: unknown } } & { json: VoiceRemixRequestModel }
            output: VoicePreviewsResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { voice_id: string } } & {
              query: { output_format?: AllowedOutputFormats }
            } & { header: { 'xi-api-key'?: unknown } } & { json: VoiceRemixRequestModel }
            output: {}
            outputFormat: string
            status: 409
          }
        | {
            input: { param: { voice_id: string } } & {
              query: { output_format?: AllowedOutputFormats }
            } & { header: { 'xi-api-key'?: unknown } } & { json: VoiceRemixRequestModel }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/text-to-voice/:generated_voice_id/stream': {
      $get:
        | {
            input: { param: { generated_voice_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { generated_voice_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/user': {
      $get:
        | {
            input: { query: { include_picture?: string } } & { header: { 'xi-api-key'?: unknown } }
            output: UserResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { include_picture?: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/user/subscription': {
      $get:
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: ExtendedSubscriptionResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/voices/collections': {
      $get:
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: GetUserVoiceCollectionsResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyCreateVoiceCollectionV1VoicesCollectionsPost
            }
            output: UserVoiceCollectionResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyCreateVoiceCollectionV1VoicesCollectionsPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/voices/collections/:collection_id': {
      $get:
        | {
            input: { param: { collection_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: UserVoiceCollectionResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { collection_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { collection_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatch
            }
            output: UserVoiceCollectionResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { collection_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatch
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { collection_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: DeleteUserVoiceCollectionResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { collection_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/voices/collections/:collection_id/voice/:voice_id': {
      $post:
        | {
            input: { param: { collection_id: string; voice_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: AddVoiceToUserVoiceCollectionResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { collection_id: string; voice_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { collection_id: string; voice_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: RemoveVoiceFromUserVoiceCollectionResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { collection_id: string; voice_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/voices/settings/default': {
      $get: { input: {}; output: VoiceSettingsResponseModel; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/v1/voices/:voice_id/settings': {
      $get:
        | {
            input: { param: { voice_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: VoiceSettingsResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { voice_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/voices/:voice_id/settings/edit': {
      $post:
        | {
            input: { param: { voice_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: VoiceSettingsResponseModel
            }
            output: EditVoiceSettingsResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { voice_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: VoiceSettingsResponseModel
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/voices/accents': {
      $get:
        | {
            input: { query: { language?: unknown; model_id?: unknown } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: GetVoiceAccentsResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { language?: unknown; model_id?: unknown } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/voices': {
      $get:
        | {
            input: { query: { show_legacy?: unknown } } & { header: { 'xi-api-key'?: unknown } }
            output: GetVoicesResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { show_legacy?: unknown } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/voices/:voice_id': {
      $get:
        | {
            input: { param: { voice_id: string } } & { query: { with_settings?: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: VoiceResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { voice_id: string } } & { query: { with_settings?: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { voice_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: DeleteVoiceResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { voice_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/voices/:voice_id/edit': {
      $post:
        | {
            input: { param: { voice_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              form: BodyEditVoiceV1VoicesVoiceIdEditPost
            }
            output: EditVoiceResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { voice_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              form: BodyEditVoiceV1VoicesVoiceIdEditPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v2/voices': {
      $get:
        | {
            input: {
              query: {
                next_page_token?: unknown
                page_size?: unknown
                search?: unknown
                sort?: unknown
                sort_direction?: unknown
                voice_type?: unknown
                category?: unknown
                fine_tuning_state?: unknown
                collection_id?: unknown
                gender?: unknown
                age?: unknown
                language?: string[] | null
                accent?: unknown
                use_cases?: string[] | null
                min_notice_period_days?: unknown
                include_custom_rates?: unknown
                include_live_moderated?: unknown
                high_quality?: unknown
                include_total_count?: string
                voice_ids?: string[] | null
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: GetVoicesV2ResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                next_page_token?: unknown
                page_size?: unknown
                search?: unknown
                sort?: unknown
                sort_direction?: unknown
                voice_type?: unknown
                category?: unknown
                fine_tuning_state?: unknown
                collection_id?: unknown
                gender?: unknown
                age?: unknown
                language?: string[] | null
                accent?: unknown
                use_cases?: string[] | null
                min_notice_period_days?: unknown
                include_custom_rates?: unknown
                include_live_moderated?: unknown
                high_quality?: unknown
                include_total_count?: string
                voice_ids?: string[] | null
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/voices/:voice_id/replicate-to-isolated-environment': {
      $post:
        | {
            input: { param: { voice_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: ReplicateVoiceToIsolatedEnvironmentRequestModel
            }
            output: ReplicateVoiceToIsolatedEnvironmentResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { voice_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: ReplicateVoiceToIsolatedEnvironmentRequestModel
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/voices/add': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { form: BodyAddVoiceV1VoicesAddPost }
            output: AddVoiceIVCResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { form: BodyAddVoiceV1VoicesAddPost }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/voices/add/:public_user_id/:voice_id': {
      $post:
        | {
            input: { param: { public_user_id: string; voice_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: BodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPost }
            output: AddVoiceResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { public_user_id: string; voice_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: BodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPost }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/studio/podcasts': {
      $post:
        | {
            input: { header: { 'safety-identifier'?: unknown; 'xi-api-key'?: unknown } } & {
              json: BodyCreatePodcastV1StudioPodcastsPost
            }
            output: PodcastProjectResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'safety-identifier'?: unknown; 'xi-api-key'?: unknown } } & {
              json: BodyCreatePodcastV1StudioPodcastsPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/studio/projects/:project_id/pronunciation-dictionaries': {
      $post:
        | {
            input: { param: { project_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyCreatePronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPost
            }
            output: CreatePronunciationDictionaryResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyCreatePronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/studio/projects': {
      $get:
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: GetProjectsResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              form: BodyCreateStudioProjectV1StudioProjectsPost
            }
            output: AddProjectResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              form: BodyCreateStudioProjectV1StudioProjectsPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/studio/projects/:project_id': {
      $post:
        | {
            input: { param: { project_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyUpdateStudioProjectV1StudioProjectsProjectIdPost
            }
            output: EditProjectResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyUpdateStudioProjectV1StudioProjectsProjectIdPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: { param: { project_id: string } } & { query: { share_id?: unknown } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: ProjectExtendedResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } } & { query: { share_id?: unknown } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { project_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: DeleteProjectResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/studio/projects/:project_id/content': {
      $post:
        | {
            input: { param: { project_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              form: BodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPost
            }
            output: EditProjectResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              form: BodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/studio/projects/:project_id/convert': {
      $post:
        | {
            input: { param: { project_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: ConvertProjectResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/studio/projects/:project_id/snapshots': {
      $get:
        | {
            input: { param: { project_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: ProjectSnapshotsResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/studio/projects/:project_id/snapshots/:project_snapshot_id': {
      $get:
        | {
            input: { param: { project_id: string; project_snapshot_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: ProjectSnapshotExtendedResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string; project_snapshot_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/studio/projects/:project_id/snapshots/:project_snapshot_id/stream': {
      $post:
        | {
            input: { param: { project_id: string; project_snapshot_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & {
              json: BodyStreamStudioProjectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPost
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { project_id: string; project_snapshot_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & {
              json: BodyStreamStudioProjectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/studio/projects/:project_id/snapshots/:project_snapshot_id/archive': {
      $post:
        | {
            input: { param: { project_id: string; project_snapshot_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { project_id: string; project_snapshot_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/studio/projects/:project_id/chapters': {
      $get:
        | {
            input: { param: { project_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: GetChaptersResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { param: { project_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyCreateChapterV1StudioProjectsProjectIdChaptersPost
            }
            output: AddChapterResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyCreateChapterV1StudioProjectsProjectIdChaptersPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/studio/projects/:project_id/chapters/:chapter_id': {
      $get:
        | {
            input: { param: { project_id: string; chapter_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: ChapterWithContentResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string; chapter_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { param: { project_id: string; chapter_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: BodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPost }
            output: EditChapterResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string; chapter_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: BodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPost }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { project_id: string; chapter_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: DeleteChapterResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string; chapter_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/studio/projects/:project_id/chapters/:chapter_id/convert': {
      $post:
        | {
            input: { param: { project_id: string; chapter_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: ConvertChapterResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string; chapter_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/studio/projects/:project_id/chapters/:chapter_id/snapshots': {
      $get:
        | {
            input: { param: { project_id: string; chapter_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: ChapterSnapshotsResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string; chapter_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/studio/projects/:project_id/chapters/:chapter_id/snapshots/:chapter_snapshot_id': {
      $get:
        | {
            input: {
              param: { project_id: string; chapter_id: string; chapter_snapshot_id: string }
            } & { header: { 'xi-api-key'?: unknown } }
            output: ChapterSnapshotExtendedResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { project_id: string; chapter_id: string; chapter_snapshot_id: string }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/studio/projects/:project_id/chapters/:chapter_id/snapshots/:chapter_snapshot_id/stream': {
      $post:
        | {
            input: {
              param: { project_id: string; chapter_id: string; chapter_snapshot_id: string }
            } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyStreamChapterAudioV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPost
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: { project_id: string; chapter_id: string; chapter_snapshot_id: string }
            } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyStreamChapterAudioV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/studio/projects/:project_id/muted-tracks': {
      $get:
        | {
            input: { param: { project_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: ProjectMutedTracksResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/audio-native': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              form: BodyCreatesAudioNativeEnabledProjectV1AudioNativePost
            }
            output: AudioNativeCreateProjectResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              form: BodyCreatesAudioNativeEnabledProjectV1AudioNativePost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/audio-native/:project_id/settings': {
      $get:
        | {
            input: { param: { project_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: GetAudioNativeProjectSettingsResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/audio-native/:project_id/content': {
      $post:
        | {
            input: { param: { project_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              form: BodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPost
            }
            output: AudioNativeEditContentResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              form: BodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/audio-native/content': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyUpdateAudioNativeContentFromURLV1AudioNativeContentPost
            }
            output: AudioNativeEditContentResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyUpdateAudioNativeContentFromURLV1AudioNativeContentPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/dubbing/project': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              form: BodyCreateDubbingProjectV1DubbingProjectPost
            }
            output: DubbingProjectResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              form: BodyCreateDubbingProjectV1DubbingProjectPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: {
              query: {
                cursor?: unknown
                page_size?: unknown
                status?: unknown
                sort_direction?: 'ASCENDING' | 'DESCENDING'
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: DubbingProjectListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                cursor?: unknown
                page_size?: unknown
                status?: unknown
                sort_direction?: 'ASCENDING' | 'DESCENDING'
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/dubbing/project/:project_id': {
      $get:
        | {
            input: { param: { project_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: DubbingProjectResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { project_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { project_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/dubbing/project/:project_id/language': {
      $post:
        | {
            input: { param: { project_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyCreateDubbingLanguageTargetV1DubbingProjectProjectIdLanguagePost
            }
            output: DubbingLanguageResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { project_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyCreateDubbingLanguageTargetV1DubbingProjectProjectIdLanguagePost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: { param: { project_id: string } } & {
              query: { cursor?: unknown; page_size?: unknown; status?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: DubbingLanguageListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } } & {
              query: { cursor?: unknown; page_size?: unknown; status?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/dubbing/project/:project_id/language/:language_id': {
      $get:
        | {
            input: { param: { project_id: string; language_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: DubbingLanguageResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string; language_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { project_id: string; language_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { project_id: string; language_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/dubbing/project/:project_id/transcript': {
      $get:
        | {
            input: { param: { project_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: DubbingSourceTranscriptResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/dubbing/project/:project_id/transcript/segment/:segment_id': {
      $patch:
        | {
            input: { param: { project_id: string; segment_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: DubbingSegmentUpdateRequest }
            output: DubbingSourceSegmentUpdateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string; segment_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: DubbingSegmentUpdateRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { project_id: string; segment_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: DubbingTranscriptRevisionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string; segment_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/dubbing/project/:project_id/transcript/segments': {
      $patch:
        | {
            input: { param: { project_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: DubbingBulkSegmentUpdateRequest
            }
            output: DubbingBulkSourceSegmentUpdateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: DubbingBulkSegmentUpdateRequest
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/dubbing/project/:project_id/transcript/segment': {
      $post:
        | {
            input: { param: { project_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: DubbingSegmentCreateRequest
            }
            output: DubbingSourceSegmentUpdateResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { project_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: DubbingSegmentCreateRequest
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/dubbing/project/:project_id/language/:language_id/transcript': {
      $get:
        | {
            input: { param: { project_id: string; language_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: DubbingTargetTranscriptResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string; language_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/dubbing/project/:project_id/language/:language_id/transcript/segment/:segment_id': {
      $patch:
        | {
            input: { param: { project_id: string; language_id: string; segment_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: DubbingTargetSegmentUpdateRequest }
            output: DubbingTargetSegmentUpdateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string; language_id: string; segment_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: DubbingTargetSegmentUpdateRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/dubbing/project/:project_id/language/:language_id/transcript/segments': {
      $patch:
        | {
            input: { param: { project_id: string; language_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: DubbingBulkTargetSegmentUpdateRequest }
            output: DubbingBulkTargetSegmentUpdateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_id: string; language_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: DubbingBulkTargetSegmentUpdateRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/dubbing/project/:project_id/language/:language_id/transcript/regenerate': {
      $post:
        | {
            input: { param: { project_id: string; language_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & {
              json: BodyRegenerateDubbingTargetV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegeneratePost
            }
            output: DubbingRegenerateResponse
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { project_id: string; language_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & {
              json: BodyRegenerateDubbingTargetV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegeneratePost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/dubbing/resource/:dubbing_id': {
      $get:
        | {
            input: { param: { dubbing_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: DubbingResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dubbing_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/dubbing/resource/:dubbing_id/language': {
      $post:
        | {
            input: { param: { dubbing_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyAddALanguageToTheResourceV1DubbingResourceDubbingIdLanguagePost
            }
            output: LanguageAddedResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { dubbing_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyAddALanguageToTheResourceV1DubbingResourceDubbingIdLanguagePost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/dubbing/resource/:dubbing_id/speaker/:speaker_id/segment': {
      $post:
        | {
            input: { param: { dubbing_id: string; speaker_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: SegmentCreatePayload }
            output: SegmentCreateResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { dubbing_id: string; speaker_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: SegmentCreatePayload }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/dubbing/resource/:dubbing_id/segment/:segment_id/:language': {
      $patch:
        | {
            input: { param: { dubbing_id: string; segment_id: string; language: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: SegmentUpdatePayload }
            output: SegmentUpdateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dubbing_id: string; segment_id: string; language: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: SegmentUpdatePayload }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/dubbing/resource/:dubbing_id/migrate-segments': {
      $post:
        | {
            input: { param: { dubbing_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyMoveSegmentsBetweenSpeakersV1DubbingResourceDubbingIdMigrateSegmentsPost
            }
            output: SegmentMigrationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dubbing_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyMoveSegmentsBetweenSpeakersV1DubbingResourceDubbingIdMigrateSegmentsPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/dubbing/resource/:dubbing_id/segment/:segment_id': {
      $delete:
        | {
            input: { param: { dubbing_id: string; segment_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: SegmentDeleteResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dubbing_id: string; segment_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/dubbing/resource/:dubbing_id/transcribe': {
      $post:
        | {
            input: { param: { dubbing_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyTranscribesSegmentsV1DubbingResourceDubbingIdTranscribePost
            }
            output: SegmentTranscriptionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dubbing_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyTranscribesSegmentsV1DubbingResourceDubbingIdTranscribePost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/dubbing/resource/:dubbing_id/translate': {
      $post:
        | {
            input: { param: { dubbing_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyTranslatesAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdTranslatePost
            }
            output: SegmentTranslationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dubbing_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyTranslatesAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdTranslatePost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/dubbing/resource/:dubbing_id/dub': {
      $post:
        | {
            input: { param: { dubbing_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyDubsAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdDubPost
            }
            output: SegmentDubResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dubbing_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyDubsAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdDubPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/dubbing/resource/:dubbing_id/speaker/:speaker_id': {
      $patch:
        | {
            input: { param: { dubbing_id: string; speaker_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & {
              json: BodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatch
            }
            output: SpeakerUpdatedResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dubbing_id: string; speaker_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & {
              json: BodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatch
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/dubbing/resource/:dubbing_id/speaker': {
      $post:
        | {
            input: { param: { dubbing_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyCreateANewSpeakerV1DubbingResourceDubbingIdSpeakerPost
            }
            output: SpeakerCreatedResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dubbing_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyCreateANewSpeakerV1DubbingResourceDubbingIdSpeakerPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/dubbing/resource/:dubbing_id/speaker/:speaker_id/similar-voices': {
      $get:
        | {
            input: { param: { dubbing_id: string; speaker_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: SimilarVoicesForSpeakerResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dubbing_id: string; speaker_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/dubbing/resource/:dubbing_id/render/:language': {
      $post:
        | {
            input: { param: { dubbing_id: string; language: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & {
              json: BodyRenderAudioOrVideoForTheGivenLanguageV1DubbingResourceDubbingIdRenderLanguagePost
            }
            output: DubbingRenderResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dubbing_id: string; language: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & {
              json: BodyRenderAudioOrVideoForTheGivenLanguageV1DubbingResourceDubbingIdRenderLanguagePost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/dubbing': {
      $get:
        | {
            input: {
              query: {
                cursor?: unknown
                page_size?: unknown
                dubbing_status?: 'dubbing' | 'dubbed' | 'failed'
                dubbing_statuses?:
                  | ('queued' | 'preparing' | 'dubbing' | 'dubbed' | 'failed')[]
                  | null
                dubbing_models?: ('dubbing_v1' | 'dubbing_v2')[] | null
                target_language_codes?: string[] | null
                creation_sources?: ('flow_node' | 'dubbing_ui' | 'dubbing_api')[] | null
                filter_by_creator?: 'personal' | 'others' | 'all'
                order_by?: 'created_at' | 'name'
                order_direction?: 'DESCENDING' | 'ASCENDING'
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: DubbingMetadataPageResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                cursor?: unknown
                page_size?: unknown
                dubbing_status?: 'dubbing' | 'dubbed' | 'failed'
                dubbing_statuses?:
                  | ('queued' | 'preparing' | 'dubbing' | 'dubbed' | 'failed')[]
                  | null
                dubbing_models?: ('dubbing_v1' | 'dubbing_v2')[] | null
                target_language_codes?: string[] | null
                creation_sources?: ('flow_node' | 'dubbing_ui' | 'dubbing_api')[] | null
                filter_by_creator?: 'personal' | 'others' | 'all'
                order_by?: 'created_at' | 'name'
                order_direction?: 'DESCENDING' | 'ASCENDING'
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              form: BodyDubAVideoOrAnAudioFileV1DubbingPost
            }
            output: DoDubbingResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              form: BodyDubAVideoOrAnAudioFileV1DubbingPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/dubbing/:dubbing_id': {
      $get:
        | {
            input: { param: { dubbing_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: DubbingMetadataResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dubbing_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { dubbing_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: DeleteDubbingResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dubbing_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/dubbing/:dubbing_id/audio/:language_code': {
      $get:
        | {
            input: { param: { dubbing_id: string; language_code: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { dubbing_id: string; language_code: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { dubbing_id: string; language_code: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { dubbing_id: string; language_code: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { dubbing_id: string; language_code: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: {}
            outputFormat: string
            status: 425
          }
    }
  } & {
    '/v1/dubbing/:dubbing_id/transcript/:language_code': {
      $get:
        | {
            input: { param: { dubbing_id: string; language_code: string } } & {
              query: { format_type?: 'srt' | 'webvtt' | 'json' }
            } & { header: { 'xi-api-key'?: unknown } }
            output: DubbingTranscriptResponseModel | string
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dubbing_id: string; language_code: string } } & {
              query: { format_type?: 'srt' | 'webvtt' | 'json' }
            } & { header: { 'xi-api-key'?: unknown } }
            output: string
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { dubbing_id: string; language_code: string } } & {
              query: { format_type?: 'srt' | 'webvtt' | 'json' }
            } & { header: { 'xi-api-key'?: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { dubbing_id: string; language_code: string } } & {
              query: { format_type?: 'srt' | 'webvtt' | 'json' }
            } & { header: { 'xi-api-key'?: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { dubbing_id: string; language_code: string } } & {
              query: { format_type?: 'srt' | 'webvtt' | 'json' }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { dubbing_id: string; language_code: string } } & {
              query: { format_type?: 'srt' | 'webvtt' | 'json' }
            } & { header: { 'xi-api-key'?: unknown } }
            output: {}
            outputFormat: string
            status: 425
          }
    }
  } & {
    '/v1/dubbing/:dubbing_id/transcripts/:language_code/format/:format_type': {
      $get:
        | {
            input: {
              param: {
                dubbing_id: string
                language_code: string
                format_type: 'srt' | 'webvtt' | 'json'
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: DubbingTranscriptsResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                dubbing_id: string
                language_code: string
                format_type: 'srt' | 'webvtt' | 'json'
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/models': {
      $get:
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: ModelResponseModel[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/content-provenance/watermark': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              form: BodyCheckWatermarkV1ContentProvenanceWatermarkPost
            }
            output: WatermarkCheck
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              form: BodyCheckWatermarkV1ContentProvenanceWatermarkPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/similar-voices': {
      $post:
        | {
            input: {
              query: {
                category?: unknown
                gender?: unknown
                age?: unknown
                use_cases?: string[] | null
                min_notice_period_days?: unknown
                include_custom_rates?: unknown
                include_live_moderated?: unknown
                owner_id?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } } & {
              form: BodyGetSimilarLibraryVoicesV1SimilarVoicesPost
            }
            output: GetLibraryVoicesResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                category?: unknown
                gender?: unknown
                age?: unknown
                use_cases?: string[] | null
                min_notice_period_days?: unknown
                include_custom_rates?: unknown
                include_live_moderated?: unknown
                owner_id?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } } & {
              form: BodyGetSimilarLibraryVoicesV1SimilarVoicesPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/shared-voices': {
      $get:
        | {
            input: {
              query: {
                page_size?: unknown
                category?: unknown
                gender?: unknown
                age?: unknown
                accent?: unknown
                language?: unknown
                locale?: unknown
                search?: unknown
                use_cases?: string[] | null
                descriptives?: string[] | null
                featured?: string
                min_notice_period_days?: unknown
                include_custom_rates?: unknown
                include_live_moderated?: unknown
                reader_app_enabled?: string
                owner_id?: unknown
                sort?: unknown
                page?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: GetLibraryVoicesResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                page_size?: unknown
                category?: unknown
                gender?: unknown
                age?: unknown
                accent?: unknown
                language?: unknown
                locale?: unknown
                search?: unknown
                use_cases?: string[] | null
                descriptives?: string[] | null
                featured?: string
                min_notice_period_days?: unknown
                include_custom_rates?: unknown
                include_live_moderated?: unknown
                reader_app_enabled?: string
                owner_id?: unknown
                sort?: unknown
                page?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/usage/character-stats': {
      $get:
        | {
            input: {
              query: {
                start_unix: unknown
                end_unix: unknown
                include_workspace_metrics?: string
                breakdown_type?: BreakdownTypes
                aggregation_interval?: UsageAggregationInterval
                aggregation_bucket_size?: unknown
                metric?: MetricType
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: UsageCharactersResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                start_unix: unknown
                end_unix: unknown
                include_workspace_metrics?: string
                breakdown_type?: BreakdownTypes
                aggregation_interval?: UsageAggregationInterval
                aggregation_bucket_size?: unknown
                metric?: MetricType
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/pronunciation-dictionaries/add-from-file': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              form: BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePost
            }
            output: AddPronunciationDictionaryResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              form: BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/pronunciation-dictionaries/add-from-rules': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPost
            }
            output: AddPronunciationDictionaryResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/pronunciation-dictionaries/:pronunciation_dictionary_id': {
      $patch:
        | {
            input: { param: { pronunciation_dictionary_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & {
              json: BodyUpdatePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatch
            }
            output: GetPronunciationDictionaryMetadataResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pronunciation_dictionary_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & {
              json: BodyUpdatePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatch
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: { param: { pronunciation_dictionary_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: GetPronunciationDictionaryWithRulesResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pronunciation_dictionary_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/pronunciation-dictionaries/:pronunciation_dictionary_id/set-rules': {
      $post:
        | {
            input: { param: { pronunciation_dictionary_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & {
              json: BodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPost
            }
            output: PronunciationDictionaryRulesResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pronunciation_dictionary_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & {
              json: BodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/pronunciation-dictionaries/:pronunciation_dictionary_id/add-rules': {
      $post:
        | {
            input: { param: { pronunciation_dictionary_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & {
              json: BodyAddRulesToThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdAddRulesPost
            }
            output: PronunciationDictionaryRulesResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pronunciation_dictionary_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & {
              json: BodyAddRulesToThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdAddRulesPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/pronunciation-dictionaries/:pronunciation_dictionary_id/remove-rules': {
      $post:
        | {
            input: { param: { pronunciation_dictionary_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & {
              json: BodyRemoveRulesFromThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdRemoveRulesPost
            }
            output: PronunciationDictionaryRulesResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pronunciation_dictionary_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & {
              json: BodyRemoveRulesFromThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdRemoveRulesPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/pronunciation-dictionaries/:dictionary_id/:version_id/download': {
      $get:
        | {
            input: { param: { dictionary_id: string; version_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: File
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { dictionary_id: string; version_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/pronunciation-dictionaries': {
      $get:
        | {
            input: {
              query: {
                cursor?: unknown
                page_size?: unknown
                sort?: unknown
                sort_direction?: unknown
                include_archived?: string
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: GetPronunciationDictionariesMetadataResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                cursor?: unknown
                page_size?: unknown
                sort?: unknown
                sort_direction?: unknown
                include_archived?: string
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/workspaces/api-keys/disable': {
      $post:
        | {
            input: { query: { api_key_name: string } } & { header: { 'xi-api-key'?: unknown } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { api_key_name: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/workspaces/api-keys/third-party-disabling': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodySetWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPost
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodySetWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/service-accounts/:service_account_user_id/api-keys': {
      $get:
        | {
            input: { param: { service_account_user_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: WorkspaceApiKeyListResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { service_account_user_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { param: { service_account_user_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & {
              json: BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPost
            }
            output: WorkspaceCreateApiKeyResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { service_account_user_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & {
              json: BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/service-accounts/:service_account_user_id/api-keys/:api_key_id': {
      $patch:
        | {
            input: { param: { service_account_user_id: string; api_key_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & {
              json: BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatch
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { service_account_user_id: string; api_key_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & {
              json: BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatch
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { service_account_user_id: string; api_key_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { service_account_user_id: string; api_key_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/service-accounts/:service_account_user_id/api-keys/:api_key_id/disable': {
      $post:
        | {
            input: { param: { service_account_user_id: string; api_key_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { service_account_user_id: string; api_key_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/workspace/audit-logs': {
      $get:
        | {
            input: {
              query: {
                limit?: unknown
                cursor?: unknown
                time_from_unix_ms?: unknown
                time_to_unix_ms?: unknown
                actor_uid?: unknown
                class_name?: unknown
                activity_name?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: WorkspaceAuditLogsPageResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                limit?: unknown
                cursor?: unknown
                time_from_unix_ms?: unknown
                time_to_unix_ms?: unknown
                actor_uid?: unknown
                class_name?: unknown
                activity_name?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/workspace/auth-connections': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json:
                | CreateOAuth2ClientCredsRequest
                | CreateCustomHeaderAuthRequest
                | CreateBasicAuthRequest
                | CreateBearerAuthRequest
                | CreateOAuth2JWTRequest
                | CreatePrivateKeyJWTRequest
                | CreateMTLSAuthRequest
            }
            output:
              | OAuth2ClientCredsResponse
              | RefreshTokenAuthResponse
              | BasicAuthResponse
              | BearerAuthResponse
              | OAuth2JWTResponse
              | PrivateKeyJWTResponse
              | MTLSAuthResponse
              | CustomHeaderAuthResponse
              | ApiIntegrationOAuth2AuthCodeResponse
              | ApiIntegrationOAuth2CustomAppResponse
              | WhatsAppAuthResponse
              | SlackBotAuthResponse
              | UrlSecretAuthResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json:
                | CreateOAuth2ClientCredsRequest
                | CreateCustomHeaderAuthRequest
                | CreateBasicAuthRequest
                | CreateBearerAuthRequest
                | CreateOAuth2JWTRequest
                | CreatePrivateKeyJWTRequest
                | CreateMTLSAuthRequest
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: ListAuthConnectionsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/workspace/auth-connections/:auth_connection_id': {
      $patch:
        | {
            input: { param: { auth_connection_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & {
              json:
                | UpdateOAuth2ClientCredsRequest
                | UpdateBasicAuthRequest
                | UpdateBearerAuthRequest
                | UpdateOAuth2JWTRequest
            }
            output:
              | OAuth2ClientCredsResponse
              | RefreshTokenAuthResponse
              | BasicAuthResponse
              | BearerAuthResponse
              | OAuth2JWTResponse
              | PrivateKeyJWTResponse
              | MTLSAuthResponse
              | CustomHeaderAuthResponse
              | ApiIntegrationOAuth2AuthCodeResponse
              | ApiIntegrationOAuth2CustomAppResponse
              | WhatsAppAuthResponse
              | SlackBotAuthResponse
              | UrlSecretAuthResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { auth_connection_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & {
              json:
                | UpdateOAuth2ClientCredsRequest
                | UpdateBasicAuthRequest
                | UpdateBearerAuthRequest
                | UpdateOAuth2JWTRequest
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { auth_connection_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { auth_connection_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/service-accounts': {
      $get:
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: WorkspaceServiceAccountListResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyCreateServiceAccountV1ServiceAccountsPost
            }
            output: WorkspaceCreateServiceAccountResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyCreateServiceAccountV1ServiceAccountsPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/workspace/groups': {
      $get:
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: { [key: string]: WorkspaceGroupResponseModel }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/workspace/groups/search': {
      $get:
        | {
            input: { query: { name: string } } & { header: { 'xi-api-key'?: unknown } }
            output: WorkspaceGroupByNameResponseModel[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { name: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/workspace/groups/:group_id/usage-limit': {
      $put:
        | {
            input: { param: { group_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: UpdateWorkspaceGroupUsageLimitRequestModel
            }
            output: UpdateWorkspaceGroupUsageLimitResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { group_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: UpdateWorkspaceGroupUsageLimitRequestModel
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/workspace/groups/:group_id/members/remove': {
      $post:
        | {
            input: { param: { group_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePost
            }
            output: DeleteWorkspaceGroupMemberResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { group_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/workspace/groups/:group_id/members': {
      $post:
        | {
            input: { param: { group_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyAddMemberToUserGroupV1WorkspaceGroupsGroupIdMembersPost
            }
            output: AddWorkspaceGroupMemberResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { group_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyAddMemberToUserGroupV1WorkspaceGroupsGroupIdMembersPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/workspace/invites/add': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyInviteUserV1WorkspaceInvitesAddPost
            }
            output: AddWorkspaceInviteResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyInviteUserV1WorkspaceInvitesAddPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/workspace/invites/add-bulk': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPost
            }
            output: AddWorkspaceInviteResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/workspace/invites': {
      $delete:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyDeleteExistingInvitationV1WorkspaceInvitesDelete
            }
            output: DeleteWorkspaceInviteResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyDeleteExistingInvitationV1WorkspaceInvitesDelete
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/workspace/members': {
      $get:
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: WorkspaceMemberResponseModel[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyUpdateMemberV1WorkspaceMembersPost
            }
            output: UpdateWorkspaceMemberResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyUpdateMemberV1WorkspaceMembersPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/workspace/members/:user_id/usage-limit': {
      $get:
        | {
            input: { param: { user_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: GetMemberUsageLimitResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $put:
        | {
            input: { param: { user_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: UpdateMemberUsageLimitRequestModel
            }
            output: UpdateMemberUsageLimitResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: UpdateMemberUsageLimitRequestModel
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/workspace/resources/:resource_id': {
      $get:
        | {
            input: { param: { resource_id: string } } & {
              query: { resource_type: WorkspaceResourceType }
            } & { header: { 'xi-api-key'?: unknown } }
            output: ResourceMetadataResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { resource_id: string } } & {
              query: { resource_type: WorkspaceResourceType }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/workspace/resources/:resource_id/share': {
      $post:
        | {
            input: { param: { resource_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePost
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { resource_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/workspace/resources/:resource_id/unshare': {
      $post:
        | {
            input: { param: { resource_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePost
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { resource_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/workspace/webhooks': {
      $get:
        | {
            input: { query: { include_usages?: string } } & { header: { 'xi-api-key'?: unknown } }
            output: WorkspaceWebhookListResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { include_usages?: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyCreateWorkspaceWebhookV1WorkspaceWebhooksPost
            }
            output: WorkspaceCreateWebhookResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyCreateWorkspaceWebhookV1WorkspaceWebhooksPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/workspace/webhooks/:webhook_id': {
      $patch:
        | {
            input: { param: { webhook_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatch
            }
            output: PatchWorkspaceWebhookResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { webhook_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatch
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { webhook_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: DeleteWorkspaceWebhookResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { webhook_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/music/video-to-music': {
      $post:
        | {
            input: { query: { output_format?: AllowedOutputFormats; enable_logging?: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { form: BodyVideoToMusicV1MusicVideoToMusicPost }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { query: { output_format?: AllowedOutputFormats; enable_logging?: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { form: BodyVideoToMusicV1MusicVideoToMusicPost }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { output_format?: AllowedOutputFormats; enable_logging?: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { form: BodyVideoToMusicV1MusicVideoToMusicPost }
            output: {}
            outputFormat: string
            status: 422
          }
    }
  } & {
    '/v1/speech-to-text': {
      $post:
        | {
            input: { query: { token?: unknown; enable_logging?: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { form: BodySpeechToTextV1SpeechToTextPost }
            output: SpeechToTextChunkResponseModel | MultichannelSpeechToTextResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { token?: unknown; enable_logging?: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { form: BodySpeechToTextV1SpeechToTextPost }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { query: { token?: unknown; enable_logging?: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { form: BodySpeechToTextV1SpeechToTextPost }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/speech-to-text/transcripts/:transcription_id': {
      $get:
        | {
            input: { param: { transcription_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: SpeechToTextChunkResponseModel | MultichannelSpeechToTextResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { transcription_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { transcription_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { transcription_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { transcription_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { transcription_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { transcription_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/single-use-token/:token_type': {
      $post:
        | {
            input: { param: { token_type: SingleUseTokenType } } & {
              query: { max_session_duration_seconds?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: SingleUseTokenResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { token_type: SingleUseTokenType } } & {
              query: { max_session_duration_seconds?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/forced-alignment': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              form: BodyCreateForcedAlignmentV1ForcedAlignmentPost
            }
            output: ForcedAlignmentResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              form: BodyCreateForcedAlignmentV1ForcedAlignmentPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/conversation/get-signed-url': {
      $get:
        | {
            input: {
              query: {
                agent_id: string
                include_conversation_id?: string
                branch_id?: unknown
                version_id?: unknown
                environment?: unknown
                debug_events_request?: string
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: ConversationSignedUrlResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                agent_id: string
                include_conversation_id?: string
                branch_id?: unknown
                version_id?: unknown
                environment?: unknown
                debug_events_request?: string
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/conversation/get_signed_url': {
      $get:
        | {
            input: {
              query: {
                agent_id: string
                include_conversation_id?: string
                branch_id?: unknown
                version_id?: unknown
                environment?: unknown
                debug_events_request?: string
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: ConversationSignedUrlResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                agent_id: string
                include_conversation_id?: string
                branch_id?: unknown
                version_id?: unknown
                environment?: unknown
                debug_events_request?: string
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/conversation/token': {
      $get:
        | {
            input: {
              query: {
                agent_id: string
                participant_name?: unknown
                branch_id?: unknown
                version_id?: unknown
                environment?: unknown
                debug_events_request?: string
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: TokenResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                agent_id: string
                participant_name?: unknown
                branch_id?: unknown
                version_id?: unknown
                environment?: unknown
                debug_events_request?: string
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/twilio/outbound-call': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPost
            }
            output: TwilioOutboundCallResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/twilio/register-call': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyRegisterATwilioCallAndReturnTwiMLV1ConvaiTwilioRegisterCallPost
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyRegisterATwilioCallAndReturnTwiMLV1ConvaiTwilioRegisterCallPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/exotel/outbound-call': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPost
            }
            output: ExotelOutboundCallResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/whatsapp/outbound-call': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPost
            }
            output: WhatsAppOutboundCallResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/whatsapp/outbound-message': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePost
            }
            output: WhatsAppOutboundMessageResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/create': {
      $post:
        | {
            input: { query: { enable_versioning?: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: BodyCreateAgentV1ConvaiAgentsCreatePost }
            output: CreateAgentResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { enable_versioning?: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: BodyCreateAgentV1ConvaiAgentsCreatePost }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/summaries': {
      $get:
        | {
            input: { query: { agent_ids: unknown } } & { header: { 'xi-api-key'?: unknown } }
            output: {
              [key: string]: AgentSummaryBatchSuccessfulResponseModel | BatchFailureResponseModel
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { agent_ids: unknown } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id': {
      $get:
        | {
            input: { param: { agent_id: string } } & {
              query: {
                version_id?: unknown
                branch_id?: unknown
                include_procedure_generated_workflow_elements?: string
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: GetAgentResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & {
              query: {
                version_id?: unknown
                branch_id?: unknown
                include_procedure_generated_workflow_elements?: string
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { agent_id: string } } & {
              query: {
                enable_versioning_if_not_enabled?: string
                branch_id?: unknown
                include_procedure_generated_workflow_elements?: string
              }
            } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyPatchesAnAgentSettingsV1ConvaiAgentsAgentIdPatch
            }
            output: GetAgentResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & {
              query: {
                enable_versioning_if_not_enabled?: string
                branch_id?: unknown
                include_procedure_generated_workflow_elements?: string
              }
            } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyPatchesAnAgentSettingsV1ConvaiAgentsAgentIdPatch
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { agent_id: string } } & { query: { force?: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & { query: { force?: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { agent_id: string } } & { query: { force?: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/subagent-dependents': {
      $get:
        | {
            input: { param: { agent_id: string } } & {
              query: { page_size?: unknown; cursor?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: GetAgentSubagentDependentsResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & {
              query: { page_size?: unknown; cursor?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/widget': {
      $get:
        | {
            input: { param: { agent_id: string } } & {
              query: { conversation_signature?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: GetAgentEmbedResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & {
              query: { conversation_signature?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/link': {
      $get:
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: GetAgentLinkResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/avatar': {
      $post:
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              form: BodyPostAgentAvatarV1ConvaiAgentsAgentIdAvatarPost
            }
            output: PostAgentAvatarResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              form: BodyPostAgentAvatarV1ConvaiAgentsAgentIdAvatarPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/hold-audio': {
      $post:
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              form: BodyPostAgentHoldAudioV1ConvaiAgentsAgentIdHoldAudioPost
            }
            output: PostAgentHoldAudioResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              form: BodyPostAgentHoldAudioV1ConvaiAgentsAgentIdHoldAudioPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: DeleteAgentHoldAudioResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents': {
      $get:
        | {
            input: {
              query: {
                page_size?: unknown
                search?: unknown
                archived?: unknown
                show_only_owned_agents?: string
                created_by_user_id?: unknown
                tags?: string[] | null
                sort_direction?: SortDirection
                sort_by?: unknown
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: GetAgentsPageResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                page_size?: unknown
                search?: unknown
                archived?: unknown
                show_only_owned_agents?: string
                created_by_user_id?: unknown
                tags?: string[] | null
                sort_direction?: SortDirection
                sort_by?: unknown
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agent/:agent_id/knowledge-base/size': {
      $get:
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: GetAgentKnowledgebaseSizeResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agent/:agent_id/llm-usage/calculate': {
      $post:
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: LLMUsageCalculatorRequestModel
            }
            output: LLMUsageCalculatorResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: LLMUsageCalculatorRequestModel
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/duplicate': {
      $post:
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePost
            }
            output: CreateAgentResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/simulate-conversation': {
      $post:
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodySimulatesAConversationV1ConvaiAgentsAgentIdSimulateConversationPost
            }
            output: AgentSimulatedChatTestResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodySimulatesAConversationV1ConvaiAgentsAgentIdSimulateConversationPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/simulate-conversation/stream': {
      $post:
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodySimulatesAConversationStreamV1ConvaiAgentsAgentIdSimulateConversationStreamPost
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodySimulatesAConversationStreamV1ConvaiAgentsAgentIdSimulateConversationStreamPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agent-testing/create': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json:
                | CreateResponseUnitTestRequest
                | CreateToolCallUnitTestRequest
                | CreateSimulationTestRequest
            }
            output: CreateAgentTestResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json:
                | CreateResponseUnitTestRequest
                | CreateToolCallUnitTestRequest
                | CreateSimulationTestRequest
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agent-testing/folders': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPost
            }
            output: CreateAgentTestFolderResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agent-testing/folders/:folder_id': {
      $get:
        | {
            input: { param: { folder_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: GetAgentTestFolderResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { folder_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { folder_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyUpdateAgentTestFolderV1ConvaiAgentTestingFoldersFolderIdPatch
            }
            output: GetAgentTestFolderResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { folder_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyUpdateAgentTestFolderV1ConvaiAgentTestingFoldersFolderIdPatch
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { folder_id: string } } & { query: { force?: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { folder_id: string } } & { query: { force?: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agent-testing/bulk-move': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePost
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agent-testing/:test_id': {
      $get:
        | {
            input: { param: { test_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output:
              | GetResponseUnitTestResponseModel
              | GetToolCallUnitTestResponseModel
              | GetSimulationTestResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { test_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $put:
        | {
            input: { param: { test_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json:
                | UpdateResponseUnitTestRequest
                | UpdateToolCallUnitTestRequest
                | UpdateSimulationTestRequest
            }
            output:
              | GetResponseUnitTestResponseModel
              | GetToolCallUnitTestResponseModel
              | GetSimulationTestResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { test_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json:
                | UpdateResponseUnitTestRequest
                | UpdateToolCallUnitTestRequest
                | UpdateSimulationTestRequest
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { test_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { test_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agent-testing/summaries': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: ListTestsByIdsRequestModel }
            output: GetTestsSummariesByIdsResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: ListTestsByIdsRequestModel }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agent-testing': {
      $get:
        | {
            input: {
              query: {
                cursor?: unknown
                page_size?: unknown
                search?: unknown
                parent_folder_id?: unknown
                types?: TestType[] | null
                include_folders?: unknown
                sort_mode?: 'default' | 'folders_first'
                sharing_mode?: TestSharingMode
                created_by_user_id?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: GetTestsPageResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                cursor?: unknown
                page_size?: unknown
                search?: unknown
                parent_folder_id?: unknown
                types?: TestType[] | null
                include_folders?: unknown
                sort_mode?: 'default' | 'folders_first'
                sharing_mode?: TestSharingMode
                created_by_user_id?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/test-invocations': {
      $get:
        | {
            input: {
              query: {
                agent_id?: unknown
                branch_id?: unknown
                created_by_user_id?: unknown
                test_id?: unknown
                start_time?: unknown
                end_time?: unknown
                version_id?: unknown
                page_size?: unknown
                search?: unknown
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: GetTestInvocationsPageResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                agent_id?: unknown
                branch_id?: unknown
                created_by_user_id?: unknown
                test_id?: unknown
                start_time?: unknown
                end_time?: unknown
                version_id?: unknown
                page_size?: unknown
                search?: unknown
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/run-tests': {
      $post:
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: RunAgentTestsRequestModel
            }
            output: GetTestSuiteInvocationResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: RunAgentTestsRequestModel
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/test-invocations/:test_invocation_id': {
      $get:
        | {
            input: { param: { test_invocation_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: GetTestSuiteInvocationResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { test_invocation_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { test_invocation_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: UpdateTestSuiteInvocationRequestModel }
            output: GetTestSuiteInvocationResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { test_invocation_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: UpdateTestSuiteInvocationRequestModel }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/test-invocations/:test_invocation_id/cancel': {
      $post:
        | {
            input: { param: { test_invocation_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { test_invocation_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/test-invocations/:test_invocation_id/resubmit': {
      $post:
        | {
            input: { param: { test_invocation_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: ResubmitTestsRequestModel }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { test_invocation_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: ResubmitTestsRequestModel }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/conversations': {
      $get:
        | {
            input: {
              query: {
                cursor?: unknown
                agent_id?: unknown
                visited_agent_ids?: string[] | null
                visited_agent_branch_ids?: string[] | null
                triggered_procedure_ids?: string[] | null
                call_successful?: unknown
                call_start_before_unix?: unknown
                call_start_after_unix?: unknown
                call_duration_min_secs?: unknown
                call_duration_max_secs?: unknown
                rating_max?: unknown
                rating_min?: unknown
                has_feedback_comment?: unknown
                user_id?: unknown
                evaluation_params?: string[] | null
                data_collection_params?: string[] | null
                dynamic_variable_params?: string[] | null
                data_collection_filter?: unknown
                dynamic_variable_filter?: unknown
                data_collection_ids?: string[] | null
                evaluation_criteria_ids?: string[] | null
                tool_names?: string[] | null
                tool_names_successful?: string[] | null
                tool_names_errored?: string[] | null
                tool_ids?: string[] | null
                tool_ids_successful?: string[] | null
                tool_ids_errored?: string[] | null
                include_invalid_tool_calls?: string
                main_languages?: string[] | null
                phone_number_ids?: string[] | null
                whatsapp_phone_number_ids?: string[] | null
                page_size?: unknown
                summary_mode?: 'exclude' | 'include'
                search?: unknown
                conversation_initiation_source?: unknown
                text_only?: unknown
                conversation_product_type?: unknown
                branch_id?: unknown
                version_id?: unknown
                parent_conversation_id?: unknown
                topic_ids?: string[] | null
                exclude_statuses?:
                  | ('initiated' | 'in-progress' | 'processing' | 'done' | 'failed')[]
                  | null
                tag_ids?: string[] | null
                workflow_node_entered_id?: unknown
                termination_reasons?: string[] | null
                guardrail_types?: GuardrailType[] | null
                custom_guardrail_names?: string[] | null
                sort_direction?: SortDirection
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: GetConversationsPageResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                cursor?: unknown
                agent_id?: unknown
                visited_agent_ids?: string[] | null
                visited_agent_branch_ids?: string[] | null
                triggered_procedure_ids?: string[] | null
                call_successful?: unknown
                call_start_before_unix?: unknown
                call_start_after_unix?: unknown
                call_duration_min_secs?: unknown
                call_duration_max_secs?: unknown
                rating_max?: unknown
                rating_min?: unknown
                has_feedback_comment?: unknown
                user_id?: unknown
                evaluation_params?: string[] | null
                data_collection_params?: string[] | null
                dynamic_variable_params?: string[] | null
                data_collection_filter?: unknown
                dynamic_variable_filter?: unknown
                data_collection_ids?: string[] | null
                evaluation_criteria_ids?: string[] | null
                tool_names?: string[] | null
                tool_names_successful?: string[] | null
                tool_names_errored?: string[] | null
                tool_ids?: string[] | null
                tool_ids_successful?: string[] | null
                tool_ids_errored?: string[] | null
                include_invalid_tool_calls?: string
                main_languages?: string[] | null
                phone_number_ids?: string[] | null
                whatsapp_phone_number_ids?: string[] | null
                page_size?: unknown
                summary_mode?: 'exclude' | 'include'
                search?: unknown
                conversation_initiation_source?: unknown
                text_only?: unknown
                conversation_product_type?: unknown
                branch_id?: unknown
                version_id?: unknown
                parent_conversation_id?: unknown
                topic_ids?: string[] | null
                exclude_statuses?:
                  | ('initiated' | 'in-progress' | 'processing' | 'done' | 'failed')[]
                  | null
                tag_ids?: string[] | null
                workflow_node_entered_id?: unknown
                termination_reasons?: string[] | null
                guardrail_types?: GuardrailType[] | null
                custom_guardrail_names?: string[] | null
                sort_direction?: SortDirection
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: CreateAgentConversationRequest }
            output: CreateAgentConversationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: CreateAgentConversationRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/users': {
      $get:
        | {
            input: {
              query: {
                agent_id?: unknown
                branch_id?: unknown
                call_start_before_unix?: unknown
                call_start_after_unix?: unknown
                search?: unknown
                page_size?: unknown
                sort_by?: UsersSortBy
                sort_direction?: SortDirection
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: GetConversationUsersPageResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                agent_id?: unknown
                branch_id?: unknown
                call_start_before_unix?: unknown
                call_start_after_unix?: unknown
                search?: unknown
                page_size?: unknown
                sort_by?: UsersSortBy
                sort_direction?: SortDirection
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/conversations/resolve': {
      $get:
        | {
            input: { query: { agent_id: string; reference: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: GetConversationResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { agent_id: string; reference: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/conversations/:conversation_id': {
      $get:
        | {
            input: { param: { conversation_id: string } } & {
              query: { format?: 'json' | 'opentelemetry' }
            } & { header: { 'xi-api-key'?: unknown } }
            output: GetConversationResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { conversation_id: string } } & {
              query: { format?: 'json' | 'opentelemetry' }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { conversation_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { conversation_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/conversations/:conversation_id/summary': {
      $get:
        | {
            input: { param: { conversation_id: string } } & {
              query: { max_messages?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: GetConversationSummaryResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { conversation_id: string } } & {
              query: { max_messages?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/conversations/:conversation_id/sip-messages': {
      $get:
        | {
            input: { param: { conversation_id: string } } & {
              query: { page_size?: unknown; cursor?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: GetSIPLogMessagesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { conversation_id: string } } & {
              query: { page_size?: unknown; cursor?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/conversations/:conversation_id/audio': {
      $get:
        | {
            input: { param: { conversation_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { conversation_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/conversations/:conversation_id/files/:file_id': {
      $get:
        | {
            input: { param: { conversation_id: string; file_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { conversation_id: string; file_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { file_id: string; conversation_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: ConvAIFileUploadResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { file_id: string; conversation_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/conversations/:conversation_id/feedback': {
      $post:
        | {
            input: { param: { conversation_id: string } } & {
              json: ConversationFeedbackRequestModel
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { conversation_id: string } } & {
              json: ConversationFeedbackRequestModel
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/conversations/messages/text-search': {
      $get:
        | {
            input: {
              query: {
                text_query: string
                agent_id?: unknown
                visited_agent_ids?: string[] | null
                visited_agent_branch_ids?: string[] | null
                triggered_procedure_ids?: string[] | null
                call_successful?: unknown
                call_start_before_unix?: unknown
                call_start_after_unix?: unknown
                call_duration_min_secs?: unknown
                call_duration_max_secs?: unknown
                rating_max?: unknown
                rating_min?: unknown
                has_feedback_comment?: unknown
                user_id?: unknown
                evaluation_params?: string[] | null
                data_collection_params?: string[] | null
                dynamic_variable_params?: string[] | null
                tool_names?: string[] | null
                tool_names_successful?: string[] | null
                tool_names_errored?: string[] | null
                tool_ids?: string[] | null
                tool_ids_successful?: string[] | null
                tool_ids_errored?: string[] | null
                include_invalid_tool_calls?: string
                main_languages?: string[] | null
                phone_number_ids?: string[] | null
                whatsapp_phone_number_ids?: string[] | null
                exclude_statuses?:
                  | ('initiated' | 'in-progress' | 'processing' | 'done' | 'failed')[]
                  | null
                termination_reasons?: string[] | null
                page_size?: unknown
                summary_mode?: 'exclude' | 'include'
                conversation_initiation_source?: unknown
                text_only?: unknown
                conversation_product_type?: unknown
                branch_id?: unknown
                version_id?: unknown
                topic_ids?: string[] | null
                sort_by?: MessageSearchSortBy
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: MessagesSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                text_query: string
                agent_id?: unknown
                visited_agent_ids?: string[] | null
                visited_agent_branch_ids?: string[] | null
                triggered_procedure_ids?: string[] | null
                call_successful?: unknown
                call_start_before_unix?: unknown
                call_start_after_unix?: unknown
                call_duration_min_secs?: unknown
                call_duration_max_secs?: unknown
                rating_max?: unknown
                rating_min?: unknown
                has_feedback_comment?: unknown
                user_id?: unknown
                evaluation_params?: string[] | null
                data_collection_params?: string[] | null
                dynamic_variable_params?: string[] | null
                tool_names?: string[] | null
                tool_names_successful?: string[] | null
                tool_names_errored?: string[] | null
                tool_ids?: string[] | null
                tool_ids_successful?: string[] | null
                tool_ids_errored?: string[] | null
                include_invalid_tool_calls?: string
                main_languages?: string[] | null
                phone_number_ids?: string[] | null
                whatsapp_phone_number_ids?: string[] | null
                exclude_statuses?:
                  | ('initiated' | 'in-progress' | 'processing' | 'done' | 'failed')[]
                  | null
                termination_reasons?: string[] | null
                page_size?: unknown
                summary_mode?: 'exclude' | 'include'
                conversation_initiation_source?: unknown
                text_only?: unknown
                conversation_product_type?: unknown
                branch_id?: unknown
                version_id?: unknown
                topic_ids?: string[] | null
                sort_by?: MessageSearchSortBy
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/conversations/messages/smart-search': {
      $get:
        | {
            input: {
              query: {
                text_query: string
                agent_id?: unknown
                branch_id?: unknown
                page_size?: unknown
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: MessagesSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                text_query: string
                agent_id?: unknown
                branch_id?: unknown
                page_size?: unknown
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/conversations/:conversation_id/tags': {
      $post:
        | {
            input: { param: { conversation_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: AssignConversationTagsRequestModel }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { conversation_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: AssignConversationTagsRequestModel }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/conversations/:conversation_id/tags/:tag_id': {
      $delete:
        | {
            input: { param: { conversation_id: string; tag_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { conversation_id: string; tag_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/tags': {
      $get:
        | {
            input: { query: { page_size?: unknown; cursor?: unknown } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: GetConversationTagsPageResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { page_size?: unknown; cursor?: unknown } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: CreateConversationTagRequestModel
            }
            output: ConversationTagResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: CreateConversationTagRequestModel
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/tags/:tag_id': {
      $get:
        | {
            input: { param: { tag_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: ConversationTagResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tag_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { tag_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: PatchConversationTagRequestModel
            }
            output: ConversationTagResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tag_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: PatchConversationTagRequestModel
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { tag_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { tag_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/issues': {
      $get:
        | {
            input: { param: { agent_id: string } } & {
              query: {
                page_size?: unknown
                conversation_id?: unknown
                status?: unknown
                sources?: AgentIssueSource[] | null
                priorities?: AgentIssuePriority[] | null
                sort_by?: AgentIssueSortBy
                owner_user_id?: unknown
                assignee_user_id?: unknown
                label?: unknown
                merged_into_issue_id?: unknown
                merged_into_ticket_id?: unknown
                search?: unknown
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: GetAgentIssuesPageResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & {
              query: {
                page_size?: unknown
                conversation_id?: unknown
                status?: unknown
                sources?: AgentIssueSource[] | null
                priorities?: AgentIssuePriority[] | null
                sort_by?: AgentIssueSortBy
                owner_user_id?: unknown
                assignee_user_id?: unknown
                label?: unknown
                merged_into_issue_id?: unknown
                merged_into_ticket_id?: unknown
                search?: unknown
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: CreateManualIssueRequestModel
            }
            output: AgentIssueResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: CreateManualIssueRequestModel
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/issues': {
      $get:
        | {
            input: {
              query: {
                page_size?: unknown
                agent_id?: unknown
                conversation_id?: unknown
                status?: unknown
                sources?: AgentIssueSource[] | null
                priorities?: AgentIssuePriority[] | null
                sort_by?: AgentIssueSortBy
                owner_user_id?: unknown
                assignee_user_id?: unknown
                label?: unknown
                merged_into_issue_id?: unknown
                merged_into_ticket_id?: unknown
                search?: unknown
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: GetAgentIssuesPageResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                page_size?: unknown
                agent_id?: unknown
                conversation_id?: unknown
                status?: unknown
                sources?: AgentIssueSource[] | null
                priorities?: AgentIssuePriority[] | null
                sort_by?: AgentIssueSortBy
                owner_user_id?: unknown
                assignee_user_id?: unknown
                label?: unknown
                merged_into_issue_id?: unknown
                merged_into_ticket_id?: unknown
                search?: unknown
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: CreateAgentIssueRequestModel }
            output: AgentIssueResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: CreateAgentIssueRequestModel }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/issues/assignable-users': {
      $get:
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: AssignableUserResponseModel[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/issues/:issue_id': {
      $get:
        | {
            input: { param: { issue_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: AgentIssueResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { issue_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { issue_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: PatchAgentIssueRequestModel
            }
            output: AgentIssueResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { issue_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: PatchAgentIssueRequestModel
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { issue_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { issue_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/issues/:issue_id/comments': {
      $post:
        | {
            input: { param: { issue_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: AddIssueCommentRequestModel
            }
            output: AgentIssueResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { issue_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: AddIssueCommentRequestModel
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/issues/:issue_id/merge': {
      $post:
        | {
            input: { param: { issue_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: MergeAgentIssuesRequestModel
            }
            output: AgentIssueResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { issue_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: MergeAgentIssuesRequestModel
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/issues/:issue_id/turn-comments': {
      $post:
        | {
            input: { param: { issue_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: AddTurnCommentRequestModel
            }
            output: AgentIssueResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { issue_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: AddTurnCommentRequestModel
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/triage-tickets': {
      $get:
        | {
            input: { param: { agent_id: string } } & {
              query: {
                page_size?: unknown
                conversation_id?: unknown
                status?: unknown
                sources?: AgentIssueSource[] | null
                priorities?: AgentIssuePriority[] | null
                sort_by?: AgentIssueSortBy
                owner_user_id?: unknown
                assignee_user_id?: unknown
                label?: unknown
                merged_into_issue_id?: unknown
                merged_into_ticket_id?: unknown
                search?: unknown
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: GetAgentIssuesPageResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & {
              query: {
                page_size?: unknown
                conversation_id?: unknown
                status?: unknown
                sources?: AgentIssueSource[] | null
                priorities?: AgentIssuePriority[] | null
                sort_by?: AgentIssueSortBy
                owner_user_id?: unknown
                assignee_user_id?: unknown
                label?: unknown
                merged_into_issue_id?: unknown
                merged_into_ticket_id?: unknown
                search?: unknown
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: CreateManualIssueRequestModel
            }
            output: AgentIssueResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: CreateManualIssueRequestModel
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/triage-tickets': {
      $get:
        | {
            input: {
              query: {
                page_size?: unknown
                agent_id?: unknown
                conversation_id?: unknown
                status?: unknown
                sources?: AgentIssueSource[] | null
                priorities?: AgentIssuePriority[] | null
                sort_by?: AgentIssueSortBy
                owner_user_id?: unknown
                assignee_user_id?: unknown
                label?: unknown
                merged_into_issue_id?: unknown
                merged_into_ticket_id?: unknown
                search?: unknown
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: GetAgentIssuesPageResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                page_size?: unknown
                agent_id?: unknown
                conversation_id?: unknown
                status?: unknown
                sources?: AgentIssueSource[] | null
                priorities?: AgentIssuePriority[] | null
                sort_by?: AgentIssueSortBy
                owner_user_id?: unknown
                assignee_user_id?: unknown
                label?: unknown
                merged_into_issue_id?: unknown
                merged_into_ticket_id?: unknown
                search?: unknown
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: CreateAgentIssueRequestModel }
            output: AgentIssueResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: CreateAgentIssueRequestModel }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/triage-tickets/assignable-users': {
      $get:
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: AssignableUserResponseModel[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/triage-tickets/:agentqa_ticket_id': {
      $get:
        | {
            input: { param: { agentqa_ticket_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: AgentIssueResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agentqa_ticket_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { agentqa_ticket_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: PatchAgentIssueRequestModel }
            output: AgentIssueResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agentqa_ticket_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: PatchAgentIssueRequestModel }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { agentqa_ticket_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { agentqa_ticket_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/triage-tickets/:agentqa_ticket_id/comments': {
      $post:
        | {
            input: { param: { agentqa_ticket_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: AddIssueCommentRequestModel }
            output: AgentIssueResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agentqa_ticket_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: AddIssueCommentRequestModel }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/triage-tickets/:agentqa_ticket_id/merge': {
      $post:
        | {
            input: { param: { agentqa_ticket_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: MergeAgentIssuesRequestModel }
            output: AgentIssueResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agentqa_ticket_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: MergeAgentIssuesRequestModel }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/triage-tickets/:agentqa_ticket_id/turn-comments': {
      $post:
        | {
            input: { param: { agentqa_ticket_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: AddTurnCommentRequestModel }
            output: AgentIssueResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agentqa_ticket_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: AddTurnCommentRequestModel }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/phone-numbers': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json:
                | CreateTwilioPhoneNumberRequest
                | CreateExotelPhoneNumberRequest
                | CreateSIPTrunkPhoneNumberRequestV2
            }
            output: CreatePhoneNumberResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json:
                | CreateTwilioPhoneNumberRequest
                | CreateExotelPhoneNumberRequest
                | CreateSIPTrunkPhoneNumberRequestV2
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: { query: { provider?: unknown; agent_id?: unknown; branch_id?: unknown } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: (
              | GetPhoneNumberTwilioResponseModel
              | GetPhoneNumberExotelResponseModel
              | GetPhoneNumberSIPTrunkResponseModel
            )[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { provider?: unknown; agent_id?: unknown; branch_id?: unknown } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/phone-numbers/:phone_number_id': {
      $get:
        | {
            input: { param: { phone_number_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output:
              | GetPhoneNumberTwilioResponseModel
              | GetPhoneNumberExotelResponseModel
              | GetPhoneNumberSIPTrunkResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { phone_number_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { phone_number_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { phone_number_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { phone_number_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: UpdatePhoneNumberRequest }
            output:
              | GetPhoneNumberTwilioResponseModel
              | GetPhoneNumberExotelResponseModel
              | GetPhoneNumberSIPTrunkResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { phone_number_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: UpdatePhoneNumberRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/v2/phone-numbers': {
      $get:
        | {
            input: {
              query: {
                page_size?: unknown
                search?: unknown
                label?: unknown
                phone_number?: unknown
                provider?: unknown
                supports_outbound?: unknown
                agent_id?: unknown
                branch_id?: unknown
                sort_by?: unknown
                sort_direction?: SortDirection
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: GetPhoneNumbersPageResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                page_size?: unknown
                search?: unknown
                label?: unknown
                phone_number?: unknown
                provider?: unknown
                supports_outbound?: unknown
                agent_id?: unknown
                branch_id?: unknown
                sort_by?: unknown
                sort_direction?: SortDirection
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/phone-numbers/:phone_number_id/sip-messages': {
      $get:
        | {
            input: { param: { phone_number_id: string } } & {
              query: { page_size?: unknown; cursor?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: GetSIPLogMessagesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { phone_number_id: string } } & {
              query: { page_size?: unknown; cursor?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/llm-usage/calculate': {
      $post:
        | {
            input: { json: LLMUsageCalculatorPublicRequestModel }
            output: LLMUsageCalculatorResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: LLMUsageCalculatorPublicRequestModel }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/llm/list': {
      $get:
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: LLMListResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/conversations/:conversation_id/files': {
      $post:
        | {
            input: { param: { conversation_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { form: BodyUploadFileV1ConvaiConversationsConversationIdFilesPost }
            output: ConvAIFileUploadResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { conversation_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { form: BodyUploadFileV1ConvaiConversationsConversationIdFilesPost }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/analytics/live-count': {
      $get:
        | {
            input: { query: { agent_id?: unknown; agent_ids?: string[] | null } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: GetLiveCountResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { agent_id?: unknown; agent_ids?: string[] | null } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/knowledge-base/summaries': {
      $get:
        | {
            input: { query: { document_ids: unknown } } & { header: { 'xi-api-key'?: unknown } }
            output: {
              [key: string]:
                | KnowledgeBaseSummaryBatchSuccessfulResponseModel
                | BatchFailureResponseModel
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { document_ids: unknown } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/knowledge-base': {
      $post:
        | {
            input: { query: { agent_id?: string } } & { header: { 'xi-api-key'?: unknown } } & {
              form: BodyAddToKnowledgeBaseV1ConvaiKnowledgeBasePost
            }
            output: AddKnowledgeBaseResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { agent_id?: string } } & { header: { 'xi-api-key'?: unknown } } & {
              form: BodyAddToKnowledgeBaseV1ConvaiKnowledgeBasePost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: {
              query: {
                page_size?: unknown
                search?: unknown
                show_only_owned_documents?: string
                created_by_user_id?: unknown
                types?: KnowledgeBaseDocumentType[] | null
                parent_folder_id?: unknown
                ancestor_folder_id?: unknown
                folders_first?: string
                sort_direction?: SortDirection
                sort_by?: unknown
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: GetKnowledgeBaseListResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                page_size?: unknown
                search?: unknown
                show_only_owned_documents?: string
                created_by_user_id?: unknown
                types?: KnowledgeBaseDocumentType[] | null
                parent_folder_id?: unknown
                ancestor_folder_id?: unknown
                folders_first?: string
                sort_direction?: SortDirection
                sort_by?: unknown
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/knowledge-base/url': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyCreateURLDocumentV1ConvaiKnowledgeBaseUrlPost
            }
            output: AddKnowledgeBaseResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyCreateURLDocumentV1ConvaiKnowledgeBaseUrlPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/knowledge-base/crawl': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPost
            }
            output: CreateCrawlJobResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: {
              query: { include_job_ids?: string[] | null; page_size?: unknown; cursor?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: ListCrawlJobsResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { include_job_ids?: string[] | null; page_size?: unknown; cursor?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/knowledge-base/crawl/:crawl_job_id': {
      $get:
        | {
            input: { param: { crawl_job_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: GetCrawlJobResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { crawl_job_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/knowledge-base/crawl/:crawl_job_id/cancel': {
      $post:
        | {
            input: { param: { crawl_job_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { crawl_job_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/knowledge-base/file': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              form: BodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePost
            }
            output: AddKnowledgeBaseResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              form: BodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/knowledge-base/text': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPost
            }
            output: AddKnowledgeBaseResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/knowledge-base/folder': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyCreateFolderV1ConvaiKnowledgeBaseFolderPost
            }
            output: AddKnowledgeBaseResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyCreateFolderV1ConvaiKnowledgeBaseFolderPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/knowledge-base/:documentation_id': {
      $patch:
        | {
            input: { param: { documentation_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: BodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatch }
            output:
              | GetKnowledgeBaseURLResponseModel
              | GetKnowledgeBaseFileResponseModel
              | GetKnowledgeBaseTextResponseModel
              | GetKnowledgeBaseFolderResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { documentation_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: BodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatch }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: { param: { documentation_id: string } } & { query: { agent_id?: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output:
              | GetKnowledgeBaseURLResponseModel
              | GetKnowledgeBaseFileResponseModel
              | GetKnowledgeBaseTextResponseModel
              | GetKnowledgeBaseFolderResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { documentation_id: string } } & { query: { agent_id?: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { documentation_id: string } } & { query: { force?: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { documentation_id: string } } & { query: { force?: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/knowledge-base/:documentation_id/chunking-override': {
      $get:
        | {
            input: { param: { documentation_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: GetDocumentChunkingOverrideResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { documentation_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { documentation_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: UpdateDocumentChunkingOverrideRequestModel }
            output: UpdateDocumentChunkingOverrideResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { documentation_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: UpdateDocumentChunkingOverrideRequestModel }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/knowledge-base/:documentation_id/update-file': {
      $patch:
        | {
            input: { param: { documentation_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { form: BodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatch }
            output:
              | GetKnowledgeBaseURLResponseModel
              | GetKnowledgeBaseFileResponseModel
              | GetKnowledgeBaseTextResponseModel
              | GetKnowledgeBaseFolderResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { documentation_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { form: BodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatch }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/knowledge-base/rag-index': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyComputeRAGIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPost
            }
            output: {
              [key: string]: RAGIndexBatchSuccessfulResponseModel | BatchFailureResponseModel
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyComputeRAGIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: RAGIndexOverviewResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/knowledge-base/:documentation_id/refresh': {
      $post:
        | {
            input: { param: { documentation_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output:
              | GetKnowledgeBaseURLResponseModel
              | GetKnowledgeBaseFileResponseModel
              | GetKnowledgeBaseTextResponseModel
              | GetKnowledgeBaseFolderResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { documentation_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/knowledge-base/:documentation_id/rag-index': {
      $post:
        | {
            input: { param: { documentation_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: RAGIndexRequestModel }
            output: RAGDocumentIndexResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { documentation_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: RAGIndexRequestModel }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: { param: { documentation_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: RAGDocumentIndexesResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { documentation_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/knowledge-base/:documentation_id/rag-index/:rag_index_id': {
      $delete:
        | {
            input: { param: { documentation_id: string; rag_index_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: RAGDocumentIndexResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { documentation_id: string; rag_index_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/knowledge-base/search': {
      $get:
        | {
            input: {
              query: {
                query: string
                page_size?: unknown
                types?: KnowledgeBaseDocumentType[] | null
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: KnowledgeBaseContentSearchResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                query: string
                page_size?: unknown
                types?: KnowledgeBaseDocumentType[] | null
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/knowledge-base/rag-query': {
      $post:
        | {
            input: { param: { agent_id: string } } & { query: { branch_id?: unknown } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: AgentKnowledgeBaseRagQueryRequestModel }
            output: AgentKnowledgeBaseRagQueryResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & { query: { branch_id?: unknown } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: AgentKnowledgeBaseRagQueryRequestModel }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/knowledge-base/:documentation_id/dependent-agents': {
      $get:
        | {
            input: { param: { documentation_id: string } } & {
              query: {
                dependent_type?: KnowledgeBaseDependentType
                page_size?: unknown
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: GetKnowledgeBaseDependentAgentsResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { documentation_id: string } } & {
              query: {
                dependent_type?: KnowledgeBaseDependentType
                page_size?: unknown
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/knowledge-base/dependent-agents': {
      $post:
        | {
            input: {
              query: {
                dependent_type?: KnowledgeBaseDependentType
                page_size?: unknown
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyGetDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPost
            }
            output: GetKnowledgeBaseDependentAgentsResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                dependent_type?: KnowledgeBaseDependentType
                page_size?: unknown
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyGetDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/knowledge-base/:documentation_id/content': {
      $get:
        | {
            input: { param: { documentation_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { documentation_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/knowledge-base/:documentation_id/source-file-url': {
      $get:
        | {
            input: { param: { documentation_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: KnowledgeBaseSourceFileUrlResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { documentation_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/knowledge-base/:documentation_id/chunk/:chunk_id': {
      $get:
        | {
            input: { param: { documentation_id: string; chunk_id: string } } & {
              query: { embedding_model?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: KnowledgeBaseDocumentChunkResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { documentation_id: string; chunk_id: string } } & {
              query: { embedding_model?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/knowledge-base/:documentation_id/chunks': {
      $get:
        | {
            input: { param: { documentation_id: string } } & {
              query: { embedding_model: EmbeddingModelEnum; page_size?: unknown; cursor?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: KnowledgeBaseDocumentChunksResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { documentation_id: string } } & {
              query: { embedding_model: EmbeddingModelEnum; page_size?: unknown; cursor?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/knowledge-base/:document_id/move': {
      $post:
        | {
            input: { param: { document_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyMoveEntityToFolderV1ConvaiKnowledgeBaseDocumentIdMovePost
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { document_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyMoveEntityToFolderV1ConvaiKnowledgeBaseDocumentIdMovePost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/knowledge-base/bulk-move': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePost
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/knowledge-base/bulk-delete': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyBulkDeleteKnowledgeBaseDocumentsV1ConvaiKnowledgeBaseBulkDeletePost
            }
            output: {
              [key: string]:
                | KnowledgeBaseBulkDeleteSuccessfulResponseModel
                | BatchFailureResponseModel
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyBulkDeleteKnowledgeBaseDocumentsV1ConvaiKnowledgeBaseBulkDeletePost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/topics': {
      $get:
        | {
            input: { param: { agent_id: string } } & {
              query: {
                page_size?: unknown
                sort_by?: TopicSortBy
                sort_direction?: SortDirection
                from_unix_secs?: unknown
                to_unix_secs?: unknown
                include_evaluation_criteria?: string
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: GetAgentTopicsResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & {
              query: {
                page_size?: unknown
                sort_by?: TopicSortBy
                sort_direction?: SortDirection
                from_unix_secs?: unknown
                to_unix_secs?: unknown
                include_evaluation_criteria?: string
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/tools': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: ToolRequestModel }
            output: ToolResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: ToolRequestModel }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: {
              query: {
                search?: unknown
                page_size?: unknown
                show_only_owned_documents?: string
                created_by_user_id?: unknown
                types?: ToolTypeFilter[] | null
                sort_direction?: SortDirection
                sort_by?: unknown
                used_by_agent_id?: unknown
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: ToolsResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                search?: unknown
                page_size?: unknown
                show_only_owned_documents?: string
                created_by_user_id?: unknown
                types?: ToolTypeFilter[] | null
                sort_direction?: SortDirection
                sort_by?: unknown
                used_by_agent_id?: unknown
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/tools/:tool_id': {
      $get:
        | {
            input: { param: { tool_id: string } } & { query: { environment?: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: ToolResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tool_id: string } } & { query: { environment?: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { tool_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: ToolRequestModel
            }
            output: ToolResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tool_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: ToolRequestModel
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { tool_id: string } } & { query: { force?: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tool_id: string } } & { query: { force?: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/tools/:tool_id/dependent-agents': {
      $get:
        | {
            input: { param: { tool_id: string } } & {
              query: { cursor?: unknown; page_size?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: GetToolDependentAgentsResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tool_id: string } } & {
              query: { cursor?: unknown; page_size?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/tools/:tool_id/executions': {
      $get:
        | {
            input: { param: { tool_id: string } } & {
              query: {
                cursor?: unknown
                page_size?: unknown
                is_error?: unknown
                agent_id?: unknown
                branch_id?: unknown
                start_time?: unknown
                end_time?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: GetToolExecutionsPageResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tool_id: string } } & {
              query: {
                cursor?: unknown
                page_size?: unknown
                is_error?: unknown
                agent_id?: unknown
                branch_id?: unknown
                start_time?: unknown
                end_time?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/analysis-items': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: UserEvaluationAnalysisItem | UserDataCollectionAnalysisItemInput
            }
            output: AnalysisItemResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: UserEvaluationAnalysisItem | UserDataCollectionAnalysisItemInput
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: {
              query: {
                search?: unknown
                page_size?: unknown
                kind?: unknown
                analysis_item_ids?: string[] | null
                created_by_user_id?: unknown
                sort_direction?: SortDirection
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: AnalysisItemsResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                search?: unknown
                page_size?: unknown
                kind?: unknown
                analysis_item_ids?: string[] | null
                created_by_user_id?: unknown
                sort_direction?: SortDirection
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/analysis-items/:analysis_item_id/attachments': {
      $patch:
        | {
            input: { param: { analysis_item_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: UpdateAnalysisItemAttachmentsRequestModel }
            output: UpdateAnalysisItemAttachmentsResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { analysis_item_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: UpdateAnalysisItemAttachmentsRequestModel }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/analysis-items/:analysis_item_id': {
      $get:
        | {
            input: { param: { analysis_item_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: AnalysisItemResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { analysis_item_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { analysis_item_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: UserEvaluationAnalysisItem | UserDataCollectionAnalysisItemInput }
            output: AnalysisItemResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { analysis_item_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: UserEvaluationAnalysisItem | UserDataCollectionAnalysisItemInput }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { analysis_item_id: string } } & { query: { force?: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { analysis_item_id: string } } & { query: { force?: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/analysis-items/:analysis_item_id/versions': {
      $get:
        | {
            input: { param: { analysis_item_id: string } } & {
              query: { page_size?: unknown; cursor?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: AnalysisItemVersionsResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { analysis_item_id: string } } & {
              query: { page_size?: unknown; cursor?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/analysis-items/:analysis_item_id/copy': {
      $post:
        | {
            input: { param: { analysis_item_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: AnalysisItemResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { analysis_item_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/analysis-items/:analysis_item_id/dependent-agents': {
      $get:
        | {
            input: { param: { analysis_item_id: string } } & {
              query: { page_size?: unknown; cursor?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: GetAnalysisItemDependentAgentsResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { analysis_item_id: string } } & {
              query: { page_size?: unknown; cursor?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/settings': {
      $get:
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: GetConvAISettingsResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: PatchConvAISettingsRequest }
            output: GetConvAISettingsResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: PatchConvAISettingsRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/settings/dashboard': {
      $get:
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: GetConvAIDashboardSettingsResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: PatchConvAIDashboardSettingsRequest
            }
            output: GetConvAIDashboardSettingsResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: PatchConvAIDashboardSettingsRequest
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/secrets': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: PostWorkspaceSecretRequest }
            output: PostWorkspaceSecretResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: PostWorkspaceSecretRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: {
              query: {
                page_size?: unknown
                dependency_limit?: unknown
                search?: unknown
                include_dependencies?: string
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: GetWorkspaceSecretsResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                page_size?: unknown
                dependency_limit?: unknown
                search?: unknown
                include_dependencies?: string
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/secrets/:secret_id': {
      $get:
        | {
            input: { param: { secret_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: ConvAIWorkspaceStoredSecretConfig
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { secret_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { secret_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { secret_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { secret_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: PatchWorkspaceSecretRequest
            }
            output: PostWorkspaceSecretResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { secret_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: PatchWorkspaceSecretRequest
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/secrets/:secret_id/dependencies/:resource_type': {
      $get:
        | {
            input: { param: { secret_id: string; resource_type: SecretDependencyResourceType } } & {
              query: { page_size?: unknown; cursor?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: GetSecretDependenciesResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { secret_id: string; resource_type: SecretDependencyResourceType } } & {
              query: { page_size?: unknown; cursor?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/batch-calling/submit': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPost
            }
            output: BatchCallResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/batch-calling/workspace': {
      $get:
        | {
            input: { query: { limit?: unknown; last_doc?: unknown; agent_id?: unknown } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: WorkspaceBatchCallsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; last_doc?: unknown; agent_id?: unknown } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/batch-calling/:batch_id': {
      $get:
        | {
            input: { param: { batch_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: BatchCallDetailedResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { batch_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { batch_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { batch_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/batch-calling/:batch_id/cancel': {
      $post:
        | {
            input: { param: { batch_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: BatchCallResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { batch_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/batch-calling/:batch_id/retry': {
      $post:
        | {
            input: { param: { batch_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: BatchCallResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { batch_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/batch-calling/:batch_id/export': {
      $get:
        | {
            input: { param: { batch_id: string } } & { query: { limit?: unknown } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { batch_id: string } } & { query: { limit?: unknown } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/sip-trunk/outbound-call': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyHandleAnOutboundCallViaSIPTrunkV1ConvaiSipTrunkOutboundCallPost
            }
            output: SIPTrunkOutboundCallResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyHandleAnOutboundCallViaSIPTrunkV1ConvaiSipTrunkOutboundCallPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/mcp-servers': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: MCPServerRequestModel }
            output: MCPServerResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: MCPServerRequestModel }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: MCPServersResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/mcp-servers/:mcp_server_id': {
      $get:
        | {
            input: { param: { mcp_server_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: MCPServerResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { mcp_server_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { mcp_server_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { mcp_server_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { mcp_server_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: MCPServerConfigUpdateRequestModel
            }
            output: MCPServerResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { mcp_server_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: MCPServerConfigUpdateRequestModel
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/mcp-servers/:mcp_server_id/tools': {
      $get:
        | {
            input: { param: { mcp_server_id: string } } & { query: { environment?: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: ListMCPToolsResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { mcp_server_id: string } } & { query: { environment?: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/mcp-servers/:mcp_server_id/approval-policy': {
      $patch:
        | {
            input: { param: { mcp_server_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: MCPApprovalPolicyUpdateRequestModel
            }
            output: MCPServerResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { mcp_server_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: MCPApprovalPolicyUpdateRequestModel
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/mcp-servers/:mcp_server_id/tool-approvals': {
      $post:
        | {
            input: { param: { mcp_server_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: MCPToolAddApprovalRequestModel
            }
            output: MCPServerResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { mcp_server_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: MCPToolAddApprovalRequestModel
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/mcp-servers/:mcp_server_id/tool-approvals/:tool_name': {
      $delete:
        | {
            input: { param: { mcp_server_id: string; tool_name: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: MCPServerResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { mcp_server_id: string; tool_name: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/mcp-servers/:mcp_server_id/tool-configs': {
      $post:
        | {
            input: { param: { mcp_server_id: string } } & { query: { environment?: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: MCPToolConfigOverrideCreateRequestModel }
            output: MCPServerResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { mcp_server_id: string } } & { query: { environment?: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: MCPToolConfigOverrideCreateRequestModel }
            output: {}
            outputFormat: string
            status: 409
          }
        | {
            input: { param: { mcp_server_id: string } } & { query: { environment?: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: MCPToolConfigOverrideCreateRequestModel }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/mcp-servers/:mcp_server_id/tool-configs/:tool_name': {
      $get:
        | {
            input: { param: { mcp_server_id: string; tool_name: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: MCPToolConfigOverrideOutput
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { mcp_server_id: string; tool_name: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { mcp_server_id: string; tool_name: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { mcp_server_id: string; tool_name: string } } & {
              query: { environment?: string }
            } & { header: { 'xi-api-key'?: unknown } } & {
              json: MCPToolConfigOverrideUpdateRequestModel
            }
            output: MCPServerResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { mcp_server_id: string; tool_name: string } } & {
              query: { environment?: string }
            } & { header: { 'xi-api-key'?: unknown } } & {
              json: MCPToolConfigOverrideUpdateRequestModel
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { mcp_server_id: string; tool_name: string } } & {
              query: { environment?: string }
            } & { header: { 'xi-api-key'?: unknown } } & {
              json: MCPToolConfigOverrideUpdateRequestModel
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { mcp_server_id: string; tool_name: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: MCPServerResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { mcp_server_id: string; tool_name: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/whatsapp-accounts/:phone_number_id': {
      $get:
        | {
            input: { param: { phone_number_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: GetWhatsAppAccountResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { phone_number_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { phone_number_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: UpdateWhatsAppAccountRequest }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { phone_number_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: UpdateWhatsAppAccountRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { phone_number_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { phone_number_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/whatsapp-accounts': {
      $get:
        | {
            input: { query: { agent_id?: unknown } } & { header: { 'xi-api-key'?: unknown } }
            output: ListWhatsAppAccountsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { agent_id?: unknown } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/branches': {
      $post:
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPost
            }
            output: CreateAgentBranchResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: { param: { agent_id: string } } & {
              query: {
                include_archived?: string
                limit?: unknown
                page?: unknown
                include_commit_status?: string
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: ListResponseAgentBranchSummary
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & {
              query: {
                include_archived?: string
                limit?: unknown
                page?: unknown
                include_commit_status?: string
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/branches/:branch_id': {
      $get:
        | {
            input: { param: { agent_id: string; branch_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: AgentBranchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string; branch_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { agent_id: string; branch_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: BodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatch }
            output: AgentBranchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string; branch_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: BodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatch }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/versions/:version_id': {
      $get:
        | {
            input: { param: { agent_id: string; version_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: AgentVersionMetadata
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string; version_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/branches/:source_branch_id/merge-preview': {
      $get:
        | {
            input: { param: { agent_id: string; source_branch_id: string } } & {
              query: {
                target_branch_id: string
                force?: string
                include_procedure_generated_workflow_elements?: string
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: MergePreviewResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string; source_branch_id: string } } & {
              query: {
                target_branch_id: string
                force?: string
                include_procedure_generated_workflow_elements?: string
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/branches/:source_branch_id/merge': {
      $post:
        | {
            input: { param: { agent_id: string; source_branch_id: string } } & {
              query: { target_branch_id: string }
            } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyMergeABranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePost
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string; source_branch_id: string } } & {
              query: { target_branch_id: string }
            } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyMergeABranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/branches/:branch_id/rebase-preview': {
      $get:
        | {
            input: { param: { agent_id: string; branch_id: string } } & {
              query: {
                source_branch_id?: unknown
                include_procedure_generated_workflow_elements?: string
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: MergePreviewResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string; branch_id: string } } & {
              query: {
                source_branch_id?: unknown
                include_procedure_generated_workflow_elements?: string
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/branches/:branch_id/rebase': {
      $post:
        | {
            input: { param: { agent_id: string; branch_id: string } } & {
              query: { source_branch_id?: unknown }
            } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePost
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string; branch_id: string } } & {
              query: { source_branch_id?: unknown }
            } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/deployments': {
      $post:
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPost
            }
            output: AgentDeploymentResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: { param: { agent_id: string } } & {
              query: { page?: unknown; page_size?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: ListResponseAgentDeploymentHistoryItem
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & {
              query: { page?: unknown; page_size?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/drafts': {
      $post:
        | {
            input: { param: { agent_id: string } } & { query: { branch_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: BodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPost }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & { query: { branch_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: BodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPost }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { agent_id: string } } & { query: { branch_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & { query: { branch_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/merge-proposals': {
      $post:
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPost
            }
            output: CreateAgentMergeProposalResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: { param: { agent_id: string } } & {
              query: {
                status?: unknown
                source_branch_id?: unknown
                target_branch_id?: unknown
                search?: unknown
                page_size?: unknown
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: PaginatedResultAgentMergeProposalResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & {
              query: {
                status?: unknown
                source_branch_id?: unknown
                target_branch_id?: unknown
                search?: unknown
                page_size?: unknown
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/merge-proposals/:merge_proposal_id': {
      $get:
        | {
            input: { param: { agent_id: string; merge_proposal_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: AgentMergeProposalResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string; merge_proposal_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { agent_id: string; merge_proposal_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & {
              json: BodyUpdateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatch
            }
            output: AgentMergeProposalResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string; merge_proposal_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & {
              json: BodyUpdateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatch
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/merge-proposals/:merge_proposal_id/reviews': {
      $post:
        | {
            input: { param: { agent_id: string; merge_proposal_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & {
              json: BodyReviewAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPost
            }
            output: AgentMergeProposalResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string; merge_proposal_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & {
              json: BodyReviewAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/merge-proposals/:merge_proposal_id/comments': {
      $post:
        | {
            input: { param: { agent_id: string; merge_proposal_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & {
              json: BodyCommentOnAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPost
            }
            output: AgentMergeProposalResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string; merge_proposal_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & {
              json: BodyCommentOnAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/merge-proposals/:merge_proposal_id/merge': {
      $post:
        | {
            input: { param: { agent_id: string; merge_proposal_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & {
              json: BodyMergeAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePost
            }
            output: AgentMergeProposalResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string; merge_proposal_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & {
              json: BodyMergeAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/outbound-campaigns/config': {
      $get:
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: WorkspaceConfigResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $put:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: ReplaceWorkspaceConfigRequest }
            output: WorkspaceConfigResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: ReplaceWorkspaceConfigRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/outbound-campaigns/campaigns': {
      $get:
        | {
            input: {
              query: {
                page_size?: unknown
                status?: CampaignStatus[] | null
                agent_id?: unknown
                channel?: unknown
                mode?: unknown
                search?: unknown
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: CampaignPageResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                page_size?: unknown
                status?: CampaignStatus[] | null
                agent_id?: unknown
                channel?: unknown
                mode?: unknown
                search?: unknown
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/outbound-campaigns/campaigns/pause-all': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: PauseAllCampaignsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/outbound-campaigns/campaigns/stop-all': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: StopAllCampaignsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/outbound-campaigns/campaigns/submit': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: SubmitCampaignRequest }
            output: SubmitCampaignResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: SubmitCampaignRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/leads': {
      $post:
        | {
            input: { param: { campaign_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: AddLeadsRequest
            }
            output: AddLeadsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { campaign_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: AddLeadsRequest
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: { param: { campaign_id: string } } & {
              query: {
                page_size?: unknown
                search?: unknown
                status?: unknown
                disposition?: TerminalDisposition[] | null
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: CampaignLeadsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { campaign_id: string } } & {
              query: {
                page_size?: unknown
                search?: unknown
                status?: unknown
                disposition?: TerminalDisposition[] | null
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id': {
      $get:
        | {
            input: { param: { campaign_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: CampaignResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { campaign_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/progress': {
      $get:
        | {
            input: { param: { campaign_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: CampaignProgressResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { campaign_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/calls': {
      $get:
        | {
            input: { param: { campaign_id: string } } & {
              query: {
                page_size?: unknown
                lead_id?: unknown
                status?: unknown
                call_result?: CallResult[] | null
                stage?: unknown
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: CampaignCallsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { campaign_id: string } } & {
              query: {
                page_size?: unknown
                lead_id?: unknown
                status?: unknown
                call_result?: CallResult[] | null
                stage?: unknown
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/follow-up-requests': {
      $get:
        | {
            input: { param: { campaign_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: CampaignFollowUpRequestsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { campaign_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/export': {
      $get:
        | {
            input: { param: { campaign_id: string } } & { query: { limit?: unknown } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { campaign_id: string } } & { query: { limit?: unknown } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/leads/:lead_id': {
      $get:
        | {
            input: { param: { campaign_id: string; lead_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: LeadDetailResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { campaign_id: string; lead_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { campaign_id: string; lead_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: SuppressLeadResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { campaign_id: string; lead_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/pause': {
      $post:
        | {
            input: { param: { campaign_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: CampaignResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { campaign_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/resume': {
      $post:
        | {
            input: { param: { campaign_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: CampaignResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { campaign_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/stop': {
      $post:
        | {
            input: { param: { campaign_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: CampaignResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { campaign_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/outbound-campaigns/attention': {
      $get:
        | {
            input: {
              query: {
                campaign_id?: unknown
                include_resolved?: string
                page_size?: unknown
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: AttentionPageResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                campaign_id?: unknown
                include_resolved?: string
                page_size?: unknown
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/outbound-campaigns/attention/:attention_id/retry': {
      $post:
        | {
            input: { param: { attention_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: AttentionView
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { attention_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/outbound-campaigns/attention/:attention_id/resolve': {
      $post:
        | {
            input: { param: { attention_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: AttentionResolutionRequest
            }
            output: AttentionView
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { attention_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: AttentionResolutionRequest
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/speech-engine': {
      $get:
        | {
            input: {
              query: {
                page_size?: unknown
                search?: unknown
                sort_direction?: SortDirection
                sort_by?: unknown
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: ListSpeechEnginesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                page_size?: unknown
                search?: unknown
                sort_direction?: SortDirection
                sort_by?: unknown
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: CreateSpeechEngineRequest }
            output: SpeechEngineResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: CreateSpeechEngineRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/speech-engine/:speech_engine_id': {
      $get:
        | {
            input: { param: { speech_engine_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: SpeechEngineResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { speech_engine_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { speech_engine_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: UpdateSpeechEngineRequest }
            output: SpeechEngineResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { speech_engine_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: UpdateSpeechEngineRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { speech_engine_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { speech_engine_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/speech-engine/:speech_engine_id/duplicate': {
      $post:
        | {
            input: { param: { speech_engine_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: DuplicateSpeechEngineRequest | null }
            output: SpeechEngineResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { speech_engine_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: DuplicateSpeechEngineRequest | null }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/conversations/:conversation_id/messages': {
      $post:
        | {
            input: { param: { conversation_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: SendConversationMessageRequest }
            output: ConversationTurn
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { conversation_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: SendConversationMessageRequest }
            output: ConversationTurn
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { conversation_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: SendConversationMessageRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/conversations/:conversation_id/messages/stream': {
      $post:
        | {
            input: { param: { conversation_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: SendConversationMessageStreamRequest }
            output: StreamEnvelope
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { conversation_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: SendConversationMessageStreamRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/conversations/:conversation_id/turns/:turn_id': {
      $get:
        | {
            input: { param: { conversation_id: string; turn_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: ConversationTurn
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { conversation_id: string; turn_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/conversations/:conversation_id/stop': {
      $post:
        | {
            input: { param: { conversation_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: StopConversationTurnRequest | null }
            output: ConversationTurn
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { conversation_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: StopConversationTurnRequest | null }
            output: ConversationTurn
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { conversation_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: StopConversationTurnRequest | null }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/conversations/:conversation_id/turns/:turn_id/events': {
      $get:
        | {
            input: { param: { conversation_id: string; turn_id: string } } & {
              header: { 'Last-Event-ID'?: unknown; 'xi-api-key'?: unknown }
            }
            output: StreamEnvelope
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { conversation_id: string; turn_id: string } } & {
              header: { 'Last-Event-ID'?: unknown; 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/branches/:branch_id/procedures': {
      $post:
        | {
            input: { param: { agent_id: string; branch_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: CreateProcedureRequestModel | null }
            output: CreateProcedureResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string; branch_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: CreateProcedureRequestModel | null }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: { param: { agent_id: string; branch_id: string } } & {
              query: { agent_version_id?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: ListProceduresResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string; branch_id: string } } & {
              query: { agent_version_id?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/branches/:branch_id/procedures/compile': {
      $post:
        | {
            input: { param: { agent_id: string; branch_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: CompileProceduresResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string; branch_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: CompileProceduresValidationErrorResponseModel
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { agent_id: string; branch_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/branches/:branch_id/procedures/:procedure_id': {
      $delete:
        | {
            input: { param: { agent_id: string; branch_id: string; procedure_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string; branch_id: string; procedure_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: { param: { agent_id: string; branch_id: string; procedure_id: string } } & {
              query: { version_id?: unknown; agent_version_id?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: ProcedureAtVersionResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string; branch_id: string; procedure_id: string } } & {
              query: { version_id?: unknown; agent_version_id?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/branches/:branch_id/procedures/:procedure_id/draft': {
      $get:
        | {
            input: { param: { agent_id: string; branch_id: string; procedure_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: ProcedureDraftResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string; branch_id: string; procedure_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { agent_id: string; branch_id: string; procedure_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: UpdateProcedureDraftRequestModel }
            output: ProcedureDraftResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string; branch_id: string; procedure_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: UpdateProcedureDraftRequestModel }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { agent_id: string; branch_id: string; procedure_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string; branch_id: string; procedure_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/branches/:branch_id/procedures/:procedure_id/visibility': {
      $patch:
        | {
            input: { param: { agent_id: string; branch_id: string; procedure_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: UpdateProcedureVisibilityRequestModel }
            output: ProcedureDraftResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string; branch_id: string; procedure_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: UpdateProcedureVisibilityRequestModel }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/conversations/:conversation_id/analysis/run': {
      $post:
        | {
            input: { param: { conversation_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: GetConversationResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { conversation_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/conversations/:conversation_id/analysis/evaluations/run': {
      $post:
        | {
            input: { param: { conversation_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: RunConversationEvaluationsRequest }
            output: GetConversationResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { conversation_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: RunConversationEvaluationsRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/user-memory/erase': {
      $post:
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: EraseUserMemoryRequestModel
            }
            output: EraseUserMemoryResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: EraseUserMemoryRequestModel
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/user-memory/facts/:fact_id': {
      $delete:
        | {
            input: { param: { agent_id: string; fact_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { agent_id: string; fact_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/user-memory/entities/:entity_id': {
      $delete:
        | {
            input: { param: { agent_id: string; entity_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { agent_id: string; entity_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/agents/:agent_id/user-memory/export': {
      $post:
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: ExportUserMemoryRequestModel
            }
            output: ExportUserMemoryResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: ExportUserMemoryRequestModel
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/users/find-by-identity': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: FindAgentsUserByIdentityRequestModel
            }
            output: FindAgentsUserByIdentityResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: FindAgentsUserByIdentityRequestModel
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/environment-variables': {
      $get:
        | {
            input: {
              query: {
                cursor?: unknown
                page_size?: unknown
                label?: unknown
                environment?: unknown
                type?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: EnvironmentVariablesListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                cursor?: unknown
                page_size?: unknown
                label?: unknown
                environment?: unknown
                type?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                cursor?: unknown
                page_size?: unknown
                label?: unknown
                environment?: unknown
                type?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json:
                | CreateStringEnvironmentVariableRequest
                | CreateSecretEnvironmentVariableRequest
                | CreateAuthConnectionEnvironmentVariableRequest
            }
            output: EnvironmentVariableResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json:
                | CreateStringEnvironmentVariableRequest
                | CreateSecretEnvironmentVariableRequest
                | CreateAuthConnectionEnvironmentVariableRequest
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json:
                | CreateStringEnvironmentVariableRequest
                | CreateSecretEnvironmentVariableRequest
                | CreateAuthConnectionEnvironmentVariableRequest
            }
            output: {}
            outputFormat: string
            status: 409
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json:
                | CreateStringEnvironmentVariableRequest
                | CreateSecretEnvironmentVariableRequest
                | CreateAuthConnectionEnvironmentVariableRequest
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/environment-variables/:env_var_id': {
      $get:
        | {
            input: { param: { env_var_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: EnvironmentVariableResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { env_var_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { env_var_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { env_var_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: UpdateEnvironmentVariableRequest
            }
            output: EnvironmentVariableResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { env_var_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: UpdateEnvironmentVariableRequest
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { env_var_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: UpdateEnvironmentVariableRequest
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { env_var_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: UpdateEnvironmentVariableRequest
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { env_var_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { env_var_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { env_var_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: {}
            outputFormat: string
            status: 409
          }
        | {
            input: { param: { env_var_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/environments': {
      $get:
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: EnvironmentsListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: CreateEnvironmentRequest }
            output: EnvironmentResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: CreateEnvironmentRequest }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: CreateEnvironmentRequest }
            output: {}
            outputFormat: string
            status: 409
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: CreateEnvironmentRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/environments/:environment': {
      $delete:
        | {
            input: { param: { environment: string } } & { header: { 'xi-api-key'?: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { environment: string } } & { header: { 'xi-api-key'?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { environment: string } } & { header: { 'xi-api-key'?: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { environment: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/support/requesters': {
      $get:
        | {
            input: { query: { ids?: string[] | null; page_size?: unknown; cursor?: unknown } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: PaginatedResultTicketRequesterResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { ids?: string[] | null; page_size?: unknown; cursor?: unknown } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/support/requesters/sync/slack': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: SyncSlackRequestersRequest }
            output: SyncSlackRequestersResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: SyncSlackRequestersRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/support/tags': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: CreateTicketTagRequest }
            output: TicketTagResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: CreateTicketTagRequest }
            output: {}
            outputFormat: string
            status: 409
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: CreateTicketTagRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: {
              query: {
                ids?: string[] | null
                include_archived?: string
                page_size?: unknown
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: PaginatedResultTicketTagResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                ids?: string[] | null
                include_archived?: string
                page_size?: unknown
                cursor?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/support/tags/:tag_id': {
      $patch:
        | {
            input: { param: { tag_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: UpdateTicketTagRequest
            }
            output: TicketTagResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tag_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: UpdateTicketTagRequest
            }
            output: {}
            outputFormat: string
            status: 409
          }
        | {
            input: { param: { tag_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: UpdateTicketTagRequest
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/support/sla-policies': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: CreateTicketSLAPolicyRequest }
            output: TicketSLAPolicyResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: CreateTicketSLAPolicyRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: {
              query: { include_archived?: string; page_size?: unknown; cursor?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: PaginatedResultTicketSLAPolicyResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { include_archived?: string; page_size?: unknown; cursor?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/support/sla-policies/:policy_id': {
      $get:
        | {
            input: { param: { policy_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: TicketSLAPolicyResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { policy_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { policy_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: UpdateTicketSLAPolicyRequest
            }
            output: TicketSLAPolicyResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { policy_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: UpdateTicketSLAPolicyRequest
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/support/tickets': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: CreateTicketRequest }
            output: GetTicketResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: CreateTicketRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: {
              query: {
                page_size?: unknown
                cursor?: unknown
                search?: unknown
                status?: TicketStatus[] | null
                priority?: TicketPriority[] | null
                sla_status?: TicketSLAStatus[] | null
                deadline_status?: TicketDeadlineStatus[] | null
                requester_user_id?: string[] | null
                assignee_id?: string[] | null
                tag_ids?: string[] | null
                unassigned?: string
                sort_by?: TicketSortBy
                sort_direction?: SortDirection
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: PaginatedResultTicketListItemResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                page_size?: unknown
                cursor?: unknown
                search?: unknown
                status?: TicketStatus[] | null
                priority?: TicketPriority[] | null
                sla_status?: TicketSLAStatus[] | null
                deadline_status?: TicketDeadlineStatus[] | null
                requester_user_id?: string[] | null
                assignee_id?: string[] | null
                tag_ids?: string[] | null
                unassigned?: string
                sort_by?: TicketSortBy
                sort_direction?: SortDirection
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/support/tickets/:ticket_id/messages': {
      $post:
        | {
            input: { param: { ticket_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: CreateTicketMessageRequest
            }
            output: CreateTicketMessageResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { ticket_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: CreateTicketMessageRequest
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/support/tickets/:ticket_id': {
      $get:
        | {
            input: { param: { ticket_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: GetTicketResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { ticket_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { ticket_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: UpdateTicketRequest
            }
            output: GetTicketResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { ticket_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: UpdateTicketRequest
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { ticket_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { ticket_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/realtime/conversation-groups': {
      $get:
        | {
            input: { query: { page_size?: unknown; search?: unknown; cursor?: unknown } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: RealtimeConversationGroupsResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { page_size?: unknown; search?: unknown; cursor?: unknown } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: CreateRealtimeConversationGroupRequestModel
            }
            output: RealtimeConversationGroupResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: CreateRealtimeConversationGroupRequestModel
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/realtime/conversation-groups/:conversation_group_id': {
      $get:
        | {
            input: { param: { conversation_group_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: RealtimeConversationGroupResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { conversation_group_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { conversation_group_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: UpdateRealtimeConversationGroupRequestModel }
            output: RealtimeConversationGroupResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { conversation_group_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: UpdateRealtimeConversationGroupRequestModel }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { conversation_group_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { conversation_group_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/realtime/conversations/:conversation_id/conversation-group': {
      $put:
        | {
            input: { param: { conversation_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: SetConversationGroupRequestModel }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { conversation_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: SetConversationGroupRequestModel }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { conversation_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { conversation_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/convai/realtime/client_secrets': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: CreateClientSecretRequest | null
            }
            output: ClientSecretResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: CreateClientSecretRequest | null
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/music/plan': {
      $post:
        | {
            input: { query: { enable_logging?: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: BodyGenerateCompositionPlanV1MusicPlanPost }
            output: MusicPrompt | CompositionPlan
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { enable_logging?: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: BodyGenerateCompositionPlanV1MusicPlanPost }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/music': {
      $post:
        | {
            input: {
              query: {
                output_format?:
                  | 'auto'
                  | 'mp3_48000_128'
                  | 'mp3_48000_192'
                  | 'mp3_48000_240'
                  | 'mp3_48000_320'
                  | 'mp3_22050_32'
                  | 'mp3_24000_48'
                  | 'mp3_44100_32'
                  | 'mp3_44100_64'
                  | 'mp3_44100_96'
                  | 'mp3_44100_128'
                  | 'mp3_44100_192'
                  | 'pcm_8000'
                  | 'pcm_16000'
                  | 'pcm_22050'
                  | 'pcm_24000'
                  | 'pcm_32000'
                  | 'pcm_44100'
                  | 'pcm_48000'
                  | 'ulaw_8000'
                  | 'alaw_8000'
                  | 'opus_48000_32'
                  | 'opus_48000_64'
                  | 'opus_48000_96'
                  | 'opus_48000_128'
                  | 'opus_48000_192'
                enable_logging?: string
              }
            } & { header: { 'xi-api-key'?: unknown } } & { json: BodyComposeMusicV1MusicPost }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              query: {
                output_format?:
                  | 'auto'
                  | 'mp3_48000_128'
                  | 'mp3_48000_192'
                  | 'mp3_48000_240'
                  | 'mp3_48000_320'
                  | 'mp3_22050_32'
                  | 'mp3_24000_48'
                  | 'mp3_44100_32'
                  | 'mp3_44100_64'
                  | 'mp3_44100_96'
                  | 'mp3_44100_128'
                  | 'mp3_44100_192'
                  | 'pcm_8000'
                  | 'pcm_16000'
                  | 'pcm_22050'
                  | 'pcm_24000'
                  | 'pcm_32000'
                  | 'pcm_44100'
                  | 'pcm_48000'
                  | 'ulaw_8000'
                  | 'alaw_8000'
                  | 'opus_48000_32'
                  | 'opus_48000_64'
                  | 'opus_48000_96'
                  | 'opus_48000_128'
                  | 'opus_48000_192'
                enable_logging?: string
              }
            } & { header: { 'xi-api-key'?: unknown } } & { json: BodyComposeMusicV1MusicPost }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/music/detailed': {
      $post:
        | {
            input: {
              query: {
                output_format?:
                  | 'auto'
                  | 'mp3_48000_128'
                  | 'mp3_48000_192'
                  | 'mp3_48000_240'
                  | 'mp3_48000_320'
                  | 'mp3_22050_32'
                  | 'mp3_24000_48'
                  | 'mp3_44100_32'
                  | 'mp3_44100_64'
                  | 'mp3_44100_96'
                  | 'mp3_44100_128'
                  | 'mp3_44100_192'
                  | 'pcm_8000'
                  | 'pcm_16000'
                  | 'pcm_22050'
                  | 'pcm_24000'
                  | 'pcm_32000'
                  | 'pcm_44100'
                  | 'pcm_48000'
                  | 'ulaw_8000'
                  | 'alaw_8000'
                  | 'opus_48000_32'
                  | 'opus_48000_64'
                  | 'opus_48000_96'
                  | 'opus_48000_128'
                  | 'opus_48000_192'
                enable_logging?: string
              }
            } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyComposeMusicWithADetailedResponseV1MusicDetailedPost
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              query: {
                output_format?:
                  | 'auto'
                  | 'mp3_48000_128'
                  | 'mp3_48000_192'
                  | 'mp3_48000_240'
                  | 'mp3_48000_320'
                  | 'mp3_22050_32'
                  | 'mp3_24000_48'
                  | 'mp3_44100_32'
                  | 'mp3_44100_64'
                  | 'mp3_44100_96'
                  | 'mp3_44100_128'
                  | 'mp3_44100_192'
                  | 'pcm_8000'
                  | 'pcm_16000'
                  | 'pcm_22050'
                  | 'pcm_24000'
                  | 'pcm_32000'
                  | 'pcm_44100'
                  | 'pcm_48000'
                  | 'ulaw_8000'
                  | 'alaw_8000'
                  | 'opus_48000_32'
                  | 'opus_48000_64'
                  | 'opus_48000_96'
                  | 'opus_48000_128'
                  | 'opus_48000_192'
                enable_logging?: string
              }
            } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyComposeMusicWithADetailedResponseV1MusicDetailedPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/music/detailed/stream': {
      $post:
        | {
            input: {
              query: {
                output_format?:
                  | 'auto'
                  | 'mp3_48000_128'
                  | 'mp3_48000_192'
                  | 'mp3_48000_240'
                  | 'mp3_48000_320'
                  | 'mp3_22050_32'
                  | 'mp3_24000_48'
                  | 'mp3_44100_32'
                  | 'mp3_44100_64'
                  | 'mp3_44100_96'
                  | 'mp3_44100_128'
                  | 'mp3_44100_192'
                  | 'pcm_8000'
                  | 'pcm_16000'
                  | 'pcm_22050'
                  | 'pcm_24000'
                  | 'pcm_32000'
                  | 'pcm_44100'
                  | 'pcm_48000'
                  | 'ulaw_8000'
                  | 'alaw_8000'
                  | 'opus_48000_32'
                  | 'opus_48000_64'
                  | 'opus_48000_96'
                  | 'opus_48000_128'
                  | 'opus_48000_192'
                enable_logging?: string
              }
            } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPost
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              query: {
                output_format?:
                  | 'auto'
                  | 'mp3_48000_128'
                  | 'mp3_48000_192'
                  | 'mp3_48000_240'
                  | 'mp3_48000_320'
                  | 'mp3_22050_32'
                  | 'mp3_24000_48'
                  | 'mp3_44100_32'
                  | 'mp3_44100_64'
                  | 'mp3_44100_96'
                  | 'mp3_44100_128'
                  | 'mp3_44100_192'
                  | 'pcm_8000'
                  | 'pcm_16000'
                  | 'pcm_22050'
                  | 'pcm_24000'
                  | 'pcm_32000'
                  | 'pcm_44100'
                  | 'pcm_48000'
                  | 'ulaw_8000'
                  | 'alaw_8000'
                  | 'opus_48000_32'
                  | 'opus_48000_64'
                  | 'opus_48000_96'
                  | 'opus_48000_128'
                  | 'opus_48000_192'
                enable_logging?: string
              }
            } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/music/stream': {
      $post:
        | {
            input: {
              query: {
                output_format?:
                  | 'auto'
                  | 'mp3_48000_128'
                  | 'mp3_48000_192'
                  | 'mp3_48000_240'
                  | 'mp3_48000_320'
                  | 'mp3_22050_32'
                  | 'mp3_24000_48'
                  | 'mp3_44100_32'
                  | 'mp3_44100_64'
                  | 'mp3_44100_96'
                  | 'mp3_44100_128'
                  | 'mp3_44100_192'
                  | 'pcm_8000'
                  | 'pcm_16000'
                  | 'pcm_22050'
                  | 'pcm_24000'
                  | 'pcm_32000'
                  | 'pcm_44100'
                  | 'pcm_48000'
                  | 'ulaw_8000'
                  | 'alaw_8000'
                  | 'opus_48000_32'
                  | 'opus_48000_64'
                  | 'opus_48000_96'
                  | 'opus_48000_128'
                  | 'opus_48000_192'
                enable_logging?: string
              }
            } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyStreamComposedMusicV1MusicStreamPost
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              query: {
                output_format?:
                  | 'auto'
                  | 'mp3_48000_128'
                  | 'mp3_48000_192'
                  | 'mp3_48000_240'
                  | 'mp3_48000_320'
                  | 'mp3_22050_32'
                  | 'mp3_24000_48'
                  | 'mp3_44100_32'
                  | 'mp3_44100_64'
                  | 'mp3_44100_96'
                  | 'mp3_44100_128'
                  | 'mp3_44100_192'
                  | 'pcm_8000'
                  | 'pcm_16000'
                  | 'pcm_22050'
                  | 'pcm_24000'
                  | 'pcm_32000'
                  | 'pcm_44100'
                  | 'pcm_48000'
                  | 'ulaw_8000'
                  | 'alaw_8000'
                  | 'opus_48000_32'
                  | 'opus_48000_64'
                  | 'opus_48000_96'
                  | 'opus_48000_128'
                  | 'opus_48000_192'
                enable_logging?: string
              }
            } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyStreamComposedMusicV1MusicStreamPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/music/upload': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              form: BodyUploadMusicV1MusicUploadPost
            }
            output: MusicUploadResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              form: BodyUploadMusicV1MusicUploadPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/music/stem-separation': {
      $post:
        | {
            input: { query: { output_format?: AllowedOutputFormats; enable_logging?: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { form: BodyStemSeparationV1MusicStemSeparationPost }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { query: { output_format?: AllowedOutputFormats; enable_logging?: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { form: BodyStemSeparationV1MusicStemSeparationPost }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/music/finetunes': {
      $get:
        | {
            input: {
              query: {
                cursor?: unknown
                page_size?: unknown
                visibility?: unknown
                created_by?: unknown
                sort?: 'created_at' | 'name'
                sort_direction?: 'asc' | 'desc'
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: MusicFinetunePageResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                cursor?: unknown
                page_size?: unknown
                visibility?: unknown
                created_by?: unknown
                sort?: 'created_at' | 'name'
                sort_direction?: 'asc' | 'desc'
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              form: BodyCreateMusicFinetuneV1MusicFinetunesPost
            }
            output: MusicFinetuneResponseModel
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              form: BodyCreateMusicFinetuneV1MusicFinetunesPost
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              form: BodyCreateMusicFinetuneV1MusicFinetunesPost
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              form: BodyCreateMusicFinetuneV1MusicFinetunesPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/music/finetunes/:finetune_id': {
      $get:
        | {
            input: { param: { finetune_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: MusicFinetuneResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { finetune_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { finetune_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { finetune_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { finetune_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: UpdateMusicFinetuneRequestModel
            }
            output: MusicFinetuneResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { finetune_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: UpdateMusicFinetuneRequestModel
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { finetune_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: UpdateMusicFinetuneRequestModel
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { finetune_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: UpdateMusicFinetuneRequestModel
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { finetune_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: MusicFinetuneResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { finetune_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { finetune_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { finetune_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/productions/orders': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: CreateOrderRequest | null }
            output: CreateOrderResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: CreateOrderRequest | null }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: {
              query: {
                page_size?: unknown
                offset?: unknown
                status?: OrderState[] | null
                start_date?: unknown
                end_date?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: ListOrdersResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                page_size?: unknown
                offset?: unknown
                status?: OrderState[] | null
                start_date?: unknown
                end_date?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/productions/orders/:order_id': {
      $get:
        | {
            input: { param: { order_id: OrderId } } & { header: { 'xi-api-key'?: unknown } }
            output: OrderResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { order_id: OrderId } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { order_id: OrderId } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyUpdateOrderV1ProductionsOrdersOrderIdPatch
            }
            output: UpdateOrderResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { order_id: OrderId } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyUpdateOrderV1ProductionsOrdersOrderIdPatch
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/productions/orders/:order_id/media': {
      $post:
        | {
            input: { param: { order_id: OrderId } } & { header: { 'xi-api-key'?: unknown } } & {
              form: BodyRegisterMediaV1ProductionsOrdersOrderIdMediaPost
            }
            output: RegisterMediaResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { order_id: OrderId } } & { header: { 'xi-api-key'?: unknown } } & {
              form: BodyRegisterMediaV1ProductionsOrdersOrderIdMediaPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/productions/orders/:order_id/media/:media_id': {
      $get:
        | {
            input: { param: { order_id: OrderId; media_id: MediaId } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: OrderMediaResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { order_id: OrderId; media_id: MediaId } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/productions/orders/:order_id/items': {
      $post:
        | {
            input: { param: { order_id: OrderId } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPost
            }
            output: UpsertOrderItemResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { order_id: OrderId } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/productions/orders/:order_id/items/:item_id': {
      $delete:
        | {
            input: { param: { order_id: OrderId; item_id: ItemId } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: RemoveOrderItemResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { order_id: OrderId; item_id: ItemId } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/productions/orders/:order_id/submit': {
      $post:
        | {
            input: { param: { order_id: OrderId } } & { header: { 'xi-api-key'?: unknown } }
            output: SubmitOrderResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { order_id: OrderId } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/productions/orders/:order_id/deliverables': {
      $get:
        | {
            input: { param: { order_id: OrderId } } & { header: { 'xi-api-key'?: unknown } }
            output: OrderDeliverablesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { order_id: OrderId } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/productions/orders/languages/:order_item_kind': {
      $get:
        | {
            input: { param: { order_item_kind: OrderItemKind } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: LanguagesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { order_item_kind: OrderItemKind } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/voices/pvc': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyCreatePVCVoiceV1VoicesPvcPost
            }
            output: AddVoiceResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyCreatePVCVoiceV1VoicesPvcPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/voices/pvc/:voice_id': {
      $post:
        | {
            input: { param: { voice_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyEditPVCVoiceV1VoicesPvcVoiceIdPost
            }
            output: AddVoiceResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { voice_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyEditPVCVoiceV1VoicesPvcVoiceIdPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/voices/pvc/:voice_id/samples': {
      $post:
        | {
            input: { param: { voice_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              form: BodyAddSamplesToPVCVoiceV1VoicesPvcVoiceIdSamplesPost
            }
            output: SampleResponseModel[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { voice_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              form: BodyAddSamplesToPVCVoiceV1VoicesPvcVoiceIdSamplesPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/voices/pvc/:voice_id/samples/:sample_id': {
      $post:
        | {
            input: { param: { voice_id: string; sample_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: BodyUpdatePVCVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPost }
            output: AddVoiceResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { voice_id: string; sample_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            } & { json: BodyUpdatePVCVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPost }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { voice_id: string; sample_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: DeleteVoiceSampleResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { voice_id: string; sample_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/voices/pvc/:voice_id/samples/:sample_id/audio': {
      $get:
        | {
            input: { param: { voice_id: string; sample_id: string } } & {
              query: { remove_background_noise?: string }
            } & { header: { 'xi-api-key'?: unknown } }
            output: VoiceSamplePreviewResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { voice_id: string; sample_id: string } } & {
              query: { remove_background_noise?: string }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/voices/pvc/:voice_id/samples/:sample_id/waveform': {
      $get:
        | {
            input: { param: { voice_id: string; sample_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: VoiceSampleVisualWaveformResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { voice_id: string; sample_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/voices/pvc/:voice_id/samples/:sample_id/speakers': {
      $get:
        | {
            input: { param: { voice_id: string; sample_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: SpeakerSeparationResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { voice_id: string; sample_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/voices/pvc/:voice_id/samples/:sample_id/separate-speakers': {
      $post:
        | {
            input: { param: { voice_id: string; sample_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: StartSpeakerSeparationResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { voice_id: string; sample_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/voices/pvc/:voice_id/samples/:sample_id/speakers/:speaker_id/audio': {
      $get:
        | {
            input: { param: { voice_id: string; sample_id: string; speaker_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: SpeakerAudioResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { voice_id: string; sample_id: string; speaker_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/voices/pvc/:voice_id/captcha': {
      $get:
        | {
            input: { param: { voice_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { voice_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { param: { voice_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              form: BodyVerifyPVCVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPost
            }
            output: VerifyPVCVoiceCaptchaResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { voice_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              form: BodyVerifyPVCVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/voices/pvc/:voice_id/train': {
      $post:
        | {
            input: { param: { voice_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyRunPVCTrainingV1VoicesPvcVoiceIdTrainPost
            }
            output: StartPVCVoiceTrainingResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { voice_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodyRunPVCTrainingV1VoicesPvcVoiceIdTrainPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/voices/pvc/:voice_id/verification': {
      $post:
        | {
            input: { param: { voice_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              form: BodyRequestManualVerificationV1VoicesPvcVoiceIdVerificationPost
            }
            output: RequestPVCManualVerificationResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { voice_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              form: BodyRequestManualVerificationV1VoicesPvcVoiceIdVerificationPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/flows/video': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: VideoGenerationRequest }
            output: MediaGenerationCreateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: VideoGenerationRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: {
              query: { cursor?: unknown; page_size?: unknown; status?: unknown; model_id?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: MediaGenerationListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { cursor?: unknown; page_size?: unknown; status?: unknown; model_id?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/flows/video/:generation_id': {
      $get:
        | {
            input: { param: { generation_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: MediaGenerationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { generation_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/flows/image': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: ImageGenerationRequest }
            output: MediaGenerationCreateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: ImageGenerationRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: {
              query: { cursor?: unknown; page_size?: unknown; status?: unknown; model_id?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: MediaGenerationListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { cursor?: unknown; page_size?: unknown; status?: unknown; model_id?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/flows/image/:generation_id': {
      $get:
        | {
            input: { param: { generation_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: MediaGenerationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { generation_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/flows/text-to-speech': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: TextToSpeechGenerationRequest }
            output: MediaGenerationCreateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: TextToSpeechGenerationRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: {
              query: { cursor?: unknown; page_size?: unknown; status?: unknown; model_id?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: MediaGenerationListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { cursor?: unknown; page_size?: unknown; status?: unknown; model_id?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/flows/text-to-speech/:generation_id': {
      $get:
        | {
            input: { param: { generation_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: MediaGenerationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { generation_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/flows/templates/:template_id/runs': {
      $post:
        | {
            input: { param: { template_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: TemplateRunCreateRequest
            }
            output: TemplateRunResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { template_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: TemplateRunCreateRequest
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: { param: { template_id: string } } & {
              query: { cursor?: unknown; page_size?: unknown; version_id?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: TemplateRunListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { template_id: string } } & {
              query: { cursor?: unknown; page_size?: unknown; version_id?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/flows/templates/:template_id/runs/:run_id': {
      $get:
        | {
            input: { param: { template_id: string; run_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: TemplateRunResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { template_id: string; run_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/flows/templates': {
      $get:
        | {
            input: {
              query: {
                cursor?: unknown
                page_size?: unknown
                versions_per_template?: unknown
                search?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: TemplateListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                cursor?: unknown
                page_size?: unknown
                versions_per_template?: unknown
                search?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/flows/templates/:template_id': {
      $get:
        | {
            input: { param: { template_id: string } } & {
              query: { versions_per_template?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: TemplateSummary
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { template_id: string } } & {
              query: { versions_per_template?: unknown }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/assets': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { form: BodyUploadAssetV1AssetsPost }
            output: AssetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { form: BodyUploadAssetV1AssetsPost }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: { query: { page_size?: unknown; cursor?: unknown; search?: unknown } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: AssetListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { page_size?: unknown; cursor?: unknown; search?: unknown } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/assets/:asset_id': {
      $get:
        | {
            input: { param: { asset_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: AssetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { asset_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { asset_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { asset_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/workspace/analytics/query/usage-by-product-over-time': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePost
            }
            output: WorkspaceAnalyticsQueryResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/workspace/analytics/usage': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePost
            }
            output: WorkspaceAnalyticsQueryResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/workspace/analytics/requests': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyListAPIRequestsV1WorkspaceAnalyticsRequestsPost
            }
            output: WorkspaceAnalyticsQueryResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: BodyListAPIRequestsV1WorkspaceAnalyticsRequestsPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/workspace/webhooks/:webhook_id/test': {
      $post:
        | {
            input: { param: { webhook_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodySendTestWebhookEventV1WorkspaceWebhooksWebhookIdTestPost
            }
            output: WebhookSendResultResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { webhook_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodySendTestWebhookEventV1WorkspaceWebhooksWebhookIdTestPost
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/workspace/webhooks/:webhook_id/deliveries/:delivery_id/redeliver': {
      $post:
        | {
            input: { param: { webhook_id: string; delivery_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: WebhookSendResultResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { webhook_id: string; delivery_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/services': {
      $get:
        | {
            input: {
              query: { staff_id?: unknown; asset_id?: unknown; is_active?: unknown; kind?: unknown }
            } & { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } }
            output: ReceptionService[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { staff_id?: unknown; asset_id?: unknown; is_active?: unknown; kind?: unknown }
            } & { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } } & {
              json: ReceptionCreateServiceRequest
            }
            output: ReceptionService
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } } & {
              json: ReceptionCreateServiceRequest
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/services/:service_id': {
      $get:
        | {
            input: { param: { service_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: ReceptionService
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { service_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $put:
        | {
            input: { param: { service_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            } & { json: ReceptionUpdateServiceRequestPatch }
            output: ReceptionServiceUpdateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { service_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            } & { json: ReceptionUpdateServiceRequestPatch }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { service_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: { [key: string]: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { service_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/services/:service_id/confirm-update': {
      $post:
        | {
            input: { param: { service_id: string } } & { query: { reprice?: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            } & { json: ReceptionConfirmServiceUpdateRequest }
            output: ReceptionServiceUpdateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { service_id: string } } & { query: { reprice?: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            } & { json: ReceptionConfirmServiceUpdateRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/assets': {
      $get:
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } }
            output: ReceptionAssetResource[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } } & {
              json: ReceptionCreateAssetRequest
            }
            output: ReceptionAssetResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } } & {
              json: ReceptionCreateAssetRequest
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/assets/:asset_id': {
      $get:
        | {
            input: { param: { asset_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: ReceptionAssetResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { asset_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $put:
        | {
            input: { param: { asset_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            } & { json: ReceptionUpdateAssetRequestPatch }
            output: ReceptionAssetResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { asset_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            } & { json: ReceptionUpdateAssetRequestPatch }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { asset_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: { [key: string]: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { asset_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/products': {
      $get:
        | {
            input: { query: { group?: unknown; is_active?: unknown } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: ReceptionProduct[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { group?: unknown; is_active?: unknown } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } } & {
              json: ReceptionCreateProductRequest
            }
            output: ReceptionProduct
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } } & {
              json: ReceptionCreateProductRequest
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/products/:product_id': {
      $get:
        | {
            input: { param: { product_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: ReceptionProduct
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { product_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $put:
        | {
            input: { param: { product_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            } & { json: ReceptionUpdateProductRequestPatch }
            output: ReceptionProduct
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { product_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            } & { json: ReceptionUpdateProductRequestPatch }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { product_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: { [key: string]: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { product_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/products/:product_id/stock': {
      $patch:
        | {
            input: { param: { product_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            } & { json: ReceptionUpdateProductStockRequest }
            output: ReceptionProduct
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { product_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            } & { json: ReceptionUpdateProductStockRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/products/:product_id/stock/adjust': {
      $post:
        | {
            input: { param: { product_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            } & { json: ReceptionAdjustProductStockRequest }
            output: ReceptionProduct
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { product_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            } & { json: ReceptionAdjustProductStockRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/staff': {
      $get:
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } }
            output: ReceptionStaffResource[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } } & {
              json: ReceptionCreateStaffRequest
            }
            output: ReceptionStaffResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } } & {
              json: ReceptionCreateStaffRequest
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/staff/:staff_id': {
      $get:
        | {
            input: { param: { staff_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: ReceptionStaffResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { staff_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $put:
        | {
            input: { param: { staff_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            } & { json: ReceptionUpdateStaffRequestPatch }
            output: ReceptionStaffResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { staff_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            } & { json: ReceptionUpdateStaffRequestPatch }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { staff_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: { [key: string]: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { staff_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/customer-facing-agents': {
      $get:
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } }
            output: ReceptionCustomerFacingAgentResponse[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/customer-facing-agents/:agent_id': {
      $patch:
        | {
            input: { param: { agent_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            } & { json: ReceptionUpdateCustomerFacingAgentRequest }
            output: ReceptionCustomerFacingAgentResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            } & { json: ReceptionUpdateCustomerFacingAgentRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/customer-facing-agents/:agent_id/activate': {
      $post:
        | {
            input: { param: { agent_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: ReceptionCustomerFacingAgentResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/customer-facing-agents/:agent_id/rules': {
      $post:
        | {
            input: { param: { agent_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            } & { json: ReceptionCreateAgentRuleRequest }
            output: AgentRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            } & { json: ReceptionCreateAgentRuleRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/customer-facing-agents/:agent_id/rules/:rule_id': {
      $put:
        | {
            input: { param: { agent_id: string; rule_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            } & { json: ReceptionUpdateAgentRuleRequest }
            output: AgentRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string; rule_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            } & { json: ReceptionUpdateAgentRuleRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { agent_id: string; rule_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: { [key: string]: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string; rule_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/customer-facing-agents/:agent_id/procedures': {
      $get:
        | {
            input: { param: { agent_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: ReceptionProcedureResponse[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { param: { agent_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            } & { json: ReceptionCreateProcedureRequest }
            output: ReceptionProcedure
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { agent_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            } & { json: ReceptionCreateProcedureRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/customer-facing-agents/:agent_id/procedures/:procedure_id': {
      $put:
        | {
            input: { param: { agent_id: string; procedure_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            } & { json: ReceptionUpdateProcedureRequest }
            output: ReceptionProcedure
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string; procedure_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            } & { json: ReceptionUpdateProcedureRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { agent_id: string; procedure_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: { [key: string]: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string; procedure_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/customer-facing-agents/:agent_id/transfer-rules': {
      $post:
        | {
            input: { param: { agent_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            } & { json: ReceptionCreateTransferRuleRequest }
            output: ReceptionTransferRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            } & { json: ReceptionCreateTransferRuleRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/customer-facing-agents/:agent_id/transfer-rules/:rule_id': {
      $put:
        | {
            input: { param: { agent_id: string; rule_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            } & { json: ReceptionUpdateTransferRuleRequest }
            output: ReceptionTransferRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string; rule_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            } & { json: ReceptionUpdateTransferRuleRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { agent_id: string; rule_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: { [key: string]: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string; rule_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/pronunciation-rules': {
      $get:
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } }
            output: ReceptionPronunciationRulesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $put:
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } } & {
              json: ReceptionSetPronunciationRulesRequest
            }
            output: ReceptionPronunciationRulesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } } & {
              json: ReceptionSetPronunciationRulesRequest
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/phone-numbers/assignments': {
      $get:
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } }
            output: ReceptionPhoneAssignment[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } } & {
              json: CreatePhoneAssignmentRequest
            }
            output: ReceptionPhoneAssignment
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } } & {
              json: CreatePhoneAssignmentRequest
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/phone-numbers/assignments/:phone_assignment_id': {
      $delete:
        | {
            input: { param: { phone_assignment_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { phone_assignment_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { phone_assignment_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            } & { json: ReassignPhoneRequest }
            output: ReceptionPhoneAssignment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { phone_assignment_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            } & { json: ReassignPhoneRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/holidays': {
      $get:
        | {
            input: {
              query: {
                start_unix?: unknown
                end_unix?: unknown
                time_off_type?: unknown
                resource_id?: unknown
                location_id?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } }
            output: HolidayResponseModel[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                start_unix?: unknown
                end_unix?: unknown
                time_off_type?: unknown
                resource_id?: unknown
                location_id?: unknown
              }
            } & { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } } & {
              json: ReceptionCreateHolidayRequest
            }
            output: HolidayResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } } & {
              json: ReceptionCreateHolidayRequest
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/holidays/:holiday_id': {
      $get:
        | {
            input: { param: { holiday_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: HolidayResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { holiday_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $put:
        | {
            input: { param: { holiday_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            } & { json: ReceptionUpdateHolidayRequestPatch }
            output: HolidayResponseModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { holiday_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            } & { json: ReceptionUpdateHolidayRequestPatch }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { holiday_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: { [key: string]: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { holiday_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/locations': {
      $get:
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } }
            output: ReceptionLocationResponse[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } } & {
              json: ReceptionLocationRequest
            }
            output: ReceptionLocationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } } & {
              json: ReceptionLocationRequest
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/locations/:location_id': {
      $get:
        | {
            input: { param: { location_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: ReceptionLocationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { location_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $put:
        | {
            input: { param: { location_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            } & { json: ReceptionLocationRequestPatch }
            output: ReceptionLocationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { location_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            } & { json: ReceptionLocationRequestPatch }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { location_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: { [key: string]: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { location_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/agent-info': {
      $get:
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } }
            output: ReceptionAgentInfoResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $put:
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } } & {
              json: ReceptionUpdateAgentInfoRequest
            }
            output: ReceptionAgentInfoResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } } & {
              json: ReceptionUpdateAgentInfoRequest
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/knowledge-sources': {
      $get:
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } }
            output: ReceptionKnowledgeSource[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } } & {
              form: BodySmbUploadKnowledgeSource
            }
            output: ReceptionKnowledgeSource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } } & {
              form: BodySmbUploadKnowledgeSource
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/knowledge-sources/:source_id': {
      $get:
        | {
            input: { param: { source_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: ReceptionKnowledgeSource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { source_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { source_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: { [key: string]: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { source_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/knowledge-sources/urls': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } } & {
              json: AddUrlRequest
            }
            output: ReceptionKnowledgeSource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } } & {
              json: AddUrlRequest
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/reseller/workspaces': {
      $get:
        | {
            input: {
              query: {
                cursor?: unknown
                page_size?: unknown
                search?: unknown
                sort?: ResellerWorkspaceSort
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: ResellerWorkspacesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                cursor?: unknown
                page_size?: unknown
                search?: unknown
                sort?: ResellerWorkspaceSort
              }
            } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: ReceptionProvisionResellerWorkspaceRequest
            }
            output: ProvisionResellerWorkspaceResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & {
              json: ReceptionProvisionResellerWorkspaceRequest
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/reseller/workspaces/:workspace_id': {
      $patch:
        | {
            input: { param: { workspace_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: UpdateResellerWorkspaceRequest
            }
            output: ResellerWorkspaceSummary
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: UpdateResellerWorkspaceRequest
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/reseller/workspaces/:workspace_id/complete-onboarding': {
      $post:
        | {
            input: { param: { workspace_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: ResellerWorkspaceOnboardingResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/reseller/workspaces/:workspace_id/team': {
      $get:
        | {
            input: { param: { workspace_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: ReceptionResellerWorkspaceTeamResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/reseller/workspaces/:workspace_id/team/invites': {
      $post:
        | {
            input: { param: { workspace_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: CreateTeamInviteRequest
            }
            output: ReceptionResellerWorkspaceTeamResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: CreateTeamInviteRequest
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/reseller/workspaces/:workspace_id/team/invites/resend': {
      $post:
        | {
            input: { param: { workspace_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodySmbResellerResendWorkspaceInvite
            }
            output: ReceptionResellerWorkspaceTeamResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodySmbResellerResendWorkspaceInvite
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/reseller/workspaces/:workspace_id/team/invites/revoke': {
      $post:
        | {
            input: { param: { workspace_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodySmbResellerRevokeWorkspaceInvite
            }
            output: ReceptionResellerWorkspaceTeamResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: BodySmbResellerRevokeWorkspaceInvite
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/reseller/workspaces/:workspace_id/team/members/:user_id': {
      $delete:
        | {
            input: { param: { workspace_id: string; user_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: ReceptionResellerWorkspaceTeamResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace_id: string; user_id: string } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/reseller/workspaces/:workspace_id/subscription': {
      $post:
        | {
            input: { param: { workspace_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: AssignResellerTierRequest
            }
            output: { [key: string]: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: AssignResellerTierRequest
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { workspace_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: ChangeResellerTierRequest
            }
            output: { [key: string]: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace_id: string } } & { header: { 'xi-api-key'?: unknown } } & {
              json: ChangeResellerTierRequest
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { workspace_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: { [key: string]: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/reseller/workspaces/:workspace_id/subscription/restore': {
      $post:
        | {
            input: { param: { workspace_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: { [key: string]: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/reseller/workspaces/:workspace_id/subscription/cancel-downgrade': {
      $post:
        | {
            input: { param: { workspace_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: { [key: string]: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/reseller/tier-ladder': {
      $get:
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: ResellerTierResponse[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/reseller/billing/invoices': {
      $get:
        | {
            input: { query: { cursor?: unknown; page_size?: unknown } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: ResellerInvoicesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { cursor?: unknown; page_size?: unknown } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/reseller/billing/invoices/:invoice_id': {
      $get:
        | {
            input: { param: { invoice_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: ResellerInvoiceDetail
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { invoice_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/reseller/billing/upcoming': {
      $get:
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: ResellerUpcomingPaymentsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/reseller/bulk-operations': {
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: CreateBulkOperationRequest }
            output: BulkOperationResponse
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { header: { 'xi-api-key'?: unknown } } & { json: CreateBulkOperationRequest }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: { query: { cursor?: unknown; page_size?: unknown } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: BulkOperationsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { cursor?: unknown; page_size?: unknown } } & {
              header: { 'xi-api-key'?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/reseller/bulk-operations/:batch_id': {
      $get:
        | {
            input: { param: { batch_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: BulkOperationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { batch_id: string } } & { header: { 'xi-api-key'?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/team/members': {
      $get:
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } }
            output: ReceptionTeamMemberResponse[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/team/invites': {
      $get:
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } }
            output: ReceptionTeamInviteResponse[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } } & {
              json: CreateTeamInviteRequest
            }
            output: { [key: string]: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } } & {
              json: CreateTeamInviteRequest
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } } & {
              json: BodySmbCancelTeamInvite
            }
            output: { [key: string]: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string } } & {
              json: BodySmbCancelTeamInvite
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/reception/team/members/:user_id': {
      $patch:
        | {
            input: { param: { user_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            } & { json: BodySmbUpdateTeamMemberRole }
            output: { [key: string]: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            } & { json: BodySmbUpdateTeamMemberRole }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { user_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: { [key: string]: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_id: string } } & {
              header: { 'xi-api-key'?: unknown; 'xi-workspace-id': string }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & { '/docs': { $get: { input: {}; output: any; outputFormat: 'json'; status: 200 } } },
  '/'
>
export default routes
