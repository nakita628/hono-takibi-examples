type FallbackAssemblyAITranscriber = {
  provider: 'assembly-ai'
  language?: 'multi' | 'en'
  realtimeUrl?: string
  wordBoost?: string[]
  endUtteranceSilenceThreshold?: number
  confidenceThreshold?: number
  formatTurns?: boolean
  endOfTurnConfidenceThreshold?: number
  minEndOfTurnSilenceWhenConfident?: number
  wordFinalizationMaxWaitTime?: number
  maxTurnSilence?: number
  vadAssistedEndpointingEnabled?: boolean
  mode?: 'max_accuracy' | 'min_latency' | 'balanced'
  prompt?: string
  agentContext?: string
  agentContextAutoUpdateEnabled?: boolean
  languageCodes?: (
    | 'en'
    | 'es'
    | 'fr'
    | 'de'
    | 'it'
    | 'pt'
    | 'tr'
    | 'nl'
    | 'sv'
    | 'no'
    | 'da'
    | 'fi'
    | 'hi'
    | 'vi'
    | 'ar'
    | 'he'
    | 'ja'
    | 'zh'
    | 'ur'
    | 'ru'
    | 'ko'
    | 'ca'
    | 'gl'
    | 'ro'
    | 'et'
    | 'fa'
    | 'yue'
    | 'af'
    | 'mr'
    | 'zu'
    | 'xh'
    | 'nn'
  )[]
  speechModel?:
    | 'universal-streaming-english'
    | 'universal-streaming-multilingual'
    | 'universal-3-5-pro'
    | 'universal-3-6-pro'
    | 'assemblyai-stt-3-7-realtime-agent'
    | 'assemblyai-stt-3-7-realtime'
  keytermsPrompt?: string[]
  disablePartialTranscripts?: boolean
}
type FallbackAzureSpeechTranscriber = {
  provider: 'azure'
  language?:
    | 'af-ZA'
    | 'am-ET'
    | 'ar-AE'
    | 'ar-BH'
    | 'ar-DZ'
    | 'ar-EG'
    | 'ar-IL'
    | 'ar-IQ'
    | 'ar-JO'
    | 'ar-KW'
    | 'ar-LB'
    | 'ar-LY'
    | 'ar-MA'
    | 'ar-OM'
    | 'ar-PS'
    | 'ar-QA'
    | 'ar-SA'
    | 'ar-SY'
    | 'ar-TN'
    | 'ar-YE'
    | 'az-AZ'
    | 'bg-BG'
    | 'bn-IN'
    | 'bs-BA'
    | 'ca-ES'
    | 'cs-CZ'
    | 'cy-GB'
    | 'da-DK'
    | 'de-AT'
    | 'de-CH'
    | 'de-DE'
    | 'el-GR'
    | 'en-AU'
    | 'en-CA'
    | 'en-GB'
    | 'en-GH'
    | 'en-HK'
    | 'en-IE'
    | 'en-IN'
    | 'en-KE'
    | 'en-NG'
    | 'en-NZ'
    | 'en-PH'
    | 'en-SG'
    | 'en-TZ'
    | 'en-US'
    | 'en-ZA'
    | 'es-AR'
    | 'es-BO'
    | 'es-CL'
    | 'es-CO'
    | 'es-CR'
    | 'es-CU'
    | 'es-DO'
    | 'es-EC'
    | 'es-ES'
    | 'es-GQ'
    | 'es-GT'
    | 'es-HN'
    | 'es-MX'
    | 'es-NI'
    | 'es-PA'
    | 'es-PE'
    | 'es-PR'
    | 'es-PY'
    | 'es-SV'
    | 'es-US'
    | 'es-UY'
    | 'es-VE'
    | 'et-EE'
    | 'eu-ES'
    | 'fa-IR'
    | 'fi-FI'
    | 'fil-PH'
    | 'fr-BE'
    | 'fr-CA'
    | 'fr-CH'
    | 'fr-FR'
    | 'ga-IE'
    | 'gl-ES'
    | 'gu-IN'
    | 'he-IL'
    | 'hi-IN'
    | 'hr-HR'
    | 'hu-HU'
    | 'hy-AM'
    | 'id-ID'
    | 'is-IS'
    | 'it-CH'
    | 'it-IT'
    | 'ja-JP'
    | 'jv-ID'
    | 'ka-GE'
    | 'kk-KZ'
    | 'km-KH'
    | 'kn-IN'
    | 'ko-KR'
    | 'lo-LA'
    | 'lt-LT'
    | 'lv-LV'
    | 'mk-MK'
    | 'ml-IN'
    | 'mn-MN'
    | 'mr-IN'
    | 'ms-MY'
    | 'mt-MT'
    | 'my-MM'
    | 'nb-NO'
    | 'ne-NP'
    | 'nl-BE'
    | 'nl-NL'
    | 'pa-IN'
    | 'pl-PL'
    | 'ps-AF'
    | 'pt-BR'
    | 'pt-PT'
    | 'ro-RO'
    | 'ru-RU'
    | 'si-LK'
    | 'sk-SK'
    | 'sl-SI'
    | 'so-SO'
    | 'sq-AL'
    | 'sr-RS'
    | 'sv-SE'
    | 'sw-KE'
    | 'sw-TZ'
    | 'ta-IN'
    | 'te-IN'
    | 'th-TH'
    | 'tr-TR'
    | 'uk-UA'
    | 'ur-IN'
    | 'uz-UZ'
    | 'vi-VN'
    | 'wuu-CN'
    | 'yue-CN'
    | 'zh-CN'
    | 'zh-CN-shandong'
    | 'zh-CN-sichuan'
    | 'zh-HK'
    | 'zh-TW'
    | 'zu-ZA'
  segmentationStrategy?: 'Default' | 'Time' | 'Semantic'
  segmentationSilenceTimeoutMs?: number
  segmentationMaximumTimeMs?: number
}
type BackoffPlan = {
  type: 'fixed' | 'exponential'
  maxRetries: number
  baseDelaySeconds: number
  excludedStatusCodes?: { [key: string]: unknown }[]
}
type Server = {
  timeoutSeconds?: number
  credentialId?: string
  staticIpAddressesEnabled?: boolean
  encryptedPaths?: string[]
  url?: string
  headers?: { [key: string]: unknown }
  backoffPlan?: BackoffPlan
}
type FallbackCustomTranscriber = { provider: 'custom-transcriber'; server: Server }
type FallbackDeepgramTranscriber = {
  provider: 'deepgram'
  model?:
    | 'nova-3'
    | 'nova-3-general'
    | 'nova-3-medical'
    | 'nova-3-pharma'
    | 'nova-2'
    | 'nova-2-general'
    | 'nova-2-meeting'
    | 'nova-2-phonecall'
    | 'nova-2-finance'
    | 'nova-2-conversationalai'
    | 'nova-2-voicemail'
    | 'nova-2-video'
    | 'nova-2-medical'
    | 'nova-2-drivethru'
    | 'nova-2-automotive'
    | 'nova'
    | 'nova-general'
    | 'nova-phonecall'
    | 'nova-medical'
    | 'enhanced'
    | 'enhanced-general'
    | 'enhanced-meeting'
    | 'enhanced-phonecall'
    | 'enhanced-finance'
    | 'base'
    | 'base-general'
    | 'base-meeting'
    | 'base-phonecall'
    | 'base-finance'
    | 'base-conversationalai'
    | 'base-voicemail'
    | 'base-video'
    | 'whisper'
    | 'flux-general-en'
    | 'flux-general-multi'
    | string
  language?:
    | 'ar'
    | 'az'
    | 'ba'
    | 'be'
    | 'bg'
    | 'bn'
    | 'br'
    | 'bs'
    | 'ca'
    | 'cs'
    | 'da'
    | 'da-DK'
    | 'de'
    | 'de-CH'
    | 'el'
    | 'en'
    | 'en-AU'
    | 'en-CA'
    | 'en-GB'
    | 'en-IE'
    | 'en-IN'
    | 'en-NZ'
    | 'en-US'
    | 'es'
    | 'es-419'
    | 'es-LATAM'
    | 'et'
    | 'eu'
    | 'fa'
    | 'fi'
    | 'fr'
    | 'fr-CA'
    | 'ha'
    | 'haw'
    | 'he'
    | 'hi'
    | 'hi-Latn'
    | 'hr'
    | 'hu'
    | 'id'
    | 'is'
    | 'it'
    | 'ja'
    | 'jw'
    | 'kn'
    | 'ko'
    | 'ko-KR'
    | 'ln'
    | 'lt'
    | 'lv'
    | 'mk'
    | 'mr'
    | 'ms'
    | 'multi'
    | 'nl'
    | 'nl-BE'
    | 'no'
    | 'pl'
    | 'pt'
    | 'pt-BR'
    | 'pt-PT'
    | 'ro'
    | 'ru'
    | 'sk'
    | 'sl'
    | 'sn'
    | 'so'
    | 'sr'
    | 'su'
    | 'sv'
    | 'sv-SE'
    | 'ta'
    | 'taq'
    | 'te'
    | 'th'
    | 'th-TH'
    | 'tl'
    | 'tr'
    | 'tt'
    | 'uk'
    | 'ur'
    | 'vi'
    | 'yo'
    | 'zh'
    | 'zh-CN'
    | 'zh-HK'
    | 'zh-Hans'
    | 'zh-Hant'
    | 'zh-TW'
  smartFormat?: boolean
  mipOptOut?: boolean
  numerals?: boolean
  profanityFilter?: boolean
  redaction?: 'pci' | 'pii' | 'phi' | 'numbers'
  confidenceThreshold?: number
  feedbackFilterEnabled?: boolean
  eotThreshold?: number
  eotTimeoutMs?: number
  languages?: string[]
  keywords?: string[]
  keyterm?: string[]
  endpointing?: number
}
type FallbackElevenLabsTranscriber = {
  provider: '11labs'
  model?: 'scribe_v1' | 'scribe_v2' | 'scribe_v2_realtime' | 'scribe_v3_live'
  commitStrategy?: 'vad' | 'turn_prediction'
  language?:
    | 'aa'
    | 'ab'
    | 'ae'
    | 'af'
    | 'ak'
    | 'am'
    | 'an'
    | 'ar'
    | 'as'
    | 'av'
    | 'ay'
    | 'az'
    | 'ba'
    | 'be'
    | 'bg'
    | 'bh'
    | 'bi'
    | 'bm'
    | 'bn'
    | 'bo'
    | 'br'
    | 'bs'
    | 'ca'
    | 'ce'
    | 'ch'
    | 'co'
    | 'cr'
    | 'cs'
    | 'cu'
    | 'cv'
    | 'cy'
    | 'da'
    | 'de'
    | 'dv'
    | 'dz'
    | 'ee'
    | 'el'
    | 'en'
    | 'eo'
    | 'es'
    | 'et'
    | 'eu'
    | 'fa'
    | 'ff'
    | 'fi'
    | 'fj'
    | 'fo'
    | 'fr'
    | 'fy'
    | 'ga'
    | 'gd'
    | 'gl'
    | 'gn'
    | 'gu'
    | 'gv'
    | 'ha'
    | 'he'
    | 'hi'
    | 'ho'
    | 'hr'
    | 'ht'
    | 'hu'
    | 'hy'
    | 'hz'
    | 'ia'
    | 'id'
    | 'ie'
    | 'ig'
    | 'ii'
    | 'ik'
    | 'io'
    | 'is'
    | 'it'
    | 'iu'
    | 'ja'
    | 'jv'
    | 'ka'
    | 'kg'
    | 'ki'
    | 'kj'
    | 'kk'
    | 'kl'
    | 'km'
    | 'kn'
    | 'ko'
    | 'kr'
    | 'ks'
    | 'ku'
    | 'kv'
    | 'kw'
    | 'ky'
    | 'la'
    | 'lb'
    | 'lg'
    | 'li'
    | 'ln'
    | 'lo'
    | 'lt'
    | 'lu'
    | 'lv'
    | 'mg'
    | 'mh'
    | 'mi'
    | 'mk'
    | 'ml'
    | 'mn'
    | 'mr'
    | 'ms'
    | 'mt'
    | 'my'
    | 'na'
    | 'nb'
    | 'nd'
    | 'ne'
    | 'ng'
    | 'nl'
    | 'nn'
    | 'no'
    | 'nr'
    | 'nv'
    | 'ny'
    | 'oc'
    | 'oj'
    | 'om'
    | 'or'
    | 'os'
    | 'pa'
    | 'pi'
    | 'pl'
    | 'ps'
    | 'pt'
    | 'qu'
    | 'rm'
    | 'rn'
    | 'ro'
    | 'ru'
    | 'rw'
    | 'sa'
    | 'sc'
    | 'sd'
    | 'se'
    | 'sg'
    | 'si'
    | 'sk'
    | 'sl'
    | 'sm'
    | 'sn'
    | 'so'
    | 'sq'
    | 'sr'
    | 'ss'
    | 'st'
    | 'su'
    | 'sv'
    | 'sw'
    | 'ta'
    | 'te'
    | 'tg'
    | 'th'
    | 'ti'
    | 'tk'
    | 'tl'
    | 'tn'
    | 'to'
    | 'tr'
    | 'ts'
    | 'tt'
    | 'tw'
    | 'ty'
    | 'ug'
    | 'uk'
    | 'ur'
    | 'uz'
    | 've'
    | 'vi'
    | 'vo'
    | 'wa'
    | 'wo'
    | 'xh'
    | 'yi'
    | 'yue'
    | 'yo'
    | 'za'
    | 'zh'
    | 'zu'
    | 'multi'
  languages?: (
    | 'aa'
    | 'ab'
    | 'ae'
    | 'af'
    | 'ak'
    | 'am'
    | 'an'
    | 'ar'
    | 'as'
    | 'av'
    | 'ay'
    | 'az'
    | 'ba'
    | 'be'
    | 'bg'
    | 'bh'
    | 'bi'
    | 'bm'
    | 'bn'
    | 'bo'
    | 'br'
    | 'bs'
    | 'ca'
    | 'ce'
    | 'ch'
    | 'co'
    | 'cr'
    | 'cs'
    | 'cu'
    | 'cv'
    | 'cy'
    | 'da'
    | 'de'
    | 'dv'
    | 'dz'
    | 'ee'
    | 'el'
    | 'en'
    | 'eo'
    | 'es'
    | 'et'
    | 'eu'
    | 'fa'
    | 'ff'
    | 'fi'
    | 'fj'
    | 'fo'
    | 'fr'
    | 'fy'
    | 'ga'
    | 'gd'
    | 'gl'
    | 'gn'
    | 'gu'
    | 'gv'
    | 'ha'
    | 'he'
    | 'hi'
    | 'ho'
    | 'hr'
    | 'ht'
    | 'hu'
    | 'hy'
    | 'hz'
    | 'ia'
    | 'id'
    | 'ie'
    | 'ig'
    | 'ii'
    | 'ik'
    | 'io'
    | 'is'
    | 'it'
    | 'iu'
    | 'ja'
    | 'jv'
    | 'ka'
    | 'kg'
    | 'ki'
    | 'kj'
    | 'kk'
    | 'kl'
    | 'km'
    | 'kn'
    | 'ko'
    | 'kr'
    | 'ks'
    | 'ku'
    | 'kv'
    | 'kw'
    | 'ky'
    | 'la'
    | 'lb'
    | 'lg'
    | 'li'
    | 'ln'
    | 'lo'
    | 'lt'
    | 'lu'
    | 'lv'
    | 'mg'
    | 'mh'
    | 'mi'
    | 'mk'
    | 'ml'
    | 'mn'
    | 'mr'
    | 'ms'
    | 'mt'
    | 'my'
    | 'na'
    | 'nb'
    | 'nd'
    | 'ne'
    | 'ng'
    | 'nl'
    | 'nn'
    | 'no'
    | 'nr'
    | 'nv'
    | 'ny'
    | 'oc'
    | 'oj'
    | 'om'
    | 'or'
    | 'os'
    | 'pa'
    | 'pi'
    | 'pl'
    | 'ps'
    | 'pt'
    | 'qu'
    | 'rm'
    | 'rn'
    | 'ro'
    | 'ru'
    | 'rw'
    | 'sa'
    | 'sc'
    | 'sd'
    | 'se'
    | 'sg'
    | 'si'
    | 'sk'
    | 'sl'
    | 'sm'
    | 'sn'
    | 'so'
    | 'sq'
    | 'sr'
    | 'ss'
    | 'st'
    | 'su'
    | 'sv'
    | 'sw'
    | 'ta'
    | 'te'
    | 'tg'
    | 'th'
    | 'ti'
    | 'tk'
    | 'tl'
    | 'tn'
    | 'to'
    | 'tr'
    | 'ts'
    | 'tt'
    | 'tw'
    | 'ty'
    | 'ug'
    | 'uk'
    | 'ur'
    | 'uz'
    | 've'
    | 'vi'
    | 'vo'
    | 'wa'
    | 'wo'
    | 'xh'
    | 'yi'
    | 'yue'
    | 'yo'
    | 'za'
    | 'zh'
    | 'zu'
  )[]
  keyterms?: string[]
  silenceThresholdSeconds?: number
  confidenceThreshold?: number
  minSpeechDurationMs?: number
  minSilenceDurationMs?: number
}
type GladiaVocabularyItemDTO = {
  value: string
  pronunciations?: string[]
  intensity?: number
  language?: string
}
type GladiaCustomVocabularyConfigDTO = {
  vocabulary: (string | GladiaVocabularyItemDTO)[]
  defaultIntensity?: number
}
type FallbackGladiaTranscriber = {
  provider: 'gladia'
  model?: 'fast' | 'accurate' | 'solaria-1'
  languageBehaviour?: 'manual' | 'automatic single language' | 'automatic multiple languages'
  language?:
    | 'af'
    | 'sq'
    | 'am'
    | 'ar'
    | 'hy'
    | 'as'
    | 'az'
    | 'ba'
    | 'eu'
    | 'be'
    | 'bn'
    | 'bs'
    | 'br'
    | 'bg'
    | 'ca'
    | 'zh'
    | 'hr'
    | 'cs'
    | 'da'
    | 'nl'
    | 'en'
    | 'et'
    | 'fo'
    | 'fi'
    | 'fr'
    | 'gl'
    | 'ka'
    | 'de'
    | 'el'
    | 'gu'
    | 'ht'
    | 'ha'
    | 'haw'
    | 'he'
    | 'hi'
    | 'hu'
    | 'is'
    | 'id'
    | 'it'
    | 'ja'
    | 'jv'
    | 'kn'
    | 'kk'
    | 'km'
    | 'ko'
    | 'lo'
    | 'la'
    | 'lv'
    | 'ln'
    | 'lt'
    | 'lb'
    | 'mk'
    | 'mg'
    | 'ms'
    | 'ml'
    | 'mt'
    | 'mi'
    | 'mr'
    | 'mn'
    | 'my'
    | 'ne'
    | 'no'
    | 'nn'
    | 'oc'
    | 'ps'
    | 'fa'
    | 'pl'
    | 'pt'
    | 'pa'
    | 'ro'
    | 'ru'
    | 'sa'
    | 'sr'
    | 'sn'
    | 'sd'
    | 'si'
    | 'sk'
    | 'sl'
    | 'so'
    | 'es'
    | 'su'
    | 'sw'
    | 'sv'
    | 'tl'
    | 'tg'
    | 'ta'
    | 'tt'
    | 'te'
    | 'th'
    | 'bo'
    | 'tr'
    | 'tk'
    | 'uk'
    | 'ur'
    | 'uz'
    | 'vi'
    | 'cy'
    | 'yi'
    | 'yo'
  languages?: (
    | 'af'
    | 'sq'
    | 'am'
    | 'ar'
    | 'hy'
    | 'as'
    | 'az'
    | 'ba'
    | 'eu'
    | 'be'
    | 'bn'
    | 'bs'
    | 'br'
    | 'bg'
    | 'ca'
    | 'zh'
    | 'hr'
    | 'cs'
    | 'da'
    | 'nl'
    | 'en'
    | 'et'
    | 'fo'
    | 'fi'
    | 'fr'
    | 'gl'
    | 'ka'
    | 'de'
    | 'el'
    | 'gu'
    | 'ht'
    | 'ha'
    | 'haw'
    | 'he'
    | 'hi'
    | 'hu'
    | 'is'
    | 'id'
    | 'it'
    | 'ja'
    | 'jv'
    | 'kn'
    | 'kk'
    | 'km'
    | 'ko'
    | 'lo'
    | 'la'
    | 'lv'
    | 'ln'
    | 'lt'
    | 'lb'
    | 'mk'
    | 'mg'
    | 'ms'
    | 'ml'
    | 'mt'
    | 'mi'
    | 'mr'
    | 'mn'
    | 'my'
    | 'ne'
    | 'no'
    | 'nn'
    | 'oc'
    | 'ps'
    | 'fa'
    | 'pl'
    | 'pt'
    | 'pa'
    | 'ro'
    | 'ru'
    | 'sa'
    | 'sr'
    | 'sn'
    | 'sd'
    | 'si'
    | 'sk'
    | 'sl'
    | 'so'
    | 'es'
    | 'su'
    | 'sw'
    | 'sv'
    | 'tl'
    | 'tg'
    | 'ta'
    | 'tt'
    | 'te'
    | 'th'
    | 'bo'
    | 'tr'
    | 'tk'
    | 'uk'
    | 'ur'
    | 'uz'
    | 'vi'
    | 'cy'
    | 'yi'
    | 'yo'
  )[]
  transcriptionHint?: string
  prosody?: boolean
  audioEnhancer?: boolean
  confidenceThreshold?: number
  endpointing?: number
  speechThreshold?: number
  customVocabularyEnabled?: boolean
  customVocabularyConfig?: GladiaCustomVocabularyConfigDTO
  region?: 'us-west' | 'eu-west'
  receivePartialTranscripts?: boolean
}
type FallbackGoogleTranscriber = {
  provider: 'google'
  model?:
    | 'gemini-3.8-flash'
    | 'gemini-3.5-flash'
    | 'gemini-3.1-flash-lite'
    | 'gemini-3-flash-preview'
    | 'gemini-2.5-pro'
    | 'gemini-2.5-flash'
    | 'gemini-2.5-flash-lite'
    | 'gemini-2.0-flash-thinking-exp'
    | 'gemini-2.0-pro-exp-02-05'
    | 'gemini-2.0-flash'
    | 'gemini-2.0-flash-lite'
    | 'gemini-2.0-flash-exp'
    | 'gemini-2.0-flash-realtime-exp'
    | 'gemini-1.5-flash'
    | 'gemini-1.5-flash-002'
    | 'gemini-1.5-pro'
    | 'gemini-1.5-pro-002'
    | 'gemini-1.0-pro'
  language?:
    | 'Multilingual'
    | 'Arabic'
    | 'Bengali'
    | 'Bulgarian'
    | 'Chinese'
    | 'Croatian'
    | 'Czech'
    | 'Danish'
    | 'Dutch'
    | 'English'
    | 'Estonian'
    | 'Finnish'
    | 'French'
    | 'German'
    | 'Greek'
    | 'Hebrew'
    | 'Hindi'
    | 'Hungarian'
    | 'Indonesian'
    | 'Italian'
    | 'Japanese'
    | 'Korean'
    | 'Latvian'
    | 'Lithuanian'
    | 'Norwegian'
    | 'Polish'
    | 'Portuguese'
    | 'Romanian'
    | 'Russian'
    | 'Serbian'
    | 'Slovak'
    | 'Slovenian'
    | 'Spanish'
    | 'Swahili'
    | 'Swedish'
    | 'Thai'
    | 'Turkish'
    | 'Ukrainian'
    | 'Vietnamese'
}
type FallbackTalkscriberTranscriber = {
  provider: 'talkscriber'
  model?: 'whisper'
  language?:
    | 'en'
    | 'zh'
    | 'de'
    | 'es'
    | 'ru'
    | 'ko'
    | 'fr'
    | 'ja'
    | 'pt'
    | 'tr'
    | 'pl'
    | 'ca'
    | 'nl'
    | 'ar'
    | 'sv'
    | 'it'
    | 'id'
    | 'hi'
    | 'fi'
    | 'vi'
    | 'he'
    | 'uk'
    | 'el'
    | 'ms'
    | 'cs'
    | 'ro'
    | 'da'
    | 'hu'
    | 'ta'
    | 'no'
    | 'th'
    | 'ur'
    | 'hr'
    | 'bg'
    | 'lt'
    | 'la'
    | 'mi'
    | 'ml'
    | 'cy'
    | 'sk'
    | 'te'
    | 'fa'
    | 'lv'
    | 'bn'
    | 'sr'
    | 'az'
    | 'sl'
    | 'kn'
    | 'et'
    | 'mk'
    | 'br'
    | 'eu'
    | 'is'
    | 'hy'
    | 'ne'
    | 'mn'
    | 'bs'
    | 'kk'
    | 'sq'
    | 'sw'
    | 'gl'
    | 'mr'
    | 'pa'
    | 'si'
    | 'km'
    | 'sn'
    | 'yo'
    | 'so'
    | 'af'
    | 'oc'
    | 'ka'
    | 'be'
    | 'tg'
    | 'sd'
    | 'gu'
    | 'am'
    | 'yi'
    | 'lo'
    | 'uz'
    | 'fo'
    | 'ht'
    | 'ps'
    | 'tk'
    | 'nn'
    | 'mt'
    | 'sa'
    | 'lb'
    | 'my'
    | 'bo'
    | 'tl'
    | 'mg'
    | 'as'
    | 'tt'
    | 'haw'
    | 'ln'
    | 'ha'
    | 'ba'
    | 'jw'
    | 'su'
    | 'yue'
}
type SpeechmaticsCustomVocabularyItem = { content: string; soundsLike?: string[] }
type FallbackSpeechmaticsTranscriber = {
  provider: 'speechmatics'
  model?: 'default'
  language?:
    | 'auto'
    | 'ar'
    | 'ar_en'
    | 'ba'
    | 'eu'
    | 'be'
    | 'bn'
    | 'bg'
    | 'yue'
    | 'ca'
    | 'hr'
    | 'cs'
    | 'da'
    | 'nl'
    | 'en'
    | 'eo'
    | 'et'
    | 'fi'
    | 'fr'
    | 'gl'
    | 'de'
    | 'el'
    | 'he'
    | 'hi'
    | 'hu'
    | 'id'
    | 'ia'
    | 'ga'
    | 'it'
    | 'ja'
    | 'ko'
    | 'lv'
    | 'lt'
    | 'ms'
    | 'en_ms'
    | 'mt'
    | 'cmn'
    | 'cmn_en'
    | 'mr'
    | 'mn'
    | 'no'
    | 'fa'
    | 'pl'
    | 'pt'
    | 'ro'
    | 'ru'
    | 'sk'
    | 'sl'
    | 'es'
    | 'en_es'
    | 'sw'
    | 'sv'
    | 'tl'
    | 'ta'
    | 'en_ta'
    | 'th'
    | 'tr'
    | 'uk'
    | 'ur'
    | 'ug'
    | 'vi'
    | 'cy'
  operatingPoint?: 'standard' | 'enhanced'
  region?: 'eu' | 'us'
  enableDiarization?: boolean
  maxDelay?: number
  customVocabulary: SpeechmaticsCustomVocabularyItem[]
  numeralStyle?: 'written' | 'spoken'
  endOfTurnSensitivity?: number
  removeDisfluencies?: boolean
  minimumSpeechDuration?: number
}
type FallbackOpenAITranscriber = {
  provider: 'openai'
  model: 'gpt-4o-transcribe' | 'gpt-4o-mini-transcribe' | 'gpt-transcribe'
  language?:
    | 'af'
    | 'ar'
    | 'hy'
    | 'az'
    | 'be'
    | 'bs'
    | 'bg'
    | 'ca'
    | 'zh'
    | 'hr'
    | 'cs'
    | 'da'
    | 'nl'
    | 'en'
    | 'et'
    | 'fi'
    | 'fr'
    | 'gl'
    | 'de'
    | 'el'
    | 'he'
    | 'hi'
    | 'hu'
    | 'is'
    | 'id'
    | 'it'
    | 'ja'
    | 'kn'
    | 'kk'
    | 'ko'
    | 'lv'
    | 'lt'
    | 'mk'
    | 'ms'
    | 'mr'
    | 'mi'
    | 'ne'
    | 'no'
    | 'fa'
    | 'pl'
    | 'pt'
    | 'ro'
    | 'ru'
    | 'sr'
    | 'sk'
    | 'sl'
    | 'es'
    | 'sw'
    | 'sv'
    | 'tl'
    | 'ta'
    | 'th'
    | 'tr'
    | 'uk'
    | 'ur'
    | 'vi'
    | 'cy'
  keywords?: string[]
  prompt?: string
}
type FallbackCartesiaTranscriber = {
  provider: 'cartesia'
  model?: 'ink-whisper' | 'ink-2'
  language?:
    | 'aa'
    | 'ab'
    | 'ae'
    | 'af'
    | 'ak'
    | 'am'
    | 'an'
    | 'ar'
    | 'as'
    | 'av'
    | 'ay'
    | 'az'
    | 'ba'
    | 'be'
    | 'bg'
    | 'bh'
    | 'bi'
    | 'bm'
    | 'bn'
    | 'bo'
    | 'br'
    | 'bs'
    | 'ca'
    | 'ce'
    | 'ch'
    | 'co'
    | 'cr'
    | 'cs'
    | 'cu'
    | 'cv'
    | 'cy'
    | 'da'
    | 'de'
    | 'dv'
    | 'dz'
    | 'ee'
    | 'el'
    | 'en'
    | 'eo'
    | 'es'
    | 'et'
    | 'eu'
    | 'fa'
    | 'ff'
    | 'fi'
    | 'fj'
    | 'fo'
    | 'fr'
    | 'fy'
    | 'ga'
    | 'gd'
    | 'gl'
    | 'gn'
    | 'gu'
    | 'gv'
    | 'ha'
    | 'he'
    | 'hi'
    | 'ho'
    | 'hr'
    | 'ht'
    | 'hu'
    | 'hy'
    | 'hz'
    | 'ia'
    | 'id'
    | 'ie'
    | 'ig'
    | 'ii'
    | 'ik'
    | 'io'
    | 'is'
    | 'it'
    | 'iu'
    | 'ja'
    | 'jv'
    | 'ka'
    | 'kg'
    | 'ki'
    | 'kj'
    | 'kk'
    | 'kl'
    | 'km'
    | 'kn'
    | 'ko'
    | 'kr'
    | 'ks'
    | 'ku'
    | 'kv'
    | 'kw'
    | 'ky'
    | 'la'
    | 'lb'
    | 'lg'
    | 'li'
    | 'ln'
    | 'lo'
    | 'lt'
    | 'lu'
    | 'lv'
    | 'mg'
    | 'mh'
    | 'mi'
    | 'mk'
    | 'ml'
    | 'mn'
    | 'mr'
    | 'ms'
    | 'mt'
    | 'my'
    | 'na'
    | 'nb'
    | 'nd'
    | 'ne'
    | 'ng'
    | 'nl'
    | 'nn'
    | 'no'
    | 'nr'
    | 'nv'
    | 'ny'
    | 'oc'
    | 'oj'
    | 'om'
    | 'or'
    | 'os'
    | 'pa'
    | 'pi'
    | 'pl'
    | 'ps'
    | 'pt'
    | 'qu'
    | 'rm'
    | 'rn'
    | 'ro'
    | 'ru'
    | 'rw'
    | 'sa'
    | 'sc'
    | 'sd'
    | 'se'
    | 'sg'
    | 'si'
    | 'sk'
    | 'sl'
    | 'sm'
    | 'sn'
    | 'so'
    | 'sq'
    | 'sr'
    | 'ss'
    | 'st'
    | 'su'
    | 'sv'
    | 'sw'
    | 'ta'
    | 'te'
    | 'tg'
    | 'th'
    | 'ti'
    | 'tk'
    | 'tl'
    | 'tn'
    | 'to'
    | 'tr'
    | 'ts'
    | 'tt'
    | 'tw'
    | 'ty'
    | 'ug'
    | 'uk'
    | 'ur'
    | 'uz'
    | 've'
    | 'vi'
    | 'vo'
    | 'wa'
    | 'wo'
    | 'xh'
    | 'yi'
    | 'yue'
    | 'yo'
    | 'za'
    | 'zh'
    | 'zu'
  turnStartThreshold?: number
  turnEagerEndThreshold?: number
  turnEndThreshold?: number
  turnEndTimeoutMs?: number
}
type SonioxContextGeneralItem = { key: string; value: string }
type FallbackSonioxTranscriber = {
  provider: 'soniox'
  model?: 'stt-rt-v4' | 'stt-rt-v5' | 'stt-rt-v6'
  agentTextInputEnabled?: boolean
  language?:
    | 'aa'
    | 'ab'
    | 'ae'
    | 'af'
    | 'ak'
    | 'am'
    | 'an'
    | 'ar'
    | 'as'
    | 'av'
    | 'ay'
    | 'az'
    | 'ba'
    | 'be'
    | 'bg'
    | 'bh'
    | 'bi'
    | 'bm'
    | 'bn'
    | 'bo'
    | 'br'
    | 'bs'
    | 'ca'
    | 'ce'
    | 'ch'
    | 'co'
    | 'cr'
    | 'cs'
    | 'cu'
    | 'cv'
    | 'cy'
    | 'da'
    | 'de'
    | 'dv'
    | 'dz'
    | 'ee'
    | 'el'
    | 'en'
    | 'eo'
    | 'es'
    | 'et'
    | 'eu'
    | 'fa'
    | 'ff'
    | 'fi'
    | 'fj'
    | 'fo'
    | 'fr'
    | 'fy'
    | 'ga'
    | 'gd'
    | 'gl'
    | 'gn'
    | 'gu'
    | 'gv'
    | 'ha'
    | 'he'
    | 'hi'
    | 'ho'
    | 'hr'
    | 'ht'
    | 'hu'
    | 'hy'
    | 'hz'
    | 'ia'
    | 'id'
    | 'ie'
    | 'ig'
    | 'ii'
    | 'ik'
    | 'io'
    | 'is'
    | 'it'
    | 'iu'
    | 'ja'
    | 'jv'
    | 'ka'
    | 'kg'
    | 'ki'
    | 'kj'
    | 'kk'
    | 'kl'
    | 'km'
    | 'kn'
    | 'ko'
    | 'kr'
    | 'ks'
    | 'ku'
    | 'kv'
    | 'kw'
    | 'ky'
    | 'la'
    | 'lb'
    | 'lg'
    | 'li'
    | 'ln'
    | 'lo'
    | 'lt'
    | 'lu'
    | 'lv'
    | 'mg'
    | 'mh'
    | 'mi'
    | 'mk'
    | 'ml'
    | 'mn'
    | 'mr'
    | 'ms'
    | 'mt'
    | 'my'
    | 'na'
    | 'nb'
    | 'nd'
    | 'ne'
    | 'ng'
    | 'nl'
    | 'nn'
    | 'no'
    | 'nr'
    | 'nv'
    | 'ny'
    | 'oc'
    | 'oj'
    | 'om'
    | 'or'
    | 'os'
    | 'pa'
    | 'pi'
    | 'pl'
    | 'ps'
    | 'pt'
    | 'qu'
    | 'rm'
    | 'rn'
    | 'ro'
    | 'ru'
    | 'rw'
    | 'sa'
    | 'sc'
    | 'sd'
    | 'se'
    | 'sg'
    | 'si'
    | 'sk'
    | 'sl'
    | 'sm'
    | 'sn'
    | 'so'
    | 'sq'
    | 'sr'
    | 'ss'
    | 'st'
    | 'su'
    | 'sv'
    | 'sw'
    | 'ta'
    | 'te'
    | 'tg'
    | 'th'
    | 'ti'
    | 'tk'
    | 'tl'
    | 'tn'
    | 'to'
    | 'tr'
    | 'ts'
    | 'tt'
    | 'tw'
    | 'ty'
    | 'ug'
    | 'uk'
    | 'ur'
    | 'uz'
    | 've'
    | 'vi'
    | 'vo'
    | 'wa'
    | 'wo'
    | 'xh'
    | 'yi'
    | 'yue'
    | 'yo'
    | 'za'
    | 'zh'
    | 'zu'
  languages?: (
    | 'aa'
    | 'ab'
    | 'ae'
    | 'af'
    | 'ak'
    | 'am'
    | 'an'
    | 'ar'
    | 'as'
    | 'av'
    | 'ay'
    | 'az'
    | 'ba'
    | 'be'
    | 'bg'
    | 'bh'
    | 'bi'
    | 'bm'
    | 'bn'
    | 'bo'
    | 'br'
    | 'bs'
    | 'ca'
    | 'ce'
    | 'ch'
    | 'co'
    | 'cr'
    | 'cs'
    | 'cu'
    | 'cv'
    | 'cy'
    | 'da'
    | 'de'
    | 'dv'
    | 'dz'
    | 'ee'
    | 'el'
    | 'en'
    | 'eo'
    | 'es'
    | 'et'
    | 'eu'
    | 'fa'
    | 'ff'
    | 'fi'
    | 'fj'
    | 'fo'
    | 'fr'
    | 'fy'
    | 'ga'
    | 'gd'
    | 'gl'
    | 'gn'
    | 'gu'
    | 'gv'
    | 'ha'
    | 'he'
    | 'hi'
    | 'ho'
    | 'hr'
    | 'ht'
    | 'hu'
    | 'hy'
    | 'hz'
    | 'ia'
    | 'id'
    | 'ie'
    | 'ig'
    | 'ii'
    | 'ik'
    | 'io'
    | 'is'
    | 'it'
    | 'iu'
    | 'ja'
    | 'jv'
    | 'ka'
    | 'kg'
    | 'ki'
    | 'kj'
    | 'kk'
    | 'kl'
    | 'km'
    | 'kn'
    | 'ko'
    | 'kr'
    | 'ks'
    | 'ku'
    | 'kv'
    | 'kw'
    | 'ky'
    | 'la'
    | 'lb'
    | 'lg'
    | 'li'
    | 'ln'
    | 'lo'
    | 'lt'
    | 'lu'
    | 'lv'
    | 'mg'
    | 'mh'
    | 'mi'
    | 'mk'
    | 'ml'
    | 'mn'
    | 'mr'
    | 'ms'
    | 'mt'
    | 'my'
    | 'na'
    | 'nb'
    | 'nd'
    | 'ne'
    | 'ng'
    | 'nl'
    | 'nn'
    | 'no'
    | 'nr'
    | 'nv'
    | 'ny'
    | 'oc'
    | 'oj'
    | 'om'
    | 'or'
    | 'os'
    | 'pa'
    | 'pi'
    | 'pl'
    | 'ps'
    | 'pt'
    | 'qu'
    | 'rm'
    | 'rn'
    | 'ro'
    | 'ru'
    | 'rw'
    | 'sa'
    | 'sc'
    | 'sd'
    | 'se'
    | 'sg'
    | 'si'
    | 'sk'
    | 'sl'
    | 'sm'
    | 'sn'
    | 'so'
    | 'sq'
    | 'sr'
    | 'ss'
    | 'st'
    | 'su'
    | 'sv'
    | 'sw'
    | 'ta'
    | 'te'
    | 'tg'
    | 'th'
    | 'ti'
    | 'tk'
    | 'tl'
    | 'tn'
    | 'to'
    | 'tr'
    | 'ts'
    | 'tt'
    | 'tw'
    | 'ty'
    | 'ug'
    | 'uk'
    | 'ur'
    | 'uz'
    | 've'
    | 'vi'
    | 'vo'
    | 'wa'
    | 'wo'
    | 'xh'
    | 'yi'
    | 'yue'
    | 'yo'
    | 'za'
    | 'zh'
    | 'zu'
  )[]
  languageHintsStrict?: boolean
  maxEndpointDelayMs?: number
  endpointSensitivity?: number
  endpointLatencyAdjustmentLevel?: number
  customVocabulary?: string[]
  contextGeneral?: SonioxContextGeneralItem[]
  confidenceThreshold?: number
}
type FallbackXaiTranscriber = {
  provider: 'xai'
  model?: 'default'
  language?:
    | 'ar'
    | 'cs'
    | 'da'
    | 'nl'
    | 'en'
    | 'fil'
    | 'fr'
    | 'de'
    | 'hi'
    | 'id'
    | 'it'
    | 'ja'
    | 'ko'
    | 'mk'
    | 'ms'
    | 'fa'
    | 'pl'
    | 'pt'
    | 'ro'
    | 'ru'
    | 'es'
    | 'sv'
    | 'th'
    | 'tr'
    | 'vi'
}
type FallbackReson8Transcriber = {
  provider: 'reson8'
  model?: 'turns'
  language?: string
  keyterms?: string[]
  customModelId?: string
  eagerTurnProbability?: number
  finalTurnProbability?: number
  fillerMode?: 'clean' | 'natural' | 'verbatim'
}
type FallbackTranscriberPlan = {
  transcribers?: (
    | FallbackAssemblyAITranscriber
    | FallbackAzureSpeechTranscriber
    | FallbackCustomTranscriber
    | FallbackDeepgramTranscriber
    | FallbackElevenLabsTranscriber
    | FallbackGladiaTranscriber
    | FallbackGoogleTranscriber
    | FallbackTalkscriberTranscriber
    | FallbackSpeechmaticsTranscriber
    | FallbackOpenAITranscriber
    | FallbackCartesiaTranscriber
    | FallbackSonioxTranscriber
    | FallbackXaiTranscriber
    | FallbackReson8Transcriber
  )[]
}
type AssemblyAITranscriber = {
  provider: 'assembly-ai'
  language?: 'multi' | 'en'
  realtimeUrl?: string
  wordBoost?: string[]
  endUtteranceSilenceThreshold?: number
  confidenceThreshold?: number
  formatTurns?: boolean
  endOfTurnConfidenceThreshold?: number
  minEndOfTurnSilenceWhenConfident?: number
  wordFinalizationMaxWaitTime?: number
  maxTurnSilence?: number
  vadAssistedEndpointingEnabled?: boolean
  mode?: 'max_accuracy' | 'min_latency' | 'balanced'
  prompt?: string
  agentContext?: string
  agentContextAutoUpdateEnabled?: boolean
  languageCodes?: (
    | 'en'
    | 'es'
    | 'fr'
    | 'de'
    | 'it'
    | 'pt'
    | 'tr'
    | 'nl'
    | 'sv'
    | 'no'
    | 'da'
    | 'fi'
    | 'hi'
    | 'vi'
    | 'ar'
    | 'he'
    | 'ja'
    | 'zh'
    | 'ur'
    | 'ru'
    | 'ko'
    | 'ca'
    | 'gl'
    | 'ro'
    | 'et'
    | 'fa'
    | 'yue'
    | 'af'
    | 'mr'
    | 'zu'
    | 'xh'
    | 'nn'
  )[]
  speechModel?:
    | 'universal-streaming-english'
    | 'universal-streaming-multilingual'
    | 'universal-3-5-pro'
    | 'universal-3-6-pro'
    | 'assemblyai-stt-3-7-realtime-agent'
    | 'assemblyai-stt-3-7-realtime'
  keytermsPrompt?: string[]
  disablePartialTranscripts?: boolean
  fallbackPlan?: FallbackTranscriberPlan
}
type AzureSpeechTranscriber = {
  provider: 'azure'
  language?:
    | 'af-ZA'
    | 'am-ET'
    | 'ar-AE'
    | 'ar-BH'
    | 'ar-DZ'
    | 'ar-EG'
    | 'ar-IL'
    | 'ar-IQ'
    | 'ar-JO'
    | 'ar-KW'
    | 'ar-LB'
    | 'ar-LY'
    | 'ar-MA'
    | 'ar-OM'
    | 'ar-PS'
    | 'ar-QA'
    | 'ar-SA'
    | 'ar-SY'
    | 'ar-TN'
    | 'ar-YE'
    | 'az-AZ'
    | 'bg-BG'
    | 'bn-IN'
    | 'bs-BA'
    | 'ca-ES'
    | 'cs-CZ'
    | 'cy-GB'
    | 'da-DK'
    | 'de-AT'
    | 'de-CH'
    | 'de-DE'
    | 'el-GR'
    | 'en-AU'
    | 'en-CA'
    | 'en-GB'
    | 'en-GH'
    | 'en-HK'
    | 'en-IE'
    | 'en-IN'
    | 'en-KE'
    | 'en-NG'
    | 'en-NZ'
    | 'en-PH'
    | 'en-SG'
    | 'en-TZ'
    | 'en-US'
    | 'en-ZA'
    | 'es-AR'
    | 'es-BO'
    | 'es-CL'
    | 'es-CO'
    | 'es-CR'
    | 'es-CU'
    | 'es-DO'
    | 'es-EC'
    | 'es-ES'
    | 'es-GQ'
    | 'es-GT'
    | 'es-HN'
    | 'es-MX'
    | 'es-NI'
    | 'es-PA'
    | 'es-PE'
    | 'es-PR'
    | 'es-PY'
    | 'es-SV'
    | 'es-US'
    | 'es-UY'
    | 'es-VE'
    | 'et-EE'
    | 'eu-ES'
    | 'fa-IR'
    | 'fi-FI'
    | 'fil-PH'
    | 'fr-BE'
    | 'fr-CA'
    | 'fr-CH'
    | 'fr-FR'
    | 'ga-IE'
    | 'gl-ES'
    | 'gu-IN'
    | 'he-IL'
    | 'hi-IN'
    | 'hr-HR'
    | 'hu-HU'
    | 'hy-AM'
    | 'id-ID'
    | 'is-IS'
    | 'it-CH'
    | 'it-IT'
    | 'ja-JP'
    | 'jv-ID'
    | 'ka-GE'
    | 'kk-KZ'
    | 'km-KH'
    | 'kn-IN'
    | 'ko-KR'
    | 'lo-LA'
    | 'lt-LT'
    | 'lv-LV'
    | 'mk-MK'
    | 'ml-IN'
    | 'mn-MN'
    | 'mr-IN'
    | 'ms-MY'
    | 'mt-MT'
    | 'my-MM'
    | 'nb-NO'
    | 'ne-NP'
    | 'nl-BE'
    | 'nl-NL'
    | 'pa-IN'
    | 'pl-PL'
    | 'ps-AF'
    | 'pt-BR'
    | 'pt-PT'
    | 'ro-RO'
    | 'ru-RU'
    | 'si-LK'
    | 'sk-SK'
    | 'sl-SI'
    | 'so-SO'
    | 'sq-AL'
    | 'sr-RS'
    | 'sv-SE'
    | 'sw-KE'
    | 'sw-TZ'
    | 'ta-IN'
    | 'te-IN'
    | 'th-TH'
    | 'tr-TR'
    | 'uk-UA'
    | 'ur-IN'
    | 'uz-UZ'
    | 'vi-VN'
    | 'wuu-CN'
    | 'yue-CN'
    | 'zh-CN'
    | 'zh-CN-shandong'
    | 'zh-CN-sichuan'
    | 'zh-HK'
    | 'zh-TW'
    | 'zu-ZA'
  segmentationStrategy?: 'Default' | 'Time' | 'Semantic'
  segmentationSilenceTimeoutMs?: number
  segmentationMaximumTimeMs?: number
  fallbackPlan?: FallbackTranscriberPlan
}
type CustomTranscriber = {
  provider: 'custom-transcriber'
  server: Server
  fallbackPlan?: FallbackTranscriberPlan
}
type DeepgramTranscriber = {
  provider: 'deepgram'
  model?:
    | 'nova-3'
    | 'nova-3-general'
    | 'nova-3-medical'
    | 'nova-3-pharma'
    | 'nova-2'
    | 'nova-2-general'
    | 'nova-2-meeting'
    | 'nova-2-phonecall'
    | 'nova-2-finance'
    | 'nova-2-conversationalai'
    | 'nova-2-voicemail'
    | 'nova-2-video'
    | 'nova-2-medical'
    | 'nova-2-drivethru'
    | 'nova-2-automotive'
    | 'nova'
    | 'nova-general'
    | 'nova-phonecall'
    | 'nova-medical'
    | 'enhanced'
    | 'enhanced-general'
    | 'enhanced-meeting'
    | 'enhanced-phonecall'
    | 'enhanced-finance'
    | 'base'
    | 'base-general'
    | 'base-meeting'
    | 'base-phonecall'
    | 'base-finance'
    | 'base-conversationalai'
    | 'base-voicemail'
    | 'base-video'
    | 'whisper'
    | 'flux-general-en'
    | 'flux-general-multi'
    | string
  language?:
    | 'ar'
    | 'az'
    | 'ba'
    | 'be'
    | 'bg'
    | 'bn'
    | 'br'
    | 'bs'
    | 'ca'
    | 'cs'
    | 'da'
    | 'da-DK'
    | 'de'
    | 'de-CH'
    | 'el'
    | 'en'
    | 'en-AU'
    | 'en-CA'
    | 'en-GB'
    | 'en-IE'
    | 'en-IN'
    | 'en-NZ'
    | 'en-US'
    | 'es'
    | 'es-419'
    | 'es-LATAM'
    | 'et'
    | 'eu'
    | 'fa'
    | 'fi'
    | 'fr'
    | 'fr-CA'
    | 'ha'
    | 'haw'
    | 'he'
    | 'hi'
    | 'hi-Latn'
    | 'hr'
    | 'hu'
    | 'id'
    | 'is'
    | 'it'
    | 'ja'
    | 'jw'
    | 'kn'
    | 'ko'
    | 'ko-KR'
    | 'ln'
    | 'lt'
    | 'lv'
    | 'mk'
    | 'mr'
    | 'ms'
    | 'multi'
    | 'nl'
    | 'nl-BE'
    | 'no'
    | 'pl'
    | 'pt'
    | 'pt-BR'
    | 'pt-PT'
    | 'ro'
    | 'ru'
    | 'sk'
    | 'sl'
    | 'sn'
    | 'so'
    | 'sr'
    | 'su'
    | 'sv'
    | 'sv-SE'
    | 'ta'
    | 'taq'
    | 'te'
    | 'th'
    | 'th-TH'
    | 'tl'
    | 'tr'
    | 'tt'
    | 'uk'
    | 'ur'
    | 'vi'
    | 'yo'
    | 'zh'
    | 'zh-CN'
    | 'zh-HK'
    | 'zh-Hans'
    | 'zh-Hant'
    | 'zh-TW'
  smartFormat?: boolean
  mipOptOut?: boolean
  numerals?: boolean
  profanityFilter?: boolean
  redaction?: 'pci' | 'pii' | 'phi' | 'numbers'
  confidenceThreshold?: number
  feedbackFilterEnabled?: boolean
  eotThreshold?: number
  eotTimeoutMs?: number
  languages?: string[]
  keywords?: string[]
  keyterm?: string[]
  endpointing?: number
  fallbackPlan?: FallbackTranscriberPlan
}
type ElevenLabsTranscriber = {
  provider: '11labs'
  model?: 'scribe_v1' | 'scribe_v2' | 'scribe_v2_realtime' | 'scribe_v3_live'
  commitStrategy?: 'vad' | 'turn_prediction'
  language?:
    | 'aa'
    | 'ab'
    | 'ae'
    | 'af'
    | 'ak'
    | 'am'
    | 'an'
    | 'ar'
    | 'as'
    | 'av'
    | 'ay'
    | 'az'
    | 'ba'
    | 'be'
    | 'bg'
    | 'bh'
    | 'bi'
    | 'bm'
    | 'bn'
    | 'bo'
    | 'br'
    | 'bs'
    | 'ca'
    | 'ce'
    | 'ch'
    | 'co'
    | 'cr'
    | 'cs'
    | 'cu'
    | 'cv'
    | 'cy'
    | 'da'
    | 'de'
    | 'dv'
    | 'dz'
    | 'ee'
    | 'el'
    | 'en'
    | 'eo'
    | 'es'
    | 'et'
    | 'eu'
    | 'fa'
    | 'ff'
    | 'fi'
    | 'fj'
    | 'fo'
    | 'fr'
    | 'fy'
    | 'ga'
    | 'gd'
    | 'gl'
    | 'gn'
    | 'gu'
    | 'gv'
    | 'ha'
    | 'he'
    | 'hi'
    | 'ho'
    | 'hr'
    | 'ht'
    | 'hu'
    | 'hy'
    | 'hz'
    | 'ia'
    | 'id'
    | 'ie'
    | 'ig'
    | 'ii'
    | 'ik'
    | 'io'
    | 'is'
    | 'it'
    | 'iu'
    | 'ja'
    | 'jv'
    | 'ka'
    | 'kg'
    | 'ki'
    | 'kj'
    | 'kk'
    | 'kl'
    | 'km'
    | 'kn'
    | 'ko'
    | 'kr'
    | 'ks'
    | 'ku'
    | 'kv'
    | 'kw'
    | 'ky'
    | 'la'
    | 'lb'
    | 'lg'
    | 'li'
    | 'ln'
    | 'lo'
    | 'lt'
    | 'lu'
    | 'lv'
    | 'mg'
    | 'mh'
    | 'mi'
    | 'mk'
    | 'ml'
    | 'mn'
    | 'mr'
    | 'ms'
    | 'mt'
    | 'my'
    | 'na'
    | 'nb'
    | 'nd'
    | 'ne'
    | 'ng'
    | 'nl'
    | 'nn'
    | 'no'
    | 'nr'
    | 'nv'
    | 'ny'
    | 'oc'
    | 'oj'
    | 'om'
    | 'or'
    | 'os'
    | 'pa'
    | 'pi'
    | 'pl'
    | 'ps'
    | 'pt'
    | 'qu'
    | 'rm'
    | 'rn'
    | 'ro'
    | 'ru'
    | 'rw'
    | 'sa'
    | 'sc'
    | 'sd'
    | 'se'
    | 'sg'
    | 'si'
    | 'sk'
    | 'sl'
    | 'sm'
    | 'sn'
    | 'so'
    | 'sq'
    | 'sr'
    | 'ss'
    | 'st'
    | 'su'
    | 'sv'
    | 'sw'
    | 'ta'
    | 'te'
    | 'tg'
    | 'th'
    | 'ti'
    | 'tk'
    | 'tl'
    | 'tn'
    | 'to'
    | 'tr'
    | 'ts'
    | 'tt'
    | 'tw'
    | 'ty'
    | 'ug'
    | 'uk'
    | 'ur'
    | 'uz'
    | 've'
    | 'vi'
    | 'vo'
    | 'wa'
    | 'wo'
    | 'xh'
    | 'yi'
    | 'yue'
    | 'yo'
    | 'za'
    | 'zh'
    | 'zu'
    | 'multi'
  languages?: (
    | 'aa'
    | 'ab'
    | 'ae'
    | 'af'
    | 'ak'
    | 'am'
    | 'an'
    | 'ar'
    | 'as'
    | 'av'
    | 'ay'
    | 'az'
    | 'ba'
    | 'be'
    | 'bg'
    | 'bh'
    | 'bi'
    | 'bm'
    | 'bn'
    | 'bo'
    | 'br'
    | 'bs'
    | 'ca'
    | 'ce'
    | 'ch'
    | 'co'
    | 'cr'
    | 'cs'
    | 'cu'
    | 'cv'
    | 'cy'
    | 'da'
    | 'de'
    | 'dv'
    | 'dz'
    | 'ee'
    | 'el'
    | 'en'
    | 'eo'
    | 'es'
    | 'et'
    | 'eu'
    | 'fa'
    | 'ff'
    | 'fi'
    | 'fj'
    | 'fo'
    | 'fr'
    | 'fy'
    | 'ga'
    | 'gd'
    | 'gl'
    | 'gn'
    | 'gu'
    | 'gv'
    | 'ha'
    | 'he'
    | 'hi'
    | 'ho'
    | 'hr'
    | 'ht'
    | 'hu'
    | 'hy'
    | 'hz'
    | 'ia'
    | 'id'
    | 'ie'
    | 'ig'
    | 'ii'
    | 'ik'
    | 'io'
    | 'is'
    | 'it'
    | 'iu'
    | 'ja'
    | 'jv'
    | 'ka'
    | 'kg'
    | 'ki'
    | 'kj'
    | 'kk'
    | 'kl'
    | 'km'
    | 'kn'
    | 'ko'
    | 'kr'
    | 'ks'
    | 'ku'
    | 'kv'
    | 'kw'
    | 'ky'
    | 'la'
    | 'lb'
    | 'lg'
    | 'li'
    | 'ln'
    | 'lo'
    | 'lt'
    | 'lu'
    | 'lv'
    | 'mg'
    | 'mh'
    | 'mi'
    | 'mk'
    | 'ml'
    | 'mn'
    | 'mr'
    | 'ms'
    | 'mt'
    | 'my'
    | 'na'
    | 'nb'
    | 'nd'
    | 'ne'
    | 'ng'
    | 'nl'
    | 'nn'
    | 'no'
    | 'nr'
    | 'nv'
    | 'ny'
    | 'oc'
    | 'oj'
    | 'om'
    | 'or'
    | 'os'
    | 'pa'
    | 'pi'
    | 'pl'
    | 'ps'
    | 'pt'
    | 'qu'
    | 'rm'
    | 'rn'
    | 'ro'
    | 'ru'
    | 'rw'
    | 'sa'
    | 'sc'
    | 'sd'
    | 'se'
    | 'sg'
    | 'si'
    | 'sk'
    | 'sl'
    | 'sm'
    | 'sn'
    | 'so'
    | 'sq'
    | 'sr'
    | 'ss'
    | 'st'
    | 'su'
    | 'sv'
    | 'sw'
    | 'ta'
    | 'te'
    | 'tg'
    | 'th'
    | 'ti'
    | 'tk'
    | 'tl'
    | 'tn'
    | 'to'
    | 'tr'
    | 'ts'
    | 'tt'
    | 'tw'
    | 'ty'
    | 'ug'
    | 'uk'
    | 'ur'
    | 'uz'
    | 've'
    | 'vi'
    | 'vo'
    | 'wa'
    | 'wo'
    | 'xh'
    | 'yi'
    | 'yue'
    | 'yo'
    | 'za'
    | 'zh'
    | 'zu'
  )[]
  keyterms?: string[]
  silenceThresholdSeconds?: number
  confidenceThreshold?: number
  minSpeechDurationMs?: number
  minSilenceDurationMs?: number
  fallbackPlan?: FallbackTranscriberPlan
}
type GladiaTranscriber = {
  provider: 'gladia'
  model?: 'fast' | 'accurate' | 'solaria-1'
  languageBehaviour?: 'manual' | 'automatic single language' | 'automatic multiple languages'
  language?:
    | 'af'
    | 'sq'
    | 'am'
    | 'ar'
    | 'hy'
    | 'as'
    | 'az'
    | 'ba'
    | 'eu'
    | 'be'
    | 'bn'
    | 'bs'
    | 'br'
    | 'bg'
    | 'ca'
    | 'zh'
    | 'hr'
    | 'cs'
    | 'da'
    | 'nl'
    | 'en'
    | 'et'
    | 'fo'
    | 'fi'
    | 'fr'
    | 'gl'
    | 'ka'
    | 'de'
    | 'el'
    | 'gu'
    | 'ht'
    | 'ha'
    | 'haw'
    | 'he'
    | 'hi'
    | 'hu'
    | 'is'
    | 'id'
    | 'it'
    | 'ja'
    | 'jv'
    | 'kn'
    | 'kk'
    | 'km'
    | 'ko'
    | 'lo'
    | 'la'
    | 'lv'
    | 'ln'
    | 'lt'
    | 'lb'
    | 'mk'
    | 'mg'
    | 'ms'
    | 'ml'
    | 'mt'
    | 'mi'
    | 'mr'
    | 'mn'
    | 'my'
    | 'ne'
    | 'no'
    | 'nn'
    | 'oc'
    | 'ps'
    | 'fa'
    | 'pl'
    | 'pt'
    | 'pa'
    | 'ro'
    | 'ru'
    | 'sa'
    | 'sr'
    | 'sn'
    | 'sd'
    | 'si'
    | 'sk'
    | 'sl'
    | 'so'
    | 'es'
    | 'su'
    | 'sw'
    | 'sv'
    | 'tl'
    | 'tg'
    | 'ta'
    | 'tt'
    | 'te'
    | 'th'
    | 'bo'
    | 'tr'
    | 'tk'
    | 'uk'
    | 'ur'
    | 'uz'
    | 'vi'
    | 'cy'
    | 'yi'
    | 'yo'
  languages?: (
    | 'af'
    | 'sq'
    | 'am'
    | 'ar'
    | 'hy'
    | 'as'
    | 'az'
    | 'ba'
    | 'eu'
    | 'be'
    | 'bn'
    | 'bs'
    | 'br'
    | 'bg'
    | 'ca'
    | 'zh'
    | 'hr'
    | 'cs'
    | 'da'
    | 'nl'
    | 'en'
    | 'et'
    | 'fo'
    | 'fi'
    | 'fr'
    | 'gl'
    | 'ka'
    | 'de'
    | 'el'
    | 'gu'
    | 'ht'
    | 'ha'
    | 'haw'
    | 'he'
    | 'hi'
    | 'hu'
    | 'is'
    | 'id'
    | 'it'
    | 'ja'
    | 'jv'
    | 'kn'
    | 'kk'
    | 'km'
    | 'ko'
    | 'lo'
    | 'la'
    | 'lv'
    | 'ln'
    | 'lt'
    | 'lb'
    | 'mk'
    | 'mg'
    | 'ms'
    | 'ml'
    | 'mt'
    | 'mi'
    | 'mr'
    | 'mn'
    | 'my'
    | 'ne'
    | 'no'
    | 'nn'
    | 'oc'
    | 'ps'
    | 'fa'
    | 'pl'
    | 'pt'
    | 'pa'
    | 'ro'
    | 'ru'
    | 'sa'
    | 'sr'
    | 'sn'
    | 'sd'
    | 'si'
    | 'sk'
    | 'sl'
    | 'so'
    | 'es'
    | 'su'
    | 'sw'
    | 'sv'
    | 'tl'
    | 'tg'
    | 'ta'
    | 'tt'
    | 'te'
    | 'th'
    | 'bo'
    | 'tr'
    | 'tk'
    | 'uk'
    | 'ur'
    | 'uz'
    | 'vi'
    | 'cy'
    | 'yi'
    | 'yo'
  )[]
  transcriptionHint?: string
  prosody?: boolean
  audioEnhancer?: boolean
  confidenceThreshold?: number
  endpointing?: number
  speechThreshold?: number
  customVocabularyEnabled?: boolean
  customVocabularyConfig?: GladiaCustomVocabularyConfigDTO
  region?: 'us-west' | 'eu-west'
  receivePartialTranscripts?: boolean
  fallbackPlan?: FallbackTranscriberPlan
}
type GoogleTranscriber = {
  provider: 'google'
  model?:
    | 'gemini-3.8-flash'
    | 'gemini-3.5-flash'
    | 'gemini-3.1-flash-lite'
    | 'gemini-3-flash-preview'
    | 'gemini-2.5-pro'
    | 'gemini-2.5-flash'
    | 'gemini-2.5-flash-lite'
    | 'gemini-2.0-flash-thinking-exp'
    | 'gemini-2.0-pro-exp-02-05'
    | 'gemini-2.0-flash'
    | 'gemini-2.0-flash-lite'
    | 'gemini-2.0-flash-exp'
    | 'gemini-2.0-flash-realtime-exp'
    | 'gemini-1.5-flash'
    | 'gemini-1.5-flash-002'
    | 'gemini-1.5-pro'
    | 'gemini-1.5-pro-002'
    | 'gemini-1.0-pro'
  language?:
    | 'Multilingual'
    | 'Arabic'
    | 'Bengali'
    | 'Bulgarian'
    | 'Chinese'
    | 'Croatian'
    | 'Czech'
    | 'Danish'
    | 'Dutch'
    | 'English'
    | 'Estonian'
    | 'Finnish'
    | 'French'
    | 'German'
    | 'Greek'
    | 'Hebrew'
    | 'Hindi'
    | 'Hungarian'
    | 'Indonesian'
    | 'Italian'
    | 'Japanese'
    | 'Korean'
    | 'Latvian'
    | 'Lithuanian'
    | 'Norwegian'
    | 'Polish'
    | 'Portuguese'
    | 'Romanian'
    | 'Russian'
    | 'Serbian'
    | 'Slovak'
    | 'Slovenian'
    | 'Spanish'
    | 'Swahili'
    | 'Swedish'
    | 'Thai'
    | 'Turkish'
    | 'Ukrainian'
    | 'Vietnamese'
  fallbackPlan?: FallbackTranscriberPlan
}
type SpeechmaticsTranscriber = {
  provider: 'speechmatics'
  model?: 'default'
  language?:
    | 'auto'
    | 'ar'
    | 'ar_en'
    | 'ba'
    | 'eu'
    | 'be'
    | 'bn'
    | 'bg'
    | 'yue'
    | 'ca'
    | 'hr'
    | 'cs'
    | 'da'
    | 'nl'
    | 'en'
    | 'eo'
    | 'et'
    | 'fi'
    | 'fr'
    | 'gl'
    | 'de'
    | 'el'
    | 'he'
    | 'hi'
    | 'hu'
    | 'id'
    | 'ia'
    | 'ga'
    | 'it'
    | 'ja'
    | 'ko'
    | 'lv'
    | 'lt'
    | 'ms'
    | 'en_ms'
    | 'mt'
    | 'cmn'
    | 'cmn_en'
    | 'mr'
    | 'mn'
    | 'no'
    | 'fa'
    | 'pl'
    | 'pt'
    | 'ro'
    | 'ru'
    | 'sk'
    | 'sl'
    | 'es'
    | 'en_es'
    | 'sw'
    | 'sv'
    | 'tl'
    | 'ta'
    | 'en_ta'
    | 'th'
    | 'tr'
    | 'uk'
    | 'ur'
    | 'ug'
    | 'vi'
    | 'cy'
  operatingPoint?: 'standard' | 'enhanced'
  region?: 'eu' | 'us'
  enableDiarization?: boolean
  maxDelay?: number
  customVocabulary: SpeechmaticsCustomVocabularyItem[]
  numeralStyle?: 'written' | 'spoken'
  endOfTurnSensitivity?: number
  removeDisfluencies?: boolean
  minimumSpeechDuration?: number
  fallbackPlan?: FallbackTranscriberPlan
}
type TalkscriberTranscriber = {
  provider: 'talkscriber'
  model?: 'whisper'
  language?:
    | 'en'
    | 'zh'
    | 'de'
    | 'es'
    | 'ru'
    | 'ko'
    | 'fr'
    | 'ja'
    | 'pt'
    | 'tr'
    | 'pl'
    | 'ca'
    | 'nl'
    | 'ar'
    | 'sv'
    | 'it'
    | 'id'
    | 'hi'
    | 'fi'
    | 'vi'
    | 'he'
    | 'uk'
    | 'el'
    | 'ms'
    | 'cs'
    | 'ro'
    | 'da'
    | 'hu'
    | 'ta'
    | 'no'
    | 'th'
    | 'ur'
    | 'hr'
    | 'bg'
    | 'lt'
    | 'la'
    | 'mi'
    | 'ml'
    | 'cy'
    | 'sk'
    | 'te'
    | 'fa'
    | 'lv'
    | 'bn'
    | 'sr'
    | 'az'
    | 'sl'
    | 'kn'
    | 'et'
    | 'mk'
    | 'br'
    | 'eu'
    | 'is'
    | 'hy'
    | 'ne'
    | 'mn'
    | 'bs'
    | 'kk'
    | 'sq'
    | 'sw'
    | 'gl'
    | 'mr'
    | 'pa'
    | 'si'
    | 'km'
    | 'sn'
    | 'yo'
    | 'so'
    | 'af'
    | 'oc'
    | 'ka'
    | 'be'
    | 'tg'
    | 'sd'
    | 'gu'
    | 'am'
    | 'yi'
    | 'lo'
    | 'uz'
    | 'fo'
    | 'ht'
    | 'ps'
    | 'tk'
    | 'nn'
    | 'mt'
    | 'sa'
    | 'lb'
    | 'my'
    | 'bo'
    | 'tl'
    | 'mg'
    | 'as'
    | 'tt'
    | 'haw'
    | 'ln'
    | 'ha'
    | 'ba'
    | 'jw'
    | 'su'
    | 'yue'
  fallbackPlan?: FallbackTranscriberPlan
}
type OpenAITranscriber = {
  provider: 'openai'
  model: 'gpt-4o-transcribe' | 'gpt-4o-mini-transcribe' | 'gpt-transcribe'
  language?:
    | 'af'
    | 'ar'
    | 'hy'
    | 'az'
    | 'be'
    | 'bs'
    | 'bg'
    | 'ca'
    | 'zh'
    | 'hr'
    | 'cs'
    | 'da'
    | 'nl'
    | 'en'
    | 'et'
    | 'fi'
    | 'fr'
    | 'gl'
    | 'de'
    | 'el'
    | 'he'
    | 'hi'
    | 'hu'
    | 'is'
    | 'id'
    | 'it'
    | 'ja'
    | 'kn'
    | 'kk'
    | 'ko'
    | 'lv'
    | 'lt'
    | 'mk'
    | 'ms'
    | 'mr'
    | 'mi'
    | 'ne'
    | 'no'
    | 'fa'
    | 'pl'
    | 'pt'
    | 'ro'
    | 'ru'
    | 'sr'
    | 'sk'
    | 'sl'
    | 'es'
    | 'sw'
    | 'sv'
    | 'tl'
    | 'ta'
    | 'th'
    | 'tr'
    | 'uk'
    | 'ur'
    | 'vi'
    | 'cy'
  keywords?: string[]
  prompt?: string
  fallbackPlan?: FallbackTranscriberPlan
}
type CartesiaTranscriber = {
  provider: 'cartesia'
  model?: 'ink-whisper' | 'ink-2'
  language?:
    | 'aa'
    | 'ab'
    | 'ae'
    | 'af'
    | 'ak'
    | 'am'
    | 'an'
    | 'ar'
    | 'as'
    | 'av'
    | 'ay'
    | 'az'
    | 'ba'
    | 'be'
    | 'bg'
    | 'bh'
    | 'bi'
    | 'bm'
    | 'bn'
    | 'bo'
    | 'br'
    | 'bs'
    | 'ca'
    | 'ce'
    | 'ch'
    | 'co'
    | 'cr'
    | 'cs'
    | 'cu'
    | 'cv'
    | 'cy'
    | 'da'
    | 'de'
    | 'dv'
    | 'dz'
    | 'ee'
    | 'el'
    | 'en'
    | 'eo'
    | 'es'
    | 'et'
    | 'eu'
    | 'fa'
    | 'ff'
    | 'fi'
    | 'fj'
    | 'fo'
    | 'fr'
    | 'fy'
    | 'ga'
    | 'gd'
    | 'gl'
    | 'gn'
    | 'gu'
    | 'gv'
    | 'ha'
    | 'he'
    | 'hi'
    | 'ho'
    | 'hr'
    | 'ht'
    | 'hu'
    | 'hy'
    | 'hz'
    | 'ia'
    | 'id'
    | 'ie'
    | 'ig'
    | 'ii'
    | 'ik'
    | 'io'
    | 'is'
    | 'it'
    | 'iu'
    | 'ja'
    | 'jv'
    | 'ka'
    | 'kg'
    | 'ki'
    | 'kj'
    | 'kk'
    | 'kl'
    | 'km'
    | 'kn'
    | 'ko'
    | 'kr'
    | 'ks'
    | 'ku'
    | 'kv'
    | 'kw'
    | 'ky'
    | 'la'
    | 'lb'
    | 'lg'
    | 'li'
    | 'ln'
    | 'lo'
    | 'lt'
    | 'lu'
    | 'lv'
    | 'mg'
    | 'mh'
    | 'mi'
    | 'mk'
    | 'ml'
    | 'mn'
    | 'mr'
    | 'ms'
    | 'mt'
    | 'my'
    | 'na'
    | 'nb'
    | 'nd'
    | 'ne'
    | 'ng'
    | 'nl'
    | 'nn'
    | 'no'
    | 'nr'
    | 'nv'
    | 'ny'
    | 'oc'
    | 'oj'
    | 'om'
    | 'or'
    | 'os'
    | 'pa'
    | 'pi'
    | 'pl'
    | 'ps'
    | 'pt'
    | 'qu'
    | 'rm'
    | 'rn'
    | 'ro'
    | 'ru'
    | 'rw'
    | 'sa'
    | 'sc'
    | 'sd'
    | 'se'
    | 'sg'
    | 'si'
    | 'sk'
    | 'sl'
    | 'sm'
    | 'sn'
    | 'so'
    | 'sq'
    | 'sr'
    | 'ss'
    | 'st'
    | 'su'
    | 'sv'
    | 'sw'
    | 'ta'
    | 'te'
    | 'tg'
    | 'th'
    | 'ti'
    | 'tk'
    | 'tl'
    | 'tn'
    | 'to'
    | 'tr'
    | 'ts'
    | 'tt'
    | 'tw'
    | 'ty'
    | 'ug'
    | 'uk'
    | 'ur'
    | 'uz'
    | 've'
    | 'vi'
    | 'vo'
    | 'wa'
    | 'wo'
    | 'xh'
    | 'yi'
    | 'yue'
    | 'yo'
    | 'za'
    | 'zh'
    | 'zu'
  turnStartThreshold?: number
  turnEagerEndThreshold?: number
  turnEndThreshold?: number
  turnEndTimeoutMs?: number
  fallbackPlan?: FallbackTranscriberPlan
}
type SonioxTranscriber = {
  provider: 'soniox'
  model?: 'stt-rt-v4' | 'stt-rt-v5' | 'stt-rt-v6'
  agentTextInputEnabled?: boolean
  language?:
    | 'aa'
    | 'ab'
    | 'ae'
    | 'af'
    | 'ak'
    | 'am'
    | 'an'
    | 'ar'
    | 'as'
    | 'av'
    | 'ay'
    | 'az'
    | 'ba'
    | 'be'
    | 'bg'
    | 'bh'
    | 'bi'
    | 'bm'
    | 'bn'
    | 'bo'
    | 'br'
    | 'bs'
    | 'ca'
    | 'ce'
    | 'ch'
    | 'co'
    | 'cr'
    | 'cs'
    | 'cu'
    | 'cv'
    | 'cy'
    | 'da'
    | 'de'
    | 'dv'
    | 'dz'
    | 'ee'
    | 'el'
    | 'en'
    | 'eo'
    | 'es'
    | 'et'
    | 'eu'
    | 'fa'
    | 'ff'
    | 'fi'
    | 'fj'
    | 'fo'
    | 'fr'
    | 'fy'
    | 'ga'
    | 'gd'
    | 'gl'
    | 'gn'
    | 'gu'
    | 'gv'
    | 'ha'
    | 'he'
    | 'hi'
    | 'ho'
    | 'hr'
    | 'ht'
    | 'hu'
    | 'hy'
    | 'hz'
    | 'ia'
    | 'id'
    | 'ie'
    | 'ig'
    | 'ii'
    | 'ik'
    | 'io'
    | 'is'
    | 'it'
    | 'iu'
    | 'ja'
    | 'jv'
    | 'ka'
    | 'kg'
    | 'ki'
    | 'kj'
    | 'kk'
    | 'kl'
    | 'km'
    | 'kn'
    | 'ko'
    | 'kr'
    | 'ks'
    | 'ku'
    | 'kv'
    | 'kw'
    | 'ky'
    | 'la'
    | 'lb'
    | 'lg'
    | 'li'
    | 'ln'
    | 'lo'
    | 'lt'
    | 'lu'
    | 'lv'
    | 'mg'
    | 'mh'
    | 'mi'
    | 'mk'
    | 'ml'
    | 'mn'
    | 'mr'
    | 'ms'
    | 'mt'
    | 'my'
    | 'na'
    | 'nb'
    | 'nd'
    | 'ne'
    | 'ng'
    | 'nl'
    | 'nn'
    | 'no'
    | 'nr'
    | 'nv'
    | 'ny'
    | 'oc'
    | 'oj'
    | 'om'
    | 'or'
    | 'os'
    | 'pa'
    | 'pi'
    | 'pl'
    | 'ps'
    | 'pt'
    | 'qu'
    | 'rm'
    | 'rn'
    | 'ro'
    | 'ru'
    | 'rw'
    | 'sa'
    | 'sc'
    | 'sd'
    | 'se'
    | 'sg'
    | 'si'
    | 'sk'
    | 'sl'
    | 'sm'
    | 'sn'
    | 'so'
    | 'sq'
    | 'sr'
    | 'ss'
    | 'st'
    | 'su'
    | 'sv'
    | 'sw'
    | 'ta'
    | 'te'
    | 'tg'
    | 'th'
    | 'ti'
    | 'tk'
    | 'tl'
    | 'tn'
    | 'to'
    | 'tr'
    | 'ts'
    | 'tt'
    | 'tw'
    | 'ty'
    | 'ug'
    | 'uk'
    | 'ur'
    | 'uz'
    | 've'
    | 'vi'
    | 'vo'
    | 'wa'
    | 'wo'
    | 'xh'
    | 'yi'
    | 'yue'
    | 'yo'
    | 'za'
    | 'zh'
    | 'zu'
  languages?: (
    | 'aa'
    | 'ab'
    | 'ae'
    | 'af'
    | 'ak'
    | 'am'
    | 'an'
    | 'ar'
    | 'as'
    | 'av'
    | 'ay'
    | 'az'
    | 'ba'
    | 'be'
    | 'bg'
    | 'bh'
    | 'bi'
    | 'bm'
    | 'bn'
    | 'bo'
    | 'br'
    | 'bs'
    | 'ca'
    | 'ce'
    | 'ch'
    | 'co'
    | 'cr'
    | 'cs'
    | 'cu'
    | 'cv'
    | 'cy'
    | 'da'
    | 'de'
    | 'dv'
    | 'dz'
    | 'ee'
    | 'el'
    | 'en'
    | 'eo'
    | 'es'
    | 'et'
    | 'eu'
    | 'fa'
    | 'ff'
    | 'fi'
    | 'fj'
    | 'fo'
    | 'fr'
    | 'fy'
    | 'ga'
    | 'gd'
    | 'gl'
    | 'gn'
    | 'gu'
    | 'gv'
    | 'ha'
    | 'he'
    | 'hi'
    | 'ho'
    | 'hr'
    | 'ht'
    | 'hu'
    | 'hy'
    | 'hz'
    | 'ia'
    | 'id'
    | 'ie'
    | 'ig'
    | 'ii'
    | 'ik'
    | 'io'
    | 'is'
    | 'it'
    | 'iu'
    | 'ja'
    | 'jv'
    | 'ka'
    | 'kg'
    | 'ki'
    | 'kj'
    | 'kk'
    | 'kl'
    | 'km'
    | 'kn'
    | 'ko'
    | 'kr'
    | 'ks'
    | 'ku'
    | 'kv'
    | 'kw'
    | 'ky'
    | 'la'
    | 'lb'
    | 'lg'
    | 'li'
    | 'ln'
    | 'lo'
    | 'lt'
    | 'lu'
    | 'lv'
    | 'mg'
    | 'mh'
    | 'mi'
    | 'mk'
    | 'ml'
    | 'mn'
    | 'mr'
    | 'ms'
    | 'mt'
    | 'my'
    | 'na'
    | 'nb'
    | 'nd'
    | 'ne'
    | 'ng'
    | 'nl'
    | 'nn'
    | 'no'
    | 'nr'
    | 'nv'
    | 'ny'
    | 'oc'
    | 'oj'
    | 'om'
    | 'or'
    | 'os'
    | 'pa'
    | 'pi'
    | 'pl'
    | 'ps'
    | 'pt'
    | 'qu'
    | 'rm'
    | 'rn'
    | 'ro'
    | 'ru'
    | 'rw'
    | 'sa'
    | 'sc'
    | 'sd'
    | 'se'
    | 'sg'
    | 'si'
    | 'sk'
    | 'sl'
    | 'sm'
    | 'sn'
    | 'so'
    | 'sq'
    | 'sr'
    | 'ss'
    | 'st'
    | 'su'
    | 'sv'
    | 'sw'
    | 'ta'
    | 'te'
    | 'tg'
    | 'th'
    | 'ti'
    | 'tk'
    | 'tl'
    | 'tn'
    | 'to'
    | 'tr'
    | 'ts'
    | 'tt'
    | 'tw'
    | 'ty'
    | 'ug'
    | 'uk'
    | 'ur'
    | 'uz'
    | 've'
    | 'vi'
    | 'vo'
    | 'wa'
    | 'wo'
    | 'xh'
    | 'yi'
    | 'yue'
    | 'yo'
    | 'za'
    | 'zh'
    | 'zu'
  )[]
  languageHintsStrict?: boolean
  maxEndpointDelayMs?: number
  endpointSensitivity?: number
  endpointLatencyAdjustmentLevel?: number
  customVocabulary?: string[]
  contextGeneral?: SonioxContextGeneralItem[]
  confidenceThreshold?: number
  fallbackPlan?: FallbackTranscriberPlan
}
type XaiTranscriber = {
  provider: 'xai'
  model?: 'default'
  language?:
    | 'ar'
    | 'cs'
    | 'da'
    | 'nl'
    | 'en'
    | 'fil'
    | 'fr'
    | 'de'
    | 'hi'
    | 'id'
    | 'it'
    | 'ja'
    | 'ko'
    | 'mk'
    | 'ms'
    | 'fa'
    | 'pl'
    | 'pt'
    | 'ro'
    | 'ru'
    | 'es'
    | 'sv'
    | 'th'
    | 'tr'
    | 'vi'
  fallbackPlan?: FallbackTranscriberPlan
}
type Reson8Transcriber = {
  provider: 'reson8'
  model?: 'turns'
  language?: string
  keyterms?: string[]
  customModelId?: string
  eagerTurnProbability?: number
  finalTurnProbability?: number
  fillerMode?: 'clean' | 'natural' | 'verbatim'
  fallbackPlan?: FallbackTranscriberPlan
}
type VapiTranscriber = {
  provider: 'vapi'
  version?: 'latest' | '1'
  language?:
    | 'aa'
    | 'ab'
    | 'ae'
    | 'af'
    | 'ak'
    | 'am'
    | 'an'
    | 'ar'
    | 'as'
    | 'av'
    | 'ay'
    | 'az'
    | 'ba'
    | 'be'
    | 'bg'
    | 'bh'
    | 'bi'
    | 'bm'
    | 'bn'
    | 'bo'
    | 'br'
    | 'bs'
    | 'ca'
    | 'ce'
    | 'ch'
    | 'co'
    | 'cr'
    | 'cs'
    | 'cu'
    | 'cv'
    | 'cy'
    | 'da'
    | 'de'
    | 'dv'
    | 'dz'
    | 'ee'
    | 'el'
    | 'en'
    | 'eo'
    | 'es'
    | 'et'
    | 'eu'
    | 'fa'
    | 'ff'
    | 'fi'
    | 'fj'
    | 'fo'
    | 'fr'
    | 'fy'
    | 'ga'
    | 'gd'
    | 'gl'
    | 'gn'
    | 'gu'
    | 'gv'
    | 'ha'
    | 'he'
    | 'hi'
    | 'ho'
    | 'hr'
    | 'ht'
    | 'hu'
    | 'hy'
    | 'hz'
    | 'ia'
    | 'id'
    | 'ie'
    | 'ig'
    | 'ii'
    | 'ik'
    | 'io'
    | 'is'
    | 'it'
    | 'iu'
    | 'ja'
    | 'jv'
    | 'ka'
    | 'kg'
    | 'ki'
    | 'kj'
    | 'kk'
    | 'kl'
    | 'km'
    | 'kn'
    | 'ko'
    | 'kr'
    | 'ks'
    | 'ku'
    | 'kv'
    | 'kw'
    | 'ky'
    | 'la'
    | 'lb'
    | 'lg'
    | 'li'
    | 'ln'
    | 'lo'
    | 'lt'
    | 'lu'
    | 'lv'
    | 'mg'
    | 'mh'
    | 'mi'
    | 'mk'
    | 'ml'
    | 'mn'
    | 'mr'
    | 'ms'
    | 'mt'
    | 'my'
    | 'na'
    | 'nb'
    | 'nd'
    | 'ne'
    | 'ng'
    | 'nl'
    | 'nn'
    | 'no'
    | 'nr'
    | 'nv'
    | 'ny'
    | 'oc'
    | 'oj'
    | 'om'
    | 'or'
    | 'os'
    | 'pa'
    | 'pi'
    | 'pl'
    | 'ps'
    | 'pt'
    | 'qu'
    | 'rm'
    | 'rn'
    | 'ro'
    | 'ru'
    | 'rw'
    | 'sa'
    | 'sc'
    | 'sd'
    | 'se'
    | 'sg'
    | 'si'
    | 'sk'
    | 'sl'
    | 'sm'
    | 'sn'
    | 'so'
    | 'sq'
    | 'sr'
    | 'ss'
    | 'st'
    | 'su'
    | 'sv'
    | 'sw'
    | 'ta'
    | 'te'
    | 'tg'
    | 'th'
    | 'ti'
    | 'tk'
    | 'tl'
    | 'tn'
    | 'to'
    | 'tr'
    | 'ts'
    | 'tt'
    | 'tw'
    | 'ty'
    | 'ug'
    | 'uk'
    | 'ur'
    | 'uz'
    | 've'
    | 'vi'
    | 'vo'
    | 'wa'
    | 'wo'
    | 'xh'
    | 'yi'
    | 'yue'
    | 'yo'
    | 'za'
    | 'zh'
    | 'zu'
  languages?:
    | 'aa'
    | 'ab'
    | 'ae'
    | 'af'
    | 'ak'
    | 'am'
    | 'an'
    | 'ar'
    | 'as'
    | 'av'
    | 'ay'
    | 'az'
    | 'ba'
    | 'be'
    | 'bg'
    | 'bh'
    | 'bi'
    | 'bm'
    | 'bn'
    | 'bo'
    | 'br'
    | 'bs'
    | 'ca'
    | 'ce'
    | 'ch'
    | 'co'
    | 'cr'
    | 'cs'
    | 'cu'
    | 'cv'
    | 'cy'
    | 'da'
    | 'de'
    | 'dv'
    | 'dz'
    | 'ee'
    | 'el'
    | 'en'
    | 'eo'
    | 'es'
    | 'et'
    | 'eu'
    | 'fa'
    | 'ff'
    | 'fi'
    | 'fj'
    | 'fo'
    | 'fr'
    | 'fy'
    | 'ga'
    | 'gd'
    | 'gl'
    | 'gn'
    | 'gu'
    | 'gv'
    | 'ha'
    | 'he'
    | 'hi'
    | 'ho'
    | 'hr'
    | 'ht'
    | 'hu'
    | 'hy'
    | 'hz'
    | 'ia'
    | 'id'
    | 'ie'
    | 'ig'
    | 'ii'
    | 'ik'
    | 'io'
    | 'is'
    | 'it'
    | 'iu'
    | 'ja'
    | 'jv'
    | 'ka'
    | 'kg'
    | 'ki'
    | 'kj'
    | 'kk'
    | 'kl'
    | 'km'
    | 'kn'
    | 'ko'
    | 'kr'
    | 'ks'
    | 'ku'
    | 'kv'
    | 'kw'
    | 'ky'
    | 'la'
    | 'lb'
    | 'lg'
    | 'li'
    | 'ln'
    | 'lo'
    | 'lt'
    | 'lu'
    | 'lv'
    | 'mg'
    | 'mh'
    | 'mi'
    | 'mk'
    | 'ml'
    | 'mn'
    | 'mr'
    | 'ms'
    | 'mt'
    | 'my'
    | 'na'
    | 'nb'
    | 'nd'
    | 'ne'
    | 'ng'
    | 'nl'
    | 'nn'
    | 'no'
    | 'nr'
    | 'nv'
    | 'ny'
    | 'oc'
    | 'oj'
    | 'om'
    | 'or'
    | 'os'
    | 'pa'
    | 'pi'
    | 'pl'
    | 'ps'
    | 'pt'
    | 'qu'
    | 'rm'
    | 'rn'
    | 'ro'
    | 'ru'
    | 'rw'
    | 'sa'
    | 'sc'
    | 'sd'
    | 'se'
    | 'sg'
    | 'si'
    | 'sk'
    | 'sl'
    | 'sm'
    | 'sn'
    | 'so'
    | 'sq'
    | 'sr'
    | 'ss'
    | 'st'
    | 'su'
    | 'sv'
    | 'sw'
    | 'ta'
    | 'te'
    | 'tg'
    | 'th'
    | 'ti'
    | 'tk'
    | 'tl'
    | 'tn'
    | 'to'
    | 'tr'
    | 'ts'
    | 'tt'
    | 'tw'
    | 'ty'
    | 'ug'
    | 'uk'
    | 'ur'
    | 'uz'
    | 've'
    | 'vi'
    | 'vo'
    | 'wa'
    | 'wo'
    | 'xh'
    | 'yi'
    | 'yue'
    | 'yo'
    | 'za'
    | 'zh'
    | 'zu'
  keywords?: string[]
  turnTaking?: 'intelligent' | 'manual'
}
type OpenAIMessage = {
  content: string | null
  role: 'assistant' | 'function' | 'user' | 'system' | 'tool'
}
type TextContent = {
  type: 'text'
  text: string
  language:
    | 'aa'
    | 'ab'
    | 'ae'
    | 'af'
    | 'ak'
    | 'am'
    | 'an'
    | 'ar'
    | 'as'
    | 'av'
    | 'ay'
    | 'az'
    | 'ba'
    | 'be'
    | 'bg'
    | 'bh'
    | 'bi'
    | 'bm'
    | 'bn'
    | 'bo'
    | 'br'
    | 'bs'
    | 'ca'
    | 'ce'
    | 'ch'
    | 'co'
    | 'cr'
    | 'cs'
    | 'cu'
    | 'cv'
    | 'cy'
    | 'da'
    | 'de'
    | 'dv'
    | 'dz'
    | 'ee'
    | 'el'
    | 'en'
    | 'eo'
    | 'es'
    | 'et'
    | 'eu'
    | 'fa'
    | 'ff'
    | 'fi'
    | 'fj'
    | 'fo'
    | 'fr'
    | 'fy'
    | 'ga'
    | 'gd'
    | 'gl'
    | 'gn'
    | 'gu'
    | 'gv'
    | 'ha'
    | 'he'
    | 'hi'
    | 'ho'
    | 'hr'
    | 'ht'
    | 'hu'
    | 'hy'
    | 'hz'
    | 'ia'
    | 'id'
    | 'ie'
    | 'ig'
    | 'ii'
    | 'ik'
    | 'io'
    | 'is'
    | 'it'
    | 'iu'
    | 'ja'
    | 'jv'
    | 'ka'
    | 'kg'
    | 'ki'
    | 'kj'
    | 'kk'
    | 'kl'
    | 'km'
    | 'kn'
    | 'ko'
    | 'kr'
    | 'ks'
    | 'ku'
    | 'kv'
    | 'kw'
    | 'ky'
    | 'la'
    | 'lb'
    | 'lg'
    | 'li'
    | 'ln'
    | 'lo'
    | 'lt'
    | 'lu'
    | 'lv'
    | 'mg'
    | 'mh'
    | 'mi'
    | 'mk'
    | 'ml'
    | 'mn'
    | 'mr'
    | 'ms'
    | 'mt'
    | 'my'
    | 'na'
    | 'nb'
    | 'nd'
    | 'ne'
    | 'ng'
    | 'nl'
    | 'nn'
    | 'no'
    | 'nr'
    | 'nv'
    | 'ny'
    | 'oc'
    | 'oj'
    | 'om'
    | 'or'
    | 'os'
    | 'pa'
    | 'pi'
    | 'pl'
    | 'ps'
    | 'pt'
    | 'qu'
    | 'rm'
    | 'rn'
    | 'ro'
    | 'ru'
    | 'rw'
    | 'sa'
    | 'sc'
    | 'sd'
    | 'se'
    | 'sg'
    | 'si'
    | 'sk'
    | 'sl'
    | 'sm'
    | 'sn'
    | 'so'
    | 'sq'
    | 'sr'
    | 'ss'
    | 'st'
    | 'su'
    | 'sv'
    | 'sw'
    | 'ta'
    | 'te'
    | 'tg'
    | 'th'
    | 'ti'
    | 'tk'
    | 'tl'
    | 'tn'
    | 'to'
    | 'tr'
    | 'ts'
    | 'tt'
    | 'tw'
    | 'ty'
    | 'ug'
    | 'uk'
    | 'ur'
    | 'uz'
    | 've'
    | 'vi'
    | 'vo'
    | 'wa'
    | 'wo'
    | 'xh'
    | 'yi'
    | 'yue'
    | 'yo'
    | 'za'
    | 'zh'
    | 'zu'
}
type Condition = {
  operator: 'eq' | 'neq' | 'gt' | 'gte' | 'lt' | 'lte'
  param: string
  value: string
}
type ToolMessageStart = {
  contents?: TextContent[]
  type: 'request-start'
  blocking?: boolean
  content?: string
  conditions?: Condition[]
}
type ToolMessageComplete = {
  contents?: TextContent[]
  type: 'request-complete'
  role?: 'assistant' | 'system'
  endCallAfterSpokenEnabled?: boolean
  content?: string
  conditions?: Condition[]
}
type ToolMessageFailed = {
  contents?: TextContent[]
  type: 'request-failed'
  role?: 'assistant' | 'system'
  endCallAfterSpokenEnabled?: boolean
  content?: string
  conditions?: Condition[]
}
type ToolMessageDelayed = {
  contents?: TextContent[]
  type: 'request-response-delayed'
  timingMilliseconds?: number
  content?: string
  conditions?: Condition[]
}
type ToolParameter = {
  key: string
  value: string | number | boolean | { [key: string]: unknown } | any[]
}
type JsonSchema = {
  type: 'string' | 'number' | 'integer' | 'boolean' | 'array' | 'object'
  items?: JsonSchema
  properties?: { [key: string]: JsonSchema }
  description?: string
  pattern?: string
  format?:
    | 'date-time'
    | 'time'
    | 'date'
    | 'duration'
    | 'email'
    | 'hostname'
    | 'ipv4'
    | 'ipv6'
    | 'uuid'
  required?: string[]
  enum?: string[]
  title?: string
}
type VariableExtractionAlias = { key: string; value: string }
type VariableExtractionPlan = { schema?: JsonSchema; aliases?: VariableExtractionAlias[] }
type MessageTarget = { role?: 'user' | 'assistant'; position?: number }
type RegexCondition = { type: 'regex'; regex: string; target?: MessageTarget; negate?: boolean }
type LiquidCondition = { type: 'liquid'; liquid: string }
type GroupCondition = {
  type: 'group'
  operator: 'AND' | 'OR'
  conditions: (RegexCondition | LiquidCondition | GroupCondition)[]
}
type ToolRejectionPlan = { conditions?: (RegexCondition | LiquidCondition | GroupCondition)[] }
type CreateApiRequestToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'apiRequest'
  name?: string
  method: 'POST' | 'GET' | 'PUT' | 'PATCH' | 'DELETE'
  timeoutSeconds?: number
  credentialId?: string
  encryptedPaths?: string[]
  parameters?: ToolParameter[]
  description?: string
  url: string
  body?: JsonSchema
  headers?: JsonSchema
  backoffPlan?: BackoffPlan
  variableExtractionPlan?: VariableExtractionPlan
  rejectionPlan?: ToolRejectionPlan
}
type CreateBashToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'bash'
  subType: 'bash_20241022'
  server?: Server
  name: 'bash'
  rejectionPlan?: ToolRejectionPlan
}
type CodeToolEnvironmentVariable = { name: string; value: string }
type OpenAIFunctionParameters = {
  type: 'object'
  properties: { [key: string]: JsonSchema }
  required?: string[]
}
type OpenAIFunction = {
  name: string
  strict?: boolean
  description?: string
  parameters?: OpenAIFunctionParameters
}
type CreateCodeToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'code'
  async?: boolean
  server?: Server
  code: string
  environmentVariables?: CodeToolEnvironmentVariable[]
  timeoutSeconds?: number
  credentialId?: string
  variableExtractionPlan?: VariableExtractionPlan
  function?: OpenAIFunction
  rejectionPlan?: ToolRejectionPlan
}
type CreateComputerToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'computer'
  subType: 'computer_20241022'
  server?: Server
  name: 'computer'
  displayWidthPx: number
  displayHeightPx: number
  displayNumber?: number
  rejectionPlan?: ToolRejectionPlan
}
type CreateDtmfToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'dtmf'
  sipInfoDtmfEnabled?: boolean
  rejectionPlan?: ToolRejectionPlan
}
type CreateEndCallToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'endCall'
  rejectionPlan?: ToolRejectionPlan
}
type CreateFunctionToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'function'
  async?: boolean
  server?: Server
  variableExtractionPlan?: VariableExtractionPlan
  parameters?: ToolParameter[]
  function?: OpenAIFunction
  rejectionPlan?: ToolRejectionPlan
}
type CreateGoHighLevelCalendarAvailabilityToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'gohighlevel.calendar.availability.check'
  rejectionPlan?: ToolRejectionPlan
}
type CreateGoHighLevelCalendarEventCreateToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'gohighlevel.calendar.event.create'
  rejectionPlan?: ToolRejectionPlan
}
type CreateGoHighLevelContactCreateToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'gohighlevel.contact.create'
  rejectionPlan?: ToolRejectionPlan
}
type CreateGoHighLevelContactGetToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'gohighlevel.contact.get'
  rejectionPlan?: ToolRejectionPlan
}
type CreateGoogleCalendarCheckAvailabilityToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'google.calendar.availability.check'
  rejectionPlan?: ToolRejectionPlan
}
type CreateGoogleCalendarCreateEventToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'google.calendar.event.create'
  rejectionPlan?: ToolRejectionPlan
}
type CreateGoogleSheetsRowAppendToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'google.sheets.row.append'
  rejectionPlan?: ToolRejectionPlan
}
type ContextEngineeringPlanLastNMessages = { type: 'lastNMessages'; maxMessages: number }
type ContextEngineeringPlanNone = { type: 'none' }
type ContextEngineeringPlanAll = { type: 'all' }
type ContextEngineeringPlanUserAndAssistantMessages = { type: 'userAndAssistantMessages' }
type ContextEngineeringPlanPreviousAssistantMessages = { type: 'previousAssistantMessages' }
type McpToolMessages = {
  name: string
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
}
type McpToolMetadata = { protocol?: 'sse' | 'shttp' }
type CreateMcpToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'mcp'
  server?: Server
  toolMessages?: McpToolMessages[]
  metadata?: McpToolMetadata
  rejectionPlan?: ToolRejectionPlan
}
type KnowledgeBase = {
  name: string
  provider: 'google'
  model?:
    | 'gemini-3.8-flash'
    | 'gemini-3.5-flash'
    | 'gemini-3.1-flash-lite'
    | 'gemini-3-flash-preview'
    | 'gemini-2.5-pro'
    | 'gemini-2.5-flash'
    | 'gemini-2.5-flash-lite'
    | 'gemini-2.0-flash-thinking-exp'
    | 'gemini-2.0-pro-exp-02-05'
    | 'gemini-2.0-flash'
    | 'gemini-2.0-flash-lite'
    | 'gemini-2.0-flash-exp'
    | 'gemini-2.0-flash-realtime-exp'
    | 'gemini-1.5-flash'
    | 'gemini-1.5-flash-002'
    | 'gemini-1.5-pro'
    | 'gemini-1.5-pro-002'
    | 'gemini-1.0-pro'
  description: string
  fileIds: string[]
}
type CreateQueryToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'query'
  knowledgeBases?: KnowledgeBase[]
  rejectionPlan?: ToolRejectionPlan
}
type CreateSlackSendMessageToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'slack.message.send'
  rejectionPlan?: ToolRejectionPlan
}
type CreateSmsToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'sms'
  rejectionPlan?: ToolRejectionPlan
}
type CreateTextEditorToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'textEditor'
  subType: 'text_editor_20241022'
  server?: Server
  name: 'str_replace_editor'
  rejectionPlan?: ToolRejectionPlan
}
type CustomMessage = { contents?: TextContent[]; type: 'custom-message'; content?: string }
type TransferDestinationAssistant = {
  message?: string | CustomMessage
  type: 'assistant'
  transferMode?:
    | 'rolling-history'
    | 'swap-system-message-in-history'
    | 'swap-system-message-in-history-and-remove-transfer-tool-messages'
    | 'delete-history'
  assistantName: string
  name?: string
  description?: string
}
type SummaryPlan = {
  messages?: { [key: string]: unknown }[]
  enabled?: boolean
  timeoutSeconds?: number
}
type TransferFallbackPlan = { message: string | CustomMessage; endCallEnabled?: boolean }
type TransferPlan = {
  mode:
    | 'blind-transfer'
    | 'blind-transfer-add-summary-to-sip-header'
    | 'warm-transfer-say-message'
    | 'warm-transfer-say-summary'
    | 'warm-transfer-twiml'
    | 'warm-transfer-wait-for-operator-to-speak-first-and-then-say-message'
    | 'warm-transfer-wait-for-operator-to-speak-first-and-then-say-summary'
    | 'warm-transfer-experimental'
  message?: string | CustomMessage
  timeout?: number
  sipVerb?: 'refer' | 'bye' | 'dial'
  dialTimeout?: number
  holdAudioUrl?: string
  transferCompleteAudioUrl?: string
  contextEngineeringPlan?:
    | ContextEngineeringPlanLastNMessages
    | ContextEngineeringPlanNone
    | ContextEngineeringPlanAll
  twiml?: string
  summaryPlan?: SummaryPlan
  sipHeadersInReferToEnabled?: boolean
  fallbackPlan?: TransferFallbackPlan
}
type TransferDestinationNumber = {
  message?: string | CustomMessage
  type: 'number'
  numberE164CheckEnabled?: boolean
  number: string
  extension?: string
  callerId?: string
  transferPlan?: TransferPlan
  name?: string
  description?: string
}
type TransferDestinationSip = {
  message?: string | CustomMessage
  type: 'sip'
  sipUri: string
  callerId?: string
  transferPlan?: TransferPlan
  sipHeaders?: { [key: string]: unknown }
  name?: string
  description?: string
}
type CreateTransferCallToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'transferCall'
  destinations?: (
    | TransferDestinationAssistant
    | TransferDestinationNumber
    | TransferDestinationSip
  )[]
  rejectionPlan?: ToolRejectionPlan
}
type CreateSipRequestToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'sipRequest'
  verb: 'INFO' | 'MESSAGE' | 'NOTIFY'
  headers?: JsonSchema
  body?: string | JsonSchema
  rejectionPlan?: ToolRejectionPlan
}
type CreateVoicemailToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'voicemail'
  beepDetectionEnabled?: boolean
  rejectionPlan?: ToolRejectionPlan
}
type ToolRef = { toolId: string; version: string }
type CreateCustomKnowledgeBaseDTO = { provider: 'custom-knowledge-base'; server: Server }
type AnthropicThinkingConfig = { type: 'enabled'; budgetTokens: number }
type AnthropicBedrockModel = {
  messages?: OpenAIMessage[]
  tools?: (
    | CreateApiRequestToolDTO
    | CreateBashToolDTO
    | CreateCodeToolDTO
    | CreateComputerToolDTO
    | CreateDtmfToolDTO
    | CreateEndCallToolDTO
    | CreateFunctionToolDTO
    | CreateGoHighLevelCalendarAvailabilityToolDTO
    | CreateGoHighLevelCalendarEventCreateToolDTO
    | CreateGoHighLevelContactCreateToolDTO
    | CreateGoHighLevelContactGetToolDTO
    | CreateGoogleCalendarCheckAvailabilityToolDTO
    | CreateGoogleCalendarCreateEventToolDTO
    | CreateGoogleSheetsRowAppendToolDTO
    | CreateHandoffToolDTO
    | CreateMcpToolDTO
    | CreateQueryToolDTO
    | CreateSlackSendMessageToolDTO
    | CreateSmsToolDTO
    | CreateTextEditorToolDTO
    | CreateTransferCallToolDTO
    | CreateSipRequestToolDTO
    | CreateVoicemailToolDTO
  )[]
  toolIds?: string[]
  toolRefs?: ToolRef[]
  knowledgeBase?: CreateCustomKnowledgeBaseDTO
  provider: 'anthropic-bedrock'
  model:
    | 'claude-3-opus-20240229'
    | 'claude-3-sonnet-20240229'
    | 'claude-3-haiku-20240307'
    | 'claude-3-5-sonnet-20240620'
    | 'claude-3-5-sonnet-20241022'
    | 'claude-3-5-haiku-20241022'
    | 'claude-3-7-sonnet-20250219'
    | 'claude-opus-4-20250514'
    | 'claude-opus-4-5-20251101'
    | 'claude-opus-4-6'
    | 'claude-sonnet-4-20250514'
    | 'claude-sonnet-4-5-20250929'
    | 'claude-sonnet-4-6'
    | 'claude-haiku-4-5-20251001'
    | 'claude-haiku-5-5'
    | 'global.anthropic.claude-sonnet-4-6'
    | 'global.anthropic.claude-haiku-4-5-20251001-v1:0'
  fallbackModels?:
    | 'claude-3-opus-20240229'
    | 'claude-3-sonnet-20240229'
    | 'claude-3-haiku-20240307'
    | 'claude-3-5-sonnet-20240620'
    | 'claude-3-5-sonnet-20241022'
    | 'claude-3-5-haiku-20241022'
    | 'claude-3-7-sonnet-20250219'
    | 'claude-opus-4-20250514'
    | 'claude-opus-4-5-20251101'
    | 'claude-opus-4-6'
    | 'claude-sonnet-4-20250514'
    | 'claude-sonnet-4-5-20250929'
    | 'claude-sonnet-4-6'
    | 'claude-haiku-4-5-20251001'
    | 'claude-haiku-5-5'
    | 'global.anthropic.claude-sonnet-4-6'
    | 'global.anthropic.claude-haiku-4-5-20251001-v1:0'
  reasoningEffort?: 'none' | 'low' | 'medium' | 'high' | 'xhigh' | 'max'
  thinking?: AnthropicThinkingConfig
  temperature?: number
  maxTokens?: number
  emotionRecognitionEnabled?: boolean
  numFastTurns?: number
}
type AnyscaleModel = {
  messages?: OpenAIMessage[]
  tools?: (
    | CreateApiRequestToolDTO
    | CreateBashToolDTO
    | CreateCodeToolDTO
    | CreateComputerToolDTO
    | CreateDtmfToolDTO
    | CreateEndCallToolDTO
    | CreateFunctionToolDTO
    | CreateGoHighLevelCalendarAvailabilityToolDTO
    | CreateGoHighLevelCalendarEventCreateToolDTO
    | CreateGoHighLevelContactCreateToolDTO
    | CreateGoHighLevelContactGetToolDTO
    | CreateGoogleCalendarCheckAvailabilityToolDTO
    | CreateGoogleCalendarCreateEventToolDTO
    | CreateGoogleSheetsRowAppendToolDTO
    | CreateHandoffToolDTO
    | CreateMcpToolDTO
    | CreateQueryToolDTO
    | CreateSlackSendMessageToolDTO
    | CreateSmsToolDTO
    | CreateTextEditorToolDTO
    | CreateTransferCallToolDTO
    | CreateSipRequestToolDTO
    | CreateVoicemailToolDTO
  )[]
  toolIds?: string[]
  toolRefs?: ToolRef[]
  knowledgeBase?: CreateCustomKnowledgeBaseDTO
  provider: 'anyscale'
  model: string
  temperature?: number
  maxTokens?: number
  emotionRecognitionEnabled?: boolean
  numFastTurns?: number
}
type CerebrasModel = {
  messages?: OpenAIMessage[]
  tools?: (
    | CreateApiRequestToolDTO
    | CreateBashToolDTO
    | CreateCodeToolDTO
    | CreateComputerToolDTO
    | CreateDtmfToolDTO
    | CreateEndCallToolDTO
    | CreateFunctionToolDTO
    | CreateGoHighLevelCalendarAvailabilityToolDTO
    | CreateGoHighLevelCalendarEventCreateToolDTO
    | CreateGoHighLevelContactCreateToolDTO
    | CreateGoHighLevelContactGetToolDTO
    | CreateGoogleCalendarCheckAvailabilityToolDTO
    | CreateGoogleCalendarCreateEventToolDTO
    | CreateGoogleSheetsRowAppendToolDTO
    | CreateHandoffToolDTO
    | CreateMcpToolDTO
    | CreateQueryToolDTO
    | CreateSlackSendMessageToolDTO
    | CreateSmsToolDTO
    | CreateTextEditorToolDTO
    | CreateTransferCallToolDTO
    | CreateSipRequestToolDTO
    | CreateVoicemailToolDTO
  )[]
  toolIds?: string[]
  toolRefs?: ToolRef[]
  knowledgeBase?: CreateCustomKnowledgeBaseDTO
  model: 'llama3.1-8b' | 'llama-3.3-70b'
  provider: 'cerebras'
  temperature?: number
  maxTokens?: number
  emotionRecognitionEnabled?: boolean
  numFastTurns?: number
}
type CustomLLMModel = {
  messages?: OpenAIMessage[]
  tools?: (
    | CreateApiRequestToolDTO
    | CreateBashToolDTO
    | CreateCodeToolDTO
    | CreateComputerToolDTO
    | CreateDtmfToolDTO
    | CreateEndCallToolDTO
    | CreateFunctionToolDTO
    | CreateGoHighLevelCalendarAvailabilityToolDTO
    | CreateGoHighLevelCalendarEventCreateToolDTO
    | CreateGoHighLevelContactCreateToolDTO
    | CreateGoHighLevelContactGetToolDTO
    | CreateGoogleCalendarCheckAvailabilityToolDTO
    | CreateGoogleCalendarCreateEventToolDTO
    | CreateGoogleSheetsRowAppendToolDTO
    | CreateHandoffToolDTO
    | CreateMcpToolDTO
    | CreateQueryToolDTO
    | CreateSlackSendMessageToolDTO
    | CreateSmsToolDTO
    | CreateTextEditorToolDTO
    | CreateTransferCallToolDTO
    | CreateSipRequestToolDTO
    | CreateVoicemailToolDTO
  )[]
  toolIds?: string[]
  toolRefs?: ToolRef[]
  knowledgeBase?: CreateCustomKnowledgeBaseDTO
  provider: 'custom-llm'
  metadataSendMode?: 'off' | 'variable' | 'destructured'
  headers?: { [key: string]: string }
  url: string
  wordLevelConfidenceEnabled?: boolean
  timeoutSeconds?: number
  model: string
  temperature?: number
  maxTokens?: number
  emotionRecognitionEnabled?: boolean
  numFastTurns?: number
}
type DeepInfraModel = {
  messages?: OpenAIMessage[]
  tools?: (
    | CreateApiRequestToolDTO
    | CreateBashToolDTO
    | CreateCodeToolDTO
    | CreateComputerToolDTO
    | CreateDtmfToolDTO
    | CreateEndCallToolDTO
    | CreateFunctionToolDTO
    | CreateGoHighLevelCalendarAvailabilityToolDTO
    | CreateGoHighLevelCalendarEventCreateToolDTO
    | CreateGoHighLevelContactCreateToolDTO
    | CreateGoHighLevelContactGetToolDTO
    | CreateGoogleCalendarCheckAvailabilityToolDTO
    | CreateGoogleCalendarCreateEventToolDTO
    | CreateGoogleSheetsRowAppendToolDTO
    | CreateHandoffToolDTO
    | CreateMcpToolDTO
    | CreateQueryToolDTO
    | CreateSlackSendMessageToolDTO
    | CreateSmsToolDTO
    | CreateTextEditorToolDTO
    | CreateTransferCallToolDTO
    | CreateSipRequestToolDTO
    | CreateVoicemailToolDTO
  )[]
  toolIds?: string[]
  toolRefs?: ToolRef[]
  knowledgeBase?: CreateCustomKnowledgeBaseDTO
  provider: 'deepinfra'
  model: string
  temperature?: number
  maxTokens?: number
  emotionRecognitionEnabled?: boolean
  numFastTurns?: number
}
type DeepSeekModel = {
  messages?: OpenAIMessage[]
  tools?: (
    | CreateApiRequestToolDTO
    | CreateBashToolDTO
    | CreateCodeToolDTO
    | CreateComputerToolDTO
    | CreateDtmfToolDTO
    | CreateEndCallToolDTO
    | CreateFunctionToolDTO
    | CreateGoHighLevelCalendarAvailabilityToolDTO
    | CreateGoHighLevelCalendarEventCreateToolDTO
    | CreateGoHighLevelContactCreateToolDTO
    | CreateGoHighLevelContactGetToolDTO
    | CreateGoogleCalendarCheckAvailabilityToolDTO
    | CreateGoogleCalendarCreateEventToolDTO
    | CreateGoogleSheetsRowAppendToolDTO
    | CreateHandoffToolDTO
    | CreateMcpToolDTO
    | CreateQueryToolDTO
    | CreateSlackSendMessageToolDTO
    | CreateSmsToolDTO
    | CreateTextEditorToolDTO
    | CreateTransferCallToolDTO
    | CreateSipRequestToolDTO
    | CreateVoicemailToolDTO
  )[]
  toolIds?: string[]
  toolRefs?: ToolRef[]
  knowledgeBase?: CreateCustomKnowledgeBaseDTO
  model: 'deepseek-chat' | 'deepseek-reasoner' | 'deepseek-flash' | 'deepseek-flash-thinking'
  provider: 'deep-seek'
  temperature?: number
  maxTokens?: number
  emotionRecognitionEnabled?: boolean
  numFastTurns?: number
}
type GeminiMultimodalLivePrebuiltVoiceConfig = {
  voiceName: 'Puck' | 'Charon' | 'Kore' | 'Fenrir' | 'Aoede'
}
type GeminiMultimodalLiveVoiceConfig = {
  prebuiltVoiceConfig: GeminiMultimodalLivePrebuiltVoiceConfig
}
type GeminiMultimodalLiveSpeechConfig = { voiceConfig: GeminiMultimodalLiveVoiceConfig }
type GoogleRealtimeConfig = {
  topP?: number
  topK?: number
  presencePenalty?: number
  frequencyPenalty?: number
  speechConfig?: GeminiMultimodalLiveSpeechConfig
}
type GoogleModel = {
  messages?: OpenAIMessage[]
  tools?: (
    | CreateApiRequestToolDTO
    | CreateBashToolDTO
    | CreateCodeToolDTO
    | CreateComputerToolDTO
    | CreateDtmfToolDTO
    | CreateEndCallToolDTO
    | CreateFunctionToolDTO
    | CreateGoHighLevelCalendarAvailabilityToolDTO
    | CreateGoHighLevelCalendarEventCreateToolDTO
    | CreateGoHighLevelContactCreateToolDTO
    | CreateGoHighLevelContactGetToolDTO
    | CreateGoogleCalendarCheckAvailabilityToolDTO
    | CreateGoogleCalendarCreateEventToolDTO
    | CreateGoogleSheetsRowAppendToolDTO
    | CreateHandoffToolDTO
    | CreateMcpToolDTO
    | CreateQueryToolDTO
    | CreateSlackSendMessageToolDTO
    | CreateSmsToolDTO
    | CreateTextEditorToolDTO
    | CreateTransferCallToolDTO
    | CreateSipRequestToolDTO
    | CreateVoicemailToolDTO
  )[]
  toolIds?: string[]
  toolRefs?: ToolRef[]
  knowledgeBase?: CreateCustomKnowledgeBaseDTO
  model:
    | 'gemini-3.8-flash'
    | 'gemini-3.5-flash'
    | 'gemini-3.1-flash-lite'
    | 'gemini-3-flash-preview'
    | 'gemini-2.5-pro'
    | 'gemini-2.5-flash'
    | 'gemini-2.5-flash-lite'
    | 'gemini-2.0-flash-thinking-exp'
    | 'gemini-2.0-pro-exp-02-05'
    | 'gemini-2.0-flash'
    | 'gemini-2.0-flash-lite'
    | 'gemini-2.0-flash-exp'
    | 'gemini-2.0-flash-realtime-exp'
    | 'gemini-1.5-flash'
    | 'gemini-1.5-flash-002'
    | 'gemini-1.5-pro'
    | 'gemini-1.5-pro-002'
    | 'gemini-1.0-pro'
  provider: 'google'
  realtimeConfig?: GoogleRealtimeConfig
  temperature?: number
  maxTokens?: number
  emotionRecognitionEnabled?: boolean
  numFastTurns?: number
}
type GroqModel = {
  messages?: OpenAIMessage[]
  tools?: (
    | CreateApiRequestToolDTO
    | CreateBashToolDTO
    | CreateCodeToolDTO
    | CreateComputerToolDTO
    | CreateDtmfToolDTO
    | CreateEndCallToolDTO
    | CreateFunctionToolDTO
    | CreateGoHighLevelCalendarAvailabilityToolDTO
    | CreateGoHighLevelCalendarEventCreateToolDTO
    | CreateGoHighLevelContactCreateToolDTO
    | CreateGoHighLevelContactGetToolDTO
    | CreateGoogleCalendarCheckAvailabilityToolDTO
    | CreateGoogleCalendarCreateEventToolDTO
    | CreateGoogleSheetsRowAppendToolDTO
    | CreateHandoffToolDTO
    | CreateMcpToolDTO
    | CreateQueryToolDTO
    | CreateSlackSendMessageToolDTO
    | CreateSmsToolDTO
    | CreateTextEditorToolDTO
    | CreateTransferCallToolDTO
    | CreateSipRequestToolDTO
    | CreateVoicemailToolDTO
  )[]
  toolIds?: string[]
  toolRefs?: ToolRef[]
  knowledgeBase?: CreateCustomKnowledgeBaseDTO
  model:
    | 'openai/gpt-oss-20b'
    | 'openai/gpt-oss-120b'
    | 'deepseek-r1-distill-llama-70b'
    | 'llama-3.3-70b-versatile'
    | 'llama-3.1-405b-reasoning'
    | 'llama-3.1-8b-instant'
    | 'llama3-8b-8192'
    | 'llama3-70b-8192'
    | 'gemma2-9b-it'
    | 'moonshotai/kimi-k2-instruct-0905'
    | 'meta-llama/llama-4-scout-17b-16e-instruct'
    | 'mistral-saba-24b'
    | 'compound-beta'
    | 'compound-beta-mini'
  provider: 'groq'
  temperature?: number
  maxTokens?: number
  emotionRecognitionEnabled?: boolean
  numFastTurns?: number
}
type InflectionAIModel = {
  messages?: OpenAIMessage[]
  tools?: (
    | CreateApiRequestToolDTO
    | CreateBashToolDTO
    | CreateCodeToolDTO
    | CreateComputerToolDTO
    | CreateDtmfToolDTO
    | CreateEndCallToolDTO
    | CreateFunctionToolDTO
    | CreateGoHighLevelCalendarAvailabilityToolDTO
    | CreateGoHighLevelCalendarEventCreateToolDTO
    | CreateGoHighLevelContactCreateToolDTO
    | CreateGoHighLevelContactGetToolDTO
    | CreateGoogleCalendarCheckAvailabilityToolDTO
    | CreateGoogleCalendarCreateEventToolDTO
    | CreateGoogleSheetsRowAppendToolDTO
    | CreateHandoffToolDTO
    | CreateMcpToolDTO
    | CreateQueryToolDTO
    | CreateSlackSendMessageToolDTO
    | CreateSmsToolDTO
    | CreateTextEditorToolDTO
    | CreateTransferCallToolDTO
    | CreateSipRequestToolDTO
    | CreateVoicemailToolDTO
  )[]
  toolIds?: string[]
  toolRefs?: ToolRef[]
  knowledgeBase?: CreateCustomKnowledgeBaseDTO
  model: 'inflection_3_pi'
  provider: 'inflection-ai'
  temperature?: number
  maxTokens?: number
  emotionRecognitionEnabled?: boolean
  numFastTurns?: number
}
type MinimaxLLMModel = {
  messages?: OpenAIMessage[]
  tools?: (
    | CreateApiRequestToolDTO
    | CreateBashToolDTO
    | CreateCodeToolDTO
    | CreateComputerToolDTO
    | CreateDtmfToolDTO
    | CreateEndCallToolDTO
    | CreateFunctionToolDTO
    | CreateGoHighLevelCalendarAvailabilityToolDTO
    | CreateGoHighLevelCalendarEventCreateToolDTO
    | CreateGoHighLevelContactCreateToolDTO
    | CreateGoHighLevelContactGetToolDTO
    | CreateGoogleCalendarCheckAvailabilityToolDTO
    | CreateGoogleCalendarCreateEventToolDTO
    | CreateGoogleSheetsRowAppendToolDTO
    | CreateHandoffToolDTO
    | CreateMcpToolDTO
    | CreateQueryToolDTO
    | CreateSlackSendMessageToolDTO
    | CreateSmsToolDTO
    | CreateTextEditorToolDTO
    | CreateTransferCallToolDTO
    | CreateSipRequestToolDTO
    | CreateVoicemailToolDTO
  )[]
  toolIds?: string[]
  toolRefs?: ToolRef[]
  knowledgeBase?: CreateCustomKnowledgeBaseDTO
  provider: 'minimax'
  model: 'MiniMax-M2.7'
  temperature?: number
  maxTokens?: number
  emotionRecognitionEnabled?: boolean
  numFastTurns?: number
}
type OpenAISpeaker = {
  instructions?: string
  personalityPacks?: ('eager-listener' | 'idle-hummer' | 'bouncy' | 'unhurried')[]
}
type OpenAIReasonerSkill = {
  name: string
  description: string
  content: string
  tools?: (
    | CreateFunctionToolDTO
    | CreateApiRequestToolDTO
    | CreateMcpToolDTO
    | CreateEndCallToolDTO
    | CreateDtmfToolDTO
    | CreateTransferCallToolDTO
  )[]
  toolIds?: string[]
}
type OpenAIReasoner = {
  provider?: 'openai'
  model?: 'gpt-5.6-sol' | 'gpt-5.6-terra' | 'gpt-5.6-luna'
  reasoningEffort?: 'none' | 'low' | 'medium' | 'high' | 'xhigh' | 'max'
  instructions?: string
  skills?: OpenAIReasonerSkill[]
}
type OpenAIModel = {
  messages?: OpenAIMessage[]
  tools?: (
    | CreateApiRequestToolDTO
    | CreateBashToolDTO
    | CreateCodeToolDTO
    | CreateComputerToolDTO
    | CreateDtmfToolDTO
    | CreateEndCallToolDTO
    | CreateFunctionToolDTO
    | CreateGoHighLevelCalendarAvailabilityToolDTO
    | CreateGoHighLevelCalendarEventCreateToolDTO
    | CreateGoHighLevelContactCreateToolDTO
    | CreateGoHighLevelContactGetToolDTO
    | CreateGoogleCalendarCheckAvailabilityToolDTO
    | CreateGoogleCalendarCreateEventToolDTO
    | CreateGoogleSheetsRowAppendToolDTO
    | CreateHandoffToolDTO
    | CreateMcpToolDTO
    | CreateQueryToolDTO
    | CreateSlackSendMessageToolDTO
    | CreateSmsToolDTO
    | CreateTextEditorToolDTO
    | CreateTransferCallToolDTO
    | CreateSipRequestToolDTO
    | CreateVoicemailToolDTO
  )[]
  toolIds?: string[]
  toolRefs?: ToolRef[]
  knowledgeBase?: CreateCustomKnowledgeBaseDTO
  speaker?: OpenAISpeaker
  reasoner?: OpenAIReasoner
  provider: 'openai'
  model:
    | 'gpt-6.1-terra'
    | 'gpt-6-luna'
    | 'gpt-5.6-sol'
    | 'gpt-5.6-terra'
    | 'gpt-5.6-luna'
    | 'gpt-5.5'
    | 'chat-latest'
    | 'gpt-5.4'
    | 'gpt-5.4-mini'
    | 'gpt-5.4-nano'
    | 'gpt-5.2'
    | 'gpt-5.2-chat-latest'
    | 'gpt-5.1'
    | 'gpt-5.1-chat-latest'
    | 'gpt-5'
    | 'gpt-5-chat-latest'
    | 'gpt-5-mini'
    | 'gpt-5-nano'
    | 'gpt-4.1-2025-04-14'
    | 'gpt-4.1-mini-2025-04-14'
    | 'gpt-4.1-nano-2025-04-14'
    | 'gpt-4.1'
    | 'gpt-4.1-mini'
    | 'gpt-4.1-nano'
    | 'chatgpt-4o-latest'
    | 'o3'
    | 'o3-mini'
    | 'o4-mini'
    | 'o1-mini'
    | 'o1-mini-2024-09-12'
    | 'gpt-4o-realtime-preview-2024-10-01'
    | 'gpt-4o-realtime-preview-2024-12-17'
    | 'gpt-4o-mini-realtime-preview-2024-12-17'
    | 'gpt-realtime-2025-08-28'
    | 'gpt-realtime-mini-2025-12-15'
    | 'gpt-realtime-2'
    | 'gpt-4o-mini-2024-07-18'
    | 'gpt-4o-mini'
    | 'gpt-4o'
    | 'gpt-4o-2024-05-13'
    | 'gpt-4o-2024-08-06'
    | 'gpt-4o-2024-11-20'
    | 'gpt-4-turbo'
    | 'gpt-4-turbo-2024-04-09'
    | 'gpt-4-turbo-preview'
    | 'gpt-4-0125-preview'
    | 'gpt-4-1106-preview'
    | 'gpt-4'
    | 'gpt-4-0613'
    | 'gpt-3.5-turbo'
    | 'gpt-3.5-turbo-0125'
    | 'gpt-3.5-turbo-1106'
    | 'gpt-3.5-turbo-16k'
    | 'gpt-3.5-turbo-0613'
    | 'gpt-5.6-luna:westus3'
    | 'gpt-5.6-terra:westus3'
    | 'gpt-5.6-sol:westus3'
    | 'gpt-5.4:eastus2'
    | 'gpt-5.4:swedencentral'
    | 'gpt-5.4-mini:eastus2'
    | 'gpt-5.4-mini:swedencentral'
    | 'gpt-5.4-nano:eastus2'
    | 'gpt-5.4-nano:swedencentral'
    | 'gpt-5.2:eastus2'
    | 'gpt-5.2:swedencentral'
    | 'gpt-5.1:eastus2'
    | 'gpt-5.1:swedencentral'
    | 'gpt-5:eastus2'
    | 'gpt-5:swedencentral'
    | 'gpt-5:canadaeast'
    | 'gpt-5:eastus'
    | 'gpt-5:westeurope'
    | 'gpt-5:germanywestcentral'
    | 'gpt-5:polandcentral'
    | 'gpt-5:spaincentral'
    | 'gpt-5-mini:eastus2'
    | 'gpt-5-mini:swedencentral'
    | 'gpt-5-mini:westeurope'
    | 'gpt-5-mini:germanywestcentral'
    | 'gpt-5-mini:polandcentral'
    | 'gpt-5-mini:spaincentral'
    | 'gpt-5-nano:eastus2'
    | 'gpt-5-nano:swedencentral'
    | 'gpt-4.1-2025-04-14:westus'
    | 'gpt-4.1-2025-04-14:eastus2'
    | 'gpt-4.1-2025-04-14:eastus'
    | 'gpt-4.1-2025-04-14:westus3'
    | 'gpt-4.1-2025-04-14:northcentralus'
    | 'gpt-4.1-2025-04-14:southcentralus'
    | 'gpt-4.1-2025-04-14:westeurope'
    | 'gpt-4.1-2025-04-14:germanywestcentral'
    | 'gpt-4.1-2025-04-14:polandcentral'
    | 'gpt-4.1-2025-04-14:spaincentral'
    | 'gpt-4.1-mini-2025-04-14:westus'
    | 'gpt-4.1-mini-2025-04-14:eastus2'
    | 'gpt-4.1-mini-2025-04-14:eastus'
    | 'gpt-4.1-mini-2025-04-14:westus3'
    | 'gpt-4.1-mini-2025-04-14:northcentralus'
    | 'gpt-4.1-mini-2025-04-14:southcentralus'
    | 'gpt-4.1-mini-2025-04-14:westeurope'
    | 'gpt-4.1-mini-2025-04-14:germanywestcentral'
    | 'gpt-4.1-mini-2025-04-14:polandcentral'
    | 'gpt-4.1-mini-2025-04-14:spaincentral'
    | 'gpt-4.1-nano-2025-04-14:westus'
    | 'gpt-4.1-nano-2025-04-14:eastus2'
    | 'gpt-4.1-nano-2025-04-14:westus3'
    | 'gpt-4.1-nano-2025-04-14:northcentralus'
    | 'gpt-4.1-nano-2025-04-14:southcentralus'
    | 'gpt-4o-2024-11-20:swedencentral'
    | 'gpt-4o-2024-11-20:westus'
    | 'gpt-4o-2024-11-20:eastus2'
    | 'gpt-4o-2024-11-20:eastus'
    | 'gpt-4o-2024-11-20:westus3'
    | 'gpt-4o-2024-11-20:southcentralus'
    | 'gpt-4o-2024-11-20:westeurope'
    | 'gpt-4o-2024-11-20:germanywestcentral'
    | 'gpt-4o-2024-11-20:polandcentral'
    | 'gpt-4o-2024-11-20:spaincentral'
    | 'gpt-4o-2024-08-06:westus'
    | 'gpt-4o-2024-08-06:westus3'
    | 'gpt-4o-2024-08-06:eastus'
    | 'gpt-4o-2024-08-06:eastus2'
    | 'gpt-4o-2024-08-06:northcentralus'
    | 'gpt-4o-2024-08-06:southcentralus'
    | 'gpt-4o-mini-2024-07-18:westus'
    | 'gpt-4o-mini-2024-07-18:westus3'
    | 'gpt-4o-mini-2024-07-18:eastus'
    | 'gpt-4o-mini-2024-07-18:eastus2'
    | 'gpt-4o-mini-2024-07-18:northcentralus'
    | 'gpt-4o-mini-2024-07-18:southcentralus'
    | 'gpt-4o-2024-05-13:eastus2'
    | 'gpt-4o-2024-05-13:eastus'
    | 'gpt-4o-2024-05-13:northcentralus'
    | 'gpt-4o-2024-05-13:southcentralus'
    | 'gpt-4o-2024-05-13:westus3'
    | 'gpt-4o-2024-05-13:westus'
    | 'gpt-4-turbo-2024-04-09:eastus2'
    | 'gpt-4-0125-preview:eastus'
    | 'gpt-4-0125-preview:northcentralus'
    | 'gpt-4-0125-preview:southcentralus'
    | 'gpt-4-1106-preview:australiaeast'
    | 'gpt-4-1106-preview:canadaeast'
    | 'gpt-4-1106-preview:france'
    | 'gpt-4-1106-preview:india'
    | 'gpt-4-1106-preview:norway'
    | 'gpt-4-1106-preview:swedencentral'
    | 'gpt-4-1106-preview:uk'
    | 'gpt-4-1106-preview:westus'
    | 'gpt-4-1106-preview:westus3'
    | 'gpt-4-0613:canadaeast'
    | 'gpt-3.5-turbo-0125:canadaeast'
    | 'gpt-3.5-turbo-0125:northcentralus'
    | 'gpt-3.5-turbo-0125:southcentralus'
    | 'gpt-3.5-turbo-1106:canadaeast'
    | 'gpt-3.5-turbo-1106:westus'
    | 'gpt-4.1:australiaeast'
    | 'gpt-4o:australiaeast'
    | 'gpt-5.4-mini:australiaeast'
    | 'gpt-5.6-luna:australiaeast'
    | 'gpt-6-luna:australiaeast'
    | 'gpt-live-1'
    | 'gpt-live-1.1'
  fallbackModels?: (
    | 'gpt-6.1-terra'
    | 'gpt-6-luna'
    | 'gpt-5.6-sol'
    | 'gpt-5.6-terra'
    | 'gpt-5.6-luna'
    | 'gpt-5.5'
    | 'chat-latest'
    | 'gpt-5.4'
    | 'gpt-5.4-mini'
    | 'gpt-5.4-nano'
    | 'gpt-5.2'
    | 'gpt-5.2-chat-latest'
    | 'gpt-5.1'
    | 'gpt-5.1-chat-latest'
    | 'gpt-5'
    | 'gpt-5-chat-latest'
    | 'gpt-5-mini'
    | 'gpt-5-nano'
    | 'gpt-4.1-2025-04-14'
    | 'gpt-4.1-mini-2025-04-14'
    | 'gpt-4.1-nano-2025-04-14'
    | 'gpt-4.1'
    | 'gpt-4.1-mini'
    | 'gpt-4.1-nano'
    | 'chatgpt-4o-latest'
    | 'o3'
    | 'o3-mini'
    | 'o4-mini'
    | 'o1-mini'
    | 'o1-mini-2024-09-12'
    | 'gpt-4o-realtime-preview-2024-10-01'
    | 'gpt-4o-realtime-preview-2024-12-17'
    | 'gpt-4o-mini-realtime-preview-2024-12-17'
    | 'gpt-realtime-2025-08-28'
    | 'gpt-realtime-mini-2025-12-15'
    | 'gpt-realtime-2'
    | 'gpt-4o-mini-2024-07-18'
    | 'gpt-4o-mini'
    | 'gpt-4o'
    | 'gpt-4o-2024-05-13'
    | 'gpt-4o-2024-08-06'
    | 'gpt-4o-2024-11-20'
    | 'gpt-4-turbo'
    | 'gpt-4-turbo-2024-04-09'
    | 'gpt-4-turbo-preview'
    | 'gpt-4-0125-preview'
    | 'gpt-4-1106-preview'
    | 'gpt-4'
    | 'gpt-4-0613'
    | 'gpt-3.5-turbo'
    | 'gpt-3.5-turbo-0125'
    | 'gpt-3.5-turbo-1106'
    | 'gpt-3.5-turbo-16k'
    | 'gpt-3.5-turbo-0613'
    | 'gpt-5.6-luna:westus3'
    | 'gpt-5.6-terra:westus3'
    | 'gpt-5.6-sol:westus3'
    | 'gpt-5.4:eastus2'
    | 'gpt-5.4:swedencentral'
    | 'gpt-5.4-mini:eastus2'
    | 'gpt-5.4-mini:swedencentral'
    | 'gpt-5.4-nano:eastus2'
    | 'gpt-5.4-nano:swedencentral'
    | 'gpt-5.2:eastus2'
    | 'gpt-5.2:swedencentral'
    | 'gpt-5.1:eastus2'
    | 'gpt-5.1:swedencentral'
    | 'gpt-5:eastus2'
    | 'gpt-5:swedencentral'
    | 'gpt-5:canadaeast'
    | 'gpt-5:eastus'
    | 'gpt-5:westeurope'
    | 'gpt-5:germanywestcentral'
    | 'gpt-5:polandcentral'
    | 'gpt-5:spaincentral'
    | 'gpt-5-mini:eastus2'
    | 'gpt-5-mini:swedencentral'
    | 'gpt-5-mini:westeurope'
    | 'gpt-5-mini:germanywestcentral'
    | 'gpt-5-mini:polandcentral'
    | 'gpt-5-mini:spaincentral'
    | 'gpt-5-nano:eastus2'
    | 'gpt-5-nano:swedencentral'
    | 'gpt-4.1-2025-04-14:westus'
    | 'gpt-4.1-2025-04-14:eastus2'
    | 'gpt-4.1-2025-04-14:eastus'
    | 'gpt-4.1-2025-04-14:westus3'
    | 'gpt-4.1-2025-04-14:northcentralus'
    | 'gpt-4.1-2025-04-14:southcentralus'
    | 'gpt-4.1-2025-04-14:westeurope'
    | 'gpt-4.1-2025-04-14:germanywestcentral'
    | 'gpt-4.1-2025-04-14:polandcentral'
    | 'gpt-4.1-2025-04-14:spaincentral'
    | 'gpt-4.1-mini-2025-04-14:westus'
    | 'gpt-4.1-mini-2025-04-14:eastus2'
    | 'gpt-4.1-mini-2025-04-14:eastus'
    | 'gpt-4.1-mini-2025-04-14:westus3'
    | 'gpt-4.1-mini-2025-04-14:northcentralus'
    | 'gpt-4.1-mini-2025-04-14:southcentralus'
    | 'gpt-4.1-mini-2025-04-14:westeurope'
    | 'gpt-4.1-mini-2025-04-14:germanywestcentral'
    | 'gpt-4.1-mini-2025-04-14:polandcentral'
    | 'gpt-4.1-mini-2025-04-14:spaincentral'
    | 'gpt-4.1-nano-2025-04-14:westus'
    | 'gpt-4.1-nano-2025-04-14:eastus2'
    | 'gpt-4.1-nano-2025-04-14:westus3'
    | 'gpt-4.1-nano-2025-04-14:northcentralus'
    | 'gpt-4.1-nano-2025-04-14:southcentralus'
    | 'gpt-4o-2024-11-20:swedencentral'
    | 'gpt-4o-2024-11-20:westus'
    | 'gpt-4o-2024-11-20:eastus2'
    | 'gpt-4o-2024-11-20:eastus'
    | 'gpt-4o-2024-11-20:westus3'
    | 'gpt-4o-2024-11-20:southcentralus'
    | 'gpt-4o-2024-11-20:westeurope'
    | 'gpt-4o-2024-11-20:germanywestcentral'
    | 'gpt-4o-2024-11-20:polandcentral'
    | 'gpt-4o-2024-11-20:spaincentral'
    | 'gpt-4o-2024-08-06:westus'
    | 'gpt-4o-2024-08-06:westus3'
    | 'gpt-4o-2024-08-06:eastus'
    | 'gpt-4o-2024-08-06:eastus2'
    | 'gpt-4o-2024-08-06:northcentralus'
    | 'gpt-4o-2024-08-06:southcentralus'
    | 'gpt-4o-mini-2024-07-18:westus'
    | 'gpt-4o-mini-2024-07-18:westus3'
    | 'gpt-4o-mini-2024-07-18:eastus'
    | 'gpt-4o-mini-2024-07-18:eastus2'
    | 'gpt-4o-mini-2024-07-18:northcentralus'
    | 'gpt-4o-mini-2024-07-18:southcentralus'
    | 'gpt-4o-2024-05-13:eastus2'
    | 'gpt-4o-2024-05-13:eastus'
    | 'gpt-4o-2024-05-13:northcentralus'
    | 'gpt-4o-2024-05-13:southcentralus'
    | 'gpt-4o-2024-05-13:westus3'
    | 'gpt-4o-2024-05-13:westus'
    | 'gpt-4-turbo-2024-04-09:eastus2'
    | 'gpt-4-0125-preview:eastus'
    | 'gpt-4-0125-preview:northcentralus'
    | 'gpt-4-0125-preview:southcentralus'
    | 'gpt-4-1106-preview:australiaeast'
    | 'gpt-4-1106-preview:canadaeast'
    | 'gpt-4-1106-preview:france'
    | 'gpt-4-1106-preview:india'
    | 'gpt-4-1106-preview:norway'
    | 'gpt-4-1106-preview:swedencentral'
    | 'gpt-4-1106-preview:uk'
    | 'gpt-4-1106-preview:westus'
    | 'gpt-4-1106-preview:westus3'
    | 'gpt-4-0613:canadaeast'
    | 'gpt-3.5-turbo-0125:canadaeast'
    | 'gpt-3.5-turbo-0125:northcentralus'
    | 'gpt-3.5-turbo-0125:southcentralus'
    | 'gpt-3.5-turbo-1106:canadaeast'
    | 'gpt-3.5-turbo-1106:westus'
    | 'gpt-4.1:australiaeast'
    | 'gpt-4o:australiaeast'
    | 'gpt-5.4-mini:australiaeast'
    | 'gpt-5.6-luna:australiaeast'
    | 'gpt-6-luna:australiaeast'
  )[]
  toolStrictCompatibilityMode?:
    | 'strip-parameters-with-unsupported-validation'
    | 'strip-unsupported-validation'
  promptCacheRetention?: 'in_memory' | '24h'
  promptCacheKey?: string
  serviceTier?: 'auto' | 'default' | 'fast' | 'priority'
  reasoningEffort?: 'minimal' | 'none' | 'low' | 'medium' | 'high' | 'xhigh'
  temperature?: number
  maxTokens?: number
  emotionRecognitionEnabled?: boolean
  numFastTurns?: number
}
type OpenRouterModel = {
  messages?: OpenAIMessage[]
  tools?: (
    | CreateApiRequestToolDTO
    | CreateBashToolDTO
    | CreateCodeToolDTO
    | CreateComputerToolDTO
    | CreateDtmfToolDTO
    | CreateEndCallToolDTO
    | CreateFunctionToolDTO
    | CreateGoHighLevelCalendarAvailabilityToolDTO
    | CreateGoHighLevelCalendarEventCreateToolDTO
    | CreateGoHighLevelContactCreateToolDTO
    | CreateGoHighLevelContactGetToolDTO
    | CreateGoogleCalendarCheckAvailabilityToolDTO
    | CreateGoogleCalendarCreateEventToolDTO
    | CreateGoogleSheetsRowAppendToolDTO
    | CreateHandoffToolDTO
    | CreateMcpToolDTO
    | CreateQueryToolDTO
    | CreateSlackSendMessageToolDTO
    | CreateSmsToolDTO
    | CreateTextEditorToolDTO
    | CreateTransferCallToolDTO
    | CreateSipRequestToolDTO
    | CreateVoicemailToolDTO
  )[]
  toolIds?: string[]
  toolRefs?: ToolRef[]
  knowledgeBase?: CreateCustomKnowledgeBaseDTO
  provider: 'openrouter'
  model: string
  temperature?: number
  maxTokens?: number
  emotionRecognitionEnabled?: boolean
  numFastTurns?: number
}
type PerplexityAIModel = {
  messages?: OpenAIMessage[]
  tools?: (
    | CreateApiRequestToolDTO
    | CreateBashToolDTO
    | CreateCodeToolDTO
    | CreateComputerToolDTO
    | CreateDtmfToolDTO
    | CreateEndCallToolDTO
    | CreateFunctionToolDTO
    | CreateGoHighLevelCalendarAvailabilityToolDTO
    | CreateGoHighLevelCalendarEventCreateToolDTO
    | CreateGoHighLevelContactCreateToolDTO
    | CreateGoHighLevelContactGetToolDTO
    | CreateGoogleCalendarCheckAvailabilityToolDTO
    | CreateGoogleCalendarCreateEventToolDTO
    | CreateGoogleSheetsRowAppendToolDTO
    | CreateHandoffToolDTO
    | CreateMcpToolDTO
    | CreateQueryToolDTO
    | CreateSlackSendMessageToolDTO
    | CreateSmsToolDTO
    | CreateTextEditorToolDTO
    | CreateTransferCallToolDTO
    | CreateSipRequestToolDTO
    | CreateVoicemailToolDTO
  )[]
  toolIds?: string[]
  toolRefs?: ToolRef[]
  knowledgeBase?: CreateCustomKnowledgeBaseDTO
  provider: 'perplexity-ai'
  model: string
  temperature?: number
  maxTokens?: number
  emotionRecognitionEnabled?: boolean
  numFastTurns?: number
}
type PhonicModel = {
  messages?: OpenAIMessage[]
  tools?: (
    | CreateApiRequestToolDTO
    | CreateBashToolDTO
    | CreateCodeToolDTO
    | CreateComputerToolDTO
    | CreateDtmfToolDTO
    | CreateEndCallToolDTO
    | CreateFunctionToolDTO
    | CreateGoHighLevelCalendarAvailabilityToolDTO
    | CreateGoHighLevelCalendarEventCreateToolDTO
    | CreateGoHighLevelContactCreateToolDTO
    | CreateGoHighLevelContactGetToolDTO
    | CreateGoogleCalendarCheckAvailabilityToolDTO
    | CreateGoogleCalendarCreateEventToolDTO
    | CreateGoogleSheetsRowAppendToolDTO
    | CreateHandoffToolDTO
    | CreateMcpToolDTO
    | CreateQueryToolDTO
    | CreateSlackSendMessageToolDTO
    | CreateSmsToolDTO
    | CreateTextEditorToolDTO
    | CreateTransferCallToolDTO
    | CreateSipRequestToolDTO
    | CreateVoicemailToolDTO
  )[]
  toolIds?: string[]
  toolRefs?: ToolRef[]
  knowledgeBase?: CreateCustomKnowledgeBaseDTO
  provider: 'phonic'
  model?: 'phonic-1.1' | 'phonic-1'
  voiceId?: string
  temperature?: number
  maxTokens?: number
  emotionRecognitionEnabled?: boolean
  numFastTurns?: number
}
type TogetherAIModel = {
  messages?: OpenAIMessage[]
  tools?: (
    | CreateApiRequestToolDTO
    | CreateBashToolDTO
    | CreateCodeToolDTO
    | CreateComputerToolDTO
    | CreateDtmfToolDTO
    | CreateEndCallToolDTO
    | CreateFunctionToolDTO
    | CreateGoHighLevelCalendarAvailabilityToolDTO
    | CreateGoHighLevelCalendarEventCreateToolDTO
    | CreateGoHighLevelContactCreateToolDTO
    | CreateGoHighLevelContactGetToolDTO
    | CreateGoogleCalendarCheckAvailabilityToolDTO
    | CreateGoogleCalendarCreateEventToolDTO
    | CreateGoogleSheetsRowAppendToolDTO
    | CreateHandoffToolDTO
    | CreateMcpToolDTO
    | CreateQueryToolDTO
    | CreateSlackSendMessageToolDTO
    | CreateSmsToolDTO
    | CreateTextEditorToolDTO
    | CreateTransferCallToolDTO
    | CreateSipRequestToolDTO
    | CreateVoicemailToolDTO
  )[]
  toolIds?: string[]
  toolRefs?: ToolRef[]
  knowledgeBase?: CreateCustomKnowledgeBaseDTO
  provider: 'together-ai'
  model: string
  temperature?: number
  maxTokens?: number
  emotionRecognitionEnabled?: boolean
  numFastTurns?: number
}
type XaiModel = {
  messages?: OpenAIMessage[]
  tools?: (
    | CreateApiRequestToolDTO
    | CreateBashToolDTO
    | CreateCodeToolDTO
    | CreateComputerToolDTO
    | CreateDtmfToolDTO
    | CreateEndCallToolDTO
    | CreateFunctionToolDTO
    | CreateGoHighLevelCalendarAvailabilityToolDTO
    | CreateGoHighLevelCalendarEventCreateToolDTO
    | CreateGoHighLevelContactCreateToolDTO
    | CreateGoHighLevelContactGetToolDTO
    | CreateGoogleCalendarCheckAvailabilityToolDTO
    | CreateGoogleCalendarCreateEventToolDTO
    | CreateGoogleSheetsRowAppendToolDTO
    | CreateHandoffToolDTO
    | CreateMcpToolDTO
    | CreateQueryToolDTO
    | CreateSlackSendMessageToolDTO
    | CreateSmsToolDTO
    | CreateTextEditorToolDTO
    | CreateTransferCallToolDTO
    | CreateSipRequestToolDTO
    | CreateVoicemailToolDTO
  )[]
  toolIds?: string[]
  toolRefs?: ToolRef[]
  knowledgeBase?: CreateCustomKnowledgeBaseDTO
  model:
    | 'grok-beta'
    | 'grok-2'
    | 'grok-3'
    | 'grok-4-fast-reasoning'
    | 'grok-4-fast-non-reasoning'
    | 'grok-4.20-0309-reasoning'
    | 'grok-4.20-0309-non-reasoning'
    | 'grok-4.3'
    | 'grok-voice-3.0'
  provider: 'xai'
  temperature?: number
  maxTokens?: number
  emotionRecognitionEnabled?: boolean
  numFastTurns?: number
}
type WorkflowOpenAIModel = {
  messages?: OpenAIMessage[]
  provider: 'openai'
  model:
    | 'gpt-6.1-terra'
    | 'gpt-6-luna'
    | 'gpt-5.6-sol'
    | 'gpt-5.6-terra'
    | 'gpt-5.6-luna'
    | 'gpt-5.5'
    | 'chat-latest'
    | 'gpt-5.4'
    | 'gpt-5.4-mini'
    | 'gpt-5.4-nano'
    | 'gpt-5.2'
    | 'gpt-5.2-chat-latest'
    | 'gpt-5.1'
    | 'gpt-5.1-chat-latest'
    | 'gpt-5'
    | 'gpt-5-chat-latest'
    | 'gpt-5-mini'
    | 'gpt-5-nano'
    | 'gpt-4.1-2025-04-14'
    | 'gpt-4.1-mini-2025-04-14'
    | 'gpt-4.1-nano-2025-04-14'
    | 'gpt-4.1'
    | 'gpt-4.1-mini'
    | 'gpt-4.1-nano'
    | 'chatgpt-4o-latest'
    | 'o3'
    | 'o3-mini'
    | 'o4-mini'
    | 'o1-mini'
    | 'o1-mini-2024-09-12'
    | 'gpt-4o-mini-2024-07-18'
    | 'gpt-4o-mini'
    | 'gpt-4o'
    | 'gpt-4o-2024-05-13'
    | 'gpt-4o-2024-08-06'
    | 'gpt-4o-2024-11-20'
    | 'gpt-4-turbo'
    | 'gpt-4-turbo-2024-04-09'
    | 'gpt-4-turbo-preview'
    | 'gpt-4-0125-preview'
    | 'gpt-4-1106-preview'
    | 'gpt-4'
    | 'gpt-4-0613'
    | 'gpt-3.5-turbo'
    | 'gpt-3.5-turbo-0125'
    | 'gpt-3.5-turbo-1106'
    | 'gpt-3.5-turbo-16k'
    | 'gpt-3.5-turbo-0613'
    | 'gpt-5.6-luna:westus3'
    | 'gpt-5.6-terra:westus3'
    | 'gpt-5.6-sol:westus3'
    | 'gpt-5.4:eastus2'
    | 'gpt-5.4:swedencentral'
    | 'gpt-5.4-mini:eastus2'
    | 'gpt-5.4-mini:swedencentral'
    | 'gpt-5.4-nano:eastus2'
    | 'gpt-5.4-nano:swedencentral'
    | 'gpt-5.2:eastus2'
    | 'gpt-5.2:swedencentral'
    | 'gpt-5.1:eastus2'
    | 'gpt-5.1:swedencentral'
    | 'gpt-5:eastus2'
    | 'gpt-5:swedencentral'
    | 'gpt-5:canadaeast'
    | 'gpt-5:eastus'
    | 'gpt-5:westeurope'
    | 'gpt-5:germanywestcentral'
    | 'gpt-5:polandcentral'
    | 'gpt-5:spaincentral'
    | 'gpt-5-mini:eastus2'
    | 'gpt-5-mini:swedencentral'
    | 'gpt-5-mini:westeurope'
    | 'gpt-5-mini:germanywestcentral'
    | 'gpt-5-mini:polandcentral'
    | 'gpt-5-mini:spaincentral'
    | 'gpt-5-nano:eastus2'
    | 'gpt-5-nano:swedencentral'
    | 'gpt-4.1-2025-04-14:westus'
    | 'gpt-4.1-2025-04-14:eastus2'
    | 'gpt-4.1-2025-04-14:eastus'
    | 'gpt-4.1-2025-04-14:westus3'
    | 'gpt-4.1-2025-04-14:northcentralus'
    | 'gpt-4.1-2025-04-14:southcentralus'
    | 'gpt-4.1-2025-04-14:westeurope'
    | 'gpt-4.1-2025-04-14:germanywestcentral'
    | 'gpt-4.1-2025-04-14:polandcentral'
    | 'gpt-4.1-2025-04-14:spaincentral'
    | 'gpt-4.1-mini-2025-04-14:westus'
    | 'gpt-4.1-mini-2025-04-14:eastus2'
    | 'gpt-4.1-mini-2025-04-14:eastus'
    | 'gpt-4.1-mini-2025-04-14:westus3'
    | 'gpt-4.1-mini-2025-04-14:northcentralus'
    | 'gpt-4.1-mini-2025-04-14:southcentralus'
    | 'gpt-4.1-mini-2025-04-14:westeurope'
    | 'gpt-4.1-mini-2025-04-14:germanywestcentral'
    | 'gpt-4.1-mini-2025-04-14:polandcentral'
    | 'gpt-4.1-mini-2025-04-14:spaincentral'
    | 'gpt-4.1-nano-2025-04-14:westus'
    | 'gpt-4.1-nano-2025-04-14:eastus2'
    | 'gpt-4.1-nano-2025-04-14:westus3'
    | 'gpt-4.1-nano-2025-04-14:northcentralus'
    | 'gpt-4.1-nano-2025-04-14:southcentralus'
    | 'gpt-4o-2024-11-20:swedencentral'
    | 'gpt-4o-2024-11-20:westus'
    | 'gpt-4o-2024-11-20:eastus2'
    | 'gpt-4o-2024-11-20:eastus'
    | 'gpt-4o-2024-11-20:westus3'
    | 'gpt-4o-2024-11-20:southcentralus'
    | 'gpt-4o-2024-11-20:westeurope'
    | 'gpt-4o-2024-11-20:germanywestcentral'
    | 'gpt-4o-2024-11-20:polandcentral'
    | 'gpt-4o-2024-11-20:spaincentral'
    | 'gpt-4o-2024-08-06:westus'
    | 'gpt-4o-2024-08-06:westus3'
    | 'gpt-4o-2024-08-06:eastus'
    | 'gpt-4o-2024-08-06:eastus2'
    | 'gpt-4o-2024-08-06:northcentralus'
    | 'gpt-4o-2024-08-06:southcentralus'
    | 'gpt-4o-mini-2024-07-18:westus'
    | 'gpt-4o-mini-2024-07-18:westus3'
    | 'gpt-4o-mini-2024-07-18:eastus'
    | 'gpt-4o-mini-2024-07-18:eastus2'
    | 'gpt-4o-mini-2024-07-18:northcentralus'
    | 'gpt-4o-mini-2024-07-18:southcentralus'
    | 'gpt-4o-2024-05-13:eastus2'
    | 'gpt-4o-2024-05-13:eastus'
    | 'gpt-4o-2024-05-13:northcentralus'
    | 'gpt-4o-2024-05-13:southcentralus'
    | 'gpt-4o-2024-05-13:westus3'
    | 'gpt-4o-2024-05-13:westus'
    | 'gpt-4-turbo-2024-04-09:eastus2'
    | 'gpt-4-0125-preview:eastus'
    | 'gpt-4-0125-preview:northcentralus'
    | 'gpt-4-0125-preview:southcentralus'
    | 'gpt-4-1106-preview:australiaeast'
    | 'gpt-4-1106-preview:canadaeast'
    | 'gpt-4-1106-preview:france'
    | 'gpt-4-1106-preview:india'
    | 'gpt-4-1106-preview:norway'
    | 'gpt-4-1106-preview:swedencentral'
    | 'gpt-4-1106-preview:uk'
    | 'gpt-4-1106-preview:westus'
    | 'gpt-4-1106-preview:westus3'
    | 'gpt-4-0613:canadaeast'
    | 'gpt-3.5-turbo-0125:canadaeast'
    | 'gpt-3.5-turbo-0125:northcentralus'
    | 'gpt-3.5-turbo-0125:southcentralus'
    | 'gpt-3.5-turbo-1106:canadaeast'
    | 'gpt-3.5-turbo-1106:westus'
    | 'gpt-4.1:australiaeast'
    | 'gpt-4o:australiaeast'
    | 'gpt-5.4-mini:australiaeast'
    | 'gpt-5.6-luna:australiaeast'
    | 'gpt-6-luna:australiaeast'
  reasoningEffort?: 'minimal' | 'none' | 'low' | 'medium' | 'high' | 'xhigh'
  temperature?: number
  maxTokens?: number
}
type WorkflowAnthropicModel = {
  messages?: OpenAIMessage[]
  provider: 'anthropic'
  model:
    | 'claude-3-opus-20240229'
    | 'claude-3-sonnet-20240229'
    | 'claude-3-haiku-20240307'
    | 'claude-3-5-sonnet-20240620'
    | 'claude-3-5-sonnet-20241022'
    | 'claude-3-5-haiku-20241022'
    | 'claude-3-7-sonnet-20250219'
    | 'claude-opus-4-20250514'
    | 'claude-opus-4-5-20251101'
    | 'claude-opus-4-6'
    | 'claude-sonnet-4-20250514'
    | 'claude-sonnet-4-5-20250929'
    | 'claude-sonnet-4-6'
    | 'claude-sonnet-5'
    | 'claude-haiku-4-5-20251001'
    | 'claude-haiku-5-5'
  thinking?: AnthropicThinkingConfig
  temperature?: number
  maxTokens?: number
}
type WorkflowAnthropicBedrockModel = {
  messages?: OpenAIMessage[]
  provider: 'anthropic-bedrock'
  model:
    | 'claude-3-opus-20240229'
    | 'claude-3-sonnet-20240229'
    | 'claude-3-haiku-20240307'
    | 'claude-3-5-sonnet-20240620'
    | 'claude-3-5-sonnet-20241022'
    | 'claude-3-5-haiku-20241022'
    | 'claude-3-7-sonnet-20250219'
    | 'claude-opus-4-20250514'
    | 'claude-opus-4-5-20251101'
    | 'claude-opus-4-6'
    | 'claude-sonnet-4-20250514'
    | 'claude-sonnet-4-5-20250929'
    | 'claude-sonnet-4-6'
    | 'claude-haiku-4-5-20251001'
    | 'claude-haiku-5-5'
    | 'global.anthropic.claude-sonnet-4-6'
    | 'global.anthropic.claude-haiku-4-5-20251001-v1:0'
  thinking?: AnthropicThinkingConfig
  temperature?: number
  maxTokens?: number
}
type WorkflowGoogleModel = {
  messages?: OpenAIMessage[]
  provider: 'google'
  model:
    | 'gemini-3.8-flash'
    | 'gemini-3.5-flash'
    | 'gemini-3.1-flash-lite'
    | 'gemini-3-flash-preview'
    | 'gemini-2.5-pro'
    | 'gemini-2.5-flash'
    | 'gemini-2.5-flash-lite'
    | 'gemini-2.0-flash-thinking-exp'
    | 'gemini-2.0-pro-exp-02-05'
    | 'gemini-2.0-flash'
    | 'gemini-2.0-flash-lite'
    | 'gemini-2.0-flash-exp'
    | 'gemini-2.0-flash-realtime-exp'
    | 'gemini-1.5-flash'
    | 'gemini-1.5-flash-002'
    | 'gemini-1.5-pro'
    | 'gemini-1.5-pro-002'
    | 'gemini-1.0-pro'
  temperature?: number
  maxTokens?: number
}
type WorkflowCustomModel = {
  messages?: OpenAIMessage[]
  provider: 'custom-llm'
  metadataSendMode?: 'off' | 'variable' | 'destructured'
  url: string
  headers?: { [key: string]: unknown }
  timeoutSeconds?: number
  model: string
  temperature?: number
  maxTokens?: number
}
type ExactReplacement = { type: 'exact'; replaceAllEnabled?: boolean; key: string; value: string }
type RegexOption = { type: 'ignore-case' | 'whole-word' | 'multi-line'; enabled: boolean }
type RegexReplacement = { type: 'regex'; regex: string; options?: RegexOption[]; value: string }
type FormatPlan = {
  enabled?: boolean
  numberToDigitsCutoff?: number
  replacements?: (ExactReplacement | RegexReplacement)[]
  formattersEnabled?:
    | 'markdown'
    | 'asterisk'
    | 'quote'
    | 'dash'
    | 'newline'
    | 'colon'
    | 'acronym'
    | 'dollarAmount'
    | 'email'
    | 'date'
    | 'time'
    | 'distance'
    | 'unit'
    | 'percentage'
    | 'phoneNumber'
    | 'number'
    | 'stripAsterisk'
}
type ChunkPlan = {
  enabled?: boolean
  minCharacters?: number
  punctuationBoundaries?:
    | '。'
    | '，'
    | '.'
    | '!'
    | '?'
    | ';'
    | ')'
    | '،'
    | '۔'
    | '।'
    | '॥'
    | '|'
    | '||'
    | ','
    | ':'
  formatPlan?: FormatPlan
}
type FallbackAzureVoice = {
  cachingEnabled?: boolean
  provider: 'azure'
  voiceId: 'andrew' | 'brian' | 'emma' | string
  speed?: number
  chunkPlan?: ChunkPlan
}
type CartesiaExperimentalControls = {
  speed?: 'slowest' | 'slow' | 'normal' | 'fast' | 'fastest' | number
  emotion?:
    | 'anger:lowest'
    | 'anger:low'
    | 'anger:high'
    | 'anger:highest'
    | 'positivity:lowest'
    | 'positivity:low'
    | 'positivity:high'
    | 'positivity:highest'
    | 'surprise:lowest'
    | 'surprise:low'
    | 'surprise:high'
    | 'surprise:highest'
    | 'sadness:lowest'
    | 'sadness:low'
    | 'sadness:high'
    | 'sadness:highest'
    | 'curiosity:lowest'
    | 'curiosity:low'
    | 'curiosity:high'
    | 'curiosity:highest'
}
type CartesiaGenerationConfigExperimental = { accentLocalization?: number }
type CartesiaGenerationConfig = {
  speed?: number
  volume?: number
  experimental?: CartesiaGenerationConfigExperimental
}
type FallbackCartesiaVoice = {
  cachingEnabled?: boolean
  provider: 'cartesia'
  voiceId: string
  model?:
    | 'sonic-3.5'
    | 'sonic-3.5-2026-05-04'
    | 'sonic-3.6'
    | 'sonic-3.6-2026-08-27'
    | 'sonic-3'
    | 'sonic-3-2026-01-12'
    | 'sonic-3-2025-10-27'
    | 'sonic-2'
    | 'sonic-2-2025-06-11'
    | 'sonic-english'
    | 'sonic-multilingual'
    | 'sonic-preview'
    | 'sonic'
  language?:
    | 'ar'
    | 'bg'
    | 'bn'
    | 'cs'
    | 'da'
    | 'de'
    | 'el'
    | 'en'
    | 'es'
    | 'fi'
    | 'fr'
    | 'gu'
    | 'he'
    | 'hi'
    | 'hr'
    | 'hu'
    | 'id'
    | 'it'
    | 'ja'
    | 'ka'
    | 'kn'
    | 'ko'
    | 'ml'
    | 'mr'
    | 'ms'
    | 'nl'
    | 'no'
    | 'or'
    | 'pa'
    | 'pl'
    | 'pt'
    | 'ro'
    | 'ru'
    | 'sk'
    | 'sv'
    | 'ta'
    | 'te'
    | 'th'
    | 'tl'
    | 'tr'
    | 'uk'
    | 'ur'
    | 'vi'
    | 'zh'
    | 'bg-BG'
    | 'bn-IN'
    | 'cs-CZ'
    | 'da-DK'
    | 'de-DE'
    | 'el-GR'
    | 'en-AU'
    | 'en-CA'
    | 'en-GB'
    | 'en-IE'
    | 'en-IN'
    | 'en-NZ'
    | 'en-SG'
    | 'en-US'
    | 'en-ZA'
    | 'es-ES'
    | 'es-MX'
    | 'es-US'
    | 'fi-FI'
    | 'fr-CA'
    | 'fr-FR'
    | 'gu-IN'
    | 'he-IL'
    | 'hi-IN'
    | 'hr-HR'
    | 'hu-HU'
    | 'id-ID'
    | 'it-IT'
    | 'ja-JP'
    | 'ka-GE'
    | 'kn-IN'
    | 'ko-KR'
    | 'ml-IN'
    | 'mr-IN'
    | 'ms-MY'
    | 'nl-BE'
    | 'nl-NL'
    | 'no-NO'
    | 'or-IN'
    | 'pa-IN'
    | 'pl-PL'
    | 'pt-BR'
    | 'pt-PT'
    | 'ro-RO'
    | 'ru-RU'
    | 'sk-SK'
    | 'sv-SE'
    | 'ta-IN'
    | 'te-IN'
    | 'th-TH'
    | 'tl-PH'
    | 'tr-TR'
    | 'uk-UA'
    | 'ur-IN'
    | 'vi-VN'
    | 'zh-CN'
  experimentalControls?: CartesiaExperimentalControls
  generationConfig?: CartesiaGenerationConfig
  pronunciationDictId?: string
  chunkPlan?: ChunkPlan
}
type FallbackHumeVoice = {
  cachingEnabled?: boolean
  provider: 'hume'
  model?: 'octave' | 'octave2'
  voiceId: string
  isCustomHumeVoice?: boolean
  description?: string
  chunkPlan?: ChunkPlan
}
type FallbackCustomVoice = {
  cachingEnabled?: boolean
  provider: 'custom-voice'
  voiceId?: string
  server: Server
  chunkPlan?: ChunkPlan
}
type FallbackDeepgramVoice = {
  cachingEnabled?: boolean
  provider: 'deepgram'
  voiceId:
    | 'asteria'
    | 'luna'
    | 'stella'
    | 'athena'
    | 'hera'
    | 'orion'
    | 'arcas'
    | 'perseus'
    | 'angus'
    | 'orpheus'
    | 'helios'
    | 'zeus'
    | 'thalia'
    | 'andromeda'
    | 'helena'
    | 'apollo'
    | 'arcas'
    | 'aries'
    | 'amalthea'
    | 'asteria'
    | 'athena'
    | 'atlas'
    | 'aurora'
    | 'callista'
    | 'cora'
    | 'cordelia'
    | 'delia'
    | 'draco'
    | 'electra'
    | 'harmonia'
    | 'hera'
    | 'hermes'
    | 'hyperion'
    | 'iris'
    | 'janus'
    | 'juno'
    | 'jupiter'
    | 'luna'
    | 'mars'
    | 'minerva'
    | 'neptune'
    | 'odysseus'
    | 'ophelia'
    | 'orion'
    | 'orpheus'
    | 'pandora'
    | 'phoebe'
    | 'pluto'
    | 'saturn'
    | 'selene'
    | 'theia'
    | 'vesta'
    | 'zeus'
    | 'celeste'
    | 'estrella'
    | 'nestor'
    | 'sirio'
    | 'carina'
    | 'alvaro'
    | 'diana'
    | 'aquila'
    | 'selena'
    | 'javier'
    | 'viktoria'
    | 'kara'
    | 'fabian'
    | 'julius'
    | 'lara'
    | 'elara'
    | 'aurelia'
    | 'hannah'
    | 'kit'
    | 'alexis'
    | 'cliff'
    | 'sienna'
    | 'cole'
    | 'brooke'
    | 'colin'
    | 'gemma'
    | 'haley'
    | 'heather'
    | 'miles'
    | 'sean'
    | 'bree'
    | 'brittany'
    | 'bruce'
    | 'conor'
    | 'donovan'
    | 'drew'
    | 'elise'
    | 'jack'
    | 'kai'
    | 'kelsey'
    | 'maeve'
    | 'marcelo'
    | 'marcus'
    | 'meena'
    | 'meghan'
    | 'naveen'
    | 'paige'
    | 'priya'
    | 'rufus'
    | 'sharon'
    | 'tanner'
    | 'wade'
    | 'wes'
  model?: 'aura' | 'aura-2' | 'flux'
  mipOptOut?: boolean
  speed?: number
  expressivity?: number
  chunkPlan?: ChunkPlan
}
type ElevenLabsPronunciationDictionaryLocator = {
  pronunciationDictionaryId: string
  versionId?: string
}
type FallbackElevenLabsVoice = {
  cachingEnabled?: boolean
  provider: '11labs'
  voiceId:
    | 'burt'
    | 'marissa'
    | 'andrea'
    | 'sarah'
    | 'phillip'
    | 'steve'
    | 'joseph'
    | 'myra'
    | 'paula'
    | 'ryan'
    | 'drew'
    | 'paul'
    | 'mrb'
    | 'matilda'
    | 'mark'
    | string
  stability?: number
  similarityBoost?: number
  style?: number
  useSpeakerBoost?: boolean
  speed?: number
  optimizeStreamingLatency?: number
  enableSsmlParsing?: boolean
  autoMode?: boolean
  model?:
    | 'eleven_multilingual_v2'
    | 'eleven_turbo_v2'
    | 'eleven_turbo_v2_5'
    | 'eleven_flash_v2'
    | 'eleven_flash_v2_5'
    | 'eleven_monolingual_v1'
    | 'eleven_v3'
    | 'eleven_v4_turbo'
    | 'eleven_v3_conversational'
  language?: string
  pronunciationDictionaryLocators?: ElevenLabsPronunciationDictionaryLocator[]
  chunkPlan?: ChunkPlan
}
type VapiPronunciationDictionaryLocator = {
  pronunciationDictId: string
  versionId?: string
  provider?: 'cartesia' | '11labs'
}
type FallbackVapiVoice = {
  cachingEnabled?: boolean
  provider: 'vapi'
  voiceId: string
  version?: '1' | '2' | 'latest' | 1 | 2
  speed?: number
  language?:
    | 'en-US'
    | 'en-GB'
    | 'en-AU'
    | 'en-CA'
    | 'ja'
    | 'zh'
    | 'de'
    | 'hi'
    | 'fr-FR'
    | 'fr-CA'
    | 'ko'
    | 'pt-BR'
    | 'pt-PT'
    | 'it'
    | 'es-ES'
    | 'es-MX'
    | 'id'
    | 'nl'
    | 'tr'
    | 'fil'
    | 'pl'
    | 'sv'
    | 'bg'
    | 'ro'
    | 'ar-SA'
    | 'ar-AE'
    | 'cs'
    | 'el'
    | 'fi'
    | 'hr'
    | 'ms'
    | 'sk'
    | 'da'
    | 'ta'
    | 'uk'
    | 'ru'
    | 'hu'
    | 'no'
    | 'vi'
    | 'auto'
    | 'en'
    | 'ar'
    | 'ar-EG'
    | 'bn'
    | 'es'
    | 'fr'
    | 'gu'
    | 'he'
    | 'ka'
    | 'kn'
    | 'ml'
    | 'mr'
    | 'pa'
    | 'pt'
    | 'te'
    | 'th'
    | 'tl'
  pronunciationDictionary?: VapiPronunciationDictionaryLocator[]
  chunkPlan?: ChunkPlan
}
type FallbackLMNTVoice = {
  cachingEnabled?: boolean
  provider: 'lmnt'
  voiceId:
    | 'amy'
    | 'ansel'
    | 'autumn'
    | 'ava'
    | 'brandon'
    | 'caleb'
    | 'cassian'
    | 'chloe'
    | 'dalton'
    | 'daniel'
    | 'dustin'
    | 'elowen'
    | 'evander'
    | 'huxley'
    | 'james'
    | 'juniper'
    | 'kennedy'
    | 'lauren'
    | 'leah'
    | 'lily'
    | 'lucas'
    | 'magnus'
    | 'miles'
    | 'morgan'
    | 'natalie'
    | 'nathan'
    | 'noah'
    | 'nyssa'
    | 'oliver'
    | 'paige'
    | 'ryan'
    | 'sadie'
    | 'sophie'
    | 'stella'
    | 'terrence'
    | 'tyler'
    | 'vesper'
    | 'violet'
    | 'warrick'
    | 'zain'
    | 'zeke'
    | 'zoe'
    | string
  speed?: number
  language?:
    | 'aa'
    | 'ab'
    | 'ae'
    | 'af'
    | 'ak'
    | 'am'
    | 'an'
    | 'ar'
    | 'as'
    | 'av'
    | 'ay'
    | 'az'
    | 'ba'
    | 'be'
    | 'bg'
    | 'bh'
    | 'bi'
    | 'bm'
    | 'bn'
    | 'bo'
    | 'br'
    | 'bs'
    | 'ca'
    | 'ce'
    | 'ch'
    | 'co'
    | 'cr'
    | 'cs'
    | 'cu'
    | 'cv'
    | 'cy'
    | 'da'
    | 'de'
    | 'dv'
    | 'dz'
    | 'ee'
    | 'el'
    | 'en'
    | 'eo'
    | 'es'
    | 'et'
    | 'eu'
    | 'fa'
    | 'ff'
    | 'fi'
    | 'fj'
    | 'fo'
    | 'fr'
    | 'fy'
    | 'ga'
    | 'gd'
    | 'gl'
    | 'gn'
    | 'gu'
    | 'gv'
    | 'ha'
    | 'he'
    | 'hi'
    | 'ho'
    | 'hr'
    | 'ht'
    | 'hu'
    | 'hy'
    | 'hz'
    | 'ia'
    | 'id'
    | 'ie'
    | 'ig'
    | 'ii'
    | 'ik'
    | 'io'
    | 'is'
    | 'it'
    | 'iu'
    | 'ja'
    | 'jv'
    | 'ka'
    | 'kg'
    | 'ki'
    | 'kj'
    | 'kk'
    | 'kl'
    | 'km'
    | 'kn'
    | 'ko'
    | 'kr'
    | 'ks'
    | 'ku'
    | 'kv'
    | 'kw'
    | 'ky'
    | 'la'
    | 'lb'
    | 'lg'
    | 'li'
    | 'ln'
    | 'lo'
    | 'lt'
    | 'lu'
    | 'lv'
    | 'mg'
    | 'mh'
    | 'mi'
    | 'mk'
    | 'ml'
    | 'mn'
    | 'mr'
    | 'ms'
    | 'mt'
    | 'my'
    | 'na'
    | 'nb'
    | 'nd'
    | 'ne'
    | 'ng'
    | 'nl'
    | 'nn'
    | 'no'
    | 'nr'
    | 'nv'
    | 'ny'
    | 'oc'
    | 'oj'
    | 'om'
    | 'or'
    | 'os'
    | 'pa'
    | 'pi'
    | 'pl'
    | 'ps'
    | 'pt'
    | 'qu'
    | 'rm'
    | 'rn'
    | 'ro'
    | 'ru'
    | 'rw'
    | 'sa'
    | 'sc'
    | 'sd'
    | 'se'
    | 'sg'
    | 'si'
    | 'sk'
    | 'sl'
    | 'sm'
    | 'sn'
    | 'so'
    | 'sq'
    | 'sr'
    | 'ss'
    | 'st'
    | 'su'
    | 'sv'
    | 'sw'
    | 'ta'
    | 'te'
    | 'tg'
    | 'th'
    | 'ti'
    | 'tk'
    | 'tl'
    | 'tn'
    | 'to'
    | 'tr'
    | 'ts'
    | 'tt'
    | 'tw'
    | 'ty'
    | 'ug'
    | 'uk'
    | 'ur'
    | 'uz'
    | 've'
    | 'vi'
    | 'vo'
    | 'wa'
    | 'wo'
    | 'xh'
    | 'yi'
    | 'yue'
    | 'yo'
    | 'za'
    | 'zh'
    | 'zu'
    | 'auto'
  chunkPlan?: ChunkPlan
}
type FallbackOpenAIVoice = {
  cachingEnabled?: boolean
  provider: 'openai'
  voiceId:
    | 'alloy'
    | 'echo'
    | 'fable'
    | 'onyx'
    | 'nova'
    | 'shimmer'
    | 'marin'
    | 'cedar'
    | 'ash'
    | 'ballad'
    | 'beacon'
    | 'bossa'
    | 'brise'
    | 'cinder'
    | 'coral'
    | 'delta'
    | 'flitz'
    | 'gleam'
    | 'harema'
    | 'juni'
    | 'meridian'
    | 'nira'
    | 'noeul'
    | 'nuri'
    | 'quartz'
    | 'ripple'
    | 'sage'
    | 'shida'
    | 'sillage'
    | 'stone'
    | 'tempo'
    | 'verse'
    | 'vesper'
    | 'willow'
    | string
  model?: 'tts-1' | 'tts-1-hd' | 'gpt-4o-mini-tts'
  instructions?: string
  speed?: number
  chunkPlan?: ChunkPlan
}
type FallbackPlayHTVoice = {
  cachingEnabled?: boolean
  provider: 'playht'
  voiceId:
    | 'jennifer'
    | 'melissa'
    | 'will'
    | 'chris'
    | 'matt'
    | 'jack'
    | 'ruby'
    | 'davis'
    | 'donna'
    | 'michael'
    | string
  speed?: number
  temperature?: number
  emotion?:
    | 'female_happy'
    | 'female_sad'
    | 'female_angry'
    | 'female_fearful'
    | 'female_disgust'
    | 'female_surprised'
    | 'male_happy'
    | 'male_sad'
    | 'male_angry'
    | 'male_fearful'
    | 'male_disgust'
    | 'male_surprised'
  voiceGuidance?: number
  styleGuidance?: number
  textGuidance?: number
  model?: 'PlayHT2.0' | 'PlayHT2.0-turbo' | 'Play3.0-mini' | 'PlayDialog'
  language?:
    | 'afrikaans'
    | 'albanian'
    | 'amharic'
    | 'arabic'
    | 'bengali'
    | 'bulgarian'
    | 'catalan'
    | 'croatian'
    | 'czech'
    | 'danish'
    | 'dutch'
    | 'english'
    | 'french'
    | 'galician'
    | 'german'
    | 'greek'
    | 'hebrew'
    | 'hindi'
    | 'hungarian'
    | 'indonesian'
    | 'italian'
    | 'japanese'
    | 'korean'
    | 'malay'
    | 'mandarin'
    | 'polish'
    | 'portuguese'
    | 'russian'
    | 'serbian'
    | 'spanish'
    | 'swedish'
    | 'tagalog'
    | 'thai'
    | 'turkish'
    | 'ukrainian'
    | 'urdu'
    | 'xhosa'
  chunkPlan?: ChunkPlan
}
type FallbackWellSaidVoice = {
  cachingEnabled?: boolean
  provider: 'wellsaid'
  voiceId: string
  model?: 'caruso' | 'legacy'
  enableSsml?: boolean
  libraryIds?: string[]
  chunkPlan?: ChunkPlan
}
type FallbackRimeAIVoice = {
  cachingEnabled?: boolean
  provider: 'rime-ai'
  voiceId:
    | 'cove'
    | 'moon'
    | 'wildflower'
    | 'eva'
    | 'amber'
    | 'maya'
    | 'lagoon'
    | 'breeze'
    | 'helen'
    | 'joy'
    | 'marsh'
    | 'creek'
    | 'cedar'
    | 'alpine'
    | 'summit'
    | 'nicholas'
    | 'tyler'
    | 'colin'
    | 'hank'
    | 'thunder'
    | 'astra'
    | 'eucalyptus'
    | 'moraine'
    | 'peak'
    | 'tundra'
    | 'mesa_extra'
    | 'talon'
    | 'marlu'
    | 'glacier'
    | 'falcon'
    | 'luna'
    | 'celeste'
    | 'estelle'
    | 'andromeda'
    | 'esther'
    | 'lyra'
    | 'lintel'
    | 'oculus'
    | 'vespera'
    | 'transom'
    | 'bond'
    | 'arcade'
    | 'atrium'
    | 'cupola'
    | 'fern'
    | 'sirius'
    | 'orion'
    | 'masonry'
    | 'albion'
    | 'parapet'
    | 'clementine'
    | 'walnut'
    | 'eyre'
    | 'bancroft'
    | 'hesse'
    | 'beatty'
    | 'godfrey'
    | string
  model?: 'arcana' | 'coda' | 'mistv2' | 'mistv3' | 'mist'
  speed?: number
  pauseBetweenBrackets?: boolean
  phonemizeBetweenBrackets?: boolean
  reduceLatency?: boolean
  inlineSpeedAlpha?: string
  language?: 'en' | 'es' | 'de' | 'fr' | 'ar' | 'hi' | 'ja' | 'he' | 'pt' | 'ta' | 'si'
  chunkPlan?: ChunkPlan
}
type FallbackSmallestAIVoice = {
  cachingEnabled?: boolean
  provider: 'smallest-ai'
  voiceId:
    | 'emily'
    | 'jasmine'
    | 'arman'
    | 'james'
    | 'mithali'
    | 'aravind'
    | 'raj'
    | 'diya'
    | 'raman'
    | 'ananya'
    | 'isha'
    | 'william'
    | 'aarav'
    | 'monika'
    | 'niharika'
    | 'deepika'
    | 'raghav'
    | 'kajal'
    | 'radhika'
    | 'mansi'
    | 'nisha'
    | 'saurabh'
    | 'pooja'
    | 'saina'
    | 'sanya'
    | string
  model?: 'lightning'
  speed?: number
  chunkPlan?: ChunkPlan
}
type FallbackNeuphonicVoice = {
  cachingEnabled?: boolean
  provider: 'neuphonic'
  voiceId: string | string
  model?: 'neu_hq' | 'neu_fast'
  language: { [key: string]: unknown }
  speed?: number
  chunkPlan?: ChunkPlan
}
type FallbackSesameVoice = {
  cachingEnabled?: boolean
  provider: 'sesame'
  voiceId: string
  model: 'csm-1b'
  chunkPlan?: ChunkPlan
}
type FallbackInworldVoice = {
  cachingEnabled?: boolean
  provider: 'inworld'
  voiceId:
    | 'Alex'
    | 'Ashley'
    | 'Craig'
    | 'Deborah'
    | 'Dennis'
    | 'Edward'
    | 'Elizabeth'
    | 'Hades'
    | 'Julia'
    | 'Pixie'
    | 'Mark'
    | 'Olivia'
    | 'Priya'
    | 'Ronald'
    | 'Sarah'
    | 'Shaun'
    | 'Theodore'
    | 'Timothy'
    | 'Wendy'
    | 'Dominus'
    | 'Hana'
    | 'Clive'
    | 'Carter'
    | 'Blake'
    | 'Luna'
    | 'Yichen'
    | 'Xiaoyin'
    | 'Xinyi'
    | 'Jing'
    | 'Erik'
    | 'Katrien'
    | 'Lennart'
    | 'Lore'
    | 'Alain'
    | 'Hélène'
    | 'Mathieu'
    | 'Étienne'
    | 'Johanna'
    | 'Josef'
    | 'Gianni'
    | 'Orietta'
    | 'Asuka'
    | 'Satoshi'
    | 'Hyunwoo'
    | 'Minji'
    | 'Seojun'
    | 'Yoona'
    | 'Szymon'
    | 'Wojciech'
    | 'Heitor'
    | 'Maitê'
    | 'Diego'
    | 'Lupita'
    | 'Miguel'
    | 'Rafael'
    | 'Svetlana'
    | 'Elena'
    | 'Dmitry'
    | 'Nikolai'
    | 'Riya'
    | 'Manoj'
    | 'Yael'
    | 'Oren'
    | 'Nour'
    | 'Omar'
  model?: 'inworld-tts-1'
  languageCode?:
    | 'en'
    | 'zh'
    | 'ko'
    | 'nl'
    | 'fr'
    | 'es'
    | 'ja'
    | 'de'
    | 'it'
    | 'pl'
    | 'pt'
    | 'ru'
    | 'hi'
    | 'he'
    | 'ar'
  temperature?: number
  speakingRate?: number
  chunkPlan?: ChunkPlan
}
type FallbackXaiVoice = {
  cachingEnabled?: boolean
  provider: 'xai'
  voiceId: 'eve' | 'ara' | 'rex' | 'sal' | 'leo'
  language?:
    | 'auto'
    | 'en'
    | 'ar-EG'
    | 'ar-SA'
    | 'ar-AE'
    | 'bn'
    | 'zh'
    | 'fr'
    | 'de'
    | 'hi'
    | 'id'
    | 'it'
    | 'ja'
    | 'ko'
    | 'pt-BR'
    | 'pt-PT'
    | 'ru'
    | 'es-MX'
    | 'es-ES'
    | 'tr'
    | 'vi'
  speed?: number
  chunkPlan?: ChunkPlan
}
type FallbackMicrosoftVoice = {
  cachingEnabled?: boolean
  provider: 'microsoft'
  voiceId:
    | 'de-DE-Klaus:MAI-Voice-2'
    | 'de-DE-Mia:MAI-Voice-2'
    | 'en-AU-Lisa:MAI-Voice-2'
    | 'en-US-Ethan:MAI-Voice-2'
    | 'en-US-Grant:MAI-Voice-2'
    | 'en-US-Harper:MAI-Voice-2'
    | 'en-US-Iris:MAI-Voice-2'
    | 'en-US-Jasper:MAI-Voice-2'
    | 'en-US-Olivia:MAI-Voice-2'
    | 'es-ES-Marta:MAI-Voice-2'
    | 'es-MX-Alejo:MAI-Voice-2'
    | 'es-MX-Valeria:MAI-Voice-2'
    | 'fr-FR-Marc:MAI-Voice-2'
    | 'fr-FR-Soleil:MAI-Voice-2'
    | 'hi-IN-Arjun:MAI-Voice-2'
    | 'hi-IN-Dhruv:MAI-Voice-2'
    | 'hi-IN-Kavya:MAI-Voice-2'
    | 'hi-IN-Priya:MAI-Voice-2'
    | 'hu-HU-Bence:MAI-Voice-2'
    | 'hu-HU-Levente:MAI-Voice-2'
    | 'hu-HU-Lilla:MAI-Voice-2'
    | 'hu-HU-Réka:MAI-Voice-2'
    | 'it-IT-Luca:MAI-Voice-2'
    | 'it-IT-Rosa:MAI-Voice-2'
    | 'ko-KR-Hana:MAI-Voice-2'
    | 'ko-KR-Junho:MAI-Voice-2'
    | 'nl-NL-Fleur:MAI-Voice-2'
    | 'nl-NL-Sander:MAI-Voice-2'
    | 'pt-BR-Caio:MAI-Voice-2'
    | 'pt-BR-Luana:MAI-Voice-2'
    | 'pt-BR-Pedro:MAI-Voice-2'
    | 'pt-BR-Rafael:MAI-Voice-2'
    | 'pt-PT-Rui:MAI-Voice-2'
    | 'ro-RO-Andrei:MAI-Voice-2'
    | 'ro-RO-Elena:MAI-Voice-2'
    | 'ro-RO-Ioana:MAI-Voice-2'
    | 'ro-RO-Radu:MAI-Voice-2'
    | 'ru-RU-Lev:MAI-Voice-2'
    | 'ru-RU-Masha:MAI-Voice-2'
    | 'th-TH-Krit:MAI-Voice-2'
    | 'th-TH-Nattapong:MAI-Voice-2'
    | 'tr-TR-Aydin:MAI-Voice-2'
    | 'tr-TR-Elif:MAI-Voice-2'
    | 'zh-CN-Bo:MAI-Voice-2'
    | 'zh-CN-Lan:MAI-Voice-2'
    | 'zh-CN-Mei:MAI-Voice-2'
  style?:
    | 'adventurous'
    | 'angry'
    | 'caring'
    | 'cheerful'
    | 'confused'
    | 'curious'
    | 'determined'
    | 'disappointed'
    | 'disgusted'
    | 'embarrassed'
    | 'empathy'
    | 'encouraging'
    | 'excited'
    | 'fearful'
    | 'friendly'
    | 'happy'
    | 'hopeful'
    | 'jealous'
    | 'joyful'
    | 'nostalgic'
    | 'reflective'
    | 'regretful'
    | 'relieved'
    | 'sad'
    | 'serious'
    | 'shouting'
    | 'softvoice'
    | 'surprised'
    | 'whispering'
  styleDegree?: number
  role?:
    | 'Girl'
    | 'Boy'
    | 'YoungAdultFemale'
    | 'YoungAdultMale'
    | 'OlderAdultFemale'
    | 'OlderAdultMale'
    | 'SeniorFemale'
    | 'SeniorMale'
  speed?: number
  chunkPlan?: ChunkPlan
}
type FallbackPlan = {
  voices: (
    | FallbackAzureVoice
    | FallbackCartesiaVoice
    | FallbackHumeVoice
    | FallbackCustomVoice
    | FallbackDeepgramVoice
    | FallbackElevenLabsVoice
    | FallbackVapiVoice
    | FallbackLMNTVoice
    | FallbackOpenAIVoice
    | FallbackPlayHTVoice
    | FallbackWellSaidVoice
    | FallbackRimeAIVoice
    | FallbackSmallestAIVoice
    | FallbackNeuphonicVoice
    | FallbackSesameVoice
    | FallbackInworldVoice
    | FallbackXaiVoice
    | FallbackMicrosoftVoice
  )[]
}
type AzureVoice = {
  cachingEnabled?: boolean
  provider: 'azure'
  voiceId: 'andrew' | 'brian' | 'emma' | string
  chunkPlan?: ChunkPlan
  speed?: number
  fallbackPlan?: FallbackPlan
}
type CartesiaVoice = {
  cachingEnabled?: boolean
  provider: 'cartesia'
  voiceId: string
  model?:
    | 'sonic-3.5'
    | 'sonic-3.5-2026-05-04'
    | 'sonic-3.6'
    | 'sonic-3.6-2026-08-27'
    | 'sonic-3'
    | 'sonic-3-2026-01-12'
    | 'sonic-3-2025-10-27'
    | 'sonic-2'
    | 'sonic-2-2025-06-11'
    | 'sonic-english'
    | 'sonic-multilingual'
    | 'sonic-preview'
    | 'sonic'
  language?:
    | 'ar'
    | 'bg'
    | 'bn'
    | 'cs'
    | 'da'
    | 'de'
    | 'el'
    | 'en'
    | 'es'
    | 'fi'
    | 'fr'
    | 'gu'
    | 'he'
    | 'hi'
    | 'hr'
    | 'hu'
    | 'id'
    | 'it'
    | 'ja'
    | 'ka'
    | 'kn'
    | 'ko'
    | 'ml'
    | 'mr'
    | 'ms'
    | 'nl'
    | 'no'
    | 'or'
    | 'pa'
    | 'pl'
    | 'pt'
    | 'ro'
    | 'ru'
    | 'sk'
    | 'sv'
    | 'ta'
    | 'te'
    | 'th'
    | 'tl'
    | 'tr'
    | 'uk'
    | 'ur'
    | 'vi'
    | 'zh'
    | 'bg-BG'
    | 'bn-IN'
    | 'cs-CZ'
    | 'da-DK'
    | 'de-DE'
    | 'el-GR'
    | 'en-AU'
    | 'en-CA'
    | 'en-GB'
    | 'en-IE'
    | 'en-IN'
    | 'en-NZ'
    | 'en-SG'
    | 'en-US'
    | 'en-ZA'
    | 'es-ES'
    | 'es-MX'
    | 'es-US'
    | 'fi-FI'
    | 'fr-CA'
    | 'fr-FR'
    | 'gu-IN'
    | 'he-IL'
    | 'hi-IN'
    | 'hr-HR'
    | 'hu-HU'
    | 'id-ID'
    | 'it-IT'
    | 'ja-JP'
    | 'ka-GE'
    | 'kn-IN'
    | 'ko-KR'
    | 'ml-IN'
    | 'mr-IN'
    | 'ms-MY'
    | 'nl-BE'
    | 'nl-NL'
    | 'no-NO'
    | 'or-IN'
    | 'pa-IN'
    | 'pl-PL'
    | 'pt-BR'
    | 'pt-PT'
    | 'ro-RO'
    | 'ru-RU'
    | 'sk-SK'
    | 'sv-SE'
    | 'ta-IN'
    | 'te-IN'
    | 'th-TH'
    | 'tl-PH'
    | 'tr-TR'
    | 'uk-UA'
    | 'ur-IN'
    | 'vi-VN'
    | 'zh-CN'
  experimentalControls?: CartesiaExperimentalControls
  generationConfig?: CartesiaGenerationConfig
  pronunciationDictId?: string
  chunkPlan?: ChunkPlan
  fallbackPlan?: FallbackPlan
}
type CustomVoice = {
  cachingEnabled?: boolean
  provider: 'custom-voice'
  voiceId?: string
  chunkPlan?: ChunkPlan
  server: Server
  fallbackPlan?: FallbackPlan
}
type DeepgramVoice = {
  cachingEnabled?: boolean
  provider: 'deepgram'
  voiceId:
    | 'asteria'
    | 'luna'
    | 'stella'
    | 'athena'
    | 'hera'
    | 'orion'
    | 'arcas'
    | 'perseus'
    | 'angus'
    | 'orpheus'
    | 'helios'
    | 'zeus'
    | 'thalia'
    | 'andromeda'
    | 'helena'
    | 'apollo'
    | 'arcas'
    | 'aries'
    | 'amalthea'
    | 'asteria'
    | 'athena'
    | 'atlas'
    | 'aurora'
    | 'callista'
    | 'cora'
    | 'cordelia'
    | 'delia'
    | 'draco'
    | 'electra'
    | 'harmonia'
    | 'hera'
    | 'hermes'
    | 'hyperion'
    | 'iris'
    | 'janus'
    | 'juno'
    | 'jupiter'
    | 'luna'
    | 'mars'
    | 'minerva'
    | 'neptune'
    | 'odysseus'
    | 'ophelia'
    | 'orion'
    | 'orpheus'
    | 'pandora'
    | 'phoebe'
    | 'pluto'
    | 'saturn'
    | 'selene'
    | 'theia'
    | 'vesta'
    | 'zeus'
    | 'celeste'
    | 'estrella'
    | 'nestor'
    | 'sirio'
    | 'carina'
    | 'alvaro'
    | 'diana'
    | 'aquila'
    | 'selena'
    | 'javier'
    | 'viktoria'
    | 'kara'
    | 'fabian'
    | 'julius'
    | 'lara'
    | 'elara'
    | 'aurelia'
    | 'hannah'
    | 'kit'
    | 'alexis'
    | 'cliff'
    | 'sienna'
    | 'cole'
    | 'brooke'
    | 'colin'
    | 'gemma'
    | 'haley'
    | 'heather'
    | 'miles'
    | 'sean'
    | 'bree'
    | 'brittany'
    | 'bruce'
    | 'conor'
    | 'donovan'
    | 'drew'
    | 'elise'
    | 'jack'
    | 'kai'
    | 'kelsey'
    | 'maeve'
    | 'marcelo'
    | 'marcus'
    | 'meena'
    | 'meghan'
    | 'naveen'
    | 'paige'
    | 'priya'
    | 'rufus'
    | 'sharon'
    | 'tanner'
    | 'wade'
    | 'wes'
  model?: 'aura' | 'aura-2' | 'flux'
  mipOptOut?: boolean
  speed?: number
  expressivity?: number
  chunkPlan?: ChunkPlan
  fallbackPlan?: FallbackPlan
}
type ElevenLabsVoice = {
  cachingEnabled?: boolean
  provider: '11labs'
  voiceId:
    | 'burt'
    | 'marissa'
    | 'andrea'
    | 'sarah'
    | 'phillip'
    | 'steve'
    | 'joseph'
    | 'myra'
    | 'paula'
    | 'ryan'
    | 'drew'
    | 'paul'
    | 'mrb'
    | 'matilda'
    | 'mark'
    | string
  stability?: number
  similarityBoost?: number
  style?: number
  useSpeakerBoost?: boolean
  speed?: number
  optimizeStreamingLatency?: number
  enableSsmlParsing?: boolean
  autoMode?: boolean
  model?:
    | 'eleven_multilingual_v2'
    | 'eleven_turbo_v2'
    | 'eleven_turbo_v2_5'
    | 'eleven_flash_v2'
    | 'eleven_flash_v2_5'
    | 'eleven_monolingual_v1'
    | 'eleven_v3'
    | 'eleven_v4_turbo'
    | 'eleven_v3_conversational'
  language?: string
  chunkPlan?: ChunkPlan
  pronunciationDictionaryLocators?: ElevenLabsPronunciationDictionaryLocator[]
  fallbackPlan?: FallbackPlan
}
type HumeVoice = {
  cachingEnabled?: boolean
  provider: 'hume'
  model?: 'octave' | 'octave2'
  voiceId: string
  isCustomHumeVoice?: boolean
  chunkPlan?: ChunkPlan
  description?: string
  fallbackPlan?: FallbackPlan
}
type LMNTVoice = {
  cachingEnabled?: boolean
  provider: 'lmnt'
  voiceId:
    | 'amy'
    | 'ansel'
    | 'autumn'
    | 'ava'
    | 'brandon'
    | 'caleb'
    | 'cassian'
    | 'chloe'
    | 'dalton'
    | 'daniel'
    | 'dustin'
    | 'elowen'
    | 'evander'
    | 'huxley'
    | 'james'
    | 'juniper'
    | 'kennedy'
    | 'lauren'
    | 'leah'
    | 'lily'
    | 'lucas'
    | 'magnus'
    | 'miles'
    | 'morgan'
    | 'natalie'
    | 'nathan'
    | 'noah'
    | 'nyssa'
    | 'oliver'
    | 'paige'
    | 'ryan'
    | 'sadie'
    | 'sophie'
    | 'stella'
    | 'terrence'
    | 'tyler'
    | 'vesper'
    | 'violet'
    | 'warrick'
    | 'zain'
    | 'zeke'
    | 'zoe'
    | string
  speed?: number
  language?:
    | 'aa'
    | 'ab'
    | 'ae'
    | 'af'
    | 'ak'
    | 'am'
    | 'an'
    | 'ar'
    | 'as'
    | 'av'
    | 'ay'
    | 'az'
    | 'ba'
    | 'be'
    | 'bg'
    | 'bh'
    | 'bi'
    | 'bm'
    | 'bn'
    | 'bo'
    | 'br'
    | 'bs'
    | 'ca'
    | 'ce'
    | 'ch'
    | 'co'
    | 'cr'
    | 'cs'
    | 'cu'
    | 'cv'
    | 'cy'
    | 'da'
    | 'de'
    | 'dv'
    | 'dz'
    | 'ee'
    | 'el'
    | 'en'
    | 'eo'
    | 'es'
    | 'et'
    | 'eu'
    | 'fa'
    | 'ff'
    | 'fi'
    | 'fj'
    | 'fo'
    | 'fr'
    | 'fy'
    | 'ga'
    | 'gd'
    | 'gl'
    | 'gn'
    | 'gu'
    | 'gv'
    | 'ha'
    | 'he'
    | 'hi'
    | 'ho'
    | 'hr'
    | 'ht'
    | 'hu'
    | 'hy'
    | 'hz'
    | 'ia'
    | 'id'
    | 'ie'
    | 'ig'
    | 'ii'
    | 'ik'
    | 'io'
    | 'is'
    | 'it'
    | 'iu'
    | 'ja'
    | 'jv'
    | 'ka'
    | 'kg'
    | 'ki'
    | 'kj'
    | 'kk'
    | 'kl'
    | 'km'
    | 'kn'
    | 'ko'
    | 'kr'
    | 'ks'
    | 'ku'
    | 'kv'
    | 'kw'
    | 'ky'
    | 'la'
    | 'lb'
    | 'lg'
    | 'li'
    | 'ln'
    | 'lo'
    | 'lt'
    | 'lu'
    | 'lv'
    | 'mg'
    | 'mh'
    | 'mi'
    | 'mk'
    | 'ml'
    | 'mn'
    | 'mr'
    | 'ms'
    | 'mt'
    | 'my'
    | 'na'
    | 'nb'
    | 'nd'
    | 'ne'
    | 'ng'
    | 'nl'
    | 'nn'
    | 'no'
    | 'nr'
    | 'nv'
    | 'ny'
    | 'oc'
    | 'oj'
    | 'om'
    | 'or'
    | 'os'
    | 'pa'
    | 'pi'
    | 'pl'
    | 'ps'
    | 'pt'
    | 'qu'
    | 'rm'
    | 'rn'
    | 'ro'
    | 'ru'
    | 'rw'
    | 'sa'
    | 'sc'
    | 'sd'
    | 'se'
    | 'sg'
    | 'si'
    | 'sk'
    | 'sl'
    | 'sm'
    | 'sn'
    | 'so'
    | 'sq'
    | 'sr'
    | 'ss'
    | 'st'
    | 'su'
    | 'sv'
    | 'sw'
    | 'ta'
    | 'te'
    | 'tg'
    | 'th'
    | 'ti'
    | 'tk'
    | 'tl'
    | 'tn'
    | 'to'
    | 'tr'
    | 'ts'
    | 'tt'
    | 'tw'
    | 'ty'
    | 'ug'
    | 'uk'
    | 'ur'
    | 'uz'
    | 've'
    | 'vi'
    | 'vo'
    | 'wa'
    | 'wo'
    | 'xh'
    | 'yi'
    | 'yue'
    | 'yo'
    | 'za'
    | 'zh'
    | 'zu'
    | 'auto'
  chunkPlan?: ChunkPlan
  fallbackPlan?: FallbackPlan
}
type NeuphonicVoice = {
  cachingEnabled?: boolean
  provider: 'neuphonic'
  voiceId: string | string
  model?: 'neu_hq' | 'neu_fast'
  language: { [key: string]: unknown }
  speed?: number
  chunkPlan?: ChunkPlan
  fallbackPlan?: FallbackPlan
}
type OpenAIVoice = {
  cachingEnabled?: boolean
  provider: 'openai'
  voiceId:
    | 'alloy'
    | 'echo'
    | 'fable'
    | 'onyx'
    | 'nova'
    | 'shimmer'
    | 'marin'
    | 'cedar'
    | 'ash'
    | 'ballad'
    | 'beacon'
    | 'bossa'
    | 'brise'
    | 'cinder'
    | 'coral'
    | 'delta'
    | 'flitz'
    | 'gleam'
    | 'harema'
    | 'juni'
    | 'meridian'
    | 'nira'
    | 'noeul'
    | 'nuri'
    | 'quartz'
    | 'ripple'
    | 'sage'
    | 'shida'
    | 'sillage'
    | 'stone'
    | 'tempo'
    | 'verse'
    | 'vesper'
    | 'willow'
    | string
  model?: 'tts-1' | 'tts-1-hd' | 'gpt-4o-mini-tts'
  instructions?: string
  speed?: number
  chunkPlan?: ChunkPlan
  fallbackPlan?: FallbackPlan
}
type PlayHTVoice = {
  cachingEnabled?: boolean
  provider: 'playht'
  voiceId:
    | 'jennifer'
    | 'melissa'
    | 'will'
    | 'chris'
    | 'matt'
    | 'jack'
    | 'ruby'
    | 'davis'
    | 'donna'
    | 'michael'
    | string
  speed?: number
  temperature?: number
  emotion?:
    | 'female_happy'
    | 'female_sad'
    | 'female_angry'
    | 'female_fearful'
    | 'female_disgust'
    | 'female_surprised'
    | 'male_happy'
    | 'male_sad'
    | 'male_angry'
    | 'male_fearful'
    | 'male_disgust'
    | 'male_surprised'
  voiceGuidance?: number
  styleGuidance?: number
  textGuidance?: number
  model?: 'PlayHT2.0' | 'PlayHT2.0-turbo' | 'Play3.0-mini' | 'PlayDialog'
  language?:
    | 'afrikaans'
    | 'albanian'
    | 'amharic'
    | 'arabic'
    | 'bengali'
    | 'bulgarian'
    | 'catalan'
    | 'croatian'
    | 'czech'
    | 'danish'
    | 'dutch'
    | 'english'
    | 'french'
    | 'galician'
    | 'german'
    | 'greek'
    | 'hebrew'
    | 'hindi'
    | 'hungarian'
    | 'indonesian'
    | 'italian'
    | 'japanese'
    | 'korean'
    | 'malay'
    | 'mandarin'
    | 'polish'
    | 'portuguese'
    | 'russian'
    | 'serbian'
    | 'spanish'
    | 'swedish'
    | 'tagalog'
    | 'thai'
    | 'turkish'
    | 'ukrainian'
    | 'urdu'
    | 'xhosa'
  chunkPlan?: ChunkPlan
  fallbackPlan?: FallbackPlan
}
type WellSaidVoice = {
  cachingEnabled?: boolean
  provider: 'wellsaid'
  voiceId: string
  model?: 'caruso' | 'legacy'
  enableSsml?: boolean
  libraryIds?: string[]
  chunkPlan?: ChunkPlan
  fallbackPlan?: FallbackPlan
}
type RimeAIVoice = {
  cachingEnabled?: boolean
  provider: 'rime-ai'
  voiceId:
    | 'cove'
    | 'moon'
    | 'wildflower'
    | 'eva'
    | 'amber'
    | 'maya'
    | 'lagoon'
    | 'breeze'
    | 'helen'
    | 'joy'
    | 'marsh'
    | 'creek'
    | 'cedar'
    | 'alpine'
    | 'summit'
    | 'nicholas'
    | 'tyler'
    | 'colin'
    | 'hank'
    | 'thunder'
    | 'astra'
    | 'eucalyptus'
    | 'moraine'
    | 'peak'
    | 'tundra'
    | 'mesa_extra'
    | 'talon'
    | 'marlu'
    | 'glacier'
    | 'falcon'
    | 'luna'
    | 'celeste'
    | 'estelle'
    | 'andromeda'
    | 'esther'
    | 'lyra'
    | 'lintel'
    | 'oculus'
    | 'vespera'
    | 'transom'
    | 'bond'
    | 'arcade'
    | 'atrium'
    | 'cupola'
    | 'fern'
    | 'sirius'
    | 'orion'
    | 'masonry'
    | 'albion'
    | 'parapet'
    | 'clementine'
    | 'walnut'
    | 'eyre'
    | 'bancroft'
    | 'hesse'
    | 'beatty'
    | 'godfrey'
    | string
  model?: 'arcana' | 'coda' | 'mistv2' | 'mistv3' | 'mist'
  speed?: number
  pauseBetweenBrackets?: boolean
  phonemizeBetweenBrackets?: boolean
  reduceLatency?: boolean
  inlineSpeedAlpha?: string
  language?: 'en' | 'es' | 'de' | 'fr' | 'ar' | 'hi' | 'ja' | 'he' | 'pt' | 'ta' | 'si'
  chunkPlan?: ChunkPlan
  fallbackPlan?: FallbackPlan
}
type SmallestAIVoice = {
  cachingEnabled?: boolean
  provider: 'smallest-ai'
  voiceId:
    | 'emily'
    | 'jasmine'
    | 'arman'
    | 'james'
    | 'mithali'
    | 'aravind'
    | 'raj'
    | 'diya'
    | 'raman'
    | 'ananya'
    | 'isha'
    | 'william'
    | 'aarav'
    | 'monika'
    | 'niharika'
    | 'deepika'
    | 'raghav'
    | 'kajal'
    | 'radhika'
    | 'mansi'
    | 'nisha'
    | 'saurabh'
    | 'pooja'
    | 'saina'
    | 'sanya'
    | string
  model?: 'lightning'
  speed?: number
  chunkPlan?: ChunkPlan
  fallbackPlan?: FallbackPlan
}
type VapiVoice = {
  cachingEnabled?: boolean
  provider: 'vapi'
  voiceId: string
  version?: '1' | '2' | 'latest' | 1 | 2
  speed?: number
  language?:
    | 'en-US'
    | 'en-GB'
    | 'en-AU'
    | 'en-CA'
    | 'ja'
    | 'zh'
    | 'de'
    | 'hi'
    | 'fr-FR'
    | 'fr-CA'
    | 'ko'
    | 'pt-BR'
    | 'pt-PT'
    | 'it'
    | 'es-ES'
    | 'es-MX'
    | 'id'
    | 'nl'
    | 'tr'
    | 'fil'
    | 'pl'
    | 'sv'
    | 'bg'
    | 'ro'
    | 'ar-SA'
    | 'ar-AE'
    | 'cs'
    | 'el'
    | 'fi'
    | 'hr'
    | 'ms'
    | 'sk'
    | 'da'
    | 'ta'
    | 'uk'
    | 'ru'
    | 'hu'
    | 'no'
    | 'vi'
    | 'auto'
    | 'en'
    | 'ar'
    | 'ar-EG'
    | 'bn'
    | 'es'
    | 'fr'
    | 'gu'
    | 'he'
    | 'ka'
    | 'kn'
    | 'ml'
    | 'mr'
    | 'pa'
    | 'pt'
    | 'te'
    | 'th'
    | 'tl'
  pronunciationDictionary?: VapiPronunciationDictionaryLocator[]
  chunkPlan?: ChunkPlan
}
type SesameVoice = {
  cachingEnabled?: boolean
  provider: 'sesame'
  voiceId: string
  model: 'csm-1b'
  chunkPlan?: ChunkPlan
  fallbackPlan?: FallbackPlan
}
type InworldVoice = {
  cachingEnabled?: boolean
  provider: 'inworld'
  voiceId:
    | 'Alex'
    | 'Ashley'
    | 'Craig'
    | 'Deborah'
    | 'Dennis'
    | 'Edward'
    | 'Elizabeth'
    | 'Hades'
    | 'Julia'
    | 'Pixie'
    | 'Mark'
    | 'Olivia'
    | 'Priya'
    | 'Ronald'
    | 'Sarah'
    | 'Shaun'
    | 'Theodore'
    | 'Timothy'
    | 'Wendy'
    | 'Dominus'
    | 'Hana'
    | 'Clive'
    | 'Carter'
    | 'Blake'
    | 'Luna'
    | 'Yichen'
    | 'Xiaoyin'
    | 'Xinyi'
    | 'Jing'
    | 'Erik'
    | 'Katrien'
    | 'Lennart'
    | 'Lore'
    | 'Alain'
    | 'Hélène'
    | 'Mathieu'
    | 'Étienne'
    | 'Johanna'
    | 'Josef'
    | 'Gianni'
    | 'Orietta'
    | 'Asuka'
    | 'Satoshi'
    | 'Hyunwoo'
    | 'Minji'
    | 'Seojun'
    | 'Yoona'
    | 'Szymon'
    | 'Wojciech'
    | 'Heitor'
    | 'Maitê'
    | 'Diego'
    | 'Lupita'
    | 'Miguel'
    | 'Rafael'
    | 'Svetlana'
    | 'Elena'
    | 'Dmitry'
    | 'Nikolai'
    | 'Riya'
    | 'Manoj'
    | 'Yael'
    | 'Oren'
    | 'Nour'
    | 'Omar'
  model?: 'inworld-tts-1'
  languageCode?:
    | 'en'
    | 'zh'
    | 'ko'
    | 'nl'
    | 'fr'
    | 'es'
    | 'ja'
    | 'de'
    | 'it'
    | 'pl'
    | 'pt'
    | 'ru'
    | 'hi'
    | 'he'
    | 'ar'
  temperature?: number
  speakingRate?: number
  chunkPlan?: ChunkPlan
  fallbackPlan?: FallbackPlan
}
type MinimaxVoice = {
  cachingEnabled?: boolean
  provider: 'minimax'
  voiceId: string
  model?: 'speech-02-hd' | 'speech-02-turbo' | 'speech-2.5-turbo-preview'
  emotion?: string
  subtitleType?: 'word' | 'sentence'
  pitch?: number
  speed?: number
  volume?: number
  region?: 'worldwide' | 'china'
  languageBoost?:
    | 'Chinese'
    | 'Chinese,Yue'
    | 'English'
    | 'Arabic'
    | 'Russian'
    | 'Spanish'
    | 'French'
    | 'Portuguese'
    | 'German'
    | 'Turkish'
    | 'Dutch'
    | 'Ukrainian'
    | 'Vietnamese'
    | 'Indonesian'
    | 'Japanese'
    | 'Italian'
    | 'Korean'
    | 'Thai'
    | 'Polish'
    | 'Romanian'
    | 'Greek'
    | 'Czech'
    | 'Finnish'
    | 'Hindi'
    | 'Bulgarian'
    | 'Danish'
    | 'Hebrew'
    | 'Malay'
    | 'Persian'
    | 'Slovak'
    | 'Swedish'
    | 'Croatian'
    | 'Filipino'
    | 'Hungarian'
    | 'Norwegian'
    | 'Slovenian'
    | 'Catalan'
    | 'Nynorsk'
    | 'Tamil'
    | 'Afrikaans'
    | 'auto'
  textNormalizationEnabled?: boolean
  chunkPlan?: ChunkPlan
  fallbackPlan?: FallbackPlan
}
type XaiVoice = {
  cachingEnabled?: boolean
  provider: 'xai'
  voiceId: 'eve' | 'ara' | 'rex' | 'sal' | 'leo'
  language?:
    | 'auto'
    | 'en'
    | 'ar-EG'
    | 'ar-SA'
    | 'ar-AE'
    | 'bn'
    | 'zh'
    | 'fr'
    | 'de'
    | 'hi'
    | 'id'
    | 'it'
    | 'ja'
    | 'ko'
    | 'pt-BR'
    | 'pt-PT'
    | 'ru'
    | 'es-MX'
    | 'es-ES'
    | 'tr'
    | 'vi'
  speed?: number
  chunkPlan?: ChunkPlan
  fallbackPlan?: FallbackPlan
}
type MicrosoftVoice = {
  cachingEnabled?: boolean
  provider: 'microsoft'
  voiceId:
    | 'de-DE-Klaus:MAI-Voice-2'
    | 'de-DE-Mia:MAI-Voice-2'
    | 'en-AU-Lisa:MAI-Voice-2'
    | 'en-US-Ethan:MAI-Voice-2'
    | 'en-US-Grant:MAI-Voice-2'
    | 'en-US-Harper:MAI-Voice-2'
    | 'en-US-Iris:MAI-Voice-2'
    | 'en-US-Jasper:MAI-Voice-2'
    | 'en-US-Olivia:MAI-Voice-2'
    | 'es-ES-Marta:MAI-Voice-2'
    | 'es-MX-Alejo:MAI-Voice-2'
    | 'es-MX-Valeria:MAI-Voice-2'
    | 'fr-FR-Marc:MAI-Voice-2'
    | 'fr-FR-Soleil:MAI-Voice-2'
    | 'hi-IN-Arjun:MAI-Voice-2'
    | 'hi-IN-Dhruv:MAI-Voice-2'
    | 'hi-IN-Kavya:MAI-Voice-2'
    | 'hi-IN-Priya:MAI-Voice-2'
    | 'hu-HU-Bence:MAI-Voice-2'
    | 'hu-HU-Levente:MAI-Voice-2'
    | 'hu-HU-Lilla:MAI-Voice-2'
    | 'hu-HU-Réka:MAI-Voice-2'
    | 'it-IT-Luca:MAI-Voice-2'
    | 'it-IT-Rosa:MAI-Voice-2'
    | 'ko-KR-Hana:MAI-Voice-2'
    | 'ko-KR-Junho:MAI-Voice-2'
    | 'nl-NL-Fleur:MAI-Voice-2'
    | 'nl-NL-Sander:MAI-Voice-2'
    | 'pt-BR-Caio:MAI-Voice-2'
    | 'pt-BR-Luana:MAI-Voice-2'
    | 'pt-BR-Pedro:MAI-Voice-2'
    | 'pt-BR-Rafael:MAI-Voice-2'
    | 'pt-PT-Rui:MAI-Voice-2'
    | 'ro-RO-Andrei:MAI-Voice-2'
    | 'ro-RO-Elena:MAI-Voice-2'
    | 'ro-RO-Ioana:MAI-Voice-2'
    | 'ro-RO-Radu:MAI-Voice-2'
    | 'ru-RU-Lev:MAI-Voice-2'
    | 'ru-RU-Masha:MAI-Voice-2'
    | 'th-TH-Krit:MAI-Voice-2'
    | 'th-TH-Nattapong:MAI-Voice-2'
    | 'tr-TR-Aydin:MAI-Voice-2'
    | 'tr-TR-Elif:MAI-Voice-2'
    | 'zh-CN-Bo:MAI-Voice-2'
    | 'zh-CN-Lan:MAI-Voice-2'
    | 'zh-CN-Mei:MAI-Voice-2'
  style?:
    | 'adventurous'
    | 'angry'
    | 'caring'
    | 'cheerful'
    | 'confused'
    | 'curious'
    | 'determined'
    | 'disappointed'
    | 'disgusted'
    | 'embarrassed'
    | 'empathy'
    | 'encouraging'
    | 'excited'
    | 'fearful'
    | 'friendly'
    | 'happy'
    | 'hopeful'
    | 'jealous'
    | 'joyful'
    | 'nostalgic'
    | 'reflective'
    | 'regretful'
    | 'relieved'
    | 'sad'
    | 'serious'
    | 'shouting'
    | 'softvoice'
    | 'surprised'
    | 'whispering'
  styleDegree?: number
  role?:
    | 'Girl'
    | 'Boy'
    | 'YoungAdultFemale'
    | 'YoungAdultMale'
    | 'OlderAdultFemale'
    | 'OlderAdultMale'
    | 'SeniorFemale'
    | 'SeniorMale'
  chunkPlan?: ChunkPlan
  speed?: number
  fallbackPlan?: FallbackPlan
}
type GlobalNodePlan = { enabled?: boolean; enterCondition?: string }
type ConversationNode = {
  type: 'conversation'
  model?:
    | WorkflowOpenAIModel
    | WorkflowAnthropicModel
    | WorkflowAnthropicBedrockModel
    | WorkflowGoogleModel
    | WorkflowCustomModel
  transcriber?:
    | AssemblyAITranscriber
    | AzureSpeechTranscriber
    | CustomTranscriber
    | DeepgramTranscriber
    | ElevenLabsTranscriber
    | GladiaTranscriber
    | GoogleTranscriber
    | SpeechmaticsTranscriber
    | TalkscriberTranscriber
    | OpenAITranscriber
    | CartesiaTranscriber
    | SonioxTranscriber
    | XaiTranscriber
    | Reson8Transcriber
    | VapiTranscriber
  voice?:
    | AzureVoice
    | CartesiaVoice
    | CustomVoice
    | DeepgramVoice
    | ElevenLabsVoice
    | HumeVoice
    | LMNTVoice
    | NeuphonicVoice
    | OpenAIVoice
    | PlayHTVoice
    | WellSaidVoice
    | RimeAIVoice
    | SmallestAIVoice
    | VapiVoice
    | SesameVoice
    | InworldVoice
    | MinimaxVoice
    | XaiVoice
    | MicrosoftVoice
  tools?: (
    | CreateApiRequestToolDTO
    | CreateBashToolDTO
    | CreateCodeToolDTO
    | CreateComputerToolDTO
    | CreateDtmfToolDTO
    | CreateEndCallToolDTO
    | CreateFunctionToolDTO
    | CreateGoHighLevelCalendarAvailabilityToolDTO
    | CreateGoHighLevelCalendarEventCreateToolDTO
    | CreateGoHighLevelContactCreateToolDTO
    | CreateGoHighLevelContactGetToolDTO
    | CreateGoogleCalendarCheckAvailabilityToolDTO
    | CreateGoogleCalendarCreateEventToolDTO
    | CreateGoogleSheetsRowAppendToolDTO
    | CreateHandoffToolDTO
    | CreateMcpToolDTO
    | CreateQueryToolDTO
    | CreateSlackSendMessageToolDTO
    | CreateSmsToolDTO
    | CreateTextEditorToolDTO
    | CreateTransferCallToolDTO
    | CreateSipRequestToolDTO
    | CreateVoicemailToolDTO
  )[]
  toolIds?: string[]
  prompt?: string
  globalNodePlan?: GlobalNodePlan
  variableExtractionPlan?: VariableExtractionPlan
  name: string
  isStart?: boolean
  metadata?: { [key: string]: unknown }
}
type ToolNode = {
  type: 'tool'
  tool?:
    | CreateApiRequestToolDTO
    | CreateBashToolDTO
    | CreateCodeToolDTO
    | CreateComputerToolDTO
    | CreateDtmfToolDTO
    | CreateEndCallToolDTO
    | CreateFunctionToolDTO
    | CreateGoHighLevelCalendarAvailabilityToolDTO
    | CreateGoHighLevelCalendarEventCreateToolDTO
    | CreateGoHighLevelContactCreateToolDTO
    | CreateGoHighLevelContactGetToolDTO
    | CreateGoogleCalendarCheckAvailabilityToolDTO
    | CreateGoogleCalendarCreateEventToolDTO
    | CreateGoogleSheetsRowAppendToolDTO
    | CreateHandoffToolDTO
    | CreateMcpToolDTO
    | CreateQueryToolDTO
    | CreateSlackSendMessageToolDTO
    | CreateSmsToolDTO
    | CreateTextEditorToolDTO
    | CreateTransferCallToolDTO
    | CreateSipRequestToolDTO
    | CreateVoicemailToolDTO
  toolId?: string
  name: string
  isStart?: boolean
  metadata?: { [key: string]: unknown }
}
type LangfuseObservabilityPlan = {
  provider: 'langfuse'
  promptName?: string
  promptVersion?: number
  traceName?: string
  tags: string[]
  metadata?: { [key: string]: unknown }
}
type ToolCallHookAction = {
  type: 'tool'
  tool?:
    | CreateApiRequestToolDTO
    | CreateBashToolDTO
    | CreateCodeToolDTO
    | CreateComputerToolDTO
    | CreateDtmfToolDTO
    | CreateEndCallToolDTO
    | CreateFunctionToolDTO
    | CreateGoHighLevelCalendarAvailabilityToolDTO
    | CreateGoHighLevelCalendarEventCreateToolDTO
    | CreateGoHighLevelContactCreateToolDTO
    | CreateGoHighLevelContactGetToolDTO
    | CreateGoogleCalendarCheckAvailabilityToolDTO
    | CreateGoogleCalendarCreateEventToolDTO
    | CreateGoogleSheetsRowAppendToolDTO
    | CreateHandoffToolDTO
    | CreateMcpToolDTO
    | CreateQueryToolDTO
    | CreateSlackSendMessageToolDTO
    | CreateSmsToolDTO
    | CreateTextEditorToolDTO
    | CreateTransferCallToolDTO
    | CreateSipRequestToolDTO
    | CreateVoicemailToolDTO
  toolId?: string
}
type MessageAddHookAction = {
  type: 'message.add'
  message: OpenAIMessage
  triggerResponseEnabled?: boolean
}
type CallHookFilter = { type: 'oneOf'; key: string; oneOf: string[] }
type CallHookCallEnding = {
  on: 'call.ending'
  do: (ToolCallHookAction | MessageAddHookAction)[]
  filters?: CallHookFilter[]
}
type SystemMessage = { role: string; message: string; time: number; secondsFromStart: number }
type TranscriptWordConfidence = {
  word: string
  start: number
  end: number
  confidence: number
  punctuated_word?: string
  language?: string
  speaker?: number
}
type UserMessageMetadata = {
  detectedLanguages?: string[]
  wordLevelConfidence?: TranscriptWordConfidence[]
  type?: string
  source?: string
  keypadEntry?: boolean
}
type UserMessage = {
  role: string
  message: string
  time: number
  endTime: number
  secondsFromStart: number
  duration?: number
  isFiltered?: boolean
  detectedThreats?: string[]
  originalMessage?: string
  confidence?: number
  confidenceSource?: 'provider' | 'derived'
  metadata?: UserMessageMetadata
  speakerLabel?: string
}
type ToolCallFunction = { arguments: string; name: string }
type ToolCall = { id: string; type: string; function: ToolCallFunction }
type AssistantMessage = {
  role: 'assistant'
  content?: string
  refusal?: string
  tool_calls?: ToolCall[]
  name?: string
  metadata?: { [key: string]: unknown }
}
type ToolMessage = {
  role: 'tool'
  content: string
  tool_call_id: string
  name?: string
  metadata?: { [key: string]: unknown }
}
type DeveloperMessage = {
  role: 'developer'
  content: string
  name?: string
  metadata?: { [key: string]: unknown }
}
type SayHookAction = {
  type: 'say'
  exact?: string | string[]
  prompt?:
    | string
    | (SystemMessage | UserMessage | AssistantMessage | ToolMessage | DeveloperMessage)[]
}
type CallHookAssistantSpeechInterrupted = {
  on: 'assistant.speech.interrupted'
  do: (SayHookAction | ToolCallHookAction | MessageAddHookAction)[]
}
type CallHookCustomerSpeechInterrupted = {
  on: 'customer.speech.interrupted'
  do: (SayHookAction | ToolCallHookAction | MessageAddHookAction)[]
}
type CustomerSpeechTimeoutOptions = {
  triggerResetMode?: 'onUserSpeech' | 'never'
  timeoutSeconds: number
  triggerMaxCount?: number
}
type CallHookCustomerSpeechTimeout = {
  on: string
  do: (SayHookAction | ToolCallHookAction | MessageAddHookAction)[]
  options?: CustomerSpeechTimeoutOptions
  name?: string
}
type CallHookModelResponseTimeout = {
  on: 'model.response.timeout'
  do: (SayHookAction | ToolCallHookAction | MessageAddHookAction)[]
}
type CreateAnthropicCredentialDTO = { provider: 'anthropic'; apiKey: string; name?: string }
type AWSIAMCredentialsAuthenticationPlan = {
  type: 'aws-iam'
  awsAccessKeyId: string
  awsSecretAccessKey: string
}
type AWSStsAuthenticationPlan = { type: 'aws-sts'; roleArn: string; externalId?: string }
type CreateAnthropicBedrockCredentialDTO = {
  provider: 'anthropic-bedrock'
  region:
    | 'us-east-1'
    | 'us-west-2'
    | 'eu-central-1'
    | 'eu-west-1'
    | 'eu-west-3'
    | 'ap-northeast-1'
    | 'ap-southeast-2'
  authenticationPlan: AWSIAMCredentialsAuthenticationPlan | AWSStsAuthenticationPlan
  name?: string
}
type CreateAnyscaleCredentialDTO = { provider: 'anyscale'; apiKey: string; name?: string }
type CreateAssemblyAICredentialDTO = { provider: 'assembly-ai'; apiKey: string; name?: string }
type AzureBlobStorageBucketPlan = { connectionString: string; containerName: string; path?: string }
type CreateAzureCredentialDTO = {
  provider: 'azure'
  service: 'speech' | 'blob_storage'
  region?:
    | 'australiaeast'
    | 'canadaeast'
    | 'canadacentral'
    | 'centralus'
    | 'eastus2'
    | 'eastus'
    | 'france'
    | 'germanywestcentral'
    | 'india'
    | 'japaneast'
    | 'japanwest'
    | 'northcentralus'
    | 'norway'
    | 'polandcentral'
    | 'southcentralus'
    | 'spaincentral'
    | 'swedencentral'
    | 'switzerland'
    | 'switzerlandnorth'
    | 'switzerlandwest'
    | 'uaenorth'
    | 'uk'
    | 'westeurope'
    | 'westus'
    | 'westus3'
  apiKey?: string
  fallbackIndex?: number
  bucketPlan?: AzureBlobStorageBucketPlan
  name?: string
}
type AzureOpenAIDeployment = {
  model:
    | 'gpt-6-sol'
    | 'gpt-6-luna'
    | 'gpt-6-luna-2026-09-22'
    | 'gpt-5.6-luna-2026-07-09'
    | 'gpt-5.6-terra-2026-07-09'
    | 'gpt-5.6-sol-2026-07-09'
    | 'gpt-5.5'
    | 'gpt-5.4'
    | 'gpt-5.4-mini'
    | 'gpt-5.4-nano'
    | 'gpt-5.2'
    | 'gpt-5.2-chat'
    | 'gpt-5.1'
    | 'gpt-5.1-chat'
    | 'gpt-5'
    | 'gpt-5-mini'
    | 'gpt-5-nano'
    | 'gpt-4.1-2025-04-14'
    | 'gpt-4.1-mini-2025-04-14'
    | 'gpt-4.1-nano-2025-04-14'
    | 'gpt-4o-2024-11-20'
    | 'gpt-4o-2024-08-06'
    | 'gpt-4o-2024-05-13'
    | 'gpt-4o-mini-2024-07-18'
    | 'gpt-4-turbo-2024-04-09'
    | 'gpt-4-0125-preview'
    | 'gpt-4-1106-preview'
    | 'gpt-4-0613'
    | 'gpt-35-turbo-0125'
    | 'gpt-35-turbo-1106'
    | 'gpt-4o'
    | 'gpt-4.1'
    | 'gpt-5.4-mini-2026-03-17'
  name: string
}
type CreateAzureOpenAICredentialDTO = {
  provider: 'azure-openai'
  region:
    | 'australiaeast'
    | 'canadaeast'
    | 'canadacentral'
    | 'centralus'
    | 'eastus2'
    | 'eastus'
    | 'france'
    | 'germanywestcentral'
    | 'india'
    | 'japaneast'
    | 'japanwest'
    | 'northcentralus'
    | 'norway'
    | 'polandcentral'
    | 'southcentralus'
    | 'spaincentral'
    | 'swedencentral'
    | 'switzerland'
    | 'switzerlandnorth'
    | 'switzerlandwest'
    | 'uaenorth'
    | 'uk'
    | 'westeurope'
    | 'westus'
    | 'westus3'
  models:
    | 'gpt-6-sol'
    | 'gpt-6-luna'
    | 'gpt-6-luna-2026-09-22'
    | 'gpt-5.6-luna-2026-07-09'
    | 'gpt-5.6-terra-2026-07-09'
    | 'gpt-5.6-sol-2026-07-09'
    | 'gpt-5.5'
    | 'gpt-5.4'
    | 'gpt-5.4-mini'
    | 'gpt-5.4-nano'
    | 'gpt-5.2'
    | 'gpt-5.2-chat'
    | 'gpt-5.1'
    | 'gpt-5.1-chat'
    | 'gpt-5'
    | 'gpt-5-mini'
    | 'gpt-5-nano'
    | 'gpt-4.1-2025-04-14'
    | 'gpt-4.1-mini-2025-04-14'
    | 'gpt-4.1-nano-2025-04-14'
    | 'gpt-4o-2024-11-20'
    | 'gpt-4o-2024-08-06'
    | 'gpt-4o-2024-05-13'
    | 'gpt-4o-mini-2024-07-18'
    | 'gpt-4-turbo-2024-04-09'
    | 'gpt-4-0125-preview'
    | 'gpt-4-1106-preview'
    | 'gpt-4-0613'
    | 'gpt-35-turbo-0125'
    | 'gpt-35-turbo-1106'
    | 'gpt-4o'
    | 'gpt-4.1'
    | 'gpt-5.4-mini-2026-03-17'
  openAIKey: string
  ocpApimSubscriptionKey?: string
  deployments?: AzureOpenAIDeployment[]
  openAIEndpoint: string
  name?: string
}
type SipTrunkGateway = {
  ip: string
  port?: number
  netmask?: number
  inboundEnabled?: boolean
  outboundEnabled?: boolean
  outboundProtocol?: 'tls/srtp' | 'tcp' | 'tls' | 'udp'
  optionsPingEnabled?: boolean
}
type SipTrunkOutboundSipRegisterPlan = { domain?: string; username?: string; realm?: string }
type SipTrunkOutboundAuthenticationPlan = {
  authPassword?: string
  sipRegisterPlan?: SipTrunkOutboundSipRegisterPlan | null
  authUsername?: string
}
type CreateByoSipTrunkCredentialDTO = {
  provider?: 'byo-sip-trunk'
  gateways: SipTrunkGateway[]
  outboundAuthenticationPlan?: SipTrunkOutboundAuthenticationPlan
  outboundLeadingPlusEnabled?: boolean
  techPrefix?: string
  sipDiversionHeader?: string
  name?: string
}
type CreateCartesiaCredentialDTO = {
  provider: 'cartesia'
  apiKey: string
  apiUrl?: string
  name?: string
}
type CreateCerebrasCredentialDTO = { provider: 'cerebras'; apiKey: string; name?: string }
type CloudflareR2BucketPlan = {
  accessKeyId?: string
  secretAccessKey?: string
  url?: string
  name: string
  path?: string
}
type CreateCloudflareCredentialDTO = {
  provider: 'cloudflare'
  accountId?: string
  apiKey?: string
  accountEmail?: string
  fallbackIndex?: number
  bucketPlan?: CloudflareR2BucketPlan
  name?: string
}
type OAuth2AuthenticationPlan = {
  type: 'oauth2'
  url: string
  clientId: string
  clientSecret: string
  scope?: string
}
type CreateCustomLLMCredentialDTO = {
  provider: 'custom-llm'
  apiKey: string
  authenticationPlan?: OAuth2AuthenticationPlan
  name?: string
}
type CreateDeepgramCredentialDTO = {
  provider: 'deepgram'
  apiKey: string
  apiUrl?: string
  name?: string
}
type CreateDeepInfraCredentialDTO = { provider: 'deepinfra'; apiKey: string; name?: string }
type CreateDeepSeekCredentialDTO = { provider: 'deep-seek'; apiKey: string; name?: string }
type CreateElevenLabsCredentialDTO = {
  provider: '11labs'
  apiKey: string
  apiUrl?: 'https://api.elevenlabs.io' | 'https://api.eu.residency.elevenlabs.io' | null
  name?: string
}
type GcpKey = {
  type: string
  projectId: string
  privateKeyId: string
  privateKey: string
  clientEmail: string
  clientId: string
  authUri: string
  tokenUri: string
  authProviderX509CertUrl: string
  clientX509CertUrl: string
  universeDomain: string
}
type BucketPlan = {
  name: string
  region?: string
  path?: string
  hmacAccessKey?: string
  hmacSecret?: string
}
type CreateGcpCredentialDTO = {
  provider: 'gcp'
  fallbackIndex?: number
  gcpKey: GcpKey
  region?: string
  bucketPlan?: BucketPlan
  name?: string
}
type CreateGladiaCredentialDTO = { provider: 'gladia'; apiKey: string; name?: string }
type CreateGoHighLevelCredentialDTO = { provider: 'gohighlevel'; apiKey: string; name?: string }
type CreateGoogleVertexCredentialDTO = {
  provider: 'google-vertex'
  apiKey: string
  projectId: string
  name?: string
}
type CreateGoogleCredentialDTO = { provider: 'google'; apiKey: string; name?: string }
type CreateGroqCredentialDTO = { provider: 'groq'; apiKey: string; name?: string }
type CreateHumeCredentialDTO = { provider: 'hume'; apiKey: string; name?: string }
type CreateInflectionAICredentialDTO = { provider: 'inflection-ai'; apiKey: string; name?: string }
type CreateLangfuseCredentialDTO = {
  provider: 'langfuse'
  publicKey: string
  apiKey: string
  apiUrl: string
  serverVersion?: string
  name?: string
}
type CreateLmntCredentialDTO = { provider: 'lmnt'; apiKey: string; name?: string }
type CreateMakeCredentialDTO = {
  provider: 'make'
  teamId: string
  region: string
  apiKey: string
  name?: string
}
type CreateMistralCredentialDTO = { provider: 'mistral'; apiKey: string; name?: string }
type CreateNeuphonicCredentialDTO = { provider: 'neuphonic'; apiKey: string; name?: string }
type CreateOpenAICredentialDTO = { provider: 'openai'; apiKey: string; name?: string }
type CreateOpenRouterCredentialDTO = { provider: 'openrouter'; apiKey: string; name?: string }
type CreatePerplexityAICredentialDTO = { provider: 'perplexity-ai'; apiKey: string; name?: string }
type CreatePlayHTCredentialDTO = {
  provider: 'playht'
  apiKey: string
  userId: string
  name?: string
}
type CreateRimeAICredentialDTO = { provider: 'rime-ai'; apiKey: string; name?: string }
type CreateRunpodCredentialDTO = { provider: 'runpod'; apiKey: string; name?: string }
type CreateS3CredentialDTO = {
  provider: 's3'
  awsAccessKeyId: string
  awsSecretAccessKey: string
  region: string
  s3BucketName: string
  s3PathPrefix: string
  fallbackIndex?: number
  name?: string
}
type S3CompatibleBucketPlan = {
  url: string
  region: string
  accessKeyId: string
  secretAccessKey: string
  name: string
  path?: string
}
type CreateS3CompatibleCredentialDTO = {
  provider: 's3-compatible'
  bucketPlan: S3CompatibleBucketPlan
  fallbackIndex?: number
  name?: string
}
type CreateSmallestAICredentialDTO = { provider: 'smallest-ai'; apiKey: string; name?: string }
type CreateSpeechmaticsCredentialDTO = { provider: 'speechmatics'; apiKey: string; name?: string }
type CreateSonioxCredentialDTO = {
  provider: 'soniox'
  apiKey: string
  apiUrl?: string
  name?: string
}
type CreateReson8CredentialDTO = { provider: 'reson8'; apiKey: string; name?: string }
type SupabaseBucketPlan = {
  region:
    | 'us-west-1'
    | 'us-east-1'
    | 'us-east-2'
    | 'ca-central-1'
    | 'eu-west-1'
    | 'eu-west-2'
    | 'eu-west-3'
    | 'eu-central-1'
    | 'eu-central-2'
    | 'eu-north-1'
    | 'ap-south-1'
    | 'ap-southeast-1'
    | 'ap-northeast-1'
    | 'ap-northeast-2'
    | 'ap-southeast-2'
    | 'sa-east-1'
  url: string
  accessKeyId: string
  secretAccessKey: string
  name: string
  path?: string
}
type CreateSupabaseCredentialDTO = {
  provider: 'supabase'
  fallbackIndex?: number
  bucketPlan?: SupabaseBucketPlan
  name?: string
}
type CreateTavusCredentialDTO = { provider: 'tavus'; apiKey: string; name?: string }
type CreateTogetherAICredentialDTO = { provider: 'together-ai'; apiKey: string; name?: string }
type CreateTwilioCredentialDTO = {
  provider: 'twilio'
  authToken?: string
  apiKey?: string
  apiSecret?: string
  accountSid: string
  name?: string
}
type CreateVonageCredentialDTO = {
  provider: 'vonage'
  apiSecret: string
  apiKey: string
  name?: string
}
type HMACAuthenticationPlan = {
  type: 'hmac'
  secretKey: string
  algorithm: 'sha256' | 'sha512' | 'sha1'
  signatureHeader?: string
  timestampHeader?: string
  signaturePrefix?: string
  includeTimestamp?: boolean
  payloadFormat?: string
  messageIdHeader?: string
  signatureEncoding?: 'hex' | 'base64'
  secretIsBase64?: boolean
}
type BearerAuthenticationPlan = {
  type: 'bearer'
  token: string
  headerName?: string
  bearerPrefixEnabled?: boolean
}
type CreateWebhookCredentialDTO = {
  provider: 'webhook'
  authenticationPlan: OAuth2AuthenticationPlan | HMACAuthenticationPlan | BearerAuthenticationPlan
  name?: string
}
type SpkiPemPublicKeyConfig = { name?: string; format: 'spki-pem'; pem: string }
type PublicKeyEncryptionPlan = {
  type: 'public-key'
  algorithm: 'RSA-OAEP-256'
  publicKey: SpkiPemPublicKeyConfig
}
type CreateCustomCredentialDTO = {
  provider: 'custom-credential'
  authenticationPlan: OAuth2AuthenticationPlan | HMACAuthenticationPlan | BearerAuthenticationPlan
  encryptionPlan?: PublicKeyEncryptionPlan
  name?: string
}
type CreateXAiCredentialDTO = { provider: 'xai'; apiKey: string; name?: string }
type CreateMicrosoftCredentialDTO = {
  provider: 'microsoft'
  apiKey: string
  region?: string
  name?: string
}
type CreateGoogleCalendarOAuth2ClientCredentialDTO = {
  provider: 'google.calendar.oauth2-client'
  name?: string
}
type CreateGoogleCalendarOAuth2AuthorizationCredentialDTO = {
  provider: 'google.calendar.oauth2-authorization'
  authorizationId: string
  name?: string
}
type CreateGoogleSheetsOAuth2AuthorizationCredentialDTO = {
  provider: 'google.sheets.oauth2-authorization'
  authorizationId: string
  name?: string
}
type CreateSlackOAuth2AuthorizationCredentialDTO = {
  provider: 'slack.oauth2-authorization'
  authorizationId: string
  name?: string
}
type Oauth2AuthenticationSession = {
  accessToken?: string
  expiresAt?: string
  refreshToken?: string
}
type CreateGoHighLevelMCPCredentialDTO = {
  provider: 'ghl.oauth2-authorization'
  authenticationSession: Oauth2AuthenticationSession
  name?: string
}
type CreateInworldCredentialDTO = { provider: 'inworld'; apiKey: string; name?: string }
type CreateMinimaxCredentialDTO = {
  provider: 'minimax'
  apiKey: string
  groupId: string
  name?: string
}
type CreateWellSaidCredentialDTO = { provider: 'wellsaid'; apiKey: string; name?: string }
type CreateEmailCredentialDTO = { provider: 'email'; email: string; name?: string }
type CreateSlackWebhookCredentialDTO = {
  provider: 'slack-webhook'
  webhookUrl: string
  name?: string
}
type VoicemailDetectionBackoffPlan = {
  startAtSeconds?: number
  frequencySeconds?: number
  maxRetries?: number
}
type GoogleVoicemailDetectionPlan = {
  beepMaxAwaitSeconds?: number
  provider: 'google'
  backoffPlan?: VoicemailDetectionBackoffPlan
  type?: 'audio' | 'transcript'
}
type OpenAIVoicemailDetectionPlan = {
  beepMaxAwaitSeconds?: number
  provider: 'openai'
  backoffPlan?: VoicemailDetectionBackoffPlan
  type?: 'audio' | 'transcript'
}
type TwilioVoicemailDetectionPlan = {
  provider: 'twilio'
  voicemailDetectionTypes?:
    | 'machine_start'
    | 'human'
    | 'fax'
    | 'unknown'
    | 'machine_end_beep'
    | 'machine_end_silence'
    | 'machine_end_other'
  enabled?: boolean
  machineDetectionTimeout?: number
  machineDetectionSpeechThreshold?: number
  machineDetectionSpeechEndThreshold?: number
  machineDetectionSilenceTimeout?: number
}
type VapiVoicemailDetectionPlan = {
  beepMaxAwaitSeconds?: number
  provider: 'vapi'
  backoffPlan?: VoicemailDetectionBackoffPlan
  type?: 'audio' | 'transcript'
}
type AIEdgeCondition = { type: 'ai'; prompt: string }
type Edge = {
  condition?: AIEdgeCondition
  from: string
  to: string
  metadata?: { [key: string]: unknown }
}
type SecurityFilterBase = { [key: string]: unknown }
type SecurityFilterPlan = {
  enabled?: boolean
  filters?: SecurityFilterBase[]
  mode?: 'sanitize' | 'reject' | 'replace'
  replacementText?: string
}
type RecordingConsentPlanStayOnLine = {
  message: string
  voice?:
    | AzureVoice
    | CartesiaVoice
    | CustomVoice
    | DeepgramVoice
    | ElevenLabsVoice
    | HumeVoice
    | LMNTVoice
    | NeuphonicVoice
    | OpenAIVoice
    | PlayHTVoice
    | WellSaidVoice
    | RimeAIVoice
    | SmallestAIVoice
    | VapiVoice
    | SesameVoice
    | InworldVoice
    | MinimaxVoice
    | XaiVoice
    | MicrosoftVoice
  firstMessageMode?: 'assistant-speaks-first' | 'assistant-waits-for-user'
  type: 'stay-on-line'
  waitSeconds?: number
}
type RecordingConsentPlanVerbal = {
  message: string
  voice?:
    | AzureVoice
    | CartesiaVoice
    | CustomVoice
    | DeepgramVoice
    | ElevenLabsVoice
    | HumeVoice
    | LMNTVoice
    | NeuphonicVoice
    | OpenAIVoice
    | PlayHTVoice
    | WellSaidVoice
    | RimeAIVoice
    | SmallestAIVoice
    | VapiVoice
    | SesameVoice
    | InworldVoice
    | MinimaxVoice
    | XaiVoice
    | MicrosoftVoice
  firstMessageMode?: 'assistant-speaks-first' | 'assistant-waits-for-user'
  type: 'verbal'
  declineTool?: { [key: string]: unknown }
  declineToolId?: string
}
type CompliancePlan = {
  hipaaEnabled?: boolean
  pciEnabled?: boolean
  securityFilterPlan?: SecurityFilterPlan
  recordingConsentPlan?: RecordingConsentPlanStayOnLine | RecordingConsentPlanVerbal
}
type StructuredDataPlan = {
  messages?: { [key: string]: unknown }[]
  enabled?: boolean
  schema?: JsonSchema
  timeoutSeconds?: number
}
type StructuredDataMultiPlan = { key: string; plan: StructuredDataPlan }
type SuccessEvaluationPlan = {
  rubric?:
    | 'NumericScale'
    | 'DescriptiveScale'
    | 'Checklist'
    | 'Matrix'
    | 'PercentageScale'
    | 'LikertScale'
    | 'AutomaticRubric'
    | 'PassFail'
  messages?: { [key: string]: unknown }[]
  enabled?: boolean
  timeoutSeconds?: number
}
type AnalysisPlan = {
  minMessagesThreshold?: number
  summaryPlan?: SummaryPlan
  structuredDataPlan?: StructuredDataPlan
  structuredDataMultiPlan?: StructuredDataMultiPlan[]
  successEvaluationPlan?: SuccessEvaluationPlan
  outcomeIds?: string[]
}
type TranscriptPlan = { enabled?: boolean; assistantName?: string; userName?: string }
type ComplianceOverride = { forceStoreOnHipaaEnabled?: boolean }
type MinMessagesCondition = { type: 'minMessages'; count: number }
type MinCallDurationCondition = { type: 'minCallDuration'; seconds: number }
type EndedReasonCondition = {
  type: 'endedReason'
  operator: 'oneOf' | 'notOneOf'
  values: string[]
}
type CreateStructuredOutputDTO = {
  type?: 'ai' | 'regex'
  regex?: string
  model?:
    | WorkflowOpenAIModel
    | WorkflowAnthropicModel
    | WorkflowAnthropicBedrockModel
    | WorkflowGoogleModel
    | WorkflowCustomModel
  compliancePlan?: ComplianceOverride
  conditions?: (MinMessagesCondition | MinCallDurationCondition | EndedReasonCondition)[] | null
  name: string
  schema: JsonSchema
  description?: string
  assistantIds?: string[]
  workflowIds?: string[]
}
type NumberComparatorScorecardMetricCondition = {
  type: 'comparator'
  comparator: '=' | '!=' | '>' | '<' | '>=' | '<='
  value: number
  points: number
}
type BooleanComparatorScorecardMetricCondition = {
  type: 'comparator'
  comparator: '='
  value: boolean
  points: number
}
type ScorecardMetric = {
  conditions: (
    | NumberComparatorScorecardMetricCondition
    | BooleanComparatorScorecardMetricCondition
  )[]
  structuredOutputId: string
}
type CreateScorecardDTO = {
  name?: string
  description?: string
  metrics: ScorecardMetric[]
  assistantIds?: string[]
}
type ArtifactPlan = {
  recordingEnabled?: boolean
  recordingFormat?: 'wav;l16' | 'mp3'
  recordingUseCustomStorageEnabled?: boolean
  videoRecordingEnabled?: boolean
  fullMessageHistoryEnabled?: boolean
  pcapEnabled?: boolean
  pcapS3PathPrefix?: string
  pcapUseCustomStorageEnabled?: boolean
  loggingEnabled?: boolean
  loggingUseCustomStorageEnabled?: boolean
  transcriptPlan?: TranscriptPlan
  recordingPath?: string
  structuredOutputIds?: string[]
  structuredOutputs?: CreateStructuredOutputDTO[]
  scorecardIds?: string[]
  scorecards?: CreateScorecardDTO[]
  loggingPath?: string
}
type VapiSmartEndpointingPlan = { provider: 'vapi' | 'livekit' | 'custom-endpointing-model' }
type LivekitSmartEndpointingPlan = {
  provider: 'vapi' | 'livekit' | 'custom-endpointing-model'
  waitFunction?: string
}
type CustomEndpointingModelSmartEndpointingPlan = {
  provider: 'vapi' | 'livekit' | 'custom-endpointing-model'
  server?: Server
}
type AssistantCustomEndpointingRule = {
  type: 'assistant'
  regex: string
  regexOptions?: RegexOption[]
  timeoutSeconds: number
}
type CustomerCustomEndpointingRule = {
  type: 'customer'
  regex: string
  regexOptions?: RegexOption[]
  timeoutSeconds: number
}
type BothCustomEndpointingRule = {
  type: 'both'
  assistantRegex: string
  assistantRegexOptions?: RegexOption[]
  customerRegex: string
  customerRegexOptions?: RegexOption[]
  timeoutSeconds: number
}
type TranscriptionEndpointingPlan = {
  onPunctuationSeconds?: number
  onNoPunctuationSeconds?: number
  onNumberSeconds?: number
}
type StartSpeakingPlan = {
  waitSeconds?: number
  smartEndpointingEnabled?: boolean | 'livekit'
  smartEndpointingPlan?:
    | VapiSmartEndpointingPlan
    | LivekitSmartEndpointingPlan
    | CustomEndpointingModelSmartEndpointingPlan
  customEndpointingRules?: (
    | AssistantCustomEndpointingRule
    | CustomerCustomEndpointingRule
    | BothCustomEndpointingRule
  )[]
  transcriptionEndpointingPlan?: TranscriptionEndpointingPlan
}
type StopSpeakingPlan = {
  numWords?: number
  voiceSeconds?: number
  backoffSeconds?: number
  acknowledgementPhrases?: string[]
  interruptionPhrases?: string[]
}
type MonitorPlan = {
  listenEnabled?: boolean
  listenAuthenticationEnabled?: boolean
  controlEnabled?: boolean
  controlAuthenticationEnabled?: boolean
  monitorIds?: string[]
}
type SmartDenoisingPlan = { enabled?: boolean; intensity?: number }
type FourierDenoisingPlan = {
  enabled?: boolean
  mediaDetectionEnabled?: boolean
  staticThreshold?: number
  baselineOffsetDb?: number
  windowSizeMs?: number
  baselinePercentile?: number
}
type BackgroundSpeechDenoisingPlan = {
  smartDenoisingPlan?: SmartDenoisingPlan
  fourierDenoisingPlan?: FourierDenoisingPlan
}
type KeypadInputPlan = {
  variableName?: string
  enabled?: boolean
  timeoutSeconds?: number
  delimiters?: '#' | '*' | ''
  triggerResponseEnabled?: boolean
}
type WorkflowUserEditable = {
  nodes: (ConversationNode | ToolNode)[]
  model?:
    | WorkflowOpenAIModel
    | WorkflowAnthropicModel
    | WorkflowAnthropicBedrockModel
    | WorkflowGoogleModel
    | WorkflowCustomModel
  transcriber?:
    | AssemblyAITranscriber
    | AzureSpeechTranscriber
    | CustomTranscriber
    | DeepgramTranscriber
    | ElevenLabsTranscriber
    | GladiaTranscriber
    | GoogleTranscriber
    | SpeechmaticsTranscriber
    | TalkscriberTranscriber
    | OpenAITranscriber
    | CartesiaTranscriber
    | SonioxTranscriber
    | XaiTranscriber
    | Reson8Transcriber
    | VapiTranscriber
  voice?:
    | AzureVoice
    | CartesiaVoice
    | CustomVoice
    | DeepgramVoice
    | ElevenLabsVoice
    | HumeVoice
    | LMNTVoice
    | NeuphonicVoice
    | OpenAIVoice
    | PlayHTVoice
    | WellSaidVoice
    | RimeAIVoice
    | SmallestAIVoice
    | VapiVoice
    | SesameVoice
    | InworldVoice
    | MinimaxVoice
    | XaiVoice
    | MicrosoftVoice
  observabilityPlan?: LangfuseObservabilityPlan
  backgroundSound?: 'off' | 'office' | 'white-noise' | 'city' | 'crowd' | 'farm' | string
  hooks?: (
    | CallHookCallEnding
    | CallHookAssistantSpeechInterrupted
    | CallHookCustomerSpeechInterrupted
    | CallHookCustomerSpeechTimeout
    | CallHookModelResponseTimeout
  )[]
  credentials?: (
    | CreateAnthropicCredentialDTO
    | CreateAnthropicBedrockCredentialDTO
    | CreateAnyscaleCredentialDTO
    | CreateAssemblyAICredentialDTO
    | CreateAzureCredentialDTO
    | CreateAzureOpenAICredentialDTO
    | CreateByoSipTrunkCredentialDTO
    | CreateCartesiaCredentialDTO
    | CreateCerebrasCredentialDTO
    | CreateCloudflareCredentialDTO
    | CreateCustomLLMCredentialDTO
    | CreateDeepgramCredentialDTO
    | CreateDeepInfraCredentialDTO
    | CreateDeepSeekCredentialDTO
    | CreateElevenLabsCredentialDTO
    | CreateGcpCredentialDTO
    | CreateGladiaCredentialDTO
    | CreateGoHighLevelCredentialDTO
    | CreateGoogleVertexCredentialDTO
    | CreateGoogleCredentialDTO
    | CreateGroqCredentialDTO
    | CreateHumeCredentialDTO
    | CreateInflectionAICredentialDTO
    | CreateLangfuseCredentialDTO
    | CreateLmntCredentialDTO
    | CreateMakeCredentialDTO
    | CreateMistralCredentialDTO
    | CreateNeuphonicCredentialDTO
    | CreateOpenAICredentialDTO
    | CreateOpenRouterCredentialDTO
    | CreatePerplexityAICredentialDTO
    | CreatePlayHTCredentialDTO
    | CreateRimeAICredentialDTO
    | CreateRunpodCredentialDTO
    | CreateS3CredentialDTO
    | CreateS3CompatibleCredentialDTO
    | CreateSmallestAICredentialDTO
    | CreateSpeechmaticsCredentialDTO
    | CreateSonioxCredentialDTO
    | CreateReson8CredentialDTO
    | CreateSupabaseCredentialDTO
    | CreateTavusCredentialDTO
    | CreateTogetherAICredentialDTO
    | CreateTwilioCredentialDTO
    | CreateVonageCredentialDTO
    | CreateWebhookCredentialDTO
    | CreateCustomCredentialDTO
    | CreateXAiCredentialDTO
    | CreateMicrosoftCredentialDTO
    | CreateGoogleCalendarOAuth2ClientCredentialDTO
    | CreateGoogleCalendarOAuth2AuthorizationCredentialDTO
    | CreateGoogleSheetsOAuth2AuthorizationCredentialDTO
    | CreateSlackOAuth2AuthorizationCredentialDTO
    | CreateGoHighLevelMCPCredentialDTO
    | CreateInworldCredentialDTO
    | CreateMinimaxCredentialDTO
    | CreateWellSaidCredentialDTO
    | CreateEmailCredentialDTO
    | CreateSlackWebhookCredentialDTO
  )[]
  voicemailDetection?:
    | 'off'
    | GoogleVoicemailDetectionPlan
    | OpenAIVoicemailDetectionPlan
    | TwilioVoicemailDetectionPlan
    | VapiVoicemailDetectionPlan
  maxDurationSeconds?: number
  name: string
  edges: Edge[]
  globalPrompt?: string
  server?: Server
  compliancePlan?: CompliancePlan
  analysisPlan?: AnalysisPlan
  artifactPlan?: ArtifactPlan
  startSpeakingPlan?: StartSpeakingPlan
  stopSpeakingPlan?: StopSpeakingPlan
  monitorPlan?: MonitorPlan
  backgroundSpeechDenoisingPlan?: BackgroundSpeechDenoisingPlan
  credentialIds?: string[]
  keypadInputPlan?: KeypadInputPlan
  voicemailMessage?: string
}
type VapiModel = {
  messages?: OpenAIMessage[]
  tools?: (
    | CreateApiRequestToolDTO
    | CreateBashToolDTO
    | CreateCodeToolDTO
    | CreateComputerToolDTO
    | CreateDtmfToolDTO
    | CreateEndCallToolDTO
    | CreateFunctionToolDTO
    | CreateGoHighLevelCalendarAvailabilityToolDTO
    | CreateGoHighLevelCalendarEventCreateToolDTO
    | CreateGoHighLevelContactCreateToolDTO
    | CreateGoHighLevelContactGetToolDTO
    | CreateGoogleCalendarCheckAvailabilityToolDTO
    | CreateGoogleCalendarCreateEventToolDTO
    | CreateGoogleSheetsRowAppendToolDTO
    | CreateHandoffToolDTO
    | CreateMcpToolDTO
    | CreateQueryToolDTO
    | CreateSlackSendMessageToolDTO
    | CreateSmsToolDTO
    | CreateTextEditorToolDTO
    | CreateTransferCallToolDTO
    | CreateSipRequestToolDTO
    | CreateVoicemailToolDTO
  )[]
  toolIds?: string[]
  toolRefs?: ToolRef[]
  knowledgeBase?: CreateCustomKnowledgeBaseDTO
  model?: string
  provider: 'vapi'
  workflowId?: string
  workflow?: WorkflowUserEditable
  temperature?: number
  emotionRecognitionEnabled?: boolean
  numFastTurns?: number
}
type TransportConfigurationTwilio = {
  provider: 'twilio'
  timeout?: number
  record?: boolean
  recordingChannels?: 'mono' | 'dual'
}
type SessionCreatedHook = { on: 'session.created'; do: ToolCallHookAction[]; name?: string }
type TransientAssistantDTO = {
  transcriber?:
    | AssemblyAITranscriber
    | AzureSpeechTranscriber
    | CustomTranscriber
    | DeepgramTranscriber
    | ElevenLabsTranscriber
    | GladiaTranscriber
    | GoogleTranscriber
    | SpeechmaticsTranscriber
    | TalkscriberTranscriber
    | OpenAITranscriber
    | CartesiaTranscriber
    | SonioxTranscriber
    | XaiTranscriber
    | Reson8Transcriber
    | VapiTranscriber
  model?:
    | AnthropicModel
    | AnthropicBedrockModel
    | AnyscaleModel
    | CerebrasModel
    | CustomLLMModel
    | DeepInfraModel
    | DeepSeekModel
    | GoogleModel
    | GroqModel
    | InflectionAIModel
    | MinimaxLLMModel
    | OpenAIModel
    | OpenRouterModel
    | PerplexityAIModel
    | PhonicModel
    | TogetherAIModel
    | XaiModel
    | VapiModel
  voice?:
    | AzureVoice
    | CartesiaVoice
    | CustomVoice
    | DeepgramVoice
    | ElevenLabsVoice
    | HumeVoice
    | LMNTVoice
    | NeuphonicVoice
    | OpenAIVoice
    | PlayHTVoice
    | WellSaidVoice
    | RimeAIVoice
    | SmallestAIVoice
    | VapiVoice
    | SesameVoice
    | InworldVoice
    | MinimaxVoice
    | XaiVoice
    | MicrosoftVoice
  firstMessage?: string
  firstMessageInterruptionsEnabled?: boolean
  firstMessageMode?:
    | 'assistant-speaks-first'
    | 'assistant-speaks-first-with-model-generated-message'
    | 'assistant-waits-for-user'
  voicemailDetection?:
    | 'off'
    | GoogleVoicemailDetectionPlan
    | OpenAIVoicemailDetectionPlan
    | TwilioVoicemailDetectionPlan
    | VapiVoicemailDetectionPlan
  clientMessages?:
    | 'conversation-update'
    | 'assistant.speechStarted'
    | 'function-call'
    | 'function-call-result'
    | 'hang'
    | 'language-changed'
    | 'metadata'
    | 'model-output'
    | 'speech-update'
    | 'status-update'
    | 'transcript'
    | 'tool-calls'
    | 'tool-calls-result'
    | 'tool.completed'
    | 'transfer-update'
    | 'user-interrupted'
    | 'voice-input'
    | 'workflow.node.started'
    | 'assistant.started'
    | 'guardrail-event'
  serverMessages?:
    | 'assistant.started'
    | 'assistant.speechStarted'
    | 'conversation-update'
    | 'end-of-call-report'
    | 'function-call'
    | 'hang'
    | 'language-changed'
    | 'language-change-detected'
    | 'model-output'
    | 'phone-call-control'
    | 'speech-update'
    | 'status-update'
    | 'transcript'
    | 'transcript[transcriptType="final"]'
    | 'tool-calls'
    | 'transfer-destination-request'
    | 'handoff-destination-request'
    | 'transfer-update'
    | 'user-interrupted'
    | 'voice-input'
    | 'chat.created'
    | 'chat.deleted'
    | 'session.created'
    | 'session.updated'
    | 'session.deleted'
    | 'call.deleted'
    | 'call.delete.failed'
    | 'call.artifact.upload'
  maxDurationSeconds?: number
  backgroundSound?: 'off' | 'office' | 'white-noise' | 'city' | 'crowd' | 'farm' | string
  modelOutputInMessagesEnabled?: boolean
  transportConfigurations?: TransportConfigurationTwilio[]
  observabilityPlan?: LangfuseObservabilityPlan
  credentials?: (
    | CreateAnthropicCredentialDTO
    | CreateAnthropicBedrockCredentialDTO
    | CreateAnyscaleCredentialDTO
    | CreateAssemblyAICredentialDTO
    | CreateAzureCredentialDTO
    | CreateAzureOpenAICredentialDTO
    | CreateByoSipTrunkCredentialDTO
    | CreateCartesiaCredentialDTO
    | CreateCerebrasCredentialDTO
    | CreateCloudflareCredentialDTO
    | CreateCustomLLMCredentialDTO
    | CreateDeepgramCredentialDTO
    | CreateDeepInfraCredentialDTO
    | CreateDeepSeekCredentialDTO
    | CreateElevenLabsCredentialDTO
    | CreateGcpCredentialDTO
    | CreateGladiaCredentialDTO
    | CreateGoHighLevelCredentialDTO
    | CreateGoogleVertexCredentialDTO
    | CreateGoogleCredentialDTO
    | CreateGroqCredentialDTO
    | CreateHumeCredentialDTO
    | CreateInflectionAICredentialDTO
    | CreateLangfuseCredentialDTO
    | CreateLmntCredentialDTO
    | CreateMakeCredentialDTO
    | CreateMistralCredentialDTO
    | CreateNeuphonicCredentialDTO
    | CreateOpenAICredentialDTO
    | CreateOpenRouterCredentialDTO
    | CreatePerplexityAICredentialDTO
    | CreatePlayHTCredentialDTO
    | CreateRimeAICredentialDTO
    | CreateRunpodCredentialDTO
    | CreateS3CredentialDTO
    | CreateS3CompatibleCredentialDTO
    | CreateSmallestAICredentialDTO
    | CreateSpeechmaticsCredentialDTO
    | CreateSonioxCredentialDTO
    | CreateReson8CredentialDTO
    | CreateSupabaseCredentialDTO
    | CreateTavusCredentialDTO
    | CreateTogetherAICredentialDTO
    | CreateTwilioCredentialDTO
    | CreateVonageCredentialDTO
    | CreateWebhookCredentialDTO
    | CreateCustomCredentialDTO
    | CreateXAiCredentialDTO
    | CreateMicrosoftCredentialDTO
    | CreateGoogleCalendarOAuth2ClientCredentialDTO
    | CreateGoogleCalendarOAuth2AuthorizationCredentialDTO
    | CreateGoogleSheetsOAuth2AuthorizationCredentialDTO
    | CreateSlackOAuth2AuthorizationCredentialDTO
    | CreateGoHighLevelMCPCredentialDTO
    | CreateInworldCredentialDTO
    | CreateMinimaxCredentialDTO
    | CreateWellSaidCredentialDTO
    | CreateEmailCredentialDTO
    | CreateSlackWebhookCredentialDTO
  )[]
  hooks?: (
    | CallHookCallEnding
    | CallHookAssistantSpeechInterrupted
    | CallHookCustomerSpeechInterrupted
    | CallHookCustomerSpeechTimeout
    | SessionCreatedHook
  )[]
  name?: string
  voicemailMessage?: string
  endCallMessage?: string
  endCallPhrases?: string[]
  compliancePlan?: CompliancePlan
  metadata?: { [key: string]: unknown }
  backgroundSpeechDenoisingPlan?: BackgroundSpeechDenoisingPlan
  analysisPlan?: AnalysisPlan
  artifactPlan?: ArtifactPlan
  startSpeakingPlan?: StartSpeakingPlan
  stopSpeakingPlan?: StopSpeakingPlan
  monitorPlan?: MonitorPlan
  credentialIds?: string[]
  server?: Server
  keypadInputPlan?: KeypadInputPlan
}
type AssistantOverrides = {
  model?:
    | AnthropicModel
    | AnthropicBedrockModel
    | AnyscaleModel
    | CerebrasModel
    | CustomLLMModel
    | DeepInfraModel
    | DeepSeekModel
    | GoogleModel
    | GroqModel
    | InflectionAIModel
    | MinimaxLLMModel
    | OpenAIModel
    | OpenRouterModel
    | PerplexityAIModel
    | PhonicModel
    | TogetherAIModel
    | XaiModel
    | VapiModel
  voice?:
    | AzureVoice
    | CartesiaVoice
    | CustomVoice
    | DeepgramVoice
    | ElevenLabsVoice
    | HumeVoice
    | LMNTVoice
    | NeuphonicVoice
    | OpenAIVoice
    | PlayHTVoice
    | WellSaidVoice
    | RimeAIVoice
    | SmallestAIVoice
    | VapiVoice
    | SesameVoice
    | InworldVoice
    | MinimaxVoice
    | XaiVoice
    | MicrosoftVoice
  firstMessage?: string
  firstMessageInterruptionsEnabled?: boolean
  firstMessageMode?:
    | 'assistant-speaks-first'
    | 'assistant-speaks-first-with-model-generated-message'
    | 'assistant-waits-for-user'
  voicemailDetection?:
    | 'off'
    | GoogleVoicemailDetectionPlan
    | OpenAIVoicemailDetectionPlan
    | TwilioVoicemailDetectionPlan
    | VapiVoicemailDetectionPlan
  clientMessages?:
    | 'conversation-update'
    | 'assistant.speechStarted'
    | 'function-call'
    | 'function-call-result'
    | 'hang'
    | 'language-changed'
    | 'metadata'
    | 'model-output'
    | 'speech-update'
    | 'status-update'
    | 'transcript'
    | 'tool-calls'
    | 'tool-calls-result'
    | 'tool.completed'
    | 'transfer-update'
    | 'user-interrupted'
    | 'voice-input'
    | 'workflow.node.started'
    | 'assistant.started'
    | 'guardrail-event'
  serverMessages?:
    | 'assistant.started'
    | 'assistant.speechStarted'
    | 'conversation-update'
    | 'end-of-call-report'
    | 'function-call'
    | 'hang'
    | 'language-changed'
    | 'language-change-detected'
    | 'model-output'
    | 'phone-call-control'
    | 'speech-update'
    | 'status-update'
    | 'transcript'
    | 'transcript[transcriptType="final"]'
    | 'tool-calls'
    | 'transfer-destination-request'
    | 'handoff-destination-request'
    | 'transfer-update'
    | 'user-interrupted'
    | 'voice-input'
    | 'chat.created'
    | 'chat.deleted'
    | 'session.created'
    | 'session.updated'
    | 'session.deleted'
    | 'call.deleted'
    | 'call.delete.failed'
    | 'call.artifact.upload'
  maxDurationSeconds?: number
  backgroundSound?: 'off' | 'office' | 'white-noise' | 'city' | 'crowd' | 'farm' | string
  modelOutputInMessagesEnabled?: boolean
  transportConfigurations?: TransportConfigurationTwilio[]
  observabilityPlan?: LangfuseObservabilityPlan
  credentials?: (
    | CreateAnthropicCredentialDTO
    | CreateAnthropicBedrockCredentialDTO
    | CreateAnyscaleCredentialDTO
    | CreateAssemblyAICredentialDTO
    | CreateAzureCredentialDTO
    | CreateAzureOpenAICredentialDTO
    | CreateByoSipTrunkCredentialDTO
    | CreateCartesiaCredentialDTO
    | CreateCerebrasCredentialDTO
    | CreateCloudflareCredentialDTO
    | CreateCustomLLMCredentialDTO
    | CreateDeepgramCredentialDTO
    | CreateDeepInfraCredentialDTO
    | CreateDeepSeekCredentialDTO
    | CreateElevenLabsCredentialDTO
    | CreateGcpCredentialDTO
    | CreateGladiaCredentialDTO
    | CreateGoHighLevelCredentialDTO
    | CreateGoogleVertexCredentialDTO
    | CreateGoogleCredentialDTO
    | CreateGroqCredentialDTO
    | CreateHumeCredentialDTO
    | CreateInflectionAICredentialDTO
    | CreateLangfuseCredentialDTO
    | CreateLmntCredentialDTO
    | CreateMakeCredentialDTO
    | CreateMistralCredentialDTO
    | CreateNeuphonicCredentialDTO
    | CreateOpenAICredentialDTO
    | CreateOpenRouterCredentialDTO
    | CreatePerplexityAICredentialDTO
    | CreatePlayHTCredentialDTO
    | CreateRimeAICredentialDTO
    | CreateRunpodCredentialDTO
    | CreateS3CredentialDTO
    | CreateS3CompatibleCredentialDTO
    | CreateSmallestAICredentialDTO
    | CreateSpeechmaticsCredentialDTO
    | CreateSonioxCredentialDTO
    | CreateReson8CredentialDTO
    | CreateSupabaseCredentialDTO
    | CreateTavusCredentialDTO
    | CreateTogetherAICredentialDTO
    | CreateTwilioCredentialDTO
    | CreateVonageCredentialDTO
    | CreateWebhookCredentialDTO
    | CreateCustomCredentialDTO
    | CreateXAiCredentialDTO
    | CreateMicrosoftCredentialDTO
    | CreateGoogleCalendarOAuth2ClientCredentialDTO
    | CreateGoogleCalendarOAuth2AuthorizationCredentialDTO
    | CreateGoogleSheetsOAuth2AuthorizationCredentialDTO
    | CreateSlackOAuth2AuthorizationCredentialDTO
    | CreateGoHighLevelMCPCredentialDTO
    | CreateInworldCredentialDTO
    | CreateMinimaxCredentialDTO
    | CreateWellSaidCredentialDTO
    | CreateEmailCredentialDTO
    | CreateSlackWebhookCredentialDTO
  )[]
  hooks?: (
    | CallHookCallEnding
    | CallHookAssistantSpeechInterrupted
    | CallHookCustomerSpeechInterrupted
    | CallHookCustomerSpeechTimeout
    | SessionCreatedHook
  )[]
  transcriber?:
    | AssemblyAITranscriber
    | AzureSpeechTranscriber
    | CustomTranscriber
    | DeepgramTranscriber
    | ElevenLabsTranscriber
    | GladiaTranscriber
    | GoogleTranscriber
    | SpeechmaticsTranscriber
    | TalkscriberTranscriber
    | OpenAITranscriber
    | CartesiaTranscriber
    | SonioxTranscriber
    | XaiTranscriber
    | Reson8Transcriber
    | VapiTranscriber
  'tools:append'?: (
    | CreateApiRequestToolDTO
    | CreateBashToolDTO
    | CreateCodeToolDTO
    | CreateComputerToolDTO
    | CreateDtmfToolDTO
    | CreateEndCallToolDTO
    | CreateFunctionToolDTO
    | CreateGoHighLevelCalendarAvailabilityToolDTO
    | CreateGoHighLevelCalendarEventCreateToolDTO
    | CreateGoHighLevelContactCreateToolDTO
    | CreateGoHighLevelContactGetToolDTO
    | CreateGoogleCalendarCheckAvailabilityToolDTO
    | CreateGoogleCalendarCreateEventToolDTO
    | CreateGoogleSheetsRowAppendToolDTO
    | CreateHandoffToolDTO
    | CreateMcpToolDTO
    | CreateQueryToolDTO
    | CreateSlackSendMessageToolDTO
    | CreateSmsToolDTO
    | CreateTextEditorToolDTO
    | CreateTransferCallToolDTO
    | CreateSipRequestToolDTO
    | CreateVoicemailToolDTO
  )[]
  variableValues?: { [key: string]: unknown }
  name?: string
  voicemailMessage?: string
  endCallMessage?: string
  endCallPhrases?: string[]
  compliancePlan?: CompliancePlan
  metadata?: { [key: string]: unknown }
  backgroundSpeechDenoisingPlan?: BackgroundSpeechDenoisingPlan
  analysisPlan?: AnalysisPlan
  artifactPlan?: ArtifactPlan
  startSpeakingPlan?: StartSpeakingPlan
  stopSpeakingPlan?: StopSpeakingPlan
  monitorPlan?: MonitorPlan
  credentialIds?: string[]
  server?: Server
  keypadInputPlan?: KeypadInputPlan
}
type HandoffDestinationAssistant = {
  type: 'assistant'
  contextEngineeringPlan?:
    | ContextEngineeringPlanLastNMessages
    | ContextEngineeringPlanNone
    | ContextEngineeringPlanAll
    | ContextEngineeringPlanUserAndAssistantMessages
    | ContextEngineeringPlanPreviousAssistantMessages
  assistantName?: string
  assistantId?: string
  assistant?: TransientAssistantDTO
  variableExtractionPlan?: VariableExtractionPlan
  assistantOverrides?: AssistantOverrides
  description?: string
}
type HandoffDestinationDynamic = { type: 'dynamic'; server?: Server; description?: string }
type SquadMemberDTO = {
  assistantVersion?: string | null
  assistantDestinations?: (TransferDestinationAssistant | HandoffDestinationAssistant)[]
  assistantId?: string | null
  assistant?: TransientAssistantDTO
  assistantOverrides?: AssistantOverrides
}
type CreateSquadDTO = {
  name?: string
  members: SquadMemberDTO[]
  membersOverrides?: AssistantOverrides
}
type HandoffDestinationSquad = {
  type: 'squad'
  contextEngineeringPlan?:
    | ContextEngineeringPlanLastNMessages
    | ContextEngineeringPlanNone
    | ContextEngineeringPlanAll
    | ContextEngineeringPlanUserAndAssistantMessages
    | ContextEngineeringPlanPreviousAssistantMessages
  squadId?: string
  squad?: CreateSquadDTO
  entryAssistantName?: string
  variableExtractionPlan?: VariableExtractionPlan
  squadOverrides?: AssistantOverrides
  description?: string
}
type CreateHandoffToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'handoff'
  defaultResult?: string
  destinations?: (
    | HandoffDestinationAssistant
    | HandoffDestinationDynamic
    | HandoffDestinationSquad
  )[]
  function?: OpenAIFunction
  rejectionPlan?: ToolRejectionPlan
}
type AnthropicModel = {
  messages?: OpenAIMessage[]
  tools?: (
    | CreateApiRequestToolDTO
    | CreateBashToolDTO
    | CreateCodeToolDTO
    | CreateComputerToolDTO
    | CreateDtmfToolDTO
    | CreateEndCallToolDTO
    | CreateFunctionToolDTO
    | CreateGoHighLevelCalendarAvailabilityToolDTO
    | CreateGoHighLevelCalendarEventCreateToolDTO
    | CreateGoHighLevelContactCreateToolDTO
    | CreateGoHighLevelContactGetToolDTO
    | CreateGoogleCalendarCheckAvailabilityToolDTO
    | CreateGoogleCalendarCreateEventToolDTO
    | CreateGoogleSheetsRowAppendToolDTO
    | CreateHandoffToolDTO
    | CreateMcpToolDTO
    | CreateQueryToolDTO
    | CreateSlackSendMessageToolDTO
    | CreateSmsToolDTO
    | CreateTextEditorToolDTO
    | CreateTransferCallToolDTO
    | CreateSipRequestToolDTO
    | CreateVoicemailToolDTO
  )[]
  toolIds?: string[]
  toolRefs?: ToolRef[]
  knowledgeBase?: CreateCustomKnowledgeBaseDTO
  model:
    | 'claude-3-opus-20240229'
    | 'claude-3-sonnet-20240229'
    | 'claude-3-haiku-20240307'
    | 'claude-3-5-sonnet-20240620'
    | 'claude-3-5-sonnet-20241022'
    | 'claude-3-5-haiku-20241022'
    | 'claude-3-7-sonnet-20250219'
    | 'claude-opus-4-20250514'
    | 'claude-opus-4-5-20251101'
    | 'claude-opus-4-6'
    | 'claude-sonnet-4-20250514'
    | 'claude-sonnet-4-5-20250929'
    | 'claude-sonnet-4-6'
    | 'claude-sonnet-5'
    | 'claude-haiku-4-5-20251001'
    | 'claude-haiku-5-5'
  reasoningEffort?: 'none' | 'low' | 'medium' | 'high' | 'xhigh' | 'max'
  provider: 'anthropic'
  thinking?: AnthropicThinkingConfig
  temperature?: number
  maxTokens?: number
  emotionRecognitionEnabled?: boolean
  numFastTurns?: number
}
type CreateAssistantDTO = {
  transcriber?:
    | AssemblyAITranscriber
    | AzureSpeechTranscriber
    | CustomTranscriber
    | DeepgramTranscriber
    | ElevenLabsTranscriber
    | GladiaTranscriber
    | GoogleTranscriber
    | SpeechmaticsTranscriber
    | TalkscriberTranscriber
    | OpenAITranscriber
    | CartesiaTranscriber
    | SonioxTranscriber
    | XaiTranscriber
    | Reson8Transcriber
    | VapiTranscriber
  model?:
    | AnthropicModel
    | AnthropicBedrockModel
    | AnyscaleModel
    | CerebrasModel
    | CustomLLMModel
    | DeepInfraModel
    | DeepSeekModel
    | GoogleModel
    | GroqModel
    | InflectionAIModel
    | MinimaxLLMModel
    | OpenAIModel
    | OpenRouterModel
    | PerplexityAIModel
    | PhonicModel
    | TogetherAIModel
    | XaiModel
    | VapiModel
  voice?:
    | AzureVoice
    | CartesiaVoice
    | CustomVoice
    | DeepgramVoice
    | ElevenLabsVoice
    | HumeVoice
    | LMNTVoice
    | NeuphonicVoice
    | OpenAIVoice
    | PlayHTVoice
    | WellSaidVoice
    | RimeAIVoice
    | SmallestAIVoice
    | VapiVoice
    | SesameVoice
    | InworldVoice
    | MinimaxVoice
    | XaiVoice
    | MicrosoftVoice
  firstMessage?: string
  firstMessageInterruptionsEnabled?: boolean
  firstMessageMode?:
    | 'assistant-speaks-first'
    | 'assistant-speaks-first-with-model-generated-message'
    | 'assistant-waits-for-user'
  voicemailDetection?:
    | 'off'
    | GoogleVoicemailDetectionPlan
    | OpenAIVoicemailDetectionPlan
    | TwilioVoicemailDetectionPlan
    | VapiVoicemailDetectionPlan
  clientMessages?:
    | 'conversation-update'
    | 'assistant.speechStarted'
    | 'function-call'
    | 'function-call-result'
    | 'hang'
    | 'language-changed'
    | 'metadata'
    | 'model-output'
    | 'speech-update'
    | 'status-update'
    | 'transcript'
    | 'tool-calls'
    | 'tool-calls-result'
    | 'tool.completed'
    | 'transfer-update'
    | 'user-interrupted'
    | 'voice-input'
    | 'workflow.node.started'
    | 'assistant.started'
    | 'guardrail-event'
  serverMessages?:
    | 'assistant.started'
    | 'assistant.speechStarted'
    | 'conversation-update'
    | 'end-of-call-report'
    | 'function-call'
    | 'hang'
    | 'language-changed'
    | 'language-change-detected'
    | 'model-output'
    | 'phone-call-control'
    | 'speech-update'
    | 'status-update'
    | 'transcript'
    | 'transcript[transcriptType="final"]'
    | 'tool-calls'
    | 'transfer-destination-request'
    | 'handoff-destination-request'
    | 'transfer-update'
    | 'user-interrupted'
    | 'voice-input'
    | 'chat.created'
    | 'chat.deleted'
    | 'session.created'
    | 'session.updated'
    | 'session.deleted'
    | 'call.deleted'
    | 'call.delete.failed'
    | 'call.artifact.upload'
  maxDurationSeconds?: number
  backgroundSound?: 'off' | 'office' | 'white-noise' | 'city' | 'crowd' | 'farm' | string
  modelOutputInMessagesEnabled?: boolean
  transportConfigurations?: TransportConfigurationTwilio[]
  observabilityPlan?: LangfuseObservabilityPlan
  credentials?: (
    | CreateAnthropicCredentialDTO
    | CreateAnthropicBedrockCredentialDTO
    | CreateAnyscaleCredentialDTO
    | CreateAssemblyAICredentialDTO
    | CreateAzureCredentialDTO
    | CreateAzureOpenAICredentialDTO
    | CreateByoSipTrunkCredentialDTO
    | CreateCartesiaCredentialDTO
    | CreateCerebrasCredentialDTO
    | CreateCloudflareCredentialDTO
    | CreateCustomLLMCredentialDTO
    | CreateDeepgramCredentialDTO
    | CreateDeepInfraCredentialDTO
    | CreateDeepSeekCredentialDTO
    | CreateElevenLabsCredentialDTO
    | CreateGcpCredentialDTO
    | CreateGladiaCredentialDTO
    | CreateGoHighLevelCredentialDTO
    | CreateGoogleVertexCredentialDTO
    | CreateGoogleCredentialDTO
    | CreateGroqCredentialDTO
    | CreateHumeCredentialDTO
    | CreateInflectionAICredentialDTO
    | CreateLangfuseCredentialDTO
    | CreateLmntCredentialDTO
    | CreateMakeCredentialDTO
    | CreateMistralCredentialDTO
    | CreateNeuphonicCredentialDTO
    | CreateOpenAICredentialDTO
    | CreateOpenRouterCredentialDTO
    | CreatePerplexityAICredentialDTO
    | CreatePlayHTCredentialDTO
    | CreateRimeAICredentialDTO
    | CreateRunpodCredentialDTO
    | CreateS3CredentialDTO
    | CreateS3CompatibleCredentialDTO
    | CreateSmallestAICredentialDTO
    | CreateSpeechmaticsCredentialDTO
    | CreateSonioxCredentialDTO
    | CreateReson8CredentialDTO
    | CreateSupabaseCredentialDTO
    | CreateTavusCredentialDTO
    | CreateTogetherAICredentialDTO
    | CreateTwilioCredentialDTO
    | CreateVonageCredentialDTO
    | CreateWebhookCredentialDTO
    | CreateCustomCredentialDTO
    | CreateXAiCredentialDTO
    | CreateMicrosoftCredentialDTO
    | CreateGoogleCalendarOAuth2ClientCredentialDTO
    | CreateGoogleCalendarOAuth2AuthorizationCredentialDTO
    | CreateGoogleSheetsOAuth2AuthorizationCredentialDTO
    | CreateSlackOAuth2AuthorizationCredentialDTO
    | CreateGoHighLevelMCPCredentialDTO
    | CreateInworldCredentialDTO
    | CreateMinimaxCredentialDTO
    | CreateWellSaidCredentialDTO
    | CreateEmailCredentialDTO
    | CreateSlackWebhookCredentialDTO
  )[]
  hooks?: (
    | CallHookCallEnding
    | CallHookAssistantSpeechInterrupted
    | CallHookCustomerSpeechInterrupted
    | CallHookCustomerSpeechTimeout
    | SessionCreatedHook
  )[]
  name?: string
  voicemailMessage?: string
  endCallMessage?: string
  endCallPhrases?: string[]
  compliancePlan?: CompliancePlan
  metadata?: { [key: string]: unknown }
  backgroundSpeechDenoisingPlan?: BackgroundSpeechDenoisingPlan
  analysisPlan?: AnalysisPlan
  artifactPlan?: ArtifactPlan
  startSpeakingPlan?: StartSpeakingPlan
  stopSpeakingPlan?: StopSpeakingPlan
  monitorPlan?: MonitorPlan
  credentialIds?: string[]
  server?: Server
  keypadInputPlan?: KeypadInputPlan
}
type ModelDeprecationNotice = {
  slot: string
  provider: string
  model: string
  deprecationDate: string
  retirementDate: string
  replacementStatus: 'available' | 'manual-action-required'
  replacementModel?: string
}
type AssistantFallbackWarning = {
  code:
    | 'fallback-voices-empty'
    | 'fallback-voice-same-provider'
    | 'fallback-voice-language-unsupported'
    | 'fallback-voice-invalid'
    | 'fallback-transcribers-empty'
    | 'fallback-transcriber-same-provider'
    | 'fallback-transcriber-language-unsupported'
  slot: string
  message: string
}
type AssistantSaveResponse = {
  transcriber?:
    | AssemblyAITranscriber
    | AzureSpeechTranscriber
    | CustomTranscriber
    | DeepgramTranscriber
    | ElevenLabsTranscriber
    | GladiaTranscriber
    | GoogleTranscriber
    | SpeechmaticsTranscriber
    | TalkscriberTranscriber
    | OpenAITranscriber
    | CartesiaTranscriber
    | SonioxTranscriber
    | XaiTranscriber
    | Reson8Transcriber
    | VapiTranscriber
  model?:
    | AnthropicModel
    | AnthropicBedrockModel
    | AnyscaleModel
    | CerebrasModel
    | CustomLLMModel
    | DeepInfraModel
    | DeepSeekModel
    | GoogleModel
    | GroqModel
    | InflectionAIModel
    | MinimaxLLMModel
    | OpenAIModel
    | OpenRouterModel
    | PerplexityAIModel
    | PhonicModel
    | TogetherAIModel
    | XaiModel
    | VapiModel
  voice?:
    | AzureVoice
    | CartesiaVoice
    | CustomVoice
    | DeepgramVoice
    | ElevenLabsVoice
    | HumeVoice
    | LMNTVoice
    | NeuphonicVoice
    | OpenAIVoice
    | PlayHTVoice
    | WellSaidVoice
    | RimeAIVoice
    | SmallestAIVoice
    | VapiVoice
    | SesameVoice
    | InworldVoice
    | MinimaxVoice
    | XaiVoice
    | MicrosoftVoice
  firstMessage?: string
  firstMessageInterruptionsEnabled?: boolean
  firstMessageMode?:
    | 'assistant-speaks-first'
    | 'assistant-speaks-first-with-model-generated-message'
    | 'assistant-waits-for-user'
  voicemailDetection?:
    | 'off'
    | GoogleVoicemailDetectionPlan
    | OpenAIVoicemailDetectionPlan
    | TwilioVoicemailDetectionPlan
    | VapiVoicemailDetectionPlan
  clientMessages?:
    | 'conversation-update'
    | 'assistant.speechStarted'
    | 'function-call'
    | 'function-call-result'
    | 'hang'
    | 'language-changed'
    | 'metadata'
    | 'model-output'
    | 'speech-update'
    | 'status-update'
    | 'transcript'
    | 'tool-calls'
    | 'tool-calls-result'
    | 'tool.completed'
    | 'transfer-update'
    | 'user-interrupted'
    | 'voice-input'
    | 'workflow.node.started'
    | 'assistant.started'
    | 'guardrail-event'
  serverMessages?:
    | 'assistant.started'
    | 'assistant.speechStarted'
    | 'conversation-update'
    | 'end-of-call-report'
    | 'function-call'
    | 'hang'
    | 'language-changed'
    | 'language-change-detected'
    | 'model-output'
    | 'phone-call-control'
    | 'speech-update'
    | 'status-update'
    | 'transcript'
    | 'transcript[transcriptType="final"]'
    | 'tool-calls'
    | 'transfer-destination-request'
    | 'handoff-destination-request'
    | 'transfer-update'
    | 'user-interrupted'
    | 'voice-input'
    | 'chat.created'
    | 'chat.deleted'
    | 'session.created'
    | 'session.updated'
    | 'session.deleted'
    | 'call.deleted'
    | 'call.delete.failed'
    | 'call.artifact.upload'
  maxDurationSeconds?: number
  backgroundSound?: 'off' | 'office' | 'white-noise' | 'city' | 'crowd' | 'farm' | string
  modelOutputInMessagesEnabled?: boolean
  transportConfigurations?: TransportConfigurationTwilio[]
  observabilityPlan?: LangfuseObservabilityPlan
  credentials?: (
    | CreateAnthropicCredentialDTO
    | CreateAnthropicBedrockCredentialDTO
    | CreateAnyscaleCredentialDTO
    | CreateAssemblyAICredentialDTO
    | CreateAzureCredentialDTO
    | CreateAzureOpenAICredentialDTO
    | CreateByoSipTrunkCredentialDTO
    | CreateCartesiaCredentialDTO
    | CreateCerebrasCredentialDTO
    | CreateCloudflareCredentialDTO
    | CreateCustomLLMCredentialDTO
    | CreateDeepgramCredentialDTO
    | CreateDeepInfraCredentialDTO
    | CreateDeepSeekCredentialDTO
    | CreateElevenLabsCredentialDTO
    | CreateGcpCredentialDTO
    | CreateGladiaCredentialDTO
    | CreateGoHighLevelCredentialDTO
    | CreateGoogleVertexCredentialDTO
    | CreateGoogleCredentialDTO
    | CreateGroqCredentialDTO
    | CreateHumeCredentialDTO
    | CreateInflectionAICredentialDTO
    | CreateLangfuseCredentialDTO
    | CreateLmntCredentialDTO
    | CreateMakeCredentialDTO
    | CreateMistralCredentialDTO
    | CreateNeuphonicCredentialDTO
    | CreateOpenAICredentialDTO
    | CreateOpenRouterCredentialDTO
    | CreatePerplexityAICredentialDTO
    | CreatePlayHTCredentialDTO
    | CreateRimeAICredentialDTO
    | CreateRunpodCredentialDTO
    | CreateS3CredentialDTO
    | CreateS3CompatibleCredentialDTO
    | CreateSmallestAICredentialDTO
    | CreateSpeechmaticsCredentialDTO
    | CreateSonioxCredentialDTO
    | CreateReson8CredentialDTO
    | CreateSupabaseCredentialDTO
    | CreateTavusCredentialDTO
    | CreateTogetherAICredentialDTO
    | CreateTwilioCredentialDTO
    | CreateVonageCredentialDTO
    | CreateWebhookCredentialDTO
    | CreateCustomCredentialDTO
    | CreateXAiCredentialDTO
    | CreateMicrosoftCredentialDTO
    | CreateGoogleCalendarOAuth2ClientCredentialDTO
    | CreateGoogleCalendarOAuth2AuthorizationCredentialDTO
    | CreateGoogleSheetsOAuth2AuthorizationCredentialDTO
    | CreateSlackOAuth2AuthorizationCredentialDTO
    | CreateGoHighLevelMCPCredentialDTO
    | CreateInworldCredentialDTO
    | CreateMinimaxCredentialDTO
    | CreateWellSaidCredentialDTO
    | CreateEmailCredentialDTO
    | CreateSlackWebhookCredentialDTO
  )[]
  hooks?: (
    | CallHookCallEnding
    | CallHookAssistantSpeechInterrupted
    | CallHookCustomerSpeechInterrupted
    | CallHookCustomerSpeechTimeout
    | SessionCreatedHook
  )[]
  latestVersion?: string | null
  modelDeprecations?: ModelDeprecationNotice[]
  fallbackWarnings?: AssistantFallbackWarning[]
  name?: string
  voicemailMessage?: string
  endCallMessage?: string
  endCallPhrases?: string[]
  compliancePlan?: CompliancePlan
  metadata?: { [key: string]: unknown }
  backgroundSpeechDenoisingPlan?: BackgroundSpeechDenoisingPlan
  analysisPlan?: AnalysisPlan
  artifactPlan?: ArtifactPlan
  startSpeakingPlan?: StartSpeakingPlan
  stopSpeakingPlan?: StopSpeakingPlan
  monitorPlan?: MonitorPlan
  credentialIds?: string[]
  server?: Server
  keypadInputPlan?: KeypadInputPlan
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
}
type Assistant = {
  transcriber?:
    | AssemblyAITranscriber
    | AzureSpeechTranscriber
    | CustomTranscriber
    | DeepgramTranscriber
    | ElevenLabsTranscriber
    | GladiaTranscriber
    | GoogleTranscriber
    | SpeechmaticsTranscriber
    | TalkscriberTranscriber
    | OpenAITranscriber
    | CartesiaTranscriber
    | SonioxTranscriber
    | XaiTranscriber
    | Reson8Transcriber
    | VapiTranscriber
  model?:
    | AnthropicModel
    | AnthropicBedrockModel
    | AnyscaleModel
    | CerebrasModel
    | CustomLLMModel
    | DeepInfraModel
    | DeepSeekModel
    | GoogleModel
    | GroqModel
    | InflectionAIModel
    | MinimaxLLMModel
    | OpenAIModel
    | OpenRouterModel
    | PerplexityAIModel
    | PhonicModel
    | TogetherAIModel
    | XaiModel
    | VapiModel
  voice?:
    | AzureVoice
    | CartesiaVoice
    | CustomVoice
    | DeepgramVoice
    | ElevenLabsVoice
    | HumeVoice
    | LMNTVoice
    | NeuphonicVoice
    | OpenAIVoice
    | PlayHTVoice
    | WellSaidVoice
    | RimeAIVoice
    | SmallestAIVoice
    | VapiVoice
    | SesameVoice
    | InworldVoice
    | MinimaxVoice
    | XaiVoice
    | MicrosoftVoice
  firstMessage?: string
  firstMessageInterruptionsEnabled?: boolean
  firstMessageMode?:
    | 'assistant-speaks-first'
    | 'assistant-speaks-first-with-model-generated-message'
    | 'assistant-waits-for-user'
  voicemailDetection?:
    | 'off'
    | GoogleVoicemailDetectionPlan
    | OpenAIVoicemailDetectionPlan
    | TwilioVoicemailDetectionPlan
    | VapiVoicemailDetectionPlan
  clientMessages?:
    | 'conversation-update'
    | 'assistant.speechStarted'
    | 'function-call'
    | 'function-call-result'
    | 'hang'
    | 'language-changed'
    | 'metadata'
    | 'model-output'
    | 'speech-update'
    | 'status-update'
    | 'transcript'
    | 'tool-calls'
    | 'tool-calls-result'
    | 'tool.completed'
    | 'transfer-update'
    | 'user-interrupted'
    | 'voice-input'
    | 'workflow.node.started'
    | 'assistant.started'
    | 'guardrail-event'
  serverMessages?:
    | 'assistant.started'
    | 'assistant.speechStarted'
    | 'conversation-update'
    | 'end-of-call-report'
    | 'function-call'
    | 'hang'
    | 'language-changed'
    | 'language-change-detected'
    | 'model-output'
    | 'phone-call-control'
    | 'speech-update'
    | 'status-update'
    | 'transcript'
    | 'transcript[transcriptType="final"]'
    | 'tool-calls'
    | 'transfer-destination-request'
    | 'handoff-destination-request'
    | 'transfer-update'
    | 'user-interrupted'
    | 'voice-input'
    | 'chat.created'
    | 'chat.deleted'
    | 'session.created'
    | 'session.updated'
    | 'session.deleted'
    | 'call.deleted'
    | 'call.delete.failed'
    | 'call.artifact.upload'
  maxDurationSeconds?: number
  backgroundSound?: 'off' | 'office' | 'white-noise' | 'city' | 'crowd' | 'farm' | string
  modelOutputInMessagesEnabled?: boolean
  transportConfigurations?: TransportConfigurationTwilio[]
  observabilityPlan?: LangfuseObservabilityPlan
  credentials?: (
    | CreateAnthropicCredentialDTO
    | CreateAnthropicBedrockCredentialDTO
    | CreateAnyscaleCredentialDTO
    | CreateAssemblyAICredentialDTO
    | CreateAzureCredentialDTO
    | CreateAzureOpenAICredentialDTO
    | CreateByoSipTrunkCredentialDTO
    | CreateCartesiaCredentialDTO
    | CreateCerebrasCredentialDTO
    | CreateCloudflareCredentialDTO
    | CreateCustomLLMCredentialDTO
    | CreateDeepgramCredentialDTO
    | CreateDeepInfraCredentialDTO
    | CreateDeepSeekCredentialDTO
    | CreateElevenLabsCredentialDTO
    | CreateGcpCredentialDTO
    | CreateGladiaCredentialDTO
    | CreateGoHighLevelCredentialDTO
    | CreateGoogleVertexCredentialDTO
    | CreateGoogleCredentialDTO
    | CreateGroqCredentialDTO
    | CreateHumeCredentialDTO
    | CreateInflectionAICredentialDTO
    | CreateLangfuseCredentialDTO
    | CreateLmntCredentialDTO
    | CreateMakeCredentialDTO
    | CreateMistralCredentialDTO
    | CreateNeuphonicCredentialDTO
    | CreateOpenAICredentialDTO
    | CreateOpenRouterCredentialDTO
    | CreatePerplexityAICredentialDTO
    | CreatePlayHTCredentialDTO
    | CreateRimeAICredentialDTO
    | CreateRunpodCredentialDTO
    | CreateS3CredentialDTO
    | CreateS3CompatibleCredentialDTO
    | CreateSmallestAICredentialDTO
    | CreateSpeechmaticsCredentialDTO
    | CreateSonioxCredentialDTO
    | CreateReson8CredentialDTO
    | CreateSupabaseCredentialDTO
    | CreateTavusCredentialDTO
    | CreateTogetherAICredentialDTO
    | CreateTwilioCredentialDTO
    | CreateVonageCredentialDTO
    | CreateWebhookCredentialDTO
    | CreateCustomCredentialDTO
    | CreateXAiCredentialDTO
    | CreateMicrosoftCredentialDTO
    | CreateGoogleCalendarOAuth2ClientCredentialDTO
    | CreateGoogleCalendarOAuth2AuthorizationCredentialDTO
    | CreateGoogleSheetsOAuth2AuthorizationCredentialDTO
    | CreateSlackOAuth2AuthorizationCredentialDTO
    | CreateGoHighLevelMCPCredentialDTO
    | CreateInworldCredentialDTO
    | CreateMinimaxCredentialDTO
    | CreateWellSaidCredentialDTO
    | CreateEmailCredentialDTO
    | CreateSlackWebhookCredentialDTO
  )[]
  hooks?: (
    | CallHookCallEnding
    | CallHookAssistantSpeechInterrupted
    | CallHookCustomerSpeechInterrupted
    | CallHookCustomerSpeechTimeout
    | SessionCreatedHook
  )[]
  latestVersion?: string | null
  modelDeprecations?: ModelDeprecationNotice[]
  name?: string
  voicemailMessage?: string
  endCallMessage?: string
  endCallPhrases?: string[]
  compliancePlan?: CompliancePlan
  metadata?: { [key: string]: unknown }
  backgroundSpeechDenoisingPlan?: BackgroundSpeechDenoisingPlan
  analysisPlan?: AnalysisPlan
  artifactPlan?: ArtifactPlan
  startSpeakingPlan?: StartSpeakingPlan
  stopSpeakingPlan?: StopSpeakingPlan
  monitorPlan?: MonitorPlan
  credentialIds?: string[]
  server?: Server
  keypadInputPlan?: KeypadInputPlan
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
}
type UpdateAssistantDTO = {
  transcriber?:
    | AssemblyAITranscriber
    | AzureSpeechTranscriber
    | CustomTranscriber
    | DeepgramTranscriber
    | ElevenLabsTranscriber
    | GladiaTranscriber
    | GoogleTranscriber
    | SpeechmaticsTranscriber
    | TalkscriberTranscriber
    | OpenAITranscriber
    | CartesiaTranscriber
    | SonioxTranscriber
    | XaiTranscriber
    | Reson8Transcriber
    | VapiTranscriber
  model?:
    | AnthropicModel
    | AnthropicBedrockModel
    | AnyscaleModel
    | CerebrasModel
    | CustomLLMModel
    | DeepInfraModel
    | DeepSeekModel
    | GoogleModel
    | GroqModel
    | InflectionAIModel
    | MinimaxLLMModel
    | OpenAIModel
    | OpenRouterModel
    | PerplexityAIModel
    | PhonicModel
    | TogetherAIModel
    | XaiModel
    | VapiModel
  voice?:
    | AzureVoice
    | CartesiaVoice
    | CustomVoice
    | DeepgramVoice
    | ElevenLabsVoice
    | HumeVoice
    | LMNTVoice
    | NeuphonicVoice
    | OpenAIVoice
    | PlayHTVoice
    | WellSaidVoice
    | RimeAIVoice
    | SmallestAIVoice
    | VapiVoice
    | SesameVoice
    | InworldVoice
    | MinimaxVoice
    | XaiVoice
    | MicrosoftVoice
  firstMessage?: string
  firstMessageInterruptionsEnabled?: boolean
  firstMessageMode?:
    | 'assistant-speaks-first'
    | 'assistant-speaks-first-with-model-generated-message'
    | 'assistant-waits-for-user'
  voicemailDetection?:
    | 'off'
    | GoogleVoicemailDetectionPlan
    | OpenAIVoicemailDetectionPlan
    | TwilioVoicemailDetectionPlan
    | VapiVoicemailDetectionPlan
  clientMessages?:
    | 'conversation-update'
    | 'assistant.speechStarted'
    | 'function-call'
    | 'function-call-result'
    | 'hang'
    | 'language-changed'
    | 'metadata'
    | 'model-output'
    | 'speech-update'
    | 'status-update'
    | 'transcript'
    | 'tool-calls'
    | 'tool-calls-result'
    | 'tool.completed'
    | 'transfer-update'
    | 'user-interrupted'
    | 'voice-input'
    | 'workflow.node.started'
    | 'assistant.started'
    | 'guardrail-event'
  serverMessages?:
    | 'assistant.started'
    | 'assistant.speechStarted'
    | 'conversation-update'
    | 'end-of-call-report'
    | 'function-call'
    | 'hang'
    | 'language-changed'
    | 'language-change-detected'
    | 'model-output'
    | 'phone-call-control'
    | 'speech-update'
    | 'status-update'
    | 'transcript'
    | 'transcript[transcriptType="final"]'
    | 'tool-calls'
    | 'transfer-destination-request'
    | 'handoff-destination-request'
    | 'transfer-update'
    | 'user-interrupted'
    | 'voice-input'
    | 'chat.created'
    | 'chat.deleted'
    | 'session.created'
    | 'session.updated'
    | 'session.deleted'
    | 'call.deleted'
    | 'call.delete.failed'
    | 'call.artifact.upload'
  maxDurationSeconds?: number
  backgroundSound?: 'off' | 'office' | 'white-noise' | 'city' | 'crowd' | 'farm' | string
  modelOutputInMessagesEnabled?: boolean
  transportConfigurations?: TransportConfigurationTwilio[]
  observabilityPlan?: LangfuseObservabilityPlan
  credentials?: (
    | CreateAnthropicCredentialDTO
    | CreateAnthropicBedrockCredentialDTO
    | CreateAnyscaleCredentialDTO
    | CreateAssemblyAICredentialDTO
    | CreateAzureCredentialDTO
    | CreateAzureOpenAICredentialDTO
    | CreateByoSipTrunkCredentialDTO
    | CreateCartesiaCredentialDTO
    | CreateCerebrasCredentialDTO
    | CreateCloudflareCredentialDTO
    | CreateCustomLLMCredentialDTO
    | CreateDeepgramCredentialDTO
    | CreateDeepInfraCredentialDTO
    | CreateDeepSeekCredentialDTO
    | CreateElevenLabsCredentialDTO
    | CreateGcpCredentialDTO
    | CreateGladiaCredentialDTO
    | CreateGoHighLevelCredentialDTO
    | CreateGoogleVertexCredentialDTO
    | CreateGoogleCredentialDTO
    | CreateGroqCredentialDTO
    | CreateHumeCredentialDTO
    | CreateInflectionAICredentialDTO
    | CreateLangfuseCredentialDTO
    | CreateLmntCredentialDTO
    | CreateMakeCredentialDTO
    | CreateMistralCredentialDTO
    | CreateNeuphonicCredentialDTO
    | CreateOpenAICredentialDTO
    | CreateOpenRouterCredentialDTO
    | CreatePerplexityAICredentialDTO
    | CreatePlayHTCredentialDTO
    | CreateRimeAICredentialDTO
    | CreateRunpodCredentialDTO
    | CreateS3CredentialDTO
    | CreateS3CompatibleCredentialDTO
    | CreateSmallestAICredentialDTO
    | CreateSpeechmaticsCredentialDTO
    | CreateSonioxCredentialDTO
    | CreateReson8CredentialDTO
    | CreateSupabaseCredentialDTO
    | CreateTavusCredentialDTO
    | CreateTogetherAICredentialDTO
    | CreateTwilioCredentialDTO
    | CreateVonageCredentialDTO
    | CreateWebhookCredentialDTO
    | CreateCustomCredentialDTO
    | CreateXAiCredentialDTO
    | CreateMicrosoftCredentialDTO
    | CreateGoogleCalendarOAuth2ClientCredentialDTO
    | CreateGoogleCalendarOAuth2AuthorizationCredentialDTO
    | CreateGoogleSheetsOAuth2AuthorizationCredentialDTO
    | CreateSlackOAuth2AuthorizationCredentialDTO
    | CreateGoHighLevelMCPCredentialDTO
    | CreateInworldCredentialDTO
    | CreateMinimaxCredentialDTO
    | CreateWellSaidCredentialDTO
    | CreateEmailCredentialDTO
    | CreateSlackWebhookCredentialDTO
  )[]
  hooks?: (
    | CallHookCallEnding
    | CallHookAssistantSpeechInterrupted
    | CallHookCustomerSpeechInterrupted
    | CallHookCustomerSpeechTimeout
    | SessionCreatedHook
  )[]
  name?: string
  voicemailMessage?: string
  endCallMessage?: string
  endCallPhrases?: string[]
  compliancePlan?: CompliancePlan
  metadata?: { [key: string]: unknown }
  backgroundSpeechDenoisingPlan?: BackgroundSpeechDenoisingPlan
  analysisPlan?: AnalysisPlan
  artifactPlan?: ArtifactPlan
  startSpeakingPlan?: StartSpeakingPlan
  stopSpeakingPlan?: StopSpeakingPlan
  monitorPlan?: MonitorPlan
  credentialIds?: string[]
  server?: Server
  keypadInputPlan?: KeypadInputPlan
}
type AssistantManagedVapiAgentsDTO = { agentId: string; agentUrl: string; mcpUrl: string }
type AssistantManagedConflictResponseDTO = {
  error: 'assistant_managed_by_vapi_agents'
  message: string
  vapiAgents: AssistantManagedVapiAgentsDTO
}
type AssistantPinnedConflictResponseDTO = { error: 'assistant_pinned'; message: string }
type Squad = {
  latestVersion?: string | null
  modelDeprecations?: ModelDeprecationNotice[]
  name?: string
  members: SquadMemberDTO[]
  membersOverrides?: AssistantOverrides
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
}
type UpdateSquadDTO = {
  name?: string
  members: SquadMemberDTO[]
  membersOverrides?: AssistantOverrides
}
type AudioFormat = { sampleRate: number; format: 'pcm_s16le' | 'mulaw'; container?: 'raw' }
type VapiWebsocketTransport = {
  conversationType?: 'voice'
  provider: 'vapi.websocket'
  audioFormat?: AudioFormat
}
type VonageTransport = {
  conversationType?: 'voice'
  provider: 'vonage'
  conversationUUID?: string
  callUUID?: string
}
type TwilioTransport = {
  conversationType?: 'voice'
  provider: 'twilio'
  accountSid?: string
  callSid?: string
  callToken?: string
  forwardedFrom?: string
}
type VapiSipTransport = {
  conversationType?: 'voice'
  provider: 'vapi.sip'
  dialTimeout?: number
  sbcCallSid?: string
  callSid?: string
}
type TelnyxTransport = {
  conversationType?: 'voice'
  provider: 'telnyx'
  callControlId?: string
  callLegId?: string
  callSessionId?: string
}
type VapiWebCallTransport = {
  conversationType?: 'voice'
  provider: 'daily'
  roomDeleteOnUserLeaveEnabled?: boolean
  callToken?: string
  callUrl?: string
  callSipUri?: string
}
type CreateCustomerDTO = {
  numberE164CheckEnabled?: boolean
  extension?: string
  assistantOverrides?: AssistantOverrides
  squadOverrides?: AssistantOverrides
  number?: string
  sipUri?: string
  name?: string
  email?: string
  externalId?: string
}
type SchedulePlan = { earliestAt: string; latestAt?: string }
type CreateWorkflowDTO = {
  nodes: (ConversationNode | ToolNode)[]
  model?:
    | WorkflowOpenAIModel
    | WorkflowAnthropicModel
    | WorkflowAnthropicBedrockModel
    | WorkflowGoogleModel
    | WorkflowCustomModel
  transcriber?:
    | AssemblyAITranscriber
    | AzureSpeechTranscriber
    | CustomTranscriber
    | DeepgramTranscriber
    | ElevenLabsTranscriber
    | GladiaTranscriber
    | GoogleTranscriber
    | SpeechmaticsTranscriber
    | TalkscriberTranscriber
    | OpenAITranscriber
    | CartesiaTranscriber
    | SonioxTranscriber
    | XaiTranscriber
    | Reson8Transcriber
    | VapiTranscriber
  voice?:
    | AzureVoice
    | CartesiaVoice
    | CustomVoice
    | DeepgramVoice
    | ElevenLabsVoice
    | HumeVoice
    | LMNTVoice
    | NeuphonicVoice
    | OpenAIVoice
    | PlayHTVoice
    | WellSaidVoice
    | RimeAIVoice
    | SmallestAIVoice
    | VapiVoice
    | SesameVoice
    | InworldVoice
    | MinimaxVoice
    | XaiVoice
    | MicrosoftVoice
  observabilityPlan?: LangfuseObservabilityPlan
  backgroundSound?: 'off' | 'office' | 'white-noise' | 'city' | 'crowd' | 'farm' | string
  hooks?: (
    | CallHookCallEnding
    | CallHookAssistantSpeechInterrupted
    | CallHookCustomerSpeechInterrupted
    | CallHookCustomerSpeechTimeout
    | CallHookModelResponseTimeout
  )[]
  credentials?: (
    | CreateAnthropicCredentialDTO
    | CreateAnthropicBedrockCredentialDTO
    | CreateAnyscaleCredentialDTO
    | CreateAssemblyAICredentialDTO
    | CreateAzureCredentialDTO
    | CreateAzureOpenAICredentialDTO
    | CreateByoSipTrunkCredentialDTO
    | CreateCartesiaCredentialDTO
    | CreateCerebrasCredentialDTO
    | CreateCloudflareCredentialDTO
    | CreateCustomLLMCredentialDTO
    | CreateDeepgramCredentialDTO
    | CreateDeepInfraCredentialDTO
    | CreateDeepSeekCredentialDTO
    | CreateElevenLabsCredentialDTO
    | CreateGcpCredentialDTO
    | CreateGladiaCredentialDTO
    | CreateGoHighLevelCredentialDTO
    | CreateGoogleVertexCredentialDTO
    | CreateGoogleCredentialDTO
    | CreateGroqCredentialDTO
    | CreateHumeCredentialDTO
    | CreateInflectionAICredentialDTO
    | CreateLangfuseCredentialDTO
    | CreateLmntCredentialDTO
    | CreateMakeCredentialDTO
    | CreateMistralCredentialDTO
    | CreateNeuphonicCredentialDTO
    | CreateOpenAICredentialDTO
    | CreateOpenRouterCredentialDTO
    | CreatePerplexityAICredentialDTO
    | CreatePlayHTCredentialDTO
    | CreateRimeAICredentialDTO
    | CreateRunpodCredentialDTO
    | CreateS3CredentialDTO
    | CreateS3CompatibleCredentialDTO
    | CreateSmallestAICredentialDTO
    | CreateSpeechmaticsCredentialDTO
    | CreateSonioxCredentialDTO
    | CreateReson8CredentialDTO
    | CreateSupabaseCredentialDTO
    | CreateTavusCredentialDTO
    | CreateTogetherAICredentialDTO
    | CreateTwilioCredentialDTO
    | CreateVonageCredentialDTO
    | CreateWebhookCredentialDTO
    | CreateCustomCredentialDTO
    | CreateXAiCredentialDTO
    | CreateMicrosoftCredentialDTO
    | CreateGoogleCalendarOAuth2ClientCredentialDTO
    | CreateGoogleCalendarOAuth2AuthorizationCredentialDTO
    | CreateGoogleSheetsOAuth2AuthorizationCredentialDTO
    | CreateSlackOAuth2AuthorizationCredentialDTO
    | CreateGoHighLevelMCPCredentialDTO
    | CreateInworldCredentialDTO
    | CreateMinimaxCredentialDTO
    | CreateWellSaidCredentialDTO
    | CreateEmailCredentialDTO
    | CreateSlackWebhookCredentialDTO
  )[]
  voicemailDetection?:
    | 'off'
    | GoogleVoicemailDetectionPlan
    | OpenAIVoicemailDetectionPlan
    | TwilioVoicemailDetectionPlan
    | VapiVoicemailDetectionPlan
  maxDurationSeconds?: number
  name: string
  edges: Edge[]
  globalPrompt?: string
  server?: Server
  compliancePlan?: CompliancePlan
  analysisPlan?: AnalysisPlan
  artifactPlan?: ArtifactPlan
  startSpeakingPlan?: StartSpeakingPlan
  stopSpeakingPlan?: StopSpeakingPlan
  monitorPlan?: MonitorPlan
  backgroundSpeechDenoisingPlan?: BackgroundSpeechDenoisingPlan
  credentialIds?: string[]
  keypadInputPlan?: KeypadInputPlan
  voicemailMessage?: string
}
type WorkflowOverrides = { variableValues?: { [key: string]: unknown } }
type PhoneNumberCallRingingHookFilter = { type: 'startsWith'; key: 'number'; startsWith: string[] }
type TransferPhoneNumberHookAction = {
  type: 'transfer'
  destination?: TransferDestinationNumber | TransferDestinationSip
}
type SayPhoneNumberHookAction = { type: 'say'; exact: string }
type PhoneNumberHookCallRinging = {
  on: 'call.ringing'
  filters?: PhoneNumberCallRingingHookFilter[]
  do: (TransferPhoneNumberHookAction | SayPhoneNumberHookAction)[]
}
type PhoneNumberCallEndingHookFilter = {
  type: 'oneOf'
  key: 'call.endedReason'
  oneOf:
    | 'assistant-request-failed'
    | 'assistant-request-returned-error'
    | 'assistant-request-returned-unspeakable-error'
    | 'assistant-request-returned-invalid-assistant'
    | 'assistant-request-returned-no-assistant'
    | 'assistant-request-returned-forwarding-phone-number'
}
type PhoneNumberHookCallEnding = {
  on: 'call.ending'
  filters?: PhoneNumberCallEndingHookFilter[]
  do?: TransferPhoneNumberHookAction | SayPhoneNumberHookAction
}
type ImportTwilioPhoneNumberDTO = {
  fallbackDestination?: TransferDestinationNumber | TransferDestinationSip
  hooks?: (PhoneNumberHookCallRinging | PhoneNumberHookCallEnding)[]
  smsEnabled?: boolean
  twilioPhoneNumber: string
  twilioAccountSid: string
  twilioAuthToken?: string
  twilioApiKey?: string
  twilioApiSecret?: string
  name?: string
  assistantId?: string
  workflowId?: string
  squadId?: string
  server?: Server
}
type CreateCallDTO = {
  assistantVersion?: string | null
  squadVersion?: string | null
  transport?:
    | VapiWebsocketTransport
    | VonageTransport
    | TwilioTransport
    | VapiSipTransport
    | TelnyxTransport
    | VapiWebCallTransport
  customers?: CreateCustomerDTO[]
  name?: string
  schedulePlan?: SchedulePlan
  assistantId?: string
  assistant?: TransientAssistantDTO
  assistantOverrides?: AssistantOverrides
  squadId?: string
  squad?: CreateSquadDTO
  squadOverrides?: AssistantOverrides
  workflowId?: string
  workflow?: CreateWorkflowDTO
  workflowOverrides?: WorkflowOverrides
  phoneNumberId?: string
  phoneNumber?: ImportTwilioPhoneNumberDTO
  customerId?: string
  customer?: CreateCustomerDTO
}
type TransportCost = {
  type: 'transport'
  provider?: 'daily' | 'vapi.websocket' | 'twilio' | 'vonage' | 'telnyx' | 'vapi.sip'
  minutes: number
  cost: number
}
type TranscriberCost = {
  type: 'transcriber'
  transcriber: { [key: string]: unknown }
  minutes: number
  cost: number
}
type ModelCostServiceTierBreakdown = {
  serviceTier?: string
  cost: number
  promptTokens: number
  completionTokens: number
  cachedPromptTokens?: number
  reasoningTokens?: number
}
type ModelCost = {
  type: 'model'
  seconds?: number
  usageComplete?: boolean
  model: { [key: string]: unknown }
  promptTokens: number
  completionTokens: number
  cachedPromptTokens?: number
  reasoningTokens?: number
  serviceTierBreakdown?: ModelCostServiceTierBreakdown[]
  cost: number
}
type VoiceCost = {
  type: 'voice'
  voice: { [key: string]: unknown }
  characters: number
  cost: number
}
type VapiCost = { type: 'vapi'; subType: 'normal' | 'overage'; minutes: number; cost: number }
type VoicemailDetectionCost = {
  type: 'voicemail-detection'
  model: { [key: string]: unknown }
  provider: 'twilio' | 'google' | 'openai' | 'vapi'
  promptTextTokens: number
  promptAudioTokens: number
  completionTextTokens: number
  completionAudioTokens: number
  cost: number
}
type StructuredOutputCostBreakdown = {
  structuredOutputId: string
  name: string
  cost: number
  promptTokens: number
  completionTokens: number
  cachedPromptTokens?: number
  reasoningTokens?: number
}
type AnalysisCost = {
  type: 'analysis'
  analysisType: 'summary' | 'structuredData' | 'successEvaluation' | 'structuredOutput'
  model: { [key: string]: unknown }
  promptTokens: number
  completionTokens: number
  cachedPromptTokens?: number
  reasoningTokens?: number
  structuredOutputBreakdown?: StructuredOutputCostBreakdown[]
  cost: number
}
type KnowledgeBaseCost = {
  type: 'knowledge-base'
  model: { [key: string]: unknown }
  promptTokens: number
  completionTokens: number
  cost: number
}
type BotMessage = {
  role: string
  message: string
  time: number
  endTime: number
  secondsFromStart: number
  source?: string
  duration?: number
  assistantName?: string
  assistantId?: string
}
type ToolCallMessage = {
  role: string
  toolCalls: { [key: string]: unknown }[]
  message: string
  time: number
  secondsFromStart: number
}
type ToolCallResultMessageWarning = {
  type: 'oversized-tool-response'
  tokenCount: number
  threshold: number
}
type ToolCallResultMessage = {
  role: string
  toolCallId: string
  name: string
  result: string
  time: number
  secondsFromStart: number
  metadata?: { [key: string]: unknown }
  warnings?: ToolCallResultMessageWarning[]
}
type TransientTwilioPhoneNumber = {
  fallbackDestination?: TransferDestinationNumber | TransferDestinationSip
  hooks?: (PhoneNumberHookCallRinging | PhoneNumberHookCallEnding)[]
  smsEnabled?: boolean
  name?: string
  assistantId?: string
  workflowId?: string
  squadId?: string
  server?: Server
  twilioPhoneNumber: string
  twilioAccountSid: string
}
type AnalysisCostBreakdown = {
  summary?: number
  summaryPromptTokens?: number
  summaryCompletionTokens?: number
  summaryCachedPromptTokens?: number
  structuredData?: number
  structuredDataPromptTokens?: number
  structuredDataCompletionTokens?: number
  structuredDataCachedPromptTokens?: number
  successEvaluation?: number
  successEvaluationPromptTokens?: number
  successEvaluationCompletionTokens?: number
  successEvaluationCachedPromptTokens?: number
  structuredOutput?: number
  structuredOutputPromptTokens?: number
  structuredOutputCompletionTokens?: number
  structuredOutputCachedPromptTokens?: number
}
type CostBreakdown = {
  transport?: number
  stt?: number
  llm?: number
  tts?: number
  vapi?: number
  chat?: number
  total?: number
  llmPromptTokens?: number
  llmCompletionTokens?: number
  llmCachedPromptTokens?: number
  ttsCharacters?: number
  analysisCostBreakdown?: AnalysisCostBreakdown
}
type Analysis = {
  summary?: string
  structuredData?: { [key: string]: unknown }
  structuredDataMulti?: { [key: string]: unknown }[]
  successEvaluation?: string
}
type MonitorResult = { monitorId: string; filterPassed: boolean }
type Monitor = { monitors?: MonitorResult[]; listenUrl?: string; controlUrl?: string }
type SkippedStructuredOutput = {
  name: string
  unmetCondition: MinMessagesCondition | MinCallDurationCondition | EndedReasonCondition
}
type TransferArtifact = {
  destination: TransferDestinationNumber | TransferDestinationSip
  mode?:
    | 'blind-transfer'
    | 'blind-transfer-add-summary-to-sip-header'
    | 'warm-transfer-say-message'
    | 'warm-transfer-say-summary'
    | 'warm-transfer-twiml'
    | 'warm-transfer-wait-for-operator-to-speak-first-and-then-say-message'
    | 'warm-transfer-wait-for-operator-to-speak-first-and-then-say-summary'
    | 'warm-transfer-experimental'
  transcript?: string
  status?: 'connected' | 'no-answer' | 'busy' | 'voicemail' | 'failed' | 'completed' | 'cancelled'
  messages?: (UserMessage | SystemMessage | BotMessage | ToolCallMessage | ToolCallResultMessage)[]
}
type Mono = { combinedUrl?: string; assistantUrl?: string; customerUrl?: string }
type Recording = {
  stereoUrl?: string
  videoUrl?: string
  videoRecordingStartDelaySeconds?: number
  mono?: Mono
}
type NodeArtifact = {
  messages?: (UserMessage | SystemMessage | BotMessage | ToolCallMessage | ToolCallResultMessage)[]
  nodeName?: string
  variableValues?: { [key: string]: unknown }
}
type AssistantActivation = {
  assistantVersion?: string | null
  squadVersion?: string | null
  assistantName: string
  assistantId?: string
}
type GptLiveReasonerStepLatency = {
  outcome: 'completed' | 'error' | 'cancelled' | 'unknown' | 'incomplete'
  round: number
  attempt: number
  durationMs?: number
}
type GptLiveToolLatency = {
  outcome: 'completed' | 'error' | 'cancelled' | 'unknown' | 'incomplete'
  id: string
  durationMs?: number
}
type GptLiveHandoffLatency = {
  outcome: 'completed' | 'error' | 'cancelled' | 'unknown' | 'incomplete'
  reasonerSteps: GptLiveReasonerStepLatency[]
  toolCalls: GptLiveToolLatency[]
  id: string
  durationMs?: number
}
type GptLiveLatencyMetrics = {
  unmatchedHandoffs: GptLiveHandoffLatency[]
  handoffLatencyAverage?: number
  reasonerStepLatencyAverage?: number
  toolLatencyAverage?: number
}
type GptLiveTurnLatency = { handoffs: GptLiveHandoffLatency[] }
type TurnLatency = {
  gptLive?: GptLiveTurnLatency
  unmeasured?: 'transcriber' | 'endpointing' | 'model' | 'voice'
  modelLatency?: number
  voiceLatency?: number
  transcriberLatency?: number
  endpointingLatency?: number
  turnLatency?: number
}
type PerformanceMetrics = {
  gptLive?: GptLiveLatencyMetrics
  turnLatencies?: TurnLatency[]
  modelLatencyAverage?: number
  voiceLatencyAverage?: number
  transcriberLatencyAverage?: number
  endpointingLatencyAverage?: number
  turnLatencyAverage?: number
  fromTransportLatencyAverage?: number
  toTransportLatencyAverage?: number
  numUserInterrupted?: number
  numAssistantInterrupted?: number
  turnLatencyUnmeasuredTracked?: boolean
}
type Artifact = {
  messages?: (UserMessage | SystemMessage | BotMessage | ToolCallMessage | ToolCallResultMessage)[]
  messagesOpenAIFormatted?: OpenAIMessage[]
  skippedStructuredOutputs?: { [key: string]: SkippedStructuredOutput }
  transfers?: TransferArtifact[]
  recordingUrl?: string
  stereoRecordingUrl?: string
  videoRecordingUrl?: string
  videoRecordingStartDelaySeconds?: number
  recording?: Recording
  transcript?: string
  pcapUrl?: string
  logUrl?: string
  nodes?: NodeArtifact[]
  assistantActivations?: AssistantActivation[]
  variableValues?: { [key: string]: unknown }
  performanceMetrics?: PerformanceMetrics
  structuredOutputs?: { [key: string]: unknown }
  scorecards?: { [key: string]: unknown }
  structuredOutputsLastUpdatedAt?: string
  presignedMonoUrl?: string
  presignedStereoUrl?: string
  presignedVideoUrl?: string
  presignedAssistantUrl?: string
  presignedCustomerUrl?: string
  presignedPcapUrl?: string
  presignedLogUrl?: string
  presignedUrlsExpiresAt?: string
}
type RecordingConsent = { type: 'stay-on-line' | 'verbal'; grantedAt?: string }
type Compliance = { recordingConsent?: RecordingConsent }
type Call = {
  type?: 'inboundPhoneCall' | 'outboundPhoneCall' | 'webCall' | 'vapi.websocketCall'
  costs?: (
    | TransportCost
    | TranscriberCost
    | ModelCost
    | VoiceCost
    | VapiCost
    | VoicemailDetectionCost
    | AnalysisCost
    | KnowledgeBaseCost
  )[]
  messages?: (UserMessage | SystemMessage | BotMessage | ToolCallMessage | ToolCallResultMessage)[]
  phoneCallProvider?: 'twilio' | 'vonage' | 'vapi' | 'telnyx'
  phoneCallTransport?: 'sip' | 'pstn'
  status?:
    | 'scheduled'
    | 'queued'
    | 'ringing'
    | 'in-progress'
    | 'forwarding'
    | 'ended'
    | 'not-found'
    | 'deletion-failed'
  endedReason?:
    | 'call.in-progress.error-vapifault-guardrail-evaluation-failed'
    | 'call.in-progress.error-vapifault-guardrail-playback-timeout'
    | 'call.in-progress.guardrail-blocked'
    | 'call.in-progress.error-vapifault-call-start-failed'
    | 'call.in-progress.error-vapifault-assistant-handoff-start-failed'
    | 'call-start-error-neither-assistant-nor-server-set'
    | 'assistant-request-failed'
    | 'assistant-request-returned-error'
    | 'assistant-request-returned-unspeakable-error'
    | 'assistant-request-returned-invalid-assistant'
    | 'assistant-request-returned-no-assistant'
    | 'assistant-request-returned-forwarding-phone-number'
    | 'scheduled-call-deleted'
    | 'call.start.error-vapifault-get-org'
    | 'call.start.error-vapifault-get-subscription'
    | 'call.start.error-get-assistant'
    | 'call.start.error-get-phone-number'
    | 'call.start.error-get-customer'
    | 'call.start.error-get-resources-validation'
    | 'call.start.error-vapi-number-international'
    | 'call.start.error-vapi-number-outbound-daily-limit'
    | 'call.start.error-get-transport'
    | 'call.start.error-twilio-credential-rejected'
    | 'call.start.error-subscription-wallet-does-not-exist'
    | 'call.start.error-fraud-check-failed'
    | 'call.start.error-subscription-frozen'
    | 'call.start.error-subscription-insufficient-credits'
    | 'call.start.error-subscription-upgrade-failed'
    | 'call.start.error-subscription-concurrency-limit-reached'
    | 'call.start.error-enterprise-feature-not-available-recording-consent'
    | 'call.start.assistant-version-error-validation'
    | 'call.start.squad-version-error-validation'
    | 'assistant-not-valid'
    | 'call.in-progress.error-vapifault-guardrail-evaluation-failed'
    | 'call.in-progress.error-vapifault-guardrail-playback-timeout'
    | 'call.in-progress.error-vapifault-call-start-failed'
    | 'call.in-progress.error-vapifault-assistant-handoff-start-failed'
    | 'call.start.error-vapifault-database-error'
    | 'assistant-not-found'
    | 'call.in-progress.error-vapifault-vapi-transcriber-retired-model'
    | 'pipeline-error-openai-voice-failed'
    | 'pipeline-error-cartesia-voice-failed'
    | 'pipeline-error-deepgram-voice-failed'
    | 'pipeline-error-eleven-labs-voice-failed'
    | 'pipeline-error-playht-voice-failed'
    | 'pipeline-error-lmnt-voice-failed'
    | 'pipeline-error-azure-voice-failed'
    | 'pipeline-error-rime-ai-voice-failed'
    | 'pipeline-error-smallest-ai-voice-failed'
    | 'pipeline-error-vapi-voice-failed'
    | 'pipeline-error-neuphonic-voice-failed'
    | 'pipeline-error-hume-voice-failed'
    | 'pipeline-error-sesame-voice-failed'
    | 'pipeline-error-inworld-voice-failed'
    | 'pipeline-error-minimax-voice-failed'
    | 'pipeline-error-wellsaid-voice-failed'
    | 'pipeline-error-xai-voice-failed'
    | 'pipeline-error-microsoft-voice-failed'
    | 'pipeline-error-microsoft-voice-request-canceled'
    | 'pipeline-error-tavus-video-failed'
    | 'call.in-progress.error-vapifault-openai-voice-failed'
    | 'call.in-progress.error-vapifault-cartesia-voice-failed'
    | 'call.in-progress.error-vapifault-deepgram-voice-failed'
    | 'call.in-progress.error-vapifault-eleven-labs-voice-failed'
    | 'call.in-progress.error-vapifault-playht-voice-failed'
    | 'call.in-progress.error-vapifault-lmnt-voice-failed'
    | 'call.in-progress.error-vapifault-azure-voice-failed'
    | 'call.in-progress.error-vapifault-rime-ai-voice-failed'
    | 'call.in-progress.error-vapifault-smallest-ai-voice-failed'
    | 'call.in-progress.error-vapifault-vapi-voice-failed'
    | 'call.in-progress.error-vapifault-neuphonic-voice-failed'
    | 'call.in-progress.error-vapifault-hume-voice-failed'
    | 'call.in-progress.error-vapifault-sesame-voice-failed'
    | 'call.in-progress.error-vapifault-inworld-voice-failed'
    | 'call.in-progress.error-vapifault-minimax-voice-failed'
    | 'call.in-progress.error-vapifault-wellsaid-voice-failed'
    | 'call.in-progress.error-vapifault-xai-voice-failed'
    | 'call.in-progress.error-vapifault-microsoft-voice-failed'
    | 'call.in-progress.error-vapifault-tavus-video-failed'
    | 'pipeline-error-vapi-llm-failed'
    | 'pipeline-error-vapi-400-bad-request-validation-failed'
    | 'pipeline-error-vapi-401-unauthorized'
    | 'pipeline-error-vapi-403-model-access-denied'
    | 'pipeline-error-vapi-429-exceeded-quota'
    | 'pipeline-error-vapi-500-server-error'
    | 'pipeline-error-vapi-503-server-overloaded-error'
    | 'call.in-progress.error-providerfault-vapi-llm-failed'
    | 'call.in-progress.error-vapifault-vapi-llm-failed'
    | 'call.in-progress.error-vapifault-vapi-400-bad-request-validation-failed'
    | 'call.in-progress.error-vapifault-vapi-401-unauthorized'
    | 'call.in-progress.error-vapifault-vapi-403-model-access-denied'
    | 'call.in-progress.error-vapifault-vapi-429-exceeded-quota'
    | 'call.in-progress.error-providerfault-vapi-500-server-error'
    | 'call.in-progress.error-providerfault-vapi-503-server-overloaded-error'
    | 'pipeline-error-vapi-transcriber-failed'
    | 'call.in-progress.error-vapifault-vapi-transcriber-failed'
    | 'call.in-progress.error-providerfault-vapi-transcriber-failed'
    | 'call.in-progress.error-providerfault-vapi-voice-failed'
    | 'pipeline-error-deepgram-transcriber-failed'
    | 'pipeline-error-deepgram-transcriber-api-key-missing'
    | 'call.in-progress.error-vapifault-deepgram-transcriber-failed'
    | 'pipeline-error-gladia-transcriber-failed'
    | 'call.in-progress.error-vapifault-gladia-transcriber-failed'
    | 'pipeline-error-speechmatics-transcriber-failed'
    | 'call.in-progress.error-vapifault-speechmatics-transcriber-failed'
    | 'pipeline-error-assembly-ai-transcriber-failed'
    | 'pipeline-error-assembly-ai-returning-400-insufficent-funds'
    | 'pipeline-error-assembly-ai-returning-400-paid-only-feature'
    | 'pipeline-error-assembly-ai-returning-401-invalid-credentials'
    | 'pipeline-error-assembly-ai-returning-500-invalid-schema'
    | 'pipeline-error-assembly-ai-returning-500-word-boost-parsing-failed'
    | 'call.in-progress.error-vapifault-assembly-ai-transcriber-failed'
    | 'call.in-progress.error-vapifault-assembly-ai-returning-400-insufficent-funds'
    | 'call.in-progress.error-vapifault-assembly-ai-returning-400-paid-only-feature'
    | 'call.in-progress.error-vapifault-assembly-ai-returning-401-invalid-credentials'
    | 'call.in-progress.error-vapifault-assembly-ai-returning-500-invalid-schema'
    | 'call.in-progress.error-vapifault-assembly-ai-returning-500-word-boost-parsing-failed'
    | 'pipeline-error-talkscriber-transcriber-failed'
    | 'call.in-progress.error-vapifault-talkscriber-transcriber-failed'
    | 'pipeline-error-azure-speech-transcriber-failed'
    | 'call.in-progress.error-vapifault-azure-speech-transcriber-failed'
    | 'pipeline-error-eleven-labs-transcriber-failed'
    | 'call.in-progress.error-vapifault-eleven-labs-transcriber-failed'
    | 'pipeline-error-google-transcriber-failed'
    | 'call.in-progress.error-vapifault-google-transcriber-failed'
    | 'pipeline-error-openai-transcriber-failed'
    | 'call.in-progress.error-vapifault-openai-transcriber-failed'
    | 'pipeline-error-soniox-transcriber-auth-failed'
    | 'pipeline-error-soniox-transcriber-rate-limited'
    | 'pipeline-error-soniox-transcriber-invalid-config'
    | 'pipeline-error-soniox-transcriber-server-error'
    | 'pipeline-error-soniox-transcriber-failed'
    | 'call.in-progress.error-vapifault-soniox-transcriber-auth-failed'
    | 'call.in-progress.error-vapifault-soniox-transcriber-rate-limited'
    | 'call.in-progress.error-vapifault-soniox-transcriber-invalid-config'
    | 'call.in-progress.error-vapifault-soniox-transcriber-server-error'
    | 'call.in-progress.error-vapifault-soniox-transcriber-failed'
    | 'pipeline-error-xai-transcriber-auth-failed'
    | 'pipeline-error-xai-transcriber-rate-limited'
    | 'pipeline-error-xai-transcriber-invalid-config'
    | 'pipeline-error-xai-transcriber-server-error'
    | 'pipeline-error-xai-transcriber-failed'
    | 'call.in-progress.error-vapifault-xai-transcriber-auth-failed'
    | 'call.in-progress.error-vapifault-xai-transcriber-rate-limited'
    | 'call.in-progress.error-vapifault-xai-transcriber-invalid-config'
    | 'call.in-progress.error-vapifault-xai-transcriber-server-error'
    | 'call.in-progress.error-vapifault-xai-transcriber-failed'
    | 'pipeline-error-reson8-transcriber-auth-failed'
    | 'pipeline-error-reson8-transcriber-rate-limited'
    | 'pipeline-error-reson8-transcriber-invalid-config'
    | 'pipeline-error-reson8-transcriber-closed'
    | 'pipeline-error-reson8-transcriber-failed'
    | 'call.in-progress.error-vapifault-reson8-transcriber-auth-failed'
    | 'call.in-progress.error-vapifault-reson8-transcriber-rate-limited'
    | 'call.in-progress.error-vapifault-reson8-transcriber-invalid-config'
    | 'call.in-progress.error-vapifault-reson8-transcriber-closed'
    | 'call.in-progress.error-vapifault-reson8-transcriber-failed'
    | 'pipeline-error-cartesia-transcriber-failed'
    | 'call.in-progress.error-vapifault-cartesia-transcriber-failed'
    | 'call.in-progress.error-pipeline-no-available-llm-model'
    | 'worker-shutdown'
    | 'vonage-disconnected'
    | 'vonage-failed-to-connect-call'
    | 'vonage-completed'
    | 'phone-call-provider-bypass-enabled-but-no-call-received'
    | 'call.in-progress.error-providerfault-transport-never-connected'
    | 'call.start.error-vapifault-worker-not-available'
    | 'call.in-progress.error-vapifault-worker-not-available'
    | 'call.in-progress.error-vapifault-transport-never-connected'
    | 'call.in-progress.error-vapifault-transport-connected-but-call-not-active'
    | 'call.in-progress.error-vapifault-call-started-but-connection-to-transport-missing'
    | 'call.in-progress.error-vapifault-worker-died'
    | 'call.in-progress.twilio-completed-call'
    | 'call.in-progress.sip-completed-call'
    | 'call.in-progress.error-sip-inbound-call-failed-to-connect'
    | 'call.in-progress.error-providerfault-outbound-sip-503-service-unavailable'
    | 'call.in-progress.error-sip-outbound-call-failed-to-connect'
    | 'call.ringing.error-sip-inbound-call-failed-to-connect'
    | 'call.in-progress.error-providerfault-openai-llm-failed'
    | 'call.in-progress.error-providerfault-azure-openai-llm-failed'
    | 'call.in-progress.error-providerfault-groq-llm-failed'
    | 'call.in-progress.error-providerfault-google-llm-failed'
    | 'call.in-progress.error-providerfault-xai-llm-failed'
    | 'call.in-progress.error-providerfault-mistral-llm-failed'
    | 'call.in-progress.error-providerfault-minimax-llm-failed'
    | 'call.in-progress.error-providerfault-inflection-ai-llm-failed'
    | 'call.in-progress.error-providerfault-cerebras-llm-failed'
    | 'call.in-progress.error-providerfault-deep-seek-llm-failed'
    | 'call.in-progress.error-providerfault-baseten-llm-failed'
    | 'call.in-progress.error-vapifault-chat-pipeline-failed-to-start'
    | 'call.in-progress.error-configfault-model-unsupported-in-squad'
    | 'call.in-progress.error-configfault-transport-unsupported-for-model'
    | 'pipeline-error-openai-400-bad-request-validation-failed'
    | 'pipeline-error-openai-401-unauthorized'
    | 'pipeline-error-openai-401-incorrect-api-key'
    | 'pipeline-error-openai-401-account-not-in-organization'
    | 'pipeline-error-openai-403-model-access-denied'
    | 'pipeline-error-openai-429-exceeded-quota'
    | 'pipeline-error-openai-429-rate-limit-reached'
    | 'pipeline-error-openai-500-server-error'
    | 'pipeline-error-openai-503-server-overloaded-error'
    | 'pipeline-error-openai-llm-failed'
    | 'call.in-progress.error-vapifault-openai-400-bad-request-validation-failed'
    | 'call.in-progress.error-vapifault-openai-401-unauthorized'
    | 'call.in-progress.error-vapifault-openai-401-incorrect-api-key'
    | 'call.in-progress.error-vapifault-openai-401-account-not-in-organization'
    | 'call.in-progress.error-vapifault-openai-403-model-access-denied'
    | 'call.in-progress.error-vapifault-openai-429-exceeded-quota'
    | 'call.in-progress.error-vapifault-openai-429-rate-limit-reached'
    | 'call.in-progress.error-providerfault-openai-500-server-error'
    | 'call.in-progress.error-providerfault-openai-503-server-overloaded-error'
    | 'pipeline-error-azure-openai-400-bad-request-validation-failed'
    | 'pipeline-error-azure-openai-401-unauthorized'
    | 'pipeline-error-azure-openai-403-model-access-denied'
    | 'pipeline-error-azure-openai-429-exceeded-quota'
    | 'pipeline-error-azure-openai-500-server-error'
    | 'pipeline-error-azure-openai-503-server-overloaded-error'
    | 'pipeline-error-azure-openai-llm-failed'
    | 'call.in-progress.error-vapifault-azure-openai-400-bad-request-validation-failed'
    | 'call.in-progress.error-vapifault-azure-openai-401-unauthorized'
    | 'call.in-progress.error-vapifault-azure-openai-403-model-access-denied'
    | 'call.in-progress.error-vapifault-azure-openai-429-exceeded-quota'
    | 'call.in-progress.error-providerfault-azure-openai-500-server-error'
    | 'call.in-progress.error-providerfault-azure-openai-503-server-overloaded-error'
    | 'pipeline-error-google-400-bad-request-validation-failed'
    | 'pipeline-error-google-401-unauthorized'
    | 'pipeline-error-google-403-model-access-denied'
    | 'pipeline-error-google-429-exceeded-quota'
    | 'pipeline-error-google-500-server-error'
    | 'pipeline-error-google-503-server-overloaded-error'
    | 'pipeline-error-google-llm-failed'
    | 'call.in-progress.error-vapifault-google-400-bad-request-validation-failed'
    | 'call.in-progress.error-vapifault-google-401-unauthorized'
    | 'call.in-progress.error-vapifault-google-403-model-access-denied'
    | 'call.in-progress.error-vapifault-google-429-exceeded-quota'
    | 'call.in-progress.error-providerfault-google-500-server-error'
    | 'call.in-progress.error-providerfault-google-503-server-overloaded-error'
    | 'call.in-progress.error-vapifault-phonic-not-available'
    | 'call.in-progress.error-providerfault-phonic-realtime-failed'
    | 'pipeline-error-xai-400-bad-request-validation-failed'
    | 'pipeline-error-xai-401-unauthorized'
    | 'pipeline-error-xai-403-model-access-denied'
    | 'pipeline-error-xai-429-exceeded-quota'
    | 'pipeline-error-xai-500-server-error'
    | 'pipeline-error-xai-503-server-overloaded-error'
    | 'pipeline-error-xai-llm-failed'
    | 'call.in-progress.error-vapifault-xai-400-bad-request-validation-failed'
    | 'call.in-progress.error-vapifault-xai-401-unauthorized'
    | 'call.in-progress.error-vapifault-xai-403-model-access-denied'
    | 'call.in-progress.error-vapifault-xai-429-exceeded-quota'
    | 'call.in-progress.error-providerfault-xai-500-server-error'
    | 'call.in-progress.error-providerfault-xai-503-server-overloaded-error'
    | 'pipeline-error-baseten-400-bad-request-validation-failed'
    | 'pipeline-error-baseten-401-unauthorized'
    | 'pipeline-error-baseten-403-model-access-denied'
    | 'pipeline-error-baseten-429-exceeded-quota'
    | 'pipeline-error-baseten-500-server-error'
    | 'pipeline-error-baseten-503-server-overloaded-error'
    | 'pipeline-error-baseten-llm-failed'
    | 'call.in-progress.error-vapifault-baseten-400-bad-request-validation-failed'
    | 'call.in-progress.error-vapifault-baseten-401-unauthorized'
    | 'call.in-progress.error-vapifault-baseten-403-model-access-denied'
    | 'call.in-progress.error-vapifault-baseten-429-exceeded-quota'
    | 'call.in-progress.error-providerfault-baseten-500-server-error'
    | 'call.in-progress.error-providerfault-baseten-503-server-overloaded-error'
    | 'pipeline-error-mistral-400-bad-request-validation-failed'
    | 'pipeline-error-mistral-401-unauthorized'
    | 'pipeline-error-mistral-403-model-access-denied'
    | 'pipeline-error-mistral-429-exceeded-quota'
    | 'pipeline-error-mistral-500-server-error'
    | 'pipeline-error-mistral-503-server-overloaded-error'
    | 'pipeline-error-mistral-llm-failed'
    | 'call.in-progress.error-vapifault-mistral-400-bad-request-validation-failed'
    | 'call.in-progress.error-vapifault-mistral-401-unauthorized'
    | 'call.in-progress.error-vapifault-mistral-403-model-access-denied'
    | 'call.in-progress.error-vapifault-mistral-429-exceeded-quota'
    | 'call.in-progress.error-providerfault-mistral-500-server-error'
    | 'call.in-progress.error-providerfault-mistral-503-server-overloaded-error'
    | 'pipeline-error-minimax-400-bad-request-validation-failed'
    | 'pipeline-error-minimax-401-unauthorized'
    | 'pipeline-error-minimax-403-model-access-denied'
    | 'pipeline-error-minimax-429-exceeded-quota'
    | 'pipeline-error-minimax-500-server-error'
    | 'pipeline-error-minimax-503-server-overloaded-error'
    | 'pipeline-error-minimax-llm-failed'
    | 'call.in-progress.error-vapifault-minimax-400-bad-request-validation-failed'
    | 'call.in-progress.error-vapifault-minimax-401-unauthorized'
    | 'call.in-progress.error-vapifault-minimax-403-model-access-denied'
    | 'call.in-progress.error-vapifault-minimax-429-exceeded-quota'
    | 'call.in-progress.error-providerfault-minimax-500-server-error'
    | 'call.in-progress.error-providerfault-minimax-503-server-overloaded-error'
    | 'pipeline-error-inflection-ai-400-bad-request-validation-failed'
    | 'pipeline-error-inflection-ai-401-unauthorized'
    | 'pipeline-error-inflection-ai-403-model-access-denied'
    | 'pipeline-error-inflection-ai-429-exceeded-quota'
    | 'pipeline-error-inflection-ai-500-server-error'
    | 'pipeline-error-inflection-ai-503-server-overloaded-error'
    | 'pipeline-error-inflection-ai-llm-failed'
    | 'call.in-progress.error-vapifault-inflection-ai-400-bad-request-validation-failed'
    | 'call.in-progress.error-vapifault-inflection-ai-401-unauthorized'
    | 'call.in-progress.error-vapifault-inflection-ai-403-model-access-denied'
    | 'call.in-progress.error-vapifault-inflection-ai-429-exceeded-quota'
    | 'call.in-progress.error-providerfault-inflection-ai-500-server-error'
    | 'call.in-progress.error-providerfault-inflection-ai-503-server-overloaded-error'
    | 'pipeline-error-deep-seek-400-bad-request-validation-failed'
    | 'pipeline-error-deep-seek-401-unauthorized'
    | 'pipeline-error-deep-seek-403-model-access-denied'
    | 'pipeline-error-deep-seek-429-exceeded-quota'
    | 'pipeline-error-deep-seek-500-server-error'
    | 'pipeline-error-deep-seek-503-server-overloaded-error'
    | 'pipeline-error-deep-seek-llm-failed'
    | 'call.in-progress.error-vapifault-deep-seek-400-bad-request-validation-failed'
    | 'call.in-progress.error-vapifault-deep-seek-401-unauthorized'
    | 'call.in-progress.error-vapifault-deep-seek-403-model-access-denied'
    | 'call.in-progress.error-vapifault-deep-seek-429-exceeded-quota'
    | 'call.in-progress.error-providerfault-deep-seek-500-server-error'
    | 'call.in-progress.error-providerfault-deep-seek-503-server-overloaded-error'
    | 'pipeline-error-groq-400-bad-request-validation-failed'
    | 'pipeline-error-groq-401-unauthorized'
    | 'pipeline-error-groq-403-model-access-denied'
    | 'pipeline-error-groq-429-exceeded-quota'
    | 'pipeline-error-groq-500-server-error'
    | 'pipeline-error-groq-503-server-overloaded-error'
    | 'pipeline-error-groq-llm-failed'
    | 'call.in-progress.error-vapifault-groq-400-bad-request-validation-failed'
    | 'call.in-progress.error-vapifault-groq-401-unauthorized'
    | 'call.in-progress.error-vapifault-groq-403-model-access-denied'
    | 'call.in-progress.error-vapifault-groq-429-exceeded-quota'
    | 'call.in-progress.error-providerfault-groq-500-server-error'
    | 'call.in-progress.error-providerfault-groq-503-server-overloaded-error'
    | 'pipeline-error-cerebras-400-bad-request-validation-failed'
    | 'pipeline-error-cerebras-401-unauthorized'
    | 'pipeline-error-cerebras-403-model-access-denied'
    | 'pipeline-error-cerebras-429-exceeded-quota'
    | 'pipeline-error-cerebras-500-server-error'
    | 'pipeline-error-cerebras-503-server-overloaded-error'
    | 'pipeline-error-cerebras-llm-failed'
    | 'call.in-progress.error-vapifault-cerebras-400-bad-request-validation-failed'
    | 'call.in-progress.error-vapifault-cerebras-401-unauthorized'
    | 'call.in-progress.error-vapifault-cerebras-403-model-access-denied'
    | 'call.in-progress.error-vapifault-cerebras-429-exceeded-quota'
    | 'call.in-progress.error-providerfault-cerebras-500-server-error'
    | 'call.in-progress.error-providerfault-cerebras-503-server-overloaded-error'
    | 'pipeline-error-anthropic-400-bad-request-validation-failed'
    | 'pipeline-error-anthropic-401-unauthorized'
    | 'pipeline-error-anthropic-403-model-access-denied'
    | 'pipeline-error-anthropic-429-exceeded-quota'
    | 'pipeline-error-anthropic-500-server-error'
    | 'pipeline-error-anthropic-503-server-overloaded-error'
    | 'pipeline-error-anthropic-llm-failed'
    | 'call.in-progress.error-providerfault-anthropic-llm-failed'
    | 'call.in-progress.error-vapifault-anthropic-400-bad-request-validation-failed'
    | 'call.in-progress.error-vapifault-anthropic-401-unauthorized'
    | 'call.in-progress.error-vapifault-anthropic-403-model-access-denied'
    | 'call.in-progress.error-vapifault-anthropic-429-exceeded-quota'
    | 'call.in-progress.error-providerfault-anthropic-500-server-error'
    | 'call.in-progress.error-providerfault-anthropic-503-server-overloaded-error'
    | 'pipeline-error-anthropic-bedrock-400-bad-request-validation-failed'
    | 'pipeline-error-anthropic-bedrock-401-unauthorized'
    | 'pipeline-error-anthropic-bedrock-403-model-access-denied'
    | 'pipeline-error-anthropic-bedrock-429-exceeded-quota'
    | 'pipeline-error-anthropic-bedrock-500-server-error'
    | 'pipeline-error-anthropic-bedrock-503-server-overloaded-error'
    | 'pipeline-error-anthropic-bedrock-llm-failed'
    | 'call.in-progress.error-providerfault-anthropic-bedrock-llm-failed'
    | 'call.in-progress.error-vapifault-anthropic-bedrock-400-bad-request-validation-failed'
    | 'call.in-progress.error-vapifault-anthropic-bedrock-401-unauthorized'
    | 'call.in-progress.error-vapifault-anthropic-bedrock-403-model-access-denied'
    | 'call.in-progress.error-vapifault-anthropic-bedrock-429-exceeded-quota'
    | 'call.in-progress.error-providerfault-anthropic-bedrock-500-server-error'
    | 'call.in-progress.error-providerfault-anthropic-bedrock-503-server-overloaded-error'
    | 'pipeline-error-anthropic-vertex-400-bad-request-validation-failed'
    | 'pipeline-error-anthropic-vertex-401-unauthorized'
    | 'pipeline-error-anthropic-vertex-403-model-access-denied'
    | 'pipeline-error-anthropic-vertex-429-exceeded-quota'
    | 'pipeline-error-anthropic-vertex-500-server-error'
    | 'pipeline-error-anthropic-vertex-503-server-overloaded-error'
    | 'pipeline-error-anthropic-vertex-llm-failed'
    | 'call.in-progress.error-providerfault-anthropic-vertex-llm-failed'
    | 'call.in-progress.error-vapifault-anthropic-vertex-400-bad-request-validation-failed'
    | 'call.in-progress.error-vapifault-anthropic-vertex-401-unauthorized'
    | 'call.in-progress.error-vapifault-anthropic-vertex-403-model-access-denied'
    | 'call.in-progress.error-vapifault-anthropic-vertex-429-exceeded-quota'
    | 'call.in-progress.error-providerfault-anthropic-vertex-500-server-error'
    | 'call.in-progress.error-providerfault-anthropic-vertex-503-server-overloaded-error'
    | 'pipeline-error-together-ai-400-bad-request-validation-failed'
    | 'pipeline-error-together-ai-401-unauthorized'
    | 'pipeline-error-together-ai-403-model-access-denied'
    | 'pipeline-error-together-ai-429-exceeded-quota'
    | 'pipeline-error-together-ai-500-server-error'
    | 'pipeline-error-together-ai-503-server-overloaded-error'
    | 'pipeline-error-together-ai-llm-failed'
    | 'call.in-progress.error-providerfault-together-ai-llm-failed'
    | 'call.in-progress.error-vapifault-together-ai-400-bad-request-validation-failed'
    | 'call.in-progress.error-vapifault-together-ai-401-unauthorized'
    | 'call.in-progress.error-vapifault-together-ai-403-model-access-denied'
    | 'call.in-progress.error-vapifault-together-ai-429-exceeded-quota'
    | 'call.in-progress.error-providerfault-together-ai-500-server-error'
    | 'call.in-progress.error-providerfault-together-ai-503-server-overloaded-error'
    | 'pipeline-error-anyscale-400-bad-request-validation-failed'
    | 'pipeline-error-anyscale-401-unauthorized'
    | 'pipeline-error-anyscale-403-model-access-denied'
    | 'pipeline-error-anyscale-429-exceeded-quota'
    | 'pipeline-error-anyscale-500-server-error'
    | 'pipeline-error-anyscale-503-server-overloaded-error'
    | 'pipeline-error-anyscale-llm-failed'
    | 'call.in-progress.error-providerfault-anyscale-llm-failed'
    | 'call.in-progress.error-vapifault-anyscale-400-bad-request-validation-failed'
    | 'call.in-progress.error-vapifault-anyscale-401-unauthorized'
    | 'call.in-progress.error-vapifault-anyscale-403-model-access-denied'
    | 'call.in-progress.error-vapifault-anyscale-429-exceeded-quota'
    | 'call.in-progress.error-providerfault-anyscale-500-server-error'
    | 'call.in-progress.error-providerfault-anyscale-503-server-overloaded-error'
    | 'pipeline-error-openrouter-400-bad-request-validation-failed'
    | 'pipeline-error-openrouter-401-unauthorized'
    | 'pipeline-error-openrouter-403-model-access-denied'
    | 'pipeline-error-openrouter-429-exceeded-quota'
    | 'pipeline-error-openrouter-500-server-error'
    | 'pipeline-error-openrouter-503-server-overloaded-error'
    | 'pipeline-error-openrouter-llm-failed'
    | 'call.in-progress.error-providerfault-openrouter-llm-failed'
    | 'call.in-progress.error-vapifault-openrouter-400-bad-request-validation-failed'
    | 'call.in-progress.error-vapifault-openrouter-401-unauthorized'
    | 'call.in-progress.error-vapifault-openrouter-403-model-access-denied'
    | 'call.in-progress.error-vapifault-openrouter-429-exceeded-quota'
    | 'call.in-progress.error-providerfault-openrouter-500-server-error'
    | 'call.in-progress.error-providerfault-openrouter-503-server-overloaded-error'
    | 'pipeline-error-perplexity-ai-400-bad-request-validation-failed'
    | 'pipeline-error-perplexity-ai-401-unauthorized'
    | 'pipeline-error-perplexity-ai-403-model-access-denied'
    | 'pipeline-error-perplexity-ai-429-exceeded-quota'
    | 'pipeline-error-perplexity-ai-500-server-error'
    | 'pipeline-error-perplexity-ai-503-server-overloaded-error'
    | 'pipeline-error-perplexity-ai-llm-failed'
    | 'call.in-progress.error-providerfault-perplexity-ai-llm-failed'
    | 'call.in-progress.error-vapifault-perplexity-ai-400-bad-request-validation-failed'
    | 'call.in-progress.error-vapifault-perplexity-ai-401-unauthorized'
    | 'call.in-progress.error-vapifault-perplexity-ai-403-model-access-denied'
    | 'call.in-progress.error-vapifault-perplexity-ai-429-exceeded-quota'
    | 'call.in-progress.error-providerfault-perplexity-ai-500-server-error'
    | 'call.in-progress.error-providerfault-perplexity-ai-503-server-overloaded-error'
    | 'pipeline-error-deepinfra-400-bad-request-validation-failed'
    | 'pipeline-error-deepinfra-401-unauthorized'
    | 'pipeline-error-deepinfra-403-model-access-denied'
    | 'pipeline-error-deepinfra-429-exceeded-quota'
    | 'pipeline-error-deepinfra-500-server-error'
    | 'pipeline-error-deepinfra-503-server-overloaded-error'
    | 'pipeline-error-deepinfra-llm-failed'
    | 'call.in-progress.error-providerfault-deepinfra-llm-failed'
    | 'call.in-progress.error-vapifault-deepinfra-400-bad-request-validation-failed'
    | 'call.in-progress.error-vapifault-deepinfra-401-unauthorized'
    | 'call.in-progress.error-vapifault-deepinfra-403-model-access-denied'
    | 'call.in-progress.error-vapifault-deepinfra-429-exceeded-quota'
    | 'call.in-progress.error-providerfault-deepinfra-500-server-error'
    | 'call.in-progress.error-providerfault-deepinfra-503-server-overloaded-error'
    | 'pipeline-error-runpod-400-bad-request-validation-failed'
    | 'pipeline-error-runpod-401-unauthorized'
    | 'pipeline-error-runpod-403-model-access-denied'
    | 'pipeline-error-runpod-429-exceeded-quota'
    | 'pipeline-error-runpod-500-server-error'
    | 'pipeline-error-runpod-503-server-overloaded-error'
    | 'pipeline-error-runpod-llm-failed'
    | 'call.in-progress.error-providerfault-runpod-llm-failed'
    | 'call.in-progress.error-vapifault-runpod-400-bad-request-validation-failed'
    | 'call.in-progress.error-vapifault-runpod-401-unauthorized'
    | 'call.in-progress.error-vapifault-runpod-403-model-access-denied'
    | 'call.in-progress.error-vapifault-runpod-429-exceeded-quota'
    | 'call.in-progress.error-providerfault-runpod-500-server-error'
    | 'call.in-progress.error-providerfault-runpod-503-server-overloaded-error'
    | 'pipeline-error-custom-llm-400-bad-request-validation-failed'
    | 'pipeline-error-custom-llm-401-unauthorized'
    | 'pipeline-error-custom-llm-403-model-access-denied'
    | 'pipeline-error-custom-llm-429-exceeded-quota'
    | 'pipeline-error-custom-llm-500-server-error'
    | 'pipeline-error-custom-llm-503-server-overloaded-error'
    | 'pipeline-error-custom-llm-llm-failed'
    | 'call.in-progress.error-providerfault-custom-llm-llm-failed'
    | 'call.in-progress.error-vapifault-custom-llm-400-bad-request-validation-failed'
    | 'call.in-progress.error-vapifault-custom-llm-401-unauthorized'
    | 'call.in-progress.error-vapifault-custom-llm-403-model-access-denied'
    | 'call.in-progress.error-vapifault-custom-llm-429-exceeded-quota'
    | 'call.in-progress.error-providerfault-custom-llm-500-server-error'
    | 'call.in-progress.error-providerfault-custom-llm-503-server-overloaded-error'
    | 'call.in-progress.error-pipeline-ws-model-connection-failed'
    | 'pipeline-error-custom-voice-failed'
    | 'pipeline-error-cartesia-socket-hang-up'
    | 'pipeline-error-cartesia-requested-payment'
    | 'pipeline-error-cartesia-500-server-error'
    | 'pipeline-error-cartesia-502-server-error'
    | 'pipeline-error-cartesia-503-server-error'
    | 'pipeline-error-cartesia-522-server-error'
    | 'call.in-progress.error-vapifault-cartesia-socket-hang-up'
    | 'call.in-progress.error-vapifault-cartesia-requested-payment'
    | 'call.in-progress.error-providerfault-cartesia-500-server-error'
    | 'call.in-progress.error-providerfault-cartesia-502-server-error'
    | 'call.in-progress.error-providerfault-cartesia-503-server-error'
    | 'call.in-progress.error-providerfault-cartesia-522-server-error'
    | 'pipeline-error-eleven-labs-voice-not-found'
    | 'pipeline-error-eleven-labs-quota-exceeded'
    | 'pipeline-error-eleven-labs-unauthorized-access'
    | 'pipeline-error-eleven-labs-unauthorized-to-access-model'
    | 'pipeline-error-eleven-labs-professional-voices-only-for-creator-plus'
    | 'pipeline-error-eleven-labs-blocked-free-plan-and-requested-upgrade'
    | 'pipeline-error-eleven-labs-blocked-concurrent-requests-and-requested-upgrade'
    | 'pipeline-error-eleven-labs-blocked-using-instant-voice-clone-and-requested-upgrade'
    | 'pipeline-error-eleven-labs-system-busy-and-requested-upgrade'
    | 'pipeline-error-eleven-labs-voice-not-fine-tuned'
    | 'pipeline-error-eleven-labs-invalid-api-key'
    | 'pipeline-error-eleven-labs-invalid-voice-samples'
    | 'pipeline-error-eleven-labs-voice-disabled-by-owner'
    | 'pipeline-error-eleven-labs-vapi-voice-disabled-by-owner'
    | 'pipeline-error-eleven-labs-blocked-account-in-probation'
    | 'pipeline-error-eleven-labs-blocked-content-against-their-policy'
    | 'pipeline-error-eleven-labs-missing-samples-for-voice-clone'
    | 'pipeline-error-eleven-labs-voice-not-fine-tuned-and-cannot-be-used'
    | 'pipeline-error-eleven-labs-voice-not-allowed-for-free-users'
    | 'pipeline-error-eleven-labs-max-character-limit-exceeded'
    | 'pipeline-error-eleven-labs-blocked-voice-potentially-against-terms-of-service-and-awaiting-verification'
    | 'pipeline-error-eleven-labs-unsupported-model'
    | 'pipeline-error-eleven-labs-500-server-error'
    | 'pipeline-error-eleven-labs-503-server-error'
    | 'call.in-progress.error-vapifault-eleven-labs-voice-not-found'
    | 'call.in-progress.error-vapifault-eleven-labs-quota-exceeded'
    | 'call.in-progress.error-vapifault-eleven-labs-unauthorized-access'
    | 'call.in-progress.error-vapifault-eleven-labs-unauthorized-to-access-model'
    | 'call.in-progress.error-vapifault-eleven-labs-professional-voices-only-for-creator-plus'
    | 'call.in-progress.error-vapifault-eleven-labs-blocked-free-plan-and-requested-upgrade'
    | 'call.in-progress.error-vapifault-eleven-labs-blocked-concurrent-requests-and-requested-upgrade'
    | 'call.in-progress.error-vapifault-eleven-labs-blocked-using-instant-voice-clone-and-requested-upgrade'
    | 'call.in-progress.error-vapifault-eleven-labs-system-busy-and-requested-upgrade'
    | 'call.in-progress.error-vapifault-eleven-labs-voice-not-fine-tuned'
    | 'call.in-progress.error-vapifault-eleven-labs-invalid-api-key'
    | 'call.in-progress.error-vapifault-eleven-labs-invalid-voice-samples'
    | 'call.in-progress.error-vapifault-eleven-labs-voice-disabled-by-owner'
    | 'call.in-progress.error-vapifault-eleven-labs-blocked-account-in-probation'
    | 'call.in-progress.error-vapifault-eleven-labs-blocked-content-against-their-policy'
    | 'call.in-progress.error-vapifault-eleven-labs-missing-samples-for-voice-clone'
    | 'call.in-progress.error-vapifault-eleven-labs-voice-not-fine-tuned-and-cannot-be-used'
    | 'call.in-progress.error-vapifault-eleven-labs-voice-not-allowed-for-free-users'
    | 'call.in-progress.error-vapifault-eleven-labs-max-character-limit-exceeded'
    | 'call.in-progress.error-vapifault-eleven-labs-blocked-voice-potentially-against-terms-of-service-and-awaiting-verification'
    | 'call.in-progress.error-vapifault-eleven-labs-unsupported-model'
    | 'call.in-progress.error-providerfault-eleven-labs-system-busy-and-requested-upgrade'
    | 'call.in-progress.error-providerfault-eleven-labs-blocked-concurrent-requests-and-requested-upgrade'
    | 'call.in-progress.error-providerfault-eleven-labs-voice-disabled-by-owner'
    | 'call.in-progress.error-providerfault-eleven-labs-vapi-voice-disabled-by-owner'
    | 'call.in-progress.error-providerfault-eleven-labs-500-server-error'
    | 'call.in-progress.error-providerfault-eleven-labs-503-server-error'
    | 'pipeline-error-playht-request-timed-out'
    | 'pipeline-error-playht-invalid-voice'
    | 'pipeline-error-playht-unexpected-error'
    | 'pipeline-error-playht-out-of-credits'
    | 'pipeline-error-playht-invalid-emotion'
    | 'pipeline-error-playht-voice-must-be-a-valid-voice-manifest-uri'
    | 'pipeline-error-playht-401-unauthorized'
    | 'pipeline-error-playht-403-forbidden-out-of-characters'
    | 'pipeline-error-playht-403-forbidden-api-access-not-available'
    | 'pipeline-error-playht-429-exceeded-quota'
    | 'pipeline-error-playht-502-gateway-error'
    | 'pipeline-error-playht-504-gateway-error'
    | 'call.in-progress.error-vapifault-playht-request-timed-out'
    | 'call.in-progress.error-vapifault-playht-invalid-voice'
    | 'call.in-progress.error-vapifault-playht-unexpected-error'
    | 'call.in-progress.error-vapifault-playht-out-of-credits'
    | 'call.in-progress.error-vapifault-playht-invalid-emotion'
    | 'call.in-progress.error-vapifault-playht-voice-must-be-a-valid-voice-manifest-uri'
    | 'call.in-progress.error-vapifault-playht-401-unauthorized'
    | 'call.in-progress.error-vapifault-playht-403-forbidden-out-of-characters'
    | 'call.in-progress.error-vapifault-playht-403-forbidden-api-access-not-available'
    | 'call.in-progress.error-vapifault-playht-429-exceeded-quota'
    | 'call.in-progress.error-providerfault-playht-502-gateway-error'
    | 'call.in-progress.error-providerfault-playht-504-gateway-error'
    | 'pipeline-error-custom-transcriber-failed'
    | 'call.in-progress.error-vapifault-custom-transcriber-failed'
    | 'pipeline-error-eleven-labs-transcriber-failed'
    | 'call.in-progress.error-vapifault-eleven-labs-transcriber-failed'
    | 'pipeline-error-deepgram-returning-400-no-such-model-language-tier-combination'
    | 'pipeline-error-deepgram-returning-401-invalid-credentials'
    | 'pipeline-error-deepgram-returning-403-model-access-denied'
    | 'pipeline-error-deepgram-returning-404-not-found'
    | 'pipeline-error-deepgram-returning-500-invalid-json'
    | 'pipeline-error-deepgram-returning-502-network-error'
    | 'pipeline-error-deepgram-returning-502-bad-gateway-ehostunreach'
    | 'pipeline-error-deepgram-returning-econnreset'
    | 'call.in-progress.error-vapifault-deepgram-returning-400-no-such-model-language-tier-combination'
    | 'call.in-progress.error-vapifault-deepgram-returning-401-invalid-credentials'
    | 'call.in-progress.error-vapifault-deepgram-returning-404-not-found'
    | 'call.in-progress.error-vapifault-deepgram-returning-403-model-access-denied'
    | 'call.in-progress.error-providerfault-deepgram-returning-500-invalid-json'
    | 'call.in-progress.error-providerfault-deepgram-returning-502-network-error'
    | 'call.in-progress.error-providerfault-deepgram-returning-502-bad-gateway-ehostunreach'
    | 'pipeline-error-google-transcriber-failed'
    | 'call.in-progress.error-vapifault-google-transcriber-failed'
    | 'pipeline-error-openai-transcriber-failed'
    | 'call.in-progress.error-vapifault-openai-transcriber-failed'
    | 'pipeline-error-soniox-transcriber-auth-failed'
    | 'pipeline-error-soniox-transcriber-rate-limited'
    | 'pipeline-error-soniox-transcriber-invalid-config'
    | 'pipeline-error-soniox-transcriber-server-error'
    | 'pipeline-error-soniox-transcriber-failed'
    | 'call.in-progress.error-vapifault-soniox-transcriber-auth-failed'
    | 'call.in-progress.error-vapifault-soniox-transcriber-rate-limited'
    | 'call.in-progress.error-vapifault-soniox-transcriber-invalid-config'
    | 'call.in-progress.error-vapifault-soniox-transcriber-server-error'
    | 'call.in-progress.error-vapifault-soniox-transcriber-failed'
    | 'pipeline-error-xai-transcriber-auth-failed'
    | 'pipeline-error-xai-transcriber-rate-limited'
    | 'pipeline-error-xai-transcriber-invalid-config'
    | 'pipeline-error-xai-transcriber-server-error'
    | 'pipeline-error-xai-transcriber-failed'
    | 'call.in-progress.error-vapifault-xai-transcriber-auth-failed'
    | 'call.in-progress.error-vapifault-xai-transcriber-rate-limited'
    | 'call.in-progress.error-vapifault-xai-transcriber-invalid-config'
    | 'call.in-progress.error-vapifault-xai-transcriber-server-error'
    | 'call.in-progress.error-vapifault-xai-transcriber-failed'
    | 'pipeline-error-reson8-transcriber-auth-failed'
    | 'pipeline-error-reson8-transcriber-rate-limited'
    | 'pipeline-error-reson8-transcriber-invalid-config'
    | 'pipeline-error-reson8-transcriber-closed'
    | 'pipeline-error-reson8-transcriber-failed'
    | 'call.in-progress.error-vapifault-reson8-transcriber-auth-failed'
    | 'call.in-progress.error-vapifault-reson8-transcriber-rate-limited'
    | 'call.in-progress.error-vapifault-reson8-transcriber-invalid-config'
    | 'call.in-progress.error-vapifault-reson8-transcriber-closed'
    | 'call.in-progress.error-vapifault-reson8-transcriber-failed'
    | 'pipeline-error-cartesia-transcriber-failed'
    | 'call.in-progress.error-vapifault-cartesia-transcriber-failed'
    | 'call.in-progress.error-warm-transfer-max-duration'
    | 'call.in-progress.error-warm-transfer-assistant-cancelled'
    | 'call.in-progress.error-warm-transfer-silence-timeout'
    | 'call.in-progress.error-warm-transfer-microphone-timeout'
    | 'assistant-ended-call'
    | 'assistant-said-end-call-phrase'
    | 'assistant-ended-call-with-hangup-task'
    | 'assistant-ended-call-after-message-spoken'
    | 'assistant-forwarded-call'
    | 'assistant-join-timed-out'
    | 'call.in-progress.error-assistant-did-not-receive-customer-audio'
    | 'call.in-progress.error-transfer-failed'
    | 'customer-busy'
    | 'customer-ended-call'
    | 'customer-ended-call-before-warm-transfer'
    | 'customer-ended-call-after-warm-transfer-attempt'
    | 'customer-ended-call-during-transfer'
    | 'customer-did-not-answer'
    | 'customer-did-not-give-microphone-permission'
    | 'exceeded-max-duration'
    | 'manually-canceled'
    | 'phone-call-provider-closed-websocket'
    | 'call.forwarding.operator-busy'
    | 'call.forwarding.no-answer'
    | 'silence-timed-out'
    | 'call.in-progress.error-sip-inbound-call-failed-to-connect'
    | 'call.in-progress.error-providerfault-outbound-sip-403-forbidden'
    | 'call.in-progress.error-providerfault-outbound-sip-407-proxy-authentication-required'
    | 'call.in-progress.error-providerfault-outbound-sip-408-request-timeout'
    | 'call.in-progress.error-providerfault-outbound-sip-503-service-unavailable'
    | 'call.in-progress.error-providerfault-outbound-sip-480-temporarily-unavailable'
    | 'call.in-progress.error-sip-outbound-call-failed-to-connect'
    | 'sip-outbound-unallocated-number'
    | 'sip-outbound-carrier-released-call'
    | 'call.ringing.hook-executed-say'
    | 'call.ringing.hook-executed-transfer'
    | 'call.ending.hook-executed-say'
    | 'call.ending.hook-executed-transfer'
    | 'call.ringing.sip-inbound-caller-hungup-before-call-connect'
    | 'call.ringing.error-sip-inbound-call-failed-to-connect'
    | 'twilio-failed-to-connect-call'
    | 'twilio-reported-customer-misdialed'
    | 'vonage-rejected'
    | 'voicemail'
    | 'call-deleted'
  endedMessage?: string
  destination?: TransferDestinationNumber | TransferDestinationSip
  assistantVersion?: string | null
  squadVersion?: string | null
  transport?:
    | VapiWebsocketTransport
    | VonageTransport
    | TwilioTransport
    | VapiSipTransport
    | TelnyxTransport
    | VapiWebCallTransport
  phoneNumber?: TransientTwilioPhoneNumber
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  startedAt?: string
  endedAt?: string
  cost?: number
  costBreakdown?: CostBreakdown
  artifactPlan?: ArtifactPlan
  analysis?: Analysis
  monitor?: Monitor
  artifact?: Artifact
  compliance?: Compliance
  phoneCallProviderId?: string
  campaignId?: string
  assistantId?: string
  assistant?: TransientAssistantDTO
  assistantOverrides?: AssistantOverrides
  squadId?: string
  squad?: CreateSquadDTO
  squadOverrides?: AssistantOverrides
  workflowId?: string
  workflow?: CreateWorkflowDTO
  workflowOverrides?: WorkflowOverrides
  phoneNumberId?: string
  customerId?: string
  customer?: CreateCustomerDTO
  name?: string
  schedulePlan?: SchedulePlan
}
type SubscriptionLimits = {
  concurrencyBlocked?: boolean
  concurrencyLimit?: number
  remainingConcurrentCalls?: number
}
type CallBatchError = { customer: CreateCustomerDTO; error: string }
type CallBatchResponse = {
  subscriptionLimits?: SubscriptionLimits
  results: Call[]
  errors: CallBatchError[]
}
type UpdateCallDTO = { name?: string }
type DeleteCallDTO = { ids?: string[] }
type ChatCost = { type: 'chat'; cost: number }
type Chat = {
  assistantId?: string
  assistant?: TransientAssistantDTO
  assistantOverrides?: AssistantOverrides
  squadId?: string
  squad?: CreateSquadDTO
  name?: string
  sessionId?: string
  input?:
    | string
    | (SystemMessage | UserMessage | AssistantMessage | ToolMessage | DeveloperMessage)[]
  stream?: boolean
  previousChatId?: string
  id: string
  orgId: string
  messages?: (SystemMessage | UserMessage | AssistantMessage | ToolMessage | DeveloperMessage)[]
  output?: (SystemMessage | UserMessage | AssistantMessage | ToolMessage | DeveloperMessage)[]
  createdAt: string
  updatedAt: string
  costs?: (ModelCost | ChatCost)[]
  cost?: number
}
type PaginationMeta = {
  itemsPerPage: number
  totalItems: number
  currentPage: number
  totalPages?: number
  hasNextPage?: boolean
  nextCursor?: string
  sortOrder?: 'ASC' | 'DESC'
  itemsBeyondRetention?: boolean
  createdAtLe?: string
  createdAtGe?: string
}
type ChatPaginatedResponse = { results: Chat[]; metadata: PaginationMeta }
type TwilioSMSChatTransport = {
  conversationType?: 'chat'
  phoneNumberId?: string
  customer?: CreateCustomerDTO
  customerId?: string
  useLLMGeneratedMessageForOutbound?: boolean
  type: 'twilio.sms'
}
type CreateChatDTO = {
  assistantId?: string
  assistant?: TransientAssistantDTO
  assistantOverrides?: AssistantOverrides
  squadId?: string
  squad?: CreateSquadDTO
  name?: string
  sessionId?: string
  input:
    | string
    | (SystemMessage | UserMessage | AssistantMessage | ToolMessage | DeveloperMessage)[]
  stream?: boolean
  previousChatId?: string
  transport?: TwilioSMSChatTransport
}
type CreateChatStreamResponse = { id: string; sessionId?: string; path: string; delta: string }
type OpenAIResponsesRequest = {
  assistantId?: string
  assistant?: TransientAssistantDTO
  assistantOverrides?: AssistantOverrides
  squadId?: string
  squad?: CreateSquadDTO
  name?: string
  sessionId?: string
  input:
    | string
    | (SystemMessage | UserMessage | AssistantMessage | ToolMessage | DeveloperMessage)[]
  stream?: boolean
  previousChatId?: string
  transport?: TwilioSMSChatTransport
}
type ResponseOutputText = {
  annotations: { [key: string]: unknown }[]
  text: string
  type: 'output_text'
}
type ResponseOutputMessage = {
  id: string
  content: ResponseOutputText[]
  role: 'assistant'
  status: 'in_progress' | 'completed' | 'incomplete'
  type: 'message'
}
type ResponseObject = {
  id: string
  object: 'response'
  created_at: number
  status: 'completed' | 'failed' | 'in_progress' | 'incomplete'
  error?: string | null
  output: ResponseOutputMessage[]
}
type ResponseTextDeltaEvent = {
  content_index: number
  delta: string
  item_id: string
  output_index: number
  type: 'response.output_text.delta'
}
type ResponseTextDoneEvent = {
  content_index: number
  item_id: string
  output_index: number
  text: string
  type: 'response.output_text.done'
}
type ResponseCompletedEvent = { response: ResponseObject; type: 'response.completed' }
type ResponseErrorEvent = {
  type: 'error'
  code: string
  message: string
  param?: string | null
  sequence_number: number
}
type DialPlanEntry = { phoneNumberId: string; customers: CreateCustomerDTO[] }
type CampaignPredialPlan = { enabled?: boolean }
type CreateCampaignDTO = {
  name: string
  assistantId?: string
  workflowId?: string
  squadId?: string
  phoneNumberId?: string
  dialPlan?: DialPlanEntry[]
  schedulePlan?: SchedulePlan
  customers?: CreateCustomerDTO[]
  maxConcurrency?: number
  assistantOverrides?: AssistantOverrides
  squadOverrides?: AssistantOverrides
  server?: Server
  serverMessages?:
    | 'campaign.started'
    | 'campaign.cancelled'
    | 'campaign.ended'
    | 'campaign.archived'
    | 'campaign.unarchived'
    | 'contact.dispatched'
    | 'contact.completed'
    | 'contact.failed'
    | 'contact.skipped'
    | 'contact.predial-failed'
    | 'campaign.job.continued'
  predialPlan?: CampaignPredialPlan
  duplicateFromCampaignId?: string
}
type Campaign = {
  status: 'scheduled' | 'in-progress' | 'ended' | 'cancelled' | 'archived'
  endedReason?:
    | 'campaign.scheduled.ended-by-user'
    | 'campaign.in-progress.ended-by-user'
    | 'campaign.ended.success'
  name: string
  assistantId?: string
  workflowId?: string
  squadId?: string
  phoneNumberId?: string
  dialPlan?: DialPlanEntry[]
  schedulePlan?: SchedulePlan
  customers?: CreateCustomerDTO[]
  maxConcurrency?: number
  assistantOverrides?: AssistantOverrides
  squadOverrides?: AssistantOverrides
  server?: Server
  serverMessages?:
    | 'campaign.started'
    | 'campaign.cancelled'
    | 'campaign.ended'
    | 'campaign.archived'
    | 'campaign.unarchived'
    | 'contact.dispatched'
    | 'contact.completed'
    | 'contact.failed'
    | 'contact.skipped'
    | 'contact.predial-failed'
    | 'campaign.job.continued'
  predialPlan?: CampaignPredialPlan
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  calls: { [key: string]: unknown }
  callsCounterScheduled: number
  callsCounterQueued: number
  callsCounterInProgress: number
  callsCounterEndedVoicemail: number
  callsCounterEnded: number
}
type CampaignPaginatedResponse = { results: Campaign[]; metadata: PaginationMeta }
type CampaignContactCounters = {
  pending: number
  dispatched: number
  completed: number
  failed: number
  skipped: number
  predialFailed: number
}
type CampaignCallMetrics = { dialed: number; connected: number }
type CampaignSummary = {
  status: 'scheduled' | 'in-progress' | 'ended' | 'cancelled' | 'archived'
  endedReason?:
    | 'campaign.scheduled.ended-by-user'
    | 'campaign.in-progress.ended-by-user'
    | 'campaign.ended.success'
  name: string
  assistantId?: string
  squadId?: string
  phoneNumberId?: string
  schedulePlan?: SchedulePlan
  maxConcurrency?: number
  assistantOverrides?: AssistantOverrides
  squadOverrides?: AssistantOverrides
  server?: Server
  serverMessages?:
    | 'campaign.started'
    | 'campaign.cancelled'
    | 'campaign.ended'
    | 'campaign.archived'
    | 'campaign.unarchived'
    | 'contact.dispatched'
    | 'contact.completed'
    | 'contact.failed'
    | 'contact.skipped'
    | 'contact.predial-failed'
    | 'campaign.job.continued'
  predialPlan?: CampaignPredialPlan
  contactCounters?: CampaignContactCounters
  callMetrics?: CampaignCallMetrics
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
}
type CampaignSummaryPaginatedResponse = { results: CampaignSummary[]; metadata: PaginationMeta }
type UpdateCampaignDTO = {
  name?: string
  assistantId?: string
  workflowId?: string
  squadId?: string
  phoneNumberId?: string
  dialPlan?: DialPlanEntry[]
  schedulePlan?: SchedulePlan
  status?: 'ended' | 'cancelled'
}
type CampaignContactWithOutcome = {
  id: string
  number: string
  name?: string
  status:
    | 'contact.pending'
    | 'contact.dispatched'
    | 'contact.completed'
    | 'contact.failed'
    | 'contact.skipped'
    | 'contact.predial-failed'
  callId?: string
  dispatchedAt?: string
  endedReason?: string
}
type CampaignContactPaginatedResponse = {
  results: CampaignContactWithOutcome[]
  metadata: PaginationMeta
}
type CreateSessionDTO = {
  name?: string
  status?: 'active' | 'completed'
  expirationSeconds?: number
  assistantId?: string
  assistant?: TransientAssistantDTO
  assistantOverrides?: AssistantOverrides
  squadId?: string
  squad?: CreateSquadDTO
  messages?: (SystemMessage | UserMessage | AssistantMessage | ToolMessage | DeveloperMessage)[]
  customer?: CreateCustomerDTO
  customerId?: string
  phoneNumberId?: string
  phoneNumber?: ImportTwilioPhoneNumberDTO
}
type SessionCost = { type: 'session'; cost: number }
type Session = {
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  cost?: number
  costs?: (ModelCost | AnalysisCost | SessionCost)[]
  name?: string
  status?: 'active' | 'completed'
  expirationSeconds?: number
  assistantId?: string
  assistant?: TransientAssistantDTO
  assistantOverrides?: AssistantOverrides
  squadId?: string
  squad?: CreateSquadDTO
  messages?: (SystemMessage | UserMessage | AssistantMessage | ToolMessage | DeveloperMessage)[]
  customer?: CreateCustomerDTO
  customerId?: string
  phoneNumberId?: string
  phoneNumber?: ImportTwilioPhoneNumberDTO
  artifact?: Artifact
}
type SessionPaginatedResponse = { results: Session[]; metadata: PaginationMeta }
type UpdateSessionDTO = {
  name?: string
  status?: 'active' | 'completed'
  expirationSeconds?: number
  messages?: (SystemMessage | UserMessage | AssistantMessage | ToolMessage | DeveloperMessage)[]
}
type CreateTrafficAllocationTargetDTO = { assistantVersion: string; percentage: number }
type CreateTrafficAllocationDTO = {
  assistantId: string
  allocationIntent?: 'follow-latest' | 'explicit'
  targets?: CreateTrafficAllocationTargetDTO[]
  expectedCurrentAllocationId?: string
  description?: string
}
type TrafficAllocationTarget = { assistantVersion: string; position: number; percentage: number }
type TrafficAllocation = {
  id: string
  orgId: string
  assistantId?: string
  allocationIntent: 'follow-latest' | 'explicit'
  createdAt: string
  actorType: 'user' | 'api-key' | 'system'
  actorId?: string
  actorEmail?: string
  description?: string
  targets: TrafficAllocationTarget[]
}
type TrafficAllocationStaleConflictResponseDTO = {
  error: 'stale_allocation'
  message: string
  currentAllocationId?: string | null
}
type TrafficAllocationPaginatedResponse = { results: TrafficAllocation[]; metadata: PaginationMeta }
type TrafficAllocationLatestResponseDTO = { allocation?: TrafficAllocation }
type TrafficTabMetricsWindowDTO = { from: string; to: string; bucket: 'hour' | 'day' }
type TrafficTabDurationSecondsDTO = {
  mean?: number | null
  stddev?: number | null
  p50?: number | null
  p95?: number | null
}
type TrafficTabCostBreakdownPerMinuteDTO = {
  llm?: number | null
  stt?: number | null
  tts?: number | null
  vapi?: number | null
  transport?: number | null
}
type TrafficTabCostPerMinuteDTO = {
  mean?: number | null
  breakdown: TrafficTabCostBreakdownPerMinuteDTO
}
type TrafficTabLatencyStatsDTO = { mean?: number | null; p50?: number | null; p95?: number | null }
type TrafficTabLatencyMsDTO = {
  model: TrafficTabLatencyStatsDTO
  voice: TrafficTabLatencyStatsDTO
  transcriber: TrafficTabLatencyStatsDTO
  turn: TrafficTabLatencyStatsDTO
}
type TrafficTabEndedReasonCountDTO = { reason: string; count: number }
type TrafficTabTimeseriesPointDTO = {
  bucketStart: string
  calls: number
  durationSecondsMean?: number | null
  costPerMinuteMean?: number | null
  turnLatencyMsMean?: number | null
}
type TrafficTabStructuredOutputNumericDTO = {
  mean?: number | null
  stddev?: number | null
  p50?: number | null
  p95?: number | null
  sum?: number | null
}
type TrafficTabStructuredOutputValueCountDTO = { value: string; count: number }
type TrafficTabStructuredOutputDTO = {
  structuredOutputId: string
  type: 'number' | 'string' | 'boolean' | 'unknown'
  present: number
  numeric?: TrafficTabStructuredOutputNumericDTO
  valueCounts?: TrafficTabStructuredOutputValueCountDTO[]
}
type TrafficTabVersionMetricsDTO = {
  assistantVersionId?: string | null
  assistantVersionLabel?: string | null
  unversioned?: boolean
  calls: number
  configuredPercentage?: number | null
  actualPercentage: number
  durationSeconds: TrafficTabDurationSecondsDTO
  costPerMinute: TrafficTabCostPerMinuteDTO
  latencyMs: TrafficTabLatencyMsDTO
  endedReasons: TrafficTabEndedReasonCountDTO[]
  timeseries: TrafficTabTimeseriesPointDTO[]
  structuredOutputs?: TrafficTabStructuredOutputDTO[]
}
type TrafficTabMetricsDTO = {
  window: TrafficTabMetricsWindowDTO
  totalCalls: number
  currentAllocation?: TrafficAllocation | null
  versions: TrafficTabVersionMetricsDTO[]
}
type CreateByoPhoneNumberDTO = {
  fallbackDestination?: TransferDestinationNumber | TransferDestinationSip
  hooks?: (PhoneNumberHookCallRinging | PhoneNumberHookCallEnding)[]
  provider: 'byo-phone-number'
  numberE164CheckEnabled?: boolean
  number?: string
  credentialId: string
  name?: string
  assistantId?: string
  workflowId?: string
  squadId?: string
  server?: Server
}
type CreateTwilioPhoneNumberDTO = {
  fallbackDestination?: TransferDestinationNumber | TransferDestinationSip
  hooks?: (PhoneNumberHookCallRinging | PhoneNumberHookCallEnding)[]
  provider: 'twilio'
  smsEnabled?: boolean
  number: string
  twilioAccountSid: string
  twilioAuthToken?: string
  twilioApiKey?: string
  twilioApiSecret?: string
  name?: string
  assistantId?: string
  workflowId?: string
  squadId?: string
  server?: Server
}
type CreateVonagePhoneNumberDTO = {
  fallbackDestination?: TransferDestinationNumber | TransferDestinationSip
  hooks?: (PhoneNumberHookCallRinging | PhoneNumberHookCallEnding)[]
  provider: 'vonage'
  number: string
  credentialId: string
  name?: string
  assistantId?: string
  workflowId?: string
  squadId?: string
  server?: Server
}
type SipAuthentication = { realm?: string; username: string; password: string }
type CreateVapiPhoneNumberDTO = {
  fallbackDestination?: TransferDestinationNumber | TransferDestinationSip
  hooks?: (PhoneNumberHookCallRinging | PhoneNumberHookCallEnding)[]
  provider: 'vapi'
  numberDesiredAreaCode?: string
  sipUri?: string
  authentication?: SipAuthentication
  name?: string
  assistantId?: string
  workflowId?: string
  squadId?: string
  server?: Server
}
type CreateTelnyxPhoneNumberDTO = {
  fallbackDestination?: TransferDestinationNumber | TransferDestinationSip
  hooks?: (PhoneNumberHookCallRinging | PhoneNumberHookCallEnding)[]
  provider: 'telnyx'
  number: string
  credentialId: string
  name?: string
  assistantId?: string
  workflowId?: string
  squadId?: string
  server?: Server
}
type ByoPhoneNumber = {
  fallbackDestination?: TransferDestinationNumber | TransferDestinationSip
  hooks?: (PhoneNumberHookCallRinging | PhoneNumberHookCallEnding)[]
  provider: 'byo-phone-number'
  numberE164CheckEnabled?: boolean
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  status?: 'active' | 'activating' | 'blocked'
  name?: string
  assistantId?: string
  workflowId?: string
  squadId?: string
  server?: Server
  number?: string
  credentialId: string
}
type TwilioPhoneNumber = {
  fallbackDestination?: TransferDestinationNumber | TransferDestinationSip
  hooks?: (PhoneNumberHookCallRinging | PhoneNumberHookCallEnding)[]
  provider: 'twilio'
  smsEnabled?: boolean
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  status?: 'active' | 'activating' | 'blocked'
  twilioAuthToken?: string
  twilioApiKey?: string
  twilioApiSecret?: string
  name?: string
  assistantId?: string
  workflowId?: string
  squadId?: string
  server?: Server
  number: string
  twilioAccountSid: string
}
type VonagePhoneNumber = {
  fallbackDestination?: TransferDestinationNumber | TransferDestinationSip
  hooks?: (PhoneNumberHookCallRinging | PhoneNumberHookCallEnding)[]
  provider: 'vonage'
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  status?: 'active' | 'activating' | 'blocked'
  name?: string
  assistantId?: string
  workflowId?: string
  squadId?: string
  server?: Server
  number: string
  credentialId: string
}
type VapiPhoneNumber = {
  fallbackDestination?: TransferDestinationNumber | TransferDestinationSip
  hooks?: (PhoneNumberHookCallRinging | PhoneNumberHookCallEnding)[]
  provider: 'vapi'
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  status?: 'active' | 'activating' | 'blocked'
  number?: string
  name?: string
  assistantId?: string
  workflowId?: string
  squadId?: string
  server?: Server
  numberDesiredAreaCode?: string
  sipUri?: string
  authentication?: SipAuthentication
}
type TelnyxPhoneNumber = {
  fallbackDestination?: TransferDestinationNumber | TransferDestinationSip
  hooks?: (PhoneNumberHookCallRinging | PhoneNumberHookCallEnding)[]
  provider: 'telnyx'
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  status?: 'active' | 'activating' | 'blocked'
  name?: string
  assistantId?: string
  workflowId?: string
  squadId?: string
  server?: Server
  number: string
  credentialId: string
}
type PhoneNumberPaginatedResponse = {
  results: (
    | ByoPhoneNumber
    | TwilioPhoneNumber
    | VonagePhoneNumber
    | VapiPhoneNumber
    | TelnyxPhoneNumber
  )[]
  metadata: PaginationMeta
}
type UpdateByoPhoneNumberDTO = {
  fallbackDestination?: TransferDestinationNumber | TransferDestinationSip
  hooks?: (PhoneNumberHookCallRinging | PhoneNumberHookCallEnding)[]
  provider?: 'byo-phone-number'
  numberE164CheckEnabled?: boolean
  name?: string
  assistantId?: string
  workflowId?: string
  squadId?: string
  server?: Server
  number?: string
  credentialId?: string
}
type UpdateTwilioPhoneNumberDTO = {
  fallbackDestination?: TransferDestinationNumber | TransferDestinationSip
  hooks?: (PhoneNumberHookCallRinging | PhoneNumberHookCallEnding)[]
  provider?: 'twilio'
  smsEnabled?: boolean
  name?: string
  assistantId?: string
  workflowId?: string
  squadId?: string
  server?: Server
  number?: string
  twilioAccountSid?: string
  twilioAuthToken?: string
  twilioApiKey?: string
  twilioApiSecret?: string
}
type UpdateVonagePhoneNumberDTO = {
  fallbackDestination?: TransferDestinationNumber | TransferDestinationSip
  hooks?: (PhoneNumberHookCallRinging | PhoneNumberHookCallEnding)[]
  provider?: 'vonage'
  name?: string
  assistantId?: string
  workflowId?: string
  squadId?: string
  server?: Server
  number?: string
  credentialId?: string
}
type UpdateVapiPhoneNumberDTO = {
  fallbackDestination?: TransferDestinationNumber | TransferDestinationSip
  hooks?: (PhoneNumberHookCallRinging | PhoneNumberHookCallEnding)[]
  provider?: 'vapi'
  name?: string
  assistantId?: string
  workflowId?: string
  squadId?: string
  server?: Server
  sipUri?: string
  authentication?: SipAuthentication
}
type UpdateTelnyxPhoneNumberDTO = {
  fallbackDestination?: TransferDestinationNumber | TransferDestinationSip
  hooks?: (PhoneNumberHookCallRinging | PhoneNumberHookCallEnding)[]
  provider?: 'telnyx'
  name?: string
  assistantId?: string
  workflowId?: string
  squadId?: string
  server?: Server
  number?: string
  credentialId?: string
}
type ApiRequestTool = {
  latestVersion?: string | null
  baselineVersion?: string | null
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'apiRequest'
  name?: string
  method: 'POST' | 'GET' | 'PUT' | 'PATCH' | 'DELETE'
  timeoutSeconds?: number
  credentialId?: string
  encryptedPaths?: string[]
  parameters?: ToolParameter[]
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  rejectionPlan?: ToolRejectionPlan
  description?: string
  url: string
  body?: JsonSchema
  headers?: JsonSchema
  backoffPlan?: BackoffPlan
  variableExtractionPlan?: VariableExtractionPlan
}
type CodeTool = {
  latestVersion?: string | null
  baselineVersion?: string | null
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'code'
  async?: boolean
  server?: Server
  code: string
  environmentVariables?: CodeToolEnvironmentVariable[]
  timeoutSeconds?: number
  credentialId?: string
  variableExtractionPlan?: VariableExtractionPlan
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  rejectionPlan?: ToolRejectionPlan
  function?: OpenAIFunction
}
type DtmfTool = {
  latestVersion?: string | null
  baselineVersion?: string | null
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'dtmf'
  sipInfoDtmfEnabled?: boolean
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  rejectionPlan?: ToolRejectionPlan
}
type EndCallTool = {
  latestVersion?: string | null
  baselineVersion?: string | null
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'endCall'
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  rejectionPlan?: ToolRejectionPlan
}
type FunctionTool = {
  latestVersion?: string | null
  baselineVersion?: string | null
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'function'
  async?: boolean
  server?: Server
  variableExtractionPlan?: VariableExtractionPlan
  parameters?: ToolParameter[]
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  rejectionPlan?: ToolRejectionPlan
  function?: OpenAIFunction
}
type KnowledgeBaseToolFunction = {
  name: string
  strict?: boolean
  description: string
  parameters: OpenAIFunctionParameters
}
type KnowledgeBaseTool = {
  latestVersion?: string | null
  baselineVersion?: string | null
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'knowledgeBase'
  knowledgeBaseId: string | null
  function: KnowledgeBaseToolFunction
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  rejectionPlan?: ToolRejectionPlan
}
type GhlToolMetadata = { workflowId?: string; locationId?: string }
type GhlTool = {
  latestVersion?: string | null
  baselineVersion?: string | null
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'ghl'
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  rejectionPlan?: ToolRejectionPlan
  metadata: GhlToolMetadata
}
type TransferCallTool = {
  latestVersion?: string | null
  baselineVersion?: string | null
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'transferCall'
  destinations?: (
    | TransferDestinationAssistant
    | TransferDestinationNumber
    | TransferDestinationSip
  )[]
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  rejectionPlan?: ToolRejectionPlan
}
type HandoffTool = {
  latestVersion?: string | null
  baselineVersion?: string | null
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'handoff'
  defaultResult?: string
  destinations?: (
    | HandoffDestinationAssistant
    | HandoffDestinationDynamic
    | HandoffDestinationSquad
  )[]
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  rejectionPlan?: ToolRejectionPlan
  function?: OpenAIFunction
}
type BashTool = {
  latestVersion?: string | null
  baselineVersion?: string | null
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'bash'
  subType: 'bash_20241022'
  server?: Server
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  rejectionPlan?: ToolRejectionPlan
  name: 'bash'
}
type ComputerTool = {
  latestVersion?: string | null
  baselineVersion?: string | null
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'computer'
  subType: 'computer_20241022'
  server?: Server
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  rejectionPlan?: ToolRejectionPlan
  name: 'computer'
  displayWidthPx: number
  displayHeightPx: number
  displayNumber?: number
}
type TextEditorTool = {
  latestVersion?: string | null
  baselineVersion?: string | null
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'textEditor'
  subType: 'text_editor_20241022'
  server?: Server
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  rejectionPlan?: ToolRejectionPlan
  name: 'str_replace_editor'
}
type QueryTool = {
  latestVersion?: string | null
  baselineVersion?: string | null
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'query'
  knowledgeBases?: KnowledgeBase[]
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  rejectionPlan?: ToolRejectionPlan
}
type GoogleCalendarCreateEventTool = {
  latestVersion?: string | null
  baselineVersion?: string | null
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'google.calendar.event.create'
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  rejectionPlan?: ToolRejectionPlan
}
type GoogleSheetsRowAppendTool = {
  latestVersion?: string | null
  baselineVersion?: string | null
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'google.sheets.row.append'
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  rejectionPlan?: ToolRejectionPlan
}
type GoogleCalendarCheckAvailabilityTool = {
  latestVersion?: string | null
  baselineVersion?: string | null
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'google.calendar.availability.check'
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  rejectionPlan?: ToolRejectionPlan
}
type SlackSendMessageTool = {
  latestVersion?: string | null
  baselineVersion?: string | null
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'slack.message.send'
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  rejectionPlan?: ToolRejectionPlan
}
type SmsTool = {
  latestVersion?: string | null
  baselineVersion?: string | null
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'sms'
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  rejectionPlan?: ToolRejectionPlan
}
type McpTool = {
  latestVersion?: string | null
  baselineVersion?: string | null
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'mcp'
  server?: Server
  toolMessages?: McpToolMessages[]
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  rejectionPlan?: ToolRejectionPlan
  metadata?: McpToolMetadata
}
type GoHighLevelCalendarAvailabilityTool = {
  latestVersion?: string | null
  baselineVersion?: string | null
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'gohighlevel.calendar.availability.check'
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  rejectionPlan?: ToolRejectionPlan
}
type GoHighLevelCalendarEventCreateTool = {
  latestVersion?: string | null
  baselineVersion?: string | null
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'gohighlevel.calendar.event.create'
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  rejectionPlan?: ToolRejectionPlan
}
type GoHighLevelContactCreateTool = {
  latestVersion?: string | null
  baselineVersion?: string | null
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'gohighlevel.contact.create'
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  rejectionPlan?: ToolRejectionPlan
}
type GoHighLevelContactGetTool = {
  latestVersion?: string | null
  baselineVersion?: string | null
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'gohighlevel.contact.get'
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  rejectionPlan?: ToolRejectionPlan
}
type SipRequestTool = {
  latestVersion?: string | null
  baselineVersion?: string | null
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'sipRequest'
  verb: 'INFO' | 'MESSAGE' | 'NOTIFY'
  headers?: JsonSchema
  body?: string | JsonSchema
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  rejectionPlan?: ToolRejectionPlan
}
type VoicemailTool = {
  latestVersion?: string | null
  baselineVersion?: string | null
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type: 'voicemail'
  beepDetectionEnabled?: boolean
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  rejectionPlan?: ToolRejectionPlan
}
type UpdateApiRequestToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type?: 'apiRequest'
  name?: string
  method?: 'POST' | 'GET' | 'PUT' | 'PATCH' | 'DELETE'
  timeoutSeconds?: number
  credentialId?: string
  encryptedPaths?: string[]
  parameters?: ToolParameter[]
  rejectionPlan?: ToolRejectionPlan
  description?: string
  url?: string
  body?: JsonSchema
  headers?: JsonSchema
  backoffPlan?: BackoffPlan
  variableExtractionPlan?: VariableExtractionPlan
}
type UpdateCodeToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type?: 'code'
  async?: boolean
  server?: Server
  code?: string
  environmentVariables?: CodeToolEnvironmentVariable[]
  timeoutSeconds?: number
  credentialId?: string
  variableExtractionPlan?: VariableExtractionPlan
  rejectionPlan?: ToolRejectionPlan
  function?: OpenAIFunction
}
type UpdateDtmfToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type?: 'dtmf'
  sipInfoDtmfEnabled?: boolean
  rejectionPlan?: ToolRejectionPlan
}
type UpdateEndCallToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type?: 'endCall'
  rejectionPlan?: ToolRejectionPlan
}
type UpdateFunctionToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type?: 'function'
  async?: boolean
  server?: Server
  variableExtractionPlan?: VariableExtractionPlan
  parameters?: ToolParameter[]
  rejectionPlan?: ToolRejectionPlan
  function?: OpenAIFunction
}
type UpdateKnowledgeBaseToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type?: 'knowledgeBase'
  knowledgeBaseId?: string | null
  function?: KnowledgeBaseToolFunction
  rejectionPlan?: ToolRejectionPlan
}
type UpdateTransferCallToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type?: 'transferCall'
  destinations?: (
    | TransferDestinationAssistant
    | TransferDestinationNumber
    | TransferDestinationSip
  )[]
  rejectionPlan?: ToolRejectionPlan
}
type UpdateHandoffToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type?: 'handoff'
  defaultResult?: string
  destinations?: (
    | HandoffDestinationAssistant
    | HandoffDestinationDynamic
    | HandoffDestinationSquad
  )[]
  rejectionPlan?: ToolRejectionPlan
  function?: OpenAIFunction
}
type UpdateBashToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type?: 'bash'
  subType?: 'bash_20241022'
  server?: Server
  rejectionPlan?: ToolRejectionPlan
  name?: 'bash'
}
type UpdateComputerToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type?: 'computer'
  subType?: 'computer_20241022'
  server?: Server
  rejectionPlan?: ToolRejectionPlan
  name?: 'computer'
  displayWidthPx?: number
  displayHeightPx?: number
  displayNumber?: number
}
type UpdateTextEditorToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type?: 'textEditor'
  subType?: 'text_editor_20241022'
  server?: Server
  rejectionPlan?: ToolRejectionPlan
  name?: 'str_replace_editor'
}
type UpdateQueryToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type?: 'query'
  knowledgeBases?: KnowledgeBase[]
  rejectionPlan?: ToolRejectionPlan
}
type UpdateGoogleCalendarCreateEventToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type?: 'google.calendar.event.create'
  rejectionPlan?: ToolRejectionPlan
}
type UpdateGoogleSheetsRowAppendToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type?: 'google.sheets.row.append'
  rejectionPlan?: ToolRejectionPlan
}
type UpdateGoogleCalendarCheckAvailabilityToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type?: 'google.calendar.availability.check'
  rejectionPlan?: ToolRejectionPlan
}
type UpdateSlackSendMessageToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type?: 'slack.message.send'
  rejectionPlan?: ToolRejectionPlan
}
type UpdateSmsToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type?: 'sms'
  rejectionPlan?: ToolRejectionPlan
}
type UpdateMcpToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type?: 'mcp'
  server?: Server
  toolMessages?: McpToolMessages[]
  rejectionPlan?: ToolRejectionPlan
  metadata?: McpToolMetadata
}
type UpdateGoHighLevelCalendarAvailabilityToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type?: 'gohighlevel.calendar.availability.check'
  rejectionPlan?: ToolRejectionPlan
}
type UpdateGoHighLevelCalendarEventCreateToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type?: 'gohighlevel.calendar.event.create'
  rejectionPlan?: ToolRejectionPlan
}
type UpdateGoHighLevelContactCreateToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type?: 'gohighlevel.contact.create'
  rejectionPlan?: ToolRejectionPlan
}
type UpdateGoHighLevelContactGetToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type?: 'gohighlevel.contact.get'
  rejectionPlan?: ToolRejectionPlan
}
type UpdateSipRequestToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type?: 'sipRequest'
  verb?: 'INFO' | 'MESSAGE' | 'NOTIFY'
  headers?: JsonSchema
  body?: string | JsonSchema
  rejectionPlan?: ToolRejectionPlan
}
type UpdateVoicemailToolDTO = {
  messages?: (ToolMessageStart | ToolMessageComplete | ToolMessageFailed | ToolMessageDelayed)[]
  type?: 'voicemail'
  beepDetectionEnabled?: boolean
  rejectionPlan?: ToolRejectionPlan
}
type ToolWriteConflictResponseDTO = { error: 'tool_write_conflict'; message: string }
type ToolPinnedConflictResponseDTO = { error: 'tool_pinned'; message: string }
type CreateFileDTO = {
  file: File
  purpose?: 'assistant' | 'composer-attachment' | 'knowledge-base-v2'
  metadata?: string
}
type File2 = {
  object?: 'file'
  status?: 'processing' | 'done' | 'failed'
  name?: string
  originalName?: string
  bytes?: number
  purpose?: string
  mimetype?: string
  key?: string
  path?: string
  bucket?: string
  url?: string
  parsedTextUrl?: string
  parsedTextBytes?: number
  metadata?: { [key: string]: unknown }
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
}
type UpdateFileDTO = { name?: string }
type CreateKnowledgeBaseV2DTO = { name: string; description?: string | null }
type KnowledgeBaseV2 = {
  name: string
  description?: string | null
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
}
type KnowledgeBaseV2File = {
  id: string
  knowledgeBaseV2Id: string
  fileId: string
  fileName?: string
  mimetype?: string
  bytes?: number
  status: 'indexing' | 'ready' | 'failed'
  createdAt: string
  updatedAt: string
}
type AttachKnowledgeBaseV2FileDTO = { fileId: string }
type UpdateKnowledgeBaseV2DTO = { name?: string; description?: string | null }
type KnowledgeBaseV2WithFiles = {
  name: string
  description?: string | null
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  files: KnowledgeBaseV2File[]
  toolId: string | null
}
type StructuredOutput = {
  type?: 'ai' | 'regex'
  regex?: string
  model?:
    | WorkflowOpenAIModel
    | WorkflowAnthropicModel
    | WorkflowAnthropicBedrockModel
    | WorkflowGoogleModel
    | WorkflowCustomModel
  compliancePlan?: ComplianceOverride
  conditions?: (MinMessagesCondition | MinCallDurationCondition | EndedReasonCondition)[] | null
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  name: string
  description?: string
  assistantIds?: string[]
  workflowIds?: string[]
  schema: JsonSchema
}
type StructuredOutputPaginatedResponse = { results: StructuredOutput[]; metadata: PaginationMeta }
type UpdateStructuredOutputDTO = {
  type?: 'ai' | 'regex'
  regex?: string
  compliancePlan?: ComplianceOverride
  conditions?: (MinMessagesCondition | MinCallDurationCondition | EndedReasonCondition)[] | null
  model?:
    | WorkflowOpenAIModel
    | WorkflowAnthropicModel
    | WorkflowAnthropicBedrockModel
    | WorkflowGoogleModel
    | WorkflowCustomModel
  name?: string
  description?: string
  assistantIds?: string[]
  workflowIds?: string[]
  schema?: JsonSchema
}
type StructuredOutputRunDTO = {
  previewEnabled?: boolean
  structuredOutputId?: string
  structuredOutput?: CreateStructuredOutputDTO
  callIds: string[]
}
type StructuredOutputRunPreviewResponse = { skipped?: { [key: string]: SkippedStructuredOutput } }
type StructuredOutputRunResult = {
  name: string
  result: (string | number | boolean | { [key: string]: unknown } | any[]) | null
  compliancePlan?: ComplianceOverride
}
type StructuredOutputRerunResponse = { workflowId?: string; message: string }
type CreatePersonalityDTO = { name: string; assistant: TransientAssistantDTO; path?: string | null }
type Personality = {
  id: string
  orgId: string | null
  createdAt: string
  updatedAt: string
  name: string
  assistant: TransientAssistantDTO
  path?: string | null
}
type UpdatePersonalityDTO = {
  name?: string
  assistant?: TransientAssistantDTO
  path?: string | null
}
type PersonalityInUseConflictResponseDTO = { error: 'personality_in_use'; message: string }
type EvaluationPlanItem = {
  structuredOutputId?: string
  structuredOutput?: CreateStructuredOutputDTO
  metric?: 'wer'
  path?: string
  comparator: '=' | '!=' | '>' | '<' | '>=' | '<='
  value: number | string | boolean
  required?: boolean
}
type SimulationHookInclude = { transcript?: boolean; messages?: boolean; recordingUrl?: boolean }
type SimulationHookWebhookAction = {
  type: 'webhook'
  server?: Server
  include?: SimulationHookInclude
}
type SimulationHookCallStarted = { on: 'simulation.run.started'; do: SimulationHookWebhookAction[] }
type SimulationHookCallEnded = { on: 'simulation.run.ended'; do: SimulationHookWebhookAction[] }
type ScenarioToolMock = { toolName: string; result?: string; enabled?: boolean }
type LatencyExpectation = {
  metric: 'turn' | 'model' | 'voice' | 'transcriber' | 'endpointing'
  aggregation: 'mean' | 'median' | 'p95' | 'max'
  thresholdMs: number
  required?: boolean
}
type TranscriptKeyValue = { value: string; acceptedVariants?: string[]; required?: boolean }
type TranscriptAnswerKey = { transcript: string; keyValues?: TranscriptKeyValue[] }
type TranscriptReplay = {
  recordingUrl: string
  answerKey?: TranscriptAnswerKey
  answerKeyUrl?: string
}
type CreateScenarioDTO = {
  name: string
  instructions: string
  evaluations: EvaluationPlanItem[]
  hooks?: (SimulationHookCallStarted | SimulationHookCallEnded)[]
  targetOverrides?: AssistantOverrides
  toolMocks?: ScenarioToolMock[]
  latencyExpectations?: LatencyExpectation[]
  transcriptReplay?: TranscriptReplay | null
  path?: string | null
}
type Scenario = {
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  name: string
  instructions: string
  evaluations: EvaluationPlanItem[]
  hooks?: (SimulationHookCallStarted | SimulationHookCallEnded)[]
  targetOverrides?: AssistantOverrides
  toolMocks?: ScenarioToolMock[]
  latencyExpectations?: LatencyExpectation[]
  transcriptReplay?: TranscriptReplay | null
  path?: string | null
}
type UpdateScenarioDTO = {
  name?: string
  instructions?: string
  evaluations?: EvaluationPlanItem[]
  hooks?: (SimulationHookCallStarted | SimulationHookCallEnded)[]
  targetOverrides?: AssistantOverrides
  toolMocks?: ScenarioToolMock[]
  latencyExpectations?: LatencyExpectation[]
  transcriptReplay?: TranscriptReplay | null
  path?: string | null
}
type ScenarioInUseConflictResponseDTO = { error: 'scenario_in_use'; message: string }
type SimulationRunSimulationEntry = {
  type: 'simulation'
  simulationId?: string
  scenarioId?: string
  scenario?: CreateScenarioDTO
  personalityId?: string
  personality?: CreatePersonalityDTO
  name?: string
}
type SimulationRunSuiteEntry = {
  type: 'simulationSuite'
  simulationSuiteId?: string
  name?: string
  suiteId?: string
}
type SimulationRunTargetAssistant = {
  type: 'assistant'
  assistantId?: string
  assistant?: TransientAssistantDTO
}
type SimulationRunTargetSquad = { type: 'squad'; squadId?: string; squad?: CreateSquadDTO }
type SimulationRunTransportConfiguration = { provider: 'vapi.websocket' | 'vapi.webchat' }
type CreateSimulationRunDTO = {
  includeTargetStructuredOutputs?: boolean
  simulations: (SimulationRunSimulationEntry | SimulationRunSuiteEntry)[]
  target: SimulationRunTargetAssistant | SimulationRunTargetSquad
  iterations?: number
  transport?: SimulationRunTransportConfiguration
}
type SimulationRunItemCounts = {
  total: number
  passed: number
  failed: number
  running: number
  queued: number
  canceled: number
  distinctSimulationTotal?: number
  distinctSimulationFailed?: number
}
type CreateSimulationRunResponse = {
  id: string
  orgId: string
  status: 'queued' | 'running' | 'ended'
  queuedAt: string
  startedAt?: string
  endedAt?: string
  endedReason?: string
  createdAt: string
  updatedAt: string
  itemCounts?: SimulationRunItemCounts
  includeTargetStructuredOutputs?: boolean
  simulations: (SimulationRunSimulationEntry | SimulationRunSuiteEntry)[]
  target: SimulationRunTargetAssistant | SimulationRunTargetSquad
  iterations?: number
  transport?: SimulationRunTransportConfiguration
  simulationRunItemIds: string[]
  message?: string
  url: string
  reused?: boolean
}
type SimulationRunPaymentRequiredResponse = {
  statusCode: 402
  message: string
  reason:
    | 'wallet_missing'
    | 'subscription_frozen'
    | 'payment_method_missing'
    | 'insufficient_credits'
    | 'billing_limit'
    | 'initial_payment_missing'
}
type SimulationRun = {
  id: string
  orgId: string
  status: 'queued' | 'running' | 'ended'
  queuedAt: string
  startedAt?: string
  endedAt?: string
  endedReason?: string
  createdAt: string
  updatedAt: string
  itemCounts?: SimulationRunItemCounts
  includeTargetStructuredOutputs?: boolean
  simulations: (SimulationRunSimulationEntry | SimulationRunSuiteEntry)[]
  target: SimulationRunTargetAssistant | SimulationRunTargetSquad
  iterations?: number
  transport?: SimulationRunTransportConfiguration
}
type SimulationRunListSource = {
  type: 'suite' | 'simulation' | 'adHoc' | 'api'
  id?: string
  name: string
  linkable: boolean
  simulationIds: string[]
}
type SimulationRunListSummary = {
  source: SimulationRunListSource
  targetSnapshotName?: string
  simulationCount: number
}
type SimulationRunListItem = {
  id: string
  orgId: string
  status: 'queued' | 'running' | 'ended'
  queuedAt: string
  startedAt?: string
  endedAt?: string
  endedReason?: string
  createdAt: string
  updatedAt: string
  itemCounts?: SimulationRunItemCounts
  includeTargetStructuredOutputs?: boolean
  simulations: (SimulationRunSimulationEntry | SimulationRunSuiteEntry)[]
  target: SimulationRunTargetAssistant | SimulationRunTargetSquad
  iterations?: number
  transport?: SimulationRunTransportConfiguration
  summary: SimulationRunListSummary
}
type SimulationRunsPaginatedResponse = {
  results: SimulationRunListItem[]
  metadata: PaginationMeta
}
type SimulationRunItemCallMonitor = { listenUrl?: string }
type SimulationRunItemCallMetadata = {
  transcript?: string
  messages?: { [key: string]: unknown }[]
  recordingUrl?: string
  monitor?: SimulationRunItemCallMonitor
}
type SimulationRunItemMetadata = {
  assistant?: { [key: string]: unknown }
  squad?: { [key: string]: unknown }
  scenario?: { [key: string]: unknown }
  personality?: { [key: string]: unknown }
  simulation?: { [key: string]: unknown }
  call?: SimulationRunItemCallMetadata
  hooks?: { [key: string]: unknown }
}
type StructuredOutputEvaluationResult = {
  structuredOutputId: string
  name: string
  path?: string
  description?: string
  schema?: JsonSchema
  extractedValue: number | string | boolean | null
  expectedValue: number | string | boolean
  comparator: '=' | '!=' | '>' | '<' | '>=' | '<='
  passed: boolean
  required: boolean
  error?: string
  isSkipped?: boolean
  skipReason?: string
}
type LatencyMetrics = {
  turnCount: number
  avgTurn?: number
  avgTranscriber?: number
  avgModel?: number
  avgVoice?: number
  avgEndpointing?: number
}
type LatencyEvaluationResult = {
  metric: 'turn' | 'model' | 'voice' | 'transcriber' | 'endpointing'
  aggregation: 'mean' | 'median' | 'p95' | 'max'
  thresholdMs: number
  actualMs?: number
  sampleCount: number
  passed: boolean
  required: boolean
  isSkipped?: boolean
  skipReason?: string
}
type TranscriptKeyValueResult = {
  index: number
  value?: string
  verdict: 'exact' | 'near' | 'missed'
  required: boolean
}
type TranscriptMetricEvaluationResult = {
  index: number
  metric: 'wer'
  comparator: '=' | '!=' | '>' | '<' | '>=' | '<='
  expectedValue: number
  actualValue: number | null
  passed: boolean
  required: boolean
}
type TranscriptEvaluationResult = {
  wer: number | null
  hits: number
  substitutions: number
  deletions: number
  insertions: number
  referenceWordCount: number
  hypothesisWordCount: number
  keyValues: TranscriptKeyValueResult[]
  evaluations: TranscriptMetricEvaluationResult[]
  passed: boolean
}
type SimulationRunItemResults = {
  structuredOutputs?: { [key: string]: { name: string; result: any | null } }
  skippedStructuredOutputs?: {
    [key: string]: {
      name: string
      unmetCondition?: { [key: string]: unknown }
      reason?: 'audio-not-supported'
    }
  }
  structuredOutputError?: string
  evaluations: StructuredOutputEvaluationResult[]
  passed: boolean
  latencyMetrics?: LatencyMetrics
  latencyEvaluations?: LatencyEvaluationResult[]
  transcriptEvaluation?: TranscriptEvaluationResult
}
type SimulationRunItemImprovementSuggestion = { issue: string; suggestion: string }
type SimulationRunItemImprovements = {
  analysis: string
  systemPromptSuggestions: SimulationRunItemImprovementSuggestion[]
  toolSuggestions: SimulationRunItemImprovementSuggestion[]
  scenarioSuggestions: SimulationRunItemImprovementSuggestion[]
  suggestedSystemPrompt?: string
}
type SimulationRunConfiguration = {
  includeTargetStructuredOutputs?: boolean
  transport?: SimulationRunTransportConfiguration
}
type SimulationRunItem = {
  id: string
  orgId: string
  simulationId: string
  status: 'queued' | 'running' | 'evaluating' | 'passed' | 'failed' | 'canceled'
  queuedAt: string
  startedAt?: string
  completedAt?: string
  failedAt?: string
  canceledAt?: string
  failureReason?: string
  callId?: string
  createdAt: string
  updatedAt: string
  runId?: string
  hooks?: (SimulationHookCallStarted | SimulationHookCallEnded)[]
  iterationNumber?: number
  sessionId?: string
  scenarioId?: string
  personalityId?: string
  metadata?: SimulationRunItemMetadata
  results?: SimulationRunItemResults
  improvementSuggestions?: SimulationRunItemImprovements
  configurations?: SimulationRunConfiguration
}
type SimulationRunItemsPaginatedResponse = {
  results: SimulationRunItem[]
  metadata: PaginationMeta
}
type SimulationSuiteTargetAssignment = { targetType: 'assistant' | 'squad'; targetId: string }
type CreateSimulationSuiteDTO = {
  name: string
  slackWebhookUrl?: string
  simulationIds: string[]
  targetAssignments?: SimulationSuiteTargetAssignment[]
  path?: string | null
}
type SimulationSuite = {
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  name: string
  slackWebhookUrl?: string
  path?: string | null
  simulationIds: string[]
  targetAssignments: SimulationSuiteTargetAssignment[]
}
type SimulationSuitesPaginatedResponse = { results: SimulationSuite[]; metadata: PaginationMeta }
type UpdateSimulationSuiteDTO = {
  name?: string
  slackWebhookUrl?: string
  simulationIds?: string[]
  targetAssignments?: SimulationSuiteTargetAssignment[]
  path?: string | null
}
type SimulationOnboardingRequirementDTO = {
  id: string
  text: string
  tag?: 'assumption' | 'not-testable' | 'voice-only'
  note?: string
}
type SimulationOnboardingOpenQuestionDTO = { id: string; text: string; why: string }
type SimulationOnboardingRequirementsDraftDTO = {
  version: number
  changeNote?: string
  sources: string[]
  requirements: SimulationOnboardingRequirementDTO[]
  openQuestions: SimulationOnboardingOpenQuestionDTO[]
}
type SimulationOnboardingRequirementsCreateDTO = {
  assistantId: string
  previousDraft?: SimulationOnboardingRequirementsDraftDTO
  feedback?: string
}
type SimulationOnboardingErrorDTO = {
  code:
    | 'SIMULATION_ONBOARDING_GENERATION_IN_PROGRESS'
    | 'SIMULATION_ONBOARDING_IDEMPOTENCY_KEY_REUSED'
    | 'SIMULATION_ONBOARDING_CONCURRENCY_LIMITED'
    | 'SIMULATION_ONBOARDING_QUOTA_EXCEEDED'
    | 'SIMULATION_ONBOARDING_QUOTA_UNAVAILABLE'
  message: string
  retryAfterSeconds?: number
  limit?: number
}
type SimulationOnboardingSuiteCreateDTO = {
  assistantId: string
  idempotencyKey: string
  requirements: SimulationOnboardingRequirementDTO[]
}
type SimulationOnboardingSuiteRefDTO = { id: string; name: string }
type SimulationOnboardingSuiteSimulationDTO = {
  id: string
  scenarioId: string
  name: string
  personalityName?: string
  successCriteria: string[]
  requirementIds: string[]
  mockedTools: string[]
}
type SimulationOnboardingCoverageGapDTO = {
  requirementId: string
  reason: 'not-testable' | 'unmapped' | 'failed' | 'budget'
  detail?: string
}
type SimulationOnboardingSuiteCoverageDTO = {
  covered: number
  total: number
  gaps: SimulationOnboardingCoverageGapDTO[]
  retryable: number
}
type SimulationOnboardingSuiteDocsDTO = { bestPractices: string; toolMocks: string }
type SimulationOnboardingToolGapDTO = {
  toolName: string
  assistantName?: string
  reason:
    | 'dynamic-handoff'
    | 'destination-not-plain'
    | 'destination-unresolved'
    | 'destination-truncated'
    | 'transfer-external'
    | 'destination-name-unscoped'
    | 'native-tool-shadowed'
  destinationNames?: string[]
}
type SimulationOnboardingSuiteViewDTO = {
  suite: SimulationOnboardingSuiteRefDTO
  assistantId: string
  simulations: SimulationOnboardingSuiteSimulationDTO[]
  coverage: SimulationOnboardingSuiteCoverageDTO
  requirements: SimulationOnboardingRequirementDTO[]
  docs: SimulationOnboardingSuiteDocsDTO
  reused: boolean
  failedEditSimulationIds?: string[]
  toolGaps?: SimulationOnboardingToolGapDTO[]
}
type SimulationOnboardingSuiteEditDTO = { simulationId: string; instruction: string }
type SimulationOnboardingSuiteUpdateDTO = {
  patchKey: string
  removeSimulationIds?: string[]
  edits?: SimulationOnboardingSuiteEditDTO[]
  retryFailed?: boolean
}
type CreateSimulationDTO = {
  name?: string
  scenarioId: string
  personalityId: string
  path?: string | null
}
type Simulation = {
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  name?: string
  scenarioId: string
  personalityId: string
  path?: string | null
}
type SimulationConcurrencyResponse = {
  orgId: string
  concurrencyLimit: number
  activeSimulations: number
  availableToStart: number
  chatConcurrencyLimit: number
  createdAt: string | null
  updatedAt: string | null
  isDefault: boolean
}
type UpdateSimulationDTO = {
  name?: string
  scenarioId?: string
  personalityId?: string
  path?: string | null
}
type InsightFormula = { name?: string; formula: string }
type BarInsightMetadata = {
  xAxisLabel?: string
  yAxisLabel?: string
  yAxisMin?: number
  yAxisMax?: number
  name?: string
}
type InsightTimeRangeWithStep = {
  step?: 'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'
  start?: { [key: string]: unknown }
  end?: { [key: string]: unknown }
  timezone?: string
}
type FilterStringTypeColumnOnCallTable = {
  column:
    | 'assistantId'
    | 'workflowId'
    | 'squadId'
    | 'phoneNumberId'
    | 'type'
    | 'customerNumber'
    | 'status'
    | 'endedReason'
    | 'forwardedPhoneNumber'
    | 'campaignId'
  operator: '=' | '!=' | 'contains' | 'not_contains'
  value: string
}
type FilterStringArrayTypeColumnOnCallTable = {
  column:
    | 'assistantId'
    | 'workflowId'
    | 'squadId'
    | 'phoneNumberId'
    | 'type'
    | 'customerNumber'
    | 'status'
    | 'endedReason'
    | 'forwardedPhoneNumber'
    | 'campaignId'
  operator: 'in' | 'not_in' | 'is_empty' | 'is_not_empty'
  value: string[]
}
type FilterNumberTypeColumnOnCallTable = {
  column:
    | 'duration'
    | 'cost'
    | 'averageModelLatency'
    | 'averageVoiceLatency'
    | 'averageTranscriberLatency'
    | 'averageTurnLatency'
    | 'averageEndpointingLatency'
  operator: '=' | '!=' | '>' | '<' | '>=' | '<='
  value: number
}
type FilterNumberArrayTypeColumnOnCallTable = {
  column:
    | 'duration'
    | 'cost'
    | 'averageModelLatency'
    | 'averageVoiceLatency'
    | 'averageTranscriberLatency'
    | 'averageTurnLatency'
    | 'averageEndpointingLatency'
  operator: 'in' | 'not_in' | 'is_empty' | 'is_not_empty'
  value: number[]
}
type FilterDateTypeColumnOnCallTable = {
  column: 'startedAt' | 'endedAt'
  operator: '=' | '!=' | '>' | '<' | '>=' | '<='
  value: string
}
type FilterStructuredOutputColumnOnCallTable = {
  column: 'artifact.structuredOutputs[OutputID]'
  operator:
    | '='
    | '!='
    | '>'
    | '<'
    | '>='
    | '<='
    | 'in'
    | 'not_in'
    | 'contains'
    | 'not_contains'
    | 'is_empty'
    | 'is_not_empty'
  value: { [key: string]: unknown }
}
type JSONQueryOnCallTableWithStringTypeColumn = {
  type: 'vapiql-json'
  table: 'call'
  filters?: (
    | FilterStringTypeColumnOnCallTable
    | FilterStringArrayTypeColumnOnCallTable
    | FilterNumberTypeColumnOnCallTable
    | FilterNumberArrayTypeColumnOnCallTable
    | FilterDateTypeColumnOnCallTable
    | FilterStructuredOutputColumnOnCallTable
  )[]
  column: 'id' | 'artifact.structuredOutputs[OutputID]'
  operation: 'count'
  name?: string
}
type JSONQueryOnCallTableWithNumberTypeColumn = {
  type: 'vapiql-json'
  table: 'call'
  filters?: (
    | FilterStringTypeColumnOnCallTable
    | FilterStringArrayTypeColumnOnCallTable
    | FilterNumberTypeColumnOnCallTable
    | FilterNumberArrayTypeColumnOnCallTable
    | FilterDateTypeColumnOnCallTable
    | FilterStructuredOutputColumnOnCallTable
  )[]
  column:
    | 'averageGptLiveHandoffLatency'
    | 'averageGptLiveReasonerStepLatency'
    | 'averageGptLiveToolLatency'
    | 'cost'
    | 'duration'
    | 'averageModelLatency'
    | 'averageVoiceLatency'
    | 'averageTranscriberLatency'
    | 'averageTurnLatency'
    | 'averageEndpointingLatency'
    | 'artifact.structuredOutputs[OutputID]'
  operation: 'count' | 'average' | 'sum' | 'min' | 'max'
  name?: string
}
type JSONQueryOnCallTableWithStructuredOutputColumn = {
  type: 'vapiql-json'
  table: 'call'
  filters?: (
    | FilterStringTypeColumnOnCallTable
    | FilterStringArrayTypeColumnOnCallTable
    | FilterNumberTypeColumnOnCallTable
    | FilterNumberArrayTypeColumnOnCallTable
    | FilterDateTypeColumnOnCallTable
    | FilterStructuredOutputColumnOnCallTable
  )[]
  column: 'artifact.structuredOutputs[OutputID]'
  operation: 'average' | 'count' | 'sum' | 'min' | 'max'
  name?: string
}
type EventsTableStringCondition = {
  column: string
  operator: '=' | '!=' | 'contains' | 'notContains'
  value: string
}
type EventsTableNumberCondition = {
  column: string
  operator: '=' | '!=' | '>' | '>=' | '<' | '<='
  value: number
}
type EventsTableBooleanCondition = { column: string; operator: '='; value: boolean }
type JSONQueryOnEventsTable = {
  type: 'vapiql-json'
  table: 'events'
  on:
    | 'call.started'
    | 'call.ended'
    | 'call.inProgress'
    | 'call.queued'
    | 'call.transportConnected'
    | 'call.transportDisconnected'
    | 'call.transportReconnected'
    | 'call.transferInitiated'
    | 'call.transferCompleted'
    | 'call.transferFailed'
    | 'call.transferCancelled'
    | 'call.handoffInitiated'
    | 'call.handoffCompleted'
    | 'call.handoffFailed'
    | 'call.assistantSwapped'
    | 'call.assistantStarted'
    | 'call.customerJoined'
    | 'call.customerLeft'
    | 'call.controlReceived'
    | 'call.listenStarted'
    | 'call.recordingStarted'
    | 'call.recordingPaused'
    | 'call.recordingResumed'
    | 'call.voicemailDetected'
    | 'call.voicemailNotDetected'
    | 'call.dtmfReceived'
    | 'call.dtmfSent'
    | 'call.amdDetected'
    | 'call.hookTriggered'
    | 'call.hookSucceeded'
    | 'call.hookFailed'
    | 'serverMessage.requestSucceeded'
    | 'serverMessage.requestFailed'
    | 'call.statusReceived'
    | 'call.silenceTimeout'
    | 'call.microphoneTimeout'
    | 'call.maxDurationReached'
    | 'assistant.voice.requestStarted'
    | 'assistant.voice.requestSucceeded'
    | 'assistant.voice.requestFailed'
    | 'assistant.voice.connectionOpened'
    | 'assistant.voice.connectionClosed'
    | 'assistant.voice.firstAudioReceived'
    | 'assistant.voice.audioChunkReceived'
    | 'assistant.voice.generationSucceeded'
    | 'assistant.voice.generationFailed'
    | 'assistant.voice.textPushed'
    | 'assistant.voice.reconnecting'
    | 'assistant.voice.cleanup'
    | 'assistant.voice.clearing'
    | 'assistant.voice.voiceSwitched'
    | 'assistant.model.requestStarted'
    | 'assistant.model.requestSucceeded'
    | 'assistant.model.requestFailed'
    | 'assistant.model.requestAttemptStarted'
    | 'assistant.model.requestAttemptSucceeded'
    | 'assistant.model.requestAttemptFailed'
    | 'assistant.knowledgeBase.requestSucceeded'
    | 'assistant.model.connectionOpened'
    | 'assistant.model.connectionClosed'
    | 'assistant.model.firstTokenReceived'
    | 'assistant.model.tokenReceived'
    | 'assistant.model.responseSucceeded'
    | 'assistant.model.responseFailed'
    | 'assistant.model.responseEmpty'
    | 'assistant.model.toolCallsReceived'
    | 'assistant.model.reconnecting'
    | 'assistant.model.cleanup'
    | 'assistant.model.clearing'
    | 'assistant.tool.started'
    | 'assistant.tool.completed'
    | 'assistant.tool.failed'
    | 'assistant.tool.delayedMessageSent'
    | 'assistant.tool.timeout'
    | 'assistant.tool.asyncCallbackReceived'
    | 'assistant.skill.loaded'
    | 'assistant.transcriber.requestStarted'
    | 'assistant.transcriber.requestSucceeded'
    | 'assistant.transcriber.requestFailed'
    | 'assistant.transcriber.connectionOpened'
    | 'assistant.transcriber.connectionClosed'
    | 'assistant.transcriber.partialTranscript'
    | 'assistant.transcriber.finalTranscript'
    | 'assistant.transcriber.keepAlive'
    | 'assistant.transcriber.reconnecting'
    | 'assistant.transcriber.cleanup'
    | 'assistant.transcriber.clearing'
    | 'assistant.transcriber.transcriptIgnored'
    | 'assistant.transcriber.languageSwitched'
    | 'assistant.analysis.structuredOutputRequest'
    | 'assistant.analysis.structuredOutputResponse'
    | 'assistant.analysis.structuredOutputError'
    | 'assistant.analysis.structuredOutputGenerated'
    | 'assistant.analysis.structuredOutputSkipped'
    | 'pipeline.turnStarted'
    | 'pipeline.cleared'
    | 'pipeline.botSpeechStarted'
    | 'pipeline.botSpeechStopped'
    | 'pipeline.userSpeechStarted'
    | 'pipeline.userSpeechStopped'
    | 'pipeline.endpointingTriggered'
    | 'pipeline.firstMessageStarted'
    | 'pipeline.firstMessageCompleted'
    | 'pipeline.denoiserFailed'
  column?: string
  operation: 'count' | 'percentage'
  filters?: (
    | EventsTableStringCondition
    | EventsTableNumberCondition
    | EventsTableBooleanCondition
  )[]
  name?: string
}
type CreateBarInsightFromCallTableDTO = {
  name?: string
  type: 'bar'
  formulas?: InsightFormula[]
  metadata?: BarInsightMetadata
  timeRange?: InsightTimeRangeWithStep
  groupBy?:
    | 'assistantId'
    | 'workflowId'
    | 'squadId'
    | 'phoneNumberId'
    | 'type'
    | 'endedReason'
    | 'customerNumber'
    | 'campaignId'
    | 'artifact.structuredOutputs[OutputID]'
  queries: (
    | JSONQueryOnCallTableWithStringTypeColumn
    | JSONQueryOnCallTableWithNumberTypeColumn
    | JSONQueryOnCallTableWithStructuredOutputColumn
    | JSONQueryOnEventsTable
  )[]
}
type InsightTimeRange = {
  start?: { [key: string]: unknown }
  end?: { [key: string]: unknown }
  timezone?: string
}
type CreatePieInsightFromCallTableDTO = {
  name?: string
  type: 'pie'
  formulas?: InsightFormula[]
  timeRange?: InsightTimeRange
  groupBy?:
    | 'assistantId'
    | 'workflowId'
    | 'squadId'
    | 'phoneNumberId'
    | 'type'
    | 'endedReason'
    | 'customerNumber'
    | 'campaignId'
    | 'artifact.structuredOutputs[OutputID]'
  queries: (
    | JSONQueryOnCallTableWithStringTypeColumn
    | JSONQueryOnCallTableWithNumberTypeColumn
    | JSONQueryOnCallTableWithStructuredOutputColumn
    | JSONQueryOnEventsTable
  )[]
}
type LineInsightMetadata = {
  xAxisLabel?: string
  yAxisLabel?: string
  yAxisMin?: number
  yAxisMax?: number
  name?: string
}
type CreateLineInsightFromCallTableDTO = {
  name?: string
  type: 'line'
  formulas?: InsightFormula[]
  metadata?: LineInsightMetadata
  timeRange?: InsightTimeRangeWithStep
  groupBy?:
    | 'assistantId'
    | 'workflowId'
    | 'squadId'
    | 'phoneNumberId'
    | 'type'
    | 'endedReason'
    | 'customerNumber'
    | 'campaignId'
    | 'artifact.structuredOutputs[OutputID]'
  queries: (
    | JSONQueryOnCallTableWithStringTypeColumn
    | JSONQueryOnCallTableWithNumberTypeColumn
    | JSONQueryOnCallTableWithStructuredOutputColumn
    | JSONQueryOnEventsTable
  )[]
}
type CreateTextInsightFromCallTableDTO = {
  name?: string
  type: 'text'
  formula?: { [key: string]: unknown }
  timeRange?: InsightTimeRange
  queries: (
    | JSONQueryOnCallTableWithStringTypeColumn
    | JSONQueryOnCallTableWithNumberTypeColumn
    | JSONQueryOnCallTableWithStructuredOutputColumn
    | JSONQueryOnEventsTable
  )[]
}
type BarInsight = {
  name?: string
  type: 'bar'
  formulas?: InsightFormula[]
  metadata?: BarInsightMetadata
  timeRange?: InsightTimeRangeWithStep
  groupBy?:
    | 'assistantId'
    | 'workflowId'
    | 'squadId'
    | 'phoneNumberId'
    | 'type'
    | 'endedReason'
    | 'customerNumber'
    | 'campaignId'
    | 'artifact.structuredOutputs[OutputID]'
  queries: (
    | JSONQueryOnCallTableWithStringTypeColumn
    | JSONQueryOnCallTableWithNumberTypeColumn
    | JSONQueryOnCallTableWithStructuredOutputColumn
    | JSONQueryOnEventsTable
  )[]
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  systemKey?: string
}
type PieInsight = {
  name?: string
  type: 'pie'
  formulas?: InsightFormula[]
  timeRange?: InsightTimeRange
  groupBy?:
    | 'assistantId'
    | 'workflowId'
    | 'squadId'
    | 'phoneNumberId'
    | 'type'
    | 'endedReason'
    | 'customerNumber'
    | 'campaignId'
    | 'artifact.structuredOutputs[OutputID]'
  queries: (
    | JSONQueryOnCallTableWithStringTypeColumn
    | JSONQueryOnCallTableWithNumberTypeColumn
    | JSONQueryOnCallTableWithStructuredOutputColumn
    | JSONQueryOnEventsTable
  )[]
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  systemKey?: string
}
type LineInsight = {
  name?: string
  type: 'line'
  formulas?: InsightFormula[]
  metadata?: LineInsightMetadata
  timeRange?: InsightTimeRangeWithStep
  groupBy?:
    | 'assistantId'
    | 'workflowId'
    | 'squadId'
    | 'phoneNumberId'
    | 'type'
    | 'endedReason'
    | 'customerNumber'
    | 'campaignId'
    | 'artifact.structuredOutputs[OutputID]'
  queries: (
    | JSONQueryOnCallTableWithStringTypeColumn
    | JSONQueryOnCallTableWithNumberTypeColumn
    | JSONQueryOnCallTableWithStructuredOutputColumn
    | JSONQueryOnEventsTable
  )[]
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  systemKey?: string
}
type TextInsight = {
  name?: string
  type: 'text'
  formula?: { [key: string]: unknown }
  timeRange?: InsightTimeRange
  queries: (
    | JSONQueryOnCallTableWithStringTypeColumn
    | JSONQueryOnCallTableWithNumberTypeColumn
    | JSONQueryOnCallTableWithStructuredOutputColumn
    | JSONQueryOnEventsTable
  )[]
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  systemKey?: string
}
type Insight = {
  name?: string
  type: 'bar' | 'line' | 'pie' | 'text'
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  systemKey?: string
}
type InsightPaginatedResponse = { results: Insight[]; metadata: PaginationMeta }
type UpdateBarInsightFromCallTableDTO = {
  name?: string
  type?: 'bar'
  formulas?: InsightFormula[]
  metadata?: BarInsightMetadata
  timeRange?: InsightTimeRangeWithStep
  groupBy?:
    | 'assistantId'
    | 'workflowId'
    | 'squadId'
    | 'phoneNumberId'
    | 'type'
    | 'endedReason'
    | 'customerNumber'
    | 'campaignId'
    | 'artifact.structuredOutputs[OutputID]'
  queries?: (
    | JSONQueryOnCallTableWithStringTypeColumn
    | JSONQueryOnCallTableWithNumberTypeColumn
    | JSONQueryOnCallTableWithStructuredOutputColumn
    | JSONQueryOnEventsTable
  )[]
}
type UpdatePieInsightFromCallTableDTO = {
  name?: string
  type?: 'pie'
  formulas?: InsightFormula[]
  timeRange?: InsightTimeRange
  groupBy?:
    | 'assistantId'
    | 'workflowId'
    | 'squadId'
    | 'phoneNumberId'
    | 'type'
    | 'endedReason'
    | 'customerNumber'
    | 'campaignId'
    | 'artifact.structuredOutputs[OutputID]'
  queries?: (
    | JSONQueryOnCallTableWithStringTypeColumn
    | JSONQueryOnCallTableWithNumberTypeColumn
    | JSONQueryOnCallTableWithStructuredOutputColumn
    | JSONQueryOnEventsTable
  )[]
}
type UpdateLineInsightFromCallTableDTO = {
  name?: string
  type?: 'line'
  formulas?: InsightFormula[]
  metadata?: LineInsightMetadata
  timeRange?: InsightTimeRangeWithStep
  groupBy?:
    | 'assistantId'
    | 'workflowId'
    | 'squadId'
    | 'phoneNumberId'
    | 'type'
    | 'endedReason'
    | 'customerNumber'
    | 'campaignId'
    | 'artifact.structuredOutputs[OutputID]'
  queries?: (
    | JSONQueryOnCallTableWithStringTypeColumn
    | JSONQueryOnCallTableWithNumberTypeColumn
    | JSONQueryOnCallTableWithStructuredOutputColumn
    | JSONQueryOnEventsTable
  )[]
}
type UpdateTextInsightFromCallTableDTO = {
  name?: string
  type?: 'text'
  formula?: { [key: string]: unknown }
  timeRange?: InsightTimeRange
  queries?: (
    | JSONQueryOnCallTableWithStringTypeColumn
    | JSONQueryOnCallTableWithNumberTypeColumn
    | JSONQueryOnCallTableWithStructuredOutputColumn
    | JSONQueryOnEventsTable
  )[]
}
type InsightRunFormatPlan = { format?: 'raw' | 'recharts' }
type InsightRunDTO = {
  formatPlan?: InsightRunFormatPlan
  timeRangeOverride?: InsightTimeRangeWithStep
  assistantId?: string
}
type InsightRunResponse = {
  id: string
  insightId: string
  orgId: string
  createdAt: string
  updatedAt: string
}
type BoardItemPosition = { x: number; y: number }
type BoardItemSize = { width: number; height: number }
type BoardInsightItem = {
  type: 'insight'
  insightId: string
  systemKey?: string
  position: BoardItemPosition
  size: BoardItemSize
}
type BoardMetricWidgetItem = {
  type: 'failed_calls_list' | 'concurrency_chart' | 'average_cost_breakdown_chart'
  position: BoardItemPosition
  size: BoardItemSize
  insightId?: string
  systemKey?: string
}
type BoardLayout = { columns: number }
type CreateBoardDTO = {
  items?: (BoardInsightItem | BoardMetricWidgetItem)[]
  name: string
  layout: BoardLayout
  timeRangeOverride?: InsightTimeRangeWithStep
}
type Board = {
  items?: (BoardInsightItem | BoardMetricWidgetItem)[]
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  systemKey?: string
  name: string
  layout: BoardLayout
  timeRangeOverride?: InsightTimeRangeWithStep
}
type BoardPaginatedResponse = { results: Board[]; metadata: PaginationMeta }
type UpdateBoardDTO = {
  items?: (BoardInsightItem | BoardMetricWidgetItem)[]
  name?: string
  layout?: BoardLayout
  timeRangeOverride?: InsightTimeRangeWithStep
}
type ChatEvalAssistantMessageMockToolCall = { name: string; arguments?: { [key: string]: unknown } }
type ChatEvalAssistantMessageMock = {
  role: 'assistant'
  content?: string
  toolCalls?: ChatEvalAssistantMessageMockToolCall[]
}
type ChatEvalSystemMessageMock = { role: 'system'; content: string }
type ChatEvalToolResponseMessageMock = { role: 'tool'; content: string }
type EvalOpenAIModel = {
  provider: 'openai'
  model:
    | 'gpt-6.1-terra'
    | 'gpt-6-luna'
    | 'gpt-5.6-sol'
    | 'gpt-5.6-terra'
    | 'gpt-5.6-luna'
    | 'gpt-5.5'
    | 'chat-latest'
    | 'gpt-5.4'
    | 'gpt-5.4-mini'
    | 'gpt-5.4-nano'
    | 'gpt-5.2'
    | 'gpt-5.2-chat-latest'
    | 'gpt-5.1'
    | 'gpt-5.1-chat-latest'
    | 'gpt-5'
    | 'gpt-5-chat-latest'
    | 'gpt-5-mini'
    | 'gpt-5-nano'
    | 'gpt-4.1-2025-04-14'
    | 'gpt-4.1-mini-2025-04-14'
    | 'gpt-4.1-nano-2025-04-14'
    | 'gpt-4.1'
    | 'gpt-4.1-mini'
    | 'gpt-4.1-nano'
    | 'chatgpt-4o-latest'
    | 'o3'
    | 'o3-mini'
    | 'o4-mini'
    | 'o1-mini'
    | 'o1-mini-2024-09-12'
    | 'gpt-4o-mini-2024-07-18'
    | 'gpt-4o-mini'
    | 'gpt-4o'
    | 'gpt-4o-2024-05-13'
    | 'gpt-4o-2024-08-06'
    | 'gpt-4o-2024-11-20'
    | 'gpt-4-turbo'
    | 'gpt-4-turbo-2024-04-09'
    | 'gpt-4-turbo-preview'
    | 'gpt-4-0125-preview'
    | 'gpt-4-1106-preview'
    | 'gpt-4'
    | 'gpt-4-0613'
    | 'gpt-3.5-turbo'
    | 'gpt-3.5-turbo-0125'
    | 'gpt-3.5-turbo-1106'
    | 'gpt-3.5-turbo-16k'
    | 'gpt-3.5-turbo-0613'
    | 'gpt-5.6-luna:westus3'
    | 'gpt-5.6-terra:westus3'
    | 'gpt-5.6-sol:westus3'
    | 'gpt-5.4:eastus2'
    | 'gpt-5.4:swedencentral'
    | 'gpt-5.4-mini:eastus2'
    | 'gpt-5.4-mini:swedencentral'
    | 'gpt-5.4-nano:eastus2'
    | 'gpt-5.4-nano:swedencentral'
    | 'gpt-5.2:eastus2'
    | 'gpt-5.2:swedencentral'
    | 'gpt-5.1:eastus2'
    | 'gpt-5.1:swedencentral'
    | 'gpt-5:eastus2'
    | 'gpt-5:swedencentral'
    | 'gpt-5:canadaeast'
    | 'gpt-5:eastus'
    | 'gpt-5:westeurope'
    | 'gpt-5:germanywestcentral'
    | 'gpt-5:polandcentral'
    | 'gpt-5:spaincentral'
    | 'gpt-5-mini:eastus2'
    | 'gpt-5-mini:swedencentral'
    | 'gpt-5-mini:westeurope'
    | 'gpt-5-mini:germanywestcentral'
    | 'gpt-5-mini:polandcentral'
    | 'gpt-5-mini:spaincentral'
    | 'gpt-5-nano:eastus2'
    | 'gpt-5-nano:swedencentral'
    | 'gpt-4.1-2025-04-14:westus'
    | 'gpt-4.1-2025-04-14:eastus2'
    | 'gpt-4.1-2025-04-14:eastus'
    | 'gpt-4.1-2025-04-14:westus3'
    | 'gpt-4.1-2025-04-14:northcentralus'
    | 'gpt-4.1-2025-04-14:southcentralus'
    | 'gpt-4.1-2025-04-14:westeurope'
    | 'gpt-4.1-2025-04-14:germanywestcentral'
    | 'gpt-4.1-2025-04-14:polandcentral'
    | 'gpt-4.1-2025-04-14:spaincentral'
    | 'gpt-4.1-mini-2025-04-14:westus'
    | 'gpt-4.1-mini-2025-04-14:eastus2'
    | 'gpt-4.1-mini-2025-04-14:eastus'
    | 'gpt-4.1-mini-2025-04-14:westus3'
    | 'gpt-4.1-mini-2025-04-14:northcentralus'
    | 'gpt-4.1-mini-2025-04-14:southcentralus'
    | 'gpt-4.1-mini-2025-04-14:westeurope'
    | 'gpt-4.1-mini-2025-04-14:germanywestcentral'
    | 'gpt-4.1-mini-2025-04-14:polandcentral'
    | 'gpt-4.1-mini-2025-04-14:spaincentral'
    | 'gpt-4.1-nano-2025-04-14:westus'
    | 'gpt-4.1-nano-2025-04-14:eastus2'
    | 'gpt-4.1-nano-2025-04-14:westus3'
    | 'gpt-4.1-nano-2025-04-14:northcentralus'
    | 'gpt-4.1-nano-2025-04-14:southcentralus'
    | 'gpt-4o-2024-11-20:swedencentral'
    | 'gpt-4o-2024-11-20:westus'
    | 'gpt-4o-2024-11-20:eastus2'
    | 'gpt-4o-2024-11-20:eastus'
    | 'gpt-4o-2024-11-20:westus3'
    | 'gpt-4o-2024-11-20:southcentralus'
    | 'gpt-4o-2024-11-20:westeurope'
    | 'gpt-4o-2024-11-20:germanywestcentral'
    | 'gpt-4o-2024-11-20:polandcentral'
    | 'gpt-4o-2024-11-20:spaincentral'
    | 'gpt-4o-2024-08-06:westus'
    | 'gpt-4o-2024-08-06:westus3'
    | 'gpt-4o-2024-08-06:eastus'
    | 'gpt-4o-2024-08-06:eastus2'
    | 'gpt-4o-2024-08-06:northcentralus'
    | 'gpt-4o-2024-08-06:southcentralus'
    | 'gpt-4o-mini-2024-07-18:westus'
    | 'gpt-4o-mini-2024-07-18:westus3'
    | 'gpt-4o-mini-2024-07-18:eastus'
    | 'gpt-4o-mini-2024-07-18:eastus2'
    | 'gpt-4o-mini-2024-07-18:northcentralus'
    | 'gpt-4o-mini-2024-07-18:southcentralus'
    | 'gpt-4o-2024-05-13:eastus2'
    | 'gpt-4o-2024-05-13:eastus'
    | 'gpt-4o-2024-05-13:northcentralus'
    | 'gpt-4o-2024-05-13:southcentralus'
    | 'gpt-4o-2024-05-13:westus3'
    | 'gpt-4o-2024-05-13:westus'
    | 'gpt-4-turbo-2024-04-09:eastus2'
    | 'gpt-4-0125-preview:eastus'
    | 'gpt-4-0125-preview:northcentralus'
    | 'gpt-4-0125-preview:southcentralus'
    | 'gpt-4-1106-preview:australiaeast'
    | 'gpt-4-1106-preview:canadaeast'
    | 'gpt-4-1106-preview:france'
    | 'gpt-4-1106-preview:india'
    | 'gpt-4-1106-preview:norway'
    | 'gpt-4-1106-preview:swedencentral'
    | 'gpt-4-1106-preview:uk'
    | 'gpt-4-1106-preview:westus'
    | 'gpt-4-1106-preview:westus3'
    | 'gpt-4-0613:canadaeast'
    | 'gpt-3.5-turbo-0125:canadaeast'
    | 'gpt-3.5-turbo-0125:northcentralus'
    | 'gpt-3.5-turbo-0125:southcentralus'
    | 'gpt-3.5-turbo-1106:canadaeast'
    | 'gpt-3.5-turbo-1106:westus'
    | 'gpt-4.1:australiaeast'
    | 'gpt-4o:australiaeast'
    | 'gpt-5.4-mini:australiaeast'
    | 'gpt-5.6-luna:australiaeast'
    | 'gpt-6-luna:australiaeast'
  temperature?: number
  maxTokens?: number
  messages: { [key: string]: unknown }[]
}
type EvalAnthropicModel = {
  provider: 'anthropic'
  model:
    | 'claude-3-opus-20240229'
    | 'claude-3-sonnet-20240229'
    | 'claude-3-haiku-20240307'
    | 'claude-3-5-sonnet-20240620'
    | 'claude-3-5-sonnet-20241022'
    | 'claude-3-5-haiku-20241022'
    | 'claude-3-7-sonnet-20250219'
    | 'claude-opus-4-20250514'
    | 'claude-opus-4-5-20251101'
    | 'claude-opus-4-6'
    | 'claude-sonnet-4-20250514'
    | 'claude-sonnet-4-5-20250929'
    | 'claude-sonnet-4-6'
    | 'claude-sonnet-5'
    | 'claude-haiku-4-5-20251001'
    | 'claude-haiku-5-5'
  reasoningEffort?: 'none' | 'low' | 'medium' | 'high' | 'xhigh' | 'max'
  thinking?: AnthropicThinkingConfig
  temperature?: number
  maxTokens?: number
  messages: { [key: string]: unknown }[]
}
type EvalGoogleModel = {
  provider: 'google'
  model:
    | 'gemini-3.8-flash'
    | 'gemini-3.5-flash'
    | 'gemini-3.1-flash-lite'
    | 'gemini-3-flash-preview'
    | 'gemini-2.5-pro'
    | 'gemini-2.5-flash'
    | 'gemini-2.5-flash-lite'
    | 'gemini-2.0-flash-thinking-exp'
    | 'gemini-2.0-pro-exp-02-05'
    | 'gemini-2.0-flash'
    | 'gemini-2.0-flash-lite'
    | 'gemini-2.0-flash-exp'
    | 'gemini-2.0-flash-realtime-exp'
    | 'gemini-1.5-flash'
    | 'gemini-1.5-flash-002'
    | 'gemini-1.5-pro'
    | 'gemini-1.5-pro-002'
    | 'gemini-1.0-pro'
  temperature?: number
  maxTokens?: number
  messages: { [key: string]: unknown }[]
}
type EvalCustomModel = {
  provider: 'custom-llm'
  url: string
  headers?: { [key: string]: unknown }
  timeoutSeconds?: number
  model: string
  temperature?: number
  maxTokens?: number
  messages: { [key: string]: unknown }[]
}
type AssistantMessageJudgePlanAI = {
  model: EvalOpenAIModel | EvalAnthropicModel | EvalGoogleModel | EvalCustomModel
  type: 'ai'
  autoIncludeMessageHistory?: boolean
}
type ChatEvalToolResponseMessageEvaluation = {
  role: 'tool'
  judgePlan: AssistantMessageJudgePlanAI
}
type ChatEvalUserMessageMock = { role: 'user'; content: string }
type AssistantMessageJudgePlanExact = {
  type: 'exact'
  content: string
  toolCalls?: ChatEvalAssistantMessageMockToolCall[]
}
type AssistantMessageJudgePlanRegex = {
  type: 'regex'
  content: string
  toolCalls?: ChatEvalAssistantMessageMockToolCall[]
}
type AssistantMessageEvaluationContinuePlan = {
  exitOnFailureEnabled?: boolean
  contentOverride?: string
  toolCallsOverride?: ChatEvalAssistantMessageMockToolCall[]
}
type ChatEvalAssistantMessageEvaluation = {
  role: 'assistant'
  judgePlan:
    | AssistantMessageJudgePlanExact
    | AssistantMessageJudgePlanRegex
    | AssistantMessageJudgePlanAI
  continuePlan?: AssistantMessageEvaluationContinuePlan
}
type CreateEvalDTO = {
  messages: (
    | ChatEvalAssistantMessageMock
    | ChatEvalSystemMessageMock
    | ChatEvalToolResponseMessageMock
    | ChatEvalToolResponseMessageEvaluation
    | ChatEvalUserMessageMock
    | ChatEvalAssistantMessageEvaluation
  )[]
  name?: string
  description?: string
  type: 'chat.mockConversation'
}
type Eval = {
  messages: (
    | ChatEvalAssistantMessageMock
    | ChatEvalSystemMessageMock
    | ChatEvalToolResponseMessageMock
    | ChatEvalToolResponseMessageEvaluation
    | ChatEvalUserMessageMock
    | ChatEvalAssistantMessageEvaluation
  )[]
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  name?: string
  description?: string
  type: 'chat.mockConversation'
}
type EvalPaginatedResponse = { results: Eval[]; metadata: PaginationMeta }
type UpdateEvalDTO = {
  messages?: (
    | ChatEvalAssistantMessageMock
    | ChatEvalSystemMessageMock
    | ChatEvalToolResponseMessageMock
    | ChatEvalToolResponseMessageEvaluation
    | ChatEvalUserMessageMock
    | ChatEvalAssistantMessageEvaluation
  )[]
  name?: string
  description?: string
  type?: 'chat.mockConversation'
}
type EvalRunTargetAssistant = {
  assistant?: TransientAssistantDTO
  assistantOverrides?: AssistantOverrides
  type: 'assistant'
  assistantId?: string
}
type EvalRunTargetSquad = {
  squad?: CreateSquadDTO
  assistantOverrides?: AssistantOverrides
  type: 'squad'
  squadId?: string
}
type EvalRunResult = {
  status: 'pass' | 'fail'
  messages: (
    | ChatEvalUserMessageMock
    | ChatEvalSystemMessageMock
    | ChatEvalToolResponseMessageMock
    | ChatEvalAssistantMessageMock
  )[]
  startedAt: string
  endedAt: string
}
type EvalRun = {
  status: 'running' | 'ended' | 'queued'
  endedReason: 'mockConversation.done' | 'error' | 'timeout' | 'cancelled' | 'aborted'
  eval?: CreateEvalDTO
  target: EvalRunTargetAssistant | EvalRunTargetSquad
  id: string
  orgId: string
  createdAt: string
  startedAt: string
  endedAt: string
  endedMessage?: string
  results: EvalRunResult[]
  cost: number
  costs: { [key: string]: unknown }[]
  type: 'eval'
  evalId?: string
}
type CreateEvalRunDTO = {
  eval?: CreateEvalDTO
  target: EvalRunTargetAssistant | EvalRunTargetSquad
  type: 'eval'
  evalId?: string
}
type EvalRunPaginatedResponse = { results: EvalRun[]; metadata: PaginationMeta }
type Scorecard = {
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  name?: string
  description?: string
  metrics: ScorecardMetric[]
  assistantIds?: string[]
}
type UpdateScorecardDTO = {
  name?: string
  description?: string
  metrics?: ScorecardMetric[]
  assistantIds?: string[]
}
type ScorecardPaginatedResponse = { results: Scorecard[]; metadata: PaginationMeta }
type ProviderResource = {
  id: string
  orgId: string
  createdAt: string
  updatedAt: string
  provider: 'cartesia' | '11labs'
  resourceName: 'pronunciation-dictionary'
  resourceId: string
  resource: { [key: string]: unknown }
}
type ProviderResourcePaginatedResponse = { results: ProviderResource[]; metadata: PaginationMeta }
type VariableValueGroupBy = { key: string }
type TimeRange = {
  step?:
    | 'second'
    | 'minute'
    | 'hour'
    | 'day'
    | 'week'
    | 'month'
    | 'quarter'
    | 'year'
    | 'decade'
    | 'century'
    | 'millennium'
  start?: string
  end?: string
  timezone?: string
}
type AnalyticsOperation = {
  operation: 'sum' | 'avg' | 'count' | 'min' | 'max' | 'history'
  column:
    | 'id'
    | 'cost'
    | 'costBreakdown.llm'
    | 'costBreakdown.stt'
    | 'costBreakdown.tts'
    | 'costBreakdown.vapi'
    | 'costBreakdown.transport'
    | 'costBreakdown.analysisBreakdown.summary'
    | 'costBreakdown.transcriber'
    | 'costBreakdown.ttsCharacters'
    | 'costBreakdown.llmPromptTokens'
    | 'costBreakdown.llmCompletionTokens'
    | 'costBreakdown.llmCachedPromptTokens'
    | 'duration'
    | 'concurrency'
    | 'minutesUsed'
  alias?: string
}
type AnalyticsQuery = {
  table: 'call' | 'subscription'
  groupBy?: 'type' | 'assistantId' | 'endedReason' | 'analysis.successEvaluation' | 'status'
  groupByVariableValue?: VariableValueGroupBy[]
  name: string
  timeRange?: TimeRange
  operations: AnalyticsOperation[]
}
type AnalyticsQueryDTO = { queries: AnalyticsQuery[] }
type AnalyticsQueryResult = {
  name: string
  timeRange: TimeRange
  result: { [key: string]: unknown }[]
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/assistant': {
      $post: {
        input: { json: CreateAssistantDTO }
        output: AssistantSaveResponse
        outputFormat: 'json'
        status: 201
      }
      $get: {
        input: {
          query: {
            limit?: unknown
            createdAtGt?: string
            createdAtLt?: string
            createdAtGe?: string
            createdAtLe?: string
            updatedAtGt?: string
            updatedAtLt?: string
            updatedAtGe?: string
            updatedAtLe?: string
          }
        }
        output: Assistant[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/assistant/:id': {
      $get: {
        input: { param: { id: string } }
        output: Assistant
        outputFormat: 'json'
        status: 200
      }
      $patch:
        | {
            input: { param: { id: string } } & { json: UpdateAssistantDTO }
            output: AssistantSaveResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: UpdateAssistantDTO }
            output: AssistantManagedConflictResponseDTO
            outputFormat: 'json'
            status: 409
          }
      $delete:
        | { input: { param: { id: string } }; output: Assistant; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { id: string } }
            output: AssistantPinnedConflictResponseDTO | AssistantManagedConflictResponseDTO
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/squad': {
      $post: { input: { json: CreateSquadDTO }; output: Squad; outputFormat: 'json'; status: 201 }
      $get: {
        input: {
          query: {
            idAny?: unknown
            limit?: unknown
            createdAtGt?: string
            createdAtLt?: string
            createdAtGe?: string
            createdAtLe?: string
            updatedAtGt?: string
            updatedAtLt?: string
            updatedAtGe?: string
            updatedAtLe?: string
          }
        }
        output: Squad[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/squad/:id': {
      $get: { input: { param: { id: string } }; output: Squad; outputFormat: 'json'; status: 200 }
      $patch: {
        input: { param: { id: string } } & { json: UpdateSquadDTO }
        output: Squad
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { id: string } }
        output: Squad
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/call': {
      $post:
        | {
            input: { json: CreateCallDTO }
            output: Call | CallBatchResponse
            outputFormat: 'json'
            status: 201
          }
        | { input: { json: CreateCallDTO }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: CreateCallDTO }; output: {}; outputFormat: string; status: 500 }
      $get: {
        input: {
          query: {
            id?: string
            assistantId?: string
            phoneNumberId?: string
            limit?: unknown
            createdAtGt?: string
            createdAtLt?: string
            createdAtGe?: string
            createdAtLe?: string
            updatedAtGt?: string
            updatedAtLt?: string
            updatedAtGe?: string
            updatedAtLe?: string
          }
        }
        output: Call[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/call/:id': {
      $get: { input: { param: { id: string } }; output: Call; outputFormat: 'json'; status: 200 }
      $patch: {
        input: { param: { id: string } } & { json: UpdateCallDTO }
        output: Call
        outputFormat: 'json'
        status: 200
      }
      $delete:
        | { input: { json: DeleteCallDTO }; output: Call; outputFormat: 'json'; status: 200 }
        | { input: { json: DeleteCallDTO }; output: {}; outputFormat: string; status: 503 }
    }
  } & {
    '/call/:id/mono-recording': {
      $get:
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 200 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 302 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/call/:id/stereo-recording': {
      $get:
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 200 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 302 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/call/:id/video-recording': {
      $get:
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 200 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 302 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/call/:id/customer-recording': {
      $get:
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 200 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 302 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/call/:id/assistant-recording': {
      $get:
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 200 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 302 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/call/:id/pcap': {
      $get:
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 200 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 302 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/call/:id/call-logs': {
      $get:
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 200 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 302 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/chat': {
      $get: {
        input: {
          query: {
            id?: string
            assistantId?: string
            assistantIdAny?: string
            squadId?: string
            sessionId?: string
            previousChatId?: string
            idAny?: string
            page?: unknown
            sortOrder?: 'ASC' | 'DESC'
            sortBy?: 'createdAt' | 'duration' | 'cost'
            limit?: unknown
            createdAtGt?: string
            createdAtLt?: string
            createdAtGe?: string
            createdAtLe?: string
            updatedAtGt?: string
            updatedAtLt?: string
            updatedAtGe?: string
            updatedAtLe?: string
          }
        }
        output: ChatPaginatedResponse
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { json: CreateChatDTO }
            output: Chat | CreateChatStreamResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: CreateChatDTO }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
    }
  } & {
    '/chat/:id': {
      $get: { input: { param: { id: string } }; output: Chat; outputFormat: 'json'; status: 200 }
      $delete: { input: { param: { id: string } }; output: Chat; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/chat/responses': {
      $post:
        | {
            input: { json: OpenAIResponsesRequest }
            output:
              | ResponseObject
              | ResponseTextDeltaEvent
              | ResponseTextDoneEvent
              | ResponseCompletedEvent
              | ResponseErrorEvent
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: OpenAIResponsesRequest }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
    }
  } & {
    '/campaign': {
      $post: {
        input: { json: CreateCampaignDTO }
        output: Campaign
        outputFormat: 'json'
        status: 201
      }
      $get: {
        input: {
          query: {
            id?: string
            status?: 'scheduled' | 'in-progress' | 'ended' | 'cancelled' | 'archived'
            page?: unknown
            sortOrder?: 'ASC' | 'DESC'
            sortBy?: 'createdAt' | 'duration' | 'cost'
            limit?: unknown
            createdAtGt?: string
            createdAtLt?: string
            createdAtGe?: string
            createdAtLe?: string
            updatedAtGt?: string
            updatedAtLt?: string
            updatedAtGe?: string
            updatedAtLe?: string
          }
        }
        output: CampaignPaginatedResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v2/campaign': {
      $post: {
        input: { json: CreateCampaignDTO }
        output: Campaign
        outputFormat: 'json'
        status: 201
      }
      $get: {
        input: {
          query: {
            id?: string
            status?: 'scheduled' | 'in-progress' | 'ended' | 'cancelled' | 'archived'
            includeCounters?: string
            page?: unknown
            sortOrder?: 'ASC' | 'DESC'
            sortBy?: 'createdAt' | 'duration' | 'cost'
            limit?: unknown
            createdAtGt?: string
            createdAtLt?: string
            createdAtGe?: string
            createdAtLe?: string
            updatedAtGt?: string
            updatedAtLt?: string
            updatedAtGe?: string
            updatedAtLe?: string
          }
        }
        output: CampaignSummaryPaginatedResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v2/campaign/:id': {
      $get: {
        input: { param: { id: string } } & { query: { includeCounters?: string } }
        output: CampaignSummary
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { id: string } } & { json: UpdateCampaignDTO }
        output: Campaign
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { id: string } }
        output: Campaign
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/campaign/:id': {
      $get: {
        input: { param: { id: string } }
        output: Campaign
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { id: string } } & { json: UpdateCampaignDTO }
        output: Campaign
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { id: string } }
        output: Campaign
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v2/campaign/:id/contacts': {
      $get: {
        input: { param: { id: string } } & {
          query: {
            status?: unknown
            limit?: unknown
            sortBy?: 'position' | 'status'
            page?: unknown
          }
        }
        output: CampaignContactPaginatedResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/session': {
      $post: {
        input: { json: CreateSessionDTO }
        output: Session
        outputFormat: 'json'
        status: 201
      }
      $get: {
        input: {
          query: {
            id?: string
            name?: string
            assistantId?: string
            assistantIdAny?: string
            squadId?: string
            workflowId?: string
            numberE164CheckEnabled?: string
            extension?: string
            assistantOverrides?: any
            squadOverrides?: any
            number?: string
            sipUri?: string
            name?: string
            email?: string
            externalId?: string
            customerNumberAny?: string
            idAny?: string
            phoneNumberId?: string
            phoneNumberIdAny?: unknown
            page?: unknown
            sortOrder?: 'ASC' | 'DESC'
            sortBy?: 'createdAt' | 'duration' | 'cost'
            limit?: unknown
            createdAtGt?: string
            createdAtLt?: string
            createdAtGe?: string
            createdAtLe?: string
            updatedAtGt?: string
            updatedAtLt?: string
            updatedAtGe?: string
            updatedAtLe?: string
          }
        }
        output: SessionPaginatedResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/session/:id': {
      $get: { input: { param: { id: string } }; output: Session; outputFormat: 'json'; status: 200 }
      $patch: {
        input: { param: { id: string } } & { json: UpdateSessionDTO }
        output: Session
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { id: string } }
        output: Session
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/traffic-allocations': {
      $post:
        | {
            input: { json: CreateTrafficAllocationDTO }
            output: TrafficAllocation
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: CreateTrafficAllocationDTO }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: CreateTrafficAllocationDTO }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: CreateTrafficAllocationDTO }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { json: CreateTrafficAllocationDTO }
            output: TrafficAllocationStaleConflictResponseDTO | AssistantManagedConflictResponseDTO
            outputFormat: 'json'
            status: 409
          }
      $get:
        | {
            input: {
              query: {
                assistantId?: string
                page?: unknown
                limit?: unknown
                sortOrder?: 'ASC' | 'DESC'
              }
            }
            output: TrafficAllocationPaginatedResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                assistantId?: string
                page?: unknown
                limit?: unknown
                sortOrder?: 'ASC' | 'DESC'
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/traffic-allocations/latest': {
      $get:
        | {
            input: { query: { assistantId: string } }
            output: TrafficAllocationLatestResponseDTO
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { assistantId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { assistantId: string } }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/traffic-allocations/metrics': {
      $get:
        | {
            input: {
              query: {
                assistantId: string
                from: string
                to: string
                bucket?: 'hour' | 'day'
                structuredOutputIds?: unknown
              }
            }
            output: TrafficTabMetricsDTO
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                assistantId: string
                from: string
                to: string
                bucket?: 'hour' | 'day'
                structuredOutputIds?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                assistantId: string
                from: string
                to: string
                bucket?: 'hour' | 'day'
                structuredOutputIds?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/traffic-allocations/:id': {
      $get:
        | {
            input: { param: { id: string } }
            output: TrafficAllocation
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/phone-number': {
      $post: {
        input: {
          json:
            | CreateByoPhoneNumberDTO
            | CreateTwilioPhoneNumberDTO
            | CreateVonagePhoneNumberDTO
            | CreateVapiPhoneNumberDTO
            | CreateTelnyxPhoneNumberDTO
        }
        output:
          | ByoPhoneNumber
          | TwilioPhoneNumber
          | VonagePhoneNumber
          | VapiPhoneNumber
          | TelnyxPhoneNumber
        outputFormat: 'json'
        status: 201
      }
      $get: {
        input: {
          query: {
            limit?: unknown
            createdAtGt?: string
            createdAtLt?: string
            createdAtGe?: string
            createdAtLe?: string
            updatedAtGt?: string
            updatedAtLt?: string
            updatedAtGe?: string
            updatedAtLe?: string
          }
        }
        output: (
          | ByoPhoneNumber
          | TwilioPhoneNumber
          | VonagePhoneNumber
          | VapiPhoneNumber
          | TelnyxPhoneNumber
        )[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v2/phone-number': {
      $get: {
        input: {
          query: {
            search?: string
            page?: unknown
            sortOrder?: 'ASC' | 'DESC'
            sortBy?: 'createdAt' | 'duration' | 'cost'
            limit?: unknown
            createdAtGt?: string
            createdAtLt?: string
            createdAtGe?: string
            createdAtLe?: string
            updatedAtGt?: string
            updatedAtLt?: string
            updatedAtGe?: string
            updatedAtLe?: string
          }
        }
        output: PhoneNumberPaginatedResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/phone-number/:id': {
      $get: {
        input: { param: { id: string } }
        output:
          | ByoPhoneNumber
          | TwilioPhoneNumber
          | VonagePhoneNumber
          | VapiPhoneNumber
          | TelnyxPhoneNumber
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { id: string } } & {
          json:
            | UpdateByoPhoneNumberDTO
            | UpdateTwilioPhoneNumberDTO
            | UpdateVonagePhoneNumberDTO
            | UpdateVapiPhoneNumberDTO
            | UpdateTelnyxPhoneNumberDTO
        }
        output:
          | ByoPhoneNumber
          | TwilioPhoneNumber
          | VonagePhoneNumber
          | VapiPhoneNumber
          | TelnyxPhoneNumber
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { id: string } }
        output:
          | ByoPhoneNumber
          | TwilioPhoneNumber
          | VonagePhoneNumber
          | VapiPhoneNumber
          | TelnyxPhoneNumber
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/tool': {
      $post: {
        input: {
          json:
            | CreateApiRequestToolDTO
            | CreateCodeToolDTO
            | CreateDtmfToolDTO
            | CreateEndCallToolDTO
            | CreateFunctionToolDTO
            | CreateTransferCallToolDTO
            | CreateHandoffToolDTO
            | CreateBashToolDTO
            | CreateComputerToolDTO
            | CreateTextEditorToolDTO
            | CreateQueryToolDTO
            | CreateGoogleCalendarCreateEventToolDTO
            | CreateGoogleSheetsRowAppendToolDTO
            | CreateGoogleCalendarCheckAvailabilityToolDTO
            | CreateSlackSendMessageToolDTO
            | CreateSmsToolDTO
            | CreateMcpToolDTO
            | CreateGoHighLevelCalendarAvailabilityToolDTO
            | CreateGoHighLevelCalendarEventCreateToolDTO
            | CreateGoHighLevelContactCreateToolDTO
            | CreateGoHighLevelContactGetToolDTO
            | CreateSipRequestToolDTO
            | CreateVoicemailToolDTO
        }
        output:
          | ApiRequestTool
          | CodeTool
          | DtmfTool
          | EndCallTool
          | FunctionTool
          | KnowledgeBaseTool
          | GhlTool
          | TransferCallTool
          | HandoffTool
          | BashTool
          | ComputerTool
          | TextEditorTool
          | QueryTool
          | GoogleCalendarCreateEventTool
          | GoogleSheetsRowAppendTool
          | GoogleCalendarCheckAvailabilityTool
          | SlackSendMessageTool
          | SmsTool
          | McpTool
          | GoHighLevelCalendarAvailabilityTool
          | GoHighLevelCalendarEventCreateTool
          | GoHighLevelContactCreateTool
          | GoHighLevelContactGetTool
          | SipRequestTool
          | VoicemailTool
        outputFormat: 'json'
        status: 201
      }
      $get: {
        input: {
          query: {
            limit?: unknown
            createdAtGt?: string
            createdAtLt?: string
            createdAtGe?: string
            createdAtLe?: string
            updatedAtGt?: string
            updatedAtLt?: string
            updatedAtGe?: string
            updatedAtLe?: string
          }
        }
        output: (
          | ApiRequestTool
          | CodeTool
          | DtmfTool
          | EndCallTool
          | FunctionTool
          | KnowledgeBaseTool
          | GhlTool
          | TransferCallTool
          | HandoffTool
          | BashTool
          | ComputerTool
          | TextEditorTool
          | QueryTool
          | GoogleCalendarCreateEventTool
          | GoogleSheetsRowAppendTool
          | GoogleCalendarCheckAvailabilityTool
          | SlackSendMessageTool
          | SmsTool
          | McpTool
          | GoHighLevelCalendarAvailabilityTool
          | GoHighLevelCalendarEventCreateTool
          | GoHighLevelContactCreateTool
          | GoHighLevelContactGetTool
          | SipRequestTool
          | VoicemailTool
        )[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/tool/:id': {
      $get: {
        input: { param: { id: string } }
        output:
          | ApiRequestTool
          | CodeTool
          | DtmfTool
          | EndCallTool
          | FunctionTool
          | KnowledgeBaseTool
          | GhlTool
          | TransferCallTool
          | HandoffTool
          | BashTool
          | ComputerTool
          | TextEditorTool
          | QueryTool
          | GoogleCalendarCreateEventTool
          | GoogleSheetsRowAppendTool
          | GoogleCalendarCheckAvailabilityTool
          | SlackSendMessageTool
          | SmsTool
          | McpTool
          | GoHighLevelCalendarAvailabilityTool
          | GoHighLevelCalendarEventCreateTool
          | GoHighLevelContactCreateTool
          | GoHighLevelContactGetTool
          | SipRequestTool
          | VoicemailTool
        outputFormat: 'json'
        status: 200
      }
      $patch:
        | {
            input: { param: { id: string } } & {
              json:
                | UpdateApiRequestToolDTO
                | UpdateCodeToolDTO
                | UpdateDtmfToolDTO
                | UpdateEndCallToolDTO
                | UpdateFunctionToolDTO
                | UpdateKnowledgeBaseToolDTO
                | UpdateTransferCallToolDTO
                | UpdateHandoffToolDTO
                | UpdateBashToolDTO
                | UpdateComputerToolDTO
                | UpdateTextEditorToolDTO
                | UpdateQueryToolDTO
                | UpdateGoogleCalendarCreateEventToolDTO
                | UpdateGoogleSheetsRowAppendToolDTO
                | UpdateGoogleCalendarCheckAvailabilityToolDTO
                | UpdateSlackSendMessageToolDTO
                | UpdateSmsToolDTO
                | UpdateMcpToolDTO
                | UpdateGoHighLevelCalendarAvailabilityToolDTO
                | UpdateGoHighLevelCalendarEventCreateToolDTO
                | UpdateGoHighLevelContactCreateToolDTO
                | UpdateGoHighLevelContactGetToolDTO
                | UpdateSipRequestToolDTO
                | UpdateVoicemailToolDTO
            }
            output:
              | ApiRequestTool
              | CodeTool
              | DtmfTool
              | EndCallTool
              | FunctionTool
              | KnowledgeBaseTool
              | GhlTool
              | TransferCallTool
              | HandoffTool
              | BashTool
              | ComputerTool
              | TextEditorTool
              | QueryTool
              | GoogleCalendarCreateEventTool
              | GoogleSheetsRowAppendTool
              | GoogleCalendarCheckAvailabilityTool
              | SlackSendMessageTool
              | SmsTool
              | McpTool
              | GoHighLevelCalendarAvailabilityTool
              | GoHighLevelCalendarEventCreateTool
              | GoHighLevelContactCreateTool
              | GoHighLevelContactGetTool
              | SipRequestTool
              | VoicemailTool
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & {
              json:
                | UpdateApiRequestToolDTO
                | UpdateCodeToolDTO
                | UpdateDtmfToolDTO
                | UpdateEndCallToolDTO
                | UpdateFunctionToolDTO
                | UpdateKnowledgeBaseToolDTO
                | UpdateTransferCallToolDTO
                | UpdateHandoffToolDTO
                | UpdateBashToolDTO
                | UpdateComputerToolDTO
                | UpdateTextEditorToolDTO
                | UpdateQueryToolDTO
                | UpdateGoogleCalendarCreateEventToolDTO
                | UpdateGoogleSheetsRowAppendToolDTO
                | UpdateGoogleCalendarCheckAvailabilityToolDTO
                | UpdateSlackSendMessageToolDTO
                | UpdateSmsToolDTO
                | UpdateMcpToolDTO
                | UpdateGoHighLevelCalendarAvailabilityToolDTO
                | UpdateGoHighLevelCalendarEventCreateToolDTO
                | UpdateGoHighLevelContactCreateToolDTO
                | UpdateGoHighLevelContactGetToolDTO
                | UpdateSipRequestToolDTO
                | UpdateVoicemailToolDTO
            }
            output: ToolWriteConflictResponseDTO
            outputFormat: 'json'
            status: 409
          }
      $delete:
        | {
            input: { param: { id: string } }
            output:
              | ApiRequestTool
              | CodeTool
              | DtmfTool
              | EndCallTool
              | FunctionTool
              | KnowledgeBaseTool
              | GhlTool
              | TransferCallTool
              | HandoffTool
              | BashTool
              | ComputerTool
              | TextEditorTool
              | QueryTool
              | GoogleCalendarCreateEventTool
              | GoogleSheetsRowAppendTool
              | GoogleCalendarCheckAvailabilityTool
              | SlackSendMessageTool
              | SmsTool
              | McpTool
              | GoHighLevelCalendarAvailabilityTool
              | GoHighLevelCalendarEventCreateTool
              | GoHighLevelContactCreateTool
              | GoHighLevelContactGetTool
              | SipRequestTool
              | VoicemailTool
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: ToolPinnedConflictResponseDTO | ToolWriteConflictResponseDTO
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/file': {
      $post:
        | { input: { form: CreateFileDTO }; output: File2; outputFormat: 'json'; status: 201 }
        | { input: { form: CreateFileDTO }; output: {}; outputFormat: string; status: 400 }
      $get: {
        input: { query: { purpose?: 'assistant' | 'composer-attachment' | 'knowledge-base-v2' } }
        output: File2[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/file/:id': {
      $get: { input: { param: { id: string } }; output: File2; outputFormat: 'json'; status: 200 }
      $patch: {
        input: { param: { id: string } } & { json: UpdateFileDTO }
        output: File2
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { id: string } }
        output: File2
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v2/knowledge-base': {
      $post: {
        input: { json: CreateKnowledgeBaseV2DTO }
        output: KnowledgeBaseV2
        outputFormat: 'json'
        status: 201
      }
      $get: {
        input: { query: { limit?: unknown } }
        output: KnowledgeBaseV2[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v2/knowledge-base/:id/file': {
      $get: {
        input: { param: { id: string } }
        output: KnowledgeBaseV2File[]
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { id: string } } & { json: AttachKnowledgeBaseV2FileDTO }
        output: KnowledgeBaseV2File
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/v2/knowledge-base/:id/file/:fileId': {
      $delete: {
        input: { param: { id: string; fileId: string } }
        output: KnowledgeBaseV2File
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v2/knowledge-base/:id/file/:fileId/retry': {
      $post: {
        input: { param: { id: string; fileId: string } }
        output: KnowledgeBaseV2File
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/v2/knowledge-base/:id': {
      $patch: {
        input: { param: { id: string } } & { json: UpdateKnowledgeBaseV2DTO }
        output: KnowledgeBaseV2
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { id: string } }
        output: KnowledgeBaseV2WithFiles
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { id: string } }
        output: KnowledgeBaseV2
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/structured-output': {
      $get: {
        input: {
          query: {
            id?: string
            name?: string
            page?: unknown
            sortOrder?: 'ASC' | 'DESC'
            sortBy?: 'createdAt' | 'duration' | 'cost'
            limit?: unknown
            createdAtGt?: string
            createdAtLt?: string
            createdAtGe?: string
            createdAtLe?: string
            updatedAtGt?: string
            updatedAtLt?: string
            updatedAtGe?: string
            updatedAtLe?: string
          }
        }
        output: StructuredOutputPaginatedResponse
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { json: CreateStructuredOutputDTO }
            output: StructuredOutput
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: CreateStructuredOutputDTO }
            output: AssistantManagedConflictResponseDTO
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/structured-output/:id': {
      $get: {
        input: { param: { id: string } }
        output: StructuredOutput
        outputFormat: 'json'
        status: 200
      }
      $patch:
        | {
            input: { param: { id: string } } & { query: { schemaOverride: string } } & {
              json: UpdateStructuredOutputDTO
            }
            output: StructuredOutput
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { schemaOverride: string } } & {
              json: UpdateStructuredOutputDTO
            }
            output: AssistantManagedConflictResponseDTO
            outputFormat: 'json'
            status: 409
          }
      $delete:
        | {
            input: { param: { id: string } }
            output: StructuredOutput
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: AssistantManagedConflictResponseDTO
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/structured-output/run': {
      $post:
        | {
            input: { json: StructuredOutputRunDTO }
            output:
              | (StructuredOutputRunPreviewResponse & { [key: string]: StructuredOutputRunResult })
              | StructuredOutputRerunResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: StructuredOutputRunDTO }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
    }
  } & {
    '/eval/simulation/personality': {
      $post: {
        input: { json: CreatePersonalityDTO }
        output: Personality
        outputFormat: 'json'
        status: 201
      }
      $get: {
        input: {
          query: {
            page?: unknown
            sortOrder?: 'ASC' | 'DESC'
            sortBy?: 'createdAt' | 'duration' | 'cost'
            limit?: unknown
            createdAtGt?: string
            createdAtLt?: string
            createdAtGe?: string
            createdAtLe?: string
            updatedAtGt?: string
            updatedAtLt?: string
            updatedAtGe?: string
            updatedAtLe?: string
          }
        }
        output: Personality[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/eval/simulation/personality/:id': {
      $get: {
        input: { param: { id: string } }
        output: Personality
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { id: string } } & { json: UpdatePersonalityDTO }
        output: Personality
        outputFormat: 'json'
        status: 200
      }
      $delete:
        | {
            input: { param: { id: string } }
            output: Personality
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: PersonalityInUseConflictResponseDTO
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/eval/simulation/scenario': {
      $post: {
        input: { json: CreateScenarioDTO }
        output: Scenario
        outputFormat: 'json'
        status: 201
      }
      $get: {
        input: {
          query: {
            idAny?: unknown
            name?: string
            page?: unknown
            sortOrder?: 'ASC' | 'DESC'
            sortBy?: 'createdAt' | 'duration' | 'cost'
            limit?: unknown
            createdAtGt?: string
            createdAtLt?: string
            createdAtGe?: string
            createdAtLe?: string
            updatedAtGt?: string
            updatedAtLt?: string
            updatedAtGe?: string
            updatedAtLe?: string
          }
        }
        output: Scenario[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/eval/simulation/scenario/:id': {
      $get: {
        input: { param: { id: string } }
        output: Scenario
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { id: string } } & { json: UpdateScenarioDTO }
        output: Scenario
        outputFormat: 'json'
        status: 200
      }
      $delete:
        | { input: { param: { id: string } }; output: Scenario; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { id: string } }
            output: ScenarioInUseConflictResponseDTO
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/eval/simulation/run': {
      $post:
        | {
            input: { header: { 'Idempotency-Key'?: string; 'user-agent'?: string } } & {
              json: CreateSimulationRunDTO
            }
            output: CreateSimulationRunResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { header: { 'Idempotency-Key'?: string; 'user-agent'?: string } } & {
              json: CreateSimulationRunDTO
            }
            output: SimulationRunPaymentRequiredResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { header: { 'Idempotency-Key'?: string; 'user-agent'?: string } } & {
              json: CreateSimulationRunDTO
            }
            output: {}
            outputFormat: string
            status: 409
          }
      $get: {
        input: {
          query: {
            suiteId?: unknown
            status?: 'queued' | 'running' | 'ended'
            filterStatus?: 'passed' | 'failed' | 'running'
            targetType?: 'assistant' | 'squad'
            targetId?: string
            page?: unknown
            sortOrder?: 'ASC' | 'DESC'
            sortBy?: 'createdAt' | 'duration' | 'cost'
            limit?: unknown
            createdAtGt?: string
            createdAtLt?: string
            createdAtGe?: string
            createdAtLe?: string
            updatedAtGt?: string
            updatedAtLt?: string
            updatedAtGe?: string
            updatedAtLe?: string
          }
        }
        output: SimulationRun[] | SimulationRunsPaginatedResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/eval/simulation/run/:id': {
      $get: {
        input: { param: { id: string } }
        output: SimulationRun
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { id: string } }
        output: SimulationRun
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/eval/simulation/run/:id/item': {
      $get: {
        input: { param: { id: string } } & {
          query: {
            simulationId?: string
            runId?: string
            status?: 'queued' | 'running' | 'evaluating' | 'passed' | 'failed' | 'canceled'
            page?: unknown
            sortOrder?: 'ASC' | 'DESC'
            sortBy?: 'createdAt' | 'duration' | 'cost'
            limit?: unknown
            createdAtGt?: string
            createdAtLt?: string
            createdAtGe?: string
            createdAtLe?: string
            updatedAtGt?: string
            updatedAtLt?: string
            updatedAtGe?: string
            updatedAtLe?: string
          }
        }
        output: SimulationRunItem[] | SimulationRunItemsPaginatedResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/eval/simulation/run/:id/item/:itemId': {
      $get: {
        input: { param: { id: string; itemId: string } }
        output: SimulationRunItem
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { id: string; itemId: string } }
        output: SimulationRunItem
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/eval/simulation/run/:id/item/:itemId/generate': {
      $post: {
        input: { param: { id: string; itemId: string } } & {
          query: { force: string; persist?: string }
        }
        output: {}
        outputFormat: string
        status: 201
      }
    }
  } & {
    '/eval/simulation/suite': {
      $post: {
        input: { json: CreateSimulationSuiteDTO }
        output: SimulationSuite
        outputFormat: 'json'
        status: 201
      }
      $get: {
        input: {
          query: {
            assistantId?: unknown
            squadId?: unknown
            name?: string
            page?: unknown
            sortOrder?: 'ASC' | 'DESC'
            sortBy?: 'createdAt' | 'duration' | 'cost'
            limit?: unknown
            createdAtGt?: string
            createdAtLt?: string
            createdAtGe?: string
            createdAtLe?: string
            updatedAtGt?: string
            updatedAtLt?: string
            updatedAtGe?: string
            updatedAtLe?: string
          }
        }
        output: SimulationSuite[] | SimulationSuitesPaginatedResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/eval/simulation/suite/:id/duplicate': {
      $post:
        | {
            input: { param: { id: string } }
            output: SimulationSuite
            outputFormat: 'json'
            status: 201
          }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 409 }
    }
  } & {
    '/eval/simulation/suite/:id': {
      $get: {
        input: { param: { id: string } }
        output: SimulationSuite
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { id: string } } & { json: UpdateSimulationSuiteDTO }
        output: SimulationSuite
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { id: string } }
        output: SimulationSuite
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/eval/simulation/onboarding/requirements': {
      $post:
        | {
            input: { json: SimulationOnboardingRequirementsCreateDTO }
            output: SimulationOnboardingRequirementsDraftDTO
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: SimulationOnboardingRequirementsCreateDTO }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: SimulationOnboardingRequirementsCreateDTO }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: SimulationOnboardingRequirementsCreateDTO }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { json: SimulationOnboardingRequirementsCreateDTO }
            output: SimulationOnboardingErrorDTO
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { json: SimulationOnboardingRequirementsCreateDTO }
            output: {}
            outputFormat: string
            status: 502
          }
        | {
            input: { json: SimulationOnboardingRequirementsCreateDTO }
            output:
              | SimulationOnboardingErrorDTO
              | { statusCode: number; message: string; error: string }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { json: SimulationOnboardingRequirementsCreateDTO }
            output: {}
            outputFormat: string
            status: 504
          }
    }
  } & {
    '/eval/simulation/onboarding/suite': {
      $post:
        | {
            input: { json: SimulationOnboardingSuiteCreateDTO }
            output: SimulationOnboardingSuiteViewDTO
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: SimulationOnboardingSuiteCreateDTO }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: SimulationOnboardingSuiteCreateDTO }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: SimulationOnboardingSuiteCreateDTO }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { json: SimulationOnboardingSuiteCreateDTO }
            output: SimulationOnboardingErrorDTO
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { json: SimulationOnboardingSuiteCreateDTO }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: { json: SimulationOnboardingSuiteCreateDTO }
            output: SimulationOnboardingErrorDTO
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { json: SimulationOnboardingSuiteCreateDTO }
            output: {}
            outputFormat: string
            status: 502
          }
        | {
            input: { json: SimulationOnboardingSuiteCreateDTO }
            output:
              | SimulationOnboardingErrorDTO
              | { statusCode: number; message: string; error: string }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { json: SimulationOnboardingSuiteCreateDTO }
            output: {}
            outputFormat: string
            status: 504
          }
    }
  } & {
    '/eval/simulation/onboarding/suite/:suiteId': {
      $patch:
        | {
            input: { param: { suiteId: string } } & { json: SimulationOnboardingSuiteUpdateDTO }
            output: SimulationOnboardingSuiteViewDTO
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { suiteId: string } } & { json: SimulationOnboardingSuiteUpdateDTO }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { suiteId: string } } & { json: SimulationOnboardingSuiteUpdateDTO }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { suiteId: string } } & { json: SimulationOnboardingSuiteUpdateDTO }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { suiteId: string } } & { json: SimulationOnboardingSuiteUpdateDTO }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: { param: { suiteId: string } } & { json: SimulationOnboardingSuiteUpdateDTO }
            output: SimulationOnboardingErrorDTO
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { suiteId: string } } & { json: SimulationOnboardingSuiteUpdateDTO }
            output: {}
            outputFormat: string
            status: 502
          }
        | {
            input: { param: { suiteId: string } } & { json: SimulationOnboardingSuiteUpdateDTO }
            output:
              | SimulationOnboardingErrorDTO
              | { statusCode: number; message: string; error: string }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { param: { suiteId: string } } & { json: SimulationOnboardingSuiteUpdateDTO }
            output: {}
            outputFormat: string
            status: 504
          }
    }
  } & {
    '/eval/simulation': {
      $post: {
        input: { json: CreateSimulationDTO }
        output: Simulation
        outputFormat: 'json'
        status: 201
      }
      $get: {
        input: {
          query: {
            idAny?: unknown
            standaloneOnly?: string
            page?: unknown
            sortOrder?: 'ASC' | 'DESC'
            sortBy?: 'createdAt' | 'duration' | 'cost'
            limit?: unknown
            createdAtGt?: string
            createdAtLt?: string
            createdAtGe?: string
            createdAtLe?: string
            updatedAtGt?: string
            updatedAtLt?: string
            updatedAtGe?: string
            updatedAtLe?: string
          }
        }
        output: Simulation[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/eval/simulation/concurrency': {
      $get: { input: {}; output: SimulationConcurrencyResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/eval/simulation/:id': {
      $get: {
        input: { param: { id: string } }
        output: Simulation
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { id: string } } & { json: UpdateSimulationDTO }
        output: Simulation
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { id: string } }
        output: Simulation
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/reporting/insight': {
      $post: {
        input: {
          json:
            | CreateBarInsightFromCallTableDTO
            | CreatePieInsightFromCallTableDTO
            | CreateLineInsightFromCallTableDTO
            | CreateTextInsightFromCallTableDTO
        }
        output: BarInsight | PieInsight | LineInsight | TextInsight
        outputFormat: 'json'
        status: 201
      }
      $get: {
        input: {
          query: {
            id?: string
            page?: unknown
            sortOrder?: 'ASC' | 'DESC'
            sortBy?: 'createdAt' | 'duration' | 'cost'
            limit?: unknown
            createdAtGt?: string
            createdAtLt?: string
            createdAtGe?: string
            createdAtLe?: string
            updatedAtGt?: string
            updatedAtLt?: string
            updatedAtGe?: string
            updatedAtLe?: string
          }
        }
        output: InsightPaginatedResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/reporting/insight/:id': {
      $patch: {
        input: { param: { id: string } } & {
          json:
            | UpdateBarInsightFromCallTableDTO
            | UpdatePieInsightFromCallTableDTO
            | UpdateLineInsightFromCallTableDTO
            | UpdateTextInsightFromCallTableDTO
        }
        output: BarInsight | PieInsight | LineInsight | TextInsight
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { id: string } }
        output: BarInsight | PieInsight | LineInsight | TextInsight
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { id: string } }
        output: BarInsight | PieInsight | LineInsight | TextInsight
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/reporting/insight/:id/run': {
      $post:
        | {
            input: { param: { id: string } } & { json: InsightRunDTO }
            output: InsightRunResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: InsightRunDTO }
            output: InsightRunResponse
            outputFormat: 'json'
            status: 201
          }
    }
  } & {
    '/reporting/insight/preview': {
      $post:
        | {
            input: {
              json:
                | CreateBarInsightFromCallTableDTO
                | CreatePieInsightFromCallTableDTO
                | CreateLineInsightFromCallTableDTO
                | CreateTextInsightFromCallTableDTO
            }
            output: InsightRunResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json:
                | CreateBarInsightFromCallTableDTO
                | CreatePieInsightFromCallTableDTO
                | CreateLineInsightFromCallTableDTO
                | CreateTextInsightFromCallTableDTO
            }
            output: InsightRunResponse
            outputFormat: 'json'
            status: 201
          }
    }
  } & {
    '/reporting/board': {
      $post: { input: { json: CreateBoardDTO }; output: Board; outputFormat: 'json'; status: 201 }
      $get: {
        input: {
          query: {
            page?: unknown
            sortOrder?: 'ASC' | 'DESC'
            sortBy?: 'createdAt' | 'duration' | 'cost'
            limit?: unknown
            createdAtGt?: string
            createdAtLt?: string
            createdAtGe?: string
            createdAtLe?: string
            updatedAtGt?: string
            updatedAtLt?: string
            updatedAtGe?: string
            updatedAtLe?: string
          }
        }
        output: BoardPaginatedResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/reporting/board/default/metrics-overview': {
      $get: { input: {}; output: Board; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/reporting/board/:id': {
      $patch: {
        input: { param: { id: string } } & { json: UpdateBoardDTO }
        output: Board
        outputFormat: 'json'
        status: 200
      }
      $get: { input: { param: { id: string } }; output: Board; outputFormat: 'json'; status: 200 }
      $delete: {
        input: { param: { id: string } }
        output: Board
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/eval': {
      $post:
        | { input: { json: CreateEvalDTO }; output: Eval; outputFormat: 'json'; status: 201 }
        | { input: { json: CreateEvalDTO }; output: {}; outputFormat: string; status: 403 }
      $get:
        | {
            input: {
              query: {
                id?: string
                page?: unknown
                sortOrder?: 'ASC' | 'DESC'
                sortBy?: 'createdAt' | 'duration' | 'cost'
                limit?: unknown
                createdAtGt?: string
                createdAtLt?: string
                createdAtGe?: string
                createdAtLe?: string
                updatedAtGt?: string
                updatedAtLt?: string
                updatedAtGe?: string
                updatedAtLe?: string
              }
            }
            output: EvalPaginatedResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                id?: string
                page?: unknown
                sortOrder?: 'ASC' | 'DESC'
                sortBy?: 'createdAt' | 'duration' | 'cost'
                limit?: unknown
                createdAtGt?: string
                createdAtLt?: string
                createdAtGe?: string
                createdAtLe?: string
                updatedAtGt?: string
                updatedAtLt?: string
                updatedAtGe?: string
                updatedAtLe?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/eval/:id': {
      $patch:
        | {
            input: { param: { id: string } } & { json: UpdateEvalDTO }
            output: Eval
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: UpdateEvalDTO }
            output: {}
            outputFormat: string
            status: 403
          }
      $delete:
        | { input: { param: { id: string } }; output: Eval; outputFormat: 'json'; status: 200 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 403 }
      $get:
        | { input: { param: { id: string } }; output: Eval; outputFormat: 'json'; status: 200 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 403 }
    }
  } & {
    '/eval/run/:id': {
      $delete:
        | { input: { param: { id: string } }; output: EvalRun; outputFormat: 'json'; status: 200 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 403 }
      $get:
        | { input: { param: { id: string } }; output: EvalRun; outputFormat: 'json'; status: 200 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 403 }
    }
  } & {
    '/eval/run': {
      $post:
        | {
            input: { json: CreateEvalRunDTO }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | { input: { json: CreateEvalRunDTO }; output: {}; outputFormat: string; status: 403 }
      $get:
        | {
            input: {
              query: {
                sortBy?: 'createdAt'
                search?: string
                id?: string
                limit?: unknown
                createdAtGt?: string
                createdAtLt?: string
                createdAtGe?: string
                createdAtLe?: string
                updatedAtGt?: string
                updatedAtLt?: string
                updatedAtGe?: string
                updatedAtLe?: string
                page?: unknown
                sortOrder?: 'ASC' | 'DESC'
              }
            }
            output: EvalRunPaginatedResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                sortBy?: 'createdAt'
                search?: string
                id?: string
                limit?: unknown
                createdAtGt?: string
                createdAtLt?: string
                createdAtGe?: string
                createdAtLe?: string
                updatedAtGt?: string
                updatedAtLt?: string
                updatedAtGe?: string
                updatedAtLe?: string
                page?: unknown
                sortOrder?: 'ASC' | 'DESC'
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/observability/scorecard/:id': {
      $get: {
        input: { param: { id: string } }
        output: Scorecard
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { id: string } } & { json: UpdateScorecardDTO }
        output: Scorecard
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { id: string } }
        output: Scorecard
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/observability/scorecard': {
      $get: {
        input: {
          query: {
            id?: string
            page?: unknown
            sortOrder?: 'ASC' | 'DESC'
            sortBy?: 'createdAt' | 'duration' | 'cost'
            limit?: unknown
            createdAtGt?: string
            createdAtLt?: string
            createdAtGe?: string
            createdAtLe?: string
            updatedAtGt?: string
            updatedAtLt?: string
            updatedAtGe?: string
            updatedAtLe?: string
          }
        }
        output: ScorecardPaginatedResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { json: CreateScorecardDTO }
        output: Scorecard
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/provider/:provider/:resourceName': {
      $post: {
        input: {
          param: { provider: 'cartesia' | '11labs'; resourceName: 'pronunciation-dictionary' }
        } & { header: { 'content-type': string } }
        output: ProviderResource
        outputFormat: 'json'
        status: 201
      }
      $get: {
        input: {
          param: { provider: 'cartesia' | '11labs'; resourceName: 'pronunciation-dictionary' }
        } & {
          query: {
            id?: string
            resourceId?: string
            page?: unknown
            sortOrder?: 'ASC' | 'DESC'
            sortBy?: 'createdAt' | 'duration' | 'cost'
            limit?: unknown
            createdAtGt?: string
            createdAtLt?: string
            createdAtGe?: string
            createdAtLe?: string
            updatedAtGt?: string
            updatedAtLt?: string
            updatedAtGe?: string
            updatedAtLe?: string
          }
        }
        output: ProviderResourcePaginatedResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/provider/:provider/:resourceName/:id': {
      $get:
        | {
            input: {
              param: {
                provider: 'cartesia' | '11labs'
                resourceName: 'pronunciation-dictionary'
                id: string
              }
            }
            output: ProviderResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                provider: 'cartesia' | '11labs'
                resourceName: 'pronunciation-dictionary'
                id: string
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $delete:
        | {
            input: {
              param: {
                provider: 'cartesia' | '11labs'
                resourceName: 'pronunciation-dictionary'
                id: string
              }
            }
            output: ProviderResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                provider: 'cartesia' | '11labs'
                resourceName: 'pronunciation-dictionary'
                id: string
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $patch:
        | {
            input: {
              param: {
                provider: 'cartesia' | '11labs'
                resourceName: 'pronunciation-dictionary'
                id: string
              }
            }
            output: ProviderResource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                provider: 'cartesia' | '11labs'
                resourceName: 'pronunciation-dictionary'
                id: string
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/analytics': {
      $post:
        | {
            input: { json: AnalyticsQueryDTO }
            output: AnalyticsQueryResult[]
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: AnalyticsQueryDTO }; output: {}; outputFormat: string; status: 201 }
    }
  },
  '/'
>
export default routes
