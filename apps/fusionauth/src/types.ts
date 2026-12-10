type Algorithm =
  | 'ES256'
  | 'ES384'
  | 'ES512'
  | 'HS256'
  | 'HS384'
  | 'HS512'
  | 'PS256'
  | 'PS384'
  | 'PS512'
  | 'RS256'
  | 'RS384'
  | 'RS512'
  | 'none'
type KeyType = 'EC' | 'RSA' | 'HMAC' | 'OKP' | 'Secret'
type JSONWebKey = {
  alg?: Algorithm
  crv?: string
  d?: string
  dp?: string
  dq?: string
  e?: string
  kid?: string
  kty?: KeyType
  n?: string
  other?: { [key: string]: { [key: string]: unknown } }
  p?: string
  q?: string
  qi?: string
  use?: string
  x?: string
  x5c?: string[]
  x5t?: string
  'x5t#S256'?: string
  y?: string
}
type JWKSResponse = { keys?: JSONWebKey[] }
type OpenIdConfiguration = {
  authorization_endpoint?: string
  authorization_response_iss_parameter_supported?: boolean
  backchannel_logout_supported?: boolean
  claims_supported?: string[]
  client_id_metadata_document_supported?: boolean
  code_challenge_methods_supported?: string[]
  device_authorization_endpoint?: string
  dpop_signing_alg_values_supported?: string[]
  end_session_endpoint?: string
  frontchannel_logout_supported?: boolean
  grant_types_supported?: string[]
  id_token_signing_alg_values_supported?: string[]
  issuer?: string
  jwks_uri?: string
  response_modes_supported?: string[]
  response_types_supported?: string[]
  scopes_supported?: string[]
  subject_types_supported?: string[]
  token_endpoint?: string
  token_endpoint_auth_methods_supported?: string[]
  userinfo_endpoint?: string
  userinfo_signing_alg_values_supported?: string[]
}
type ZonedDateTime = bigint
type APIKeyMetaData = { attributes?: { [key: string]: string } }
type APIKeyPermissions = { endpoints?: { [key: string]: any[] } }
type APIKey = {
  expirationInstant?: ZonedDateTime
  id?: string
  insertInstant?: ZonedDateTime
  ipAccessControlListId?: string
  key?: string
  keyManager?: boolean
  lastUpdateInstant?: ZonedDateTime
  metaData?: APIKeyMetaData
  name?: string
  permissions?: APIKeyPermissions
  retrievable?: boolean
  tenantId?: string
}
type APIKeyRequest = { apiKey?: APIKey; sourceKeyId?: string }
type APIKeyResponse = { apiKey?: APIKey }
type Error = {
  code?: string
  data?: { [key: string]: { [key: string]: unknown } }
  message?: string
}
type Errors = { fieldErrors?: { [key: string]: Error[] }; generalErrors?: Error[] }
type ApplicationAccessControlConfiguration = { uiIPAccessControlListId?: string }
type AuthenticationTokenConfiguration = { enabled?: boolean }
type UsernameModeration = { applicationId?: string; enabled?: boolean }
type CleanSpeakConfiguration = {
  apiKey?: string
  applicationIds?: string[]
  url?: string
  usernameModeration?: UsernameModeration
  enabled?: boolean
}
type ApplicationEmailConfiguration = {
  emailUpdateEmailTemplateId?: string
  emailVerificationEmailTemplateId?: string
  emailVerifiedEmailTemplateId?: string
  forgotPasswordEmailTemplateId?: string
  loginIdInUseOnCreateEmailTemplateId?: string
  loginIdInUseOnUpdateEmailTemplateId?: string
  loginNewDeviceEmailTemplateId?: string
  loginSuspiciousEmailTemplateId?: string
  passwordResetSuccessEmailTemplateId?: string
  passwordUpdateEmailTemplateId?: string
  passwordlessEmailTemplateId?: string
  setPasswordEmailTemplateId?: string
  twoFactorMethodAddEmailTemplateId?: string
  twoFactorMethodRemoveEmailTemplateId?: string
}
type ApplicationExternalIdentifierConfiguration = { twoFactorTrustIdTimeToLiveInSeconds?: number }
type SelfServiceFormConfiguration = { requireCurrentPasswordOnPasswordChange?: boolean }
type ApplicationFormConfiguration = {
  adminRegistrationFormId?: string
  selfServiceFormConfiguration?: SelfServiceFormConfiguration
  selfServiceFormId?: string
}
type RefreshTokenExpirationPolicy = 'Fixed' | 'SlidingWindow' | 'SlidingWindowWithMaximumLifetime'
type RefreshTokenOneTimeUseConfiguration = { gracePeriodInSeconds?: number }
type RefreshTokenRevocationPolicy = {
  onLoginPrevented?: boolean
  onMultiFactorEnable?: boolean
  onOneTimeTokenReuse?: boolean
  onPasswordChanged?: boolean
}
type RefreshTokenSlidingWindowConfiguration = { maximumTimeToLiveInMinutes?: number }
type RefreshTokenUsagePolicy = 'Reusable' | 'OneTimeUse'
type JWTConfiguration = {
  accessTokenKeyId?: string
  accessTokenVerificationKeyIds?: string[]
  idTokenKeyId?: string
  idTokenVerificationKeyIds?: string[]
  refreshTokenExpirationPolicy?: RefreshTokenExpirationPolicy
  refreshTokenOneTimeUseConfiguration?: RefreshTokenOneTimeUseConfiguration
  refreshTokenRevocationPolicy?: RefreshTokenRevocationPolicy
  refreshTokenSlidingWindowConfiguration?: RefreshTokenSlidingWindowConfiguration
  refreshTokenTimeToLiveInMinutes?: number
  refreshTokenUsagePolicy?: RefreshTokenUsagePolicy
  timeToLiveInSeconds?: number
  enabled?: boolean
}
type LambdaConfiguration = {
  accessTokenPopulateId?: string
  idTokenPopulateId?: string
  multiFactorRequirementId?: string
  samlv2PopulateId?: string
  selfServiceRegistrationValidationId?: string
  userinfoPopulateId?: string
}
type LoginConfiguration = {
  allowTokenRefresh?: boolean
  generateRefreshTokens?: boolean
  requireAuthentication?: boolean
}
type MultiFactorEmailTemplate = { templateId?: string }
type MultiFactorLoginPolicy =
  | 'ChallengeOnHighRisk'
  | 'ChallengeOnMediumRisk'
  | 'Disabled'
  | 'Enabled'
  | 'Required'
type MultiFactorSMSTemplate = { templateId?: string }
type ApplicationMultiFactorTrustPolicy = 'Any' | 'This' | 'None'
type MultiFactorVoiceTemplate = { templateId?: string }
type ApplicationMultiFactorConfiguration = {
  email?: MultiFactorEmailTemplate
  loginPolicy?: MultiFactorLoginPolicy
  sms?: MultiFactorSMSTemplate
  trustPolicy?: ApplicationMultiFactorTrustPolicy
  voice?: MultiFactorVoiceTemplate
}
type Oauth2AuthorizedURLValidationPolicy = 'AllowWildcards' | 'ExactMatch'
type ClientAuthenticationPolicy = 'Required' | 'NotRequired' | 'NotRequiredWhenUsingPKCE'
type OAuthScopeConsentMode = 'AlwaysPrompt' | 'RememberDecision' | 'NeverPrompt'
type LogoutBehavior = 'RedirectOnly' | 'AllApplications'
type ProofKeyForCodeExchangePolicy =
  | 'Required'
  | 'NotRequired'
  | 'NotRequiredWhenUsingClientAuthentication'
type Requirable = { required?: boolean; enabled?: boolean }
type ProvidedScopePolicy = {
  address?: Requirable
  email?: Requirable
  phone?: Requirable
  profile?: Requirable
}
type OAuthApplicationRelationship = 'FirstParty' | 'ThirdParty'
type OAuthScopeHandlingPolicy = 'Compatibility' | 'Strict'
type UnknownScopePolicy = 'Allow' | 'Remove' | 'Reject'
type OAuth2Configuration = {
  authorizedOriginURLs?: string[]
  authorizedRedirectURLs?: string[]
  authorizedResourceUris?: string[]
  authorizedURLValidationPolicy?: Oauth2AuthorizedURLValidationPolicy
  clientAuthenticationPolicy?: ClientAuthenticationPolicy
  clientId?: string
  clientSecret?: string
  consentMode?: OAuthScopeConsentMode
  debug?: boolean
  deviceVerificationURL?: string
  enabledGrants?: any[]
  generateRefreshTokens?: boolean
  logoutBehavior?: LogoutBehavior
  logoutURL?: string
  proofKeyForCodeExchangePolicy?: ProofKeyForCodeExchangePolicy
  providedScopePolicy?: ProvidedScopePolicy
  relationship?: OAuthApplicationRelationship
  requireClientAuthentication?: boolean
  requireRegistration?: boolean
  scopeHandlingPolicy?: OAuthScopeHandlingPolicy
  unknownScopePolicy?: UnknownScopePolicy
}
type PasswordlessStrategy = 'ClickableLink' | 'FormField'
type PasswordlessConfiguration = {
  emailLoginStrategy?: PasswordlessStrategy
  phoneLoginStrategy?: PasswordlessStrategy
  enabled?: boolean
}
type ApplicationPhoneConfiguration = {
  forgotPasswordTemplateId?: string
  identityUpdateTemplateId?: string
  loginIdInUseOnCreateTemplateId?: string
  loginIdInUseOnUpdateTemplateId?: string
  loginNewDeviceTemplateId?: string
  loginSuspiciousTemplateId?: string
  passwordResetSuccessTemplateId?: string
  passwordUpdateTemplateId?: string
  passwordlessTemplateId?: string
  setPasswordTemplateId?: string
  twoFactorMethodAddTemplateId?: string
  twoFactorMethodRemoveTemplateId?: string
  verificationCompleteTemplateId?: string
  verificationTemplateId?: string
}
type LoginIdType = 'email' | 'phoneNumber' | 'username'
type RegistrationType = 'basic' | 'advanced'
type RegistrationConfiguration = {
  birthDate?: Requirable
  completeRegistration?: boolean
  confirmPassword?: boolean
  firstName?: Requirable
  formId?: string
  fullName?: Requirable
  lastName?: Requirable
  loginIdType?: LoginIdType
  middleName?: Requirable
  mobilePhone?: Requirable
  preferredLanguages?: Requirable
  type?: RegistrationType
  enabled?: boolean
}
type TimeBasedDeletePolicy = {
  enabledInstant?: ZonedDateTime
  numberOfDaysToRetain?: number
  enabled?: boolean
}
type ApplicationRegistrationDeletePolicy = { unverified?: TimeBasedDeletePolicy }
type ApplicationRole = {
  description?: string
  id?: string
  insertInstant?: ZonedDateTime
  isDefault?: boolean
  isSuperRole?: boolean
  lastUpdateInstant?: ZonedDateTime
  name?: string
}
type SAMLv2AssertionEncryptionConfiguration = {
  digestAlgorithm?: string
  encryptionAlgorithm?: string
  keyLocation?: string
  keyTransportAlgorithm?: string
  keyTransportEncryptionKeyId?: string
  maskGenerationFunction?: string
  enabled?: boolean
}
type SAMLv2IdPInitiatedLoginConfiguration = { nameIdFormat?: string; enabled?: boolean }
type LoginHintConfiguration = { parameterName?: string; enabled?: boolean }
type SAMLLogoutBehavior = 'AllParticipants' | 'OnlyOriginator'
type CanonicalizationMethod =
  | 'exclusive'
  | 'exclusive_with_comments'
  | 'inclusive'
  | 'inclusive_with_comments'
type SAMLv2SingleLogout = {
  keyId?: string
  url?: string
  xmlSignatureC14nMethod?: CanonicalizationMethod
  enabled?: boolean
}
type SAMLv2Logout = {
  behavior?: SAMLLogoutBehavior
  defaultVerificationKeyId?: string
  keyId?: string
  requireSignedRequests?: boolean
  singleLogout?: SAMLv2SingleLogout
  verificationKeyIds?: string[]
  xmlSignatureC14nMethod?: CanonicalizationMethod
}
type XMLSignatureLocation = 'Assertion' | 'Response'
type SAMLv2Configuration = {
  assertionEncryptionConfiguration?: SAMLv2AssertionEncryptionConfiguration
  audience?: string
  authorizedRedirectURLs?: string[]
  debug?: boolean
  defaultVerificationKeyId?: string
  initiatedLogin?: SAMLv2IdPInitiatedLoginConfiguration
  issuer?: string
  keyId?: string
  loginHintConfiguration?: LoginHintConfiguration
  logout?: SAMLv2Logout
  logoutURL?: string
  requireSignedRequests?: boolean
  verificationKeyIds?: string[]
  xmlSignatureC14nMethod?: CanonicalizationMethod
  xmlSignatureLocation?: XMLSignatureLocation
  callbackURL?: string
  enabled?: boolean
}
type ApplicationOAuthScope = {
  applicationId?: string
  data?: { [key: string]: { [key: string]: unknown } }
  defaultConsentDetail?: string
  defaultConsentMessage?: string
  description?: string
  id?: string
  insertInstant?: ZonedDateTime
  lastUpdateInstant?: ZonedDateTime
  name?: string
  required?: boolean
}
type ObjectState = 'Active' | 'Inactive' | 'PendingDelete'
type UniversalApplicationConfiguration = { universal?: boolean }
type UnverifiedBehavior = 'Allow' | 'Gated'
type RegistrationUnverifiedOptions = { behavior?: UnverifiedBehavior }
type VerificationStrategy = 'ClickableLink' | 'FormField'
type ApplicationWebAuthnWorkflowConfiguration = { enabled?: boolean }
type ApplicationWebAuthnConfiguration = {
  bootstrapWorkflow?: ApplicationWebAuthnWorkflowConfiguration
  reauthenticationWorkflow?: ApplicationWebAuthnWorkflowConfiguration
  enabled?: boolean
}
type Application = {
  accessControlConfiguration?: ApplicationAccessControlConfiguration
  active?: boolean
  authenticationTokenConfiguration?: AuthenticationTokenConfiguration
  baseURL?: string
  cleanSpeakConfiguration?: CleanSpeakConfiguration
  data?: { [key: string]: { [key: string]: unknown } }
  emailConfiguration?: ApplicationEmailConfiguration
  externalIdentifierConfiguration?: ApplicationExternalIdentifierConfiguration
  formConfiguration?: ApplicationFormConfiguration
  id?: string
  insertInstant?: ZonedDateTime
  jwtConfiguration?: JWTConfiguration
  lambdaConfiguration?: LambdaConfiguration
  lastUpdateInstant?: ZonedDateTime
  loginConfiguration?: LoginConfiguration
  multiFactorConfiguration?: ApplicationMultiFactorConfiguration
  name?: string
  oauthConfiguration?: OAuth2Configuration
  passwordlessConfiguration?: PasswordlessConfiguration
  phoneConfiguration?: ApplicationPhoneConfiguration
  registrationConfiguration?: RegistrationConfiguration
  registrationDeletePolicy?: ApplicationRegistrationDeletePolicy
  roles?: ApplicationRole[]
  samlv2Configuration?: SAMLv2Configuration
  scopes?: ApplicationOAuthScope[]
  state?: ObjectState
  tenantId?: string
  themeId?: string
  universalConfiguration?: UniversalApplicationConfiguration
  unverified?: RegistrationUnverifiedOptions
  verificationEmailTemplateId?: string
  verificationStrategy?: VerificationStrategy
  verifyRegistration?: boolean
  webAuthnConfiguration?: ApplicationWebAuthnConfiguration
}
type Location = {
  city?: string
  country?: string
  latitude?: number
  longitude?: number
  region?: string
  zipcode?: string
  displayString?: string
}
type EventInfo = {
  data?: { [key: string]: { [key: string]: unknown } }
  deviceDescription?: string
  deviceName?: string
  deviceType?: string
  ipAddress?: string
  location?: Location
  os?: string
  userAgent?: string
}
type ApplicationRequest = {
  application?: Application
  role?: ApplicationRole
  sourceApplicationId?: string
  eventInfo?: EventInfo
}
type ApplicationResponse = {
  application?: Application
  applications?: Application[]
  role?: ApplicationRole
}
type ApplicationSearchCriteria = {
  name?: string
  state?: ObjectState
  tenantId?: string
  universal?: boolean
  numberOfResults?: number
  orderBy?: string
  startRow?: number
}
type ApplicationSearchRequest = { search?: ApplicationSearchCriteria; expand?: string[] }
type ApplicationSearchResponse = {
  applications?: Application[]
  total?: bigint
  expandable?: string[]
}
type OAuthConfigurationResponse = {
  httpSessionMaxInactiveInterval?: number
  logoutURL?: string
  oauthConfiguration?: OAuth2Configuration
}
type ApplicationOAuthScopeRequest = { scope?: ApplicationOAuthScope }
type ApplicationOAuthScopeResponse = { scope?: ApplicationOAuthScope }
type CimdDomainOAuthScope = {
  data?: { [key: string]: { [key: string]: unknown } }
  defaultConsentDetail?: string
  defaultConsentMessage?: string
  description?: string
  domainId?: string
  id?: string
  insertInstant?: ZonedDateTime
  lastUpdateInstant?: ZonedDateTime
  name?: string
  required?: boolean
}
type CimdDomain = {
  data?: { [key: string]: { [key: string]: unknown } }
  allowLocalhostRedirectUris?: boolean
  authorizedResourceUris?: string[]
  consentMode?: OAuthScopeConsentMode
  debug?: boolean
  domain?: string
  gracePeriodInSeconds?: number
  id?: string
  insertInstant?: ZonedDateTime
  jwtPopulateLambdaId?: string
  lastUpdateInstant?: ZonedDateTime
  maxCacheTtlInSeconds?: number
  name?: string
  providedScopePolicy?: ProvidedScopePolicy
  registrationLambdaId?: string
  scopes?: CimdDomainOAuthScope[]
  tenantId?: string
}
type CimdDomainRequest = { domain?: CimdDomain }
type CimdDomainResponse = { domain?: CimdDomain; domains?: CimdDomain[] }
type CimdDomainSearchCriteria = {
  domain?: string
  name?: string
  tenantId?: string
  numberOfResults?: number
  orderBy?: string
  startRow?: number
}
type CimdDomainSearchRequest = { search?: CimdDomainSearchCriteria }
type CimdDomainSearchResponse = { domains?: CimdDomain[]; total?: bigint }
type CimdDomainOAuthScopeRequest = { scope?: CimdDomainOAuthScope }
type CimdDomainOAuthScopeResponse = { scope?: CimdDomainOAuthScope }
type CimdClientRegistrationSearchCriteria = {
  cimdDomainId?: string
  clientId?: string
  tenantId?: string
  numberOfResults?: number
  orderBy?: string
  startRow?: number
}
type CimdClientRegistrationSearchRequest = { search?: CimdClientRegistrationSearchCriteria }
type CimdClientRegistrationResourceOverride = {
  providedScopePolicy?: ProvidedScopePolicy
  scopes?: ApplicationOAuthScope[]
}
type CimdClientRegistrationState = 'Active' | 'Grace' | 'Expired'
type CimdClientRegistration = {
  data?: { [key: string]: { [key: string]: unknown } }
  cacheExpirationInstant?: ZonedDateTime
  cimdDomainId?: string
  clientIdUrl?: string
  clientName?: string
  clientUri?: string
  graceExpirationInstant?: ZonedDateTime
  id?: string
  insertInstant?: ZonedDateTime
  jwtPopulateLambdaId?: string
  lastUpdateInstant?: ZonedDateTime
  overridesByResource?: { [key: string]: CimdClientRegistrationResourceOverride }
  redirectUris?: string[]
  tenantId?: string
  state?: CimdClientRegistrationState
}
type CimdClientRegistrationSearchResponse = {
  registrations?: CimdClientRegistration[]
  total?: bigint
}
type CimdClientRegistrationResponse = { registration?: CimdClientRegistration }
type ConnectorType = 'FusionAuth' | 'Generic' | 'LDAP'
type BaseConnectorConfiguration = {
  data?: { [key: string]: { [key: string]: unknown } }
  debug?: boolean
  id?: string
  insertInstant?: ZonedDateTime
  lastUpdateInstant?: ZonedDateTime
  name?: string
  type?: ConnectorType
}
type ConnectorRequest = { connector?: BaseConnectorConfiguration }
type ConnectorResponse = {
  connector?: BaseConnectorConfiguration
  connectors?: BaseConnectorConfiguration[]
}
type LocalizedIntegers = { [key: string]: unknown }
type EmailPlus = {
  emailTemplateId?: string
  maximumTimeToSendEmailInHours?: number
  minimumTimeToSendEmailInHours?: number
  enabled?: boolean
}
type Consent = {
  data?: { [key: string]: { [key: string]: unknown } }
  consentEmailTemplateId?: string
  countryMinimumAgeForSelfConsent?: LocalizedIntegers
  defaultMinimumAgeForSelfConsent?: number
  emailPlus?: EmailPlus
  id?: string
  insertInstant?: ZonedDateTime
  lastUpdateInstant?: ZonedDateTime
  multipleValuesAllowed?: boolean
  name?: string
  values?: string[]
}
type ConsentRequest = { consent?: Consent }
type ConsentResponse = { consent?: Consent; consents?: Consent[] }
type ConsentSearchCriteria = {
  name?: string
  numberOfResults?: number
  orderBy?: string
  startRow?: number
}
type ConsentSearchRequest = { search?: ConsentSearchCriteria }
type ConsentSearchResponse = { consents?: Consent[]; total?: bigint }
type Locale = string
type EmailAddress = { address?: string; display?: string }
type SendRequest = {
  applicationId?: string
  bccAddresses?: string[]
  ccAddresses?: string[]
  preferredLanguages?: Locale[]
  requestData?: { [key: string]: { [key: string]: unknown } }
  toAddresses?: EmailAddress[]
  userIds?: string[]
}
type EmailTemplateErrors = {
  parseErrors?: { [key: string]: string }
  renderErrors?: { [key: string]: string }
}
type SendResponse = {
  anonymousResults?: { [key: string]: EmailTemplateErrors }
  results?: { [key: string]: EmailTemplateErrors }
}
type LocalizedStrings = { [key: string]: unknown }
type EmailTemplate = {
  defaultFromName?: string
  defaultHtmlTemplate?: string
  defaultSubject?: string
  defaultTextTemplate?: string
  fromEmail?: string
  id?: string
  insertInstant?: ZonedDateTime
  lastUpdateInstant?: ZonedDateTime
  localizedFromNames?: LocalizedStrings
  localizedHtmlTemplates?: LocalizedStrings
  localizedSubjects?: LocalizedStrings
  localizedTextTemplates?: LocalizedStrings
  name?: string
}
type EmailTemplateRequest = { emailTemplate?: EmailTemplate }
type EmailTemplateResponse = { emailTemplate?: EmailTemplate; emailTemplates?: EmailTemplate[] }
type PreviewRequest = { emailTemplate?: EmailTemplate; locale?: Locale }
type Attachment = { attachment?: File; mime?: string; name?: string }
type Email = {
  attachments?: Attachment[]
  bcc?: EmailAddress[]
  cc?: EmailAddress[]
  from?: EmailAddress
  html?: string
  replyTo?: EmailAddress
  subject?: string
  text?: string
  to?: EmailAddress[]
}
type PreviewResponse = { email?: Email; errors?: Errors }
type EmailTemplateSearchCriteria = {
  name?: string
  numberOfResults?: number
  orderBy?: string
  startRow?: number
}
type EmailTemplateSearchRequest = { search?: EmailTemplateSearchCriteria }
type EmailTemplateSearchResponse = { emailTemplates?: EmailTemplate[]; total?: bigint }
type EntityJWTConfiguration = {
  accessTokenKeyId?: string
  accessTokenVerificationKeyIds?: string[]
  timeToLiveInSeconds?: number
  enabled?: boolean
}
type EntityTypePermission = {
  data?: { [key: string]: { [key: string]: unknown } }
  description?: string
  id?: string
  insertInstant?: ZonedDateTime
  isDefault?: boolean
  lastUpdateInstant?: ZonedDateTime
  name?: string
}
type EntityType = {
  data?: { [key: string]: { [key: string]: unknown } }
  id?: string
  insertInstant?: ZonedDateTime
  jwtConfiguration?: EntityJWTConfiguration
  lastUpdateInstant?: ZonedDateTime
  name?: string
  permissions?: EntityTypePermission[]
}
type Entity = {
  actAsTokenExchangeClient?: boolean
  data?: { [key: string]: { [key: string]: unknown } }
  clientId?: string
  clientSecret?: string
  id?: string
  insertInstant?: ZonedDateTime
  lastUpdateInstant?: ZonedDateTime
  name?: string
  parentId?: string
  tenantId?: string
  type?: EntityType
}
type EntityRequest = { entity?: Entity }
type EntityResponse = { entity?: Entity }
type EntityGrantSearchCriteria = {
  entityId?: string
  name?: string
  userId?: string
  numberOfResults?: number
  orderBy?: string
  startRow?: number
}
type EntityGrantSearchRequest = { search?: EntityGrantSearchCriteria }
type EntityGrant = {
  data?: { [key: string]: { [key: string]: unknown } }
  entity?: Entity
  id?: string
  insertInstant?: ZonedDateTime
  lastUpdateInstant?: ZonedDateTime
  permissions?: any[]
  recipientEntityId?: string
  userId?: string
}
type EntityGrantSearchResponse = { grants?: EntityGrant[]; total?: bigint }
type Sort = 'asc' | 'desc'
type SortField = { missing?: string; name?: string; order?: Sort }
type EntitySearchCriteria = {
  accurateTotal?: boolean
  ids?: string[]
  nextResults?: string
  query?: string
  queryString?: string
  sortFields?: SortField[]
}
type EntitySearchRequest = { search?: EntitySearchCriteria }
type EntitySearchResponse = { entities?: Entity[]; nextResults?: string; total?: bigint }
type EntityTypeRequest = { entityType?: EntityType; permission?: EntityTypePermission }
type EntityTypeResponse = {
  entityType?: EntityType
  entityTypes?: EntityType[]
  permission?: EntityTypePermission
}
type EntityTypeSearchCriteria = {
  name?: string
  numberOfResults?: number
  orderBy?: string
  startRow?: number
}
type EntityTypeSearchRequest = { search?: EntityTypeSearchCriteria }
type EntityTypeSearchResponse = { entityTypes?: EntityType[]; total?: bigint }
type EntityGrantResponse = { grants?: EntityGrant[]; grant?: EntityGrant }
type EntityGrantRequest = { grant?: EntityGrant }
type FormStepType = 'collectData' | 'verifyEmail' | 'verifyPhoneNumber'
type FormStep = { fields?: string[]; type?: FormStepType }
type FormType = 'registration' | 'adminRegistration' | 'adminUser' | 'selfServiceUser'
type Form = {
  data?: { [key: string]: { [key: string]: unknown } }
  id?: string
  insertInstant?: ZonedDateTime
  lastUpdateInstant?: ZonedDateTime
  name?: string
  steps?: FormStep[]
  type?: FormType
}
type FormRequest = { form?: Form }
type FormResponse = { form?: Form; forms?: Form[] }
type FormControl = 'checkbox' | 'number' | 'password' | 'radio' | 'select' | 'textarea' | 'text'
type FormDataType = 'bool' | 'consent' | 'date' | 'email' | 'number' | 'phoneNumber' | 'string'
type FormFieldValidator = { expression?: string; enabled?: boolean }
type FormField = {
  confirm?: boolean
  consentId?: string
  control?: FormControl
  data?: { [key: string]: { [key: string]: unknown } }
  description?: string
  id?: string
  insertInstant?: ZonedDateTime
  key?: string
  lastUpdateInstant?: ZonedDateTime
  name?: string
  options?: string[]
  required?: boolean
  type?: FormDataType
  validator?: FormFieldValidator
}
type FormFieldRequest = { field?: FormField; fields?: FormField[] }
type FormFieldResponse = { field?: FormField; fields?: FormField[] }
type Group = {
  data?: { [key: string]: { [key: string]: unknown } }
  id?: string
  insertInstant?: ZonedDateTime
  lastUpdateInstant?: ZonedDateTime
  name?: string
  roles?: { [key: string]: ApplicationRole[] }
  tenantId?: string
}
type GroupRequest = { group?: Group; roleIds?: string[] }
type GroupResponse = { group?: Group; groups?: Group[] }
type GroupMember = {
  data?: { [key: string]: { [key: string]: unknown } }
  groupId?: string
  id?: string
  insertInstant?: ZonedDateTime
  userId?: string
}
type MemberRequest = { members?: { [key: string]: GroupMember[] } }
type MemberResponse = { members?: { [key: string]: GroupMember[] } }
type MemberDeleteRequest = { memberIds?: string[]; members?: { [key: string]: string[] } }
type GroupMemberSearchCriteria = {
  groupId?: string
  tenantId?: string
  userId?: string
  numberOfResults?: number
  orderBy?: string
  startRow?: number
}
type GroupMemberSearchRequest = { search?: GroupMemberSearchCriteria }
type GroupMemberSearchResponse = { members?: GroupMember[]; total?: bigint }
type GroupSearchCriteria = {
  name?: string
  tenantId?: string
  numberOfResults?: number
  orderBy?: string
  startRow?: number
}
type GroupSearchRequest = { search?: GroupSearchCriteria }
type GroupSearchResponse = { groups?: Group[]; total?: bigint }
type AppleApplicationConfiguration = {
  bundleId?: string
  buttonText?: string
  keyId?: string
  scope?: string
  servicesId?: string
  teamId?: string
  data?: { [key: string]: { [key: string]: unknown } }
  createRegistration?: boolean
}
type ProviderLambdaConfiguration = { reconcileId?: string }
type IdentityProviderLinkingStrategy =
  | 'CreatePendingLink'
  | 'Disabled'
  | 'LinkAnonymously'
  | 'LinkByEmail'
  | 'LinkByEmailForExistingUser'
  | 'LinkByUsername'
  | 'LinkByUsernameForExistingUser'
  | 'Unsupported'
type IdentityProviderLimitUserLinkingPolicy = { maximumLinks?: number; enabled?: boolean }
type IdentityProviderTenantConfiguration = {
  data?: { [key: string]: { [key: string]: unknown } }
  limitUserLinkCount?: IdentityProviderLimitUserLinkingPolicy
}
type IdentityProviderType =
  | 'Apple'
  | 'EpicGames'
  | 'ExternalJWT'
  | 'Facebook'
  | 'Google'
  | 'HYPR'
  | 'LinkedIn'
  | 'Nintendo'
  | 'OpenIDConnect'
  | 'SAMLv2'
  | 'SAMLv2IdPInitiated'
  | 'SonyPSN'
  | 'Steam'
  | 'Twitch'
  | 'Twitter'
  | 'Xbox'
type AppleIdentityProvider = {
  bundleId?: string
  buttonText?: string
  keyId?: string
  scope?: string
  servicesId?: string
  teamId?: string
  data?: { [key: string]: { [key: string]: unknown } }
  applicationConfiguration?: { [key: string]: AppleApplicationConfiguration }
  attributeMappings?: { [key: string]: string }
  debug?: boolean
  id?: string
  insertInstant?: ZonedDateTime
  lambdaConfiguration?: ProviderLambdaConfiguration
  lastUpdateInstant?: ZonedDateTime
  linkingStrategy?: IdentityProviderLinkingStrategy
  name?: string
  source?: string
  tenantConfiguration?: { [key: string]: IdentityProviderTenantConfiguration }
  tenantId?: string
  type?: IdentityProviderType
}
type EpicGamesApplicationConfiguration = {
  buttonText?: string
  client_id?: string
  client_secret?: string
  scope?: string
  data?: { [key: string]: { [key: string]: unknown } }
  createRegistration?: boolean
}
type EpicGamesIdentityProvider = {
  buttonText?: string
  client_id?: string
  client_secret?: string
  scope?: string
  data?: { [key: string]: { [key: string]: unknown } }
  applicationConfiguration?: { [key: string]: EpicGamesApplicationConfiguration }
  attributeMappings?: { [key: string]: string }
  debug?: boolean
  id?: string
  insertInstant?: ZonedDateTime
  lambdaConfiguration?: ProviderLambdaConfiguration
  lastUpdateInstant?: ZonedDateTime
  linkingStrategy?: IdentityProviderLinkingStrategy
  name?: string
  source?: string
  tenantConfiguration?: { [key: string]: IdentityProviderTenantConfiguration }
  tenantId?: string
  type?: IdentityProviderType
}
type ClientAuthenticationMethod = 'none' | 'client_secret_basic' | 'client_secret_post'
type IdentityProviderOauth2Configuration = {
  authorization_endpoint?: string
  clientAuthenticationMethod?: ClientAuthenticationMethod
  client_id?: string
  client_secret?: string
  emailClaim?: string
  emailVerifiedClaim?: string
  issuer?: string
  scope?: string
  token_endpoint?: string
  uniqueIdClaim?: string
  userinfo_endpoint?: string
  usernameClaim?: string
}
type ExternalJWTApplicationConfiguration = {
  data?: { [key: string]: { [key: string]: unknown } }
  createRegistration?: boolean
}
type ExternalJWTIdentityProvider = {
  claimMap?: { [key: string]: string }
  domains?: any[]
  defaultKeyId?: string
  verificationKeyIds?: string[]
  headerKeyParameter?: string
  oauth2?: IdentityProviderOauth2Configuration
  uniqueIdentityClaim?: string
  data?: { [key: string]: { [key: string]: unknown } }
  applicationConfiguration?: { [key: string]: ExternalJWTApplicationConfiguration }
  attributeMappings?: { [key: string]: string }
  debug?: boolean
  id?: string
  insertInstant?: ZonedDateTime
  lambdaConfiguration?: ProviderLambdaConfiguration
  lastUpdateInstant?: ZonedDateTime
  linkingStrategy?: IdentityProviderLinkingStrategy
  name?: string
  source?: string
  tenantConfiguration?: { [key: string]: IdentityProviderTenantConfiguration }
  tenantId?: string
  type?: IdentityProviderType
}
type IdentityProviderLoginMethod = 'UsePopup' | 'UseRedirect' | 'UseVendorJavaScript'
type FacebookApplicationConfiguration = {
  appId?: string
  buttonText?: string
  client_secret?: string
  fields?: string
  loginMethod?: IdentityProviderLoginMethod
  permissions?: string
  data?: { [key: string]: { [key: string]: unknown } }
  createRegistration?: boolean
}
type FacebookIdentityProvider = {
  appId?: string
  buttonText?: string
  client_secret?: string
  fields?: string
  loginMethod?: IdentityProviderLoginMethod
  permissions?: string
  data?: { [key: string]: { [key: string]: unknown } }
  applicationConfiguration?: { [key: string]: FacebookApplicationConfiguration }
  attributeMappings?: { [key: string]: string }
  debug?: boolean
  id?: string
  insertInstant?: ZonedDateTime
  lambdaConfiguration?: ProviderLambdaConfiguration
  lastUpdateInstant?: ZonedDateTime
  linkingStrategy?: IdentityProviderLinkingStrategy
  name?: string
  source?: string
  tenantConfiguration?: { [key: string]: IdentityProviderTenantConfiguration }
  tenantId?: string
  type?: IdentityProviderType
}
type GoogleIdentityProviderProperties = { api?: string; button?: string }
type GoogleApplicationConfiguration = {
  buttonText?: string
  client_id?: string
  client_secret?: string
  loginMethod?: IdentityProviderLoginMethod
  properties?: GoogleIdentityProviderProperties
  scope?: string
  data?: { [key: string]: { [key: string]: unknown } }
  createRegistration?: boolean
}
type GoogleIdentityProvider = {
  buttonText?: string
  client_id?: string
  client_secret?: string
  loginMethod?: IdentityProviderLoginMethod
  properties?: GoogleIdentityProviderProperties
  scope?: string
  data?: { [key: string]: { [key: string]: unknown } }
  applicationConfiguration?: { [key: string]: GoogleApplicationConfiguration }
  attributeMappings?: { [key: string]: string }
  debug?: boolean
  id?: string
  insertInstant?: ZonedDateTime
  lambdaConfiguration?: ProviderLambdaConfiguration
  lastUpdateInstant?: ZonedDateTime
  linkingStrategy?: IdentityProviderLinkingStrategy
  name?: string
  source?: string
  tenantConfiguration?: { [key: string]: IdentityProviderTenantConfiguration }
  tenantId?: string
  type?: IdentityProviderType
}
type HYPRApplicationConfiguration = {
  relyingPartyApplicationId?: string
  relyingPartyURL?: string
  data?: { [key: string]: { [key: string]: unknown } }
  createRegistration?: boolean
}
type HYPRIdentityProvider = {
  relyingPartyApplicationId?: string
  relyingPartyURL?: string
  data?: { [key: string]: { [key: string]: unknown } }
  applicationConfiguration?: { [key: string]: HYPRApplicationConfiguration }
  attributeMappings?: { [key: string]: string }
  debug?: boolean
  id?: string
  insertInstant?: ZonedDateTime
  lambdaConfiguration?: ProviderLambdaConfiguration
  lastUpdateInstant?: ZonedDateTime
  linkingStrategy?: IdentityProviderLinkingStrategy
  name?: string
  source?: string
  tenantConfiguration?: { [key: string]: IdentityProviderTenantConfiguration }
  tenantId?: string
  type?: IdentityProviderType
}
type LinkedInApplicationConfiguration = {
  buttonText?: string
  client_id?: string
  client_secret?: string
  scope?: string
  data?: { [key: string]: { [key: string]: unknown } }
  createRegistration?: boolean
}
type LinkedInIdentityProvider = {
  buttonText?: string
  client_id?: string
  client_secret?: string
  scope?: string
  data?: { [key: string]: { [key: string]: unknown } }
  applicationConfiguration?: { [key: string]: LinkedInApplicationConfiguration }
  attributeMappings?: { [key: string]: string }
  debug?: boolean
  id?: string
  insertInstant?: ZonedDateTime
  lambdaConfiguration?: ProviderLambdaConfiguration
  lastUpdateInstant?: ZonedDateTime
  linkingStrategy?: IdentityProviderLinkingStrategy
  name?: string
  source?: string
  tenantConfiguration?: { [key: string]: IdentityProviderTenantConfiguration }
  tenantId?: string
  type?: IdentityProviderType
}
type NintendoApplicationConfiguration = {
  buttonText?: string
  client_id?: string
  client_secret?: string
  emailClaim?: string
  scope?: string
  uniqueIdClaim?: string
  usernameClaim?: string
  data?: { [key: string]: { [key: string]: unknown } }
  createRegistration?: boolean
}
type NintendoIdentityProvider = {
  buttonText?: string
  client_id?: string
  client_secret?: string
  emailClaim?: string
  scope?: string
  uniqueIdClaim?: string
  usernameClaim?: string
  data?: { [key: string]: { [key: string]: unknown } }
  applicationConfiguration?: { [key: string]: NintendoApplicationConfiguration }
  attributeMappings?: { [key: string]: string }
  debug?: boolean
  id?: string
  insertInstant?: ZonedDateTime
  lambdaConfiguration?: ProviderLambdaConfiguration
  lastUpdateInstant?: ZonedDateTime
  linkingStrategy?: IdentityProviderLinkingStrategy
  name?: string
  source?: string
  tenantConfiguration?: { [key: string]: IdentityProviderTenantConfiguration }
  tenantId?: string
  type?: IdentityProviderType
}
type OpenIdConnectApplicationConfiguration = {
  buttonImageURL?: string
  buttonText?: string
  oauth2?: IdentityProviderOauth2Configuration
  data?: { [key: string]: { [key: string]: unknown } }
  createRegistration?: boolean
}
type OpenIdConnectIdentityProvider = {
  domains?: any[]
  buttonImageURL?: string
  buttonText?: string
  oauth2?: IdentityProviderOauth2Configuration
  postRequest?: boolean
  data?: { [key: string]: { [key: string]: unknown } }
  applicationConfiguration?: { [key: string]: OpenIdConnectApplicationConfiguration }
  attributeMappings?: { [key: string]: string }
  debug?: boolean
  id?: string
  insertInstant?: ZonedDateTime
  lambdaConfiguration?: ProviderLambdaConfiguration
  lastUpdateInstant?: ZonedDateTime
  linkingStrategy?: IdentityProviderLinkingStrategy
  name?: string
  source?: string
  tenantConfiguration?: { [key: string]: IdentityProviderTenantConfiguration }
  tenantId?: string
  type?: IdentityProviderType
}
type SAMLv2AssertionDecryptionConfiguration = {
  keyTransportDecryptionKeyId?: string
  enabled?: boolean
}
type SAMLv2IdPInitiatedIdentityProvider = {
  issuer?: string
  assertionDecryptionConfiguration?: SAMLv2AssertionDecryptionConfiguration
  emailClaim?: string
  keyId?: string
  verificationKeyIds?: string[]
  uniqueIdClaim?: string
  useNameIdForEmail?: boolean
  usernameClaim?: string
}
type SAMLv2DestinationAssertionPolicy = 'Enabled' | 'Disabled' | 'AllowAlternates'
type SAMLv2DestinationAssertionConfiguration = {
  alternates?: string[]
  policy?: SAMLv2DestinationAssertionPolicy
}
type SAMLv2AssertionConfiguration = { destination?: SAMLv2DestinationAssertionConfiguration }
type SAMLv2IdpInitiatedConfiguration = { issuer?: string; enabled?: boolean }
type SAMLv2IdentityProvider = {
  domains?: any[]
  assertionConfiguration?: SAMLv2AssertionConfiguration
  buttonImageURL?: string
  buttonText?: string
  idpEndpoint?: string
  idpInitiatedConfiguration?: SAMLv2IdpInitiatedConfiguration
  issuer?: string
  loginHintConfiguration?: LoginHintConfiguration
  nameIdFormat?: string
  postRequest?: boolean
  requestSigningKeyId?: string
  signRequest?: boolean
  xmlSignatureC14nMethod?: CanonicalizationMethod
  assertionDecryptionConfiguration?: SAMLv2AssertionDecryptionConfiguration
  emailClaim?: string
  keyId?: string
  verificationKeyIds?: string[]
  uniqueIdClaim?: string
  useNameIdForEmail?: boolean
  usernameClaim?: string
}
type SonyPSNApplicationConfiguration = {
  buttonText?: string
  client_id?: string
  client_secret?: string
  scope?: string
  data?: { [key: string]: { [key: string]: unknown } }
  createRegistration?: boolean
}
type SonyPSNIdentityProvider = {
  buttonText?: string
  client_id?: string
  client_secret?: string
  scope?: string
  data?: { [key: string]: { [key: string]: unknown } }
  applicationConfiguration?: { [key: string]: SonyPSNApplicationConfiguration }
  attributeMappings?: { [key: string]: string }
  debug?: boolean
  id?: string
  insertInstant?: ZonedDateTime
  lambdaConfiguration?: ProviderLambdaConfiguration
  lastUpdateInstant?: ZonedDateTime
  linkingStrategy?: IdentityProviderLinkingStrategy
  name?: string
  source?: string
  tenantConfiguration?: { [key: string]: IdentityProviderTenantConfiguration }
  tenantId?: string
  type?: IdentityProviderType
}
type SteamAPIMode = 'Public' | 'Partner'
type SteamApplicationConfiguration = {
  apiMode?: SteamAPIMode
  buttonText?: string
  client_id?: string
  scope?: string
  webAPIKey?: string
  data?: { [key: string]: { [key: string]: unknown } }
  createRegistration?: boolean
}
type SteamIdentityProvider = {
  apiMode?: SteamAPIMode
  buttonText?: string
  client_id?: string
  scope?: string
  webAPIKey?: string
  data?: { [key: string]: { [key: string]: unknown } }
  applicationConfiguration?: { [key: string]: SteamApplicationConfiguration }
  attributeMappings?: { [key: string]: string }
  debug?: boolean
  id?: string
  insertInstant?: ZonedDateTime
  lambdaConfiguration?: ProviderLambdaConfiguration
  lastUpdateInstant?: ZonedDateTime
  linkingStrategy?: IdentityProviderLinkingStrategy
  name?: string
  source?: string
  tenantConfiguration?: { [key: string]: IdentityProviderTenantConfiguration }
  tenantId?: string
  type?: IdentityProviderType
}
type TwitchApplicationConfiguration = {
  buttonText?: string
  client_id?: string
  client_secret?: string
  scope?: string
  data?: { [key: string]: { [key: string]: unknown } }
  createRegistration?: boolean
}
type TwitchIdentityProvider = {
  buttonText?: string
  client_id?: string
  client_secret?: string
  scope?: string
  data?: { [key: string]: { [key: string]: unknown } }
  applicationConfiguration?: { [key: string]: TwitchApplicationConfiguration }
  attributeMappings?: { [key: string]: string }
  debug?: boolean
  id?: string
  insertInstant?: ZonedDateTime
  lambdaConfiguration?: ProviderLambdaConfiguration
  lastUpdateInstant?: ZonedDateTime
  linkingStrategy?: IdentityProviderLinkingStrategy
  name?: string
  source?: string
  tenantConfiguration?: { [key: string]: IdentityProviderTenantConfiguration }
  tenantId?: string
  type?: IdentityProviderType
}
type TwitterApplicationConfiguration = {
  buttonText?: string
  consumerKey?: string
  consumerSecret?: string
  data?: { [key: string]: { [key: string]: unknown } }
  createRegistration?: boolean
}
type TwitterIdentityProvider = {
  buttonText?: string
  consumerKey?: string
  consumerSecret?: string
  data?: { [key: string]: { [key: string]: unknown } }
  applicationConfiguration?: { [key: string]: TwitterApplicationConfiguration }
  attributeMappings?: { [key: string]: string }
  debug?: boolean
  id?: string
  insertInstant?: ZonedDateTime
  lambdaConfiguration?: ProviderLambdaConfiguration
  lastUpdateInstant?: ZonedDateTime
  linkingStrategy?: IdentityProviderLinkingStrategy
  name?: string
  source?: string
  tenantConfiguration?: { [key: string]: IdentityProviderTenantConfiguration }
  tenantId?: string
  type?: IdentityProviderType
}
type XboxApplicationConfiguration = {
  buttonText?: string
  client_id?: string
  client_secret?: string
  scope?: string
  data?: { [key: string]: { [key: string]: unknown } }
  createRegistration?: boolean
}
type XboxIdentityProvider = {
  buttonText?: string
  client_id?: string
  client_secret?: string
  scope?: string
  data?: { [key: string]: { [key: string]: unknown } }
  applicationConfiguration?: { [key: string]: XboxApplicationConfiguration }
  attributeMappings?: { [key: string]: string }
  debug?: boolean
  id?: string
  insertInstant?: ZonedDateTime
  lambdaConfiguration?: ProviderLambdaConfiguration
  lastUpdateInstant?: ZonedDateTime
  linkingStrategy?: IdentityProviderLinkingStrategy
  name?: string
  source?: string
  tenantConfiguration?: { [key: string]: IdentityProviderTenantConfiguration }
  tenantId?: string
  type?: IdentityProviderType
}
type IdentityProviderField =
  | AppleIdentityProvider
  | EpicGamesIdentityProvider
  | ExternalJWTIdentityProvider
  | FacebookIdentityProvider
  | GoogleIdentityProvider
  | HYPRIdentityProvider
  | LinkedInIdentityProvider
  | NintendoIdentityProvider
  | OpenIdConnectIdentityProvider
  | SAMLv2IdPInitiatedIdentityProvider
  | SAMLv2IdentityProvider
  | SonyPSNIdentityProvider
  | SteamIdentityProvider
  | TwitchIdentityProvider
  | TwitterIdentityProvider
  | XboxIdentityProvider
type IdentityProviderRequest = { identityProvider?: IdentityProviderField }
type IdentityProviderResponse = {
  identityProvider?: IdentityProviderField
  identityProviders?: IdentityProviderField[]
}
type IdentityProviderLink = {
  data?: { [key: string]: { [key: string]: unknown } }
  displayName?: string
  identityProviderId?: string
  identityProviderName?: string
  identityProviderType?: IdentityProviderType
  identityProviderUserId?: string
  insertInstant?: ZonedDateTime
  lastLoginInstant?: ZonedDateTime
  tenantId?: string
  token?: string
  userId?: string
}
type IdentityProviderLinkRequest = {
  identityProviderLink?: IdentityProviderLink
  pendingIdPLinkId?: string
  eventInfo?: EventInfo
}
type IdentityProviderLinkResponse = {
  identityProviderLink?: IdentityProviderLink
  identityProviderLinks?: IdentityProviderLink[]
}
type LocalDate = string
type ZoneId = string
type TOTPAlgorithm = 'HmacSHA1' | 'HmacSHA256' | 'HmacSHA512'
type AuthenticatorConfiguration = {
  algorithm?: TOTPAlgorithm
  codeLength?: number
  timeStep?: number
}
type TwoFactorMethod = {
  authenticator?: AuthenticatorConfiguration
  email?: string
  id?: string
  lastUsed?: boolean
  method?: string
  mobilePhone?: string
  name?: string
  secret?: string
}
type UserTwoFactorConfiguration = { methods?: TwoFactorMethod[]; recoveryCodes?: string[] }
type ContentStatus = 'ACTIVE' | 'PENDING' | 'REJECTED'
type UserRegistration = {
  data?: { [key: string]: { [key: string]: unknown } }
  preferredLanguages?: Locale[]
  tokens?: { [key: string]: string }
  applicationId?: string
  authenticationToken?: string
  cleanSpeakId?: string
  id?: string
  insertInstant?: ZonedDateTime
  lastLoginInstant?: ZonedDateTime
  lastUpdateInstant?: ZonedDateTime
  roles?: any[]
  timezone?: ZoneId
  username?: string
  usernameStatus?: ContentStatus
  verified?: boolean
  verifiedInstant?: ZonedDateTime
}
type IdentityType = { name?: string }
type IdentityVerifiedReason =
  | 'Skipped'
  | 'Trusted'
  | 'Unverifiable'
  | 'Implicit'
  | 'Pending'
  | 'Completed'
  | 'Disabled'
  | 'Administrative'
  | 'Import'
type UserIdentity = {
  displayValue?: string
  insertInstant?: ZonedDateTime
  lastLoginInstant?: ZonedDateTime
  lastUpdateInstant?: ZonedDateTime
  moderationStatus?: ContentStatus
  primary?: boolean
  type?: IdentityType
  value?: string
  verified?: boolean
  verifiedInstant?: ZonedDateTime
  verifiedReason?: IdentityVerifiedReason
}
type BreachedPasswordStatus =
  | 'None'
  | 'ExactMatch'
  | 'SubAddressMatch'
  | 'PasswordOnly'
  | 'CommonPassword'
type ChangePasswordReason = 'Administrative' | 'Breached' | 'Expired' | 'Validation'
type User = {
  preferredLanguages?: Locale[]
  active?: boolean
  birthDate?: LocalDate
  cleanSpeakId?: string
  data?: { [key: string]: { [key: string]: unknown } }
  email?: string
  expiry?: ZonedDateTime
  firstName?: string
  fullName?: string
  imageUrl?: string
  insertInstant?: ZonedDateTime
  lastName?: string
  legacyIdentifier?: string
  lastUpdateInstant?: ZonedDateTime
  middleName?: string
  mobilePhone?: string
  parentEmail?: string
  phoneNumber?: string
  tenantId?: string
  timezone?: ZoneId
  twoFactor?: UserTwoFactorConfiguration
  memberships?: GroupMember[]
  registrations?: UserRegistration[]
  identities?: UserIdentity[]
  breachedPasswordLastCheckedInstant?: ZonedDateTime
  breachedPasswordStatus?: BreachedPasswordStatus
  connectorId?: string
  encryptionScheme?: string
  factor?: number
  id?: string
  lastLoginInstant?: ZonedDateTime
  password?: string
  passwordChangeReason?: ChangePasswordReason
  passwordChangeRequired?: boolean
  passwordLastUpdateInstant?: ZonedDateTime
  salt?: string
  uniqueUsername?: string
  username?: string
  usernameStatus?: ContentStatus
  verified?: boolean
  verifiedInstant?: ZonedDateTime
}
type PendingIdPLink = {
  displayName?: string
  email?: string
  identityProviderId?: string
  identityProviderLinks?: IdentityProviderLink[]
  identityProviderName?: string
  identityProviderTenantConfiguration?: IdentityProviderTenantConfiguration
  identityProviderType?: IdentityProviderType
  identityProviderUserId?: string
  user?: User
  username?: string
}
type IdentityProviderPendingLinkResponse = {
  identityProviderTenantConfiguration?: IdentityProviderTenantConfiguration
  linkCount?: number
  pendingIdPLink?: PendingIdPLink
}
type DeviceInfo = {
  description?: string
  lastAccessedAddress?: string
  lastAccessedInstant?: ZonedDateTime
  name?: string
  type?: string
}
type MetaData = {
  data?: { [key: string]: { [key: string]: unknown } }
  device?: DeviceInfo
  resources?: string[]
  scopes?: any[]
}
type IdentityProviderLoginRequest = {
  connectionTestId?: string
  data?: { [key: string]: string }
  identityProviderId?: string
  noLink?: boolean
  encodedJWT?: string
  applicationId?: string
  botDetectionScore?: number
  ipAddress?: string
  metaData?: MetaData
  newDevice?: boolean
  noJWT?: boolean
}
type LoginPreventedResponse = {
  actionId?: string
  actionerUserId?: string
  expiry?: ZonedDateTime
  localizedName?: string
  localizedOption?: string
  localizedReason?: string
  name?: string
  option?: string
  reason?: string
  reasonCode?: string
}
type LoginResponse = {
  actions?: LoginPreventedResponse[]
  changePasswordId?: string
  changePasswordReason?: ChangePasswordReason
  configurableMethods?: string[]
  emailVerificationId?: string
  identityVerificationId?: string
  methods?: TwoFactorMethod[]
  pendingIdPLinkId?: string
  refreshToken?: string
  refreshTokenId?: string
  registrationVerificationId?: string
  state?: { [key: string]: { [key: string]: unknown } }
  threatsDetected?: any[]
  token?: string
  tokenExpirationInstant?: ZonedDateTime
  trustToken?: string
  twoFactorId?: string
  twoFactorTrustId?: string
  user?: User
}
type IdentityProviderDetails = {
  applicationIds?: string[]
  id?: string
  idpEndpoint?: string
  name?: string
  oauth2?: IdentityProviderOauth2Configuration
  tenantId?: string
  type?: IdentityProviderType
}
type LookupResponse = { identityProvider?: IdentityProviderDetails }
type IdentityProviderSearchCriteria = {
  applicationId?: string
  name?: string
  source?: string
  tenantId?: string
  type?: IdentityProviderType
  numberOfResults?: number
  orderBy?: string
  startRow?: number
}
type IdentityProviderSearchRequest = { search?: IdentityProviderSearchCriteria }
type IdentityProviderSearchResponse = {
  identityProviders?: IdentityProviderField[]
  total?: bigint
}
type IdentityProviderStartLoginRequest = {
  connectionTestId?: string
  data?: { [key: string]: string }
  identityProviderId?: string
  loginId?: string
  loginIdTypes?: string[]
  state?: { [key: string]: { [key: string]: unknown } }
  applicationId?: string
  botDetectionScore?: number
  ipAddress?: string
  metaData?: MetaData
  newDevice?: boolean
  noJWT?: boolean
}
type IdentityProviderStartLoginResponse = { code?: string }
type IdentityProviderLoginStep = { detail?: string; success?: boolean; title?: string }
type IdentityProviderConnectionTestResult = {
  email?: string
  identityProviderId?: string
  identityProviderUserId?: string
  startInstant?: ZonedDateTime
  steps?: IdentityProviderLoginStep[]
  success?: boolean
  username?: string
}
type IdentityProviderConnectionTestResponse = {
  connectionTestId?: string
  result?: IdentityProviderConnectionTestResult
}
type IdentityProviderConnectionTestRequest = { identityProviderId?: string; tenantId?: string }
type VerifyRequest = { loginId?: string; loginIdType?: string; eventInfo?: EventInfo }
type VerifyCompleteRequest = {
  oneTimeCode?: string
  verificationId?: string
  eventInfo?: EventInfo
}
type VerifyCompleteResponse = { state?: { [key: string]: { [key: string]: unknown } } }
type VerifySendRequest = { verificationId?: string }
type ExistingUserStrategy = 'mustExist' | 'mustNotExist'
type VerifyStartRequest = {
  applicationId?: string
  existingUserStrategy?: ExistingUserStrategy
  loginId?: string
  loginIdType?: string
  state?: { [key: string]: { [key: string]: unknown } }
  verificationStrategy?: VerificationStrategy
}
type VerifyStartResponse = { oneTimeCode?: string; verificationId?: string }
type KafkaConfiguration = {
  defaultTopic?: string
  producer?: { [key: string]: string }
  enabled?: boolean
}
type Integrations = { cleanspeak?: CleanSpeakConfiguration; kafka?: KafkaConfiguration }
type IntegrationRequest = { integrations?: Integrations }
type IntegrationResponse = { integrations?: Integrations }
type IPAccessControlEntryAction = 'Allow' | 'Block'
type IPAccessControlEntry = {
  action?: IPAccessControlEntryAction
  endIPAddress?: string
  startIPAddress?: string
}
type IPAccessControlList = {
  data?: { [key: string]: { [key: string]: unknown } }
  entries?: IPAccessControlEntry[]
  id?: string
  insertInstant?: ZonedDateTime
  lastUpdateInstant?: ZonedDateTime
  name?: string
}
type IPAccessControlListRequest = { ipAccessControlList?: IPAccessControlList }
type IPAccessControlListResponse = {
  ipAccessControlList?: IPAccessControlList
  ipAccessControlLists?: IPAccessControlList[]
}
type IPAccessControlListSearchCriteria = {
  name?: string
  numberOfResults?: number
  orderBy?: string
  startRow?: number
}
type IPAccessControlListSearchRequest = { search?: IPAccessControlListSearchCriteria }
type IPAccessControlListSearchResponse = {
  ipAccessControlLists?: IPAccessControlList[]
  total?: bigint
}
type IssueResponse = { refreshToken?: string; token?: string }
type PublicKeyResponse = { publicKey?: string; publicKeys?: { [key: string]: string } }
type RefreshRequest = {
  refreshToken?: string
  timeToLiveInSeconds?: number
  token?: string
  eventInfo?: EventInfo
}
type JWTRefreshResponse = { refreshToken?: string; refreshTokenId?: string; token?: string }
type RefreshToken = {
  applicationId?: string
  cimdClientRegistrationId?: string
  data?: { [key: string]: { [key: string]: unknown } }
  id?: string
  insertInstant?: ZonedDateTime
  metaData?: MetaData
  startInstant?: ZonedDateTime
  tenantId?: string
  token?: string
  userId?: string
}
type RefreshTokenResponse = { refreshToken?: RefreshToken; refreshTokens?: RefreshToken[] }
type RefreshTokenRevokeRequest = {
  applicationId?: string
  token?: string
  userId?: string
  eventInfo?: EventInfo
}
type JWT = {
  aud?: { [key: string]: unknown }
  exp?: ZonedDateTime
  iat?: ZonedDateTime
  iss?: string
  nbf?: ZonedDateTime
  otherClaims?: { [key: string]: { [key: string]: unknown } }
  sub?: string
  jti?: string
}
type ValidateResponse = { jwt?: JWT }
type JWTVendRequest = {
  claims?: { [key: string]: { [key: string]: unknown } }
  keyId?: string
  timeToLiveInSeconds?: number
}
type JWTVendResponse = { token?: string }
type KeyAlgorithm =
  | 'ES256'
  | 'ES384'
  | 'ES512'
  | 'HS256'
  | 'HS384'
  | 'HS512'
  | 'RS256'
  | 'RS384'
  | 'RS512'
  | 'Ed25519'
  | 'None'
type CertificateInformation = {
  issuer?: string
  md5Fingerprint?: string
  serialNumber?: string
  sha1Fingerprint?: string
  sha1Thumbprint?: string
  sha256Fingerprint?: string
  sha256Thumbprint?: string
  subject?: string
  validFrom?: ZonedDateTime
  validTo?: ZonedDateTime
}
type Key = {
  algorithm?: KeyAlgorithm
  certificate?: string
  certificateInformation?: CertificateInformation
  expirationInstant?: ZonedDateTime
  hasPrivateKey?: boolean
  id?: string
  insertInstant?: ZonedDateTime
  issuer?: string
  kid?: string
  lastUpdateInstant?: ZonedDateTime
  length?: number
  name?: string
  privateKey?: string
  publicKey?: string
  secret?: string
  type?: KeyType
}
type KeyResponse = { key?: Key; keys?: Key[] }
type KeyRequest = { key?: Key }
type KeySearchCriteria = {
  algorithm?: KeyAlgorithm
  name?: string
  type?: KeyType
  numberOfResults?: number
  orderBy?: string
  startRow?: number
}
type KeySearchRequest = { search?: KeySearchCriteria }
type KeySearchResponse = { keys?: Key[]; total?: bigint }
type LambdaEngineType = 'GraalJS' | 'Nashorn'
type LambdaType =
  | 'JWTPopulate'
  | 'OpenIDReconcile'
  | 'SAMLv2Reconcile'
  | 'SAMLv2Populate'
  | 'AppleReconcile'
  | 'ExternalJWTReconcile'
  | 'FacebookReconcile'
  | 'GoogleReconcile'
  | 'HYPRReconcile'
  | 'TwitterReconcile'
  | 'LDAPConnectorReconcile'
  | 'LinkedInReconcile'
  | 'EpicGamesReconcile'
  | 'NintendoReconcile'
  | 'SonyPSNReconcile'
  | 'SteamReconcile'
  | 'TwitchReconcile'
  | 'XboxReconcile'
  | 'ClientCredentialsJWTPopulate'
  | 'SCIMServerGroupRequestConverter'
  | 'SCIMServerGroupResponseConverter'
  | 'SCIMServerUserRequestConverter'
  | 'SCIMServerUserResponseConverter'
  | 'SelfServiceRegistrationValidation'
  | 'UserInfoPopulate'
  | 'LoginValidation'
  | 'MFARequirement'
  | 'TokenExchangePolicy'
  | 'TokenExchangePopulate'
  | 'CimdClientRegistration'
type Lambda = {
  body?: string
  debug?: boolean
  engineType?: LambdaEngineType
  id?: string
  insertInstant?: ZonedDateTime
  lastUpdateInstant?: ZonedDateTime
  name?: string
  type?: LambdaType
}
type LambdaRequest = { lambda?: Lambda }
type LambdaResponse = { lambda?: Lambda; lambdas?: Lambda[] }
type LambdaSearchCriteria = {
  body?: string
  name?: string
  type?: LambdaType
  numberOfResults?: number
  orderBy?: string
  startRow?: number
}
type LambdaSearchRequest = { search?: LambdaSearchCriteria }
type LambdaSearchResponse = { lambdas?: Lambda[]; total?: bigint }
type LoginRequest = {
  loginId?: string
  loginIdTypes?: string[]
  oneTimePassword?: string
  password?: string
  twoFactorTrustId?: string
  applicationId?: string
  botDetectionScore?: number
  ipAddress?: string
  metaData?: MetaData
  newDevice?: boolean
  noJWT?: boolean
}
type LoginPingRequest = {
  userId?: string
  applicationId?: string
  botDetectionScore?: number
  ipAddress?: string
  metaData?: MetaData
  newDevice?: boolean
  noJWT?: boolean
}
type LogoutRequest = { global?: boolean; refreshToken?: string; eventInfo?: EventInfo }
type MessageType = 'SMS' | 'Voice'
type MessageTemplate = {
  data?: { [key: string]: { [key: string]: unknown } }
  id?: string
  insertInstant?: ZonedDateTime
  lastUpdateInstant?: ZonedDateTime
  name?: string
  type?: MessageType
}
type MessageTemplateRequest = { messageTemplate?: MessageTemplate }
type MessageTemplateResponse = {
  messageTemplate?: MessageTemplate
  messageTemplates?: MessageTemplate[]
}
type PreviewMessageTemplateRequest = { locale?: Locale; messageTemplate?: MessageTemplate }
type SMSMessage = { code?: string; phoneNumber?: string; textMessage?: string; userId?: string }
type PreviewMessageTemplateResponse = {
  errors?: Errors
  message?: SMSMessage
  previewMessage?: string
}
type MessengerType = 'Generic' | 'Kafka' | 'Twilio'
type BaseMessengerConfiguration = {
  data?: { [key: string]: { [key: string]: unknown } }
  debug?: boolean
  id?: string
  insertInstant?: ZonedDateTime
  lastUpdateInstant?: ZonedDateTime
  messageTypes?: any[]
  name?: string
  transport?: string
  type?: MessengerType
}
type MessengerRequest = { messenger?: BaseMessengerConfiguration }
type MessengerResponse = {
  messenger?: BaseMessengerConfiguration
  messengers?: BaseMessengerConfiguration[]
}
type PasswordlessLoginRequest = {
  code?: string
  oneTimeCode?: string
  twoFactorTrustId?: string
  applicationId?: string
  botDetectionScore?: number
  ipAddress?: string
  metaData?: MetaData
  newDevice?: boolean
  noJWT?: boolean
}
type PasswordlessSendRequest = {
  applicationId?: string
  code?: string
  loginId?: string
  state?: { [key: string]: { [key: string]: unknown } }
}
type PasswordlessStartRequest = {
  applicationId?: string
  loginId?: string
  loginIdTypes?: string[]
  loginStrategy?: PasswordlessStrategy
  state?: { [key: string]: { [key: string]: unknown } }
}
type PasswordlessStartResponse = { code?: string; oneTimeCode?: string }
type ReactorRequest = { license?: string; licenseId?: string }
type ReactorFeatureStatus = 'ACTIVE' | 'DISCONNECTED' | 'PENDING' | 'DISABLED' | 'UNKNOWN'
type ReactorStatus = {
  advancedIdentityProviders?: ReactorFeatureStatus
  advancedLambdas?: ReactorFeatureStatus
  advancedMultiFactorAuthentication?: ReactorFeatureStatus
  advancedOAuthScopes?: ReactorFeatureStatus
  advancedOAuthScopesCustomScopes?: ReactorFeatureStatus
  advancedOAuthScopesThirdPartyApplications?: ReactorFeatureStatus
  advancedRegistration?: ReactorFeatureStatus
  applicationMultiFactorAuthentication?: ReactorFeatureStatus
  applicationThemes?: ReactorFeatureStatus
  breachedPasswordDetection?: ReactorFeatureStatus
  cimd?: ReactorFeatureStatus
  clientRiskConfiguration?: ReactorFeatureStatus
  connectors?: ReactorFeatureStatus
  dPoP?: ReactorFeatureStatus
  entityManagement?: ReactorFeatureStatus
  expiration?: LocalDate
  imfaWebhooks?: ReactorFeatureStatus
  intelligentMFA?: ReactorFeatureStatus
  ipGeoLocation?: ReactorFeatureStatus
  ipReputation?: ReactorFeatureStatus
  legacyAdapter?: ReactorFeatureStatus
  licenseAttributes?: { [key: string]: string }
  licensed?: boolean
  multiFactorLambdas?: ReactorFeatureStatus
  scimServer?: ReactorFeatureStatus
  tenantManagerApplication?: ReactorFeatureStatus
  threatDetection?: ReactorFeatureStatus
  tokenExchange?: ReactorFeatureStatus
  universalApplication?: ReactorFeatureStatus
  userAgentReputation?: ReactorFeatureStatus
  webAuthn?: ReactorFeatureStatus
  webAuthnPlatformAuthenticators?: ReactorFeatureStatus
  webAuthnRoamingAuthenticators?: ReactorFeatureStatus
}
type ReactorResponse = { status?: ReactorStatus }
type BreachedPasswordTenantMetric = {
  actionRequired?: number
  matchedCommonPasswordCount?: number
  matchedExactCount?: number
  matchedPasswordCount?: number
  matchedSubAddressCount?: number
  passwordsCheckedCount?: number
}
type MFATenantMetric = {
  challengeCount?: bigint
  failedAttemptCount?: bigint
  successCount?: bigint
}
type ReactorMetrics = {
  breachedPasswordMetrics?: { [key: string]: BreachedPasswordTenantMetric }
  mfaMetrics?: { [key: string]: MFATenantMetric }
}
type ReactorMetricsResponse = { metrics?: ReactorMetrics }
type Count = { count?: number; interval?: number }
type DailyActiveUserReportResponse = { dailyActiveUsers?: Count[]; total?: bigint }
type LoginReportResponse = { hourlyCounts?: Count[]; total?: bigint }
type MonthlyActiveUserReportResponse = { monthlyActiveUsers?: Count[]; total?: bigint }
type RegistrationReportResponse = { hourlyCounts?: Count[]; total?: bigint }
type Totals = { logins?: bigint; registrations?: bigint; totalRegistrations?: bigint }
type TotalsReportResponse = {
  applicationTotals?: { [key: string]: Totals }
  globalRegistrations?: bigint
  totalGlobalRegistrations?: bigint
}
type StatusResponse = { [key: string]: unknown }
type DeleteConfiguration = { numberOfDaysToRetain?: number; enabled?: boolean }
type AuditLogConfiguration = { delete?: DeleteConfiguration }
type HTTPMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'HEAD' | 'OPTIONS' | 'PATCH'
type CORSConfiguration = {
  allowCredentials?: boolean
  allowedHeaders?: string[]
  allowedMethods?: HTTPMethod[]
  allowedOrigins?: string[]
  debug?: boolean
  exposedHeaders?: string[]
  preflightMaxAgeInSeconds?: number
  enabled?: boolean
}
type EventLogConfiguration = { numberToRetain?: number }
type LoginRecordConfiguration = { delete?: DeleteConfiguration }
type TokenExchangeAuditLogConfiguration = { numberOfDaysToRetain?: number }
type SystemTrustedProxyConfigurationPolicy = 'All' | 'OnlyConfigured'
type SystemTrustedProxyConfiguration = {
  trustPolicy?: SystemTrustedProxyConfigurationPolicy
  trusted?: string[]
}
type UIConfiguration = { headerColor?: string; logoURL?: string; menuFontColor?: string }
type UsageDataConfiguration = { numberOfDaysToRetain?: number; enabled?: boolean }
type WebhookEventLogConfiguration = { delete?: DeleteConfiguration; enabled?: boolean }
type SystemConfiguration = {
  auditLogConfiguration?: AuditLogConfiguration
  corsConfiguration?: CORSConfiguration
  data?: { [key: string]: { [key: string]: unknown } }
  eventLogConfiguration?: EventLogConfiguration
  insertInstant?: ZonedDateTime
  lastUpdateInstant?: ZonedDateTime
  loginRecordConfiguration?: LoginRecordConfiguration
  reportTimezone?: ZoneId
  tokenExchangeAuditLogConfiguration?: TokenExchangeAuditLogConfiguration
  trustedProxyConfiguration?: SystemTrustedProxyConfiguration
  uiConfiguration?: UIConfiguration
  usageDataConfiguration?: UsageDataConfiguration
  webhookEventLogConfiguration?: WebhookEventLogConfiguration
}
type SystemConfigurationRequest = { systemConfiguration?: SystemConfiguration }
type SystemConfigurationResponse = { systemConfiguration?: SystemConfiguration }
type AuditLog = {
  data?: { [key: string]: { [key: string]: unknown } }
  id?: bigint
  insertInstant?: ZonedDateTime
  insertUser?: string
  message?: string
  newValue?: { [key: string]: unknown }
  oldValue?: { [key: string]: unknown }
  reason?: string
  tenantId?: string
}
type AuditLogRequest = { auditLog?: AuditLog; eventInfo?: EventInfo }
type AuditLogResponse = { auditLog?: AuditLog }
type AuditLogSearchCriteria = {
  end?: ZonedDateTime
  message?: string
  newValue?: string
  oldValue?: string
  reason?: string
  start?: ZonedDateTime
  tenantId?: string
  user?: string
  numberOfResults?: number
  orderBy?: string
  startRow?: number
}
type AuditLogSearchRequest = { search?: AuditLogSearchCriteria }
type AuditLogSearchResponse = { auditLogs?: AuditLog[]; total?: bigint }
type EventLogType = 'Information' | 'Debug' | 'Error'
type EventLogSearchCriteria = {
  end?: ZonedDateTime
  message?: string
  start?: ZonedDateTime
  type?: EventLogType
  numberOfResults?: number
  orderBy?: string
  startRow?: number
}
type EventLogSearchRequest = { search?: EventLogSearchCriteria }
type EventLog = {
  id?: bigint
  insertInstant?: ZonedDateTime
  message?: string
  type?: EventLogType
}
type EventLogSearchResponse = { eventLogs?: EventLog[]; total?: bigint }
type EventLogResponse = { eventLog?: EventLog }
type LoginRecordSearchCriteria = {
  applicationId?: string
  end?: ZonedDateTime
  start?: ZonedDateTime
  userId?: string
  numberOfResults?: number
  orderBy?: string
  startRow?: number
}
type LoginRecordSearchRequest = { retrieveTotal?: boolean; search?: LoginRecordSearchCriteria }
type DisplayableRawLogin = {
  applicationName?: string
  location?: Location
  loginId?: string
  loginIdType?: IdentityType
  applicationId?: string
  instant?: ZonedDateTime
  ipAddress?: string
  userId?: string
}
type LoginRecordSearchResponse = { logins?: DisplayableRawLogin[]; total?: bigint }
type ReindexRequest = { index?: string }
type VersionResponse = { version?: string }
type WebhookCallResponse = { exception?: string; statusCode?: number; url?: string }
type WebhookAttemptResult = 'Success' | 'Failure' | 'Unknown'
type WebhookAttemptLog = {
  data?: { [key: string]: { [key: string]: unknown } }
  endInstant?: ZonedDateTime
  id?: string
  startInstant?: ZonedDateTime
  webhookCallResponse?: WebhookCallResponse
  webhookEventLogId?: string
  webhookId?: string
  attemptResult?: WebhookAttemptResult
}
type WebhookAttemptLogResponse = { webhookAttemptLog?: WebhookAttemptLog }
type WebhookEventResult = 'Failed' | 'Running' | 'Succeeded'
type EventType =
  | 'JWTPublicKeyUpdate'
  | 'JWTRefreshTokenRevoke'
  | 'JWTRefresh'
  | 'AuditLogCreate'
  | 'EventLogCreate'
  | 'KickstartSuccess'
  | 'GroupCreate'
  | 'GroupCreateComplete'
  | 'GroupDelete'
  | 'GroupDeleteComplete'
  | 'GroupMemberAdd'
  | 'GroupMemberAddComplete'
  | 'GroupMemberRemove'
  | 'GroupMemberRemoveComplete'
  | 'GroupMemberUpdate'
  | 'GroupMemberUpdateComplete'
  | 'GroupUpdate'
  | 'GroupUpdateComplete'
  | 'UserAction'
  | 'UserBulkCreate'
  | 'UserCreate'
  | 'UserCreateComplete'
  | 'UserDeactivate'
  | 'UserDelete'
  | 'UserDeleteComplete'
  | 'UserEmailUpdate'
  | 'UserEmailVerified'
  | 'UserIdentityProviderLink'
  | 'UserIdentityProviderUnlink'
  | 'UserLoginIdDuplicateOnCreate'
  | 'UserLoginIdDuplicateOnUpdate'
  | 'UserLoginFailed'
  | 'UserLoginNewDevice'
  | 'UserLoginSuccess'
  | 'UserLoginSuspicious'
  | 'UserTwoFactorChallenge'
  | 'UserPasswordBreach'
  | 'UserPasswordResetSend'
  | 'UserPasswordResetStart'
  | 'UserPasswordResetSuccess'
  | 'UserPasswordUpdate'
  | 'UserReactivate'
  | 'UserRegistrationCreate'
  | 'UserRegistrationCreateComplete'
  | 'UserRegistrationDelete'
  | 'UserRegistrationDeleteComplete'
  | 'UserRegistrationUpdate'
  | 'UserRegistrationUpdateComplete'
  | 'UserRegistrationVerified'
  | 'UserTwoFactorMethodAdd'
  | 'UserTwoFactorMethodRemove'
  | 'UserUpdate'
  | 'UserUpdateComplete'
  | 'Test'
  | 'UserIdentityVerified'
  | 'UserIdentityUpdate'
  | 'UserTwoFactorFailedAttempt'
  | 'UserTwoFactorSuccess'
  | 'EntityCreate'
  | 'EntityCreateComplete'
  | 'EntityDelete'
  | 'EntityDeleteComplete'
  | 'EntityUpdate'
  | 'EntityUpdateComplete'
  | 'TokenExchange'
  | 'TokenExchangeComplete'
  | 'CimdRegistrationSuccess'
  | 'CimdRegistrationFailed'
type WebhookEventLogSearchCriteria = {
  end?: ZonedDateTime
  event?: string
  eventResult?: WebhookEventResult
  eventType?: EventType
  start?: ZonedDateTime
  numberOfResults?: number
  orderBy?: string
  startRow?: number
}
type WebhookEventLogSearchRequest = { search?: WebhookEventLogSearchCriteria }
type BaseEvent = {
  createInstant?: ZonedDateTime
  id?: string
  info?: EventInfo
  tenantId?: string
  type?: EventType
}
type EventRequest = { event?: BaseEvent }
type WebhookEventLog = {
  attempts?: WebhookAttemptLog[]
  data?: { [key: string]: { [key: string]: unknown } }
  event?: EventRequest
  eventResult?: WebhookEventResult
  eventType?: EventType
  id?: string
  insertInstant?: ZonedDateTime
  lastAttemptInstant?: ZonedDateTime
  lastUpdateInstant?: ZonedDateTime
  linkedObjectId?: string
  sequence?: bigint
  failedAttempts?: number
  successfulAttempts?: number
}
type WebhookEventLogSearchResponse = { total?: bigint; webhookEventLogs?: WebhookEventLog[] }
type WebhookEventLogResponse = { webhookEventLog?: WebhookEventLog }
type TenantAccessControlConfiguration = { uiIPAccessControlListId?: string }
type CaptchaMethod = 'GoogleRecaptchaV2' | 'GoogleRecaptchaV3' | 'HCaptcha' | 'HCaptchaEnterprise'
type TenantCaptchaConfiguration = {
  captchaMethod?: CaptchaMethod
  secretKey?: string
  siteKey?: string
  threshold?: number
  enabled?: boolean
}
type ClientRiskConfiguration = {
  blocklistedIp?: boolean
  botDetected?: boolean
  dormantAccount?: boolean
  dormantPassword?: boolean
  impossibleTravel?: boolean
  recentIdentityChange?: boolean
  recentPasswordChange?: boolean
  suspiciousUserAgent?: boolean
  unrecognizedDevice?: boolean
  untrustedDevice?: boolean
  enabled?: boolean
}
type ConnectorPolicy = {
  connectorId?: string
  data?: { [key: string]: { [key: string]: unknown } }
  domains?: any[]
  migrate?: boolean
}
type EmailHeader = { name?: string; value?: string }
type EmailSecurityType = 'NONE' | 'SSL' | 'TLS'
type EmailUnverifiedOptions = { allowEmailChangeWhenGated?: boolean; behavior?: UnverifiedBehavior }
type EmailConfiguration = {
  additionalHeaders?: EmailHeader[]
  adminTwoFactorMethodRemoveEmailTemplateId?: string
  debug?: boolean
  defaultFromEmail?: string
  defaultFromName?: string
  emailUpdateEmailTemplateId?: string
  emailVerifiedEmailTemplateId?: string
  forgotPasswordEmailTemplateId?: string
  host?: string
  implicitEmailVerificationAllowed?: boolean
  loginIdInUseOnCreateEmailTemplateId?: string
  loginIdInUseOnUpdateEmailTemplateId?: string
  loginNewDeviceEmailTemplateId?: string
  loginSuspiciousEmailTemplateId?: string
  password?: string
  passwordResetSuccessEmailTemplateId?: string
  passwordUpdateEmailTemplateId?: string
  passwordlessEmailTemplateId?: string
  port?: number
  properties?: string
  security?: EmailSecurityType
  setPasswordEmailTemplateId?: string
  twoFactorMethodAddEmailTemplateId?: string
  twoFactorMethodRemoveEmailTemplateId?: string
  unverified?: EmailUnverifiedOptions
  username?: string
  verificationEmailTemplateId?: string
  verificationStrategy?: VerificationStrategy
  verifyEmail?: boolean
  verifyEmailWhenChanged?: boolean
}
type TransactionType = 'None' | 'Any' | 'SimpleMajority' | 'SuperMajority' | 'AbsoluteMajority'
type EventConfigurationData = { transactionType?: TransactionType; enabled?: boolean }
type EventConfiguration = { events?: { [key: string]: EventConfigurationData } }
type SecureGeneratorType = 'randomDigits' | 'randomBytes' | 'randomAlpha' | 'randomAlphaNumeric'
type SecureGeneratorConfiguration = { length?: number; type?: SecureGeneratorType }
type ExternalIdentifierConfiguration = {
  authorizationGrantIdTimeToLiveInSeconds?: number
  changePasswordIdGenerator?: SecureGeneratorConfiguration
  changePasswordIdTimeToLiveInSeconds?: number
  deviceCodeTimeToLiveInSeconds?: number
  deviceUserCodeIdGenerator?: SecureGeneratorConfiguration
  emailVerificationIdGenerator?: SecureGeneratorConfiguration
  emailVerificationIdTimeToLiveInSeconds?: number
  emailVerificationOneTimeCodeGenerator?: SecureGeneratorConfiguration
  externalAuthenticationIdTimeToLiveInSeconds?: number
  identityProviderConnectionTestTimeToLiveInSeconds?: number
  loginIntentTimeToLiveInSeconds?: number
  oneTimePasswordTimeToLiveInSeconds?: number
  passwordlessLoginGenerator?: SecureGeneratorConfiguration
  passwordlessLoginOneTimeCodeGenerator?: SecureGeneratorConfiguration
  passwordlessLoginTimeToLiveInSeconds?: number
  pendingAccountLinkTimeToLiveInSeconds?: number
  phoneVerificationIdGenerator?: SecureGeneratorConfiguration
  phoneVerificationIdTimeToLiveInSeconds?: number
  phoneVerificationOneTimeCodeGenerator?: SecureGeneratorConfiguration
  registrationVerificationIdGenerator?: SecureGeneratorConfiguration
  registrationVerificationIdTimeToLiveInSeconds?: number
  registrationVerificationOneTimeCodeGenerator?: SecureGeneratorConfiguration
  rememberOAuthScopeConsentChoiceTimeToLiveInSeconds?: number
  samlv2AuthNRequestIdTimeToLiveInSeconds?: number
  setupPasswordIdGenerator?: SecureGeneratorConfiguration
  setupPasswordIdTimeToLiveInSeconds?: number
  trustTokenTimeToLiveInSeconds?: number
  twoFactorIdTimeToLiveInSeconds?: number
  twoFactorOneTimeCodeIdGenerator?: SecureGeneratorConfiguration
  twoFactorOneTimeCodeIdTimeToLiveInSeconds?: number
  twoFactorTrustIdTimeToLiveInSeconds?: number
  webAuthnAuthenticationChallengeTimeToLiveInSeconds?: number
  webAuthnRegistrationChallengeTimeToLiveInSeconds?: number
}
type FailedAuthenticationActionCancelPolicy = { onPasswordReset?: boolean }
type ExpiryUnit = 'MINUTES' | 'HOURS' | 'DAYS' | 'WEEKS' | 'MONTHS' | 'YEARS'
type FailedAuthenticationConfiguration = {
  actionCancelPolicy?: FailedAuthenticationActionCancelPolicy
  actionDuration?: bigint
  actionDurationUnit?: ExpiryUnit
  emailUser?: boolean
  resetCountInSeconds?: number
  tooManyAttempts?: number
  userActionId?: string
}
type FamilyConfiguration = {
  allowChildRegistrations?: boolean
  confirmChildEmailTemplateId?: string
  deleteOrphanedAccounts?: boolean
  deleteOrphanedAccountsDays?: number
  familyRequestEmailTemplateId?: string
  maximumChildAge?: number
  minimumOwnerAge?: number
  parentEmailRequired?: boolean
  parentRegistrationEmailTemplateId?: string
  enabled?: boolean
}
type TenantFormConfiguration = { adminUserFormId?: string }
type TenantLambdaConfiguration = {
  loginValidationId?: string
  multiFactorRequirementId?: string
  scimEnterpriseUserRequestConverterId?: string
  scimEnterpriseUserResponseConverterId?: string
  scimGroupRequestConverterId?: string
  scimGroupResponseConverterId?: string
  scimUserRequestConverterId?: string
  scimUserResponseConverterId?: string
}
type TenantLoginConfiguration = { requireAuthentication?: boolean }
type MaximumPasswordAge = { days?: number; enabled?: boolean }
type MinimumPasswordAge = { seconds?: number; enabled?: boolean }
type MultiFactorAuthenticatorMethod = {
  algorithm?: TOTPAlgorithm
  codeLength?: number
  timeStep?: number
  enabled?: boolean
}
type MultiFactorEmailMethod = { templateId?: string; enabled?: boolean }
type MultiFactorSMSMethod = { messengerId?: string; templateId?: string; enabled?: boolean }
type MultiFactorVoiceMethod = { messengerId?: string; templateId?: string; enabled?: boolean }
type TenantMultiFactorConfiguration = {
  authenticator?: MultiFactorAuthenticatorMethod
  debug?: boolean
  email?: MultiFactorEmailMethod
  loginPolicy?: MultiFactorLoginPolicy
  sms?: MultiFactorSMSMethod
  voice?: MultiFactorVoiceMethod
}
type TenantOAuth2Configuration = { clientCredentialsAccessTokenPopulateLambdaId?: string }
type PasswordEncryptionConfiguration = {
  encryptionScheme?: string
  encryptionSchemeFactor?: number
  modifyEncryptionSchemeOnLogin?: boolean
}
type BreachMatchMode = 'Low' | 'Medium' | 'High'
type BreachAction = 'Off' | 'RecordOnly' | 'NotifyUser' | 'RequireChange'
type PasswordBreachDetection = {
  matchMode?: BreachMatchMode
  notifyUserEmailTemplateId?: string
  onLogin?: BreachAction
  enabled?: boolean
}
type RememberPreviousPasswords = { count?: number; enabled?: boolean }
type PasswordValidationRules = {
  breachDetection?: PasswordBreachDetection
  disallowUserLoginId?: boolean
  maxLength?: number
  minLength?: number
  rememberPreviousPasswords?: RememberPreviousPasswords
  requireMixedCase?: boolean
  requireNonAlpha?: boolean
  requireNumber?: boolean
  validateOnLogin?: boolean
}
type PhoneUnverifiedOptions = {
  allowPhoneNumberChangeWhenGated?: boolean
  behavior?: UnverifiedBehavior
}
type TenantPhoneConfiguration = {
  adminTwoFactorMethodRemoveTemplateId?: string
  forgotPasswordTemplateId?: string
  identityUpdateTemplateId?: string
  implicitPhoneVerificationAllowed?: boolean
  loginIdInUseOnCreateTemplateId?: string
  loginIdInUseOnUpdateTemplateId?: string
  loginNewDeviceTemplateId?: string
  loginSuspiciousTemplateId?: string
  messengerId?: string
  passwordResetSuccessTemplateId?: string
  passwordUpdateTemplateId?: string
  passwordlessTemplateId?: string
  setPasswordTemplateId?: string
  twoFactorMethodAddTemplateId?: string
  twoFactorMethodRemoveTemplateId?: string
  unverified?: PhoneUnverifiedOptions
  verificationCompleteTemplateId?: string
  verificationStrategy?: VerificationStrategy
  verificationTemplateId?: string
  verifyPhoneNumber?: boolean
}
type RateLimitedRequestConfiguration = {
  limit?: number
  timePeriodInSeconds?: number
  enabled?: boolean
}
type TenantRateLimitConfiguration = {
  cimdClientRegistration?: RateLimitedRequestConfiguration
  failedLogin?: RateLimitedRequestConfiguration
  forgotPassword?: RateLimitedRequestConfiguration
  passwordlessLogin?: RateLimitedRequestConfiguration
  sendEmailVerification?: RateLimitedRequestConfiguration
  sendPasswordless?: RateLimitedRequestConfiguration
  sendPasswordlessPhone?: RateLimitedRequestConfiguration
  sendPhoneVerification?: RateLimitedRequestConfiguration
  sendRegistrationVerification?: RateLimitedRequestConfiguration
  sendTwoFactor?: RateLimitedRequestConfiguration
}
type TenantRegistrationConfiguration = { blockedDomains?: any[] }
type TenantSCIMServerConfiguration = {
  clientEntityTypeId?: string
  schemas?: { [key: string]: { [key: string]: unknown } }
  serverEntityTypeId?: string
  enabled?: boolean
}
type TenantSSOConfiguration = {
  allowAccessTokenBootstrap?: boolean
  deviceTrustTimeToLiveInSeconds?: number
}
type TokenExchangePolicyEngine = 'ENTITY' | 'LAMBDA'
type TenantTokenExchangeConfiguration = {
  allowedIssuers?: string[]
  debug?: boolean
  maxClaimDepth?: number
  policyEngine?: TokenExchangePolicyEngine
  policyEngineLambdaId?: string
  populateLambdaId?: string
  enabled?: boolean
}
type TenantUserDeletePolicy = { unverified?: TimeBasedDeletePolicy }
type UniqueUsernameStrategy = 'Always' | 'OnCollision'
type UniqueUsernameConfiguration = {
  numberOfDigits?: number
  separator?: string
  strategy?: UniqueUsernameStrategy
  enabled?: boolean
}
type TenantUsernameConfiguration = { unique?: UniqueUsernameConfiguration }
type AuthenticatorAttachmentPreference = 'any' | 'platform' | 'crossPlatform'
type UserVerificationRequirement = 'required' | 'preferred' | 'discouraged'
type TenantWebAuthnWorkflowConfiguration = {
  authenticatorAttachmentPreference?: AuthenticatorAttachmentPreference
  userVerificationRequirement?: UserVerificationRequirement
  enabled?: boolean
}
type TenantWebAuthnConfiguration = {
  allowedOrigins?: string[]
  bootstrapWorkflow?: TenantWebAuthnWorkflowConfiguration
  debug?: boolean
  reauthenticationWorkflow?: TenantWebAuthnWorkflowConfiguration
  relyingPartyId?: string
  relyingPartyName?: string
  enabled?: boolean
}
type Tenant = {
  data?: { [key: string]: { [key: string]: unknown } }
  accessControlConfiguration?: TenantAccessControlConfiguration
  baseURL?: string
  captchaConfiguration?: TenantCaptchaConfiguration
  clientRiskConfiguration?: ClientRiskConfiguration
  configured?: boolean
  connectorPolicies?: ConnectorPolicy[]
  emailConfiguration?: EmailConfiguration
  eventConfiguration?: EventConfiguration
  externalIdentifierConfiguration?: ExternalIdentifierConfiguration
  failedAuthenticationConfiguration?: FailedAuthenticationConfiguration
  familyConfiguration?: FamilyConfiguration
  formConfiguration?: TenantFormConfiguration
  httpSessionMaxInactiveInterval?: number
  id?: string
  insertInstant?: ZonedDateTime
  issuer?: string
  jwtConfiguration?: JWTConfiguration
  lambdaConfiguration?: TenantLambdaConfiguration
  lastUpdateInstant?: ZonedDateTime
  loginConfiguration?: TenantLoginConfiguration
  logoutURL?: string
  maximumPasswordAge?: MaximumPasswordAge
  minimumPasswordAge?: MinimumPasswordAge
  multiFactorConfiguration?: TenantMultiFactorConfiguration
  name?: string
  oauthConfiguration?: TenantOAuth2Configuration
  passwordEncryptionConfiguration?: PasswordEncryptionConfiguration
  passwordValidationRules?: PasswordValidationRules
  phoneConfiguration?: TenantPhoneConfiguration
  rateLimitConfiguration?: TenantRateLimitConfiguration
  registrationConfiguration?: TenantRegistrationConfiguration
  scimServerConfiguration?: TenantSCIMServerConfiguration
  ssoConfiguration?: TenantSSOConfiguration
  state?: ObjectState
  themeId?: string
  tokenExchangeConfiguration?: TenantTokenExchangeConfiguration
  userDeletePolicy?: TenantUserDeletePolicy
  usernameConfiguration?: TenantUsernameConfiguration
  webAuthnConfiguration?: TenantWebAuthnConfiguration
}
type TenantRequest = {
  sourceTenantId?: string
  tenant?: Tenant
  webhookIds?: string[]
  eventInfo?: EventInfo
}
type TenantResponse = { tenant?: Tenant; tenants?: Tenant[] }
type TenantManagerApplicationConfiguration = { applicationId?: string }
type TenantManagerIdentityProviderTypeConfiguration = {
  defaultAttributeMappings?: { [key: string]: string }
  insertInstant?: ZonedDateTime
  lastUpdateInstant?: ZonedDateTime
  linkingStrategy?: IdentityProviderLinkingStrategy
  type?: IdentityProviderType
  enabled?: boolean
}
type TenantManagerConfiguration = {
  applicationConfigurations?: TenantManagerApplicationConfiguration[]
  attributeFormId?: string
  brandName?: string
  identityProviderTypeConfigurations?: {
    [key: string]: TenantManagerIdentityProviderTypeConfiguration
  }
  insertInstant?: ZonedDateTime
  lastUpdateInstant?: ZonedDateTime
}
type TenantManagerConfigurationRequest = { tenantManagerConfiguration?: TenantManagerConfiguration }
type TenantManagerConfigurationResponse = {
  tenantManagerConfiguration?: TenantManagerConfiguration
}
type TenantManagerIdentityProviderTypeConfigurationRequest = {
  typeConfiguration?: TenantManagerIdentityProviderTypeConfiguration
}
type TenantManagerIdentityProviderTypeConfigurationResponse = {
  typeConfiguration?: TenantManagerIdentityProviderTypeConfiguration
}
type PasswordValidationRulesResponse = { passwordValidationRules?: PasswordValidationRules }
type TenantSearchCriteria = {
  name?: string
  numberOfResults?: number
  orderBy?: string
  startRow?: number
}
type TenantSearchRequest = { search?: TenantSearchCriteria }
type TenantSearchResponse = { tenants?: Tenant[]; total?: bigint }
type TenantDeleteRequest = { async?: boolean; eventInfo?: EventInfo }
type Templates = {
  accountEdit?: string
  accountIndex?: string
  accountTwoFactorDisable?: string
  accountTwoFactorEdit?: string
  accountTwoFactorEnable?: string
  accountTwoFactorIndex?: string
  accountWebAuthnAdd?: string
  accountWebAuthnDelete?: string
  accountWebAuthnIndex?: string
  confirmationRequired?: string
  emailComplete?: string
  emailSent?: string
  emailVerificationRequired?: string
  emailVerify?: string
  helpers?: string
  index?: string
  oauth2Authorize?: string
  oauth2AuthorizedNotRegistered?: string
  oauth2ChildRegistrationNotAllowed?: string
  oauth2ChildRegistrationNotAllowedComplete?: string
  oauth2CompleteRegistration?: string
  oauth2Consent?: string
  oauth2Device?: string
  oauth2DeviceComplete?: string
  oauth2Error?: string
  oauth2Logout?: string
  oauth2Passwordless?: string
  oauth2Register?: string
  oauth2StartIdPLink?: string
  oauth2TwoFactor?: string
  oauth2TwoFactorEnable?: string
  oauth2TwoFactorEnableComplete?: string
  oauth2TwoFactorMethods?: string
  oauth2Wait?: string
  oauth2WebAuthn?: string
  oauth2WebAuthnReauth?: string
  oauth2WebAuthnReauthEnable?: string
  passwordChange?: string
  passwordComplete?: string
  passwordForgot?: string
  passwordSent?: string
  phoneComplete?: string
  phoneSent?: string
  phoneVerificationRequired?: string
  phoneVerify?: string
  registrationComplete?: string
  registrationSent?: string
  registrationVerificationRequired?: string
  registrationVerify?: string
  samlv2Logout?: string
  unauthorized?: string
  emailSend?: string
  registrationSend?: string
}
type ThemeType = 'advanced' | 'simple'
type Favicon = { href?: string; rel?: string; sizes?: string; type?: string }
type SimpleThemeVariables = {
  alertBackgroundColor?: string
  alertFontColor?: string
  backgroundImageURL?: string
  backgroundSize?: string
  borderRadius?: string
  deleteButtonColor?: string
  deleteButtonFocusColor?: string
  deleteButtonTextColor?: string
  deleteButtonTextFocusColor?: string
  errorFontColor?: string
  errorIconColor?: string
  favicons?: Favicon[]
  fontColor?: string
  fontFamily?: string
  footerDisplay?: boolean
  iconBackgroundColor?: string
  iconColor?: string
  infoIconColor?: string
  inputBackgroundColor?: string
  inputIconColor?: string
  inputTextColor?: string
  linkTextColor?: string
  linkTextFocusColor?: string
  logoImageSize?: string
  logoImageURL?: string
  monoFontColor?: string
  monoFontFamily?: string
  pageBackgroundColor?: string
  panelBackgroundColor?: string
  primaryButtonColor?: string
  primaryButtonFocusColor?: string
  primaryButtonTextColor?: string
  primaryButtonTextFocusColor?: string
}
type Theme = {
  data?: { [key: string]: { [key: string]: unknown } }
  defaultMessages?: string
  id?: string
  insertInstant?: ZonedDateTime
  lastUpdateInstant?: ZonedDateTime
  localizedMessages?: LocalizedStrings
  name?: string
  stylesheet?: string
  templates?: Templates
  type?: ThemeType
  variables?: SimpleThemeVariables
}
type ThemeRequest = { sourceThemeId?: string; theme?: Theme }
type ThemeResponse = { theme?: Theme; themes?: Theme[] }
type ThemeSearchCriteria = {
  name?: string
  type?: ThemeType
  numberOfResults?: number
  orderBy?: string
  startRow?: number
}
type ThemeSearchRequest = { search?: ThemeSearchCriteria }
type ThemeSearchResponse = { themes?: Theme[]; total?: bigint }
type TwoFactorLoginRequest = {
  code?: string
  trustComputer?: boolean
  twoFactorId?: string
  userId?: string
  applicationId?: string
  botDetectionScore?: number
  ipAddress?: string
  metaData?: MetaData
  newDevice?: boolean
  noJWT?: boolean
}
type SecretResponse = { secret?: string; secretBase32Encoded?: string }
type TwoFactorSendRequest = {
  applicationId?: string
  email?: string
  messageType?: MessageType
  method?: string
  methodId?: string
  mobilePhone?: string
  userId?: string
}
type TwoFactorStartRequest = {
  applicationId?: string
  code?: string
  loginId?: string
  loginIdTypes?: string[]
  state?: { [key: string]: { [key: string]: unknown } }
  trustChallenge?: string
  userId?: string
}
type TwoFactorStartResponse = { code?: string; methods?: TwoFactorMethod[]; twoFactorId?: string }
type MultiFactorAction = 'changePassword' | 'login' | 'stepUp'
type TwoFactorStatusRequest = {
  userId?: string
  accessToken?: string
  action?: MultiFactorAction
  applicationId?: string
  twoFactorTrustId?: string
  eventInfo?: EventInfo
}
type TwoFactorTrust = {
  applicationId?: string
  expiration?: ZonedDateTime
  startInstant?: ZonedDateTime
}
type TwoFactorStatusResponse = { trusts?: TwoFactorTrust[]; twoFactorTrustId?: string }
type PasswordType = 'PLAINTEXT' | 'HASHED'
type SendSetPasswordIdentityType = 'email' | 'phone' | 'doNotSend'
type UserRequest = {
  applicationId?: string
  currentPassword?: string
  disableDomainBlock?: boolean
  passwordFieldType?: PasswordType
  sendSetPasswordEmail?: boolean
  sendSetPasswordIdentityType?: SendSetPasswordIdentityType
  skipVerification?: boolean
  user?: User
  verificationIds?: string[]
  eventInfo?: EventInfo
}
type VerificationId = { id?: string; oneTimeCode?: string; type?: IdentityType; value?: string }
type UserResponse = {
  emailVerificationId?: string
  emailVerificationOneTimeCode?: string
  registrationVerificationIds?: { [key: string]: string }
  registrationVerificationOneTimeCodes?: { [key: string]: string }
  token?: string
  tokenExpirationInstant?: ZonedDateTime
  user?: User
  verificationIds?: VerificationId[]
}
type UserActionOption = { localizedNames?: LocalizedStrings; name?: string }
type UserAction = {
  active?: boolean
  cancelEmailTemplateId?: string
  endEmailTemplateId?: string
  id?: string
  includeEmailInEventJSON?: boolean
  insertInstant?: ZonedDateTime
  lastUpdateInstant?: ZonedDateTime
  localizedNames?: LocalizedStrings
  modifyEmailTemplateId?: string
  name?: string
  options?: UserActionOption[]
  preventLogin?: boolean
  sendEndEvent?: boolean
  startEmailTemplateId?: string
  temporal?: boolean
  transactionType?: TransactionType
  userEmailingEnabled?: boolean
  userNotificationsEnabled?: boolean
}
type UserActionRequest = { userAction?: UserAction }
type UserActionResponse = { userAction?: UserAction; userActions?: UserAction[] }
type UserActionReason = {
  code?: string
  id?: string
  insertInstant?: ZonedDateTime
  lastUpdateInstant?: ZonedDateTime
  localizedTexts?: LocalizedStrings
  text?: string
}
type UserActionReasonRequest = { userActionReason?: UserActionReason }
type UserActionReasonResponse = {
  userActionReason?: UserActionReason
  userActionReasons?: UserActionReason[]
}
type ActionData = {
  actioneeUserId?: string
  actionerUserId?: string
  applicationIds?: string[]
  comment?: string
  emailUser?: boolean
  expiry?: ZonedDateTime
  notifyUser?: boolean
  option?: string
  reasonId?: string
  userActionId?: string
}
type ActionRequest = { action?: ActionData; broadcast?: boolean; eventInfo?: EventInfo }
type HistoryItem = {
  actionerUserId?: string
  comment?: string
  createInstant?: ZonedDateTime
  expiry?: ZonedDateTime
}
type LogHistory = { historyItems?: HistoryItem[] }
type UserActionLog = {
  actioneeUserId?: string
  actionerUserId?: string
  applicationIds?: string[]
  comment?: string
  emailUserOnEnd?: boolean
  endEventSent?: boolean
  expiry?: ZonedDateTime
  history?: LogHistory
  id?: string
  insertInstant?: ZonedDateTime
  localizedName?: string
  localizedOption?: string
  localizedReason?: string
  name?: string
  notifyUserOnEnd?: boolean
  option?: string
  reason?: string
  reasonCode?: string
  userActionId?: string
}
type ActionResponse = { action?: UserActionLog; actions?: UserActionLog[] }
type UserDeleteRequest = {
  dryRun?: boolean
  hardDelete?: boolean
  limit?: number
  query?: string
  queryString?: string
  userIds?: string[]
  eventInfo?: EventInfo
}
type UserDeleteResponse = {
  dryRun?: boolean
  hardDelete?: boolean
  total?: number
  userIds?: string[]
}
type ChangePasswordRequest = {
  applicationId?: string
  changePasswordId?: string
  currentPassword?: string
  loginId?: string
  loginIdTypes?: string[]
  password?: string
  refreshToken?: string
  trustChallenge?: string
  trustToken?: string
  eventInfo?: EventInfo
}
type ChangePasswordResponse = {
  oneTimePassword?: string
  state?: { [key: string]: { [key: string]: unknown } }
}
type UserComment = {
  comment?: string
  commenterId?: string
  id?: string
  insertInstant?: ZonedDateTime
  userId?: string
}
type UserCommentRequest = { userComment?: UserComment }
type UserCommentResponse = { userComment?: UserComment; userComments?: UserComment[] }
type UserCommentSearchCriteria = {
  comment?: string
  commenterId?: string
  tenantId?: string
  userId?: string
  numberOfResults?: number
  orderBy?: string
  startRow?: number
}
type UserCommentSearchRequest = { search?: UserCommentSearchCriteria }
type UserCommentSearchResponse = { total?: bigint; userComments?: UserComment[] }
type ConsentStatus = 'Active' | 'Revoked'
type UserConsent = {
  data?: { [key: string]: { [key: string]: unknown } }
  consent?: Consent
  consentId?: string
  giverUserId?: string
  id?: string
  insertInstant?: ZonedDateTime
  lastUpdateInstant?: ZonedDateTime
  status?: ConsentStatus
  userId?: string
  values?: string[]
}
type UserConsentRequest = { userConsent?: UserConsent }
type UserConsentResponse = { userConsent?: UserConsent; userConsents?: UserConsent[] }
type FamilyRole = 'Child' | 'Teen' | 'Adult'
type FamilyMember = {
  data?: { [key: string]: { [key: string]: unknown } }
  insertInstant?: ZonedDateTime
  lastUpdateInstant?: ZonedDateTime
  owner?: boolean
  role?: FamilyRole
  userId?: string
}
type FamilyRequest = { familyMember?: FamilyMember }
type Family = {
  members?: FamilyMember[]
  id?: string
  insertInstant?: ZonedDateTime
  lastUpdateInstant?: ZonedDateTime
}
type FamilyResponse = { families?: Family[]; family?: Family }
type PendingResponse = { users?: User[] }
type FamilyEmailRequest = { parentEmail?: string }
type ForgotPasswordRequest = {
  applicationId?: string
  changePasswordId?: string
  loginId?: string
  loginIdTypes?: string[]
  sendForgotPasswordEmail?: boolean
  sendForgotPasswordMessage?: boolean
  state?: { [key: string]: { [key: string]: unknown } }
  email?: string
  username?: string
  eventInfo?: EventInfo
}
type ForgotPasswordResponse = { changePasswordId?: string }
type ImportRequest = {
  encryptionScheme?: string
  factor?: number
  users?: User[]
  validateDbConstraints?: boolean
  eventInfo?: EventInfo
}
type RecentLoginResponse = { logins?: DisplayableRawLogin[] }
type RefreshTokenImportRequest = { refreshTokens?: RefreshToken[]; validateDbConstraints?: boolean }
type RegistrationRequest = {
  disableDomainBlock?: boolean
  generateAuthenticationToken?: boolean
  registration?: UserRegistration
  sendSetPasswordEmail?: boolean
  sendSetPasswordIdentityType?: SendSetPasswordIdentityType
  skipRegistrationVerification?: boolean
  skipVerification?: boolean
  user?: User
  verificationIds?: string[]
  eventInfo?: EventInfo
}
type RegistrationResponse = {
  refreshToken?: string
  refreshTokenId?: string
  registration?: UserRegistration
  registrationVerificationId?: string
  registrationVerificationOneTimeCode?: string
  token?: string
  tokenExpirationInstant?: ZonedDateTime
  user?: User
  verificationIds?: VerificationId[]
}
type RegistrationDeleteRequest = { eventInfo?: EventInfo }
type SearchResponse = {
  total?: bigint
  nextResults?: string
  users?: User[]
  expandable?: string[]
}
type UserSearchCriteria = {
  accurateTotal?: boolean
  ids?: string[]
  nextResults?: string
  query?: string
  queryString?: string
  sortFields?: SortField[]
}
type SearchRequest = { search?: UserSearchCriteria; expand?: string[] }
type TwoFactorRecoveryCodeResponse = { recoveryCodes?: string[] }
type TwoFactorDisableRequest = {
  applicationId?: string
  code?: string
  methodId?: string
  eventInfo?: EventInfo
}
type TwoFactorRequest = {
  applicationId?: string
  authenticatorId?: string
  code?: string
  email?: string
  method?: string
  mobilePhone?: string
  name?: string
  secret?: string
  secretBase32Encoded?: string
  twoFactorId?: string
  eventInfo?: EventInfo
}
type TwoFactorResponse = { code?: string; recoveryCodes?: string[] }
type TwoFactorUpdateRequest = { methodId?: string; name?: string; eventInfo?: EventInfo }
type VerifyEmailResponse = { oneTimeCode?: string; verificationId?: string }
type VerifyEmailRequest = {
  oneTimeCode?: string
  userId?: string
  verificationId?: string
  eventInfo?: EventInfo
}
type VerifyRegistrationResponse = { oneTimeCode?: string; verificationId?: string }
type VerifyRegistrationRequest = {
  oneTimeCode?: string
  verificationId?: string
  eventInfo?: EventInfo
}
type UserDeleteSingleRequest = { hardDelete?: boolean; eventInfo?: EventInfo }
type CoseAlgorithmIdentifier =
  | 'ES256'
  | 'ES384'
  | 'ES512'
  | 'RS256'
  | 'RS384'
  | 'RS512'
  | 'PS256'
  | 'PS384'
  | 'PS512'
type AttestationType = 'basic' | 'self' | 'attestationCa' | 'anonymizationCa' | 'none'
type WebAuthnCredential = {
  algorithm?: CoseAlgorithmIdentifier
  attestationType?: AttestationType
  authenticatorSupportsUserVerification?: boolean
  credentialId?: string
  data?: { [key: string]: { [key: string]: unknown } }
  discoverable?: boolean
  displayName?: string
  id?: string
  insertInstant?: ZonedDateTime
  lastUseInstant?: ZonedDateTime
  name?: string
  publicKey?: string
  relyingPartyId?: string
  signCount?: number
  tenantId?: string
  transports?: string[]
  userAgent?: string
  userId?: string
}
type WebAuthnCredentialResponse = {
  credential?: WebAuthnCredential
  credentials?: WebAuthnCredential[]
}
type CredentialPropertiesOutput = { rk?: boolean }
type WebAuthnExtensionsClientOutputs = { credProps?: CredentialPropertiesOutput }
type WebAuthnAuthenticatorAuthenticationResponse = {
  authenticatorData?: string
  clientDataJSON?: string
  signature?: string
  userHandle?: string
}
type WebAuthnPublicKeyAuthenticationRequest = {
  clientExtensionResults?: WebAuthnExtensionsClientOutputs
  id?: string
  rpId?: string
  response?: WebAuthnAuthenticatorAuthenticationResponse
  type?: string
}
type WebAuthnLoginRequest = {
  credential?: WebAuthnPublicKeyAuthenticationRequest
  origin?: string
  rpId?: string
  twoFactorTrustId?: string
  applicationId?: string
  botDetectionScore?: number
  ipAddress?: string
  metaData?: MetaData
  newDevice?: boolean
  noJWT?: boolean
}
type WebAuthnAssertResponse = { credential?: WebAuthnCredential }
type WebAuthnCredentialImportRequest = {
  credentials?: WebAuthnCredential[]
  validateDbConstraints?: boolean
}
type WebAuthnAuthenticatorRegistrationResponse = {
  attestationObject?: string
  clientDataJSON?: string
}
type WebAuthnPublicKeyRegistrationRequest = {
  clientExtensionResults?: WebAuthnExtensionsClientOutputs
  id?: string
  rpId?: string
  response?: WebAuthnAuthenticatorRegistrationResponse
  transports?: string[]
  type?: string
}
type WebAuthnRegisterCompleteRequest = {
  credential?: WebAuthnPublicKeyRegistrationRequest
  origin?: string
  rpId?: string
  userId?: string
}
type WebAuthnRegisterCompleteResponse = { credential?: WebAuthnCredential }
type WebAuthnWorkflow = 'bootstrap' | 'general' | 'reauthentication'
type WebAuthnRegisterStartRequest = {
  displayName?: string
  name?: string
  userAgent?: string
  userId?: string
  workflow?: WebAuthnWorkflow
}
type AttestationConveyancePreference = 'none' | 'indirect' | 'direct' | 'enterprise'
type AuthenticatorAttachment = 'platform' | 'crossPlatform'
type ResidentKeyRequirement = 'discouraged' | 'preferred' | 'required'
type AuthenticatorSelectionCriteria = {
  authenticatorAttachment?: AuthenticatorAttachment
  requireResidentKey?: boolean
  residentKey?: ResidentKeyRequirement
  userVerification?: UserVerificationRequirement
}
type PublicKeyCredentialType = 'publicKey'
type PublicKeyCredentialDescriptor = {
  id?: string
  transports?: string[]
  type?: PublicKeyCredentialType
}
type WebAuthnRegistrationExtensionOptions = { credProps?: boolean }
type PublicKeyCredentialParameters = {
  alg?: CoseAlgorithmIdentifier
  type?: PublicKeyCredentialType
}
type PublicKeyCredentialRelyingPartyEntity = { id?: string; name?: string }
type PublicKeyCredentialUserEntity = { displayName?: string; id?: string; name?: string }
type PublicKeyCredentialCreationOptions = {
  attestation?: AttestationConveyancePreference
  authenticatorSelection?: AuthenticatorSelectionCriteria
  challenge?: string
  excludeCredentials?: PublicKeyCredentialDescriptor[]
  extensions?: WebAuthnRegistrationExtensionOptions
  pubKeyCredParams?: PublicKeyCredentialParameters[]
  rp?: PublicKeyCredentialRelyingPartyEntity
  timeout?: bigint
  user?: PublicKeyCredentialUserEntity
}
type WebAuthnRegisterStartResponse = { options?: PublicKeyCredentialCreationOptions }
type WebAuthnStartRequest = {
  applicationId?: string
  credentialId?: string
  loginId?: string
  loginIdTypes?: string[]
  state?: { [key: string]: { [key: string]: unknown } }
  userId?: string
  workflow?: WebAuthnWorkflow
}
type PublicKeyCredentialRequestOptions = {
  allowCredentials?: PublicKeyCredentialDescriptor[]
  challenge?: string
  rpId?: string
  timeout?: bigint
  userVerification?: UserVerificationRequirement
}
type WebAuthnStartResponse = { options?: PublicKeyCredentialRequestOptions }
type HTTPHeaders = { [key: string]: unknown }
type WebhookSignatureConfiguration = { signingKeyId?: string; enabled?: boolean }
type Webhook = {
  connectTimeout?: number
  data?: { [key: string]: { [key: string]: unknown } }
  description?: string
  eventsEnabled?: { [key: string]: boolean }
  global?: boolean
  headers?: HTTPHeaders
  httpAuthenticationPassword?: string
  httpAuthenticationUsername?: string
  id?: string
  insertInstant?: ZonedDateTime
  lastUpdateInstant?: ZonedDateTime
  readTimeout?: number
  signatureConfiguration?: WebhookSignatureConfiguration
  sslCertificate?: string
  sslCertificateKeyId?: string
  tenantIds?: string[]
  url?: string
}
type WebhookRequest = { webhook?: Webhook }
type WebhookResponse = { webhook?: Webhook; webhooks?: Webhook[] }
type WebhookSearchCriteria = {
  description?: string
  tenantId?: string
  url?: string
  numberOfResults?: number
  orderBy?: string
  startRow?: number
}
type WebhookSearchRequest = { search?: WebhookSearchCriteria }
type WebhookSearchResponse = { total?: bigint; webhooks?: Webhook[] }
type DeviceApprovalResponse = {
  deviceGrantStatus?: string
  deviceInfo?: DeviceInfo
  identityProviderLink?: IdentityProviderLink
  tenantId?: string
  userId?: string
}
type DeviceResponse = {
  device_code?: string
  expires_in?: number
  interval?: number
  user_code?: string
  verification_uri?: string
  verification_uri_complete?: string
}
type OAuthErrorType =
  | 'invalid_request'
  | 'invalid_client'
  | 'invalid_grant'
  | 'invalid_token'
  | 'consent_required'
  | 'interaction_required'
  | 'login_required'
  | 'unauthorized_client'
  | 'invalid_scope'
  | 'server_error'
  | 'unsupported_grant_type'
  | 'unsupported_response_type'
  | 'access_denied'
  | 'change_password_required'
  | 'not_licensed'
  | 'two_factor_required'
  | 'authorization_pending'
  | 'expired_token'
  | 'unsupported_token_type'
  | 'invalid_dpop_proof'
  | 'invalid_target'
type OAuthErrorReason =
  | 'auth_code_not_found'
  | 'access_token_malformed'
  | 'access_token_expired'
  | 'access_token_unavailable_for_processing'
  | 'access_token_failed_processing'
  | 'access_token_invalid'
  | 'access_token_required'
  | 'refresh_token_not_found'
  | 'refresh_token_type_not_supported'
  | 'id_token_invalid'
  | 'unsupported_token_type'
  | 'token_type_hint_mismatch'
  | 'invalid_client_id'
  | 'invalid_expires_in'
  | 'invalid_user_credentials'
  | 'invalid_grant_type'
  | 'invalid_origin'
  | 'invalid_origin_opaque'
  | 'invalid_pkce_code_verifier'
  | 'invalid_pkce_code_challenge'
  | 'invalid_pkce_code_challenge_method'
  | 'invalid_prompt'
  | 'invalid_redirect_uri'
  | 'invalid_resource_cardinality'
  | 'invalid_response_mode'
  | 'invalid_response_type'
  | 'invalid_id_token_hint'
  | 'invalid_post_logout_redirect_uri'
  | 'invalid_device_code'
  | 'invalid_user_code'
  | 'invalid_additional_client_id'
  | 'invalid_target_entity_scope'
  | 'invalid_entity_permission_scope'
  | 'invalid_user_id'
  | 'invalid_tenant_id'
  | 'resource_parameter_not_supported'
  | 'grant_type_disabled'
  | 'missing_client_id'
  | 'missing_client_secret'
  | 'missing_code'
  | 'missing_code_challenge'
  | 'missing_code_verifier'
  | 'missing_device_code'
  | 'missing_grant_type'
  | 'missing_redirect_uri'
  | 'missing_refresh_token'
  | 'missing_response_type'
  | 'missing_token'
  | 'missing_user_code'
  | 'missing_user_id'
  | 'missing_verification_uri'
  | 'missing_tenant_id'
  | 'login_prevented'
  | 'not_licensed'
  | 'user_code_expired'
  | 'user_expired'
  | 'user_locked'
  | 'user_not_found'
  | 'client_authentication_missing'
  | 'invalid_client_authentication_scheme'
  | 'invalid_client_authentication'
  | 'client_id_mismatch'
  | 'change_password_administrative'
  | 'change_password_breached'
  | 'change_password_expired'
  | 'change_password_validation'
  | 'unknown'
  | 'missing_required_scope'
  | 'unknown_scope'
  | 'consent_canceled'
  | 'authentication_required'
  | 'email_verification_required'
  | 'multi_factor_challenge_required'
  | 'phone_verification_required'
  | 'registration_missing_requirement'
  | 'registration_required'
  | 'registration_verification_required'
  | 'consent_required'
  | 'audience_required'
  | 'invalid_audience'
  | 'invalid_intent'
  | 'invalid_jwt'
  | 'invalid_scope'
  | 'invalid_state'
  | 'invalid_resource'
  | 'lambda_denied'
type OAuthError = {
  change_password_id?: string
  error_description?: string
  error?: OAuthErrorType
  error_uri?: string
  two_factor_methods?: TwoFactorMethod[]
  error_reason?: OAuthErrorReason
  two_factor_id?: string
}
type IntrospectResponse = { [key: string]: unknown }
type TokenType = 'Bearer' | 'MAC' | 'DPoP'
type AccessToken = {
  expires_in?: number
  id_token?: string
  issued_token_type?: string
  refresh_token?: string
  refresh_token_id?: string
  scope?: string
  access_token?: string
  token_type?: TokenType
  userId?: string
}
type UserinfoResponse = { [key: string]: unknown }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/.well-known/jwks.json': {
      $get:
        | { input: {}; output: JWKSResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/.well-known/openid-configuration': {
      $get:
        | { input: {}; output: OpenIdConfiguration; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/api-key': {
      $post:
        | {
            input: { json: APIKeyRequest }
            output: APIKeyResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: APIKeyRequest }; output: Errors; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/api-key/:keyId': {
      $post:
        | {
            input: { param: { keyId: string } } & { json: APIKeyRequest }
            output: APIKeyResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { keyId: string } } & { json: APIKeyRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | { input: { param: { keyId: string } }; output: {}; outputFormat: string; status: 200 }
        | { input: { param: { keyId: string } }; output: Errors; outputFormat: 'json'; status: 200 }
      $patch:
        | {
            input: { param: { keyId: string } } & { json: APIKeyRequest }
            output: APIKeyResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { keyId: string } } & { json: APIKeyRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { keyId: string } }
            output: APIKeyResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { keyId: string } }; output: Errors; outputFormat: 'json'; status: 200 }
      $put:
        | {
            input: { param: { keyId: string } } & { json: APIKeyRequest }
            output: APIKeyResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { keyId: string } } & { json: APIKeyRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/application': {
      $post:
        | {
            input: { header: { 'X-FusionAuth-TenantId'?: string } } & { json: ApplicationRequest }
            output: ApplicationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-FusionAuth-TenantId'?: string } } & { json: ApplicationRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { query: { inactive?: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: ApplicationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { inactive?: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/api/application/search': {
      $post:
        | {
            input: { json: ApplicationSearchRequest }
            output: ApplicationSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: ApplicationSearchRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/application/:applicationId': {
      $post:
        | {
            input: { param: { applicationId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: ApplicationRequest }
            output: ApplicationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { applicationId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: ApplicationRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { applicationId: string } } & { query: { hardDelete?: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { applicationId: string } } & { query: { hardDelete?: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { applicationId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: ApplicationRequest }
            output: ApplicationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { applicationId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: ApplicationRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { applicationId: string } } & { query: { reactivate?: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: ApplicationRequest }
            output: ApplicationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { applicationId: string } } & { query: { reactivate?: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: ApplicationRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { applicationId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: ApplicationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { applicationId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/api/application/:applicationId/oauth-configuration': {
      $get:
        | {
            input: { param: { applicationId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: OAuthConfigurationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { applicationId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/application/:applicationId/role': {
      $post:
        | {
            input: { param: { applicationId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: ApplicationRequest }
            output: ApplicationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { applicationId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: ApplicationRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/application/:applicationId/role/:roleId': {
      $post:
        | {
            input: { param: { applicationId: string; roleId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: ApplicationRequest }
            output: ApplicationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { applicationId: string; roleId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: ApplicationRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { applicationId: string; roleId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { applicationId: string; roleId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { applicationId: string; roleId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: ApplicationRequest }
            output: ApplicationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { applicationId: string; roleId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: ApplicationRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { applicationId: string; roleId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: ApplicationRequest }
            output: ApplicationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { applicationId: string; roleId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: ApplicationRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/application/:applicationId/scope': {
      $post:
        | {
            input: { param: { applicationId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: ApplicationOAuthScopeRequest }
            output: ApplicationOAuthScopeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { applicationId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: ApplicationOAuthScopeRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/application/:applicationId/scope/:scopeId': {
      $post:
        | {
            input: { param: { applicationId: string; scopeId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: ApplicationOAuthScopeRequest }
            output: ApplicationOAuthScopeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { applicationId: string; scopeId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: ApplicationOAuthScopeRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { applicationId: string; scopeId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { applicationId: string; scopeId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { applicationId: string; scopeId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: ApplicationOAuthScopeRequest }
            output: ApplicationOAuthScopeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { applicationId: string; scopeId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: ApplicationOAuthScopeRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { applicationId: string; scopeId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: ApplicationOAuthScopeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { applicationId: string; scopeId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { applicationId: string; scopeId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: ApplicationOAuthScopeRequest }
            output: ApplicationOAuthScopeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { applicationId: string; scopeId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: ApplicationOAuthScopeRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/cimd/domain': {
      $post:
        | {
            input: { json: CimdDomainRequest }
            output: CimdDomainResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: CimdDomainRequest }; output: Errors; outputFormat: 'json'; status: 200 }
      $get:
        | { input: {}; output: CimdDomainResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Errors; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/cimd/domain/search': {
      $post:
        | {
            input: { json: CimdDomainSearchRequest }
            output: CimdDomainSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: CimdDomainSearchRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/cimd/domain/:domainId': {
      $post:
        | {
            input: { param: { domainId: string } } & { json: CimdDomainRequest }
            output: CimdDomainResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { domainId: string } } & { json: CimdDomainRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | { input: { param: { domainId: string } }; output: {}; outputFormat: string; status: 200 }
        | {
            input: { param: { domainId: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { domainId: string } } & { json: CimdDomainRequest }
            output: CimdDomainResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { domainId: string } } & { json: CimdDomainRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { domainId: string } }
            output: CimdDomainResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { domainId: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { domainId: string } } & { json: CimdDomainRequest }
            output: CimdDomainResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { domainId: string } } & { json: CimdDomainRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/cimd/domain/:domainId/scope': {
      $post:
        | {
            input: { param: { domainId: string } } & { json: CimdDomainOAuthScopeRequest }
            output: CimdDomainOAuthScopeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { domainId: string } } & { json: CimdDomainOAuthScopeRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/cimd/domain/:domainId/scope/:scopeId': {
      $post:
        | {
            input: { param: { domainId: string; scopeId: string } } & {
              json: CimdDomainOAuthScopeRequest
            }
            output: CimdDomainOAuthScopeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { domainId: string; scopeId: string } } & {
              json: CimdDomainOAuthScopeRequest
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { domainId: string; scopeId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { domainId: string; scopeId: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { domainId: string; scopeId: string } } & {
              json: CimdDomainOAuthScopeRequest
            }
            output: CimdDomainOAuthScopeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { domainId: string; scopeId: string } } & {
              json: CimdDomainOAuthScopeRequest
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { domainId: string; scopeId: string } }
            output: CimdDomainOAuthScopeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { domainId: string; scopeId: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { domainId: string; scopeId: string } } & {
              json: CimdDomainOAuthScopeRequest
            }
            output: CimdDomainOAuthScopeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { domainId: string; scopeId: string } } & {
              json: CimdDomainOAuthScopeRequest
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/cimd/registration/search': {
      $post:
        | {
            input: { json: CimdClientRegistrationSearchRequest }
            output: CimdClientRegistrationSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: CimdClientRegistrationSearchRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/cimd/registration/:registrationId': {
      $delete:
        | {
            input: { param: { registrationId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { registrationId: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { registrationId: string } }
            output: CimdClientRegistrationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { registrationId: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/connector': {
      $post:
        | {
            input: { json: ConnectorRequest }
            output: ConnectorResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: ConnectorRequest }; output: Errors; outputFormat: 'json'; status: 200 }
      $get:
        | { input: {}; output: ConnectorResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/connector/:connectorId': {
      $post:
        | {
            input: { param: { connectorId: string } } & { json: ConnectorRequest }
            output: ConnectorResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { connectorId: string } } & { json: ConnectorRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { connectorId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { connectorId: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { connectorId: string } } & { json: ConnectorRequest }
            output: ConnectorResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { connectorId: string } } & { json: ConnectorRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { connectorId: string } }
            output: ConnectorResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { connectorId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
      $put:
        | {
            input: { param: { connectorId: string } } & { json: ConnectorRequest }
            output: ConnectorResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { connectorId: string } } & { json: ConnectorRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/consent': {
      $post:
        | {
            input: { header: { 'X-FusionAuth-TenantId'?: string } } & { json: ConsentRequest }
            output: ConsentResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-FusionAuth-TenantId'?: string } } & { json: ConsentRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { header: { 'X-FusionAuth-TenantId'?: string } }
            output: ConsentResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-FusionAuth-TenantId'?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/api/consent/search': {
      $post:
        | {
            input: { json: ConsentSearchRequest }
            output: ConsentSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: ConsentSearchRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: {
              query: {
                name?: string
                numberOfResults?: string
                orderBy?: string
                startRow?: string
              }
            }
            output: ConsentSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                name?: string
                numberOfResults?: string
                orderBy?: string
                startRow?: string
              }
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/consent/:consentId': {
      $post:
        | {
            input: { param: { consentId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: ConsentRequest }
            output: ConsentResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { consentId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: ConsentRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { consentId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { consentId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { consentId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: ConsentRequest }
            output: ConsentResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { consentId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: ConsentRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { consentId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: ConsentResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { consentId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
      $put:
        | {
            input: { param: { consentId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: ConsentRequest }
            output: ConsentResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { consentId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: ConsentRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/email/send/:emailTemplateId': {
      $post:
        | {
            input: { param: { emailTemplateId: string } } & { json: SendRequest }
            output: SendResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { emailTemplateId: string } } & { json: SendRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/email/template': {
      $post:
        | {
            input: { header: { 'X-FusionAuth-TenantId'?: string } } & { json: EmailTemplateRequest }
            output: EmailTemplateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-FusionAuth-TenantId'?: string } } & { json: EmailTemplateRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { header: { 'X-FusionAuth-TenantId'?: string } }
            output: EmailTemplateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-FusionAuth-TenantId'?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/api/email/template/preview': {
      $post:
        | {
            input: { json: PreviewRequest }
            output: PreviewResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: PreviewRequest }; output: Errors; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/email/template/search': {
      $post:
        | {
            input: { json: EmailTemplateSearchRequest }
            output: EmailTemplateSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: EmailTemplateSearchRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/email/template/:emailTemplateId': {
      $post:
        | {
            input: { param: { emailTemplateId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: EmailTemplateRequest }
            output: EmailTemplateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { emailTemplateId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: EmailTemplateRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { emailTemplateId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { emailTemplateId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { emailTemplateId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: EmailTemplateRequest }
            output: EmailTemplateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { emailTemplateId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: EmailTemplateRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { emailTemplateId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: EmailTemplateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { emailTemplateId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
      $put:
        | {
            input: { param: { emailTemplateId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: EmailTemplateRequest }
            output: EmailTemplateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { emailTemplateId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: EmailTemplateRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/entity': {
      $post:
        | {
            input: { header: { 'X-FusionAuth-TenantId'?: string } } & { json: EntityRequest }
            output: EntityResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-FusionAuth-TenantId'?: string } } & { json: EntityRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/entity/grant/search': {
      $post:
        | {
            input: { json: EntityGrantSearchRequest }
            output: EntityGrantSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: EntityGrantSearchRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: {
              query: {
                entityId?: string
                name?: string
                userId?: string
                numberOfResults?: string
                orderBy?: string
                startRow?: string
              }
            }
            output: EntityGrantSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                entityId?: string
                name?: string
                userId?: string
                numberOfResults?: string
                orderBy?: string
                startRow?: string
              }
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/entity/search': {
      $post:
        | {
            input: { json: EntitySearchRequest }
            output: EntitySearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: EntitySearchRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { query: { ids?: string } }
            output: EntitySearchResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { query: { ids?: string } }; output: Errors; outputFormat: 'json'; status: 200 }
      $put:
        | { input: {}; output: {}; outputFormat: string; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/entity/type': {
      $post:
        | {
            input: { json: EntityTypeRequest }
            output: EntityTypeResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: EntityTypeRequest }; output: Errors; outputFormat: 'json'; status: 200 }
      $get:
        | { input: {}; output: EntityTypeResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Errors; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/entity/type/search': {
      $post:
        | {
            input: { json: EntityTypeSearchRequest }
            output: EntityTypeSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: EntityTypeSearchRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: {
              query: {
                name?: string
                numberOfResults?: string
                orderBy?: string
                startRow?: string
              }
            }
            output: EntityTypeSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                name?: string
                numberOfResults?: string
                orderBy?: string
                startRow?: string
              }
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/entity/type/:entityTypeId': {
      $post:
        | {
            input: { param: { entityTypeId: string } } & { json: EntityTypeRequest }
            output: EntityTypeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { entityTypeId: string } } & { json: EntityTypeRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { entityTypeId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { entityTypeId: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { entityTypeId: string } } & { json: EntityTypeRequest }
            output: EntityTypeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { entityTypeId: string } } & { json: EntityTypeRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { entityTypeId: string } }
            output: EntityTypeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { entityTypeId: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { entityTypeId: string } } & { json: EntityTypeRequest }
            output: EntityTypeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { entityTypeId: string } } & { json: EntityTypeRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/entity/type/:entityTypeId/permission': {
      $post:
        | {
            input: { param: { entityTypeId: string } } & { json: EntityTypeRequest }
            output: EntityTypeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { entityTypeId: string } } & { json: EntityTypeRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/entity/type/:entityTypeId/permission/:permissionId': {
      $post:
        | {
            input: { param: { entityTypeId: string; permissionId: string } } & {
              json: EntityTypeRequest
            }
            output: EntityTypeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { entityTypeId: string; permissionId: string } } & {
              json: EntityTypeRequest
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { entityTypeId: string; permissionId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { entityTypeId: string; permissionId: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { entityTypeId: string; permissionId: string } } & {
              json: EntityTypeRequest
            }
            output: EntityTypeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { entityTypeId: string; permissionId: string } } & {
              json: EntityTypeRequest
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { entityTypeId: string; permissionId: string } } & {
              json: EntityTypeRequest
            }
            output: EntityTypeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { entityTypeId: string; permissionId: string } } & {
              json: EntityTypeRequest
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/entity/:entityId': {
      $post:
        | {
            input: { param: { entityId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: EntityRequest }
            output: EntityResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { entityId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: EntityRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { entityId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { entityId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { entityId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: EntityRequest }
            output: EntityResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { entityId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: EntityRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { entityId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: EntityResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { entityId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { entityId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: EntityRequest }
            output: EntityResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { entityId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: EntityRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/entity/:entityId/grant': {
      $delete:
        | {
            input: { param: { entityId: string } } & {
              query: { recipientEntityId?: string; userId?: string }
            } & { header: { 'X-FusionAuth-TenantId'?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { entityId: string } } & {
              query: { recipientEntityId?: string; userId?: string }
            } & { header: { 'X-FusionAuth-TenantId'?: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { entityId: string } } & {
              query: { recipientEntityId?: string; userId?: string }
            } & { header: { 'X-FusionAuth-TenantId'?: string } }
            output: EntityGrantResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { entityId: string } } & {
              query: { recipientEntityId?: string; userId?: string }
            } & { header: { 'X-FusionAuth-TenantId'?: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { entityId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: EntityGrantRequest }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { entityId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: EntityGrantRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/form': {
      $post:
        | { input: { json: FormRequest }; output: FormResponse; outputFormat: 'json'; status: 200 }
        | { input: { json: FormRequest }; output: Errors; outputFormat: 'json'; status: 200 }
      $get:
        | { input: {}; output: FormResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/form/field': {
      $post:
        | {
            input: { json: FormFieldRequest }
            output: FormFieldResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: FormFieldRequest }; output: Errors; outputFormat: 'json'; status: 200 }
      $get:
        | { input: {}; output: FormFieldResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/form/field/:fieldId': {
      $post:
        | {
            input: { param: { fieldId: string } } & { json: FormFieldRequest }
            output: FormFieldResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fieldId: string } } & { json: FormFieldRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | { input: { param: { fieldId: string } }; output: {}; outputFormat: string; status: 200 }
        | {
            input: { param: { fieldId: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { fieldId: string } } & { json: FormFieldRequest }
            output: FormFieldResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fieldId: string } } & { json: FormFieldRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { fieldId: string } }
            output: FormFieldResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { fieldId: string } }; output: {}; outputFormat: string; status: 200 }
      $put:
        | {
            input: { param: { fieldId: string } } & { json: FormFieldRequest }
            output: FormFieldResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fieldId: string } } & { json: FormFieldRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/form/:formId': {
      $post:
        | {
            input: { param: { formId: string } } & { json: FormRequest }
            output: FormResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { formId: string } } & { json: FormRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | { input: { param: { formId: string } }; output: {}; outputFormat: string; status: 200 }
        | {
            input: { param: { formId: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { formId: string } } & { json: FormRequest }
            output: FormResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { formId: string } } & { json: FormRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { formId: string } }
            output: FormResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { formId: string } }; output: {}; outputFormat: string; status: 200 }
      $put:
        | {
            input: { param: { formId: string } } & { json: FormRequest }
            output: FormResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { formId: string } } & { json: FormRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/group': {
      $post:
        | {
            input: { header: { 'X-FusionAuth-TenantId'?: string } } & { json: GroupRequest }
            output: GroupResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-FusionAuth-TenantId'?: string } } & { json: GroupRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { header: { 'X-FusionAuth-TenantId'?: string } }
            output: GroupResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-FusionAuth-TenantId'?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/api/group/member': {
      $post:
        | {
            input: { json: MemberRequest }
            output: MemberResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: MemberRequest }; output: Errors; outputFormat: 'json'; status: 200 }
      $delete:
        | { input: { json: MemberDeleteRequest }; output: {}; outputFormat: string; status: 200 }
        | {
            input: { json: MemberDeleteRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { json: MemberRequest }
            output: MemberResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: MemberRequest }; output: Errors; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/group/member/search': {
      $post:
        | {
            input: { json: GroupMemberSearchRequest }
            output: GroupMemberSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: GroupMemberSearchRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/group/search': {
      $post:
        | {
            input: { json: GroupSearchRequest }
            output: GroupSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: GroupSearchRequest }; output: Errors; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/group/:groupId': {
      $post:
        | {
            input: { param: { groupId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: GroupRequest }
            output: GroupResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { groupId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: GroupRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { groupId: string } } & { header: { 'X-FusionAuth-TenantId'?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { groupId: string } } & { header: { 'X-FusionAuth-TenantId'?: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { groupId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: GroupRequest }
            output: GroupResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { groupId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: GroupRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { groupId: string } } & { header: { 'X-FusionAuth-TenantId'?: string } }
            output: GroupResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { groupId: string } } & { header: { 'X-FusionAuth-TenantId'?: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { groupId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: GroupRequest }
            output: GroupResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { groupId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: GroupRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/health': {
      $get:
        | { input: {}; output: {}; outputFormat: string; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/identity-provider': {
      $post:
        | {
            input: { json: IdentityProviderRequest }
            output: IdentityProviderResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: IdentityProviderRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { query: { type?: string } }
            output: IdentityProviderResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { query: { type?: string } }; output: Errors; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/identity-provider/link': {
      $post:
        | {
            input: { json: IdentityProviderLinkRequest }
            output: IdentityProviderLinkResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: IdentityProviderLinkRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: {
              query: {
                identityProviderId?: string
                identityProviderUserId?: string
                userId?: string
              }
            }
            output: IdentityProviderLinkResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                identityProviderId?: string
                identityProviderUserId?: string
                userId?: string
              }
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: {
              query: {
                identityProviderId?: string
                userId?: string
                identityProviderUserId?: string
              }
            }
            output: IdentityProviderLinkResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                identityProviderId?: string
                userId?: string
                identityProviderUserId?: string
              }
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/identity-provider/link/pending/:pendingLinkId': {
      $get:
        | {
            input: { param: { pendingLinkId: string } } & { query: { userId?: string } }
            output: IdentityProviderPendingLinkResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pendingLinkId: string } } & { query: { userId?: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/identity-provider/login': {
      $post:
        | {
            input: { header: { 'X-FusionAuth-TenantId'?: string } } & {
              json: IdentityProviderLoginRequest
            }
            output: LoginResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-FusionAuth-TenantId'?: string } } & {
              json: IdentityProviderLoginRequest
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/identity-provider/lookup': {
      $get:
        | {
            input: { query: { domain?: string; tenantId?: string } }
            output: LookupResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { domain?: string; tenantId?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/api/identity-provider/search': {
      $post:
        | {
            input: { json: IdentityProviderSearchRequest }
            output: IdentityProviderSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: IdentityProviderSearchRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: {
              query: {
                applicationId?: string
                name?: string
                numberOfResults?: string
                orderBy?: string
                startRow?: string
                tenantId?: string
                type?: string
              }
            }
            output: IdentityProviderSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                applicationId?: string
                name?: string
                numberOfResults?: string
                orderBy?: string
                startRow?: string
                tenantId?: string
                type?: string
              }
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/identity-provider/start': {
      $post:
        | {
            input: { json: IdentityProviderStartLoginRequest }
            output: IdentityProviderStartLoginResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: IdentityProviderStartLoginRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/identity-provider/test': {
      $get:
        | {
            input: { query: { connectionTestId?: string } }
            output: IdentityProviderConnectionTestResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { connectionTestId?: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { json: IdentityProviderConnectionTestRequest }
            output: IdentityProviderConnectionTestResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: IdentityProviderConnectionTestRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/identity-provider/:identityProviderId': {
      $post:
        | {
            input: { param: { identityProviderId: string } } & { json: IdentityProviderRequest }
            output: IdentityProviderResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { identityProviderId: string } } & { json: IdentityProviderRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { identityProviderId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { identityProviderId: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { identityProviderId: string } } & { json: IdentityProviderRequest }
            output: IdentityProviderResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { identityProviderId: string } } & { json: IdentityProviderRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { identityProviderId: string } }
            output: IdentityProviderResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { identityProviderId: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { identityProviderId: string } } & { json: IdentityProviderRequest }
            output: IdentityProviderResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { identityProviderId: string } } & { json: IdentityProviderRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/identity/verify': {
      $post:
        | { input: { json: VerifyRequest }; output: {}; outputFormat: string; status: 200 }
        | { input: { json: VerifyRequest }; output: Errors; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/identity/verify/complete': {
      $post:
        | {
            input: { json: VerifyCompleteRequest }
            output: VerifyCompleteResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: VerifyCompleteRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/identity/verify/send': {
      $post:
        | { input: { json: VerifySendRequest }; output: {}; outputFormat: string; status: 200 }
        | { input: { json: VerifySendRequest }; output: Errors; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/identity/verify/start': {
      $post:
        | {
            input: { json: VerifyStartRequest }
            output: VerifyStartResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: VerifyStartRequest }; output: Errors; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/integration': {
      $patch:
        | {
            input: { json: IntegrationRequest }
            output: IntegrationResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: IntegrationRequest }; output: Errors; outputFormat: 'json'; status: 200 }
      $put:
        | {
            input: { json: IntegrationRequest }
            output: IntegrationResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: IntegrationRequest }; output: Errors; outputFormat: 'json'; status: 200 }
      $get:
        | { input: {}; output: IntegrationResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/ip-acl': {
      $post:
        | {
            input: { json: IPAccessControlListRequest }
            output: IPAccessControlListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: IPAccessControlListRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/ip-acl/search': {
      $post:
        | {
            input: { json: IPAccessControlListSearchRequest }
            output: IPAccessControlListSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: IPAccessControlListSearchRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: {
              query: {
                name?: string
                numberOfResults?: string
                orderBy?: string
                startRow?: string
              }
            }
            output: IPAccessControlListSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                name?: string
                numberOfResults?: string
                orderBy?: string
                startRow?: string
              }
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/ip-acl/:accessControlListId': {
      $post:
        | {
            input: { param: { accessControlListId: string } } & { json: IPAccessControlListRequest }
            output: IPAccessControlListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { accessControlListId: string } } & { json: IPAccessControlListRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { accessControlListId: string } } & { json: IPAccessControlListRequest }
            output: IPAccessControlListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { accessControlListId: string } } & { json: IPAccessControlListRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { accessControlListId: string } } & { json: IPAccessControlListRequest }
            output: IPAccessControlListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { accessControlListId: string } } & { json: IPAccessControlListRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/ip-acl/:ipAccessControlListId': {
      $delete:
        | {
            input: { param: { ipAccessControlListId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { ipAccessControlListId: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { ipAccessControlListId: string } }
            output: IPAccessControlListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { ipAccessControlListId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/api/jwt/issue': {
      $get:
        | {
            input: { query: { applicationId?: string; refreshToken?: string } }
            output: IssueResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { applicationId?: string; refreshToken?: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/jwt/public-key': {
      $get:
        | {
            input: { query: { applicationId?: string; kid?: string } }
            output: PublicKeyResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { applicationId?: string; kid?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/api/jwt/reconcile': {
      $post:
        | {
            input: { json: IdentityProviderLoginRequest }
            output: LoginResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: IdentityProviderLoginRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/jwt/refresh': {
      $post:
        | {
            input: { json: RefreshRequest }
            output: JWTRefreshResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: RefreshRequest }; output: Errors; outputFormat: 'json'; status: 200 }
      $get:
        | {
            input: { query: { userId?: string } }
            output: RefreshTokenResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { userId?: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { query: { userId?: string; applicationId?: string; token?: string } } & {
              json: RefreshTokenRevokeRequest
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { query: { userId?: string; applicationId?: string; token?: string } } & {
              json: RefreshTokenRevokeRequest
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/jwt/refresh/:tokenId': {
      $get:
        | {
            input: { param: { tokenId: string } }
            output: RefreshTokenResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tokenId: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | { input: { param: { tokenId: string } }; output: {}; outputFormat: string; status: 200 }
        | {
            input: { param: { tokenId: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/jwt/validate': {
      $get:
        | { input: {}; output: ValidateResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/jwt/vend': {
      $post:
        | {
            input: { json: JWTVendRequest }
            output: JWTVendResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: JWTVendRequest }; output: Errors; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/key': {
      $get:
        | { input: {}; output: KeyResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/key/generate': {
      $post:
        | { input: { json: KeyRequest }; output: KeyResponse; outputFormat: 'json'; status: 200 }
        | { input: { json: KeyRequest }; output: Errors; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/key/generate/:keyId': {
      $post:
        | {
            input: { param: { keyId: string } } & { json: KeyRequest }
            output: KeyResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { keyId: string } } & { json: KeyRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/key/import': {
      $post:
        | { input: { json: KeyRequest }; output: KeyResponse; outputFormat: 'json'; status: 200 }
        | { input: { json: KeyRequest }; output: Errors; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/key/import/:keyId': {
      $post:
        | {
            input: { param: { keyId: string } } & { json: KeyRequest }
            output: KeyResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { keyId: string } } & { json: KeyRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/key/search': {
      $post:
        | {
            input: { json: KeySearchRequest }
            output: KeySearchResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: KeySearchRequest }; output: Errors; outputFormat: 'json'; status: 200 }
      $get:
        | {
            input: {
              query: {
                algorithm?: string
                name?: string
                numberOfResults?: string
                orderBy?: string
                startRow?: string
                type?: string
              }
            }
            output: KeySearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                algorithm?: string
                name?: string
                numberOfResults?: string
                orderBy?: string
                startRow?: string
                type?: string
              }
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/key/:keyId': {
      $delete:
        | { input: { param: { keyId: string } }; output: {}; outputFormat: string; status: 200 }
        | { input: { param: { keyId: string } }; output: Errors; outputFormat: 'json'; status: 200 }
      $get:
        | {
            input: { param: { keyId: string } }
            output: KeyResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { keyId: string } }; output: Errors; outputFormat: 'json'; status: 200 }
      $put:
        | {
            input: { param: { keyId: string } } & { json: KeyRequest }
            output: KeyResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { keyId: string } } & { json: KeyRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/lambda': {
      $post:
        | {
            input: { json: LambdaRequest }
            output: LambdaResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: LambdaRequest }; output: Errors; outputFormat: 'json'; status: 200 }
      $get:
        | {
            input: { query: { type?: string } }
            output: LambdaResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { query: { type?: string } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/lambda/search': {
      $post:
        | {
            input: { json: LambdaSearchRequest }
            output: LambdaSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: LambdaSearchRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/lambda/:lambdaId': {
      $post:
        | {
            input: { param: { lambdaId: string } } & { json: LambdaRequest }
            output: LambdaResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { lambdaId: string } } & { json: LambdaRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | { input: { param: { lambdaId: string } }; output: {}; outputFormat: string; status: 200 }
        | {
            input: { param: { lambdaId: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { lambdaId: string } } & { json: LambdaRequest }
            output: LambdaResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { lambdaId: string } } & { json: LambdaRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { lambdaId: string } }
            output: LambdaResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { lambdaId: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { lambdaId: string } } & { json: LambdaRequest }
            output: LambdaResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { lambdaId: string } } & { json: LambdaRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/login': {
      $post:
        | {
            input: { header: { 'X-FusionAuth-TenantId'?: string } } & { json: LoginRequest }
            output: LoginResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-FusionAuth-TenantId'?: string } } & { json: LoginRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { header: { 'X-FusionAuth-TenantId'?: string } } & { json: LoginPingRequest }
            output: LoginResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-FusionAuth-TenantId'?: string } } & { json: LoginPingRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/login/:userId/:applicationId': {
      $put:
        | {
            input: { param: { userId: string; applicationId: string } } & {
              query: { ipAddress?: string }
            } & { header: { 'X-FusionAuth-TenantId'?: string } }
            output: LoginResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string; applicationId: string } } & {
              query: { ipAddress?: string }
            } & { header: { 'X-FusionAuth-TenantId'?: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/logout': {
      $post:
        | {
            input: { query: { global?: string; refreshToken?: string } } & { json: LogoutRequest }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { query: { global?: string; refreshToken?: string } } & { json: LogoutRequest }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/api/message/template': {
      $post:
        | {
            input: { json: MessageTemplateRequest }
            output: MessageTemplateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: MessageTemplateRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | { input: {}; output: MessageTemplateResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/message/template/preview': {
      $post:
        | {
            input: { json: PreviewMessageTemplateRequest }
            output: PreviewMessageTemplateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: PreviewMessageTemplateRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/message/template/:messageTemplateId': {
      $post:
        | {
            input: { param: { messageTemplateId: string } } & { json: MessageTemplateRequest }
            output: MessageTemplateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { messageTemplateId: string } } & { json: MessageTemplateRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { messageTemplateId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { messageTemplateId: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { messageTemplateId: string } } & { json: MessageTemplateRequest }
            output: MessageTemplateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { messageTemplateId: string } } & { json: MessageTemplateRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { messageTemplateId: string } }
            output: MessageTemplateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { messageTemplateId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
      $put:
        | {
            input: { param: { messageTemplateId: string } } & { json: MessageTemplateRequest }
            output: MessageTemplateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { messageTemplateId: string } } & { json: MessageTemplateRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/messenger': {
      $post:
        | {
            input: { json: MessengerRequest }
            output: MessengerResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: MessengerRequest }; output: Errors; outputFormat: 'json'; status: 200 }
      $get:
        | { input: {}; output: MessengerResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/messenger/:messengerId': {
      $post:
        | {
            input: { param: { messengerId: string } } & { json: MessengerRequest }
            output: MessengerResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { messengerId: string } } & { json: MessengerRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { messengerId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { messengerId: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { messengerId: string } } & { json: MessengerRequest }
            output: MessengerResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { messengerId: string } } & { json: MessengerRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { messengerId: string } }
            output: MessengerResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { messengerId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
      $put:
        | {
            input: { param: { messengerId: string } } & { json: MessengerRequest }
            output: MessengerResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { messengerId: string } } & { json: MessengerRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/passwordless/login': {
      $post:
        | {
            input: { json: PasswordlessLoginRequest }
            output: LoginResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: PasswordlessLoginRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/passwordless/send': {
      $post:
        | {
            input: { json: PasswordlessSendRequest }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { json: PasswordlessSendRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/passwordless/start': {
      $post:
        | {
            input: { json: PasswordlessStartRequest }
            output: PasswordlessStartResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: PasswordlessStartRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/reactor': {
      $post:
        | { input: { json: ReactorRequest }; output: {}; outputFormat: string; status: 200 }
        | { input: { json: ReactorRequest }; output: Errors; outputFormat: 'json'; status: 200 }
      $delete:
        | { input: {}; output: {}; outputFormat: string; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
      $put:
        | { input: {}; output: {}; outputFormat: string; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
      $get:
        | { input: {}; output: ReactorResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/reactor/metrics': {
      $get:
        | { input: {}; output: ReactorMetricsResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/report/daily-active-user': {
      $get:
        | {
            input: { query: { applicationId?: string; start?: string; end?: string } }
            output: DailyActiveUserReportResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { applicationId?: string; start?: string; end?: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/report/login': {
      $get:
        | {
            input: {
              query: {
                applicationId?: string
                loginId?: string
                start?: string
                end?: string
                loginIdTypes?: unknown
                userId?: string
              }
            }
            output: LoginReportResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                applicationId?: string
                loginId?: string
                start?: string
                end?: string
                loginIdTypes?: unknown
                userId?: string
              }
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/report/monthly-active-user': {
      $get:
        | {
            input: { query: { applicationId?: string; start?: string; end?: string } }
            output: MonthlyActiveUserReportResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { applicationId?: string; start?: string; end?: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/report/registration': {
      $get:
        | {
            input: { query: { applicationId?: string; start?: string; end?: string } }
            output: RegistrationReportResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { applicationId?: string; start?: string; end?: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/report/totals': {
      $get:
        | {
            input: { query: { excludes?: unknown } }
            output: TotalsReportResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { excludes?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/api/status': {
      $get:
        | { input: {}; output: StatusResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/system-configuration': {
      $patch:
        | {
            input: { json: SystemConfigurationRequest }
            output: SystemConfigurationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: SystemConfigurationRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { json: SystemConfigurationRequest }
            output: SystemConfigurationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: SystemConfigurationRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | { input: {}; output: SystemConfigurationResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/system/audit-log': {
      $post:
        | {
            input: { json: AuditLogRequest }
            output: AuditLogResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: AuditLogRequest }; output: Errors; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/system/audit-log/search': {
      $post:
        | {
            input: { json: AuditLogSearchRequest }
            output: AuditLogSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: AuditLogSearchRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/system/audit-log/:auditLogId': {
      $get:
        | {
            input: { param: { auditLogId: string } }
            output: AuditLogResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { auditLogId: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/system/event-log/search': {
      $post:
        | {
            input: { json: EventLogSearchRequest }
            output: EventLogSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: EventLogSearchRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/system/event-log/:eventLogId': {
      $get:
        | {
            input: { param: { eventLogId: string } }
            output: EventLogResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { eventLogId: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/system/login-record/search': {
      $post:
        | {
            input: { json: LoginRecordSearchRequest }
            output: LoginRecordSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: LoginRecordSearchRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/system/reindex': {
      $post:
        | { input: { json: ReindexRequest }; output: {}; outputFormat: string; status: 200 }
        | { input: { json: ReindexRequest }; output: Errors; outputFormat: 'json'; status: 200 }
      $get:
        | { input: {}; output: {}; outputFormat: string; status: 200 }
        | { input: {}; output: Errors; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/system/version': {
      $get:
        | { input: {}; output: VersionResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Errors; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/system/webhook-attempt-log/:webhookAttemptLogId': {
      $get:
        | {
            input: { param: { webhookAttemptLogId: string } }
            output: WebhookAttemptLogResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { webhookAttemptLogId: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/system/webhook-event-log/search': {
      $post:
        | {
            input: { json: WebhookEventLogSearchRequest }
            output: WebhookEventLogSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: WebhookEventLogSearchRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/system/webhook-event-log/:webhookEventLogId': {
      $get:
        | {
            input: { param: { webhookEventLogId: string } }
            output: WebhookEventLogResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { webhookEventLogId: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/tenant': {
      $post:
        | {
            input: { header: { 'X-FusionAuth-TenantId'?: string } } & { json: TenantRequest }
            output: TenantResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-FusionAuth-TenantId'?: string } } & { json: TenantRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { header: { 'X-FusionAuth-TenantId'?: string } }
            output: TenantResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-FusionAuth-TenantId'?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/api/tenant-manager': {
      $patch:
        | {
            input: { json: TenantManagerConfigurationRequest }
            output: TenantManagerConfigurationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: TenantManagerConfigurationRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { json: TenantManagerConfigurationRequest }
            output: TenantManagerConfigurationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: TenantManagerConfigurationRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: {}
            output: TenantManagerConfigurationResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/tenant-manager/identity-provider/:type': {
      $post:
        | {
            input: { param: { type: string } } & {
              json: TenantManagerIdentityProviderTypeConfigurationRequest
            }
            output: TenantManagerIdentityProviderTypeConfigurationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { type: string } } & {
              json: TenantManagerIdentityProviderTypeConfigurationRequest
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | { input: { param: { type: string } }; output: {}; outputFormat: string; status: 200 }
        | { input: { param: { type: string } }; output: Errors; outputFormat: 'json'; status: 200 }
      $patch:
        | {
            input: { param: { type: string } } & {
              json: TenantManagerIdentityProviderTypeConfigurationRequest
            }
            output: TenantManagerIdentityProviderTypeConfigurationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { type: string } } & {
              json: TenantManagerIdentityProviderTypeConfigurationRequest
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { type: string } } & {
              json: TenantManagerIdentityProviderTypeConfigurationRequest
            }
            output: TenantManagerIdentityProviderTypeConfigurationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { type: string } } & {
              json: TenantManagerIdentityProviderTypeConfigurationRequest
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/tenant/password-validation-rules': {
      $get:
        | { input: {}; output: PasswordValidationRulesResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/tenant/password-validation-rules/:tenantId': {
      $get:
        | {
            input: { param: { tenantId: string } }
            output: PasswordValidationRulesResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { tenantId: string } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/tenant/search': {
      $post:
        | {
            input: { json: TenantSearchRequest }
            output: TenantSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: TenantSearchRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/tenant/:tenantId': {
      $post:
        | {
            input: { param: { tenantId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: TenantRequest }
            output: TenantResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tenantId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: TenantRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { tenantId: string } } & { query: { async?: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: TenantDeleteRequest }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { tenantId: string } } & { query: { async?: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: TenantDeleteRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { tenantId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: TenantRequest }
            output: TenantResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tenantId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: TenantRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { tenantId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: TenantResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tenantId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { tenantId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: TenantRequest }
            output: TenantResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tenantId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: TenantRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/theme': {
      $post:
        | {
            input: { json: ThemeRequest }
            output: ThemeResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: ThemeRequest }; output: Errors; outputFormat: 'json'; status: 200 }
      $get:
        | { input: {}; output: ThemeResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/theme/search': {
      $post:
        | {
            input: { json: ThemeSearchRequest }
            output: ThemeSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: ThemeSearchRequest }; output: Errors; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/theme/:themeId': {
      $post:
        | {
            input: { param: { themeId: string } } & { json: ThemeRequest }
            output: ThemeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { themeId: string } } & { json: ThemeRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | { input: { param: { themeId: string } }; output: {}; outputFormat: string; status: 200 }
        | {
            input: { param: { themeId: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { themeId: string } } & { json: ThemeRequest }
            output: ThemeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { themeId: string } } & { json: ThemeRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { themeId: string } }
            output: ThemeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { themeId: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { themeId: string } } & { json: ThemeRequest }
            output: ThemeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { themeId: string } } & { json: ThemeRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/two-factor/login': {
      $post:
        | {
            input: { json: TwoFactorLoginRequest }
            output: LoginResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: TwoFactorLoginRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/two-factor/secret': {
      $get:
        | { input: {}; output: SecretResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/two-factor/send': {
      $post:
        | { input: { json: TwoFactorSendRequest }; output: {}; outputFormat: string; status: 200 }
        | {
            input: { json: TwoFactorSendRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/two-factor/send/:twoFactorId': {
      $post:
        | {
            input: { param: { twoFactorId: string } } & { json: TwoFactorSendRequest }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { twoFactorId: string } } & { json: TwoFactorSendRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/two-factor/start': {
      $post:
        | {
            input: { json: TwoFactorStartRequest }
            output: TwoFactorStartResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: TwoFactorStartRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/two-factor/status': {
      $post:
        | {
            input: { json: TwoFactorStatusRequest }
            output: TwoFactorStatusResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: TwoFactorStatusRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/two-factor/status/:twoFactorTrustId': {
      $get:
        | {
            input: { param: { twoFactorTrustId: string } } & {
              query: { userId?: string; applicationId?: string }
            }
            output: TwoFactorStatusResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { twoFactorTrustId: string } } & {
              query: { userId?: string; applicationId?: string }
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/user': {
      $post:
        | {
            input: { header: { 'X-FusionAuth-TenantId'?: string } } & { json: UserRequest }
            output: UserResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-FusionAuth-TenantId'?: string } } & { json: UserRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: {
              query: {
                verificationId?: string
                username?: string
                loginId?: string
                loginIdTypes?: unknown
                email?: string
                changePasswordId?: string
              }
            } & { header: { 'X-FusionAuth-TenantId'?: string } }
            output: UserResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                verificationId?: string
                username?: string
                loginId?: string
                loginIdTypes?: unknown
                email?: string
                changePasswordId?: string
              }
            } & { header: { 'X-FusionAuth-TenantId'?: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/user-action': {
      $post:
        | {
            input: { header: { 'X-FusionAuth-TenantId'?: string } } & { json: UserActionRequest }
            output: UserActionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-FusionAuth-TenantId'?: string } } & { json: UserActionRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { query: { inactive?: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: UserActionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { inactive?: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/api/user-action-reason': {
      $post:
        | {
            input: { json: UserActionReasonRequest }
            output: UserActionReasonResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: UserActionReasonRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | { input: {}; output: UserActionReasonResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/user-action-reason/:userActionReasonId': {
      $post:
        | {
            input: { param: { userActionReasonId: string } } & { json: UserActionReasonRequest }
            output: UserActionReasonResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userActionReasonId: string } } & { json: UserActionReasonRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { userActionReasonId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { userActionReasonId: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { userActionReasonId: string } } & { json: UserActionReasonRequest }
            output: UserActionReasonResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userActionReasonId: string } } & { json: UserActionReasonRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { userActionReasonId: string } }
            output: UserActionReasonResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userActionReasonId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
      $put:
        | {
            input: { param: { userActionReasonId: string } } & { json: UserActionReasonRequest }
            output: UserActionReasonResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userActionReasonId: string } } & { json: UserActionReasonRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/user-action/:userActionId': {
      $post:
        | {
            input: { param: { userActionId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: UserActionRequest }
            output: UserActionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userActionId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: UserActionRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { userActionId: string } } & { query: { hardDelete?: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { userActionId: string } } & { query: { hardDelete?: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { userActionId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: UserActionRequest }
            output: UserActionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userActionId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: UserActionRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { userActionId: string } } & { query: { reactivate?: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: UserActionRequest }
            output: UserActionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userActionId: string } } & { query: { reactivate?: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: UserActionRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { userActionId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: UserActionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userActionId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/api/user/action': {
      $post:
        | {
            input: { json: ActionRequest }
            output: ActionResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: ActionRequest }; output: Errors; outputFormat: 'json'; status: 200 }
      $get:
        | {
            input: { query: { userId?: string; active?: string; preventingLogin?: string } }
            output: ActionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { userId?: string; active?: string; preventingLogin?: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/user/action/:actionId': {
      $delete:
        | {
            input: { param: { actionId: string } } & { json: ActionRequest }
            output: ActionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { actionId: string } } & { json: ActionRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { actionId: string } } & { json: ActionRequest }
            output: ActionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { actionId: string } } & { json: ActionRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { actionId: string } }
            output: ActionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { actionId: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/user/bulk': {
      $delete:
        | {
            input: { query: { userId?: string; dryRun?: string; hardDelete?: string } } & {
              json: UserDeleteRequest
            }
            output: UserDeleteResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { userId?: string; dryRun?: string; hardDelete?: string } } & {
              json: UserDeleteRequest
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/user/change-password': {
      $post:
        | {
            input: { json: ChangePasswordRequest }
            output: ChangePasswordResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: ChangePasswordRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { query: { loginId?: string; loginIdTypes?: unknown; ipAddress?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { query: { loginId?: string; loginIdTypes?: unknown; ipAddress?: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/user/change-password/:changePasswordId': {
      $post:
        | {
            input: { param: { changePasswordId: string } } & { json: ChangePasswordRequest }
            output: ChangePasswordResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { changePasswordId: string } } & { json: ChangePasswordRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { changePasswordId: string } } & { query: { ipAddress?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { changePasswordId: string } } & { query: { ipAddress?: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/user/comment': {
      $post:
        | {
            input: { header: { 'X-FusionAuth-TenantId'?: string } } & { json: UserCommentRequest }
            output: UserCommentResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-FusionAuth-TenantId'?: string } } & { json: UserCommentRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/user/comment/search': {
      $post:
        | {
            input: { json: UserCommentSearchRequest }
            output: UserCommentSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: UserCommentSearchRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/user/comment/:userId': {
      $get:
        | {
            input: { param: { userId: string } } & { header: { 'X-FusionAuth-TenantId'?: string } }
            output: UserCommentResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string } } & { header: { 'X-FusionAuth-TenantId'?: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/user/consent': {
      $post:
        | {
            input: { json: UserConsentRequest }
            output: UserConsentResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: UserConsentRequest }; output: Errors; outputFormat: 'json'; status: 200 }
      $get:
        | {
            input: { query: { userId?: string } }
            output: UserConsentResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { query: { userId?: string } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/user/consent/:userConsentId': {
      $post:
        | {
            input: { param: { userConsentId: string } } & { json: UserConsentRequest }
            output: UserConsentResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userConsentId: string } } & { json: UserConsentRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { userConsentId: string } } & { json: UserConsentRequest }
            output: UserConsentResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userConsentId: string } } & { json: UserConsentRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { userConsentId: string } }
            output: UserConsentResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userConsentId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
      $delete:
        | {
            input: { param: { userConsentId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { userConsentId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
      $put:
        | {
            input: { param: { userConsentId: string } } & { json: UserConsentRequest }
            output: UserConsentResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userConsentId: string } } & { json: UserConsentRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/user/family': {
      $post:
        | {
            input: { header: { 'X-FusionAuth-TenantId'?: string } } & { json: FamilyRequest }
            output: FamilyResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-FusionAuth-TenantId'?: string } } & { json: FamilyRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { query: { userId?: string } } & { header: { 'X-FusionAuth-TenantId'?: string } }
            output: FamilyResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { userId?: string } } & { header: { 'X-FusionAuth-TenantId'?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/api/user/family/pending': {
      $get:
        | {
            input: { query: { parentEmail?: string } }
            output: PendingResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { parentEmail?: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/user/family/request': {
      $post:
        | { input: { json: FamilyEmailRequest }; output: {}; outputFormat: string; status: 200 }
        | { input: { json: FamilyEmailRequest }; output: Errors; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/user/family/:familyId': {
      $put:
        | {
            input: { param: { familyId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: FamilyRequest }
            output: FamilyResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { familyId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: FamilyRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { familyId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: FamilyRequest }
            output: FamilyResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { familyId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: FamilyRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { familyId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: FamilyResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { familyId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/api/user/family/:familyId/:userId': {
      $delete:
        | {
            input: { param: { familyId: string; userId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { familyId: string; userId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/user/forgot-password': {
      $post:
        | {
            input: { json: ForgotPasswordRequest }
            output: ForgotPasswordResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: ForgotPasswordRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/user/import': {
      $post:
        | { input: { json: ImportRequest }; output: {}; outputFormat: string; status: 200 }
        | { input: { json: ImportRequest }; output: Errors; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/user/recent-login': {
      $get:
        | {
            input: { query: { userId?: string; offset?: string; limit?: string } }
            output: RecentLoginResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { userId?: string; offset?: string; limit?: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/user/refresh-token/import': {
      $post:
        | {
            input: { json: RefreshTokenImportRequest }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { json: RefreshTokenImportRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/user/registration': {
      $post:
        | {
            input: { header: { 'X-FusionAuth-TenantId'?: string } } & { json: RegistrationRequest }
            output: RegistrationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-FusionAuth-TenantId'?: string } } & { json: RegistrationRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/user/registration/:userId': {
      $patch:
        | {
            input: { param: { userId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: RegistrationRequest }
            output: RegistrationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: RegistrationRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { userId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: RegistrationRequest }
            output: RegistrationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: RegistrationRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { userId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: RegistrationRequest }
            output: RegistrationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: RegistrationRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/user/registration/:userId/:applicationId': {
      $delete:
        | {
            input: { param: { userId: string; applicationId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: RegistrationDeleteRequest }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { userId: string; applicationId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: RegistrationDeleteRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { userId: string; applicationId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: RegistrationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string; applicationId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/user/search': {
      $get:
        | {
            input: { query: { ids?: string } }
            output: SearchResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { query: { ids?: string } }; output: Errors; outputFormat: 'json'; status: 200 }
      $post:
        | {
            input: { json: SearchRequest }
            output: SearchResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: SearchRequest }; output: Errors; outputFormat: 'json'; status: 200 }
      $put:
        | { input: {}; output: {}; outputFormat: string; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/user/two-factor/recovery-code/:userId': {
      $post:
        | {
            input: { param: { userId: string } }
            output: TwoFactorRecoveryCodeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { userId: string } }
            output: TwoFactorRecoveryCodeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/user/two-factor/:userId': {
      $delete:
        | {
            input: { param: { userId: string } } & {
              query: { methodId?: string; code?: string }
            } & { json: TwoFactorDisableRequest }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { userId: string } } & {
              query: { methodId?: string; code?: string }
            } & { json: TwoFactorDisableRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { userId: string } } & { json: TwoFactorRequest }
            output: TwoFactorResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string } } & { json: TwoFactorRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { userId: string } } & { json: TwoFactorUpdateRequest }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { userId: string } } & { json: TwoFactorUpdateRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/user/verify-email': {
      $put:
        | {
            input: { query: { applicationId?: string; email?: string; sendVerifyEmail?: string } }
            output: VerifyEmailResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { applicationId?: string; email?: string; sendVerifyEmail?: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $post:
        | { input: { json: VerifyEmailRequest }; output: {}; outputFormat: string; status: 200 }
        | { input: { json: VerifyEmailRequest }; output: Errors; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/user/verify-registration': {
      $put:
        | {
            input: {
              query: { email?: string; applicationId?: string; sendVerifyPasswordEmail?: string }
            }
            output: VerifyRegistrationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { email?: string; applicationId?: string; sendVerifyPasswordEmail?: string }
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { json: VerifyRegistrationRequest }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { json: VerifyRegistrationRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/user/:userId': {
      $post:
        | {
            input: { param: { userId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: UserRequest }
            output: UserResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: UserRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { userId: string } } & { query: { hardDelete?: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: UserDeleteSingleRequest }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { userId: string } } & { query: { hardDelete?: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: UserDeleteSingleRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { userId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: UserRequest }
            output: UserResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: UserRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { userId: string } } & { query: { reactivate?: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: UserRequest }
            output: UserResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string } } & { query: { reactivate?: string } } & {
              header: { 'X-FusionAuth-TenantId'?: string }
            } & { json: UserRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { userId: string } } & { header: { 'X-FusionAuth-TenantId'?: string } }
            output: UserResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string } } & { header: { 'X-FusionAuth-TenantId'?: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/webauthn': {
      $delete:
        | { input: { query: { userId?: string } }; output: {}; outputFormat: string; status: 200 }
        | {
            input: { query: { userId?: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { query: { userId?: string } }
            output: WebAuthnCredentialResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { userId?: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/webauthn/assert': {
      $post:
        | {
            input: { json: WebAuthnLoginRequest }
            output: WebAuthnAssertResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: WebAuthnLoginRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/webauthn/import': {
      $post:
        | {
            input: { json: WebAuthnCredentialImportRequest }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { json: WebAuthnCredentialImportRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/webauthn/login': {
      $post:
        | {
            input: { json: WebAuthnLoginRequest }
            output: LoginResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: WebAuthnLoginRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/webauthn/register/complete': {
      $post:
        | {
            input: { json: WebAuthnRegisterCompleteRequest }
            output: WebAuthnRegisterCompleteResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: WebAuthnRegisterCompleteRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/webauthn/register/start': {
      $post:
        | {
            input: { json: WebAuthnRegisterStartRequest }
            output: WebAuthnRegisterStartResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: WebAuthnRegisterStartRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/webauthn/start': {
      $post:
        | {
            input: { json: WebAuthnStartRequest }
            output: WebAuthnStartResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: WebAuthnStartRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/webauthn/:id': {
      $delete:
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 200 }
        | { input: { param: { id: string } }; output: Errors; outputFormat: 'json'; status: 200 }
      $get:
        | {
            input: { param: { id: string } }
            output: WebAuthnCredentialResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: string } }; output: Errors; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/webhook': {
      $post:
        | {
            input: { json: WebhookRequest }
            output: WebhookResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: WebhookRequest }; output: Errors; outputFormat: 'json'; status: 200 }
      $get:
        | { input: {}; output: WebhookResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/webhook/search': {
      $post:
        | {
            input: { json: WebhookSearchRequest }
            output: WebhookSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: WebhookSearchRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: {
              query: {
                description?: string
                numberOfResults?: string
                orderBy?: string
                startRow?: string
                tenantId?: string
                url?: string
              }
            }
            output: WebhookSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                description?: string
                numberOfResults?: string
                orderBy?: string
                startRow?: string
                tenantId?: string
                url?: string
              }
            }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/webhook/:webhookId': {
      $post:
        | {
            input: { param: { webhookId: string } } & { json: WebhookRequest }
            output: WebhookResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { webhookId: string } } & { json: WebhookRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | { input: { param: { webhookId: string } }; output: {}; outputFormat: string; status: 200 }
        | {
            input: { param: { webhookId: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { webhookId: string } } & { json: WebhookRequest }
            output: WebhookResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { webhookId: string } } & { json: WebhookRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { webhookId: string } }
            output: WebhookResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { webhookId: string } }; output: {}; outputFormat: string; status: 200 }
      $put:
        | {
            input: { param: { webhookId: string } } & { json: WebhookRequest }
            output: WebhookResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { webhookId: string } } & { json: WebhookRequest }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/oauth2/device/approve': {
      $post:
        | {
            input: { form: { client_id?: string; client_secret?: string; user_code?: string } }
            output: DeviceApprovalResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { form: { client_id?: string; client_secret?: string; user_code?: string } }
            output: Errors
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/oauth2/device/user-code': {
      $post:
        | { input: {}; output: {}; outputFormat: string; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/oauth2/device/validate': {
      $get:
        | {
            input: { query: { user_code?: string; client_id?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { query: { user_code?: string; client_id?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/oauth2/device_authorize': {
      $post:
        | {
            input: { form: { client_id?: string; client_secret?: string; scope?: string } }
            output: DeviceResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { form: { client_id?: string; client_secret?: string; scope?: string } }
            output: OAuthError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/oauth2/introspect': {
      $post:
        | {
            input: { form: { token?: string } }
            output: IntrospectResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { form: { token?: string } }
            output: OAuthError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/oauth2/token': {
      $post:
        | {
            input: {
              form: {
                username?: string
                password?: string
                client_id?: string
                client_secret?: string
                grant_type?: string
                scope?: string
                user_code?: string
              }
            }
            output: AccessToken
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              form: {
                username?: string
                password?: string
                client_id?: string
                client_secret?: string
                grant_type?: string
                scope?: string
                user_code?: string
              }
            }
            output: OAuthError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/oauth2/userinfo': {
      $get:
        | { input: {}; output: UserinfoResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: OAuthError; outputFormat: 'json'; status: 200 }
    }
  },
  '/'
>
export default routes
