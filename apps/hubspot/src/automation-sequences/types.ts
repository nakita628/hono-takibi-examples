type NextPage = { after: string; link?: string }
type PreviousPage = { before: string; link?: string }
type Paging = { next?: NextPage; prev?: PreviousPage }
type PublicSequenceLiteResponse = {
  createdAt: string
  folderId?: string
  id: string
  name: string
  updatedAt: string
  userId: string
}
type CollectionResponseWithTotalPublicSequenceLiteResponse = {
  paging?: Paging
  results: PublicSequenceLiteResponse[]
  total: number
}
type PublicSequenceEnrollmentRequest = {
  contactId: string
  senderAliasAddress?: string
  senderEmail: string
  sequenceId: string
}
type PublicSequenceEnrollmentLiteResponse = {
  enrolledAt: string
  id: string
  toEmail: string
  updatedAt: string
}
type PublicSequenceEnrollmentResponse = {
  enrolledAt: string
  enrolledBy: string
  enrolledByEmail: string
  id: string
  sequenceId: string
  sequenceName: string
  toEmail: string
  updatedAt: string
}
type PublicSequenceStepDependencyRequest = {
  branchNumber: number
  dependencyType: 'ADAPTIVE_COMPLETION' | 'MANUAL_PAUSE' | 'TASK_COMPLETION'
  reliesOnStepOrder: number
  requiredByStepOrder: number
}
type PublicSequenceEngagementTriggersRequest = { numberOfClicks?: number; numberOfOpens?: number }
type EmailSettingsResponse = {
  criteria: 'ALL' | 'NONE'
  sellingStrategy: 'ACCOUNT_BASED' | 'LEAD_BASED'
}
type MeetingSettingsResponse = {
  criteria: 'ALL' | 'NONE'
  sellingStrategy: 'ACCOUNT_BASED' | 'LEAD_BASED'
}
type UnenrollmentSettingsResponse = {
  emailSettings: EmailSettingsResponse
  meetingSettings: MeetingSettingsResponse
}
type PublicSequenceSettingsRequest = {
  eligibleFollowUpDays: 'BUSINESS_DAYS' | 'EVERYDAY' | 'WEEKDAYS_ONLY'
  individualTaskRemindersEnabled: boolean
  sellingStrategy: 'ACCOUNT_BASED' | 'LEAD_BASED'
  sendWindowEndMinute: number
  sendWindowStartMinute: number
  taskCreationMinute: number
  taskReminderMinute: number
  unenrollmentSettings: UnenrollmentSettingsResponse
  useThreadedFollowUps: boolean
}
type PublicSequenceEmailPatternRequest = { templateId: string; threadEmailToStepOrder?: number }
type PublicSequenceTaskPatternRequest = {
  notes?: string
  queueId?: string
  subject?: string
  taskPriority: 'HIGH' | 'LOW' | 'MEDIUM' | 'NONE'
  taskType: 'CALL' | 'EMAIL' | 'LINKED_IN_CONNECT' | 'LINKED_IN_MESSAGE' | 'MEETING' | 'TODO'
  templateId?: string
  threadEmailToStepOrder?: number
}
type PublicSequenceStepVariantRequest = {
  activated: boolean
  emailPattern?: PublicSequenceEmailPatternRequest
  taskPattern?: PublicSequenceTaskPatternRequest
  variantOrdinal: number
}
type PublicSequenceStepRequest = {
  actionType: 'ADAPTIVE_CONTAINER' | 'EMAIL' | 'FINISH_ENROLLMENT' | 'TASK'
  branchNumber: number
  delayMillis: bigint
  delayMillisMax?: bigint
  delayMillisMin?: bigint
  dynamic: boolean
  emailPattern?: PublicSequenceEmailPatternRequest
  stepOrder: number
  taskPattern?: PublicSequenceTaskPatternRequest
  variants: PublicSequenceStepVariantRequest[]
}
type PublicSequenceRequest = {
  dependencies: PublicSequenceStepDependencyRequest[]
  dynamic: boolean
  engagementTriggers?: PublicSequenceEngagementTriggersRequest
  folderId?: string
  name: string
  settings: PublicSequenceSettingsRequest
  steps: PublicSequenceStepRequest[]
}
type PublicSequenceStepDependencyResponse = {
  createdAt: string
  dependencyType: 'ADAPTIVE_COMPLETION' | 'MANUAL_PAUSE' | 'TASK_COMPLETION'
  id: string
  reliesOnSequenceStepId: string
  reliesOnStepOrder: number
  requiredBySequenceStepId: string
  requiredByStepOrder: number
  updatedAt: string
}
type PublicSequenceSettingsResponse = {
  createdAt: string
  eligibleFollowUpDays: 'BUSINESS_DAYS' | 'EVERYDAY' | 'WEEKDAYS_ONLY'
  id: string
  individualTaskRemindersEnabled: boolean
  sellingStrategy: 'ACCOUNT_BASED' | 'LEAD_BASED'
  sendWindowEndMinute: number
  sendWindowStartMinute: number
  taskReminderMinute: number
  updatedAt: string
}
type PublicEmailPatternResponse = {
  createdAt: string
  id: string
  templateId: string
  threadEmailToStepOrder?: number
  updatedAt: string
}
type PublicTaskPatternResponseV2 = {
  createdAt: string
  id: string
  notes?: string
  queueId?: string
  subject?: string
  taskPriority: 'HIGH' | 'LOW' | 'MEDIUM' | 'NONE'
  taskType: 'CALL' | 'EMAIL' | 'LINKED_IN_CONNECT' | 'LINKED_IN_MESSAGE' | 'MEETING' | 'TODO'
  templateId?: string
  threadEmailToStepOrder?: number
  updatedAt: string
}
type PublicSequenceStepResponseV2 = {
  actionType: 'ADAPTIVE_CONTAINER' | 'EMAIL' | 'FINISH_ENROLLMENT' | 'TASK'
  createdAt: string
  delayMillis: bigint
  emailPattern?: PublicEmailPatternResponse
  id: string
  stepOrder: number
  taskPattern?: PublicTaskPatternResponseV2
  updatedAt: string
}
type PublicSequenceResponseV2 = {
  createdAt: string
  dependencies: PublicSequenceStepDependencyResponse[]
  folderId?: string
  id: string
  name: string
  settings?: PublicSequenceSettingsResponse
  steps: PublicSequenceStepResponseV2[]
  updatedAt: string
  userId: string
}
type PublicCreateSequenceUserViewResponse = {
  email?: string
  firstName?: string
  lastName?: string
}
type PublicCreateSequenceResponse = {
  sequence: PublicSequenceResponseV2
  userView?: PublicCreateSequenceUserViewResponse
}
type PublicSequenceCompanyMetricsResponse = {
  companiesEngaged: bigint
  companiesEnrolled: bigint
  companiesScheduledMeeting: bigint
  contactsEnrolledWithCompanyId: bigint
}
type PublicSequenceEnrollmentStatusByStepResponse = {
  count: bigint
  currentStepOrder: number
  enrollmentStatus: string
}
type PublicSequenceStepPerformanceResponse = {
  calls: bigint
  callsConnected: bigint
  clicked: bigint
  executionCount: bigint
  meetingsBooked: bigint
  onTimeTaskCompletionCount: bigint
  onTimeTaskCompletionSum: bigint
  opened: bigint
  personalizationRateAvg?: number
  personalizationRateCount: bigint
  replied: bigint
  stepKey: string
  stepOrder: number
  tasksCompleted: bigint
}
type PublicSequencePerformanceSummaryResponse = {
  associatedDeals?: bigint
  bounced: bigint
  clicked: bigint
  contacts: bigint
  dealsClosed?: bigint
  engaged: bigint
  enrolled: bigint
  meetingsBooked: bigint
  noResponse: bigint
  opened: bigint
  replied: bigint
  totalRevenue?: number
  unsubscribed: bigint
}
type PublicSequenceTimelinePointResponse = {
  enrolledAt: bigint
  enrollments: bigint
  meetingsBooked: bigint
}
type PublicSequencePerformanceResponse = {
  companyMetrics?: PublicSequenceCompanyMetricsResponse
  sequenceId: string
  statusByStep: PublicSequenceEnrollmentStatusByStepResponse[]
  steps: PublicSequenceStepPerformanceResponse[]
  summary: PublicSequencePerformanceSummaryResponse
  timeline: PublicSequenceTimelinePointResponse[]
}
type PublicTaskPatternResponse = {
  createdAt: string
  id: string
  notes?: string
  queueId?: number
  subject?: string
  taskPriority: 'HIGH' | 'LOW' | 'MEDIUM' | 'NONE'
  taskType: 'CALL' | 'EMAIL' | 'LINKED_IN_CONNECT' | 'LINKED_IN_MESSAGE' | 'MEETING' | 'TODO'
  templateId?: bigint
  threadEmailToStepOrder?: number
  updatedAt: string
}
type PublicSequenceStepResponse = {
  actionType: 'ADAPTIVE_CONTAINER' | 'EMAIL' | 'FINISH_ENROLLMENT' | 'TASK'
  createdAt: string
  delayMillis: bigint
  emailPattern?: PublicEmailPatternResponse
  id: string
  stepOrder: number
  taskPattern?: PublicTaskPatternResponse
  updatedAt: string
}
type PublicSequenceResponse = {
  createdAt: string
  dependencies: PublicSequenceStepDependencyResponse[]
  folderId?: string
  id: string
  name: string
  settings?: PublicSequenceSettingsResponse
  steps: PublicSequenceStepResponse[]
  updatedAt: string
  userId: string
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/automation/sequences/2026-09': {
      $get:
        | {
            input: { query: { userId: string; after?: string; limit?: unknown; name?: string } }
            output: CollectionResponseWithTotalPublicSequenceLiteResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { userId: string; after?: string; limit?: unknown; name?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/automation/sequences/2026-09/enrollments': {
      $post:
        | {
            input: { query: { userId: string } } & { json: PublicSequenceEnrollmentRequest }
            output: PublicSequenceEnrollmentLiteResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { userId: string } } & { json: PublicSequenceEnrollmentRequest }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/automation/sequences/2026-09/enrollments/contact/:contactId': {
      $get:
        | {
            input: { param: { contactId: string } }
            output: PublicSequenceEnrollmentResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { contactId: string } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/automation/sequences/2026-09/serviceaccounts/enrollments': {
      $post:
        | {
            input: { json: PublicSequenceEnrollmentRequest }
            output: PublicSequenceEnrollmentLiteResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: PublicSequenceEnrollmentRequest }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/automation/sequences/2026-09/serviceaccounts/sequences': {
      $get:
        | {
            input: { query: { after?: string; limit?: unknown; name?: string } }
            output: CollectionResponseWithTotalPublicSequenceLiteResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { after?: string; limit?: unknown; name?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
      $post:
        | {
            input: { json: PublicSequenceRequest }
            output: PublicCreateSequenceResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: PublicSequenceRequest }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/automation/sequences/2026-09/serviceaccounts/sequences/:sequenceId': {
      $get:
        | {
            input: { param: { sequenceId: string } }
            output: PublicSequenceResponseV2
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { sequenceId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
      $put:
        | {
            input: { param: { sequenceId: string } } & { json: PublicSequenceRequest }
            output: PublicSequenceResponseV2
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { sequenceId: string } } & { json: PublicSequenceRequest }
            output: {}
            outputFormat: string
            status: 200
          }
      $delete:
        | {
            input: { param: { sequenceId: string } } & {
              query: { overrideActiveEnrollment?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { sequenceId: string } } & {
              query: { overrideActiveEnrollment?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/automation/sequences/2026-09/serviceaccounts/sequences/:sequenceId/performance': {
      $get:
        | {
            input: { param: { sequenceId: string } } & { query: { timelineInterval?: string } }
            output: PublicSequencePerformanceResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { sequenceId: string } } & { query: { timelineInterval?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/automation/sequences/2026-09/:sequenceId': {
      $get:
        | {
            input: { param: { sequenceId: string } } & { query: { userId: string } }
            output: PublicSequenceResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { sequenceId: string } } & { query: { userId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  },
  '/'
>
export default routes
