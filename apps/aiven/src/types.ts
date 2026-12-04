type AIGatewayKeyCreateRequestBody = {
  budget?: { [key: string]: unknown }
  description?: string
  expiry_time?: string
  name: string
  owner_user_id?: string
}
type AIGatewayKeyCreateResponse = {
  budget?: { [key: string]: unknown }
  create_time: string
  description?: string
  expiry_time?: string
  key: string
  key_id: string
  key_suffix: string
  name: string
  owner: { is_application_user?: boolean; real_name?: string; user_email?: string; user_id: string }
  owner_user_id: string
  revocation_time?: string
  spend?: { daily_spent_usd: string; metered_until?: string; monthly_spent_usd: string }
}
type AIGatewayKeyListResponse = {
  default_key_budget?: {
    daily: {
      amount_usd: string
      effective_usd: string
      mode: 'limit' | 'inherit' | 'ordinary' | 'exception' | 'unlimited'
      source: 'own' | 'default' | 'none' | 'unavailable'
    }
    monthly: {
      amount_usd: string
      effective_usd: string
      mode: 'limit' | 'inherit' | 'ordinary' | 'exception' | 'unlimited'
      source: 'own' | 'default' | 'none' | 'unavailable'
    }
  }
  first?: string
  keys: {
    budget?: { [key: string]: unknown }
    create_time: string
    description?: string
    expiry_time?: string
    key_id: string
    key_suffix: string
    name: string
    owner: {
      is_application_user?: boolean
      real_name?: string
      user_email?: string
      user_id: string
    }
    owner_user_id: string
    revocation_time?: string
    spend?: { daily_spent_usd: string; metered_until?: string; monthly_spent_usd: string }
  }[]
  last?: string
  next?: string
  prev?: string
}
type AIGatewayKeyGetResponse = {
  key: {
    budget?: { [key: string]: unknown }
    create_time: string
    description?: string
    expiry_time?: string
    key_id: string
    key_suffix: string
    name: string
    owner: {
      is_application_user?: boolean
      real_name?: string
      user_email?: string
      user_id: string
    }
    owner_user_id: string
    revocation_time?: string
    spend?: { daily_spent_usd: string; metered_until?: string; monthly_spent_usd: string }
  }
}
type AIGatewayKeyUpdateRequestBody = {
  budget?: { [key: string]: unknown }
  description?: string
  name?: string
  owner_user_id?: string
}
type AIGatewayKeyUpdateResponse = {
  budget?: { [key: string]: unknown }
  create_time: string
  description?: string
  expiry_time?: string
  key_id: string
  key_suffix: string
  name: string
  owner: { is_application_user?: boolean; real_name?: string; user_email?: string; user_id: string }
  owner_user_id: string
  revocation_time?: string
  spend?: { daily_spent_usd: string; metered_until?: string; monthly_spent_usd: string }
}
type AIGatewayKeyOwnerListResponse = {
  first?: string
  last?: string
  next?: string
  owners: {
    is_application_user?: boolean
    real_name?: string
    user_email?: string
    user_id: string
  }[]
  prev?: string
}
type AIGatewayModelListResponse = {
  models: {
    cache_read_usd_per_million_tokens: number
    cache_write_usd_per_million_tokens: number
    context_window_tokens: number
    creator: string
    featured: boolean
    input_usd_per_million_tokens: number
    model_name: string
    output_usd_per_million_tokens: number
    provider: string
  }[]
}
type AIGatewayOrganizationBudgetSetRequestBody = {
  default_key_budget?: { [key: string]: unknown }
  default_owner_budget?: { [key: string]: unknown }
  default_project_budget?: { [key: string]: unknown }
  organization_budget?: { [key: string]: unknown }
}
type AIGatewayOrganizationBudgetSetResponse = {
  configured: boolean
  default_key_budget: {
    daily: {
      amount_usd: string
      effective_usd: string
      mode: 'limit' | 'inherit' | 'ordinary' | 'exception' | 'unlimited'
      source: 'own' | 'default' | 'none' | 'unavailable'
    }
    monthly: {
      amount_usd: string
      effective_usd: string
      mode: 'limit' | 'inherit' | 'ordinary' | 'exception' | 'unlimited'
      source: 'own' | 'default' | 'none' | 'unavailable'
    }
  }
  default_owner_budget: { [key: string]: unknown }
  default_project_budget: { [key: string]: unknown }
  organization_budget: { [key: string]: unknown }
}
type AIGatewayOrganizationBudgetsGetResponse = {
  configured: boolean
  credits?: { charged_usd: string; granted_usd: string; remaining_usd: string }
  default_key_budget: {
    daily: {
      amount_usd: string
      effective_usd: string
      mode: 'limit' | 'inherit' | 'ordinary' | 'exception' | 'unlimited'
      source: 'own' | 'default' | 'none' | 'unavailable'
    }
    monthly: {
      amount_usd: string
      effective_usd: string
      mode: 'limit' | 'inherit' | 'ordinary' | 'exception' | 'unlimited'
      source: 'own' | 'default' | 'none' | 'unavailable'
    }
  }
  default_owner_budget: { [key: string]: unknown }
  default_project_budget: { [key: string]: unknown }
  metered_until?: string
  organization_budget: {
    daily: {
      amount_usd: string
      effective_usd: string
      mode: 'limit' | 'inherit' | 'ordinary' | 'exception' | 'unlimited'
      source: 'own' | 'default' | 'none' | 'unavailable'
    }
    daily_spent_usd: string
    monthly: {
      amount_usd: string
      effective_usd: string
      mode: 'limit' | 'inherit' | 'ordinary' | 'exception' | 'unlimited'
      source: 'own' | 'default' | 'none' | 'unavailable'
    }
    monthly_spent_usd: string
  }
  owners: {
    active_key_count: number
    daily: {
      amount_usd: string
      effective_usd: string
      mode: 'limit' | 'inherit' | 'ordinary' | 'exception' | 'unlimited'
      source: 'own' | 'default' | 'none' | 'unavailable'
    }
    daily_spent_usd: string
    monthly: {
      amount_usd: string
      effective_usd: string
      mode: 'limit' | 'inherit' | 'ordinary' | 'exception' | 'unlimited'
      source: 'own' | 'default' | 'none' | 'unavailable'
    }
    monthly_spent_usd: string
    owner: {
      is_application_user?: boolean
      real_name?: string
      user_email?: string
      user_id: string
    }
    owner_user_id: string
    project_ids: string[]
  }[]
  projects: {
    active_key_count: number
    billing_group_id?: string
    daily: {
      amount_usd: string
      effective_usd: string
      mode: 'limit' | 'inherit' | 'ordinary' | 'exception' | 'unlimited'
      source: 'own' | 'default' | 'none' | 'unavailable'
    }
    daily_spent_usd: string
    monthly: {
      amount_usd: string
      effective_usd: string
      mode: 'limit' | 'inherit' | 'ordinary' | 'exception' | 'unlimited'
      source: 'own' | 'default' | 'none' | 'unavailable'
    }
    monthly_spent_usd: string
    project_id: string
    project_name?: string
  }[]
}
type AIGatewayOrganizationKeyBudgetsUpdateRequestBody = {
  key_ids?: string[]
  owner_user_id?: string
}
type AIGatewayOrganizationKeyBudgetsUpdateResponse = { key_ids: string[] }
type AIGatewayOrganizationKeyListResponse = {
  keys: {
    budget?: { [key: string]: unknown }
    create_time: string
    description?: string
    expiry_time?: string
    key_id: string
    key_suffix: string
    name: string
    owner: {
      is_application_user?: boolean
      real_name?: string
      user_email?: string
      user_id: string
    }
    owner_user_id: string
    project_id: string
    project_name: string
    revocation_time?: string
    spend?: { daily_spent_usd: string; metered_until?: string; monthly_spent_usd: string }
  }[]
}
type AIGatewayOrganizationOwnerBudgetSetResponse = {
  daily: {
    amount_usd: string
    effective_usd: string
    mode: 'limit' | 'inherit' | 'ordinary' | 'exception' | 'unlimited'
    source: 'own' | 'default' | 'none' | 'unavailable'
  }
  monthly: {
    amount_usd: string
    effective_usd: string
    mode: 'limit' | 'inherit' | 'ordinary' | 'exception' | 'unlimited'
    source: 'own' | 'default' | 'none' | 'unavailable'
  }
  owner_user_id: string
}
type AIGatewayProjectBudgetGetResponse = {
  daily: {
    amount_usd: string
    effective_usd: string
    mode: 'limit' | 'inherit' | 'ordinary' | 'exception' | 'unlimited'
    source: 'own' | 'default' | 'none' | 'unavailable'
  }
  daily_spent_usd: string
  monthly: {
    amount_usd: string
    effective_usd: string
    mode: 'limit' | 'inherit' | 'ordinary' | 'exception' | 'unlimited'
    source: 'own' | 'default' | 'none' | 'unavailable'
  }
  monthly_spent_usd: string
}
type AIGatewayProjectBudgetSetResponse = {
  daily: {
    amount_usd: string
    effective_usd: string
    mode: 'limit' | 'inherit' | 'ordinary' | 'exception' | 'unlimited'
    source: 'own' | 'default' | 'none' | 'unavailable'
  }
  daily_spent_usd: string
  monthly: {
    amount_usd: string
    effective_usd: string
    mode: 'limit' | 'inherit' | 'ordinary' | 'exception' | 'unlimited'
    source: 'own' | 'default' | 'none' | 'unavailable'
  }
  monthly_spent_usd: string
}
type AIGatewayUsageGetResponse = {
  usage: {
    cache_read_tokens: number
    cache_write_tokens: number
    estimated_cost_usd?: number
    input_tokens: number
    key_id?: string
    model_name: string
    output_tokens: number
    request_count: number
    timestamp: string
    total_tokens: number
    uncached_input_tokens: number
    usage_unchecked_request_count: number
    usage_unknown: {
      field:
        | 'input_tokens'
        | 'output_tokens'
        | 'total_tokens'
        | 'cache_read_tokens'
        | 'cache_write_tokens'
      request_count: number
    }[]
    usage_unknown_request_count: number
  }[]
}
type AccountAttachPaymentMethodResponse = {
  card: {
    brand: string
    card_id: string
    country: string
    country_code: string
    exp_month: number
    exp_year: number
    last4: string
    name: string
    organization_id?: string
    projects: string[]
  }
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type AccountPaymentMethodsListResponse = {
  cards: {
    brand: string
    card_id: string
    country: string
    country_code: string
    exp_month: number
    exp_year: number
    last4: string
    name: string
  }[]
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type AccountAuthenticationMethodCreateRequestBody = {
  auth_token_extend_when_used?: boolean
  auth_token_max_age_seconds?: number
  authentication_method_name: string
  authentication_method_type: 'internal' | 'saml'
  auto_join_team_id?: string
  auto_join_user_group_id?: string
  linked_domains?: { domain_id: string }[]
  saml_assertion_signed_enabled?: boolean
  saml_authn_requests_signed_enabled?: boolean
  saml_certificate?: string
  saml_digest_algorithm?: 'sha1' | 'sha256' | 'sha384' | 'sha512'
  saml_entity_id?: string
  saml_field_mapping?: {
    email?: string
    first_name?: string
    groups?: string
    identity?: string
    last_name?: string
    real_name?: string
  }
  saml_idp_login_allowed?: boolean
  saml_idp_url?: string
  saml_join_groups?: boolean
  saml_requested_authn_context_enabled?: boolean
  saml_signature_algorithm?: 'rsa-sha1' | 'dsa-sha1' | 'rsa-sha256' | 'rsa-sha384' | 'rsa-sha512'
  saml_variant?: 'adfs'
  scim_enabled?: boolean
}
type AccountAuthenticationMethodCreateResponse = {
  authentication_method: {
    account_id: string
    auth_token_extend_when_used?: boolean
    auth_token_max_age_seconds?: number
    authentication_method_enabled: boolean
    authentication_method_id: string
    authentication_method_name?: string
    authentication_method_type: 'internal' | 'saml'
    auto_join_team_id: string
    auto_join_user_group_id: string
    create_time: string
    delete_time: string
    internal_mcp_enabled?: boolean
    internal_mcp_read_only?: boolean
    organization_id?: string
    saml_acs_url?: string
    saml_assertion_signed_enabled?: boolean
    saml_authn_requests_signed_enabled?: boolean
    saml_cert?: 'adfs'
    saml_certificate?: string
    saml_certificate_issuer?: string
    saml_certificate_not_valid_after?: string
    saml_certificate_not_valid_before?: string
    saml_certificate_subject?: string
    saml_digest_algorithm?: 'sha1' | 'sha256' | 'sha384' | 'sha512'
    saml_entity_id?: string
    saml_field_mapping?: {
      email?: string
      first_name?: string
      groups?: string
      identity?: string
      last_name?: string
      real_name?: string
    }
    saml_idp_login_allowed?: boolean
    saml_idp_url?: string
    saml_join_groups?: boolean
    saml_metadata_url?: string
    saml_requested_authn_context_enabled?: boolean
    saml_signature_algorithm?: 'rsa-sha1' | 'dsa-sha1' | 'rsa-sha256' | 'rsa-sha384' | 'rsa-sha512'
    saml_sp_certificate?: string
    saml_variant?: 'adfs'
    scim_enabled?: boolean
    scim_url?: string
    state: 'active' | 'deleted' | 'pending_configuration'
    update_time: string
  }
}
type AccountAuthenticationMethodsListResponse = {
  authentication_methods: {
    account_id: string
    auth_token_extend_when_used?: boolean
    auth_token_max_age_seconds?: number
    authentication_method_enabled: boolean
    authentication_method_id: string
    authentication_method_name?: string
    authentication_method_type: 'internal' | 'saml'
    auto_join_team_id: string
    auto_join_user_group_id: string
    create_time: string
    delete_time: string
    internal_mcp_enabled?: boolean
    internal_mcp_read_only?: boolean
    organization_id?: string
    saml_acs_url?: string
    saml_assertion_signed_enabled?: boolean
    saml_authn_requests_signed_enabled?: boolean
    saml_cert?: 'adfs'
    saml_certificate?: string
    saml_certificate_issuer?: string
    saml_certificate_not_valid_after?: string
    saml_certificate_not_valid_before?: string
    saml_certificate_subject?: string
    saml_digest_algorithm?: 'sha1' | 'sha256' | 'sha384' | 'sha512'
    saml_entity_id?: string
    saml_field_mapping?: {
      email?: string
      first_name?: string
      groups?: string
      identity?: string
      last_name?: string
      real_name?: string
    }
    saml_idp_login_allowed?: boolean
    saml_idp_url?: string
    saml_join_groups?: boolean
    saml_metadata_url?: string
    saml_requested_authn_context_enabled?: boolean
    saml_signature_algorithm?: 'rsa-sha1' | 'dsa-sha1' | 'rsa-sha256' | 'rsa-sha384' | 'rsa-sha512'
    saml_sp_certificate?: string
    saml_variant?: 'adfs'
    scim_enabled?: boolean
    scim_url?: string
    state: 'active' | 'deleted' | 'pending_configuration'
    update_time: string
  }[]
}
type AccountAuthenticationMethodDeleteResponse = { message: string }
type AccountAuthenticationMethodGetResponse = {
  authentication_method: {
    account_id: string
    auth_token_extend_when_used?: boolean
    auth_token_max_age_seconds?: number
    authentication_method_enabled: boolean
    authentication_method_id: string
    authentication_method_name?: string
    authentication_method_type: 'internal' | 'saml'
    auto_join_team_id: string
    auto_join_user_group_id: string
    create_time: string
    delete_time: string
    internal_mcp_enabled?: boolean
    internal_mcp_read_only?: boolean
    organization_id?: string
    saml_acs_url?: string
    saml_assertion_signed_enabled?: boolean
    saml_authn_requests_signed_enabled?: boolean
    saml_cert?: 'adfs'
    saml_certificate?: string
    saml_certificate_issuer?: string
    saml_certificate_not_valid_after?: string
    saml_certificate_not_valid_before?: string
    saml_certificate_subject?: string
    saml_digest_algorithm?: 'sha1' | 'sha256' | 'sha384' | 'sha512'
    saml_entity_id?: string
    saml_field_mapping?: {
      email?: string
      first_name?: string
      groups?: string
      identity?: string
      last_name?: string
      real_name?: string
    }
    saml_idp_login_allowed?: boolean
    saml_idp_url?: string
    saml_join_groups?: boolean
    saml_metadata_url?: string
    saml_requested_authn_context_enabled?: boolean
    saml_signature_algorithm?: 'rsa-sha1' | 'dsa-sha1' | 'rsa-sha256' | 'rsa-sha384' | 'rsa-sha512'
    saml_sp_certificate?: string
    saml_variant?: 'adfs'
    scim_enabled?: boolean
    scim_url?: string
    state: 'active' | 'deleted' | 'pending_configuration'
    update_time: string
  }
}
type AccountAuthenticationMethodUpdateRequestBody = {
  auth_token_extend_when_used?: boolean
  auth_token_max_age_seconds?: number
  authentication_method_enabled?: boolean
  authentication_method_name?: string
  auto_join_team_id?: string
  auto_join_user_group_id?: string
  saml_assertion_signed_enabled?: boolean
  saml_authn_requests_signed_enabled?: boolean
  saml_certificate?: string
  saml_digest_algorithm?: 'sha1' | 'sha256' | 'sha384' | 'sha512'
  saml_entity_id?: string
  saml_field_mapping?: {
    email?: string
    first_name?: string
    groups?: string
    identity?: string
    last_name?: string
    real_name?: string
  }
  saml_idp_login_allowed?: boolean
  saml_idp_url?: string
  saml_join_groups?: boolean
  saml_requested_authn_context_enabled?: boolean
  saml_signature_algorithm?: 'rsa-sha1' | 'dsa-sha1' | 'rsa-sha256' | 'rsa-sha384' | 'rsa-sha512'
  saml_variant?: 'adfs'
  scim_enabled?: boolean
}
type AccountAuthenticationMethodUpdateResponse = {
  authentication_method: {
    account_id: string
    auth_token_extend_when_used?: boolean
    auth_token_max_age_seconds?: number
    authentication_method_enabled: boolean
    authentication_method_id: string
    authentication_method_name?: string
    authentication_method_type: 'internal' | 'saml'
    auto_join_team_id: string
    auto_join_user_group_id: string
    create_time: string
    delete_time: string
    internal_mcp_enabled?: boolean
    internal_mcp_read_only?: boolean
    organization_id?: string
    saml_acs_url?: string
    saml_assertion_signed_enabled?: boolean
    saml_authn_requests_signed_enabled?: boolean
    saml_cert?: 'adfs'
    saml_certificate?: string
    saml_certificate_issuer?: string
    saml_certificate_not_valid_after?: string
    saml_certificate_not_valid_before?: string
    saml_certificate_subject?: string
    saml_digest_algorithm?: 'sha1' | 'sha256' | 'sha384' | 'sha512'
    saml_entity_id?: string
    saml_field_mapping?: {
      email?: string
      first_name?: string
      groups?: string
      identity?: string
      last_name?: string
      real_name?: string
    }
    saml_idp_login_allowed?: boolean
    saml_idp_url?: string
    saml_join_groups?: boolean
    saml_metadata_url?: string
    saml_requested_authn_context_enabled?: boolean
    saml_signature_algorithm?: 'rsa-sha1' | 'dsa-sha1' | 'rsa-sha256' | 'rsa-sha384' | 'rsa-sha512'
    saml_sp_certificate?: string
    saml_variant?: 'adfs'
    scim_enabled?: boolean
    scim_url?: string
    state: 'active' | 'deleted' | 'pending_configuration'
    update_time: string
  }
}
type AccountBillingGroupListResponse = {
  account_billing_groups: {
    account_id: string
    account_name: string
    address_lines: string[]
    billing_address?: string
    billing_address_id: string
    billing_contact_emails: { email: string }[]
    billing_currency:
      | 'AUD'
      | 'CAD'
      | 'CHF'
      | 'DKK'
      | 'EUR'
      | 'GBP'
      | 'JPY'
      | 'NOK'
      | 'NZD'
      | 'SEK'
      | 'SGD'
      | 'USD'
    billing_emails: { email: string }[]
    billing_extra_text: string
    billing_group_id: string
    billing_group_name: string
    billing_type: string
    card_info: {
      brand: string
      card_id: string
      country: string
      country_code: string
      exp_month: number
      exp_year: number
      last4: string
      name: string
      user_email: string
    }
    city: string
    company: string
    country: string
    country_code: string
    create_time: string
    estimated_balance_local: string
    estimated_balance_usd: string
    payment_method: 'accrual' | 'card' | 'disabled' | 'email' | 'no_payment_expected' | 'partner'
    shipping_address_id: string
    state: string
    vat_id: string
    zip_code: string
  }[]
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type AccountCreateRequestBody = {
  account_name: string
  parent_account_id?: string
  primary_billing_group_id?: string
}
type AccountCreateResponse = {
  account: {
    access_source?:
      | 'descendant_membership'
      | 'organization_membership'
      | 'project_membership'
      | 'team_membership'
    account_id: string
    account_name: string
    account_owner_team_id: string
    create_time: string
    features?: { [key: string]: unknown }
    is_account_member?: boolean
    is_account_owner: boolean
    organization_id: string
    parent_account_id?: string
    primary_billing_group_id: string
    root_account_id: string
    tenant_id?: string
    update_time: string
  }
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type AccountListResponse = {
  accounts: {
    access_source?:
      | 'descendant_membership'
      | 'organization_membership'
      | 'project_membership'
      | 'team_membership'
    account_id: string
    account_name: string
    account_owner_team_id: string
    create_time: string
    features?: { [key: string]: unknown }
    is_account_member?: boolean
    is_account_owner: boolean
    organization_id: string
    parent_account_id?: string
    primary_billing_group_id: string
    root_account_id: string
    tenant_id?: string
    update_time: string
  }[]
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type AccountDeleteResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type AccountGetResponse = {
  account: {
    access_source?:
      | 'descendant_membership'
      | 'organization_membership'
      | 'project_membership'
      | 'team_membership'
    account_id: string
    account_name: string
    account_owner_team_id: string
    create_time: string
    features?: { [key: string]: unknown }
    is_account_member?: boolean
    is_account_owner: boolean
    organization_id: string
    parent_account_id?: string
    primary_billing_group_id: string
    root_account_id: string
    tenant_id?: string
    update_time: string
  }
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type AccountUpdateRequestBody = { account_name?: string; primary_billing_group_id?: string }
type AccountUpdateResponse = {
  account: {
    access_source?:
      | 'descendant_membership'
      | 'organization_membership'
      | 'project_membership'
      | 'team_membership'
    account_id: string
    account_name: string
    account_owner_team_id: string
    create_time: string
    features?: { [key: string]: unknown }
    is_account_member?: boolean
    is_account_owner: boolean
    organization_id: string
    parent_account_id?: string
    primary_billing_group_id: string
    root_account_id: string
    tenant_id?: string
    update_time: string
  }
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type AccountEventListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  events: {
    account_id: string
    action_description: string
    action_type: string
    actor: string
    actor_user_id: string
    create_time: string
    log_entry_id: number
    team_id: string
  }[]
  message?: string
}
type AccountMoveRequestBody = { parent_account_id: string }
type AccountMoveResponse = {
  account: {
    access_source?:
      | 'descendant_membership'
      | 'organization_membership'
      | 'project_membership'
      | 'team_membership'
    account_id: string
    account_name: string
    account_owner_team_id: string
    create_time: string
    features?: { [key: string]: unknown }
    is_account_member?: boolean
    is_account_owner: boolean
    organization_id: string
    parent_account_id?: string
    primary_billing_group_id: string
    root_account_id: string
    tenant_id?: string
    update_time: string
  }
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type AccountPaymentMethodDeleteResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type AccountProjectsListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  projects: {
    account_id: string
    account_name?: string
    address_lines?: string[]
    available_credits?: string
    billing_address: string
    billing_currency?:
      | 'AUD'
      | 'CAD'
      | 'CHF'
      | 'DKK'
      | 'EUR'
      | 'GBP'
      | 'JPY'
      | 'NOK'
      | 'NZD'
      | 'SEK'
      | 'SGD'
      | 'USD'
    billing_emails: { email: string }[]
    billing_extra_text?: string
    billing_group_id: string
    billing_group_name: string
    card_info?: {
      brand: string
      card_id: string
      country: string
      country_code: string
      exp_month: number
      exp_year: number
      last4: string
      name: string
      user_email: string
    }
    city?: string
    company?: string
    country: string
    country_code: string
    default_cloud: string
    end_of_life_extension?: { elasticsearch?: { eol_date: string; version: string } }
    estimated_balance: string
    estimated_balance_local?: string
    features?: { [key: string]: unknown }
    organization_id: string
    payment_method: string
    project_name: string
    state?: string
    tags?: { [key: string]: unknown }
    tech_emails?: { email: string }[]
    tenant_id?: string
    trial_expiration_time?: string
    vat_id: string
    zip_code?: string
  }[]
  total_project_count?: number
}
type AccountProjectsTeamsListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  teams: {
    account_id?: string
    create_time?: string
    team_id: string
    team_name: string
    team_type?:
      | 'admin'
      | 'operator'
      | 'developer'
      | 'read_only'
      | 'project:ai_gateway_keys:read'
      | 'project:ai_gateway_keys:write'
      | 'project:integrations:read'
      | 'project:integrations:write'
      | 'project:networking:read'
      | 'project:networking:write'
      | 'project:permissions:read'
      | 'service:configuration:write'
      | 'service:logs:read'
      | 'project:services:read'
      | 'project:services:write'
      | 'project:audit_logs:read'
      | 'project:event_logs:read'
      | 'service:data:write'
      | 'service:secrets:read'
      | 'service:users:write'
      | 'service:metrics:read'
      | 'application:access:connect'
      | 'role:project:admin'
      | 'role:project:manager'
      | 'role:project:read'
      | 'role:services:maintenance'
      | 'role:services:recover'
      | 'organization:projects:write'
      | 'organization:billing:read'
      | 'organization:billing:write'
      | 'organization:event_logs:read'
      | 'organization:users:read'
      | 'organization:users:write'
      | 'organization:app_users:write'
      | 'organization:groups:read'
      | 'organization:groups:write'
      | 'organization:domains:write'
      | 'organization:networking:read'
      | 'organization:networking:write'
      | 'organization:sustainability:read'
      | 'role:organization:admin'
    update_time?: string
  }[]
}
type AccountTeamCreateResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  team: {
    account_id?: string
    create_time?: string
    team_id: string
    team_name: string
    update_time?: string
  }
}
type AccountTeamListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  teams: {
    account_id?: string
    create_time?: string
    team_id: string
    team_name: string
    update_time?: string
  }[]
}
type AccountTeamDeleteResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type AccountTeamGetResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  team: {
    account_id?: string
    create_time?: string
    team_id: string
    team_name: string
    update_time?: string
  }
}
type AccountTeamUpdateRequestBody = { team_name: string }
type AccountTeamUpdateResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  team: {
    account_id?: string
    create_time?: string
    team_id: string
    team_name: string
    update_time?: string
  }
}
type AccountTeamInvitesListResponse = {
  account_invites: {
    account_id: string
    account_name: string
    create_time: string
    invited_by_user_email: string
    team_id: string
    team_name: string
    user_email: string
  }[]
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type AccountTeamMemberCancelInviteResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type AccountTeamMemberVerifyInviteResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  invite_details: { user_email: string }
  message?: string
}
type AccountTeamMembersDeleteResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type AccountTeamMembersInviteResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type AccountTeamMembersListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  members: {
    create_time: string
    real_name: string
    team_id: string
    team_name: string
    update_time: string
    user_email: string
    user_id: string
  }[]
  message?: string
}
type AccountTeamProjectAssociateRequestBody = {
  team_type:
    | 'admin'
    | 'operator'
    | 'developer'
    | 'read_only'
    | 'project:ai_gateway_keys:read'
    | 'project:ai_gateway_keys:write'
    | 'project:integrations:read'
    | 'project:integrations:write'
    | 'project:networking:read'
    | 'project:networking:write'
    | 'project:permissions:read'
    | 'service:configuration:write'
    | 'service:logs:read'
    | 'project:services:read'
    | 'project:services:write'
    | 'project:audit_logs:read'
    | 'project:event_logs:read'
    | 'service:data:write'
    | 'service:secrets:read'
    | 'service:users:write'
    | 'service:metrics:read'
    | 'application:access:connect'
    | 'role:project:admin'
    | 'role:project:manager'
    | 'role:project:read'
    | 'role:services:maintenance'
    | 'role:services:recover'
    | 'organization:projects:write'
    | 'organization:billing:read'
    | 'organization:billing:write'
    | 'organization:event_logs:read'
    | 'organization:users:read'
    | 'organization:users:write'
    | 'organization:app_users:write'
    | 'organization:groups:read'
    | 'organization:groups:write'
    | 'organization:domains:write'
    | 'organization:networking:read'
    | 'organization:networking:write'
    | 'organization:sustainability:read'
    | 'role:organization:admin'
}
type AccountTeamProjectAssociateResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type AccountTeamProjectAssociationUpdateRequestBody = {
  team_type?:
    | 'admin'
    | 'operator'
    | 'developer'
    | 'read_only'
    | 'project:ai_gateway_keys:read'
    | 'project:ai_gateway_keys:write'
    | 'project:integrations:read'
    | 'project:integrations:write'
    | 'project:networking:read'
    | 'project:networking:write'
    | 'project:permissions:read'
    | 'service:configuration:write'
    | 'service:logs:read'
    | 'project:services:read'
    | 'project:services:write'
    | 'project:audit_logs:read'
    | 'project:event_logs:read'
    | 'service:data:write'
    | 'service:secrets:read'
    | 'service:users:write'
    | 'service:metrics:read'
    | 'application:access:connect'
    | 'role:project:admin'
    | 'role:project:manager'
    | 'role:project:read'
    | 'role:services:maintenance'
    | 'role:services:recover'
    | 'organization:projects:write'
    | 'organization:billing:read'
    | 'organization:billing:write'
    | 'organization:event_logs:read'
    | 'organization:users:read'
    | 'organization:users:write'
    | 'organization:app_users:write'
    | 'organization:groups:read'
    | 'organization:groups:write'
    | 'organization:domains:write'
    | 'organization:networking:read'
    | 'organization:networking:write'
    | 'organization:sustainability:read'
    | 'role:organization:admin'
}
type AccountTeamProjectAssociationUpdateResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type AccountTeamProjectDisassociateResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type AccountTeamProjectListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  projects: {
    project_name: string
    team_type:
      | 'admin'
      | 'operator'
      | 'developer'
      | 'read_only'
      | 'project:ai_gateway_keys:read'
      | 'project:ai_gateway_keys:write'
      | 'project:integrations:read'
      | 'project:integrations:write'
      | 'project:networking:read'
      | 'project:networking:write'
      | 'project:permissions:read'
      | 'service:configuration:write'
      | 'service:logs:read'
      | 'project:services:read'
      | 'project:services:write'
      | 'project:audit_logs:read'
      | 'project:event_logs:read'
      | 'service:data:write'
      | 'service:secrets:read'
      | 'service:users:write'
      | 'service:metrics:read'
      | 'application:access:connect'
      | 'role:project:admin'
      | 'role:project:manager'
      | 'role:project:read'
      | 'role:services:maintenance'
      | 'role:services:recover'
      | 'organization:projects:write'
      | 'organization:billing:read'
      | 'organization:billing:write'
      | 'organization:event_logs:read'
      | 'organization:users:read'
      | 'organization:users:write'
      | 'organization:app_users:write'
      | 'organization:groups:read'
      | 'organization:groups:write'
      | 'organization:domains:write'
      | 'organization:networking:read'
      | 'organization:networking:write'
      | 'organization:sustainability:read'
      | 'role:organization:admin'
  }[]
}
type AccountUserProjectsListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  user_projects: {
    access_type?: string
    account_id: string
    create_time: string
    member_type:
      | 'admin'
      | 'application:access:connect'
      | 'developer'
      | 'operator'
      | 'organization:app_users:write'
      | 'organization:billing:read'
      | 'organization:billing:write'
      | 'organization:domains:write'
      | 'organization:event_logs:read'
      | 'organization:groups:read'
      | 'organization:groups:write'
      | 'organization:networking:read'
      | 'organization:networking:write'
      | 'organization:projects:write'
      | 'organization:sustainability:read'
      | 'organization:users:read'
      | 'organization:users:write'
      | 'project:ai_gateway_keys:read'
      | 'project:ai_gateway_keys:write'
      | 'project:audit_logs:read'
      | 'project:event_logs:read'
      | 'project:integrations:read'
      | 'project:integrations:write'
      | 'project:networking:read'
      | 'project:networking:write'
      | 'project:permissions:read'
      | 'project:services:read'
      | 'project:services:write'
      | 'read_only'
      | 'role:organization:admin'
      | 'role:project:admin'
      | 'role:project:manager'
      | 'role:project:read'
      | 'role:services:maintenance'
      | 'role:services:recover'
      | 'service:configuration:write'
      | 'service:data:write'
      | 'service:logs:read'
      | 'service:metrics:read'
      | 'service:secrets:read'
      | 'service:users:write'
    project_name: string
    real_name: string
    team_id: string
    team_name: string
    user_email: string
  }[]
}
type AccountUserTeamsListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  teams: { account_id: string; account_name: string; team_id: string; team_name: string }[]
}
type AccountUsersSearchRequestBody = {
  limit?: number
  order_by?:
    | 'user_email:asc'
    | 'user_email:desc'
    | 'user_id:asc'
    | 'user_id:desc'
    | 'real_name:asc'
    | 'real_name:desc'
  query?: string
}
type AccountUsersSearchResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  users: { real_name: string; user_email: string; user_id: string }[]
}
type ApplicationUserAccessTokenCreateRequestBody = {
  description: string
  extend_when_used?: boolean
  ip_allowlist?: string[]
  max_age_seconds?: number
  scopes?: string[]
}
type ApplicationUserAccessTokenCreateResponse = { full_token: string; token_prefix: string }
type ApplicationUserAccessTokensListResponse = {
  tokens: {
    create_time: string
    created_manually: boolean
    currently_active: boolean
    description?: string
    expiry_time?: string
    extend_when_used?: boolean
    ip_allowlist?: string[]
    last_ip?: string
    last_used_time?: string
    last_user_agent?: string
    last_user_agent_human_readable?: string
    max_age_seconds?: number
    scopes?: string[]
    token_prefix: string
  }[]
}
type ApplicationUserCreateRequestBody = { is_super_admin?: boolean; name: string }
type ApplicationUserCreateResponse = {
  create_time: string
  is_super_admin: boolean
  name: string
  user_email: string
  user_id: string
}
type ApplicationUsersListResponse = {
  application_users: {
    create_time: string
    is_super_admin: boolean
    name: string
    user_email: string
    user_id: string
  }[]
}
type ApplicationUserGetResponse = {
  create_time: string
  is_super_admin: boolean
  name: string
  user_email: string
  user_id: string
}
type ApplicationUserUpdateRequestBody = { is_super_admin?: boolean; name: string }
type ApplicationUserUpdateResponse = {
  create_time: string
  is_super_admin: boolean
  name: string
  user_email: string
  user_id: string
}
type OrganizationAuthDomainLinkRequestBody = { domain_id: string }
type OrganizationAuthDomainListResponse = {
  domains: {
    challenge_token: string
    create_time: string
    domain_id: string
    domain_name: string
    linked_authentication_method_ids: string[]
    organization_id: string
    state: 'deleted' | 'unverified' | 'verified'
    verification_type: 'dns' | 'http'
  }[]
}
type BillingGroupCreateResponse = {
  billing_group: {
    account_id: string
    account_name: string
    address_lines: string[]
    billing_address?: string
    billing_address_id: string
    billing_contact_emails: { email: string }[]
    billing_currency:
      | 'AUD'
      | 'CAD'
      | 'CHF'
      | 'DKK'
      | 'EUR'
      | 'GBP'
      | 'JPY'
      | 'NOK'
      | 'NZD'
      | 'SEK'
      | 'SGD'
      | 'USD'
    billing_emails: { email: string }[]
    billing_extra_text: string
    billing_group_id: string
    billing_group_name: string
    billing_type: string
    card_info: {
      brand: string
      card_id: string
      country: string
      country_code: string
      exp_month: number
      exp_year: number
      last4: string
      name: string
      user_email: string
    }
    city: string
    company: string
    country: string
    country_code: string
    create_time: string
    estimated_balance_local: string
    estimated_balance_usd: string
    payment_method: 'accrual' | 'card' | 'disabled' | 'email' | 'no_payment_expected' | 'partner'
    shipping_address_id: string
    state: string
    vat_id: string
    zip_code: string
  }
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type BillingGroupListResponse = {
  billing_groups: {
    account_id: string
    account_name: string
    address_lines: string[]
    billing_address?: string
    billing_address_id: string
    billing_contact_emails: { email: string }[]
    billing_currency:
      | 'AUD'
      | 'CAD'
      | 'CHF'
      | 'DKK'
      | 'EUR'
      | 'GBP'
      | 'JPY'
      | 'NOK'
      | 'NZD'
      | 'SEK'
      | 'SGD'
      | 'USD'
    billing_emails: { email: string }[]
    billing_extra_text: string
    billing_group_id: string
    billing_group_name: string
    billing_type: string
    card_info: {
      brand: string
      card_id: string
      country: string
      country_code: string
      exp_month: number
      exp_year: number
      last4: string
      name: string
      user_email: string
    }
    city: string
    company: string
    country: string
    country_code: string
    create_time: string
    estimated_balance_local: string
    estimated_balance_usd: string
    payment_method: 'accrual' | 'card' | 'disabled' | 'email' | 'no_payment_expected' | 'partner'
    shipping_address_id: string
    state: string
    vat_id: string
    zip_code: string
  }[]
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type BillingGroupCreditsClaimRequestBody = { code: string }
type BillingGroupCreditsClaimResponse = {
  credit: {
    code: string
    expire_time: string
    remaining_value: string
    start_time: string
    type:
      | 'discount'
      | 'employee'
      | 'evaluation'
      | 'internal'
      | 'other'
      | 'outage'
      | 'partner'
      | 'promotion'
      | 'purchase'
      | 'referral'
      | 'sponsorship'
      | 'trial'
      | 'trial_over'
    value: string
  }
}
type BillingGroupCreditsListResponse = {
  credits: {
    code: string
    expire_time: string
    remaining_value: string
    start_time: string
    type:
      | 'discount'
      | 'employee'
      | 'evaluation'
      | 'internal'
      | 'other'
      | 'outage'
      | 'partner'
      | 'promotion'
      | 'purchase'
      | 'referral'
      | 'sponsorship'
      | 'trial'
      | 'trial_over'
    value: string
  }[]
}
type BillingGroupDeleteResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type BillingGroupGetResponse = {
  billing_group: {
    account_id: string
    account_name: string
    address_lines: string[]
    billing_address?: string
    billing_address_id: string
    billing_contact_emails: { email: string }[]
    billing_currency:
      | 'AUD'
      | 'CAD'
      | 'CHF'
      | 'DKK'
      | 'EUR'
      | 'GBP'
      | 'JPY'
      | 'NOK'
      | 'NZD'
      | 'SEK'
      | 'SGD'
      | 'USD'
    billing_emails: { email: string }[]
    billing_extra_text: string
    billing_group_id: string
    billing_group_name: string
    billing_type: string
    card_info: {
      brand: string
      card_id: string
      country: string
      country_code: string
      exp_month: number
      exp_year: number
      last4: string
      name: string
      user_email: string
    }
    city: string
    company: string
    country: string
    country_code: string
    create_time: string
    estimated_balance_local: string
    estimated_balance_usd: string
    payment_method: 'accrual' | 'card' | 'disabled' | 'email' | 'no_payment_expected' | 'partner'
    shipping_address_id: string
    state: string
    vat_id: string
    zip_code: string
  }
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type BillingGroupUpdateResponse = {
  billing_group: {
    account_id: string
    account_name: string
    address_lines: string[]
    billing_address?: string
    billing_address_id: string
    billing_contact_emails: { email: string }[]
    billing_currency:
      | 'AUD'
      | 'CAD'
      | 'CHF'
      | 'DKK'
      | 'EUR'
      | 'GBP'
      | 'JPY'
      | 'NOK'
      | 'NZD'
      | 'SEK'
      | 'SGD'
      | 'USD'
    billing_emails: { email: string }[]
    billing_extra_text: string
    billing_group_id: string
    billing_group_name: string
    billing_type: string
    card_info: {
      brand: string
      card_id: string
      country: string
      country_code: string
      exp_month: number
      exp_year: number
      last4: string
      name: string
      user_email: string
    }
    city: string
    company: string
    country: string
    country_code: string
    create_time: string
    estimated_balance_local: string
    estimated_balance_usd: string
    payment_method: 'accrual' | 'card' | 'disabled' | 'email' | 'no_payment_expected' | 'partner'
    shipping_address_id: string
    state: string
    vat_id: string
    zip_code: string
  }
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type BillingGroupEventListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  events: {
    actor?: string
    billing_group_id?: string
    create_time?: string
    event_desc?: string
    event_type?: string
    log_entry_id?: number
    project_id?: string
    project_name?: string
  }[]
  message?: string
}
type BillingGroupFeeBreakdownAggregateResponse = {
  billing_group_id: string
  non_project_charges: {
    item_price_usd: string
    item_type:
      | 'service_usage'
      | 'support_fee'
      | 'minimum_support_fee'
      | 'commitment_fee'
      | 'extra_disk_space'
      | 'tiered_storage'
      | 'pro_platform_fee'
      | 'minimum_pro_platform_fee'
      | 'ai_gateway'
      | 'btar_write_transfer'
      | 'btar_backup_storage'
      | 'btar_byoc_fee'
      | 'ccr_replication_transfer'
      | 'ccr_byoc_fee'
      | 'network_transfer'
    period_begin: string
    period_end: string
    unit_price_usd: string
    units: number
  }[]
  period_begin: string
  period_end: string
  project_charges: {
    project_name: string
    service_charges: {
      cloud_name?: string
      item_price_usd: string
      item_type:
        | 'service_usage'
        | 'support_fee'
        | 'minimum_support_fee'
        | 'commitment_fee'
        | 'extra_disk_space'
        | 'tiered_storage'
        | 'pro_platform_fee'
        | 'minimum_pro_platform_fee'
        | 'ai_gateway'
        | 'btar_write_transfer'
        | 'btar_backup_storage'
        | 'btar_byoc_fee'
        | 'ccr_replication_transfer'
        | 'ccr_byoc_fee'
        | 'network_transfer'
      period_begin: string
      period_end: string
      service_name?: string
      service_plan?: string
      service_type?: string
      unit_price_usd: string
      units: number
    }[]
    total_project_charges_usd: string
  }[]
  total_charges_usd: string
}
type BillingGroupInvoiceGetResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  invoice: {
    due_date?: string
    generated_at?: string
    invoice_number: string
    invoice_state?:
      | 'accrual'
      | 'consolidated'
      | 'due'
      | 'estimate'
      | 'failed_credit_card_charge'
      | 'failed_no_credit_card'
      | 'mailed'
      | 'no_payment_expected'
      | 'paid'
      | 'partner_metering'
      | 'uncollectible'
      | 'waived'
    local_inc_vat: string
    local_vat_zero: string
  }
  message?: string
}
type BillingGroupInvoiceLinesListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  lines?: {
    cloud_name?: string
    commitment_name?: string
    description: string
    line_pre_discount_local?: string
    line_total_local?: string
    line_total_usd: string
    line_type:
      | 'commitment_fee'
      | 'credit_consumption'
      | 'extra_charge'
      | 'multiplier'
      | 'other_event'
      | 'pro_platform_charge'
      | 'rounding'
      | 'service_charge'
      | 'support_charge'
    local_currency?: string
    project_name?: string
    service_name?: string
    service_plan?: string
    service_type?:
      | 'alert_triage'
      | 'alertmanager'
      | 'application'
      | 'clickhouse'
      | 'context_catalog'
      | 'copepod'
      | 'datahub'
      | 'elasticsearch'
      | 'flink'
      | 'grafana'
      | 'kafka'
      | 'kafka_connect'
      | 'kafka_mirrormaker'
      | 'mysql'
      | 'nomadclient'
      | 'opensearch'
      | 'pg'
      | 'sandbox'
      | 'sandbox_api'
      | 'sparkpool'
      | 'stresstester'
      | 'sw'
      | 'thanos'
      | 'thanoscompactor'
      | 'thanosparquet'
      | 'thanosquery'
      | 'thanosreceiver'
      | 'thanosruler'
      | 'thanosstore'
      | 'valkey'
      | 'vector'
      | 'vmalert'
    tags?: { [key: string]: unknown }
    timestamp_begin?: string
    timestamp_end?: string
  }[]
  message?: string
}
type BillingGroupInvoiceListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  invoices: {
    billing_group_id: string
    billing_group_name: string
    billing_group_state: 'active' | 'deleted'
    currency:
      | 'AUD'
      | 'CAD'
      | 'CHF'
      | 'DKK'
      | 'EUR'
      | 'GBP'
      | 'JPY'
      | 'NOK'
      | 'NZD'
      | 'SEK'
      | 'SGD'
      | 'USD'
    download_cookie: string
    due_date?: string
    generated_at?: string
    invoice_number: string
    issue_date?: string
    period_begin: string
    period_end: string
    state:
      | 'accrual'
      | 'consolidated'
      | 'due'
      | 'estimate'
      | 'failed_credit_card_charge'
      | 'failed_no_credit_card'
      | 'mailed'
      | 'no_payment_expected'
      | 'paid'
      | 'partner_metering'
      | 'uncollectible'
      | 'waived'
    total_inc_vat: string
    total_vat_zero: string
  }[]
  message?: string
}
type BillingGroupProjectAssignResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type BillingGroupProjectListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  projects: { available_credits: string; estimated_balance: string; project_name: string }[]
}
type BillingGroupProjectsAssignResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type InvoiceGetResponse = {
  invoice: {
    billing_group_id: string
    billing_group_name: string
    billing_group_state: string
    currency: string
    download_cookie?: string
    due_date?: string
    generated_at: string
    invoice_number: string
    issue_date?: string
    period_begin: string
    period_end: string
    state: string
    total_inc_vat: string
    total_vat_zero: string
  }
}
type OrganizationAddressCreateRequestBody = {
  address_lines: string[]
  city: string
  country_code: string
  name: string
  state?: string
  zip_code?: string
}
type OrganizationAddressCreateResponse = {
  address_id: string
  address_lines?: string[]
  city?: string
  country_code: string
  create_time: string
  name: string
  organization_id: string
  state?: string
  update_time: string
  zip_code?: string
}
type OrganizationAddressListResponse = {
  addresses: {
    address_id: string
    address_lines?: string[]
    city?: string
    country_code: string
    create_time: string
    name: string
    organization_id: string
    state?: string
    update_time: string
    zip_code?: string
  }[]
}
type OrganizationAddressDeleteResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type OrganizationAddressGetResponse = {
  address_id: string
  address_lines?: string[]
  city?: string
  country_code: string
  create_time: string
  name: string
  organization_id: string
  state?: string
  update_time: string
  zip_code?: string
}
type OrganizationAddressUpdateRequestBody = {
  address_lines?: string[]
  city?: string
  country_code?: string
  name?: string
  state?: string
  zip_code?: string
}
type OrganizationAddressUpdateResponse = {
  address_id: string
  address_lines?: string[]
  city?: string
  country_code: string
  create_time: string
  name: string
  organization_id: string
  state?: string
  update_time: string
  zip_code?: string
}
type ListCloudsResponse = {
  clouds: {
    cloud_description?: string
    cloud_name: string
    geo_latitude?: number
    geo_longitude?: number
    geo_region: string
    provider?: string
    provider_description?: string
  }[]
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ListProjectCloudsResponse = {
  clouds: {
    cloud_description?: string
    cloud_name: string
    geo_latitude?: number
    geo_longitude?: number
    geo_region: string
    provider?: string
    provider_description?: string
  }[]
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type PublicPrivatelinkAvailabilityListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  privatelink_availability: { cloud_name: string; price_usd: string }[]
}
type PublicStaticIPAvailabilityListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  static_ip_address_availability: { cloud_name: string; price_usd: string }[]
}
type CustomCloudEnvironmentCreateRequestBody = {
  cloud_provider: 'aws' | 'azure' | 'google' | 'oracle'
  cloud_region: string
  contact_emails?: { email: string; real_name?: string; role?: string }[]
  deployment_model:
    | 'direct_ipsec_ingress'
    | 'ipsec_ingress'
    | 'standard'
    | 'standard_public'
    | 'pci_dss'
    | 'hipaa'
  display_name: string
  reserved_cidr: string
  tags?: { [key: string]: unknown }
}
type CustomCloudEnvironmentCreateResponse = {
  custom_cloud_environment: {
    aiven_aws_account_principal?: string
    aiven_aws_assume_role_external_id?: string
    aiven_aws_object_storage_credentials_creator_arn?: string
    aiven_aws_object_storage_user_arn?: string
    aiven_azure_cce_client_id?: string
    aiven_google_account_principal?: string
    aiven_management_cidr_blocks?: string[]
    aiven_object_storage_credentials_creator_user?: string
    aws_iam_role_arn?: string
    aws_subnets_bastion?: { [key: string]: unknown }
    aws_subnets_workload?: { [key: string]: unknown }
    azure_subscription_id?: string
    azure_tenant_id?: string
    bucket_names?: { [key: string]: unknown }
    byoc_resource_tags?: { [key: string]: unknown }
    byoc_unique_name?: string
    cloud_provider?: 'aws' | 'azure' | 'google' | 'oracle'
    cloud_region?: string
    contact_emails: { email: string; real_name?: string; role?: string }[]
    custom_cloud_environment_id: string
    custom_cloud_names?: string[]
    deployment_model?:
      | 'direct_ipsec_ingress'
      | 'ipsec_ingress'
      | 'standard'
      | 'standard_public'
      | 'pci_dss'
      | 'hipaa'
    display_name: string
    errors?: { category: 'general_error'; message: string }[]
    google_bastion_cidr?: string
    google_privilege_bearing_service_account_id?: string
    google_workload_cidr?: string
    oracle_compartment_id?: string
    oracle_subnet_bastion?: string
    oracle_subnet_workload?: string
    reserved_cidr?: string
    state:
      | 'draft'
      | 'validating'
      | 'creating'
      | 'creation_failed'
      | 'active'
      | 'disconnected'
      | 'reconnecting'
      | 'deleting'
      | 'deletion_failed'
      | 'deleted'
    tags?: { [key: string]: unknown }
    update_time: string
    use_customer_owned_storage?: boolean
  }
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type CustomCloudEnvironmentDeleteResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type CustomCloudEnvironmentGetResponse = {
  custom_cloud_environment: {
    aiven_aws_account_principal?: string
    aiven_aws_assume_role_external_id?: string
    aiven_aws_object_storage_credentials_creator_arn?: string
    aiven_aws_object_storage_user_arn?: string
    aiven_azure_cce_client_id?: string
    aiven_google_account_principal?: string
    aiven_management_cidr_blocks?: string[]
    aiven_object_storage_credentials_creator_user?: string
    aws_iam_role_arn?: string
    aws_subnets_bastion?: { [key: string]: unknown }
    aws_subnets_workload?: { [key: string]: unknown }
    azure_subscription_id?: string
    azure_tenant_id?: string
    bucket_names?: { [key: string]: unknown }
    byoc_resource_tags?: { [key: string]: unknown }
    byoc_unique_name?: string
    cloud_provider?: 'aws' | 'azure' | 'google' | 'oracle'
    cloud_region?: string
    contact_emails: { email: string; real_name?: string; role?: string }[]
    custom_cloud_environment_id: string
    custom_cloud_names?: string[]
    deployment_model?:
      | 'direct_ipsec_ingress'
      | 'ipsec_ingress'
      | 'standard'
      | 'standard_public'
      | 'pci_dss'
      | 'hipaa'
    display_name: string
    errors?: { category: 'general_error'; message: string }[]
    google_bastion_cidr?: string
    google_privilege_bearing_service_account_id?: string
    google_workload_cidr?: string
    oracle_compartment_id?: string
    oracle_subnet_bastion?: string
    oracle_subnet_workload?: string
    reserved_cidr?: string
    state:
      | 'draft'
      | 'validating'
      | 'creating'
      | 'creation_failed'
      | 'active'
      | 'disconnected'
      | 'reconnecting'
      | 'deleting'
      | 'deletion_failed'
      | 'deleted'
    tags?: { [key: string]: unknown }
    update_time: string
    use_customer_owned_storage?: boolean
  }
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type CustomCloudEnvironmentUpdateRequestBody = {
  aws_iam_role_arn?: string
  azure_subscription_id?: string
  azure_tenant_id?: string
  cloud_provider?: 'aws' | 'azure' | 'google' | 'oracle'
  cloud_region?: string
  contact_emails?: { email: string; real_name?: string; role?: string }[]
  deployment_model?:
    | 'direct_ipsec_ingress'
    | 'ipsec_ingress'
    | 'standard'
    | 'standard_public'
    | 'pci_dss'
    | 'hipaa'
  display_name?: string
  google_privilege_bearing_service_account_id?: string
  oracle_compartment_id?: string
  reserved_cidr?: string
  tags?: { [key: string]: unknown }
}
type CustomCloudEnvironmentUpdateResponse = {
  custom_cloud_environment: {
    aiven_aws_account_principal?: string
    aiven_aws_assume_role_external_id?: string
    aiven_aws_object_storage_credentials_creator_arn?: string
    aiven_aws_object_storage_user_arn?: string
    aiven_azure_cce_client_id?: string
    aiven_google_account_principal?: string
    aiven_management_cidr_blocks?: string[]
    aiven_object_storage_credentials_creator_user?: string
    aws_iam_role_arn?: string
    aws_subnets_bastion?: { [key: string]: unknown }
    aws_subnets_workload?: { [key: string]: unknown }
    azure_subscription_id?: string
    azure_tenant_id?: string
    bucket_names?: { [key: string]: unknown }
    byoc_resource_tags?: { [key: string]: unknown }
    byoc_unique_name?: string
    cloud_provider?: 'aws' | 'azure' | 'google' | 'oracle'
    cloud_region?: string
    contact_emails: { email: string; real_name?: string; role?: string }[]
    custom_cloud_environment_id: string
    custom_cloud_names?: string[]
    deployment_model?:
      | 'direct_ipsec_ingress'
      | 'ipsec_ingress'
      | 'standard'
      | 'standard_public'
      | 'pci_dss'
      | 'hipaa'
    display_name: string
    errors?: { category: 'general_error'; message: string }[]
    google_bastion_cidr?: string
    google_privilege_bearing_service_account_id?: string
    google_workload_cidr?: string
    oracle_compartment_id?: string
    oracle_subnet_bastion?: string
    oracle_subnet_workload?: string
    reserved_cidr?: string
    state:
      | 'draft'
      | 'validating'
      | 'creating'
      | 'creation_failed'
      | 'active'
      | 'disconnected'
      | 'reconnecting'
      | 'deleting'
      | 'deletion_failed'
      | 'deleted'
    tags?: { [key: string]: unknown }
    update_time: string
    use_customer_owned_storage?: boolean
  }
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type CustomCloudEnvironmentPermissionsGetResponse = {
  accounts: string[]
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  projects: string[]
}
type CustomCloudEnvironmentPermissionsSetRequestBody = { accounts: string[]; projects: string[] }
type CustomCloudEnvironmentPermissionsSetResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type CustomCloudEnvironmentProvisionRequestBody = {
  aws_iam_role_arn?: string
  azure_subscription_id?: string
  azure_tenant_id?: string
  google_privilege_bearing_service_account_id?: string
  oracle_compartment_id?: string
}
type CustomCloudEnvironmentProvisionResponse = {
  custom_cloud_environment: {
    aiven_aws_account_principal?: string
    aiven_aws_assume_role_external_id?: string
    aiven_aws_object_storage_credentials_creator_arn?: string
    aiven_aws_object_storage_user_arn?: string
    aiven_azure_cce_client_id?: string
    aiven_google_account_principal?: string
    aiven_management_cidr_blocks?: string[]
    aiven_object_storage_credentials_creator_user?: string
    aws_iam_role_arn?: string
    aws_subnets_bastion?: { [key: string]: unknown }
    aws_subnets_workload?: { [key: string]: unknown }
    azure_subscription_id?: string
    azure_tenant_id?: string
    bucket_names?: { [key: string]: unknown }
    byoc_resource_tags?: { [key: string]: unknown }
    byoc_unique_name?: string
    cloud_provider?: 'aws' | 'azure' | 'google' | 'oracle'
    cloud_region?: string
    contact_emails: { email: string; real_name?: string; role?: string }[]
    custom_cloud_environment_id: string
    custom_cloud_names?: string[]
    deployment_model?:
      | 'direct_ipsec_ingress'
      | 'ipsec_ingress'
      | 'standard'
      | 'standard_public'
      | 'pci_dss'
      | 'hipaa'
    display_name: string
    errors?: { category: 'general_error'; message: string }[]
    google_bastion_cidr?: string
    google_privilege_bearing_service_account_id?: string
    google_workload_cidr?: string
    oracle_compartment_id?: string
    oracle_subnet_bastion?: string
    oracle_subnet_workload?: string
    reserved_cidr?: string
    state:
      | 'draft'
      | 'validating'
      | 'creating'
      | 'creation_failed'
      | 'active'
      | 'disconnected'
      | 'reconnecting'
      | 'deleting'
      | 'deletion_failed'
      | 'deleted'
    tags?: { [key: string]: unknown }
    update_time: string
    use_customer_owned_storage?: boolean
  }
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type OrganizationDomainAddRequestBody = { domain_name: string; verification_type?: 'dns' | 'http' }
type OrganizationDomainAddResponse = {
  challenge_token: string
  create_time: string
  domain_id: string
  domain_name: string
  linked_authentication_method_ids: string[]
  organization_id: string
  state: 'deleted' | 'unverified' | 'verified'
  verification_type: 'dns' | 'http'
}
type OrganizationDomainsListResponse = {
  domains: {
    challenge_token: string
    create_time: string
    domain_id: string
    domain_name: string
    linked_authentication_method_ids: string[]
    organization_id: string
    state: 'deleted' | 'unverified' | 'verified'
    verification_type: 'dns' | 'http'
  }[]
}
type OrganizationDomainUpdateRequestBody = { verification_type?: 'dns' | 'http' }
type OrganizationDomainUpdateResponse = {
  challenge_token: string
  create_time: string
  domain_id: string
  domain_name: string
  linked_authentication_method_ids: string[]
  organization_id: string
  state: 'deleted' | 'unverified' | 'verified'
  verification_type: 'dns' | 'http'
}
type OrganizationDomainVerifyResponse = {
  challenge_token: string
  create_time: string
  domain_id: string
  domain_name: string
  linked_authentication_method_ids: string[]
  organization_id: string
  state: 'deleted' | 'unverified' | 'verified'
  verification_type: 'dns' | 'http'
}
type UserGroupCreateRequestBody = { description: string; user_group_name: string }
type UserGroupCreateResponse = {
  create_time: string
  description: string
  managed_by_scim: boolean
  update_time: string
  user_group_id: string
  user_group_name: string
}
type UserGroupsListResponse = {
  user_groups: {
    create_time: string
    description: string
    managed_by_scim: boolean
    member_count: number
    update_time: string
    user_group_id: string
    user_group_name: string
  }[]
}
type UserGroupGetResponse = {
  create_time: string
  description: string
  managed_by_scim: boolean
  update_time: string
  user_group_id: string
  user_group_name: string
}
type UserGroupUpdateRequestBody = { description?: string; user_group_name?: string }
type UserGroupUpdateResponse = {
  create_time: string
  description: string
  managed_by_scim: boolean
  update_time: string
  user_group_id: string
  user_group_name: string
}
type UserGroupMemberListResponse = {
  members: {
    last_activity_time?: string
    user_id: string
    user_info: {
      city?: string
      country?: string
      create_time: string
      department?: string
      is_application_user: boolean
      job_title?: string
      managed_by_scim: boolean
      managing_organization_id?: string
      real_name: string
      state: string
      user_email: string
    }
  }[]
}
type UserGroupMembersUpdateRequestBody = {
  member_ids: string[]
  operation: 'add_members' | 'remove_members'
}
type KafkaConnectCustomConnectorsListResponse = {
  custom_connectors: {
    configuration_count: number
    deployment_count: number
    latest_version: string
    plugin_class_types: string[]
    plugin_description?: string
    plugin_name: string
  }[]
}
type KafkaConnectCustomPluginClassGetResponse = {
  author?: string
  created_at: string
  created_by: string
  description?: string
  doc_url?: string
  plugin_class: string
  plugin_class_type:
    | 'converter'
    | 'header_converter'
    | 'predicate'
    | 'sink'
    | 'source'
    | 'transformation'
  title: string
  updated_at: string
  updated_by?: string
}
type KafkaConnectCustomPluginClassUpdateRequestBody = {
  author?: string
  description?: string
  doc_url?: string
  title?: string
}
type KafkaConnectCustomPluginClassUpdateResponse = {
  author?: string
  created_at: string
  created_by: string
  description?: string
  doc_url?: string
  plugin_class: string
  plugin_class_type:
    | 'converter'
    | 'header_converter'
    | 'predicate'
    | 'sink'
    | 'source'
    | 'transformation'
  title: string
  updated_at: string
  updated_by?: string
}
type KafkaConnectCustomPluginClassListResponse = {
  plugin_classes: {
    author?: string
    created_at: string
    created_by: string
    description?: string
    doc_url?: string
    plugin_class: string
    plugin_class_type:
      | 'converter'
      | 'header_converter'
      | 'predicate'
      | 'sink'
      | 'source'
      | 'transformation'
    title: string
    updated_at: string
    updated_by?: string
  }[]
}
type KafkaConnectCustomPluginClassListByNameResponse = {
  plugin_classes: {
    author?: string
    created_at: string
    created_by: string
    description?: string
    doc_url?: string
    plugin_class: string
    plugin_class_type:
      | 'converter'
      | 'header_converter'
      | 'predicate'
      | 'sink'
      | 'source'
      | 'transformation'
    title: string
    updated_at: string
    updated_by?: string
  }[]
}
type KafkaConnectCustomPluginGetResponse = {
  created_at: string
  created_by: string
  plugin_description?: string
  plugin_id: string
  plugin_name: string
  service_type: 'kafka_connect'
  updated_at: string
  updated_by?: string
}
type KafkaConnectCustomPluginUpdateRequestBody = { plugin_description?: string }
type KafkaConnectCustomPluginUpdateResponse = {
  created_at: string
  created_by: string
  plugin_description?: string
  plugin_id: string
  plugin_name: string
  service_type: 'kafka_connect'
  updated_at: string
  updated_by?: string
}
type KafkaConnectCustomPluginFileClassListResponse = {
  plugin_classes: {
    author?: string
    created_at: string
    created_by: string
    description?: string
    doc_url?: string
    plugin_class: string
    plugin_class_type:
      | 'converter'
      | 'header_converter'
      | 'predicate'
      | 'sink'
      | 'source'
      | 'transformation'
    title: string
    updated_at: string
    updated_by?: string
  }[]
}
type KafkaConnectCustomPluginFileCreateRequestBody = {
  content_type?: 'application/java-archive' | 'application/zip'
  file_description?: string
  plugin_description?: string
  plugin_name: string
  plugin_version: string
  service_type: 'kafka_connect'
}
type KafkaConnectCustomPluginFileCreateResponse = {
  created_at: string
  created_by: string
  file_description?: string
  file_sha256?: string
  file_size?: number
  file_status: 'INITIAL' | 'READY' | 'FAILED'
  plugin_file_id: string
  plugin_id: string
  plugin_name: string
  plugin_version: string
  updated_at: string
  updated_by?: string
  upload_info: {
    content_type: 'application/java-archive' | 'application/zip'
    max_file_size_bytes: number
    upload_expiry_seconds: number
    url?: string
  }
  verify_error_code?: number
  verify_error_message?: string
}
type KafkaConnectCustomPluginFileListResponse = {
  plugin_files: {
    created_at: string
    created_by: string
    file_description?: string
    file_sha256?: string
    file_size?: number
    file_status: 'INITIAL' | 'READY' | 'FAILED'
    plugin_file_id: string
    plugin_id: string
    plugin_name: string
    plugin_version: string
    updated_at: string
    updated_by?: string
    verify_error_code?: number
    verify_error_message?: string
  }[]
}
type KafkaConnectCustomPluginFileGetResponse = {
  content_type: 'application/java-archive' | 'application/zip'
  created_at: string
  created_by: string
  file_description?: string
  file_sha256?: string
  file_size?: number
  file_status: 'INITIAL' | 'READY' | 'FAILED'
  plugin_classes: {
    author?: string
    created_at: string
    created_by: string
    description?: string
    doc_url?: string
    plugin_class: string
    plugin_class_type:
      | 'converter'
      | 'header_converter'
      | 'predicate'
      | 'sink'
      | 'source'
      | 'transformation'
    title: string
    updated_at: string
    updated_by?: string
  }[]
  plugin_file_id: string
  plugin_id: string
  plugin_name: string
  plugin_version: string
  service_type: 'kafka_connect'
  updated_at: string
  updated_by?: string
  verify_error_code?: number
  verify_error_message?: string
}
type KafkaConnectCustomPluginFileUpdateRequestBody = { file_description?: string }
type KafkaConnectCustomPluginFileUpdateResponse = {
  created_at: string
  created_by: string
  file_description?: string
  file_sha256?: string
  file_size?: number
  file_status: 'INITIAL' | 'READY' | 'FAILED'
  plugin_file_id: string
  plugin_id: string
  plugin_name: string
  plugin_version: string
  updated_at: string
  updated_by?: string
  verify_error_code?: number
  verify_error_message?: string
}
type KafkaConnectCustomPluginFileGetLatestResponse = {
  created_at: string
  created_by: string
  file_description?: string
  file_sha256?: string
  file_size?: number
  file_status: 'INITIAL' | 'READY' | 'FAILED'
  plugin_file_id: string
  plugin_id: string
  plugin_name: string
  plugin_version: string
  updated_at: string
  updated_by?: string
  verify_error_code?: number
  verify_error_message?: string
}
type KafkaConnectCustomPluginFileListByNameResponse = {
  plugin_files: {
    created_at: string
    created_by: string
    file_description?: string
    file_sha256?: string
    file_size?: number
    file_status: 'INITIAL' | 'READY' | 'FAILED'
    plugin_file_id: string
    plugin_id: string
    plugin_name: string
    plugin_version: string
    updated_at: string
    updated_by?: string
    verify_error_code?: number
    verify_error_message?: string
  }[]
}
type KafkaConnectCustomPluginListResponse = {
  plugins: {
    created_at: string
    created_by: string
    plugin_description?: string
    plugin_id: string
    plugin_name: string
    service_type: 'kafka_connect'
    updated_at: string
    updated_by?: string
  }[]
}
type KafkaConnectPluginDeploymentsListResponse = {
  plugin_deployments: { plugin_name: string; plugin_version: string; service_count: number }[]
}
type UserInfoGetResponse = {
  email: string
  email_verified: boolean
  name?: string
  preferred_username?: string
  sub: string
}
type OrganizationBillingGroupCreateRequestBody = {
  billing_address_id: string
  billing_contact_emails: { email: string }[]
  billing_emails: { email: string }[]
  billing_group_name: string
  custom_invoice_text?: string
  payment_method: {
    payment_method_id: string
    payment_method_type:
      | 'aws_subscription'
      | 'azure_subscription'
      | 'bank_transfer'
      | 'credit_card'
      | 'gcp_subscription'
      | 'custom'
  }
  shipping_address_id: string
  vat_id?: string
}
type OrganizationBillingGroupCreateResponse = {
  billing_address_id: string
  billing_contact_emails: { email: string }[]
  billing_emails: { email: string }[]
  billing_group_id: string
  billing_group_name: string
  create_time: string
  custom_invoice_text?: string
  organization_id: string
  payment_method?: {
    payment_method_id: string
    payment_method_type:
      | 'aws_subscription'
      | 'azure_subscription'
      | 'bank_transfer'
      | 'credit_card'
      | 'gcp_subscription'
      | 'custom'
  }
  shipping_address_id: string
  vat_id?: string
}
type OrganizationBillingGroupListResponse = {
  billing_groups: {
    billing_address_id: string
    billing_contact_emails: { email: string }[]
    billing_emails: { email: string }[]
    billing_group_id: string
    billing_group_name: string
    create_time: string
    custom_invoice_text?: string
    organization_id: string
    payment_method?: {
      payment_method_id: string
      payment_method_type:
        | 'aws_subscription'
        | 'azure_subscription'
        | 'bank_transfer'
        | 'credit_card'
        | 'gcp_subscription'
        | 'custom'
    }
    shipping_address_id: string
    vat_id?: string
  }[]
  next?: string
  prev?: string
}
type OrganizationBillingGroupGetResponse = {
  billing_address_id: string
  billing_contact_emails: { email: string }[]
  billing_emails: { email: string }[]
  billing_group_id: string
  billing_group_name: string
  create_time: string
  custom_invoice_text?: string
  organization_id: string
  payment_method?: {
    payment_method_id: string
    payment_method_type:
      | 'aws_subscription'
      | 'azure_subscription'
      | 'bank_transfer'
      | 'credit_card'
      | 'gcp_subscription'
      | 'custom'
  }
  shipping_address_id: string
  vat_id?: string
}
type OrganizationBillingGroupUpdateRequestBody = {
  billing_address_id?: string
  billing_contact_emails?: { email: string }[]
  billing_emails?: { email: string }[]
  billing_group_name?: string
  custom_invoice_text?: string
  payment_method?: {
    payment_method_id: string
    payment_method_type:
      | 'aws_subscription'
      | 'azure_subscription'
      | 'bank_transfer'
      | 'credit_card'
      | 'gcp_subscription'
      | 'custom'
  }
  shipping_address_id?: string
  vat_id?: string
}
type OrganizationBillingGroupUpdateResponse = {
  billing_address_id: string
  billing_contact_emails: { email: string }[]
  billing_emails: { email: string }[]
  billing_group_id: string
  billing_group_name: string
  create_time: string
  custom_invoice_text?: string
  organization_id: string
  payment_method?: {
    payment_method_id: string
    payment_method_type:
      | 'aws_subscription'
      | 'azure_subscription'
      | 'bank_transfer'
      | 'credit_card'
      | 'gcp_subscription'
      | 'custom'
  }
  shipping_address_id: string
  vat_id?: string
}
type OrganizationBillingInvoiceGetResponse = {
  billing_group_id: string
  create_time: string
  currency:
    | 'AUD'
    | 'CAD'
    | 'CHF'
    | 'DKK'
    | 'EUR'
    | 'GBP'
    | 'JPY'
    | 'NOK'
    | 'NZD'
    | 'SEK'
    | 'SGD'
    | 'USD'
  download_only: boolean
  due_date?: string
  invoice_number: string
  invoice_period: { begin_time: string; end_time: string }
  issue_date: string
  net: string
  net_usd: string
  organization_id: string
  overdue: boolean
  state:
    | 'accrual'
    | 'consolidated'
    | 'due'
    | 'estimate'
    | 'failed_credit_card_charge'
    | 'failed_no_credit_card'
    | 'mailed'
    | 'no_payment_expected'
    | 'paid'
    | 'partner_metering'
    | 'uncollectible'
    | 'waived'
  total: string
  total_usd: string
}
type OrganizationBillingInvoiceLinesListResponse = {
  lines: {
    begin_time?: string
    cloud?: string
    currency?:
      | 'AUD'
      | 'CAD'
      | 'CHF'
      | 'DKK'
      | 'EUR'
      | 'GBP'
      | 'JPY'
      | 'NOK'
      | 'NZD'
      | 'SEK'
      | 'SGD'
      | 'USD'
    description?: string
    end_time?: string
    line_type:
      | 'commitment_fee'
      | 'credit_consumption'
      | 'extra_charge'
      | 'multiplier'
      | 'other_event'
      | 'pro_platform_charge'
      | 'rounding'
      | 'service_charge'
      | 'support_charge'
    plan?: string
    project_id?: string
    service_id?: string
    service_type?: string
    tags?: { [key: string]: unknown }
    total: string
    total_usd: string
  }[]
}
type OrganizationBillingInvoiceListResponse = {
  invoices: {
    billing_group_id: string
    create_time: string
    currency:
      | 'AUD'
      | 'CAD'
      | 'CHF'
      | 'DKK'
      | 'EUR'
      | 'GBP'
      | 'JPY'
      | 'NOK'
      | 'NZD'
      | 'SEK'
      | 'SGD'
      | 'USD'
    download_only: boolean
    due_date?: string
    invoice_number: string
    invoice_period: { begin_time: string; end_time: string }
    issue_date: string
    net: string
    net_usd: string
    organization_id: string
    overdue: boolean
    state:
      | 'accrual'
      | 'consolidated'
      | 'due'
      | 'estimate'
      | 'failed_credit_card_charge'
      | 'failed_no_credit_card'
      | 'mailed'
      | 'no_payment_expected'
      | 'paid'
      | 'partner_metering'
      | 'uncollectible'
      | 'waived'
    total: string
    total_usd: string
  }[]
}
type OrganizationEmissionsGetResponse = {
  ending_time: string
  granularity: 'day' | 'month'
  groups: {
    buckets: { bucket_start: string; co2eq_kg: number }[]
    deleted?: boolean
    group_name?: string
  }[]
  starting_time: string
}
type BankTransferGetResponse = {
  create_time: string
  currency:
    | 'AUD'
    | 'CAD'
    | 'CHF'
    | 'DKK'
    | 'EUR'
    | 'GBP'
    | 'JPY'
    | 'NOK'
    | 'NZD'
    | 'SEK'
    | 'SGD'
    | 'USD'
  organization_id: string
  payment_method_id: string
  payment_terms_days: number
  state: string
  update_time: string
}
type BankTransferListResponse = {
  bank_transfers: {
    create_time: string
    currency:
      | 'AUD'
      | 'CAD'
      | 'CHF'
      | 'DKK'
      | 'EUR'
      | 'GBP'
      | 'JPY'
      | 'NOK'
      | 'NZD'
      | 'SEK'
      | 'SGD'
      | 'USD'
    organization_id: string
    payment_method_id: string
    payment_terms_days: number
    state: string
    update_time: string
  }[]
}
type CreditCardCreateRequestBody = { stripe_payment_method_id: string }
type CreditCardCreateResponse = {
  brand: string
  create_time: string
  exp_month: number
  exp_year: number
  last4: string
  name: string
  organization_id: string
  payment_method_id: string
  state: string
  update_time: string
}
type CreditCardListResponse = {
  credit_cards: {
    brand: string
    create_time: string
    exp_month: number
    exp_year: number
    last4: string
    name: string
    organization_id: string
    payment_method_id: string
    state: string
    update_time: string
  }[]
}
type CreditCardDeleteResponse = {
  brand: string
  create_time: string
  exp_month: number
  exp_year: number
  last4: string
  name: string
  organization_id: string
  payment_method_id: string
  state: string
  update_time: string
}
type CreditCardGetResponse = {
  brand: string
  create_time: string
  exp_month: number
  exp_year: number
  last4: string
  name: string
  organization_id: string
  payment_method_id: string
  state: string
  update_time: string
}
type PaymentMethodCustomGetResponse = {
  create_time: string
  organization_id: string
  payment_method_id: string
  state: string
  type: 'disabled' | 'no_payment_expected' | 'partner'
  update_time: string
}
type PaymentMethodCustomListResponse = {
  custom_methods: {
    create_time: string
    organization_id: string
    payment_method_id: string
    state: string
    type: 'disabled' | 'no_payment_expected' | 'partner'
    update_time: string
  }[]
}
type PaymentMethodsListResponse = {
  payment_methods: {
    payment_method_id: string
    payment_method_type:
      | 'aws_subscription'
      | 'azure_subscription'
      | 'bank_transfer'
      | 'credit_card'
      | 'gcp_subscription'
      | 'custom'
  }[]
}
type OrganizationVpcCloudsListResponse = {
  clouds: {
    cloud_description?: string
    cloud_name: string
    geo_latitude?: number
    geo_longitude?: number
    geo_region: string
    provider?: string
    provider_description?: string
  }[]
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type OrganizationVpcCreateRequestBody = {
  clouds: { cloud_name: string; network_cidr: string }[]
  display_name?: string
  peering_connections: {
    peer_azure_app_id?: string
    peer_azure_tenant_id?: string
    peer_cloud_account: string
    peer_region?: string
    peer_resource_group?: string
    peer_vpc: string
    user_peer_network_cidrs?: string[]
  }[]
}
type OrganizationVpcCreateResponse = {
  clouds: { cloud_name: string; network_cidr: string }[]
  create_time: string
  display_name: string
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  organization_id: string
  organization_vpc_id: string
  peering_connections: {
    create_time: string
    peer_azure_app_id: string
    peer_azure_tenant_id: string
    peer_cloud_account: string
    peer_region?: string
    peer_resource_group: string
    peer_vpc: string
    peering_connection_id?: string
    state:
      | 'ACTIVE'
      | 'APPROVED'
      | 'APPROVED_PEER_REQUESTED'
      | 'DELETED'
      | 'DELETED_BY_PEER'
      | 'DELETING'
      | 'ERROR'
      | 'INVALID_SPECIFICATION'
      | 'PENDING_PEER'
      | 'REJECTED_BY_PEER'
    state_info: {
      message: string
      type: string
      warnings?: {
        conflicting_aws_account_id?: string
        conflicting_aws_vpc_id?: string
        conflicting_aws_vpc_peering_connection_id?: string
        message: string
        type: 'overlapping-peer-vpc-ip-ranges' | 'upcloud-peering-in-error'
      }[]
    }
    update_time: string
    user_peer_network_cidrs: string[]
    vpc_peering_connection_type:
      | 'aws-tgw-vpc-attachment'
      | 'aws-vpc-peering-connection'
      | 'azure-vhub-vnet-connection'
      | 'azure-vnet-peering'
      | 'do-vpc-peering'
      | 'google-vpc-peering'
      | 'upcloud-vpc-peering'
  }[]
  pending_build_only_peering_connections?: string
  state: 'ACTIVE' | 'APPROVED' | 'DELETED' | 'DELETING'
  update_time: string
}
type OrganizationVpcListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  vpcs: {
    clouds: { cloud_name: string; network_cidr: string }[]
    create_time: string
    display_name: string
    organization_id: string
    organization_vpc_id: string
    state: 'ACTIVE' | 'APPROVED' | 'DELETED' | 'DELETING'
    update_time: string
  }[]
}
type OrganizationVpcDeleteResponse = {
  clouds: { cloud_name: string; network_cidr: string }[]
  create_time: string
  display_name: string
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  organization_id: string
  organization_vpc_id: string
  peering_connections: {
    create_time: string
    peer_azure_app_id: string
    peer_azure_tenant_id: string
    peer_cloud_account: string
    peer_region?: string
    peer_resource_group: string
    peer_vpc: string
    peering_connection_id?: string
    state:
      | 'ACTIVE'
      | 'APPROVED'
      | 'APPROVED_PEER_REQUESTED'
      | 'DELETED'
      | 'DELETED_BY_PEER'
      | 'DELETING'
      | 'ERROR'
      | 'INVALID_SPECIFICATION'
      | 'PENDING_PEER'
      | 'REJECTED_BY_PEER'
    state_info: {
      message: string
      type: string
      warnings?: {
        conflicting_aws_account_id?: string
        conflicting_aws_vpc_id?: string
        conflicting_aws_vpc_peering_connection_id?: string
        message: string
        type: 'overlapping-peer-vpc-ip-ranges' | 'upcloud-peering-in-error'
      }[]
    }
    update_time: string
    user_peer_network_cidrs: string[]
    vpc_peering_connection_type:
      | 'aws-tgw-vpc-attachment'
      | 'aws-vpc-peering-connection'
      | 'azure-vhub-vnet-connection'
      | 'azure-vnet-peering'
      | 'do-vpc-peering'
      | 'google-vpc-peering'
      | 'upcloud-vpc-peering'
  }[]
  pending_build_only_peering_connections?: string
  state: 'ACTIVE' | 'APPROVED' | 'DELETED' | 'DELETING'
  update_time: string
}
type OrganizationVpcGetResponse = {
  clouds: { cloud_name: string; network_cidr: string }[]
  create_time: string
  display_name: string
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  organization_id: string
  organization_vpc_id: string
  peering_connections: {
    create_time: string
    peer_azure_app_id: string
    peer_azure_tenant_id: string
    peer_cloud_account: string
    peer_region?: string
    peer_resource_group: string
    peer_vpc: string
    peering_connection_id?: string
    state:
      | 'ACTIVE'
      | 'APPROVED'
      | 'APPROVED_PEER_REQUESTED'
      | 'DELETED'
      | 'DELETED_BY_PEER'
      | 'DELETING'
      | 'ERROR'
      | 'INVALID_SPECIFICATION'
      | 'PENDING_PEER'
      | 'REJECTED_BY_PEER'
    state_info: {
      message: string
      type: string
      warnings?: {
        conflicting_aws_account_id?: string
        conflicting_aws_vpc_id?: string
        conflicting_aws_vpc_peering_connection_id?: string
        message: string
        type: 'overlapping-peer-vpc-ip-ranges' | 'upcloud-peering-in-error'
      }[]
    }
    update_time: string
    user_peer_network_cidrs: string[]
    vpc_peering_connection_type:
      | 'aws-tgw-vpc-attachment'
      | 'aws-vpc-peering-connection'
      | 'azure-vhub-vnet-connection'
      | 'azure-vnet-peering'
      | 'do-vpc-peering'
      | 'google-vpc-peering'
      | 'upcloud-vpc-peering'
  }[]
  pending_build_only_peering_connections?: string
  state: 'ACTIVE' | 'APPROVED' | 'DELETED' | 'DELETING'
  update_time: string
}
type OrganizationVpcUpdateRequestBody = { display_name?: string }
type OrganizationVpcUpdateResponse = {
  clouds: { cloud_name: string; network_cidr: string }[]
  create_time: string
  display_name: string
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  organization_id: string
  organization_vpc_id: string
  peering_connections: {
    create_time: string
    peer_azure_app_id: string
    peer_azure_tenant_id: string
    peer_cloud_account: string
    peer_region?: string
    peer_resource_group: string
    peer_vpc: string
    peering_connection_id?: string
    state:
      | 'ACTIVE'
      | 'APPROVED'
      | 'APPROVED_PEER_REQUESTED'
      | 'DELETED'
      | 'DELETED_BY_PEER'
      | 'DELETING'
      | 'ERROR'
      | 'INVALID_SPECIFICATION'
      | 'PENDING_PEER'
      | 'REJECTED_BY_PEER'
    state_info: {
      message: string
      type: string
      warnings?: {
        conflicting_aws_account_id?: string
        conflicting_aws_vpc_id?: string
        conflicting_aws_vpc_peering_connection_id?: string
        message: string
        type: 'overlapping-peer-vpc-ip-ranges' | 'upcloud-peering-in-error'
      }[]
    }
    update_time: string
    user_peer_network_cidrs: string[]
    vpc_peering_connection_type:
      | 'aws-tgw-vpc-attachment'
      | 'aws-vpc-peering-connection'
      | 'azure-vhub-vnet-connection'
      | 'azure-vnet-peering'
      | 'do-vpc-peering'
      | 'google-vpc-peering'
      | 'upcloud-vpc-peering'
  }[]
  pending_build_only_peering_connections?: string
  state: 'ACTIVE' | 'APPROVED' | 'DELETED' | 'DELETING'
  update_time: string
}
type OrganizationVpcPeeringConnectionCreateRequestBody = {
  peer_azure_app_id?: string
  peer_azure_tenant_id?: string
  peer_cloud_account: string
  peer_region?: string
  peer_resource_group?: string
  peer_vpc: string
  user_peer_network_cidrs?: string[]
}
type OrganizationVpcPeeringConnectionCreateResponse = {
  create_time: string
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  peer_azure_app_id: string
  peer_azure_tenant_id: string
  peer_cloud_account: string
  peer_region?: string
  peer_resource_group: string
  peer_vpc: string
  peering_connection_id?: string
  state:
    | 'ACTIVE'
    | 'APPROVED'
    | 'APPROVED_PEER_REQUESTED'
    | 'DELETED'
    | 'DELETED_BY_PEER'
    | 'DELETING'
    | 'ERROR'
    | 'INVALID_SPECIFICATION'
    | 'PENDING_PEER'
    | 'REJECTED_BY_PEER'
  state_info: {
    message: string
    type: string
    warnings?: {
      conflicting_aws_account_id?: string
      conflicting_aws_vpc_id?: string
      conflicting_aws_vpc_peering_connection_id?: string
      message: string
      type: 'overlapping-peer-vpc-ip-ranges' | 'upcloud-peering-in-error'
    }[]
  }
  update_time: string
  user_peer_network_cidrs: string[]
  vpc_peering_connection_type:
    | 'aws-tgw-vpc-attachment'
    | 'aws-vpc-peering-connection'
    | 'azure-vhub-vnet-connection'
    | 'azure-vnet-peering'
    | 'do-vpc-peering'
    | 'google-vpc-peering'
    | 'upcloud-vpc-peering'
}
type OrganizationVpcPeeringConnectionDeleteByIdResponse = {
  create_time: string
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  peer_azure_app_id: string
  peer_azure_tenant_id: string
  peer_cloud_account: string
  peer_region?: string
  peer_resource_group: string
  peer_vpc: string
  peering_connection_id?: string
  state:
    | 'ACTIVE'
    | 'APPROVED'
    | 'APPROVED_PEER_REQUESTED'
    | 'DELETED'
    | 'DELETED_BY_PEER'
    | 'DELETING'
    | 'ERROR'
    | 'INVALID_SPECIFICATION'
    | 'PENDING_PEER'
    | 'REJECTED_BY_PEER'
  state_info: {
    message: string
    type: string
    warnings?: {
      conflicting_aws_account_id?: string
      conflicting_aws_vpc_id?: string
      conflicting_aws_vpc_peering_connection_id?: string
      message: string
      type: 'overlapping-peer-vpc-ip-ranges' | 'upcloud-peering-in-error'
    }[]
  }
  update_time: string
  user_peer_network_cidrs: string[]
  vpc_peering_connection_type:
    | 'aws-tgw-vpc-attachment'
    | 'aws-vpc-peering-connection'
    | 'azure-vhub-vnet-connection'
    | 'azure-vnet-peering'
    | 'do-vpc-peering'
    | 'google-vpc-peering'
    | 'upcloud-vpc-peering'
}
type OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateResponse = {
  clouds: { cloud_name: string; network_cidr: string }[]
  create_time: string
  display_name: string
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  organization_id: string
  organization_vpc_id: string
  peering_connections: {
    create_time: string
    peer_azure_app_id: string
    peer_azure_tenant_id: string
    peer_cloud_account: string
    peer_region?: string
    peer_resource_group: string
    peer_vpc: string
    peering_connection_id?: string
    state:
      | 'ACTIVE'
      | 'APPROVED'
      | 'APPROVED_PEER_REQUESTED'
      | 'DELETED'
      | 'DELETED_BY_PEER'
      | 'DELETING'
      | 'ERROR'
      | 'INVALID_SPECIFICATION'
      | 'PENDING_PEER'
      | 'REJECTED_BY_PEER'
    state_info: {
      message: string
      type: string
      warnings?: {
        conflicting_aws_account_id?: string
        conflicting_aws_vpc_id?: string
        conflicting_aws_vpc_peering_connection_id?: string
        message: string
        type: 'overlapping-peer-vpc-ip-ranges' | 'upcloud-peering-in-error'
      }[]
    }
    update_time: string
    user_peer_network_cidrs: string[]
    vpc_peering_connection_type:
      | 'aws-tgw-vpc-attachment'
      | 'aws-vpc-peering-connection'
      | 'azure-vhub-vnet-connection'
      | 'azure-vnet-peering'
      | 'do-vpc-peering'
      | 'google-vpc-peering'
      | 'upcloud-vpc-peering'
  }[]
  pending_build_only_peering_connections?: string
  state: 'ACTIVE' | 'APPROVED' | 'DELETED' | 'DELETING'
  update_time: string
}
type OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateV2RequestBody = {
  add?: {
    cidr: string
    peer_cloud_account: string
    peer_resource_group?: string
    peer_vpc: string
  }[]
  delete?: string[]
}
type OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateV2Response = {
  clouds: { cloud_name: string; network_cidr: string }[]
  create_time: string
  display_name: string
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  organization_id: string
  organization_vpc_id: string
  peering_connections: {
    create_time: string
    peer_azure_app_id: string
    peer_azure_tenant_id: string
    peer_cloud_account: string
    peer_region?: string
    peer_resource_group: string
    peer_vpc: string
    peering_connection_id?: string
    state:
      | 'ACTIVE'
      | 'APPROVED'
      | 'APPROVED_PEER_REQUESTED'
      | 'DELETED'
      | 'DELETED_BY_PEER'
      | 'DELETING'
      | 'ERROR'
      | 'INVALID_SPECIFICATION'
      | 'PENDING_PEER'
      | 'REJECTED_BY_PEER'
    state_info: {
      message: string
      type: string
      warnings?: {
        conflicting_aws_account_id?: string
        conflicting_aws_vpc_id?: string
        conflicting_aws_vpc_peering_connection_id?: string
        message: string
        type: 'overlapping-peer-vpc-ip-ranges' | 'upcloud-peering-in-error'
      }[]
    }
    update_time: string
    user_peer_network_cidrs: string[]
    vpc_peering_connection_type:
      | 'aws-tgw-vpc-attachment'
      | 'aws-vpc-peering-connection'
      | 'azure-vhub-vnet-connection'
      | 'azure-vnet-peering'
      | 'do-vpc-peering'
      | 'google-vpc-peering'
      | 'upcloud-vpc-peering'
  }[]
  pending_build_only_peering_connections?: string
  state: 'ACTIVE' | 'APPROVED' | 'DELETED' | 'DELETING'
  update_time: string
}
type OrganizationVpcPeeringConnectionTypesListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  vpc_peering_connection_types: {
    cloud_name: string
    price_usd: string
    vpc_peering_connection_type:
      | 'aws-tgw-vpc-attachment'
      | 'aws-vpc-peering-connection'
      | 'azure-vhub-vnet-connection'
      | 'azure-vnet-peering'
      | 'do-vpc-peering'
      | 'google-vpc-peering'
      | 'upcloud-vpc-peering'
  }[]
}
type OrganizationVpcPeeringConnectionsRefreshResponse = {
  clouds: { cloud_name: string; network_cidr: string }[]
  create_time: string
  display_name: string
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  organization_id: string
  organization_vpc_id: string
  peering_connections: {
    create_time: string
    peer_azure_app_id: string
    peer_azure_tenant_id: string
    peer_cloud_account: string
    peer_region?: string
    peer_resource_group: string
    peer_vpc: string
    peering_connection_id?: string
    state:
      | 'ACTIVE'
      | 'APPROVED'
      | 'APPROVED_PEER_REQUESTED'
      | 'DELETED'
      | 'DELETED_BY_PEER'
      | 'DELETING'
      | 'ERROR'
      | 'INVALID_SPECIFICATION'
      | 'PENDING_PEER'
      | 'REJECTED_BY_PEER'
    state_info: {
      message: string
      type: string
      warnings?: {
        conflicting_aws_account_id?: string
        conflicting_aws_vpc_id?: string
        conflicting_aws_vpc_peering_connection_id?: string
        message: string
        type: 'overlapping-peer-vpc-ip-ranges' | 'upcloud-peering-in-error'
      }[]
    }
    update_time: string
    user_peer_network_cidrs: string[]
    vpc_peering_connection_type:
      | 'aws-tgw-vpc-attachment'
      | 'aws-vpc-peering-connection'
      | 'azure-vhub-vnet-connection'
      | 'azure-vnet-peering'
      | 'do-vpc-peering'
      | 'google-vpc-peering'
      | 'upcloud-vpc-peering'
  }[]
  pending_build_only_peering_connections?: string
  state: 'ACTIVE' | 'APPROVED' | 'DELETED' | 'DELETING'
  update_time: string
}
type DiscoveredOrganizationListResponse = {
  discovered_organizations: {
    create_time: string
    organization_id: string
    organization_name: string
    users: {
      create_time: string
      is_super_admin: boolean
      real_name: string
      user_email: string
      user_id: string
    }[]
  }[]
}
type OrganizationAuthenticationConfigGetResponse = {
  mcp_enabled?: boolean
  mcp_read_only?: boolean
  oauth_enabled?: boolean
  password_auth_enabled?: boolean
  personal_tokens_enabled?: boolean
  personal_tokens_require_allowed_auth_method?: boolean
  saml_allow_external?: boolean
  saml_enabled?: boolean
  two_factor_required?: boolean
}
type OrganizationAuthenticationConfigUpdateRequestBody = {
  mcp_enabled?: boolean
  mcp_read_only?: boolean
  oauth_enabled?: boolean
  password_auth_enabled?: boolean
  personal_tokens_enabled?: boolean
  personal_tokens_require_allowed_auth_method?: boolean
  saml_allow_external?: boolean
  saml_enabled?: boolean
  two_factor_required?: boolean
}
type OrganizationAuthenticationConfigUpdateResponse = {
  mcp_enabled?: boolean
  mcp_read_only?: boolean
  oauth_enabled?: boolean
  password_auth_enabled?: boolean
  personal_tokens_enabled?: boolean
  personal_tokens_require_allowed_auth_method?: boolean
  saml_allow_external?: boolean
  saml_enabled?: boolean
  two_factor_required?: boolean
}
type OrganizationBillingReportReadRequestBody = {
  billing_group_name?: string
  ending_date: string
  service_name?: string
  starting_date: string
}
type OrganizationBillingReportReadResponse = {
  line_items: {
    billing_group_id: string
    ending_before: string
    list_price: number
    name: string
    presentation_group_values: { [key: string]: unknown }
    pricing_group_values: { [key: string]: unknown }
    product_custom_fields: { [key: string]: unknown }
    product_tags: string[]
    product_type:
      | 'FixedProductListItem'
      | 'UsageProductListItem'
      | 'SubscriptionProductListItem'
      | 'CompositeProductListItem'
    quantity: number
    starting_at: string
    total: number
    type:
      | 'scheduled'
      | 'commit_purchase'
      | 'usage'
      | 'subscription'
      | 'applied_commit_or_credit'
      | 'cpu_conversion'
    unit_price: number
  }[]
}
type OrganizationGetResponse = {
  account_id: string
  create_time: string
  default_governance_user_group_id?: string
  organization_id: string
  organization_name: string
  tier: 'business' | 'personal'
  update_time: string
}
type OrganizationUpdateRequestBody = { name?: string; tier?: 'business' | 'personal' }
type OrganizationUpdateResponse = {
  account_id: string
  create_time: string
  default_governance_user_group_id?: string
  organization_id: string
  organization_name: string
  tier: 'business' | 'personal'
  update_time: string
}
type OrganizationEventLogsDownloadRequestBody = {
  asset_filters?: {
    '\\'?: string
    actor?: string
    actor_user_id?: string
    billing_group_id?: string
    project_id?: string
    service_id?: string
    unit_id?: string
  }
  event_types?: string[]
  from_time?: string
  to_time?: string
}
type OrganizationEventLogsGetRequestBody = {
  asset_filters?: {
    '\\'?: string
    actor?: string
    actor_user_id?: string
    billing_group_id?: string
    project_id?: string
    service_id?: string
    unit_id?: string
  }
  cursor?: string
  event_types?: string[]
  from_time?: string
  limit?: number
  order_by?: 'create_time:asc' | 'create_time:desc'
  to_time?: string
}
type OrganizationEventLogsGetResponse = {
  events: {
    actor?: string
    actor_user_id?: string
    billing_group_id?: string
    create_time: string
    event_type: string
    log_entry_id: string
    metadata?: { [key: string]: unknown }
    organization_id?: string
    project_id?: string
    service_id?: string
    summary: string
    unit_id?: string
  }[]
  next?: string
  previous?: string
}
type OrganizationGovernanceAccessCreateRequestBody = {
  access_data: {
    acls: {
      host: string
      operation: 'Read' | 'Write'
      permission_type: 'ALLOW'
      resource_name: string
      resource_type: 'Topic'
    }[]
    project_name: string
    service_name: string
    username: string
  }
  access_name: string
  access_type: 'KAFKA'
  owner_user_group_id?: string
}
type OrganizationGovernanceAccessCreateResponse = {
  access: {
    access_data: {
      acls: {
        host: string
        id: string
        operation: 'Read' | 'Write'
        pattern_type: 'LITERAL'
        permission_type: 'ALLOW'
        principal: string
        resource_name: string
        resource_type: 'Topic'
      }[]
      project_name: string
      service_name: string
      username: string
    }
    access_id: string
    access_name: string
    access_type: 'KAFKA'
    create_time: string
    created_by: string
    credentials_consumed: boolean
    credentials_user_id: string
    owner_user_group_id?: string
  }
}
type OrganizationGovernanceAccessListResponse = {
  access: {
    access_data: {
      acls: {
        host: string
        id: string
        operation: 'Read' | 'Write'
        pattern_type: 'LITERAL'
        permission_type: 'ALLOW'
        principal: string
        resource_name: string
        resource_type: 'Topic'
      }[]
      project_name: string
      service_name: string
      username: string
    }
    access_id: string
    access_name: string
    access_type: 'KAFKA'
    create_time: string
    created_by: string
    credentials_consumed: boolean
    credentials_user_id: string
    owner_user_group_id?: string
  }[]
  first?: string
  last?: string
  next?: string
  prev?: string
  total_count?: number
}
type OrganizationGovernanceAccessCredentialsGetResponse = {
  credentials: { access_cert: string; access_key: string; password: string }
}
type OrganizationGovernanceAccessDeleteResponse = { access_id: string }
type OrganizationGovernanceAccessGetResponse = {
  access: {
    access_data: {
      acls: {
        host: string
        id: string
        operation: 'Read' | 'Write'
        pattern_type: 'LITERAL'
        permission_type: 'ALLOW'
        principal: string
        resource_name: string
        resource_type: 'Topic'
      }[]
      project_name: string
      service_name: string
      username: string
    }
    access_id: string
    access_name: string
    access_type: 'KAFKA'
    create_time: string
    created_by: string
    credentials_consumed: boolean
    credentials_user_id: string
    owner_user_group_id?: string
  }
}
type OrganizationIPAllowListGetResponse = {
  api_client_ip_allowlist: string[]
  api_client_ip_allowlist_enabled: boolean
}
type OrganizationIPAllowListSetRequestBody = {
  api_client_ip_allowlist: string[]
  api_client_ip_allowlist_enabled: boolean
}
type OrganizationProjectsCreateRequestBody = {
  base_port?: number
  billing_group_id: string
  parent_id?: string
  project_id: string
  tags: { ANY?: string }
  tech_emails?: { email: string }[]
}
type OrganizationProjectsCreateResponse = {
  account_id?: string
  base_port?: number
  billing_group_id?: string
  end_of_life_extension: { ANY?: { eol_date: string; version: string } }
  features?: { ANY?: boolean }
  organization_id: string
  parent_id: string
  project_id: string
  tags: { ANY?: string }
  tech_emails: { email: string }[]
}
type OrganizationProjectsListResponse = {
  projects: {
    account_id?: string
    base_port?: number
    billing_group_id?: string
    end_of_life_extension: { ANY?: { eol_date: string; version: string } }
    parent_id: string
    project_id: string
    tags: { ANY?: string }
    tech_emails: { email: string }[]
  }[]
  total_project_count: number
}
type OrganizationProjectsGetResponse = {
  account_id?: string
  base_port?: number
  billing_group_id?: string
  end_of_life_extension: { ANY?: { eol_date: string; version: string } }
  features?: { ANY?: boolean }
  organization_id: string
  parent_id: string
  project_id: string
  tags: { ANY?: string }
  tech_emails: { email: string }[]
}
type OrganizationProjectsUpdateRequestBody = {
  base_port?: number
  billing_group_id?: string
  organization_id?: string
  parent_id?: string
  project_name?: string
  tags?: { ANY?: string }
  tech_emails?: { email: string }[]
}
type OrganizationProjectsUpdateResponse = {
  account_id?: string
  base_port?: number
  billing_group_id?: string
  end_of_life_extension: { ANY?: { eol_date: string; version: string } }
  features?: { ANY?: boolean }
  organization_id: string
  parent_id: string
  project_id: string
  tags: { ANY?: string }
  tech_emails: { email: string }[]
}
type OrganizationServiceLogCountsGetRequestBody = {
  build_id?: string
  component?: string
  from_time?: string
  hostname?: string
  interval_seconds?: number
  log_type?: 'application-build' | 'application-run'
  node_role?: string
  severity?: 'emergency' | 'alert' | 'critical' | 'error' | 'warning' | 'notice' | 'info' | 'debug'
  to_time?: string
}
type OrganizationServiceLogCountsGetResponse = {
  buckets: {
    counts: {
      alert: number
      critical: number
      debug: number
      emergency: number
      error: number
      info: number
      notice: number
      warning: number
    }
    start_time: string
  }[]
  from_time: string
  interval_seconds: number
  to_time: string
  totals: {
    alert: number
    critical: number
    debug: number
    emergency: number
    error: number
    info: number
    notice: number
    warning: number
  }
}
type OrganizationServiceLogsGetRequestBody = {
  build_id?: string
  component?: string
  cursor?: string
  from_time?: string
  hostname?: string
  limit?: number
  log_type?: 'application-build' | 'application-run'
  node_role?: string
  order_by?: 'log_time:asc' | 'log_time:desc'
  severity?: 'emergency' | 'alert' | 'critical' | 'error' | 'warning' | 'notice' | 'info' | 'debug'
  to_time?: string
}
type OrganizationServiceLogsGetResponse = {
  logs: {
    component: string
    hostname: string
    log_time: string
    metadata?: { ANY?: string }
    msg: string
    severity: string
  }[]
  next?: string
  previous?: string
}
type OrganizationUserInvitationAcceptRequestBody = { action?: 'accept' }
type OrganizationUserInvitationsListResponse = {
  invitations: {
    create_time: string
    expiry_time: string
    invited_by: string
    user_email: string
  }[]
}
type OrganizationUserInviteRequestBody = { user_email: string }
type ProjectEventLogsDownloadRequestBody = {
  asset_filters?: { '\\'?: string; actor?: string; actor_user_id?: string; service_id?: string }
  event_types?: string[]
  from_time?: string
  to_time?: string
}
type ProjectEventLogsGetRequestBody = {
  asset_filters?: { '\\'?: string; actor?: string; actor_user_id?: string; service_id?: string }
  cursor?: string
  event_types?: string[]
  from_time?: string
  limit?: number
  order_by?: 'create_time:asc' | 'create_time:desc'
  to_time?: string
}
type ProjectEventLogsGetResponse = {
  events: {
    actor?: string
    actor_user_id?: string
    billing_group_id?: string
    create_time: string
    event_type: string
    log_entry_id: string
    metadata?: { [key: string]: unknown }
    organization_id?: string
    project_id?: string
    service_id?: string
    summary: string
    unit_id?: string
  }[]
  next?: string
  previous?: string
}
type UserOrganizationCreateRequestBody = {
  organization_name: string
  primary_billing_group_id?: string
  tier: 'business' | 'personal'
}
type UserOrganizationCreateResponse = {
  account_id: string
  create_time: string
  default_governance_user_group_id?: string
  organization_id: string
  organization_name: string
  tier: 'business' | 'personal'
  update_time: string
}
type UserOrganizationsListResponse = {
  organizations: {
    account_id: string
    create_time: string
    default_governance_user_group_id?: string
    organization_id: string
    organization_name: string
    tier: 'business' | 'personal'
    update_time: string
  }[]
}
type VcsIntegrationListResponse = {
  vcs_integrations: {
    create_time: string
    remote_configure_url?: string
    vcs_account_name: string
    vcs_integration_id: string
    vcs_type: 'github'
  }[]
}
type VcsIntegrationRepositoryBranchListResponse = {
  branches: { commit_sha: string; name: string }[]
  next?: string
  previous?: string
}
type VcsIntegrationRepositoryContainerManifestFilesListResponse = {
  container_manifest_files: {
    container_manifest_type: 'compose' | 'containerfile'
    file_path: string
    file_sha: string
  }[]
}
type VcsIntegrationRepositoryFileScanRequestBody = {
  branch: string
  file_path: string
  repository_url: string
}
type VcsIntegrationRepositoryFileScanResponse = {
  file_scan: {
    container_manifest_type?: 'compose' | 'containerfile'
    scanned_attributes?: {
      attribute_type: 'port' | 'environment_variable'
      description: string
      file_path?: string
      line_number: number
      value: string
    }[]
    service_suggestions?: {
      service_integrations?: {
        integration_type:
          | 'alert_triage_kafka'
          | 'alertmanager'
          | 'application_service_credential'
          | 'autoscaler'
          | 'autoscaler_service'
          | 'caching'
          | 'clickhouse_credentials'
          | 'clickhouse_kafka'
          | 'clickhouse_postgresql'
          | 'context_catalog_postgresql'
          | 'dashboard'
          | 'datadog'
          | 'datahub_metadata_ingestion'
          | 'datasource'
          | 'disaster_recovery'
          | 'external_aws_cloudwatch_logs'
          | 'external_aws_cloudwatch_metrics'
          | 'external_elasticsearch_logs'
          | 'external_google_cloud_logging'
          | 'external_opensearch_logs'
          | 'flink'
          | 'flink_external_bigquery'
          | 'flink_external_kafka'
          | 'flink_external_postgresql'
          | 'internal_connectivity'
          | 'jolokia'
          | 'kafka_connect'
          | 'kafka_connect_postgresql'
          | 'kafka_inkless_postgresql'
          | 'kafka_logs'
          | 'kafka_mirrormaker'
          | 'logs'
          | 'metrics'
          | 'opensearch_cross_cluster_replication'
          | 'opensearch_cross_cluster_search'
          | 'opentelemetry'
          | 'pg_for_analytics_credentials'
          | 'postgresql_clickhouse_cdc'
          | 'prometheus'
          | 'read_replica'
          | 'rsyslog'
          | 'schema_registry_proxy'
          | 'service_composition'
          | 'stresstester'
          | 'thanos_distributed_query'
          | 'thanos_migrate'
          | 'thanos_object_storage'
          | 'thanoscompactor'
          | 'thanosquery'
          | 'thanosruler'
          | 'thanosstore'
          | 'vector'
          | 'vmalert'
        source_service: string
        user_config: { [key: string]: unknown }
      }[]
      service_name: string
      service_type: string
      user_config?: {
        application: {
          environment_variables: { key: string; kind: 'secret' | 'variable'; value: string }[]
          ports: {
            custom_domains?: string[]
            name: string
            port: number
            protocol: 'HTTP'
            security?: {
              authentication_method: 'oidc' | 'aiven_platform' | 'okta'
              oidc?: { client_id: string; client_secret: string; issuer_url: string; name: string }
              scopes?: string[]
            }
          }[]
          source: {
            branch: string
            build_path: string
            containerfile_path: string
            remote_repository_id: string
            repository_url: string
            vcs_integration_id: string
          }
        }
      }
    }[]
  }
}
type VcsIntegrationRepositoryListResponse = {
  next?: string
  previous?: string
  repositories: {
    default_branch_name: string
    full_name: string
    name: string
    remote_repository_id: string
    source_url: string
    vcs_integration_id: string
    vcs_type: string
  }[]
}
type UserCreditCardAddResponse = {
  card: {
    brand: string
    card_id: string
    country: string
    country_code: string
    exp_month: number
    exp_year: number
    last4: string
    name: string
    organization_id?: string
    projects: string[]
  }
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type UserCreditCardsListResponse = {
  cards: {
    brand: string
    card_id: string
    country: string
    country_code: string
    exp_month: number
    exp_year: number
    last4: string
    name: string
    organization_id?: string
    projects: string[]
  }[]
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type UserCreditCardDeleteResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type UserCreditCardUpdateResponse = {
  card: {
    brand: string
    card_id: string
    country: string
    country_code: string
    exp_month: number
    exp_year: number
    last4: string
    name: string
    organization_id?: string
    projects: string[]
  }
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type PermissionsGetResponse = {
  permissions: {
    create_time: string
    permissions: string[]
    principal_id: string
    principal_type: 'user' | 'user_group'
    update_time: string
  }[]
}
type PermissionsSetRequestBody = {
  permissions: {
    permissions: string[]
    principal_id: string
    principal_type: 'user' | 'user_group'
  }[]
}
type PermissionsUpdateRequestBody = {
  operation?: 'grant' | 'set' | 'revoke'
  permissions: {
    permissions: string[]
    principal_id: string
    principal_type: 'user' | 'user_group'
  }[]
}
type ListProjectVpcPeeringConnectionTypesResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  vpc_peering_connection_types: {
    cloud_name: string
    price_usd: string
    vpc_peering_connection_type:
      | 'aws-tgw-vpc-attachment'
      | 'aws-vpc-peering-connection'
      | 'azure-vhub-vnet-connection'
      | 'azure-vnet-peering'
      | 'do-vpc-peering'
      | 'google-vpc-peering'
      | 'upcloud-vpc-peering'
  }[]
}
type ProjectAlertsListResponse = {
  alerts: {
    create_time: string
    event: string
    node_name?: string
    project_name: string
    service_name?: string
    service_type?: string
    severity: string
  }[]
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ProjectCreateRequestBody = {
  account_id?: string
  add_account_owners_admin_access?: boolean
  address_lines?: string[]
  base_port?: number
  billing_address?: string
  billing_currency?:
    | 'AUD'
    | 'CAD'
    | 'CHF'
    | 'DKK'
    | 'EUR'
    | 'GBP'
    | 'JPY'
    | 'NOK'
    | 'NZD'
    | 'SEK'
    | 'SGD'
    | 'USD'
  billing_emails?: { email: string }[]
  billing_extra_text?: string
  billing_group_id?: string
  card_id?: string
  city?: string
  cloud?: string
  company?: string
  copy_from_project?: string
  copy_tags?: boolean
  country_code?: string
  project: string
  state?: string
  tags?: { [key: string]: unknown }
  tech_emails?: { email: string }[]
  use_source_project_billing_group?: boolean
  vat_id?: string
  zip_code?: string
}
type ProjectCreateResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  project: {
    account_id: string
    account_name?: string
    address_lines?: string[]
    available_credits?: string
    billing_address?: string
    billing_currency?:
      | 'AUD'
      | 'CAD'
      | 'CHF'
      | 'DKK'
      | 'EUR'
      | 'GBP'
      | 'JPY'
      | 'NOK'
      | 'NZD'
      | 'SEK'
      | 'SGD'
      | 'USD'
    billing_emails?: { email: string }[]
    billing_extra_text?: string
    billing_group_id: string
    billing_group_name?: string
    card_info?: {
      brand: string
      card_id: string
      country: string
      country_code: string
      exp_month: number
      exp_year: number
      last4: string
      name: string
      user_email: string
    }
    city?: string
    company?: string
    country?: string
    country_code?: string
    default_cloud: string
    end_of_life_extension?: { elasticsearch?: { eol_date: string; version: string } }
    estimated_balance?: string
    estimated_balance_local?: string
    features?: { [key: string]: unknown }
    organization_id: string
    payment_method?: string
    project_name: string
    state?: string
    tags?: { [key: string]: unknown }
    tech_emails?: { email: string }[]
    tenant_id?: string
    trial_expiration_time?: string
    vat_id?: string
    zip_code?: string
  }
}
type ProjectListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  project_membership: {
    ANY?:
      | 'admin'
      | 'application:access:connect'
      | 'developer'
      | 'operator'
      | 'organization:app_users:write'
      | 'organization:billing:read'
      | 'organization:billing:write'
      | 'organization:domains:write'
      | 'organization:event_logs:read'
      | 'organization:groups:read'
      | 'organization:groups:write'
      | 'organization:networking:read'
      | 'organization:networking:write'
      | 'organization:projects:write'
      | 'organization:sustainability:read'
      | 'organization:users:read'
      | 'organization:users:write'
      | 'project:ai_gateway_keys:read'
      | 'project:ai_gateway_keys:write'
      | 'project:audit_logs:read'
      | 'project:event_logs:read'
      | 'project:integrations:read'
      | 'project:integrations:write'
      | 'project:networking:read'
      | 'project:networking:write'
      | 'project:permissions:read'
      | 'project:services:read'
      | 'project:services:write'
      | 'read_only'
      | 'role:organization:admin'
      | 'role:project:admin'
      | 'role:project:manager'
      | 'role:project:read'
      | 'role:services:maintenance'
      | 'role:services:recover'
      | 'service:configuration:write'
      | 'service:data:write'
      | 'service:logs:read'
      | 'service:metrics:read'
      | 'service:secrets:read'
      | 'service:users:write'
  }
  project_memberships: { ANY?: string[] }
  projects: {
    account_id: string
    account_name?: string
    address_lines?: string[]
    available_credits?: string
    billing_address: string
    billing_currency?:
      | 'AUD'
      | 'CAD'
      | 'CHF'
      | 'DKK'
      | 'EUR'
      | 'GBP'
      | 'JPY'
      | 'NOK'
      | 'NZD'
      | 'SEK'
      | 'SGD'
      | 'USD'
    billing_emails: { email: string }[]
    billing_extra_text?: string
    billing_group_id: string
    billing_group_name: string
    card_info?: {
      brand: string
      card_id: string
      country: string
      country_code: string
      exp_month: number
      exp_year: number
      last4: string
      name: string
      user_email: string
    }
    city?: string
    company?: string
    country: string
    country_code: string
    default_cloud: string
    end_of_life_extension?: { elasticsearch?: { eol_date: string; version: string } }
    estimated_balance: string
    estimated_balance_local?: string
    features?: { [key: string]: unknown }
    organization_id: string
    payment_method: string
    project_name: string
    state?: string
    tags?: { [key: string]: unknown }
    tech_emails?: { email: string }[]
    tenant_id?: string
    trial_expiration_time?: string
    vat_id: string
    zip_code?: string
  }[]
}
type ProjectDeleteResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ProjectGetResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  project: {
    account_id: string
    account_name?: string
    address_lines?: string[]
    available_credits?: string
    billing_address: string
    billing_currency?:
      | 'AUD'
      | 'CAD'
      | 'CHF'
      | 'DKK'
      | 'EUR'
      | 'GBP'
      | 'JPY'
      | 'NOK'
      | 'NZD'
      | 'SEK'
      | 'SGD'
      | 'USD'
    billing_emails: { email: string }[]
    billing_extra_text?: string
    billing_group_id: string
    billing_group_name: string
    card_info?: {
      brand: string
      card_id: string
      country: string
      country_code: string
      exp_month: number
      exp_year: number
      last4: string
      name: string
      user_email: string
    }
    city?: string
    company?: string
    country: string
    country_code: string
    default_cloud: string
    end_of_life_extension?: { elasticsearch?: { eol_date: string; version: string } }
    estimated_balance: string
    estimated_balance_local?: string
    features?: { [key: string]: unknown }
    organization_id: string
    payment_method: string
    project_name: string
    state?: string
    tags?: { [key: string]: unknown }
    tech_emails?: { email: string }[]
    tenant_id?: string
    trial_expiration_time?: string
    vat_id: string
    zip_code?: string
  }
}
type ProjectUpdateRequestBody = {
  account_id?: string
  add_account_owners_admin_access?: boolean
  address_lines?: string[]
  billing_address?: string
  billing_currency?:
    | 'AUD'
    | 'CAD'
    | 'CHF'
    | 'DKK'
    | 'EUR'
    | 'GBP'
    | 'JPY'
    | 'NOK'
    | 'NZD'
    | 'SEK'
    | 'SGD'
    | 'USD'
  billing_emails?: { email: string }[]
  billing_extra_text?: string
  billing_group_id?: string
  card_id?: string
  city?: string
  cloud?: string
  company?: string
  country_code?: string
  project_name?: string
  state?: string
  tags?: { [key: string]: unknown }
  tech_emails?: { email: string }[]
  vat_id?: string
  zip_code?: string
}
type ProjectUpdateResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  project: {
    account_id: string
    account_name?: string
    address_lines?: string[]
    available_credits?: string
    billing_address?: string
    billing_currency?:
      | 'AUD'
      | 'CAD'
      | 'CHF'
      | 'DKK'
      | 'EUR'
      | 'GBP'
      | 'JPY'
      | 'NOK'
      | 'NZD'
      | 'SEK'
      | 'SGD'
      | 'USD'
    billing_emails?: { email: string }[]
    billing_extra_text?: string
    billing_group_id: string
    billing_group_name?: string
    card_info?: {
      brand: string
      card_id: string
      country: string
      country_code: string
      exp_month: number
      exp_year: number
      last4: string
      name: string
      user_email: string
    }
    city?: string
    company?: string
    country?: string
    country_code?: string
    default_cloud: string
    end_of_life_extension?: { elasticsearch?: { eol_date: string; version: string } }
    estimated_balance?: string
    estimated_balance_local?: string
    features?: { [key: string]: unknown }
    organization_id: string
    payment_method?: string
    project_name: string
    state?: string
    tags?: { [key: string]: unknown }
    tech_emails?: { email: string }[]
    tenant_id?: string
    trial_expiration_time?: string
    vat_id?: string
    zip_code?: string
  }
}
type ProjectGenerateSbomDownloadUrlResponse = {
  download_url: string
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ProjectGetEventLogsResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  events: {
    actor: string
    event_desc: string
    event_type: string
    id: string
    service_name: string
    time: string
  }[]
  message?: string
}
type ProjectInviteResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ProjectInviteAcceptResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  invite_details: { user_email: string }
  message?: string
}
type ProjectInviteDeleteResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ProjectPrivatelinkAvailabilityListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  privatelink_availability: { cloud_name: string; price_usd: string }[]
}
type ProjectServicePlanListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  service_plans: {
    backup_config: {
      frequent_interval_minutes?: number
      frequent_oldest_age_minutes?: number
      infrequent_interval_minutes?: number
      infrequent_oldest_age_minutes?: number
      interval: number
      max_count: number
      recovery_mode: 'basic' | 'pitr'
    }
    is_cluster_plan?: boolean
    managed_cluster_plan?: boolean
    max_memory_percent?: number
    node_count?: number
    primary_count?: number
    regions?: { [key: string]: unknown }
    service_plan: string
    service_type: string
    shard_count?: number
  }[]
}
type ProjectServicePlanPriceGetResponse = {
  base_price_usd: string
  cloud_name: string
  errors?: { message: string; more_info?: string; status: number }[]
  extra_disk_price_per_gb_usd?: string
  message?: string
  object_storage_gb_price_usd?: string
  service_plan: string
  service_type: string
}
type ProjectServicePlanSpecsGetResponse = {
  backup_config: {
    frequent_interval_minutes?: number
    frequent_oldest_age_minutes?: number
    infrequent_interval_minutes?: number
    infrequent_oldest_age_minutes?: number
    interval: number
    max_count: number
    recovery_mode: 'basic' | 'pitr'
  }
  disk_space_cap_mb?: number
  disk_space_mb: number
  disk_space_step_mb?: number
  errors?: { message: string; more_info?: string; status: number }[]
  max_memory_percent?: number
  message?: string
  node_count: number
  primary_count?: number
  service_plan: string
  service_type: string
  shard_count?: number
}
type ProjectServiceTypesGetResponse = {
  default_version?: string
  description: string
  errors?: { message: string; more_info?: string; status: number }[]
  latest_available_version?: string
  message?: string
  user_config_schema: { [key: string]: unknown }
}
type ProjectServiceTypesListResponse = {
  application?: {
    default_version?: string
    description: string
    latest_available_version?: string
    user_config_schema: { [key: string]: unknown }
  }
  clickhouse?: {
    default_version?: string
    description: string
    latest_available_version?: string
    user_config_schema: { [key: string]: unknown }
  }
  dragonfly?: {
    default_version?: string
    description: string
    latest_available_version?: string
    user_config_schema: { [key: string]: unknown }
  }
  elasticsearch?: {
    default_version?: string
    description: string
    latest_available_version?: string
    user_config_schema: { [key: string]: unknown }
  }
  errors?: { message: string; more_info?: string; status: number }[]
  flink?: {
    default_version?: string
    description: string
    latest_available_version?: string
    user_config_schema: { [key: string]: unknown }
  }
  grafana?: {
    default_version?: string
    description: string
    latest_available_version?: string
    user_config_schema: { [key: string]: unknown }
  }
  kafka?: {
    default_version?: string
    description: string
    latest_available_version?: string
    user_config_schema: { [key: string]: unknown }
  }
  kafka_connect?: {
    default_version?: string
    description: string
    latest_available_version?: string
    user_config_schema: { [key: string]: unknown }
  }
  kafka_mirrormaker?: {
    default_version?: string
    description: string
    latest_available_version?: string
    user_config_schema: { [key: string]: unknown }
  }
  message?: string
  mysql?: {
    default_version?: string
    description: string
    latest_available_version?: string
    user_config_schema: { [key: string]: unknown }
  }
  opensearch?: {
    default_version?: string
    description: string
    latest_available_version?: string
    user_config_schema: { [key: string]: unknown }
  }
  pg?: {
    default_version?: string
    description: string
    latest_available_version?: string
    user_config_schema: { [key: string]: unknown }
  }
  redis?: {
    default_version?: string
    description: string
    latest_available_version?: string
    user_config_schema: { [key: string]: unknown }
  }
  thanos?: {
    default_version?: string
    description: string
    latest_available_version?: string
    user_config_schema: { [key: string]: unknown }
  }
  valkey?: {
    default_version?: string
    description: string
    latest_available_version?: string
    user_config_schema: { [key: string]: unknown }
  }
}
type ProjectTagsListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  tags?: { [key: string]: unknown }
}
type ProjectTagsReplaceRequestBody = { tags: { [key: string]: unknown } }
type ProjectTagsReplaceResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ProjectTagsUpdateRequestBody = { tags: { [key: string]: unknown } }
type ProjectTagsUpdateResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ProjectUserListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  group_users: {
    member_type:
      | 'admin'
      | 'application:access:connect'
      | 'developer'
      | 'operator'
      | 'organization:app_users:write'
      | 'organization:billing:read'
      | 'organization:billing:write'
      | 'organization:domains:write'
      | 'organization:event_logs:read'
      | 'organization:groups:read'
      | 'organization:groups:write'
      | 'organization:networking:read'
      | 'organization:networking:write'
      | 'organization:projects:write'
      | 'organization:sustainability:read'
      | 'organization:users:read'
      | 'organization:users:write'
      | 'project:ai_gateway_keys:read'
      | 'project:ai_gateway_keys:write'
      | 'project:audit_logs:read'
      | 'project:event_logs:read'
      | 'project:integrations:read'
      | 'project:integrations:write'
      | 'project:networking:read'
      | 'project:networking:write'
      | 'project:permissions:read'
      | 'project:services:read'
      | 'project:services:write'
      | 'read_only'
      | 'role:organization:admin'
      | 'role:project:admin'
      | 'role:project:manager'
      | 'role:project:read'
      | 'role:services:maintenance'
      | 'role:services:recover'
      | 'service:configuration:write'
      | 'service:data:write'
      | 'service:logs:read'
      | 'service:metrics:read'
      | 'service:secrets:read'
      | 'service:users:write'
    real_name: string
    user_email: string
    user_group_id: string
  }[]
  invitations: {
    invite_time: string
    invited_user_email: string
    inviting_user_email: string
    member_type:
      | 'admin'
      | 'application:access:connect'
      | 'developer'
      | 'operator'
      | 'organization:app_users:write'
      | 'organization:billing:read'
      | 'organization:billing:write'
      | 'organization:domains:write'
      | 'organization:event_logs:read'
      | 'organization:groups:read'
      | 'organization:groups:write'
      | 'organization:networking:read'
      | 'organization:networking:write'
      | 'organization:projects:write'
      | 'organization:sustainability:read'
      | 'organization:users:read'
      | 'organization:users:write'
      | 'project:ai_gateway_keys:read'
      | 'project:ai_gateway_keys:write'
      | 'project:audit_logs:read'
      | 'project:event_logs:read'
      | 'project:integrations:read'
      | 'project:integrations:write'
      | 'project:networking:read'
      | 'project:networking:write'
      | 'project:permissions:read'
      | 'project:services:read'
      | 'project:services:write'
      | 'read_only'
      | 'role:organization:admin'
      | 'role:project:admin'
      | 'role:project:manager'
      | 'role:project:read'
      | 'role:services:maintenance'
      | 'role:services:recover'
      | 'service:configuration:write'
      | 'service:data:write'
      | 'service:logs:read'
      | 'service:metrics:read'
      | 'service:secrets:read'
      | 'service:users:write'
  }[]
  message?: string
  users: {
    auth: string[]
    billing_contact: boolean
    create_time: string
    member_type:
      | 'admin'
      | 'application:access:connect'
      | 'developer'
      | 'operator'
      | 'organization:app_users:write'
      | 'organization:billing:read'
      | 'organization:billing:write'
      | 'organization:domains:write'
      | 'organization:event_logs:read'
      | 'organization:groups:read'
      | 'organization:groups:write'
      | 'organization:networking:read'
      | 'organization:networking:write'
      | 'organization:projects:write'
      | 'organization:sustainability:read'
      | 'organization:users:read'
      | 'organization:users:write'
      | 'project:ai_gateway_keys:read'
      | 'project:ai_gateway_keys:write'
      | 'project:audit_logs:read'
      | 'project:event_logs:read'
      | 'project:integrations:read'
      | 'project:integrations:write'
      | 'project:networking:read'
      | 'project:networking:write'
      | 'project:permissions:read'
      | 'project:services:read'
      | 'project:services:write'
      | 'read_only'
      | 'role:organization:admin'
      | 'role:project:admin'
      | 'role:project:manager'
      | 'role:project:read'
      | 'role:services:maintenance'
      | 'role:services:recover'
      | 'service:configuration:write'
      | 'service:data:write'
      | 'service:logs:read'
      | 'service:metrics:read'
      | 'service:secrets:read'
      | 'service:users:write'
    real_name?: string
    team_id: string
    team_name: string
    user_email: string
    user_id: string
  }[]
}
type ProjectUserRemoveResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ProjectUserUpdateResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type VpcCreateRequestBody = {
  cloud_name: string
  network_cidr: string
  peering_connections: {
    peer_azure_app_id?: string
    peer_azure_tenant_id?: string
    peer_cloud_account: string
    peer_region?: string
    peer_resource_group?: string
    peer_vpc: string
    user_peer_network_cidrs?: string[]
  }[]
}
type VpcCreateResponse = {
  cloud_name: string
  create_time: string
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  network_cidr: string
  peering_connections: {
    create_time: string
    peer_azure_app_id: string
    peer_azure_tenant_id: string
    peer_cloud_account: string
    peer_region?: string
    peer_resource_group: string
    peer_vpc: string
    peering_connection_id?: string
    state:
      | 'ACTIVE'
      | 'APPROVED'
      | 'APPROVED_PEER_REQUESTED'
      | 'DELETED'
      | 'DELETED_BY_PEER'
      | 'DELETING'
      | 'ERROR'
      | 'INVALID_SPECIFICATION'
      | 'PENDING_PEER'
      | 'REJECTED_BY_PEER'
    state_info: {
      message: string
      type: string
      warnings?: {
        conflicting_aws_account_id?: string
        conflicting_aws_vpc_id?: string
        conflicting_aws_vpc_peering_connection_id?: string
        message: string
        type: 'overlapping-peer-vpc-ip-ranges' | 'upcloud-peering-in-error'
      }[]
    }
    update_time: string
    user_peer_network_cidrs: string[]
    vpc_peering_connection_type:
      | 'aws-tgw-vpc-attachment'
      | 'aws-vpc-peering-connection'
      | 'azure-vhub-vnet-connection'
      | 'azure-vnet-peering'
      | 'do-vpc-peering'
      | 'google-vpc-peering'
      | 'upcloud-vpc-peering'
  }[]
  pending_build_only_peering_connections?: string
  project_vpc_id: string
  state: 'ACTIVE' | 'APPROVED' | 'DELETED' | 'DELETING'
  update_time: string
}
type VpcListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  vpcs: {
    cloud_name: string
    create_time: string
    network_cidr: string
    project_vpc_id: string
    state: 'ACTIVE' | 'APPROVED' | 'DELETED' | 'DELETING'
    update_time: string
  }[]
}
type VpcDeleteResponse = {
  cloud_name: string
  create_time: string
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  network_cidr: string
  peering_connections: {
    create_time: string
    peer_azure_app_id: string
    peer_azure_tenant_id: string
    peer_cloud_account: string
    peer_region?: string
    peer_resource_group: string
    peer_vpc: string
    peering_connection_id?: string
    state:
      | 'ACTIVE'
      | 'APPROVED'
      | 'APPROVED_PEER_REQUESTED'
      | 'DELETED'
      | 'DELETED_BY_PEER'
      | 'DELETING'
      | 'ERROR'
      | 'INVALID_SPECIFICATION'
      | 'PENDING_PEER'
      | 'REJECTED_BY_PEER'
    state_info: {
      message: string
      type: string
      warnings?: {
        conflicting_aws_account_id?: string
        conflicting_aws_vpc_id?: string
        conflicting_aws_vpc_peering_connection_id?: string
        message: string
        type: 'overlapping-peer-vpc-ip-ranges' | 'upcloud-peering-in-error'
      }[]
    }
    update_time: string
    user_peer_network_cidrs: string[]
    vpc_peering_connection_type:
      | 'aws-tgw-vpc-attachment'
      | 'aws-vpc-peering-connection'
      | 'azure-vhub-vnet-connection'
      | 'azure-vnet-peering'
      | 'do-vpc-peering'
      | 'google-vpc-peering'
      | 'upcloud-vpc-peering'
  }[]
  pending_build_only_peering_connections?: string
  project_vpc_id: string
  state: 'ACTIVE' | 'APPROVED' | 'DELETED' | 'DELETING'
  update_time: string
}
type VpcGetResponse = {
  cloud_name: string
  create_time: string
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  network_cidr: string
  peering_connections: {
    create_time: string
    peer_azure_app_id: string
    peer_azure_tenant_id: string
    peer_cloud_account: string
    peer_region?: string
    peer_resource_group: string
    peer_vpc: string
    peering_connection_id?: string
    state:
      | 'ACTIVE'
      | 'APPROVED'
      | 'APPROVED_PEER_REQUESTED'
      | 'DELETED'
      | 'DELETED_BY_PEER'
      | 'DELETING'
      | 'ERROR'
      | 'INVALID_SPECIFICATION'
      | 'PENDING_PEER'
      | 'REJECTED_BY_PEER'
    state_info: {
      message: string
      type: string
      warnings?: {
        conflicting_aws_account_id?: string
        conflicting_aws_vpc_id?: string
        conflicting_aws_vpc_peering_connection_id?: string
        message: string
        type: 'overlapping-peer-vpc-ip-ranges' | 'upcloud-peering-in-error'
      }[]
    }
    update_time: string
    user_peer_network_cidrs: string[]
    vpc_peering_connection_type:
      | 'aws-tgw-vpc-attachment'
      | 'aws-vpc-peering-connection'
      | 'azure-vhub-vnet-connection'
      | 'azure-vnet-peering'
      | 'do-vpc-peering'
      | 'google-vpc-peering'
      | 'upcloud-vpc-peering'
  }[]
  pending_build_only_peering_connections?: string
  project_vpc_id: string
  state: 'ACTIVE' | 'APPROVED' | 'DELETED' | 'DELETING'
  update_time: string
}
type VpcPeeringConnectionCreateRequestBody = {
  peer_azure_app_id?: string
  peer_azure_tenant_id?: string
  peer_cloud_account: string
  peer_region?: string
  peer_resource_group?: string
  peer_vpc: string
  user_peer_network_cidrs?: string[]
}
type VpcPeeringConnectionCreateResponse = {
  create_time: string
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  peer_azure_app_id: string
  peer_azure_tenant_id: string
  peer_cloud_account: string
  peer_region?: string
  peer_resource_group: string
  peer_vpc: string
  peering_connection_id?: string
  state:
    | 'ACTIVE'
    | 'APPROVED'
    | 'APPROVED_PEER_REQUESTED'
    | 'DELETED'
    | 'DELETED_BY_PEER'
    | 'DELETING'
    | 'ERROR'
    | 'INVALID_SPECIFICATION'
    | 'PENDING_PEER'
    | 'REJECTED_BY_PEER'
  state_info: {
    message: string
    type: string
    warnings?: {
      conflicting_aws_account_id?: string
      conflicting_aws_vpc_id?: string
      conflicting_aws_vpc_peering_connection_id?: string
      message: string
      type: 'overlapping-peer-vpc-ip-ranges' | 'upcloud-peering-in-error'
    }[]
  }
  update_time: string
  user_peer_network_cidrs: string[]
  vpc_peering_connection_type:
    | 'aws-tgw-vpc-attachment'
    | 'aws-vpc-peering-connection'
    | 'azure-vhub-vnet-connection'
    | 'azure-vnet-peering'
    | 'do-vpc-peering'
    | 'google-vpc-peering'
    | 'upcloud-vpc-peering'
}
type VpcPeeringConnectionDeleteResponse = {
  create_time: string
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  peer_azure_app_id: string
  peer_azure_tenant_id: string
  peer_cloud_account: string
  peer_region?: string
  peer_resource_group: string
  peer_vpc: string
  peering_connection_id?: string
  state:
    | 'ACTIVE'
    | 'APPROVED'
    | 'APPROVED_PEER_REQUESTED'
    | 'DELETED'
    | 'DELETED_BY_PEER'
    | 'DELETING'
    | 'ERROR'
    | 'INVALID_SPECIFICATION'
    | 'PENDING_PEER'
    | 'REJECTED_BY_PEER'
  state_info: {
    message: string
    type: string
    warnings?: {
      conflicting_aws_account_id?: string
      conflicting_aws_vpc_id?: string
      conflicting_aws_vpc_peering_connection_id?: string
      message: string
      type: 'overlapping-peer-vpc-ip-ranges' | 'upcloud-peering-in-error'
    }[]
  }
  update_time: string
  user_peer_network_cidrs: string[]
  vpc_peering_connection_type:
    | 'aws-tgw-vpc-attachment'
    | 'aws-vpc-peering-connection'
    | 'azure-vhub-vnet-connection'
    | 'azure-vnet-peering'
    | 'do-vpc-peering'
    | 'google-vpc-peering'
    | 'upcloud-vpc-peering'
}
type VpcPeeringConnectionUpdateRequestBody = {
  add?: {
    cidr: string
    peer_cloud_account: string
    peer_resource_group?: string
    peer_vpc: string
  }[]
  delete?: string[]
}
type VpcPeeringConnectionUpdateResponse = {
  cloud_name: string
  create_time: string
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  network_cidr: string
  peering_connections: {
    create_time: string
    peer_azure_app_id: string
    peer_azure_tenant_id: string
    peer_cloud_account: string
    peer_region?: string
    peer_resource_group: string
    peer_vpc: string
    peering_connection_id?: string
    state:
      | 'ACTIVE'
      | 'APPROVED'
      | 'APPROVED_PEER_REQUESTED'
      | 'DELETED'
      | 'DELETED_BY_PEER'
      | 'DELETING'
      | 'ERROR'
      | 'INVALID_SPECIFICATION'
      | 'PENDING_PEER'
      | 'REJECTED_BY_PEER'
    state_info: {
      message: string
      type: string
      warnings?: {
        conflicting_aws_account_id?: string
        conflicting_aws_vpc_id?: string
        conflicting_aws_vpc_peering_connection_id?: string
        message: string
        type: 'overlapping-peer-vpc-ip-ranges' | 'upcloud-peering-in-error'
      }[]
    }
    update_time: string
    user_peer_network_cidrs: string[]
    vpc_peering_connection_type:
      | 'aws-tgw-vpc-attachment'
      | 'aws-vpc-peering-connection'
      | 'azure-vhub-vnet-connection'
      | 'azure-vnet-peering'
      | 'do-vpc-peering'
      | 'google-vpc-peering'
      | 'upcloud-vpc-peering'
  }[]
  pending_build_only_peering_connections?: string
  project_vpc_id: string
  state: 'ACTIVE' | 'APPROVED' | 'DELETED' | 'DELETING'
  update_time: string
}
type VpcPeeringConnectionWithRegionDeleteResponse = {
  create_time: string
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  peer_azure_app_id: string
  peer_azure_tenant_id: string
  peer_cloud_account: string
  peer_region?: string
  peer_resource_group: string
  peer_vpc: string
  peering_connection_id?: string
  state:
    | 'ACTIVE'
    | 'APPROVED'
    | 'APPROVED_PEER_REQUESTED'
    | 'DELETED'
    | 'DELETED_BY_PEER'
    | 'DELETING'
    | 'ERROR'
    | 'INVALID_SPECIFICATION'
    | 'PENDING_PEER'
    | 'REJECTED_BY_PEER'
  state_info: {
    message: string
    type: string
    warnings?: {
      conflicting_aws_account_id?: string
      conflicting_aws_vpc_id?: string
      conflicting_aws_vpc_peering_connection_id?: string
      message: string
      type: 'overlapping-peer-vpc-ip-ranges' | 'upcloud-peering-in-error'
    }[]
  }
  update_time: string
  user_peer_network_cidrs: string[]
  vpc_peering_connection_type:
    | 'aws-tgw-vpc-attachment'
    | 'aws-vpc-peering-connection'
    | 'azure-vhub-vnet-connection'
    | 'azure-vnet-peering'
    | 'do-vpc-peering'
    | 'google-vpc-peering'
    | 'upcloud-vpc-peering'
}
type VpcPeeringConnectionWithResourceGroupDeleteResponse = {
  create_time: string
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  peer_azure_app_id: string
  peer_azure_tenant_id: string
  peer_cloud_account: string
  peer_region?: string
  peer_resource_group: string
  peer_vpc: string
  peering_connection_id?: string
  state:
    | 'ACTIVE'
    | 'APPROVED'
    | 'APPROVED_PEER_REQUESTED'
    | 'DELETED'
    | 'DELETED_BY_PEER'
    | 'DELETING'
    | 'ERROR'
    | 'INVALID_SPECIFICATION'
    | 'PENDING_PEER'
    | 'REJECTED_BY_PEER'
  state_info: {
    message: string
    type: string
    warnings?: {
      conflicting_aws_account_id?: string
      conflicting_aws_vpc_id?: string
      conflicting_aws_vpc_peering_connection_id?: string
      message: string
      type: 'overlapping-peer-vpc-ip-ranges' | 'upcloud-peering-in-error'
    }[]
  }
  update_time: string
  user_peer_network_cidrs: string[]
  vpc_peering_connection_type:
    | 'aws-tgw-vpc-attachment'
    | 'aws-vpc-peering-connection'
    | 'azure-vhub-vnet-connection'
    | 'azure-vnet-peering'
    | 'do-vpc-peering'
    | 'google-vpc-peering'
    | 'upcloud-vpc-peering'
}
type VpcPeeringConnectionsRefreshResponse = {
  cloud_name: string
  create_time: string
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  network_cidr: string
  peering_connections: {
    create_time: string
    peer_azure_app_id: string
    peer_azure_tenant_id: string
    peer_cloud_account: string
    peer_region?: string
    peer_resource_group: string
    peer_vpc: string
    peering_connection_id?: string
    state:
      | 'ACTIVE'
      | 'APPROVED'
      | 'APPROVED_PEER_REQUESTED'
      | 'DELETED'
      | 'DELETED_BY_PEER'
      | 'DELETING'
      | 'ERROR'
      | 'INVALID_SPECIFICATION'
      | 'PENDING_PEER'
      | 'REJECTED_BY_PEER'
    state_info: {
      message: string
      type: string
      warnings?: {
        conflicting_aws_account_id?: string
        conflicting_aws_vpc_id?: string
        conflicting_aws_vpc_peering_connection_id?: string
        message: string
        type: 'overlapping-peer-vpc-ip-ranges' | 'upcloud-peering-in-error'
      }[]
    }
    update_time: string
    user_peer_network_cidrs: string[]
    vpc_peering_connection_type:
      | 'aws-tgw-vpc-attachment'
      | 'aws-vpc-peering-connection'
      | 'azure-vhub-vnet-connection'
      | 'azure-vnet-peering'
      | 'do-vpc-peering'
      | 'google-vpc-peering'
      | 'upcloud-vpc-peering'
  }[]
  pending_build_only_peering_connections?: string
  project_vpc_id: string
  state: 'ACTIVE' | 'APPROVED' | 'DELETED' | 'DELETING'
  update_time: string
}
type ProjectCreditsClaimResponse = {
  credit: {
    code: string
    expire_time: string
    remaining_value: string
    start_time: string
    type:
      | 'discount'
      | 'employee'
      | 'evaluation'
      | 'internal'
      | 'other'
      | 'outage'
      | 'partner'
      | 'promotion'
      | 'purchase'
      | 'referral'
      | 'sponsorship'
      | 'trial'
      | 'trial_over'
    value: string
  }
}
type ProjectCreditsListResponse = {
  credits: {
    code: string
    expire_time: string
    remaining_value: string
    start_time: string
    type:
      | 'discount'
      | 'employee'
      | 'evaluation'
      | 'internal'
      | 'other'
      | 'outage'
      | 'partner'
      | 'promotion'
      | 'purchase'
      | 'referral'
      | 'sponsorship'
      | 'trial'
      | 'trial_over'
    value: string
  }[]
}
type ProjectInvoiceListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  invoices: {
    billing_group_id: string
    billing_group_name: string
    billing_group_state: 'active' | 'deleted'
    currency:
      | 'AUD'
      | 'CAD'
      | 'CHF'
      | 'DKK'
      | 'EUR'
      | 'GBP'
      | 'JPY'
      | 'NOK'
      | 'NZD'
      | 'SEK'
      | 'SGD'
      | 'USD'
    download_cookie: string
    due_date?: string
    generated_at?: string
    invoice_number: string
    issue_date?: string
    period_begin: string
    period_end: string
    state:
      | 'accrual'
      | 'consolidated'
      | 'due'
      | 'estimate'
      | 'failed_credit_card_charge'
      | 'failed_no_credit_card'
      | 'mailed'
      | 'no_payment_expected'
      | 'paid'
      | 'partner_metering'
      | 'uncollectible'
      | 'waived'
    total_inc_vat: string
    total_vat_zero: string
  }[]
  message?: string
}
type ProjectKmsGetCAResponse = {
  certificate: string
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type CMKAccessCheckTriggerResponse = {
  cmk: {
    created_at: string
    default_cmk: boolean
    id: string
    resource: string
    updated_at: string
  }
}
type CMKAccessorsListResponse = {
  accessors: {
    aws?: { principal: string }
    azure: { app_id: string }
    gcp: { access_group: string }
    oci: { access_group: string; access_tenant: string }
  }
}
type CMKCreateRequestBody = {
  default_cmk?: boolean
  provider: 'aws' | 'azure' | 'gcp' | 'oci'
  resource: string
}
type CMKCreateResponse = {
  cmk: {
    created_at: string
    default_cmk: boolean
    id: string
    provider: 'aws' | 'azure' | 'gcp' | 'oci'
    resource: string
    status: 'current' | 'old' | 'deleted'
    updated_at: string
  }
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type CMKListResponse = {
  cmks: {
    created_at: string
    default_cmk: boolean
    id: string
    resource: string
    updated_at: string
  }[]
}
type CMKDeleteResponse = {
  cmk: {
    created_at: string
    default_cmk: boolean
    id: string
    resource: string
    updated_at: string
  }
}
type CMKGetResponse = {
  cmk: {
    created_at: string
    default_cmk: boolean
    id: string
    resource: string
    updated_at: string
  }
}
type CMKUpdateRequestBody = { default_cmk?: boolean }
type CMKUpdateResponse = {
  cmk: {
    created_at: string
    default_cmk: boolean
    id: string
    resource: string
    updated_at: string
  }
}
type CMKServiceAssociationsListResponse = {
  service_associations: { service_name: string; status: string }[]
}
type ServiceClickHouseCurrentQueriesResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  queries: {
    client_name?: string
    database?: string
    elapsed?: number
    query?: string
    user?: string
  }[]
}
type ServiceClickHouseQueryRequestBody = { database: string; query: string }
type ServiceClickHouseQueryResponse = {
  data: any[][]
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  meta: { name: string; type: string }[]
  summary: {
    elapsed_ns?: number
    read_bytes?: number
    read_rows?: number
    result_bytes?: number
    result_rows?: number
    written_bytes?: number
    written_rows?: number
  }
}
type ServiceClickHouseDatabaseCreateRequestBody = { database: string }
type ServiceClickHouseDatabaseCreateResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceClickHouseDatabaseListResponse = {
  databases: {
    engine: string
    name: string
    required: boolean
    state?: 'ok' | 'pending_creation' | 'pending_removal'
  }[]
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceClickHouseDatabaseDeleteResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceClickHousePasswordResetRequestBody = { password: string }
type ServiceClickHousePasswordResetResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  password: string
}
type ServiceClickHouseQueryStatsResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  queries: {
    calls?: number
    database?: string
    max_time?: number
    mean_time?: number
    min_time?: number
    p95_time?: number
    query?: string
    rows?: number
    stddev_time?: number
    total_time?: number
  }[]
}
type ServiceClickHouseRoleDeleteResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceClickHouseRoleListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  roles: {
    name: string
    privileges: {
      access_type: string
      column: string
      database: string
      grant_option: boolean
      is_partial_revoke: boolean
      table: string
    }[]
    roles: { is_default: boolean; name: string; uuid: string; with_admin_option: boolean }[]
    uuid: string
  }[]
}
type ServiceClickHouseTieredStorageSummaryResponse = {
  current_cost: string
  errors?: { message: string; more_info?: string; status: number }[]
  forecasted_cost: string
  forecasted_rate?: string
  message?: string
  storage_usage_history: {
    hourly: { estimated_cost?: string; hour_start: string; peak_stored_bytes: number }[]
  }
  total_storage_usage: number
}
type ServiceClickHouseUserCreateRequestBody = {
  name: string
  password?: string
  roles?: { uuid: string }[]
}
type ServiceClickHouseUserCreateResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  user: {
    name: string
    password?: string
    privileges: {
      access_type: string
      column: string
      database: string
      grant_option: boolean
      is_partial_revoke: boolean
      table: string
    }[]
    required: boolean
    roles: { is_default: boolean; name: string; uuid: string; with_admin_option: boolean }[]
    uuid: string
  }
}
type ServiceClickHouseUserListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  users: {
    name: string
    password?: string
    privileges: {
      access_type: string
      column: string
      database: string
      grant_option: boolean
      is_partial_revoke: boolean
      table: string
    }[]
    required: boolean
    roles: { is_default: boolean; name: string; uuid: string; with_admin_option: boolean }[]
    uuid: string
  }[]
}
type ServiceClickHouseUserDeleteResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceFlinkCancelApplicationDeploymentResponse = {
  created_at: string
  created_by: string
  error_msg?: string
  errors?: { message: string; more_info?: string; status: number }[]
  id: string
  job_id?: string
  last_savepoint?: string
  message?: string
  parallelism: number
  restart_enabled: boolean
  starting_savepoint?: string
  status:
    | 'INITIALIZING'
    | 'CREATED'
    | 'RUNNING'
    | 'FAILING'
    | 'FAILED'
    | 'SAVING'
    | 'CANCELLING_REQUESTED'
    | 'CANCELLING'
    | 'CANCELED'
    | 'SAVING_AND_STOP_REQUESTED'
    | 'SAVING_AND_STOP'
    | 'FINISHED'
    | 'RESTARTING'
    | 'SUSPENDED'
    | 'DELETE_REQUESTED'
    | 'DELETING'
    | 'RECONCILING'
  version_id: string
}
type ServiceFlinkCancelJarApplicationDeploymentResponse = {
  created_at: string
  created_by: string
  entry_class?: string
  error_msg?: string
  errors?: { message: string; more_info?: string; status: number }[]
  id: string
  job_id?: string
  last_savepoint?: string
  message?: string
  parallelism: number
  program_args?: string[]
  starting_savepoint?: string
  status:
    | 'INITIALIZING'
    | 'CREATED'
    | 'RUNNING'
    | 'FAILING'
    | 'FAILED'
    | 'SAVING'
    | 'CANCELLING_REQUESTED'
    | 'CANCELLING'
    | 'CANCELED'
    | 'SAVING_AND_STOP_REQUESTED'
    | 'SAVING_AND_STOP'
    | 'FINISHED'
    | 'RESTARTING'
    | 'SUSPENDED'
    | 'DELETE_REQUESTED'
    | 'DELETING'
    | 'RECONCILING'
  version_id: string
}
type ServiceFlinkCreateApplicationRequestBody = {
  application_version?: {
    sinks: { create_table: string; integration_id?: string }[]
    sources: { create_table: string; integration_id?: string }[]
    statement: string
  }
  name: string
}
type ServiceFlinkCreateApplicationResponse = {
  application_versions: {
    created_at: string
    created_by: string
    id: string
    sinks: {
      columns: {
        data_type: string
        extras?: string
        key?: string
        name: string
        nullable: boolean
        watermark?: string
      }[]
      create_table: string
      integration_id?: string
      options: { [key: string]: unknown }
      table_id: string
      table_name: string
    }[]
    sources: {
      columns: {
        data_type: string
        extras?: string
        key?: string
        name: string
        nullable: boolean
        watermark?: string
      }[]
      create_table: string
      integration_id?: string
      options: { [key: string]: unknown }
      table_id: string
      table_name: string
    }[]
    statement: string
    version: number
  }[]
  created_at: string
  created_by: string
  current_deployment?: {
    created_at: string
    created_by: string
    error_msg?: string
    id: string
    job_id?: string
    last_savepoint?: string
    parallelism: number
    restart_enabled: boolean
    starting_savepoint?: string
    status:
      | 'INITIALIZING'
      | 'CREATED'
      | 'RUNNING'
      | 'FAILING'
      | 'FAILED'
      | 'SAVING'
      | 'CANCELLING_REQUESTED'
      | 'CANCELLING'
      | 'CANCELED'
      | 'SAVING_AND_STOP_REQUESTED'
      | 'SAVING_AND_STOP'
      | 'FINISHED'
      | 'RESTARTING'
      | 'SUSPENDED'
      | 'DELETE_REQUESTED'
      | 'DELETING'
      | 'RECONCILING'
    version_id: string
  }
  errors?: { message: string; more_info?: string; status: number }[]
  id: string
  message?: string
  name: string
  updated_at: string
  updated_by: string
}
type ServiceFlinkListApplicationsResponse = {
  applications: {
    created_at?: string
    created_by?: string
    id: string
    name: string
    updated_at?: string
    updated_by?: string
  }[]
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceFlinkCreateApplicationDeploymentRequestBody = {
  parallelism?: number
  restart_enabled?: boolean
  starting_savepoint?: string
  version_id: string
}
type ServiceFlinkCreateApplicationDeploymentResponse = {
  created_at: string
  created_by: string
  error_msg?: string
  errors?: { message: string; more_info?: string; status: number }[]
  id: string
  job_id?: string
  last_savepoint?: string
  message?: string
  parallelism: number
  restart_enabled: boolean
  starting_savepoint?: string
  status:
    | 'INITIALIZING'
    | 'CREATED'
    | 'RUNNING'
    | 'FAILING'
    | 'FAILED'
    | 'SAVING'
    | 'CANCELLING_REQUESTED'
    | 'CANCELLING'
    | 'CANCELED'
    | 'SAVING_AND_STOP_REQUESTED'
    | 'SAVING_AND_STOP'
    | 'FINISHED'
    | 'RESTARTING'
    | 'SUSPENDED'
    | 'DELETE_REQUESTED'
    | 'DELETING'
    | 'RECONCILING'
  version_id: string
}
type ServiceFlinkListApplicationDeploymentsResponse = {
  deployments: {
    created_at: string
    created_by: string
    error_msg?: string
    id: string
    job_id?: string
    last_savepoint?: string
    parallelism: number
    restart_enabled: boolean
    starting_savepoint?: string
    status:
      | 'INITIALIZING'
      | 'CREATED'
      | 'RUNNING'
      | 'FAILING'
      | 'FAILED'
      | 'SAVING'
      | 'CANCELLING_REQUESTED'
      | 'CANCELLING'
      | 'CANCELED'
      | 'SAVING_AND_STOP_REQUESTED'
      | 'SAVING_AND_STOP'
      | 'FINISHED'
      | 'RESTARTING'
      | 'SUSPENDED'
      | 'DELETE_REQUESTED'
      | 'DELETING'
      | 'RECONCILING'
    version_id: string
  }[]
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceFlinkCreateApplicationVersionRequestBody = {
  sinks: { create_table: string; integration_id?: string }[]
  sources: { create_table: string; integration_id?: string }[]
  statement: string
}
type ServiceFlinkCreateApplicationVersionResponse = {
  created_at: string
  created_by: string
  errors?: { message: string; more_info?: string; status: number }[]
  id: string
  message?: string
  sinks: {
    columns: {
      data_type: string
      extras?: string
      key?: string
      name: string
      nullable: boolean
      watermark?: string
    }[]
    create_table: string
    integration_id?: string
    options: { [key: string]: unknown }
    table_id: string
    table_name: string
  }[]
  sources: {
    columns: {
      data_type: string
      extras?: string
      key?: string
      name: string
      nullable: boolean
      watermark?: string
    }[]
    create_table: string
    integration_id?: string
    options: { [key: string]: unknown }
    table_id: string
    table_name: string
  }[]
  statement: string
  version: number
}
type ServiceFlinkCreateJarApplicationRequestBody = { name: string }
type ServiceFlinkCreateJarApplicationResponse = {
  application_versions: {
    created_at: string
    created_by: string
    file_info?: {
      file_sha256?: string
      file_size?: number
      file_status?: 'INITIAL' | 'READY' | 'FAILED'
      url?: string
      verify_error_code?: '1' | '2' | '3' | '4'
      verify_error_message?: string
    }
    id: string
    version: number
  }[]
  created_at: string
  created_by: string
  current_deployment?: {
    created_at: string
    created_by: string
    entry_class?: string
    error_msg?: string
    id: string
    job_id?: string
    last_savepoint?: string
    parallelism: number
    program_args?: string[]
    starting_savepoint?: string
    status:
      | 'INITIALIZING'
      | 'CREATED'
      | 'RUNNING'
      | 'FAILING'
      | 'FAILED'
      | 'SAVING'
      | 'CANCELLING_REQUESTED'
      | 'CANCELLING'
      | 'CANCELED'
      | 'SAVING_AND_STOP_REQUESTED'
      | 'SAVING_AND_STOP'
      | 'FINISHED'
      | 'RESTARTING'
      | 'SUSPENDED'
      | 'DELETE_REQUESTED'
      | 'DELETING'
      | 'RECONCILING'
    version_id: string
  }
  errors?: { message: string; more_info?: string; status: number }[]
  id: string
  message?: string
  name: string
  updated_at: string
  updated_by: string
}
type ServiceFlinkListJarApplicationsResponse = {
  applications: {
    created_at?: string
    created_by?: string
    id: string
    name: string
    updated_at?: string
    updated_by?: string
  }[]
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceFlinkCreateJarApplicationDeploymentRequestBody = {
  entry_class?: string
  parallelism?: number
  program_args?: string[]
  restart_enabled?: boolean
  starting_savepoint?: string
  version_id: string
}
type ServiceFlinkCreateJarApplicationDeploymentResponse = {
  created_at: string
  created_by: string
  entry_class?: string
  error_msg?: string
  errors?: { message: string; more_info?: string; status: number }[]
  id: string
  job_id?: string
  last_savepoint?: string
  message?: string
  parallelism: number
  program_args?: string[]
  starting_savepoint?: string
  status:
    | 'INITIALIZING'
    | 'CREATED'
    | 'RUNNING'
    | 'FAILING'
    | 'FAILED'
    | 'SAVING'
    | 'CANCELLING_REQUESTED'
    | 'CANCELLING'
    | 'CANCELED'
    | 'SAVING_AND_STOP_REQUESTED'
    | 'SAVING_AND_STOP'
    | 'FINISHED'
    | 'RESTARTING'
    | 'SUSPENDED'
    | 'DELETE_REQUESTED'
    | 'DELETING'
    | 'RECONCILING'
  version_id: string
}
type ServiceFlinkListJarApplicationDeploymentsResponse = {
  deployments: {
    created_at: string
    created_by: string
    entry_class?: string
    error_msg?: string
    id: string
    job_id?: string
    last_savepoint?: string
    parallelism: number
    program_args?: string[]
    starting_savepoint?: string
    status:
      | 'INITIALIZING'
      | 'CREATED'
      | 'RUNNING'
      | 'FAILING'
      | 'FAILED'
      | 'SAVING'
      | 'CANCELLING_REQUESTED'
      | 'CANCELLING'
      | 'CANCELED'
      | 'SAVING_AND_STOP_REQUESTED'
      | 'SAVING_AND_STOP'
      | 'FINISHED'
      | 'RESTARTING'
      | 'SUSPENDED'
      | 'DELETE_REQUESTED'
      | 'DELETING'
      | 'RECONCILING'
    version_id: string
  }[]
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceFlinkCreateJarApplicationVersionResponse = {
  created_at: string
  created_by: string
  errors?: { message: string; more_info?: string; status: number }[]
  file_info?: {
    file_sha256?: string
    file_size?: number
    file_status?: 'INITIAL' | 'READY' | 'FAILED'
    url?: string
    verify_error_code?: '1' | '2' | '3' | '4'
    verify_error_message?: string
  }
  id: string
  message?: string
  version: number
}
type ServiceFlinkDeleteApplicationResponse = {
  application_versions: {
    created_at: string
    created_by: string
    id: string
    sinks: {
      columns: {
        data_type: string
        extras?: string
        key?: string
        name: string
        nullable: boolean
        watermark?: string
      }[]
      create_table: string
      integration_id?: string
      options: { [key: string]: unknown }
      table_id: string
      table_name: string
    }[]
    sources: {
      columns: {
        data_type: string
        extras?: string
        key?: string
        name: string
        nullable: boolean
        watermark?: string
      }[]
      create_table: string
      integration_id?: string
      options: { [key: string]: unknown }
      table_id: string
      table_name: string
    }[]
    statement: string
    version: number
  }[]
  created_at: string
  created_by: string
  current_deployment?: {
    created_at: string
    created_by: string
    error_msg?: string
    id: string
    job_id?: string
    last_savepoint?: string
    parallelism: number
    restart_enabled: boolean
    starting_savepoint?: string
    status:
      | 'INITIALIZING'
      | 'CREATED'
      | 'RUNNING'
      | 'FAILING'
      | 'FAILED'
      | 'SAVING'
      | 'CANCELLING_REQUESTED'
      | 'CANCELLING'
      | 'CANCELED'
      | 'SAVING_AND_STOP_REQUESTED'
      | 'SAVING_AND_STOP'
      | 'FINISHED'
      | 'RESTARTING'
      | 'SUSPENDED'
      | 'DELETE_REQUESTED'
      | 'DELETING'
      | 'RECONCILING'
    version_id: string
  }
  errors?: { message: string; more_info?: string; status: number }[]
  id: string
  message?: string
  name: string
  updated_at: string
  updated_by: string
}
type ServiceFlinkGetApplicationResponse = {
  application_versions: {
    created_at: string
    created_by: string
    id: string
    sinks: {
      columns: {
        data_type: string
        extras?: string
        key?: string
        name: string
        nullable: boolean
        watermark?: string
      }[]
      create_table: string
      integration_id?: string
      options: { [key: string]: unknown }
      table_id: string
      table_name: string
    }[]
    sources: {
      columns: {
        data_type: string
        extras?: string
        key?: string
        name: string
        nullable: boolean
        watermark?: string
      }[]
      create_table: string
      integration_id?: string
      options: { [key: string]: unknown }
      table_id: string
      table_name: string
    }[]
    statement: string
    version: number
  }[]
  created_at: string
  created_by: string
  current_deployment?: {
    created_at: string
    created_by: string
    error_msg?: string
    id: string
    job_id?: string
    last_savepoint?: string
    parallelism: number
    restart_enabled: boolean
    starting_savepoint?: string
    status:
      | 'INITIALIZING'
      | 'CREATED'
      | 'RUNNING'
      | 'FAILING'
      | 'FAILED'
      | 'SAVING'
      | 'CANCELLING_REQUESTED'
      | 'CANCELLING'
      | 'CANCELED'
      | 'SAVING_AND_STOP_REQUESTED'
      | 'SAVING_AND_STOP'
      | 'FINISHED'
      | 'RESTARTING'
      | 'SUSPENDED'
      | 'DELETE_REQUESTED'
      | 'DELETING'
      | 'RECONCILING'
    version_id: string
  }
  errors?: { message: string; more_info?: string; status: number }[]
  id: string
  message?: string
  name: string
  updated_at: string
  updated_by: string
}
type ServiceFlinkUpdateApplicationRequestBody = { name: string }
type ServiceFlinkUpdateApplicationResponse = {
  application_versions: {
    created_at: string
    created_by: string
    id: string
    sinks: {
      columns: {
        data_type: string
        extras?: string
        key?: string
        name: string
        nullable: boolean
        watermark?: string
      }[]
      create_table: string
      integration_id?: string
      options: { [key: string]: unknown }
      table_id: string
      table_name: string
    }[]
    sources: {
      columns: {
        data_type: string
        extras?: string
        key?: string
        name: string
        nullable: boolean
        watermark?: string
      }[]
      create_table: string
      integration_id?: string
      options: { [key: string]: unknown }
      table_id: string
      table_name: string
    }[]
    statement: string
    version: number
  }[]
  created_at: string
  created_by: string
  current_deployment?: {
    created_at: string
    created_by: string
    error_msg?: string
    id: string
    job_id?: string
    last_savepoint?: string
    parallelism: number
    restart_enabled: boolean
    starting_savepoint?: string
    status:
      | 'INITIALIZING'
      | 'CREATED'
      | 'RUNNING'
      | 'FAILING'
      | 'FAILED'
      | 'SAVING'
      | 'CANCELLING_REQUESTED'
      | 'CANCELLING'
      | 'CANCELED'
      | 'SAVING_AND_STOP_REQUESTED'
      | 'SAVING_AND_STOP'
      | 'FINISHED'
      | 'RESTARTING'
      | 'SUSPENDED'
      | 'DELETE_REQUESTED'
      | 'DELETING'
      | 'RECONCILING'
    version_id: string
  }
  errors?: { message: string; more_info?: string; status: number }[]
  id: string
  message?: string
  name: string
  updated_at: string
  updated_by: string
}
type ServiceFlinkDeleteApplicationDeploymentResponse = {
  created_at: string
  created_by: string
  error_msg?: string
  errors?: { message: string; more_info?: string; status: number }[]
  id: string
  job_id?: string
  last_savepoint?: string
  message?: string
  parallelism: number
  restart_enabled: boolean
  starting_savepoint?: string
  status:
    | 'INITIALIZING'
    | 'CREATED'
    | 'RUNNING'
    | 'FAILING'
    | 'FAILED'
    | 'SAVING'
    | 'CANCELLING_REQUESTED'
    | 'CANCELLING'
    | 'CANCELED'
    | 'SAVING_AND_STOP_REQUESTED'
    | 'SAVING_AND_STOP'
    | 'FINISHED'
    | 'RESTARTING'
    | 'SUSPENDED'
    | 'DELETE_REQUESTED'
    | 'DELETING'
    | 'RECONCILING'
  version_id: string
}
type ServiceFlinkGetApplicationDeploymentResponse = {
  created_at: string
  created_by: string
  error_msg?: string
  errors?: { message: string; more_info?: string; status: number }[]
  id: string
  job_id?: string
  last_savepoint?: string
  message?: string
  parallelism: number
  restart_enabled: boolean
  starting_savepoint?: string
  status:
    | 'INITIALIZING'
    | 'CREATED'
    | 'RUNNING'
    | 'FAILING'
    | 'FAILED'
    | 'SAVING'
    | 'CANCELLING_REQUESTED'
    | 'CANCELLING'
    | 'CANCELED'
    | 'SAVING_AND_STOP_REQUESTED'
    | 'SAVING_AND_STOP'
    | 'FINISHED'
    | 'RESTARTING'
    | 'SUSPENDED'
    | 'DELETE_REQUESTED'
    | 'DELETING'
    | 'RECONCILING'
  version_id: string
}
type ServiceFlinkDeleteApplicationVersionResponse = {
  created_at: string
  created_by: string
  errors?: { message: string; more_info?: string; status: number }[]
  id: string
  message?: string
  sinks: {
    columns: {
      data_type: string
      extras?: string
      key?: string
      name: string
      nullable: boolean
      watermark?: string
    }[]
    create_table: string
    integration_id?: string
    options: { [key: string]: unknown }
    table_id: string
    table_name: string
  }[]
  sources: {
    columns: {
      data_type: string
      extras?: string
      key?: string
      name: string
      nullable: boolean
      watermark?: string
    }[]
    create_table: string
    integration_id?: string
    options: { [key: string]: unknown }
    table_id: string
    table_name: string
  }[]
  statement: string
  version: number
}
type ServiceFlinkGetApplicationVersionResponse = {
  created_at: string
  created_by: string
  errors?: { message: string; more_info?: string; status: number }[]
  id: string
  message?: string
  sinks: {
    columns: {
      data_type: string
      extras?: string
      key?: string
      name: string
      nullable: boolean
      watermark?: string
    }[]
    create_table: string
    integration_id?: string
    options: { [key: string]: unknown }
    table_id: string
    table_name: string
  }[]
  sources: {
    columns: {
      data_type: string
      extras?: string
      key?: string
      name: string
      nullable: boolean
      watermark?: string
    }[]
    create_table: string
    integration_id?: string
    options: { [key: string]: unknown }
    table_id: string
    table_name: string
  }[]
  statement: string
  version: number
}
type ServiceFlinkDeleteJarApplicationResponse = {
  application_versions: {
    created_at: string
    created_by: string
    file_info?: {
      file_sha256?: string
      file_size?: number
      file_status?: 'INITIAL' | 'READY' | 'FAILED'
      url?: string
      verify_error_code?: '1' | '2' | '3' | '4'
      verify_error_message?: string
    }
    id: string
    version: number
  }[]
  created_at: string
  created_by: string
  current_deployment?: {
    created_at: string
    created_by: string
    entry_class?: string
    error_msg?: string
    id: string
    job_id?: string
    last_savepoint?: string
    parallelism: number
    program_args?: string[]
    starting_savepoint?: string
    status:
      | 'INITIALIZING'
      | 'CREATED'
      | 'RUNNING'
      | 'FAILING'
      | 'FAILED'
      | 'SAVING'
      | 'CANCELLING_REQUESTED'
      | 'CANCELLING'
      | 'CANCELED'
      | 'SAVING_AND_STOP_REQUESTED'
      | 'SAVING_AND_STOP'
      | 'FINISHED'
      | 'RESTARTING'
      | 'SUSPENDED'
      | 'DELETE_REQUESTED'
      | 'DELETING'
      | 'RECONCILING'
    version_id: string
  }
  errors?: { message: string; more_info?: string; status: number }[]
  id: string
  message?: string
  name: string
  updated_at: string
  updated_by: string
}
type ServiceFlinkGetJarApplicationResponse = {
  application_versions: {
    created_at: string
    created_by: string
    file_info?: {
      file_sha256?: string
      file_size?: number
      file_status?: 'INITIAL' | 'READY' | 'FAILED'
      url?: string
      verify_error_code?: '1' | '2' | '3' | '4'
      verify_error_message?: string
    }
    id: string
    version: number
  }[]
  created_at: string
  created_by: string
  current_deployment?: {
    created_at: string
    created_by: string
    entry_class?: string
    error_msg?: string
    id: string
    job_id?: string
    last_savepoint?: string
    parallelism: number
    program_args?: string[]
    starting_savepoint?: string
    status:
      | 'INITIALIZING'
      | 'CREATED'
      | 'RUNNING'
      | 'FAILING'
      | 'FAILED'
      | 'SAVING'
      | 'CANCELLING_REQUESTED'
      | 'CANCELLING'
      | 'CANCELED'
      | 'SAVING_AND_STOP_REQUESTED'
      | 'SAVING_AND_STOP'
      | 'FINISHED'
      | 'RESTARTING'
      | 'SUSPENDED'
      | 'DELETE_REQUESTED'
      | 'DELETING'
      | 'RECONCILING'
    version_id: string
  }
  errors?: { message: string; more_info?: string; status: number }[]
  id: string
  message?: string
  name: string
  updated_at: string
  updated_by: string
}
type ServiceFlinkUpdateJarApplicationRequestBody = { name: string }
type ServiceFlinkUpdateJarApplicationResponse = {
  application_versions: {
    created_at: string
    created_by: string
    file_info?: {
      file_sha256?: string
      file_size?: number
      file_status?: 'INITIAL' | 'READY' | 'FAILED'
      url?: string
      verify_error_code?: '1' | '2' | '3' | '4'
      verify_error_message?: string
    }
    id: string
    version: number
  }[]
  created_at: string
  created_by: string
  current_deployment?: {
    created_at: string
    created_by: string
    entry_class?: string
    error_msg?: string
    id: string
    job_id?: string
    last_savepoint?: string
    parallelism: number
    program_args?: string[]
    starting_savepoint?: string
    status:
      | 'INITIALIZING'
      | 'CREATED'
      | 'RUNNING'
      | 'FAILING'
      | 'FAILED'
      | 'SAVING'
      | 'CANCELLING_REQUESTED'
      | 'CANCELLING'
      | 'CANCELED'
      | 'SAVING_AND_STOP_REQUESTED'
      | 'SAVING_AND_STOP'
      | 'FINISHED'
      | 'RESTARTING'
      | 'SUSPENDED'
      | 'DELETE_REQUESTED'
      | 'DELETING'
      | 'RECONCILING'
    version_id: string
  }
  errors?: { message: string; more_info?: string; status: number }[]
  id: string
  message?: string
  name: string
  updated_at: string
  updated_by: string
}
type ServiceFlinkDeleteJarApplicationDeploymentResponse = {
  created_at: string
  created_by: string
  entry_class?: string
  error_msg?: string
  errors?: { message: string; more_info?: string; status: number }[]
  id: string
  job_id?: string
  last_savepoint?: string
  message?: string
  parallelism: number
  program_args?: string[]
  starting_savepoint?: string
  status:
    | 'INITIALIZING'
    | 'CREATED'
    | 'RUNNING'
    | 'FAILING'
    | 'FAILED'
    | 'SAVING'
    | 'CANCELLING_REQUESTED'
    | 'CANCELLING'
    | 'CANCELED'
    | 'SAVING_AND_STOP_REQUESTED'
    | 'SAVING_AND_STOP'
    | 'FINISHED'
    | 'RESTARTING'
    | 'SUSPENDED'
    | 'DELETE_REQUESTED'
    | 'DELETING'
    | 'RECONCILING'
  version_id: string
}
type ServiceFlinkGetJarApplicationDeploymentResponse = {
  created_at: string
  created_by: string
  entry_class?: string
  error_msg?: string
  errors?: { message: string; more_info?: string; status: number }[]
  id: string
  job_id?: string
  last_savepoint?: string
  message?: string
  parallelism: number
  program_args?: string[]
  starting_savepoint?: string
  status:
    | 'INITIALIZING'
    | 'CREATED'
    | 'RUNNING'
    | 'FAILING'
    | 'FAILED'
    | 'SAVING'
    | 'CANCELLING_REQUESTED'
    | 'CANCELLING'
    | 'CANCELED'
    | 'SAVING_AND_STOP_REQUESTED'
    | 'SAVING_AND_STOP'
    | 'FINISHED'
    | 'RESTARTING'
    | 'SUSPENDED'
    | 'DELETE_REQUESTED'
    | 'DELETING'
    | 'RECONCILING'
  version_id: string
}
type ServiceFlinkDeleteJarApplicationVersionResponse = {
  created_at: string
  created_by: string
  errors?: { message: string; more_info?: string; status: number }[]
  file_info?: {
    file_sha256?: string
    file_size?: number
    file_status?: 'INITIAL' | 'READY' | 'FAILED'
    url?: string
    verify_error_code?: '1' | '2' | '3' | '4'
    verify_error_message?: string
  }
  id: string
  message?: string
  version: number
}
type ServiceFlinkGetJarApplicationVersionResponse = {
  created_at: string
  created_by: string
  errors?: { message: string; more_info?: string; status: number }[]
  file_info?: {
    file_sha256?: string
    file_size?: number
    file_status?: 'INITIAL' | 'READY' | 'FAILED'
    url?: string
    verify_error_code?: '1' | '2' | '3' | '4'
    verify_error_message?: string
  }
  id: string
  message?: string
  version: number
}
type ServiceFlinkJobDetailsResponse = {
  duration?: number
  'end\\-time'?: number
  errors?: { message: string; more_info?: string; status: number }[]
  isStoppable?: boolean
  jid?: string
  maxParallelism?: number
  message?: string
  name?: string
  now?: number
  plan?: { [key: string]: unknown }
  'start\\-time'?: number
  state?:
    | 'INITIALIZING'
    | 'CREATED'
    | 'RUNNING'
    | 'FAILING'
    | 'FAILED'
    | 'CANCELLING'
    | 'CANCELED'
    | 'FINISHED'
    | 'RESTARTING'
    | 'SUSPENDED'
    | 'RECONCILING'
  'status\\-counts'?: {
    CANCELED?: number
    CANCELING?: number
    CREATED?: number
    DEPLOYING?: number
    FAILED?: number
    FINISHED?: number
    INITIALIZING?: number
    RECONCILING?: number
    RUNNING?: number
    SCHEDULED?: number
  }
  timestamps?: { [key: string]: unknown }
  vertices?: { [key: string]: unknown }[]
}
type ServiceFlinkJobsListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  jobs?: {
    id?: string
    status?:
      | 'INITIALIZING'
      | 'CREATED'
      | 'RUNNING'
      | 'FAILING'
      | 'FAILED'
      | 'CANCELLING'
      | 'CANCELED'
      | 'FINISHED'
      | 'RESTARTING'
      | 'SUSPENDED'
      | 'RECONCILING'
  }[]
  message?: string
}
type ServiceFlinkOverviewResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  'flink\\-commit'?: string
  'flink\\-version'?: string
  'jobs\\-cancelled'?: number
  'jobs\\-failed'?: number
  'jobs\\-finished'?: number
  'jobs\\-running'?: number
  message?: string
  'slots\\-available'?: number
  'slots\\-total'?: number
  taskmanagers?: number
}
type ServiceFlinkStopApplicationDeploymentResponse = {
  created_at: string
  created_by: string
  error_msg?: string
  errors?: { message: string; more_info?: string; status: number }[]
  id: string
  job_id?: string
  last_savepoint?: string
  message?: string
  parallelism: number
  restart_enabled: boolean
  starting_savepoint?: string
  status:
    | 'INITIALIZING'
    | 'CREATED'
    | 'RUNNING'
    | 'FAILING'
    | 'FAILED'
    | 'SAVING'
    | 'CANCELLING_REQUESTED'
    | 'CANCELLING'
    | 'CANCELED'
    | 'SAVING_AND_STOP_REQUESTED'
    | 'SAVING_AND_STOP'
    | 'FINISHED'
    | 'RESTARTING'
    | 'SUSPENDED'
    | 'DELETE_REQUESTED'
    | 'DELETING'
    | 'RECONCILING'
  version_id: string
}
type ServiceFlinkStopJarApplicationDeploymentResponse = {
  created_at: string
  created_by: string
  entry_class?: string
  error_msg?: string
  errors?: { message: string; more_info?: string; status: number }[]
  id: string
  job_id?: string
  last_savepoint?: string
  message?: string
  parallelism: number
  program_args?: string[]
  starting_savepoint?: string
  status:
    | 'INITIALIZING'
    | 'CREATED'
    | 'RUNNING'
    | 'FAILING'
    | 'FAILED'
    | 'SAVING'
    | 'CANCELLING_REQUESTED'
    | 'CANCELLING'
    | 'CANCELED'
    | 'SAVING_AND_STOP_REQUESTED'
    | 'SAVING_AND_STOP'
    | 'FINISHED'
    | 'RESTARTING'
    | 'SUSPENDED'
    | 'DELETE_REQUESTED'
    | 'DELETING'
    | 'RECONCILING'
  version_id: string
}
type ServiceFlinkValidateApplicationVersionRequestBody = {
  sinks: { create_table: string; integration_id?: string }[]
  sources: { create_table: string; integration_id?: string }[]
  statement?: string
}
type ServiceFlinkValidateApplicationVersionResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  sinks: {
    columns?: {
      data_type: string
      extras?: string
      key?: string
      name: string
      nullable: boolean
      watermark?: string
    }[]
    create_table: string
    integration_id?: string
    message?: string
    options?: { [key: string]: unknown }
    position?: {
      character_number: number
      end_character_number: number
      end_line_number: number
      line_number: number
    }
    table_name?: string
  }[]
  sources: {
    columns?: {
      data_type: string
      extras?: string
      key?: string
      name: string
      nullable: boolean
      watermark?: string
    }[]
    create_table: string
    integration_id?: string
    message?: string
    options?: { [key: string]: unknown }
    position?: {
      character_number: number
      end_character_number: number
      end_line_number: number
      line_number: number
    }
    table_name?: string
  }[]
  statement?: string
  statement_error?: {
    message: string
    position?: {
      character_number: number
      end_character_number: number
      end_line_number: number
      line_number: number
    }
  }
}
type ServiceKafkaAclAddRequestBody = {
  permission: 'admin' | 'read' | 'readwrite' | 'write'
  topic: string
  username: string
}
type ServiceKafkaAclAddResponse = {
  acl: {
    id: string
    permission: 'admin' | 'read' | 'readwrite' | 'write'
    topic: string
    username: string
  }[]
  message: string
}
type ServiceKafkaAclListResponse = {
  acl: {
    id?: string
    permission: 'admin' | 'read' | 'readwrite' | 'write'
    topic: string
    username: string
  }[]
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceKafkaAclDeleteResponse = {
  acl: {
    id?: string
    permission: 'admin' | 'read' | 'readwrite' | 'write'
    topic: string
    username: string
  }[]
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceKafkaConnectCreateConnectorRequestBody = { 'connector.class': string; name: string }
type ServiceKafkaConnectCreateConnectorResponse = {
  connector: {
    config: { 'connector.class': string; name: string }
    name: string
    plugin: {
      author: string
      available_versions?: { deprecated?: boolean; needs_maintenance?: boolean; version?: string }[]
      class: string
      custom_plugin?: boolean
      docURL: string
      plugin_name?: string
      preview?: boolean
      preview_info?: string
      title: string
      type: 'sink' | 'source' | 'unknown'
      version: string
    }
    tasks: { connector: string; task: number }[]
  }
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceKafkaConnectListResponse = {
  connectors: {
    config: { 'connector.class': string; name: string }
    name: string
    plugin: {
      author: string
      available_versions?: { deprecated?: boolean; needs_maintenance?: boolean; version?: string }[]
      class: string
      custom_plugin?: boolean
      docURL: string
      plugin_name?: string
      preview?: boolean
      preview_info?: string
      title: string
      type: 'sink' | 'source' | 'unknown'
      version: string
    }
    tasks: { connector: string; task: number }[]
  }[]
  errors?: { message: string; more_info?: string; status: number }[]
  failed_connectors?: {
    config: { 'connector.class': string; name: string }
    error: string
    name: string
  }[]
  message?: string
}
type ServiceKafkaConnectDeleteConnectorResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceKafkaConnectEditConnectorRequestBody = { 'connector.class': string; name: string }
type ServiceKafkaConnectEditConnectorResponse = {
  connector: {
    config: { 'connector.class': string; name: string }
    name: string
    plugin: {
      author: string
      available_versions?: { deprecated?: boolean; needs_maintenance?: boolean; version?: string }[]
      class: string
      custom_plugin?: boolean
      docURL: string
      plugin_name?: string
      preview?: boolean
      preview_info?: string
      title: string
      type: 'sink' | 'source' | 'unknown'
      version: string
    }
    tasks: { connector: string; task: number }[]
  }
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceKafkaConnectGetAvailableConnectorsResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  plugins: {
    author: string
    available_versions?: { deprecated?: boolean; needs_maintenance?: boolean; version?: string }[]
    class: string
    custom_plugin?: boolean
    docURL: string
    plugin_name?: string
    preview?: boolean
    preview_info?: string
    title: string
    type: 'sink' | 'source' | 'unknown'
    version: string
  }[]
}
type ServiceKafkaConnectGetConnectorConfigurationResponse = {
  configuration_schema: {
    default_value: string
    display_name: string
    documentation: string
    group: string
    importance: 'LOW' | 'MEDIUM' | 'HIGH'
    name: string
    order: number
    order_in_group: number
    required: boolean
    type: 'STRING' | 'INT' | 'SHORT' | 'LONG' | 'DOUBLE' | 'BOOLEAN' | 'LIST' | 'CLASS' | 'PASSWORD'
    width: 'NONE' | 'SHORT' | 'MEDIUM' | 'LONG'
  }[]
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceKafkaConnectGetConnectorStatusResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  status: {
    state: 'FAILED' | 'PAUSED' | 'RUNNING' | 'STOPPED' | 'UNASSIGNED'
    tasks: {
      id: number
      state: 'FAILED' | 'PAUSED' | 'RUNNING' | 'STOPPED' | 'UNASSIGNED'
      trace: string
    }[]
  }
}
type ServiceKafkaConnectPauseConnectorResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceKafkaConnectRestartConnectorResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceKafkaConnectRestartConnectorTaskResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceKafkaConnectResumeConnectorResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceKafkaConnectStopConnectorResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceKafkaConnectValidateCustomPluginClassesRequestBody = { plugin_file_id: string }
type ServiceKafkaConnectValidateCustomPluginClassesResponse = { valid: boolean }
type ServiceKafkaNativeAclAddRequestBody = {
  host?: string
  operation:
    | 'All'
    | 'Alter'
    | 'AlterConfigs'
    | 'ClusterAction'
    | 'Create'
    | 'CreateTokens'
    | 'Delete'
    | 'Describe'
    | 'DescribeConfigs'
    | 'DescribeTokens'
    | 'IdempotentWrite'
    | 'Read'
    | 'Write'
  pattern_type: 'LITERAL' | 'PREFIXED'
  permission_type: 'ALLOW' | 'DENY'
  principal: string
  resource_name: string
  resource_type: 'Topic' | 'Group' | 'Cluster' | 'TransactionalId' | 'DelegationToken' | 'User'
}
type ServiceKafkaNativeAclAddResponse = {
  acl: {
    host: string
    id: string
    operation:
      | 'All'
      | 'Alter'
      | 'AlterConfigs'
      | 'ClusterAction'
      | 'Create'
      | 'CreateTokens'
      | 'Delete'
      | 'Describe'
      | 'DescribeConfigs'
      | 'DescribeTokens'
      | 'IdempotentWrite'
      | 'Read'
      | 'Write'
    pattern_type: 'LITERAL' | 'PREFIXED'
    permission_type: 'ALLOW' | 'DENY'
    principal: string
    resource_name: string
    resource_type: 'Topic' | 'Group' | 'Cluster' | 'TransactionalId' | 'DelegationToken' | 'User'
  }
  message: string
}
type ServiceKafkaNativeAclListResponse = {
  acl: {
    id?: string
    permission: 'admin' | 'read' | 'readwrite' | 'write'
    topic: string
    username: string
  }[]
  errors?: { message: string; more_info?: string; status: number }[]
  kafka_acl: {
    host: string
    id: string
    operation:
      | 'All'
      | 'Alter'
      | 'AlterConfigs'
      | 'ClusterAction'
      | 'Create'
      | 'CreateTokens'
      | 'Delete'
      | 'Describe'
      | 'DescribeConfigs'
      | 'DescribeTokens'
      | 'IdempotentWrite'
      | 'Read'
      | 'Write'
    pattern_type: 'LITERAL' | 'PREFIXED'
    permission_type: 'ALLOW' | 'DENY'
    principal: string
    resource_name: string
    resource_type: 'Cluster' | 'DelegationToken' | 'Group' | 'Topic' | 'TransactionalId' | 'User'
  }[]
  message?: string
}
type ServiceKafkaNativeAclDeleteResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceKafkaNativeAclGetResponse = {
  acl: {
    host: string
    id: string
    operation:
      | 'All'
      | 'Alter'
      | 'AlterConfigs'
      | 'ClusterAction'
      | 'Create'
      | 'CreateTokens'
      | 'Delete'
      | 'Describe'
      | 'DescribeConfigs'
      | 'DescribeTokens'
      | 'IdempotentWrite'
      | 'Read'
      | 'Write'
    pattern_type: 'LITERAL' | 'PREFIXED'
    permission_type: 'ALLOW' | 'DENY'
    principal: string
    resource_name: string
    resource_type: 'Cluster' | 'DelegationToken' | 'Group' | 'Topic' | 'TransactionalId' | 'User'
  }
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceKafkaQuotaCreateRequestBody = {
  'client\\-id'?: string
  consumer_byte_rate?: number
  producer_byte_rate?: number
  request_percentage?: number
  user?: string
}
type ServiceKafkaQuotaCreateResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceKafkaQuotaDeleteResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceKafkaQuotaListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  quotas: {
    'client\\-id': string
    consumer_byte_rate: number
    producer_byte_rate: number
    request_percentage: number
    user: string
  }[]
}
type ServiceKafkaQuotaDescribeResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  quota: {
    'client\\-id': string
    consumer_byte_rate: number
    producer_byte_rate: number
    request_percentage: number
    user: string
  }
}
type ServiceKafkaTieredStorageStorageUsageByTopicResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  storage_usage: { [key: string]: unknown }
}
type ServiceKafkaTieredStorageStorageUsageTotalResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  total_storage_usage: number
}
type ServiceKafkaTieredStorageSummaryResponse = {
  current_cost: string
  errors?: { message: string; more_info?: string; status: number }[]
  forecasted_cost: string
  forecasted_rate?: string
  message?: string
  storage_usage_history: {
    hourly: { estimated_cost?: string; hour_start: string; peak_stored_bytes: number }[]
  }
  total_storage_usage: number
}
type ServiceKafkaTopicCreateRequestBody = {
  cleanup_policy?: 'delete' | 'compact' | 'compact,delete'
  config?: {
    cleanup_policy?: 'delete' | 'compact' | 'compact,delete'
    compression_type?: 'snappy' | 'gzip' | 'lz4' | 'producer' | 'uncompressed' | 'zstd'
    delete_retention_ms?: number
    diskless_enable?: boolean
    file_delete_delay_ms?: number
    flush_messages?: number
    flush_ms?: number
    index_interval_bytes?: number
    local_retention_bytes?: number
    local_retention_ms?: number
    max_compaction_lag_ms?: number
    max_message_bytes?: number
    message_downconversion_enable?: boolean
    message_format_version?:
      | '0.8.0'
      | '0.8.1'
      | '0.8.2'
      | '0.9.0'
      | '0.10.0'
      | '0.10.0-IV0'
      | '0.10.0-IV1'
      | '0.10.1'
      | '0.10.1-IV0'
      | '0.10.1-IV1'
      | '0.10.1-IV2'
      | '0.10.2'
      | '0.10.2-IV0'
      | '0.11.0'
      | '0.11.0-IV0'
      | '0.11.0-IV1'
      | '0.11.0-IV2'
      | '1.0'
      | '1.0-IV0'
      | '1.1'
      | '1.1-IV0'
      | '2.0'
      | '2.0-IV0'
      | '2.0-IV1'
      | '2.1'
      | '2.1-IV0'
      | '2.1-IV1'
      | '2.1-IV2'
      | '2.2'
      | '2.2-IV0'
      | '2.2-IV1'
      | '2.3'
      | '2.3-IV0'
      | '2.3-IV1'
      | '2.4'
      | '2.4-IV0'
      | '2.4-IV1'
      | '2.5'
      | '2.5-IV0'
      | '2.6'
      | '2.6-IV0'
      | '2.7'
      | '2.7-IV0'
      | '2.7-IV1'
      | '2.7-IV2'
      | '2.8'
      | '2.8-IV0'
      | '2.8-IV1'
      | '3.0'
      | '3.0-IV0'
      | '3.0-IV1'
      | '3.1'
      | '3.1-IV0'
      | '3.2'
      | '3.2-IV0'
      | '3.3'
      | '3.3-IV0'
      | '3.3-IV1'
      | '3.3-IV2'
      | '3.3-IV3'
      | '3.4'
      | '3.4-IV0'
      | '3.5'
      | '3.5-IV0'
      | '3.5-IV1'
      | '3.5-IV2'
      | '3.6'
      | '3.6-IV0'
      | '3.6-IV1'
      | '3.6-IV2'
      | '3.7'
      | '3.7-IV0'
      | '3.7-IV1'
      | '3.7-IV2'
      | '3.7-IV3'
      | '3.7-IV4'
      | '3.8'
      | '3.8-IV0'
      | '3.9'
      | '3.9-IV0'
      | '3.9-IV1'
      | '4.0'
      | '4.0-IV0'
      | '4.1'
      | '4.1-IV0'
      | '4.2'
      | '4.2-IV0'
      | '4.3'
      | '4.3-IV0'
    message_timestamp_after_max_ms?: number
    message_timestamp_before_max_ms?: number
    message_timestamp_difference_max_ms?: number
    message_timestamp_type?: 'CreateTime' | 'LogAppendTime'
    min_cleanable_dirty_ratio?: number
    min_compaction_lag_ms?: number
    min_insync_replicas?: number
    preallocate?: boolean
    remote_storage_enable?: boolean
    retention_bytes?: number
    retention_ms?: number
    segment_bytes?: number
    segment_index_bytes?: number
    segment_jitter_ms?: number
    segment_ms?: number
    unclean_leader_election_enable?: boolean
  }
  min_insync_replicas?: number
  owner_user_group_id?: string
  partitions?: number
  replication?: number
  retention_bytes?: number
  retention_hours?: number
  tags?: { key: string; value: string }[]
  topic_description?: string
  topic_name: string
}
type ServiceKafkaTopicCreateResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceKafkaTopicListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  topics: {
    cleanup_policy: string
    diskless_enable?: boolean
    min_insync_replicas: number
    owner_user_group_id: string
    partitions: number
    remote_storage_enable?: boolean
    replication: number
    retention_bytes: number
    retention_hours: number
    state: 'ACTIVE' | 'CONFIGURING' | 'DELETING'
    tags: { key: string; value: string }[]
    topic_description: string
    topic_name: string
  }[]
}
type ServiceKafkaTopicDeleteResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceKafkaTopicGetResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  topic: {
    cleanup_policy: string
    config: {
      cleanup_policy?: {
        source:
          | 'unknown_config'
          | 'topic_config'
          | 'dynamic_broker_config'
          | 'dynamic_default_broker_config'
          | 'static_broker_config'
          | 'default_config'
          | 'dynamic_broker_logger_config'
        synonyms?: {
          name: string
          source:
            | 'unknown_config'
            | 'topic_config'
            | 'dynamic_broker_config'
            | 'dynamic_default_broker_config'
            | 'static_broker_config'
            | 'default_config'
            | 'dynamic_broker_logger_config'
          value: string
        }[]
        value: string
      }
      compression_type?: {
        source:
          | 'unknown_config'
          | 'topic_config'
          | 'dynamic_broker_config'
          | 'dynamic_default_broker_config'
          | 'static_broker_config'
          | 'default_config'
          | 'dynamic_broker_logger_config'
        synonyms?: {
          name: string
          source:
            | 'unknown_config'
            | 'topic_config'
            | 'dynamic_broker_config'
            | 'dynamic_default_broker_config'
            | 'static_broker_config'
            | 'default_config'
            | 'dynamic_broker_logger_config'
          value: string
        }[]
        value: 'snappy' | 'gzip' | 'lz4' | 'producer' | 'uncompressed' | 'zstd'
      }
      delete_retention_ms?: {
        source:
          | 'unknown_config'
          | 'topic_config'
          | 'dynamic_broker_config'
          | 'dynamic_default_broker_config'
          | 'static_broker_config'
          | 'default_config'
          | 'dynamic_broker_logger_config'
        synonyms?: {
          name: string
          source:
            | 'unknown_config'
            | 'topic_config'
            | 'dynamic_broker_config'
            | 'dynamic_default_broker_config'
            | 'static_broker_config'
            | 'default_config'
            | 'dynamic_broker_logger_config'
          value: number
        }[]
        value: number
      }
      diskless_enable?: {
        source:
          | 'unknown_config'
          | 'topic_config'
          | 'dynamic_broker_config'
          | 'dynamic_default_broker_config'
          | 'static_broker_config'
          | 'default_config'
          | 'dynamic_broker_logger_config'
        synonyms?: {
          name: string
          source:
            | 'unknown_config'
            | 'topic_config'
            | 'dynamic_broker_config'
            | 'dynamic_default_broker_config'
            | 'static_broker_config'
            | 'default_config'
            | 'dynamic_broker_logger_config'
          value: boolean
        }[]
        value: boolean
      }
      file_delete_delay_ms?: {
        source:
          | 'unknown_config'
          | 'topic_config'
          | 'dynamic_broker_config'
          | 'dynamic_default_broker_config'
          | 'static_broker_config'
          | 'default_config'
          | 'dynamic_broker_logger_config'
        synonyms?: {
          name: string
          source:
            | 'unknown_config'
            | 'topic_config'
            | 'dynamic_broker_config'
            | 'dynamic_default_broker_config'
            | 'static_broker_config'
            | 'default_config'
            | 'dynamic_broker_logger_config'
          value: number
        }[]
        value: number
      }
      flush_messages?: {
        source:
          | 'unknown_config'
          | 'topic_config'
          | 'dynamic_broker_config'
          | 'dynamic_default_broker_config'
          | 'static_broker_config'
          | 'default_config'
          | 'dynamic_broker_logger_config'
        synonyms?: {
          name: string
          source:
            | 'unknown_config'
            | 'topic_config'
            | 'dynamic_broker_config'
            | 'dynamic_default_broker_config'
            | 'static_broker_config'
            | 'default_config'
            | 'dynamic_broker_logger_config'
          value: number
        }[]
        value: number
      }
      flush_ms?: {
        source:
          | 'unknown_config'
          | 'topic_config'
          | 'dynamic_broker_config'
          | 'dynamic_default_broker_config'
          | 'static_broker_config'
          | 'default_config'
          | 'dynamic_broker_logger_config'
        synonyms?: {
          name: string
          source:
            | 'unknown_config'
            | 'topic_config'
            | 'dynamic_broker_config'
            | 'dynamic_default_broker_config'
            | 'static_broker_config'
            | 'default_config'
            | 'dynamic_broker_logger_config'
          value: number
        }[]
        value: number
      }
      index_interval_bytes?: {
        source:
          | 'unknown_config'
          | 'topic_config'
          | 'dynamic_broker_config'
          | 'dynamic_default_broker_config'
          | 'static_broker_config'
          | 'default_config'
          | 'dynamic_broker_logger_config'
        synonyms?: {
          name: string
          source:
            | 'unknown_config'
            | 'topic_config'
            | 'dynamic_broker_config'
            | 'dynamic_default_broker_config'
            | 'static_broker_config'
            | 'default_config'
            | 'dynamic_broker_logger_config'
          value: number
        }[]
        value: number
      }
      local_retention_bytes?: {
        source:
          | 'unknown_config'
          | 'topic_config'
          | 'dynamic_broker_config'
          | 'dynamic_default_broker_config'
          | 'static_broker_config'
          | 'default_config'
          | 'dynamic_broker_logger_config'
        synonyms?: {
          name: string
          source:
            | 'unknown_config'
            | 'topic_config'
            | 'dynamic_broker_config'
            | 'dynamic_default_broker_config'
            | 'static_broker_config'
            | 'default_config'
            | 'dynamic_broker_logger_config'
          value: number
        }[]
        value: number
      }
      local_retention_ms?: {
        source:
          | 'unknown_config'
          | 'topic_config'
          | 'dynamic_broker_config'
          | 'dynamic_default_broker_config'
          | 'static_broker_config'
          | 'default_config'
          | 'dynamic_broker_logger_config'
        synonyms?: {
          name: string
          source:
            | 'unknown_config'
            | 'topic_config'
            | 'dynamic_broker_config'
            | 'dynamic_default_broker_config'
            | 'static_broker_config'
            | 'default_config'
            | 'dynamic_broker_logger_config'
          value: number
        }[]
        value: number
      }
      max_compaction_lag_ms?: {
        source:
          | 'unknown_config'
          | 'topic_config'
          | 'dynamic_broker_config'
          | 'dynamic_default_broker_config'
          | 'static_broker_config'
          | 'default_config'
          | 'dynamic_broker_logger_config'
        synonyms?: {
          name: string
          source:
            | 'unknown_config'
            | 'topic_config'
            | 'dynamic_broker_config'
            | 'dynamic_default_broker_config'
            | 'static_broker_config'
            | 'default_config'
            | 'dynamic_broker_logger_config'
          value: number
        }[]
        value: number
      }
      max_message_bytes?: {
        source:
          | 'unknown_config'
          | 'topic_config'
          | 'dynamic_broker_config'
          | 'dynamic_default_broker_config'
          | 'static_broker_config'
          | 'default_config'
          | 'dynamic_broker_logger_config'
        synonyms?: {
          name: string
          source:
            | 'unknown_config'
            | 'topic_config'
            | 'dynamic_broker_config'
            | 'dynamic_default_broker_config'
            | 'static_broker_config'
            | 'default_config'
            | 'dynamic_broker_logger_config'
          value: number
        }[]
        value: number
      }
      message_downconversion_enable?: {
        source:
          | 'unknown_config'
          | 'topic_config'
          | 'dynamic_broker_config'
          | 'dynamic_default_broker_config'
          | 'static_broker_config'
          | 'default_config'
          | 'dynamic_broker_logger_config'
        synonyms?: {
          name: string
          source:
            | 'unknown_config'
            | 'topic_config'
            | 'dynamic_broker_config'
            | 'dynamic_default_broker_config'
            | 'static_broker_config'
            | 'default_config'
            | 'dynamic_broker_logger_config'
          value: boolean
        }[]
        value: boolean
      }
      message_format_version?: {
        source:
          | 'unknown_config'
          | 'topic_config'
          | 'dynamic_broker_config'
          | 'dynamic_default_broker_config'
          | 'static_broker_config'
          | 'default_config'
          | 'dynamic_broker_logger_config'
        synonyms?: {
          name: string
          source:
            | 'unknown_config'
            | 'topic_config'
            | 'dynamic_broker_config'
            | 'dynamic_default_broker_config'
            | 'static_broker_config'
            | 'default_config'
            | 'dynamic_broker_logger_config'
          value: string
        }[]
        value:
          | '0.8.0'
          | '0.8.1'
          | '0.8.2'
          | '0.9.0'
          | '0.10.0'
          | '0.10.0-IV0'
          | '0.10.0-IV1'
          | '0.10.1'
          | '0.10.1-IV0'
          | '0.10.1-IV1'
          | '0.10.1-IV2'
          | '0.10.2'
          | '0.10.2-IV0'
          | '0.11.0'
          | '0.11.0-IV0'
          | '0.11.0-IV1'
          | '0.11.0-IV2'
          | '1.0'
          | '1.0-IV0'
          | '1.1'
          | '1.1-IV0'
          | '2.0'
          | '2.0-IV0'
          | '2.0-IV1'
          | '2.1'
          | '2.1-IV0'
          | '2.1-IV1'
          | '2.1-IV2'
          | '2.2'
          | '2.2-IV0'
          | '2.2-IV1'
          | '2.3'
          | '2.3-IV0'
          | '2.3-IV1'
          | '2.4'
          | '2.4-IV0'
          | '2.4-IV1'
          | '2.5'
          | '2.5-IV0'
          | '2.6'
          | '2.6-IV0'
          | '2.7'
          | '2.7-IV0'
          | '2.7-IV1'
          | '2.7-IV2'
          | '2.8'
          | '2.8-IV0'
          | '2.8-IV1'
          | '3.0'
          | '3.0-IV0'
          | '3.0-IV1'
          | '3.1'
          | '3.1-IV0'
          | '3.2'
          | '3.2-IV0'
          | '3.3'
          | '3.3-IV0'
          | '3.3-IV1'
          | '3.3-IV2'
          | '3.3-IV3'
          | '3.4'
          | '3.4-IV0'
          | '3.5'
          | '3.5-IV0'
          | '3.5-IV1'
          | '3.5-IV2'
          | '3.6'
          | '3.6-IV0'
          | '3.6-IV1'
          | '3.6-IV2'
          | '3.7'
          | '3.7-IV0'
          | '3.7-IV1'
          | '3.7-IV2'
          | '3.7-IV3'
          | '3.7-IV4'
          | '3.8'
          | '3.8-IV0'
          | '3.9'
          | '3.9-IV0'
          | '3.9-IV1'
          | '4.0'
          | '4.0-IV0'
          | '4.1'
          | '4.1-IV0'
          | '4.2'
          | '4.2-IV0'
          | '4.3'
          | '4.3-IV0'
          | 'None'
      }
      message_timestamp_after_max_ms?: {
        source:
          | 'unknown_config'
          | 'topic_config'
          | 'dynamic_broker_config'
          | 'dynamic_default_broker_config'
          | 'static_broker_config'
          | 'default_config'
          | 'dynamic_broker_logger_config'
        synonyms?: {
          name: string
          source:
            | 'unknown_config'
            | 'topic_config'
            | 'dynamic_broker_config'
            | 'dynamic_default_broker_config'
            | 'static_broker_config'
            | 'default_config'
            | 'dynamic_broker_logger_config'
          value: number
        }[]
        value: number
      }
      message_timestamp_before_max_ms?: {
        source:
          | 'unknown_config'
          | 'topic_config'
          | 'dynamic_broker_config'
          | 'dynamic_default_broker_config'
          | 'static_broker_config'
          | 'default_config'
          | 'dynamic_broker_logger_config'
        synonyms?: {
          name: string
          source:
            | 'unknown_config'
            | 'topic_config'
            | 'dynamic_broker_config'
            | 'dynamic_default_broker_config'
            | 'static_broker_config'
            | 'default_config'
            | 'dynamic_broker_logger_config'
          value: number
        }[]
        value: number
      }
      message_timestamp_difference_max_ms?: {
        source:
          | 'unknown_config'
          | 'topic_config'
          | 'dynamic_broker_config'
          | 'dynamic_default_broker_config'
          | 'static_broker_config'
          | 'default_config'
          | 'dynamic_broker_logger_config'
        synonyms?: {
          name: string
          source:
            | 'unknown_config'
            | 'topic_config'
            | 'dynamic_broker_config'
            | 'dynamic_default_broker_config'
            | 'static_broker_config'
            | 'default_config'
            | 'dynamic_broker_logger_config'
          value: number
        }[]
        value: number
      }
      message_timestamp_type?: {
        source:
          | 'unknown_config'
          | 'topic_config'
          | 'dynamic_broker_config'
          | 'dynamic_default_broker_config'
          | 'static_broker_config'
          | 'default_config'
          | 'dynamic_broker_logger_config'
        synonyms?: {
          name: string
          source:
            | 'unknown_config'
            | 'topic_config'
            | 'dynamic_broker_config'
            | 'dynamic_default_broker_config'
            | 'static_broker_config'
            | 'default_config'
            | 'dynamic_broker_logger_config'
          value: string
        }[]
        value: 'CreateTime' | 'LogAppendTime'
      }
      min_cleanable_dirty_ratio?: {
        source:
          | 'unknown_config'
          | 'topic_config'
          | 'dynamic_broker_config'
          | 'dynamic_default_broker_config'
          | 'static_broker_config'
          | 'default_config'
          | 'dynamic_broker_logger_config'
        synonyms?: {
          name: string
          source:
            | 'unknown_config'
            | 'topic_config'
            | 'dynamic_broker_config'
            | 'dynamic_default_broker_config'
            | 'static_broker_config'
            | 'default_config'
            | 'dynamic_broker_logger_config'
          value: number
        }[]
        value: number
      }
      min_compaction_lag_ms?: {
        source:
          | 'unknown_config'
          | 'topic_config'
          | 'dynamic_broker_config'
          | 'dynamic_default_broker_config'
          | 'static_broker_config'
          | 'default_config'
          | 'dynamic_broker_logger_config'
        synonyms?: {
          name: string
          source:
            | 'unknown_config'
            | 'topic_config'
            | 'dynamic_broker_config'
            | 'dynamic_default_broker_config'
            | 'static_broker_config'
            | 'default_config'
            | 'dynamic_broker_logger_config'
          value: number
        }[]
        value: number
      }
      min_insync_replicas?: {
        source:
          | 'unknown_config'
          | 'topic_config'
          | 'dynamic_broker_config'
          | 'dynamic_default_broker_config'
          | 'static_broker_config'
          | 'default_config'
          | 'dynamic_broker_logger_config'
        synonyms?: {
          name: string
          source:
            | 'unknown_config'
            | 'topic_config'
            | 'dynamic_broker_config'
            | 'dynamic_default_broker_config'
            | 'static_broker_config'
            | 'default_config'
            | 'dynamic_broker_logger_config'
          value: number
        }[]
        value: number
      }
      preallocate?: {
        source:
          | 'unknown_config'
          | 'topic_config'
          | 'dynamic_broker_config'
          | 'dynamic_default_broker_config'
          | 'static_broker_config'
          | 'default_config'
          | 'dynamic_broker_logger_config'
        synonyms?: {
          name: string
          source:
            | 'unknown_config'
            | 'topic_config'
            | 'dynamic_broker_config'
            | 'dynamic_default_broker_config'
            | 'static_broker_config'
            | 'default_config'
            | 'dynamic_broker_logger_config'
          value: boolean
        }[]
        value: boolean
      }
      remote_storage_enable?: {
        source:
          | 'unknown_config'
          | 'topic_config'
          | 'dynamic_broker_config'
          | 'dynamic_default_broker_config'
          | 'static_broker_config'
          | 'default_config'
          | 'dynamic_broker_logger_config'
        synonyms?: {
          name: string
          source:
            | 'unknown_config'
            | 'topic_config'
            | 'dynamic_broker_config'
            | 'dynamic_default_broker_config'
            | 'static_broker_config'
            | 'default_config'
            | 'dynamic_broker_logger_config'
          value: boolean
        }[]
        value: boolean
      }
      retention_bytes?: {
        source:
          | 'unknown_config'
          | 'topic_config'
          | 'dynamic_broker_config'
          | 'dynamic_default_broker_config'
          | 'static_broker_config'
          | 'default_config'
          | 'dynamic_broker_logger_config'
        synonyms?: {
          name: string
          source:
            | 'unknown_config'
            | 'topic_config'
            | 'dynamic_broker_config'
            | 'dynamic_default_broker_config'
            | 'static_broker_config'
            | 'default_config'
            | 'dynamic_broker_logger_config'
          value: number
        }[]
        value: number
      }
      retention_ms?: {
        source:
          | 'unknown_config'
          | 'topic_config'
          | 'dynamic_broker_config'
          | 'dynamic_default_broker_config'
          | 'static_broker_config'
          | 'default_config'
          | 'dynamic_broker_logger_config'
        synonyms?: {
          name: string
          source:
            | 'unknown_config'
            | 'topic_config'
            | 'dynamic_broker_config'
            | 'dynamic_default_broker_config'
            | 'static_broker_config'
            | 'default_config'
            | 'dynamic_broker_logger_config'
          value: number
        }[]
        value: number
      }
      segment_bytes?: {
        source:
          | 'unknown_config'
          | 'topic_config'
          | 'dynamic_broker_config'
          | 'dynamic_default_broker_config'
          | 'static_broker_config'
          | 'default_config'
          | 'dynamic_broker_logger_config'
        synonyms?: {
          name: string
          source:
            | 'unknown_config'
            | 'topic_config'
            | 'dynamic_broker_config'
            | 'dynamic_default_broker_config'
            | 'static_broker_config'
            | 'default_config'
            | 'dynamic_broker_logger_config'
          value: number
        }[]
        value: number
      }
      segment_index_bytes?: {
        source:
          | 'unknown_config'
          | 'topic_config'
          | 'dynamic_broker_config'
          | 'dynamic_default_broker_config'
          | 'static_broker_config'
          | 'default_config'
          | 'dynamic_broker_logger_config'
        synonyms?: {
          name: string
          source:
            | 'unknown_config'
            | 'topic_config'
            | 'dynamic_broker_config'
            | 'dynamic_default_broker_config'
            | 'static_broker_config'
            | 'default_config'
            | 'dynamic_broker_logger_config'
          value: number
        }[]
        value: number
      }
      segment_jitter_ms?: {
        source:
          | 'unknown_config'
          | 'topic_config'
          | 'dynamic_broker_config'
          | 'dynamic_default_broker_config'
          | 'static_broker_config'
          | 'default_config'
          | 'dynamic_broker_logger_config'
        synonyms?: {
          name: string
          source:
            | 'unknown_config'
            | 'topic_config'
            | 'dynamic_broker_config'
            | 'dynamic_default_broker_config'
            | 'static_broker_config'
            | 'default_config'
            | 'dynamic_broker_logger_config'
          value: number
        }[]
        value: number
      }
      segment_ms?: {
        source:
          | 'unknown_config'
          | 'topic_config'
          | 'dynamic_broker_config'
          | 'dynamic_default_broker_config'
          | 'static_broker_config'
          | 'default_config'
          | 'dynamic_broker_logger_config'
        synonyms?: {
          name: string
          source:
            | 'unknown_config'
            | 'topic_config'
            | 'dynamic_broker_config'
            | 'dynamic_default_broker_config'
            | 'static_broker_config'
            | 'default_config'
            | 'dynamic_broker_logger_config'
          value: number
        }[]
        value: number
      }
      unclean_leader_election_enable?: {
        source:
          | 'unknown_config'
          | 'topic_config'
          | 'dynamic_broker_config'
          | 'dynamic_default_broker_config'
          | 'static_broker_config'
          | 'default_config'
          | 'dynamic_broker_logger_config'
        synonyms?: {
          name: string
          source:
            | 'unknown_config'
            | 'topic_config'
            | 'dynamic_broker_config'
            | 'dynamic_default_broker_config'
            | 'static_broker_config'
            | 'default_config'
            | 'dynamic_broker_logger_config'
          value: boolean
        }[]
        value: boolean
      }
    }
    min_insync_replicas: number
    owner_user_group_id: string
    partitions: {
      consumer_groups: { group_name: string; offset: number }[]
      earliest_offset: number
      isr: number
      latest_offset: number
      partition: number
      remote_size?: number
      share_groups: { group_name: string; lag: number; start_offset: number }[]
      size: number
    }[]
    replication: number
    retention_bytes: number
    retention_hours: number
    state: 'ACTIVE' | 'CONFIGURING' | 'DELETING'
    tags: { key: string; value: string }[]
    topic_description: string
    topic_name: string
  }
}
type ServiceKafkaTopicUpdateRequestBody = {
  config?: {
    cleanup_policy?: 'delete' | 'compact' | 'compact,delete'
    compression_type?: 'snappy' | 'gzip' | 'lz4' | 'producer' | 'uncompressed' | 'zstd'
    delete_retention_ms?: number
    diskless_enable?: boolean
    file_delete_delay_ms?: number
    flush_messages?: number
    flush_ms?: number
    index_interval_bytes?: number
    local_retention_bytes?: number
    local_retention_ms?: number
    max_compaction_lag_ms?: number
    max_message_bytes?: number
    message_downconversion_enable?: boolean
    message_format_version?:
      | '0.8.0'
      | '0.8.1'
      | '0.8.2'
      | '0.9.0'
      | '0.10.0'
      | '0.10.0-IV0'
      | '0.10.0-IV1'
      | '0.10.1'
      | '0.10.1-IV0'
      | '0.10.1-IV1'
      | '0.10.1-IV2'
      | '0.10.2'
      | '0.10.2-IV0'
      | '0.11.0'
      | '0.11.0-IV0'
      | '0.11.0-IV1'
      | '0.11.0-IV2'
      | '1.0'
      | '1.0-IV0'
      | '1.1'
      | '1.1-IV0'
      | '2.0'
      | '2.0-IV0'
      | '2.0-IV1'
      | '2.1'
      | '2.1-IV0'
      | '2.1-IV1'
      | '2.1-IV2'
      | '2.2'
      | '2.2-IV0'
      | '2.2-IV1'
      | '2.3'
      | '2.3-IV0'
      | '2.3-IV1'
      | '2.4'
      | '2.4-IV0'
      | '2.4-IV1'
      | '2.5'
      | '2.5-IV0'
      | '2.6'
      | '2.6-IV0'
      | '2.7'
      | '2.7-IV0'
      | '2.7-IV1'
      | '2.7-IV2'
      | '2.8'
      | '2.8-IV0'
      | '2.8-IV1'
      | '3.0'
      | '3.0-IV0'
      | '3.0-IV1'
      | '3.1'
      | '3.1-IV0'
      | '3.2'
      | '3.2-IV0'
      | '3.3'
      | '3.3-IV0'
      | '3.3-IV1'
      | '3.3-IV2'
      | '3.3-IV3'
      | '3.4'
      | '3.4-IV0'
      | '3.5'
      | '3.5-IV0'
      | '3.5-IV1'
      | '3.5-IV2'
      | '3.6'
      | '3.6-IV0'
      | '3.6-IV1'
      | '3.6-IV2'
      | '3.7'
      | '3.7-IV0'
      | '3.7-IV1'
      | '3.7-IV2'
      | '3.7-IV3'
      | '3.7-IV4'
      | '3.8'
      | '3.8-IV0'
      | '3.9'
      | '3.9-IV0'
      | '3.9-IV1'
      | '4.0'
      | '4.0-IV0'
      | '4.1'
      | '4.1-IV0'
      | '4.2'
      | '4.2-IV0'
      | '4.3'
      | '4.3-IV0'
    message_timestamp_after_max_ms?: number
    message_timestamp_before_max_ms?: number
    message_timestamp_difference_max_ms?: number
    message_timestamp_type?: 'CreateTime' | 'LogAppendTime'
    min_cleanable_dirty_ratio?: number
    min_compaction_lag_ms?: number
    min_insync_replicas?: number
    preallocate?: boolean
    remote_storage_enable?: boolean
    retention_bytes?: number
    retention_ms?: number
    segment_bytes?: number
    segment_index_bytes?: number
    segment_jitter_ms?: number
    segment_ms?: number
    unclean_leader_election_enable?: boolean
  }
  min_insync_replicas?: number
  owner_user_group_id?: string
  partitions?: number
  replication?: number
  retention_bytes?: number
  retention_hours?: number
  tags?: { key: string; value: string }[]
  topic_description?: string
}
type ServiceKafkaTopicUpdateResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceKafkaTopicMessageListRequestBody = {
  format?: 'binary' | 'json' | 'avro' | 'protobuf' | 'jsonschema'
  max_bytes?: number
  partitions: { [key: string]: unknown }
  timeout?: number
}
type ServiceKafkaTopicMessageListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  messages?: {
    key?: { [key: string]: unknown }
    offset?: number
    partition?: number
    topic?: string
    value?: { [key: string]: unknown }
  }[]
}
type ServiceKafkaTopicMessageProduceRequestBody = {
  format: 'binary' | 'json' | 'avro' | 'protobuf' | 'jsonschema'
  key_schema?: string
  key_schema_id?: number
  records: {
    key?: { [key: string]: unknown }
    partition?: number
    value?: { [key: string]: unknown }
  }[]
  value_schema?: string
  value_schema_id?: number
}
type ServiceKafkaTopicMessageProduceResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  key_schema_id?: number
  message?: string
  offsets?: { error?: string; error_code?: number; offset?: number; partition?: number }[]
  value_schema_id?: number
}
type ServiceSchemaRegistryAclAddRequestBody = {
  permission: 'schema_registry_read' | 'schema_registry_write'
  resource: string
  username: string
}
type ServiceSchemaRegistryAclAddResponse = {
  acl: {
    id?: string
    permission: 'schema_registry_read' | 'schema_registry_write'
    resource: string
    username: string
  }[]
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceSchemaRegistryAclListResponse = {
  acl: {
    id?: string
    permission: 'schema_registry_read' | 'schema_registry_write'
    resource: string
    username: string
  }[]
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceSchemaRegistryAclDeleteResponse = {
  acl: {
    id?: string
    permission: 'schema_registry_read' | 'schema_registry_write'
    resource: string
    username: string
  }[]
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceSchemaRegistryCompatibilityRequestBody = {
  schema: string
  schemaType?: 'AVRO' | 'JSON' | 'PROTOBUF'
}
type ServiceSchemaRegistryCompatibilityResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  is_compatible: boolean
  message?: string
  messages?: string[]
}
type ServiceSchemaRegistryGlobalConfigGetResponse = {
  compatibilityLevel:
    | 'BACKWARD'
    | 'BACKWARD_TRANSITIVE'
    | 'FORWARD'
    | 'FORWARD_TRANSITIVE'
    | 'FULL'
    | 'FULL_TRANSITIVE'
    | 'NONE'
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceSchemaRegistryGlobalConfigPutRequestBody = {
  compatibility:
    | 'BACKWARD'
    | 'BACKWARD_TRANSITIVE'
    | 'FORWARD'
    | 'FORWARD_TRANSITIVE'
    | 'FULL'
    | 'FULL_TRANSITIVE'
    | 'NONE'
}
type ServiceSchemaRegistryGlobalConfigPutResponse = {
  compatibility:
    | 'BACKWARD'
    | 'BACKWARD_TRANSITIVE'
    | 'FORWARD'
    | 'FORWARD_TRANSITIVE'
    | 'FULL'
    | 'FULL_TRANSITIVE'
    | 'NONE'
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceSchemaRegistrySchemaGetResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceSchemaRegistrySubjectConfigGetResponse = {
  compatibilityLevel:
    | 'BACKWARD'
    | 'BACKWARD_TRANSITIVE'
    | 'FORWARD'
    | 'FORWARD_TRANSITIVE'
    | 'FULL'
    | 'FULL_TRANSITIVE'
    | 'NONE'
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceSchemaRegistrySubjectConfigPutRequestBody = {
  compatibility:
    | 'BACKWARD'
    | 'BACKWARD_TRANSITIVE'
    | 'FORWARD'
    | 'FORWARD_TRANSITIVE'
    | 'FULL'
    | 'FULL_TRANSITIVE'
    | 'NONE'
}
type ServiceSchemaRegistrySubjectConfigPutResponse = {
  compatibility:
    | 'BACKWARD'
    | 'BACKWARD_TRANSITIVE'
    | 'FORWARD'
    | 'FORWARD_TRANSITIVE'
    | 'FULL'
    | 'FULL_TRANSITIVE'
    | 'NONE'
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceSchemaRegistrySubjectDeleteResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceSchemaRegistrySubjectVersionDeleteResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceSchemaRegistrySubjectVersionGetResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  version: {
    id: number
    references?: { name: string; subject: string; version: number }[]
    schema: string
    schemaType?: 'AVRO' | 'JSON' | 'PROTOBUF'
    subject: string
    version: number
  }
}
type ServiceSchemaRegistrySubjectVersionPostRequestBody = {
  references?: { name: string; subject: string; version: number }[]
  schema: string
  schemaType?: 'AVRO' | 'JSON' | 'PROTOBUF'
}
type ServiceSchemaRegistrySubjectVersionPostResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  id: number
  message?: string
}
type ServiceSchemaRegistrySubjectVersionsGetResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  versions: number[]
}
type ServiceSchemaRegistrySubjectVersionSchemaGetResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceSchemaRegistrySubjectsResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  subjects: string[]
}
type ServiceKafkaMirrorMakerCreateReplicationFlowRequestBody = {
  config_properties_exclude?: string
  diskless_az_enabled?: boolean
  emit_backward_heartbeats_enabled?: boolean
  emit_heartbeats_enabled?: boolean
  enabled: boolean
  exactly_once_delivery_enabled?: boolean
  follower_fetching_enabled?: boolean
  offset_lag_max?: number
  offset_syncs_topic_location?: 'source' | 'target'
  replication_factor?: number
  replication_policy_class?:
    | 'org.apache.kafka.connect.mirror.DefaultReplicationPolicy'
    | 'org.apache.kafka.connect.mirror.IdentityReplicationPolicy'
  source_cluster: string
  sync_group_offsets_enabled?: boolean
  sync_group_offsets_interval_seconds?: number
  target_cluster: string
  topics?: string[]
  'topics.blacklist'?: string[]
  'topics.exclude'?: string[]
  topics_exclude?: string[]
}
type ServiceKafkaMirrorMakerCreateReplicationFlowResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceKafkaMirrorMakerGetReplicationFlowsResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  replication_flows: {
    config_properties_exclude?: string
    diskless_az_enabled?: boolean
    emit_backward_heartbeats_enabled?: boolean
    emit_heartbeats_enabled?: boolean
    enabled: boolean
    exactly_once_delivery_enabled?: boolean
    follower_fetching_enabled?: boolean
    offset_lag_max?: number
    offset_syncs_topic_location?: 'source' | 'target'
    replication_factor?: number
    replication_policy_class?:
      | 'org.apache.kafka.connect.mirror.DefaultReplicationPolicy'
      | 'org.apache.kafka.connect.mirror.IdentityReplicationPolicy'
    replication_progress?: number
    source_cluster: string
    sync_group_offsets_enabled?: boolean
    sync_group_offsets_interval_seconds?: number
    target_cluster: string
    topics?: string[]
    'topics.blacklist'?: string[]
    'topics.exclude'?: string[]
    topics_exclude?: string[]
  }[]
}
type ServiceKafkaMirrorMakerDeleteReplicationFlowResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceKafkaMirrorMakerGetReplicationFlowResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  replication_flow: {
    config_properties_exclude?: string
    diskless_az_enabled?: boolean
    emit_backward_heartbeats_enabled?: boolean
    emit_heartbeats_enabled?: boolean
    enabled: boolean
    exactly_once_delivery_enabled?: boolean
    follower_fetching_enabled?: boolean
    offset_lag_max?: number
    offset_syncs_topic_location?: 'source' | 'target'
    replication_factor?: number
    replication_policy_class?:
      | 'org.apache.kafka.connect.mirror.DefaultReplicationPolicy'
      | 'org.apache.kafka.connect.mirror.IdentityReplicationPolicy'
    replication_progress?: number
    source_cluster: string
    sync_group_offsets_enabled?: boolean
    sync_group_offsets_interval_seconds?: number
    target_cluster: string
    topics?: string[]
    'topics.blacklist'?: string[]
    'topics.exclude'?: string[]
    topics_exclude?: string[]
  }
}
type ServiceKafkaMirrorMakerPatchReplicationFlowRequestBody = {
  config_properties_exclude?: string
  diskless_az_enabled?: boolean
  emit_backward_heartbeats_enabled?: boolean
  emit_heartbeats_enabled?: boolean
  enabled?: boolean
  exactly_once_delivery_enabled?: boolean
  follower_fetching_enabled?: boolean
  offset_lag_max?: number
  offset_syncs_topic_location?: 'source' | 'target'
  replication_factor?: number
  replication_policy_class?:
    | 'org.apache.kafka.connect.mirror.DefaultReplicationPolicy'
    | 'org.apache.kafka.connect.mirror.IdentityReplicationPolicy'
  sync_group_offsets_enabled?: boolean
  sync_group_offsets_interval_seconds?: number
  topics?: string[]
  'topics.blacklist'?: string[]
  'topics.exclude'?: string[]
  topics_exclude?: string[]
}
type ServiceKafkaMirrorMakerPatchReplicationFlowResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  replication_flow: {
    config_properties_exclude?: string
    diskless_az_enabled?: boolean
    emit_backward_heartbeats_enabled?: boolean
    emit_heartbeats_enabled?: boolean
    enabled: boolean
    exactly_once_delivery_enabled?: boolean
    follower_fetching_enabled?: boolean
    offset_lag_max?: number
    offset_syncs_topic_location?: 'source' | 'target'
    replication_factor?: number
    replication_policy_class?:
      | 'org.apache.kafka.connect.mirror.DefaultReplicationPolicy'
      | 'org.apache.kafka.connect.mirror.IdentityReplicationPolicy'
    replication_progress?: number
    source_cluster: string
    sync_group_offsets_enabled?: boolean
    sync_group_offsets_interval_seconds?: number
    target_cluster: string
    topics?: string[]
    'topics.blacklist'?: string[]
    'topics.exclude'?: string[]
    topics_exclude?: string[]
  }
}
type ManagedAgentsAgentCreateRequestBody = {
  environment?: string
  model: string
  name: string
  system_instructions?: string
  tool_ids?: string[]
}
type ManagedAgentsAgentCreateResponse = { created_at?: string; id: string; name: string }
type ManagedAgentsAgentListResponse = {
  agents?: {
    created_at?: string
    id: string
    model?: string
    name: string
    tools?: { description?: string; id: string; name: string }[]
  }[]
}
type ManagedAgentsAgentScheduleCreateRequestBody = {
  cron_expr: string
  enabled?: boolean
  environment?: string
  name: string
  prompt: string
  timezone?: string
}
type ManagedAgentsAgentScheduleCreateResponse = {
  agent_id: string
  created_at?: string
  cron_expr: string
  disabled_reason?: string
  enabled?: boolean
  id: string
  name: string
  next_run_at?: string
  prompt: string
  timezone?: string
  updated_at?: string
}
type ManagedAgentsAgentScheduleUpdateRequestBody = {
  cron_expr?: string
  enabled?: boolean
  environment?: string
  name?: string
  prompt?: string
  timezone?: string
}
type ManagedAgentsAgentScheduleUpdateResponse = {
  agent_id: string
  created_at?: string
  cron_expr: string
  disabled_reason?: string
  enabled?: boolean
  id: string
  name: string
  next_run_at?: string
  prompt: string
  timezone?: string
  updated_at?: string
}
type ManagedAgentsAgentUpdateRequestBody = {
  environment?: string
  model?: string
  name?: string
  system_instructions?: string
  tool_ids?: string[]
}
type ManagedAgentsAgentUpdateResponse = {
  created_at?: string
  id: string
  model?: string
  name: string
  system_instructions?: string
  tools?: { description?: string; id: string; name: string }[]
}
type ManagedAgentsEnvIntegrationCreateRequestBody = {
  catalog_type: string
  credentials?: { ANY?: string }
  custom_url?: string
  name: string
  read_only?: boolean
}
type ManagedAgentsEnvIntegrationCreateResponse = {
  integration_name: string
  status?: string
  tools?: { description?: string; display_name?: string; id: string; name: string }[]
}
type ManagedAgentsIntegrationCatalogResponse = {
  integrations?: {
    auth_type: string
    command?: string
    description?: string
    fields?: {
      env_key?: string
      helper_text?: string
      label: string
      name: string
      options?: { label: string; value: string }[]
      required?: boolean
      type?: 'text' | 'password' | 'select'
      visible_when?: { ANY?: string }
    }[]
    label: string
    mcp_server_type?: string
    mcp_url?: string
    mcp_url_read_only?: string
    name: string
    requires_subdomain?: boolean
    supports_oauth?: boolean
    supports_read_only?: boolean
    token_required?: boolean
    tool_categories?: string[]
  }[]
}
type ManagedAgentsMessageListResponse = {
  messages?: {
    created_at?: string
    message_type?: string
    name?: string
    role?: string
    tool_call?: { [key: string]: unknown }
    tool_return?: string
  }[]
}
type ManagedAgentsMessageSendRequestBody = {
  environment?: string
  message: string
  stream?: boolean
}
type ManagedAgentsMessageSendResponse = {
  messages?: {
    created_at?: string
    message_type?: string
    name?: string
    role?: string
    tool_call?: { [key: string]: unknown }
    tool_return?: string
  }[]
}
type ManagedAgentsSessionCreateRequestBody = { environment?: string }
type ManagedAgentsSessionCreateResponse = { agent_id: string; id: string }
type ManagedAgentsSessionListResponse = {
  sessions?: {
    agent_id: string
    created_at?: string
    id: string
    title?: string
    updated_at?: string
  }[]
}
type MySQLAccountQueryOptimizeRequestBody = {
  do_not_store?: boolean
  flags: string[]
  mysql_version: '5.0' | '5.1' | '5.5' | '5.6' | '5.7' | '8.0' | '8.1' | '8.2' | '8.3' | '8.4'
  query: string
  schema_metadata?: string
}
type MySQLAccountQueryOptimizeResponse = {
  optimize: {
    existing_recommended_indexes: { index_definition: string }[]
    index_recommendations: { creation_cmd: string; table_name: string }[]
    optimization_id?: string
    optimized_query: string
    original_query: string
    recommendations: {
      bad_practice_sample: string
      best_practice_sample: string
      description: string
      fixable: boolean
      line_number: number
      priority: number
      title: string
      type: number
    }[]
  }
}
type MySQLServiceDatabaseMetadataQueryResponse = { metadata_query: string }
type MySQLServiceMetadataValidateRequestBody = { db_version: string; metadata: string }
type MySQLServiceMetadataValidateResponse = { status: string }
type MySQLServiceQueryStatisticsRequestBody = { limit?: number; offset?: number; order_by?: string }
type MySQLServiceQueryStatisticsResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  queries: {
    avg_timer_wait?: number
    count_star?: number
    digest?: string
    digest_text?: string
    first_seen?: string
    last_seen?: string
    max_timer_wait?: number
    min_timer_wait?: number
    quantile_95?: number
    quantile_99?: number
    quantile_999?: number
    query_sample_seen?: string
    query_sample_text?: string
    query_sample_timer_wait?: string
    schema_name?: string
    sum_created_tmp_disk_tables?: number
    sum_created_tmp_tables?: number
    sum_errors?: number
    sum_lock_time?: number
    sum_no_good_index_used?: number
    sum_no_index_used?: number
    sum_rows_affected?: number
    sum_rows_examined?: number
    sum_rows_sent?: number
    sum_select_full_join?: number
    sum_select_full_range_join?: number
    sum_select_range?: number
    sum_select_range_check?: number
    sum_select_scan?: number
    sum_sort_merge_passes?: number
    sum_sort_range?: number
    sum_sort_rows?: number
    sum_sort_scan?: number
    sum_timer_wait?: number
    sum_warnings?: number
  }[]
}
type MySQLServiceQueryValidateRequestBody = { do_not_store?: boolean; query: string }
type MySQLServiceQueryValidateResponse = { status: string }
type ServiceOpenSearchAclGetResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  opensearch_acl_config: {
    acls: {
      rules: { index: string; permission: 'deny' | 'admin' | 'read' | 'readwrite' | 'write' }[]
      username: string
    }[]
    enabled: boolean
  }
}
type ServiceOpenSearchAclSetRequestBody = {
  opensearch_acl_config: {
    acls: {
      rules: { index: string; permission: 'deny' | 'admin' | 'read' | 'readwrite' | 'write' }[]
      username: string
    }[]
    enabled: boolean
  }
}
type ServiceOpenSearchAclSetResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  opensearch_acl_config: {
    acls: {
      rules: { index: string; permission: 'deny' | 'admin' | 'read' | 'readwrite' | 'write' }[]
      username: string
    }[]
    enabled: boolean
  }
}
type ServiceOpenSearchAclUpdateRequestBody = {
  opensearch_acl_config: {
    acls?: {
      rules: { index: string; permission: 'deny' | 'admin' | 'read' | 'readwrite' | 'write' }[]
      username: string
    }[]
    enabled?: boolean
  }
}
type ServiceOpenSearchAclUpdateResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  opensearch_acl_config: {
    acls: {
      rules: { index: string; permission: 'deny' | 'admin' | 'read' | 'readwrite' | 'write' }[]
      username: string
    }[]
    enabled: boolean
  }
}
type ServiceOpenSearchIndexCloseResponse = {
  acknowledged: boolean
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceOpenSearchIndexCloseMultipleRequestBody = { indices: string[] }
type ServiceOpenSearchIndexCloseMultipleResponse = {
  closed_indices: string[]
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceOpenSearchIndexDeleteResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceOpenSearchIndexListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  indexes: {
    create_time: string
    docs?: number
    health?: 'green' | 'yellow' | 'red' | 'red*' | 'unknown'
    index_name: string
    number_of_replicas: number
    number_of_shards: number
    read_only_allow_delete?: boolean
    replication?: { leader_index?: string; leader_project?: string; leader_service?: string }
    size?: number
    status?: 'unknown' | 'open' | 'close' | 'none'
  }[]
  message?: string
}
type ServiceOpenSearchIndexOpenResponse = {
  acknowledged: boolean
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceOpenSearchIndexOpenMultipleRequestBody = { indices: string[] }
type ServiceOpenSearchIndexOpenMultipleResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  opened_indices: string[]
}
type ServiceOpenSearchSecurityGetResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  security_plugin_admin_enabled: boolean
  security_plugin_available: boolean
  security_plugin_enabled?: boolean
}
type ServiceOpenSearchSecurityResetRequestBody = { admin_password: string; new_password: string }
type ServiceOpenSearchSecurityResetResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  security_plugin_admin_enabled: boolean
  security_plugin_available: boolean
  security_plugin_enabled?: boolean
}
type ServiceOpenSearchSecuritySetRequestBody = { admin_password: string }
type ServiceOpenSearchSecuritySetResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  security_plugin_admin_enabled: boolean
  security_plugin_available: boolean
  security_plugin_enabled?: boolean
}
type ServiceOpensearchCustomRepoCreateSnapshotRequestBody = {
  ignore_unavailable?: boolean
  include_global_state?: boolean
  indices?: string
  partial?: boolean
}
type ServiceOpensearchCustomRepoCreateSnapshotResponse = {
  accepted: boolean
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceOpensearchCustomRepoDeleteSnapshotResponse = {
  acknowledged: boolean
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceOpensearchCustomRepoShowSnapshotResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  snapshots: { snapshot: string }[]
}
type ServiceOpensearchCustomRepoListSnapshotsResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  snapshots: { snapshot: string }[]
}
type ServiceOpensearchCustomRepoNameVerifyResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  nodes?: { [key: string]: unknown }
}
type ServiceOpensearchCustomRepoRestoreSnapshotRequestBody = {
  ignore_index_settings?: string
  ignore_unavailable?: boolean
  include_aliases?: boolean
  include_global_state?: boolean
  index_settings?: string
  indices: string
  partial?: boolean
  rename_alias_pattern?: string
  rename_alias_replacement?: string
  rename_pattern?: string
  rename_replacement?: string
}
type ServiceOpensearchCustomRepoRestoreSnapshotResponse = {
  accepted: boolean
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceOpensearchCustomRepoRestoreSnapshotCheckRequestBody = {
  ignore_unavailable?: boolean
  include_aliases?: boolean
  indices: string
  rename_pattern?: string
  rename_replacement?: string
}
type ServiceOpensearchCustomRepoRestoreSnapshotCheckResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  indices_to_close: string[]
  matched_indices: string[]
  message?: string
  target_indices: string[]
}
type ServiceOpensearchCustomRepoShowSnapshotStatusResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  snapshots: { snapshot: string }[]
}
type ServiceOpensearchCustomRepoSnapshotsInProgressResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  snapshots: { snapshot: string }[]
}
type ServiceOpensearchListCustomReposResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  repositories: { name: string; settings: { base_path: string }; type: string }[]
}
type ServiceOpensearchListRestorationsInProgressResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  snapshots?: {
    repo_name?: string
    running_time_in_nanos?: number
    snapshot_name: string
    start_time_in_millis?: number
  }[]
}
type ServiceOpensearchTieredStorageSummaryResponse = {
  current_cost: string
  errors?: { message: string; more_info?: string; status: number }[]
  forecasted_cost: string
  forecasted_rate?: string
  message?: string
  storage_usage_history: {
    hourly: { estimated_cost?: string; hour_start: string; peak_stored_bytes: number }[]
  }
  total_storage_usage: number
}
type PGAccountQueryOptimizeRequestBody = {
  do_not_store?: boolean
  flags: string[]
  pg_version: '18' | '17' | '16' | '15' | '14' | '13' | '12' | '11' | '10' | '9' | '8' | '7'
  query: string
  schema_metadata?: string
}
type PGAccountQueryOptimizeResponse = {
  optimize: {
    existing_recommended_indexes: { index_definition: string }[]
    index_recommendations: { creation_cmd: string; table_name: string }[]
    optimization_id?: string
    optimized_query: string
    original_query: string
    recommendations: {
      bad_practice_sample: string
      best_practice_sample: string
      description: string
      fixable: boolean
      line_number: number
      priority: number
      title: string
      type: number
    }[]
  }
}
type PGServiceAvailableExtensionsResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  extensions: {
    default_version?: string
    extwlist?: boolean
    name: string
    trusted?: boolean
    versions?: string[]
  }[]
  message?: string
}
type PGServiceDatabaseMetadataQueryResponse = { metadata_query: string }
type PGServiceMetadataValidateRequestBody = { db_version: string; metadata: string }
type PGServiceMetadataValidateResponse = { status: string }
type PGServiceQueryStatisticsRequestBody = { limit?: number; offset?: number; order_by?: string }
type PGServiceQueryStatisticsResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  queries: {
    blk_read_time?: number
    blk_write_time?: number
    calls?: number
    database_name?: string
    local_blks_dirtied?: number
    local_blks_hit?: number
    local_blks_read?: number
    local_blks_written?: number
    max_plan_time?: number
    max_time?: number
    mean_plan_time?: number
    mean_time?: number
    min_plan_time?: number
    min_time?: number
    query?: string
    queryid?: number
    rows?: number
    shared_blks_dirtied?: number
    shared_blks_hit?: number
    shared_blks_read?: number
    shared_blks_written?: number
    stddev_plan_time?: number
    stddev_time?: number
    temp_blks_read?: number
    temp_blks_written?: number
    total_plan_time?: number
    total_time?: number
    user_name?: string
    wal_bytes?: string
    wal_fpi?: number
    wal_records?: number
  }[]
}
type PGServiceQueryStatisticsDeprecatedResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  queries: {
    blk_read_time?: number
    blk_write_time?: number
    calls?: number
    database_name?: string
    local_blks_dirtied?: number
    local_blks_hit?: number
    local_blks_read?: number
    local_blks_written?: number
    max_plan_time?: number
    max_time?: number
    mean_plan_time?: number
    mean_time?: number
    min_plan_time?: number
    min_time?: number
    query?: string
    queryid?: number
    rows?: number
    shared_blks_dirtied?: number
    shared_blks_hit?: number
    shared_blks_read?: number
    shared_blks_written?: number
    stddev_plan_time?: number
    stddev_time?: number
    temp_blks_read?: number
    temp_blks_written?: number
    total_plan_time?: number
    total_time?: number
    user_name?: string
    wal_bytes?: string
    wal_fpi?: number
    wal_records?: number
  }[]
}
type PGServiceQueryValidateRequestBody = { do_not_store?: boolean; query: string }
type PGServiceQueryValidateResponse = { status: string }
type ServicePGBouncerCreateRequestBody = {
  database: string
  pool_mode?: 'session' | 'transaction' | 'statement'
  pool_name: string
  pool_size?: number
  username?: string
}
type ServicePGBouncerCreateResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServicePGBouncerDeleteResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServicePGBouncerUpdateRequestBody = {
  database?: string
  pool_mode?: 'session' | 'transaction' | 'statement'
  pool_size?: number
  username?: string
}
type ServicePGBouncerUpdateResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceThanosStorageSummaryResponse = {
  current_cost: string
  errors?: { message: string; more_info?: string; status: number }[]
  forecasted_cost: string
  forecasted_rate?: string
  message?: string
  storage_usage_history: {
    hourly: { estimated_cost?: string; hour_start: string; peak_stored_bytes: number }[]
  }
  total_storage_usage: number
}
type ListProjectServiceTypesResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  service_types: {
    application?: {
      default_version?: string
      description: string
      latest_available_version?: string
      service_plans: {
        backup_config: {
          frequent_interval_minutes?: number
          frequent_oldest_age_minutes?: number
          infrequent_interval_minutes?: number
          infrequent_oldest_age_minutes?: number
          interval: number
          max_count: number
          recovery_mode: 'basic' | 'pitr'
        }
        is_cluster_plan?: boolean
        managed_cluster_plan?: boolean
        max_memory_percent?: number
        node_count?: number
        primary_count?: number
        regions?: { [key: string]: unknown }
        service_plan: string
        service_type: string
        shard_count?: number
      }[]
      user_config_schema: { [key: string]: unknown }
    }
    clickhouse?: {
      default_version?: string
      description: string
      latest_available_version?: string
      service_plans: {
        backup_config: {
          frequent_interval_minutes?: number
          frequent_oldest_age_minutes?: number
          infrequent_interval_minutes?: number
          infrequent_oldest_age_minutes?: number
          interval: number
          max_count: number
          recovery_mode: 'basic' | 'pitr'
        }
        is_cluster_plan?: boolean
        managed_cluster_plan?: boolean
        max_memory_percent?: number
        node_count?: number
        primary_count?: number
        regions?: { [key: string]: unknown }
        service_plan: string
        service_type: string
        shard_count?: number
      }[]
      user_config_schema: { [key: string]: unknown }
    }
    dragonfly?: {
      default_version?: string
      description: string
      latest_available_version?: string
      service_plans: {
        backup_config: {
          frequent_interval_minutes?: number
          frequent_oldest_age_minutes?: number
          infrequent_interval_minutes?: number
          infrequent_oldest_age_minutes?: number
          interval: number
          max_count: number
          recovery_mode: 'basic' | 'pitr'
        }
        is_cluster_plan?: boolean
        managed_cluster_plan?: boolean
        max_memory_percent?: number
        node_count?: number
        primary_count?: number
        regions?: { [key: string]: unknown }
        service_plan: string
        service_type: string
        shard_count?: number
      }[]
      user_config_schema: { [key: string]: unknown }
    }
    elasticsearch?: {
      default_version?: string
      description: string
      latest_available_version?: string
      service_plans: {
        backup_config: {
          frequent_interval_minutes?: number
          frequent_oldest_age_minutes?: number
          infrequent_interval_minutes?: number
          infrequent_oldest_age_minutes?: number
          interval: number
          max_count: number
          recovery_mode: 'basic' | 'pitr'
        }
        is_cluster_plan?: boolean
        managed_cluster_plan?: boolean
        max_memory_percent?: number
        node_count?: number
        primary_count?: number
        regions?: { [key: string]: unknown }
        service_plan: string
        service_type: string
        shard_count?: number
      }[]
      user_config_schema: { [key: string]: unknown }
    }
    flink?: {
      default_version?: string
      description: string
      latest_available_version?: string
      service_plans: {
        backup_config: {
          frequent_interval_minutes?: number
          frequent_oldest_age_minutes?: number
          infrequent_interval_minutes?: number
          infrequent_oldest_age_minutes?: number
          interval: number
          max_count: number
          recovery_mode: 'basic' | 'pitr'
        }
        is_cluster_plan?: boolean
        managed_cluster_plan?: boolean
        max_memory_percent?: number
        node_count?: number
        primary_count?: number
        regions?: { [key: string]: unknown }
        service_plan: string
        service_type: string
        shard_count?: number
      }[]
      user_config_schema: { [key: string]: unknown }
    }
    grafana?: {
      default_version?: string
      description: string
      latest_available_version?: string
      service_plans: {
        backup_config: {
          frequent_interval_minutes?: number
          frequent_oldest_age_minutes?: number
          infrequent_interval_minutes?: number
          infrequent_oldest_age_minutes?: number
          interval: number
          max_count: number
          recovery_mode: 'basic' | 'pitr'
        }
        is_cluster_plan?: boolean
        managed_cluster_plan?: boolean
        max_memory_percent?: number
        node_count?: number
        primary_count?: number
        regions?: { [key: string]: unknown }
        service_plan: string
        service_type: string
        shard_count?: number
      }[]
      user_config_schema: { [key: string]: unknown }
    }
    kafka?: {
      default_version?: string
      description: string
      latest_available_version?: string
      service_plans: {
        backup_config: {
          frequent_interval_minutes?: number
          frequent_oldest_age_minutes?: number
          infrequent_interval_minutes?: number
          infrequent_oldest_age_minutes?: number
          interval: number
          max_count: number
          recovery_mode: 'basic' | 'pitr'
        }
        is_cluster_plan?: boolean
        managed_cluster_plan?: boolean
        max_memory_percent?: number
        node_count?: number
        primary_count?: number
        regions?: { [key: string]: unknown }
        service_plan: string
        service_type: string
        shard_count?: number
      }[]
      user_config_schema: { [key: string]: unknown }
    }
    kafka_connect?: {
      default_version?: string
      description: string
      latest_available_version?: string
      service_plans: {
        backup_config: {
          frequent_interval_minutes?: number
          frequent_oldest_age_minutes?: number
          infrequent_interval_minutes?: number
          infrequent_oldest_age_minutes?: number
          interval: number
          max_count: number
          recovery_mode: 'basic' | 'pitr'
        }
        is_cluster_plan?: boolean
        managed_cluster_plan?: boolean
        max_memory_percent?: number
        node_count?: number
        primary_count?: number
        regions?: { [key: string]: unknown }
        service_plan: string
        service_type: string
        shard_count?: number
      }[]
      user_config_schema: { [key: string]: unknown }
    }
    kafka_mirrormaker?: {
      default_version?: string
      description: string
      latest_available_version?: string
      service_plans: {
        backup_config: {
          frequent_interval_minutes?: number
          frequent_oldest_age_minutes?: number
          infrequent_interval_minutes?: number
          infrequent_oldest_age_minutes?: number
          interval: number
          max_count: number
          recovery_mode: 'basic' | 'pitr'
        }
        is_cluster_plan?: boolean
        managed_cluster_plan?: boolean
        max_memory_percent?: number
        node_count?: number
        primary_count?: number
        regions?: { [key: string]: unknown }
        service_plan: string
        service_type: string
        shard_count?: number
      }[]
      user_config_schema: { [key: string]: unknown }
    }
    mysql?: {
      default_version?: string
      description: string
      latest_available_version?: string
      service_plans: {
        backup_config: {
          frequent_interval_minutes?: number
          frequent_oldest_age_minutes?: number
          infrequent_interval_minutes?: number
          infrequent_oldest_age_minutes?: number
          interval: number
          max_count: number
          recovery_mode: 'basic' | 'pitr'
        }
        is_cluster_plan?: boolean
        managed_cluster_plan?: boolean
        max_memory_percent?: number
        node_count?: number
        primary_count?: number
        regions?: { [key: string]: unknown }
        service_plan: string
        service_type: string
        shard_count?: number
      }[]
      user_config_schema: { [key: string]: unknown }
    }
    opensearch?: {
      default_version?: string
      description: string
      latest_available_version?: string
      service_plans: {
        backup_config: {
          frequent_interval_minutes?: number
          frequent_oldest_age_minutes?: number
          infrequent_interval_minutes?: number
          infrequent_oldest_age_minutes?: number
          interval: number
          max_count: number
          recovery_mode: 'basic' | 'pitr'
        }
        is_cluster_plan?: boolean
        managed_cluster_plan?: boolean
        max_memory_percent?: number
        node_count?: number
        primary_count?: number
        regions?: { [key: string]: unknown }
        service_plan: string
        service_type: string
        shard_count?: number
      }[]
      user_config_schema: { [key: string]: unknown }
    }
    pg?: {
      default_version?: string
      description: string
      latest_available_version?: string
      service_plans: {
        backup_config: {
          frequent_interval_minutes?: number
          frequent_oldest_age_minutes?: number
          infrequent_interval_minutes?: number
          infrequent_oldest_age_minutes?: number
          interval: number
          max_count: number
          recovery_mode: 'basic' | 'pitr'
        }
        is_cluster_plan?: boolean
        managed_cluster_plan?: boolean
        max_memory_percent?: number
        node_count?: number
        primary_count?: number
        regions?: { [key: string]: unknown }
        service_plan: string
        service_type: string
        shard_count?: number
      }[]
      user_config_schema: { [key: string]: unknown }
    }
    redis?: {
      default_version?: string
      description: string
      latest_available_version?: string
      service_plans: {
        backup_config: {
          frequent_interval_minutes?: number
          frequent_oldest_age_minutes?: number
          infrequent_interval_minutes?: number
          infrequent_oldest_age_minutes?: number
          interval: number
          max_count: number
          recovery_mode: 'basic' | 'pitr'
        }
        is_cluster_plan?: boolean
        managed_cluster_plan?: boolean
        max_memory_percent?: number
        node_count?: number
        primary_count?: number
        regions?: { [key: string]: unknown }
        service_plan: string
        service_type: string
        shard_count?: number
      }[]
      user_config_schema: { [key: string]: unknown }
    }
    thanos?: {
      default_version?: string
      description: string
      latest_available_version?: string
      service_plans: {
        backup_config: {
          frequent_interval_minutes?: number
          frequent_oldest_age_minutes?: number
          infrequent_interval_minutes?: number
          infrequent_oldest_age_minutes?: number
          interval: number
          max_count: number
          recovery_mode: 'basic' | 'pitr'
        }
        is_cluster_plan?: boolean
        managed_cluster_plan?: boolean
        max_memory_percent?: number
        node_count?: number
        primary_count?: number
        regions?: { [key: string]: unknown }
        service_plan: string
        service_type: string
        shard_count?: number
      }[]
      user_config_schema: { [key: string]: unknown }
    }
    valkey?: {
      default_version?: string
      description: string
      latest_available_version?: string
      service_plans: {
        backup_config: {
          frequent_interval_minutes?: number
          frequent_oldest_age_minutes?: number
          infrequent_interval_minutes?: number
          infrequent_oldest_age_minutes?: number
          interval: number
          max_count: number
          recovery_mode: 'basic' | 'pitr'
        }
        is_cluster_plan?: boolean
        managed_cluster_plan?: boolean
        max_memory_percent?: number
        node_count?: number
        primary_count?: number
        regions?: { [key: string]: unknown }
        service_plan: string
        service_type: string
        shard_count?: number
      }[]
      user_config_schema: { [key: string]: unknown }
    }
  }
}
type ListPublicServiceTypesResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  service_types: {
    application?: {
      default_version?: string
      description: string
      latest_available_version?: string
      service_plans: {
        backup_config: {
          frequent_interval_minutes?: number
          frequent_oldest_age_minutes?: number
          infrequent_interval_minutes?: number
          infrequent_oldest_age_minutes?: number
          interval: number
          max_count: number
          recovery_mode: 'basic' | 'pitr'
        }
        is_cluster_plan?: boolean
        managed_cluster_plan?: boolean
        max_memory_percent?: number
        node_count?: number
        primary_count?: number
        regions?: { [key: string]: unknown }
        service_plan: string
        service_type: string
        shard_count?: number
      }[]
      user_config_schema: { [key: string]: unknown }
    }
    clickhouse?: {
      default_version?: string
      description: string
      latest_available_version?: string
      service_plans: {
        backup_config: {
          frequent_interval_minutes?: number
          frequent_oldest_age_minutes?: number
          infrequent_interval_minutes?: number
          infrequent_oldest_age_minutes?: number
          interval: number
          max_count: number
          recovery_mode: 'basic' | 'pitr'
        }
        is_cluster_plan?: boolean
        managed_cluster_plan?: boolean
        max_memory_percent?: number
        node_count?: number
        primary_count?: number
        regions?: { [key: string]: unknown }
        service_plan: string
        service_type: string
        shard_count?: number
      }[]
      user_config_schema: { [key: string]: unknown }
    }
    dragonfly?: {
      default_version?: string
      description: string
      latest_available_version?: string
      service_plans: {
        backup_config: {
          frequent_interval_minutes?: number
          frequent_oldest_age_minutes?: number
          infrequent_interval_minutes?: number
          infrequent_oldest_age_minutes?: number
          interval: number
          max_count: number
          recovery_mode: 'basic' | 'pitr'
        }
        is_cluster_plan?: boolean
        managed_cluster_plan?: boolean
        max_memory_percent?: number
        node_count?: number
        primary_count?: number
        regions?: { [key: string]: unknown }
        service_plan: string
        service_type: string
        shard_count?: number
      }[]
      user_config_schema: { [key: string]: unknown }
    }
    elasticsearch?: {
      default_version?: string
      description: string
      latest_available_version?: string
      service_plans: {
        backup_config: {
          frequent_interval_minutes?: number
          frequent_oldest_age_minutes?: number
          infrequent_interval_minutes?: number
          infrequent_oldest_age_minutes?: number
          interval: number
          max_count: number
          recovery_mode: 'basic' | 'pitr'
        }
        is_cluster_plan?: boolean
        managed_cluster_plan?: boolean
        max_memory_percent?: number
        node_count?: number
        primary_count?: number
        regions?: { [key: string]: unknown }
        service_plan: string
        service_type: string
        shard_count?: number
      }[]
      user_config_schema: { [key: string]: unknown }
    }
    flink?: {
      default_version?: string
      description: string
      latest_available_version?: string
      service_plans: {
        backup_config: {
          frequent_interval_minutes?: number
          frequent_oldest_age_minutes?: number
          infrequent_interval_minutes?: number
          infrequent_oldest_age_minutes?: number
          interval: number
          max_count: number
          recovery_mode: 'basic' | 'pitr'
        }
        is_cluster_plan?: boolean
        managed_cluster_plan?: boolean
        max_memory_percent?: number
        node_count?: number
        primary_count?: number
        regions?: { [key: string]: unknown }
        service_plan: string
        service_type: string
        shard_count?: number
      }[]
      user_config_schema: { [key: string]: unknown }
    }
    grafana?: {
      default_version?: string
      description: string
      latest_available_version?: string
      service_plans: {
        backup_config: {
          frequent_interval_minutes?: number
          frequent_oldest_age_minutes?: number
          infrequent_interval_minutes?: number
          infrequent_oldest_age_minutes?: number
          interval: number
          max_count: number
          recovery_mode: 'basic' | 'pitr'
        }
        is_cluster_plan?: boolean
        managed_cluster_plan?: boolean
        max_memory_percent?: number
        node_count?: number
        primary_count?: number
        regions?: { [key: string]: unknown }
        service_plan: string
        service_type: string
        shard_count?: number
      }[]
      user_config_schema: { [key: string]: unknown }
    }
    kafka?: {
      default_version?: string
      description: string
      latest_available_version?: string
      service_plans: {
        backup_config: {
          frequent_interval_minutes?: number
          frequent_oldest_age_minutes?: number
          infrequent_interval_minutes?: number
          infrequent_oldest_age_minutes?: number
          interval: number
          max_count: number
          recovery_mode: 'basic' | 'pitr'
        }
        is_cluster_plan?: boolean
        managed_cluster_plan?: boolean
        max_memory_percent?: number
        node_count?: number
        primary_count?: number
        regions?: { [key: string]: unknown }
        service_plan: string
        service_type: string
        shard_count?: number
      }[]
      user_config_schema: { [key: string]: unknown }
    }
    kafka_connect?: {
      default_version?: string
      description: string
      latest_available_version?: string
      service_plans: {
        backup_config: {
          frequent_interval_minutes?: number
          frequent_oldest_age_minutes?: number
          infrequent_interval_minutes?: number
          infrequent_oldest_age_minutes?: number
          interval: number
          max_count: number
          recovery_mode: 'basic' | 'pitr'
        }
        is_cluster_plan?: boolean
        managed_cluster_plan?: boolean
        max_memory_percent?: number
        node_count?: number
        primary_count?: number
        regions?: { [key: string]: unknown }
        service_plan: string
        service_type: string
        shard_count?: number
      }[]
      user_config_schema: { [key: string]: unknown }
    }
    kafka_mirrormaker?: {
      default_version?: string
      description: string
      latest_available_version?: string
      service_plans: {
        backup_config: {
          frequent_interval_minutes?: number
          frequent_oldest_age_minutes?: number
          infrequent_interval_minutes?: number
          infrequent_oldest_age_minutes?: number
          interval: number
          max_count: number
          recovery_mode: 'basic' | 'pitr'
        }
        is_cluster_plan?: boolean
        managed_cluster_plan?: boolean
        max_memory_percent?: number
        node_count?: number
        primary_count?: number
        regions?: { [key: string]: unknown }
        service_plan: string
        service_type: string
        shard_count?: number
      }[]
      user_config_schema: { [key: string]: unknown }
    }
    mysql?: {
      default_version?: string
      description: string
      latest_available_version?: string
      service_plans: {
        backup_config: {
          frequent_interval_minutes?: number
          frequent_oldest_age_minutes?: number
          infrequent_interval_minutes?: number
          infrequent_oldest_age_minutes?: number
          interval: number
          max_count: number
          recovery_mode: 'basic' | 'pitr'
        }
        is_cluster_plan?: boolean
        managed_cluster_plan?: boolean
        max_memory_percent?: number
        node_count?: number
        primary_count?: number
        regions?: { [key: string]: unknown }
        service_plan: string
        service_type: string
        shard_count?: number
      }[]
      user_config_schema: { [key: string]: unknown }
    }
    opensearch?: {
      default_version?: string
      description: string
      latest_available_version?: string
      service_plans: {
        backup_config: {
          frequent_interval_minutes?: number
          frequent_oldest_age_minutes?: number
          infrequent_interval_minutes?: number
          infrequent_oldest_age_minutes?: number
          interval: number
          max_count: number
          recovery_mode: 'basic' | 'pitr'
        }
        is_cluster_plan?: boolean
        managed_cluster_plan?: boolean
        max_memory_percent?: number
        node_count?: number
        primary_count?: number
        regions?: { [key: string]: unknown }
        service_plan: string
        service_type: string
        shard_count?: number
      }[]
      user_config_schema: { [key: string]: unknown }
    }
    pg?: {
      default_version?: string
      description: string
      latest_available_version?: string
      service_plans: {
        backup_config: {
          frequent_interval_minutes?: number
          frequent_oldest_age_minutes?: number
          infrequent_interval_minutes?: number
          infrequent_oldest_age_minutes?: number
          interval: number
          max_count: number
          recovery_mode: 'basic' | 'pitr'
        }
        is_cluster_plan?: boolean
        managed_cluster_plan?: boolean
        max_memory_percent?: number
        node_count?: number
        primary_count?: number
        regions?: { [key: string]: unknown }
        service_plan: string
        service_type: string
        shard_count?: number
      }[]
      user_config_schema: { [key: string]: unknown }
    }
    redis?: {
      default_version?: string
      description: string
      latest_available_version?: string
      service_plans: {
        backup_config: {
          frequent_interval_minutes?: number
          frequent_oldest_age_minutes?: number
          infrequent_interval_minutes?: number
          infrequent_oldest_age_minutes?: number
          interval: number
          max_count: number
          recovery_mode: 'basic' | 'pitr'
        }
        is_cluster_plan?: boolean
        managed_cluster_plan?: boolean
        max_memory_percent?: number
        node_count?: number
        primary_count?: number
        regions?: { [key: string]: unknown }
        service_plan: string
        service_type: string
        shard_count?: number
      }[]
      user_config_schema: { [key: string]: unknown }
    }
    thanos?: {
      default_version?: string
      description: string
      latest_available_version?: string
      service_plans: {
        backup_config: {
          frequent_interval_minutes?: number
          frequent_oldest_age_minutes?: number
          infrequent_interval_minutes?: number
          infrequent_oldest_age_minutes?: number
          interval: number
          max_count: number
          recovery_mode: 'basic' | 'pitr'
        }
        is_cluster_plan?: boolean
        managed_cluster_plan?: boolean
        max_memory_percent?: number
        node_count?: number
        primary_count?: number
        regions?: { [key: string]: unknown }
        service_plan: string
        service_type: string
        shard_count?: number
      }[]
      user_config_schema: { [key: string]: unknown }
    }
    valkey?: {
      default_version?: string
      description: string
      latest_available_version?: string
      service_plans: {
        backup_config: {
          frequent_interval_minutes?: number
          frequent_oldest_age_minutes?: number
          infrequent_interval_minutes?: number
          infrequent_oldest_age_minutes?: number
          interval: number
          max_count: number
          recovery_mode: 'basic' | 'pitr'
        }
        is_cluster_plan?: boolean
        managed_cluster_plan?: boolean
        max_memory_percent?: number
        node_count?: number
        primary_count?: number
        regions?: { [key: string]: unknown }
        service_plan: string
        service_type: string
        shard_count?: number
      }[]
      user_config_schema: { [key: string]: unknown }
    }
  }
}
type ListServiceVersionsResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  service_versions: {
    aiven_end_of_life_time?: string
    availability_end_time?: string
    availability_start_time?: string
    end_of_life_help_article_url?: string
    major_version?: string
    service_type?: string
    state?: 'available' | 'eol' | 'preview' | 'terminated' | 'unavailable'
    termination_time?: string
    upgrade_to_service_type?: string
    upgrade_to_version?: string
    upstream_end_of_life_time?: string
  }[]
}
type OsAvailablePluginsResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  opensearch?: {
    plugins: { description: string; name: string; url: string; version: string }[]
    version: string
  }[]
}
type PgAvailableExtensionsResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  pg?: {
    extensions: {
      default_version?: string
      extwlist?: boolean
      name: string
      trusted?: boolean
      versions?: string[]
    }[]
    version: string
  }[]
}
type ProjectGetServiceLogsRequestBody = {
  build_id?: string
  limit?: number
  log_type?: 'application-build' | 'application-run'
  offset?: string
  severity?: 'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'
  sort_order?: 'desc' | 'asc'
}
type ProjectGetServiceLogsResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  first_log_offset: string
  logs: { msg: string; severity?: string; time?: string; unit?: string }[]
  message?: string
  offset: string
}
type ProjectServiceTagsListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  tags?: { [key: string]: unknown }
}
type ProjectServiceTagsReplaceRequestBody = { tags: { [key: string]: unknown } }
type ProjectServiceTagsReplaceResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ProjectServiceTagsUpdateRequestBody = { tags: { [key: string]: unknown } }
type ProjectServiceTagsUpdateResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceAlertsListResponse = {
  alerts: {
    create_time: string
    event: string
    node_name?: string
    project_name: string
    service_name?: string
    service_type?: string
    severity: string
  }[]
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceBackupToAnotherRegionReportRequestBody = {
  kafka_topic_name?: string
  period?: 'hour' | 'day' | 'week' | 'month' | 'year'
}
type ServiceBackupToAnotherRegionReportResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  metrics: { [key: string]: unknown }
}
type ServiceBackupsGetResponse = {
  backup_progress?: string
  backups: {
    additional_regions?: {
      cloud: string
      pause_reason?: string
      paused?: boolean
      region?: string
    }[]
    backup_name: string
    backup_time: string
    data_size: number
    incremental?: boolean
    storage_location?: string
    tiered_storage_data_size?: number
  }[]
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  pitr?: {
    additional_regions: {
      cloud: string
      pitr_range_end: string
      pitr_range_start: string
      region: string
    }[]
    primary_region: { pitr_range_end: string; pitr_range_start: string }
  }
  scheduled_backup_time?: {
    backup_hour?: number
    backup_interval_hours?: number
    backup_minute?: number
  }
}
type ServiceCancelQueryRequestBody = { pid?: number; terminate?: boolean }
type ServiceCancelQueryResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  success: boolean
}
type ServiceCreateRequestBody = {
  cloud?: string
  cmk_id?: string
  copy_tags?: boolean
  disk_space_mb?: number
  group_name?: string
  maintenance?: {
    dow?: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday'
    time?: string
  }
  plan: string
  project_vpc_id?: string
  service_integrations?: {
    dest_endpoint_id?: string
    dest_project?: string
    dest_service?: string
    integration_type:
      | 'alert_triage_kafka'
      | 'alertmanager'
      | 'application_service_credential'
      | 'autoscaler'
      | 'autoscaler_service'
      | 'caching'
      | 'clickhouse_credentials'
      | 'clickhouse_kafka'
      | 'clickhouse_postgresql'
      | 'context_catalog_postgresql'
      | 'dashboard'
      | 'datadog'
      | 'datahub_metadata_ingestion'
      | 'datasource'
      | 'disaster_recovery'
      | 'external_aws_cloudwatch_logs'
      | 'external_aws_cloudwatch_metrics'
      | 'external_elasticsearch_logs'
      | 'external_google_cloud_logging'
      | 'external_opensearch_logs'
      | 'flink'
      | 'flink_external_bigquery'
      | 'flink_external_kafka'
      | 'flink_external_postgresql'
      | 'internal_connectivity'
      | 'jolokia'
      | 'kafka_connect'
      | 'kafka_connect_postgresql'
      | 'kafka_inkless_postgresql'
      | 'kafka_logs'
      | 'kafka_mirrormaker'
      | 'logs'
      | 'metrics'
      | 'opensearch_cross_cluster_replication'
      | 'opensearch_cross_cluster_search'
      | 'opentelemetry'
      | 'pg_for_analytics_credentials'
      | 'postgresql_clickhouse_cdc'
      | 'prometheus'
      | 'read_replica'
      | 'rsyslog'
      | 'schema_registry_proxy'
      | 'service_composition'
      | 'stresstester'
      | 'thanos_distributed_query'
      | 'thanos_migrate'
      | 'thanos_object_storage'
      | 'thanoscompactor'
      | 'thanosquery'
      | 'thanosruler'
      | 'thanosstore'
      | 'vector'
      | 'vmalert'
    source_endpoint_id?: string
    source_project?: string
    source_service?: string
    user_config?: { [key: string]: unknown }
  }[]
  service_name: string
  service_type: string
  static_ips?: string[]
  tags?: { [key: string]: unknown }
  tech_emails?: { email: string }[]
  termination_protection?: boolean
  user_config?: { [key: string]: unknown }
}
type ServiceCreateResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  service: {
    acl?: {
      id?: string
      permission: 'admin' | 'read' | 'readwrite' | 'write'
      topic: string
      username: string
    }[]
    backups?: {
      additional_regions?: {
        cloud: string
        pause_reason?: string
        paused?: boolean
        region?: string
      }[]
      backup_name: string
      backup_time: string
      data_size: number
      incremental?: boolean
      storage_location?: string
      tiered_storage_data_size?: number
    }[]
    cloud_description?: string
    cloud_name: string
    cmk_id?: string
    components?: {
      az?: string
      component: string
      host: string
      kafka_authentication_method?: 'certificate' | 'sasl'
      kafka_ssl_ca?: 'project_ca' | 'letsencrypt'
      node_position?: number
      path?: string
      port: number
      privatelink_connection_id?: string
      route: 'dynamic' | 'public' | 'private' | 'privatelink'
      security_redirect_uris?: string[]
      shard_position?: number
      ssl?: boolean
      usage: 'disaster_recovery' | 'primary' | 'replica' | 'ha_replica' | 'shard' | 'node'
    }[]
    connection_info?: { [key: string]: unknown }
    connection_pools?: {
      connection_uri: string
      database: string
      pool_mode: 'session' | 'transaction' | 'statement'
      pool_name: string
      pool_size: number
      username?: string
    }[]
    create_time: string
    databases?: string[]
    disk_space_mb?: number
    features?: { [key: string]: unknown }
    first_use_time?: string
    group_list: string[]
    is_cluster_plan?: boolean
    kafka_acl?: {
      host: string
      id: string
      operation:
        | 'All'
        | 'Alter'
        | 'AlterConfigs'
        | 'ClusterAction'
        | 'Create'
        | 'CreateTokens'
        | 'Delete'
        | 'Describe'
        | 'DescribeConfigs'
        | 'DescribeTokens'
        | 'IdempotentWrite'
        | 'Read'
        | 'Write'
      pattern_type: 'LITERAL' | 'PREFIXED'
      permission_type: 'ALLOW' | 'DENY'
      principal: string
      resource_name: string
      resource_type: 'Cluster' | 'DelegationToken' | 'Group' | 'Topic' | 'TransactionalId' | 'User'
    }[]
    maintenance?: {
      controlled_switchover?: {
        completed_at?: string
        enabled: boolean
        scheduled_start_time: string
        state: 'INACTIVE' | 'PENDING' | 'SCHEDULED' | 'RUNNING' | 'COMPLETED' | 'COMPLETED_EARLY'
        termination_reason?: string
      }
      dow:
        | 'monday'
        | 'tuesday'
        | 'wednesday'
        | 'thursday'
        | 'friday'
        | 'saturday'
        | 'sunday'
        | 'never'
      enabled: boolean
      time: string
      updates: {
        deadline?: string
        description?: string
        documentation_link?: string
        impact?: string
        impact_portable_text?: string
        start_after?: string
        start_at?: string
      }[]
    }
    metadata?: { [key: string]: unknown }
    node_count?: number
    node_cpu_count?: number
    node_memory_mb?: number
    node_states?: {
      availability_zone: string
      name: string
      progress_updates?: {
        completed: boolean
        current?: number
        max?: number
        min?: number
        phase: 'prepare' | 'basebackup' | 'basebackup_prepare' | 'stream' | 'finalize'
        position?: {
          backup_incremental: boolean
          backup_name: string
          chain_index: number
          chain_total: number
        }
        unit?: 'binlogs' | 'bytes_compressed' | 'bytes_uncompressed' | 'prepare_percent' | 'wal_lsn'
      }[]
      role?: 'master' | 'standby' | 'standby-leader' | 'read-replica'
      roles?: string
      shard?: { name?: string; position?: number }
      state: 'leaving' | 'running' | 'setting_up_vm' | 'syncing_data' | 'timing_out' | 'unknown'
    }[]
    plan: string
    project_vpc_id: string
    schema_registry_acl?: {
      id?: string
      permission: 'schema_registry_read' | 'schema_registry_write'
      resource: string
      username: string
    }[]
    server_group?: { enabled?: boolean; type?: string }
    service_integrations: {
      active: boolean
      description: string
      dest_endpoint?: string
      dest_endpoint_id?: string
      dest_project: string
      dest_service?: string
      dest_service_type: string
      enabled: boolean
      integration_status?: {
        state: {
          errors: string[]
          likely_error_cause?: 'null' | 'destination' | 'integration' | 'source' | 'unknown'
          nodes: { [key: string]: unknown }
          status: 'failed' | 'inactive' | 'running' | 'starting' | 'unknown'
        }
        status_user_desc: string
      }
      integration_type: string
      service_integration_id: string
      source_endpoint?: string
      source_endpoint_id?: string
      source_project: string
      source_service: string
      source_service_type: string
      user_config?: { [key: string]: unknown }
    }[]
    service_name: string
    service_notifications?: {
      level: 'notice' | 'warning'
      message: string
      metadata: {
        end_of_life_help_article_url?: string
        end_of_life_policy_url?: string
        expiring_cert_not_valid_after_time?: string
        service_end_of_life_time?: string
        upgrade_to_service_type?: string
        upgrade_to_version?: string
        usernames?: string[]
      }
      type: 'service_end_of_life' | 'service_powered_off_removal' | 'service_user_cert_expiring'
    }[]
    service_type: string
    service_type_description?: string
    service_uri: string
    service_uri_params?: { [key: string]: unknown }
    state: 'POWEROFF' | 'REBALANCING' | 'REBUILDING' | 'RUNNING'
    tags?: { [key: string]: unknown }
    tech_emails?: { email: string }[]
    termination_protection: boolean
    topics?: {
      cleanup_policy: string
      min_insync_replicas: number
      partitions: number
      replication: number
      retention_bytes: number
      retention_hours: number
      state?: 'ACTIVE' | 'CONFIGURING' | 'DELETING'
      topic_name: string
    }[]
    update_time: string
    user_config: { [key: string]: unknown }
    users?: {
      access_cert?: string
      access_cert_not_valid_after_time?: string
      access_control?: {
        pg_allow_replication?: boolean
        redis_acl_categories?: string[]
        redis_acl_channels?: string[]
        redis_acl_commands?: string[]
        redis_acl_keys?: string[]
        valkey_acl_categories?: string[]
        valkey_acl_channels?: string[]
        valkey_acl_commands?: string[]
        valkey_acl_databases?: string[]
        valkey_acl_keys?: string[]
      }
      access_key?: string
      authentication?: 'null' | 'caching_sha2_password' | 'mysql_native_password'
      expiring_cert_not_valid_after_time?: string
      password: string
      password_encryption_type?: 'scram-sha-256' | 'md5' | 'unknown'
      password_updated_time?: string
      type: string
      username: string
    }[]
  }
}
type ServiceListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  services: {
    acl?: {
      id?: string
      permission: 'admin' | 'read' | 'readwrite' | 'write'
      topic: string
      username: string
    }[]
    backups?: {
      additional_regions?: {
        cloud: string
        pause_reason?: string
        paused?: boolean
        region?: string
      }[]
      backup_name: string
      backup_time: string
      data_size: number
      incremental?: boolean
      storage_location?: string
      tiered_storage_data_size?: number
    }[]
    cloud_description?: string
    cloud_name: string
    cmk_id?: string
    components?: {
      az?: string
      component: string
      host: string
      kafka_authentication_method?: 'certificate' | 'sasl'
      kafka_ssl_ca?: 'project_ca' | 'letsencrypt'
      node_position?: number
      path?: string
      port: number
      privatelink_connection_id?: string
      route: 'dynamic' | 'public' | 'private' | 'privatelink'
      security_redirect_uris?: string[]
      shard_position?: number
      ssl?: boolean
      usage: 'disaster_recovery' | 'primary' | 'replica' | 'ha_replica' | 'shard' | 'node'
    }[]
    connection_info?: { [key: string]: unknown }
    connection_pools?: {
      connection_uri: string
      database: string
      pool_mode: 'session' | 'transaction' | 'statement'
      pool_name: string
      pool_size: number
      username?: string
    }[]
    create_time: string
    databases?: string[]
    disk_space_mb?: number
    features?: { [key: string]: unknown }
    first_use_time?: string
    group_list: string[]
    is_cluster_plan?: boolean
    kafka_acl?: {
      host: string
      id: string
      operation:
        | 'All'
        | 'Alter'
        | 'AlterConfigs'
        | 'ClusterAction'
        | 'Create'
        | 'CreateTokens'
        | 'Delete'
        | 'Describe'
        | 'DescribeConfigs'
        | 'DescribeTokens'
        | 'IdempotentWrite'
        | 'Read'
        | 'Write'
      pattern_type: 'LITERAL' | 'PREFIXED'
      permission_type: 'ALLOW' | 'DENY'
      principal: string
      resource_name: string
      resource_type: 'Cluster' | 'DelegationToken' | 'Group' | 'Topic' | 'TransactionalId' | 'User'
    }[]
    maintenance?: {
      controlled_switchover?: {
        completed_at?: string
        enabled: boolean
        scheduled_start_time: string
        state: 'INACTIVE' | 'PENDING' | 'SCHEDULED' | 'RUNNING' | 'COMPLETED' | 'COMPLETED_EARLY'
        termination_reason?: string
      }
      dow:
        | 'monday'
        | 'tuesday'
        | 'wednesday'
        | 'thursday'
        | 'friday'
        | 'saturday'
        | 'sunday'
        | 'never'
      enabled: boolean
      time: string
      updates: {
        deadline?: string
        description?: string
        documentation_link?: string
        impact?: string
        impact_portable_text?: string
        start_after?: string
        start_at?: string
      }[]
    }
    metadata?: { [key: string]: unknown }
    node_count?: number
    node_cpu_count?: number
    node_memory_mb?: number
    node_states?: {
      availability_zone: string
      name: string
      progress_updates?: {
        completed: boolean
        current?: number
        max?: number
        min?: number
        phase: 'prepare' | 'basebackup' | 'basebackup_prepare' | 'stream' | 'finalize'
        position?: {
          backup_incremental: boolean
          backup_name: string
          chain_index: number
          chain_total: number
        }
        unit?: 'binlogs' | 'bytes_compressed' | 'bytes_uncompressed' | 'prepare_percent' | 'wal_lsn'
      }[]
      role?: 'master' | 'standby' | 'standby-leader' | 'read-replica'
      roles?: string
      shard?: { name?: string; position?: number }
      state: 'leaving' | 'running' | 'setting_up_vm' | 'syncing_data' | 'timing_out' | 'unknown'
    }[]
    plan: string
    project_vpc_id: string
    schema_registry_acl?: {
      id?: string
      permission: 'schema_registry_read' | 'schema_registry_write'
      resource: string
      username: string
    }[]
    server_group?: { enabled?: boolean; type?: string }
    service_integrations: {
      active: boolean
      description: string
      dest_endpoint?: string
      dest_endpoint_id?: string
      dest_project: string
      dest_service?: string
      dest_service_type: string
      enabled: boolean
      integration_status?: {
        state: {
          errors: string[]
          likely_error_cause?: 'null' | 'destination' | 'integration' | 'source' | 'unknown'
          nodes: { [key: string]: unknown }
          status: 'failed' | 'inactive' | 'running' | 'starting' | 'unknown'
        }
        status_user_desc: string
      }
      integration_type: string
      service_integration_id: string
      source_endpoint?: string
      source_endpoint_id?: string
      source_project: string
      source_service: string
      source_service_type: string
      user_config?: { [key: string]: unknown }
    }[]
    service_name: string
    service_notifications?: {
      level: 'notice' | 'warning'
      message: string
      metadata: {
        end_of_life_help_article_url?: string
        end_of_life_policy_url?: string
        expiring_cert_not_valid_after_time?: string
        service_end_of_life_time?: string
        upgrade_to_service_type?: string
        upgrade_to_version?: string
        usernames?: string[]
      }
      type: 'service_end_of_life' | 'service_powered_off_removal' | 'service_user_cert_expiring'
    }[]
    service_type: string
    service_type_description?: string
    service_uri: string
    service_uri_params?: { [key: string]: unknown }
    state: 'POWEROFF' | 'REBALANCING' | 'REBUILDING' | 'RUNNING'
    tags?: { [key: string]: unknown }
    tech_emails?: { email: string }[]
    termination_protection: boolean
    topics?: {
      cleanup_policy: string
      min_insync_replicas: number
      partitions: number
      replication: number
      retention_bytes: number
      retention_hours: number
      state?: 'ACTIVE' | 'CONFIGURING' | 'DELETING'
      topic_name: string
    }[]
    update_time: string
    user_config: { [key: string]: unknown }
    users?: {
      access_cert?: string
      access_cert_not_valid_after_time?: string
      access_control?: {
        pg_allow_replication?: boolean
        redis_acl_categories?: string[]
        redis_acl_channels?: string[]
        redis_acl_commands?: string[]
        redis_acl_keys?: string[]
        valkey_acl_categories?: string[]
        valkey_acl_channels?: string[]
        valkey_acl_commands?: string[]
        valkey_acl_databases?: string[]
        valkey_acl_keys?: string[]
      }
      access_key?: string
      authentication?: 'null' | 'caching_sha2_password' | 'mysql_native_password'
      expiring_cert_not_valid_after_time?: string
      password: string
      password_encryption_type?: 'scram-sha-256' | 'md5' | 'unknown'
      password_updated_time?: string
      type: string
      username: string
    }[]
  }[]
}
type ServiceDataHubRotateInternalSecretsResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message: string
  rotation: { group: string }
}
type ServiceDataHubRotateSecretServiceEncryptionKeyResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message: string
  rotation: { group: string }
}
type ServiceDataHubRotateTokenServiceSecretsResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message: string
  rotation: { group: string }
}
type ServiceDatabaseCreateRequestBody = { database: string; lc_collate?: string; lc_ctype?: string }
type ServiceDatabaseCreateResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceDatabaseListResponse = {
  databases: { database_name: string }[]
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  next?: string
}
type ServiceDatabaseDeleteResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceDeleteResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceGetResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  service: {
    acl?: {
      id?: string
      permission: 'admin' | 'read' | 'readwrite' | 'write'
      topic: string
      username: string
    }[]
    backups?: {
      additional_regions?: {
        cloud: string
        pause_reason?: string
        paused?: boolean
        region?: string
      }[]
      backup_name: string
      backup_time: string
      data_size: number
      incremental?: boolean
      storage_location?: string
      tiered_storage_data_size?: number
    }[]
    cloud_description?: string
    cloud_name: string
    cmk_id?: string
    components?: {
      az?: string
      component: string
      host: string
      kafka_authentication_method?: 'certificate' | 'sasl'
      kafka_ssl_ca?: 'project_ca' | 'letsencrypt'
      node_position?: number
      path?: string
      port: number
      privatelink_connection_id?: string
      route: 'dynamic' | 'public' | 'private' | 'privatelink'
      security_redirect_uris?: string[]
      shard_position?: number
      ssl?: boolean
      usage: 'disaster_recovery' | 'primary' | 'replica' | 'ha_replica' | 'shard' | 'node'
    }[]
    connection_info?: { [key: string]: unknown }
    connection_pools?: {
      connection_uri: string
      database: string
      pool_mode: 'session' | 'transaction' | 'statement'
      pool_name: string
      pool_size: number
      username?: string
    }[]
    create_time: string
    databases?: string[]
    disk_space_mb?: number
    features?: { [key: string]: unknown }
    first_use_time?: string
    group_list: string[]
    is_cluster_plan?: boolean
    kafka_acl?: {
      host: string
      id: string
      operation:
        | 'All'
        | 'Alter'
        | 'AlterConfigs'
        | 'ClusterAction'
        | 'Create'
        | 'CreateTokens'
        | 'Delete'
        | 'Describe'
        | 'DescribeConfigs'
        | 'DescribeTokens'
        | 'IdempotentWrite'
        | 'Read'
        | 'Write'
      pattern_type: 'LITERAL' | 'PREFIXED'
      permission_type: 'ALLOW' | 'DENY'
      principal: string
      resource_name: string
      resource_type: 'Cluster' | 'DelegationToken' | 'Group' | 'Topic' | 'TransactionalId' | 'User'
    }[]
    maintenance?: {
      controlled_switchover?: {
        completed_at?: string
        enabled: boolean
        scheduled_start_time: string
        state: 'INACTIVE' | 'PENDING' | 'SCHEDULED' | 'RUNNING' | 'COMPLETED' | 'COMPLETED_EARLY'
        termination_reason?: string
      }
      dow:
        | 'monday'
        | 'tuesday'
        | 'wednesday'
        | 'thursday'
        | 'friday'
        | 'saturday'
        | 'sunday'
        | 'never'
      enabled: boolean
      time: string
      updates: {
        deadline?: string
        description?: string
        documentation_link?: string
        impact?: string
        impact_portable_text?: string
        start_after?: string
        start_at?: string
      }[]
    }
    metadata?: { [key: string]: unknown }
    node_count?: number
    node_cpu_count?: number
    node_memory_mb?: number
    node_states?: {
      availability_zone: string
      name: string
      progress_updates?: {
        completed: boolean
        current?: number
        max?: number
        min?: number
        phase: 'prepare' | 'basebackup' | 'basebackup_prepare' | 'stream' | 'finalize'
        position?: {
          backup_incremental: boolean
          backup_name: string
          chain_index: number
          chain_total: number
        }
        unit?: 'binlogs' | 'bytes_compressed' | 'bytes_uncompressed' | 'prepare_percent' | 'wal_lsn'
      }[]
      role?: 'master' | 'standby' | 'standby-leader' | 'read-replica'
      roles?: string
      shard?: { name?: string; position?: number }
      state: 'leaving' | 'running' | 'setting_up_vm' | 'syncing_data' | 'timing_out' | 'unknown'
    }[]
    plan: string
    project_vpc_id: string
    schema_registry_acl?: {
      id?: string
      permission: 'schema_registry_read' | 'schema_registry_write'
      resource: string
      username: string
    }[]
    server_group?: { enabled?: boolean; type?: string }
    service_integrations: {
      active: boolean
      description: string
      dest_endpoint?: string
      dest_endpoint_id?: string
      dest_project: string
      dest_service?: string
      dest_service_type: string
      enabled: boolean
      integration_status?: {
        state: {
          errors: string[]
          likely_error_cause?: 'null' | 'destination' | 'integration' | 'source' | 'unknown'
          nodes: { [key: string]: unknown }
          status: 'failed' | 'inactive' | 'running' | 'starting' | 'unknown'
        }
        status_user_desc: string
      }
      integration_type: string
      service_integration_id: string
      source_endpoint?: string
      source_endpoint_id?: string
      source_project: string
      source_service: string
      source_service_type: string
      user_config?: { [key: string]: unknown }
    }[]
    service_name: string
    service_notifications?: {
      level: 'notice' | 'warning'
      message: string
      metadata: {
        end_of_life_help_article_url?: string
        end_of_life_policy_url?: string
        expiring_cert_not_valid_after_time?: string
        service_end_of_life_time?: string
        upgrade_to_service_type?: string
        upgrade_to_version?: string
        usernames?: string[]
      }
      type: 'service_end_of_life' | 'service_powered_off_removal' | 'service_user_cert_expiring'
    }[]
    service_type: string
    service_type_description?: string
    service_uri: string
    service_uri_params?: { [key: string]: unknown }
    state: 'POWEROFF' | 'REBALANCING' | 'REBUILDING' | 'RUNNING'
    tags?: { [key: string]: unknown }
    tech_emails?: { email: string }[]
    termination_protection: boolean
    topics?: {
      cleanup_policy: string
      min_insync_replicas: number
      partitions: number
      replication: number
      retention_bytes: number
      retention_hours: number
      state?: 'ACTIVE' | 'CONFIGURING' | 'DELETING'
      topic_name: string
    }[]
    update_time: string
    user_config: { [key: string]: unknown }
    users?: {
      access_cert?: string
      access_cert_not_valid_after_time?: string
      access_control?: {
        pg_allow_replication?: boolean
        redis_acl_categories?: string[]
        redis_acl_channels?: string[]
        redis_acl_commands?: string[]
        redis_acl_keys?: string[]
        valkey_acl_categories?: string[]
        valkey_acl_channels?: string[]
        valkey_acl_commands?: string[]
        valkey_acl_databases?: string[]
        valkey_acl_keys?: string[]
      }
      access_key?: string
      authentication?: 'null' | 'caching_sha2_password' | 'mysql_native_password'
      expiring_cert_not_valid_after_time?: string
      password: string
      password_encryption_type?: 'scram-sha-256' | 'md5' | 'unknown'
      password_updated_time?: string
      type: string
      username: string
    }[]
  }
}
type ServiceUpdateRequestBody = {
  cloud?: string
  cmk_id?: string
  disk_space_mb?: number
  group_name?: string
  karapace?: boolean
  maintenance?: {
    dow?: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday'
    time?: string
  }
  plan?: string
  powered?: boolean
  project_vpc_id?: string
  schema_registry_authz?: boolean
  tech_emails?: { email: string }[]
  termination_protection?: boolean
  user_config?: { [key: string]: unknown }
}
type ServiceUpdateResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  service: {
    acl?: {
      id?: string
      permission: 'admin' | 'read' | 'readwrite' | 'write'
      topic: string
      username: string
    }[]
    backups?: {
      additional_regions?: {
        cloud: string
        pause_reason?: string
        paused?: boolean
        region?: string
      }[]
      backup_name: string
      backup_time: string
      data_size: number
      incremental?: boolean
      storage_location?: string
      tiered_storage_data_size?: number
    }[]
    cloud_description?: string
    cloud_name: string
    cmk_id?: string
    components?: {
      az?: string
      component: string
      host: string
      kafka_authentication_method?: 'certificate' | 'sasl'
      kafka_ssl_ca?: 'project_ca' | 'letsencrypt'
      node_position?: number
      path?: string
      port: number
      privatelink_connection_id?: string
      route: 'dynamic' | 'public' | 'private' | 'privatelink'
      security_redirect_uris?: string[]
      shard_position?: number
      ssl?: boolean
      usage: 'disaster_recovery' | 'primary' | 'replica' | 'ha_replica' | 'shard' | 'node'
    }[]
    connection_info?: { [key: string]: unknown }
    connection_pools?: {
      connection_uri: string
      database: string
      pool_mode: 'session' | 'transaction' | 'statement'
      pool_name: string
      pool_size: number
      username?: string
    }[]
    create_time: string
    databases?: string[]
    disk_space_mb?: number
    features?: { [key: string]: unknown }
    first_use_time?: string
    group_list: string[]
    is_cluster_plan?: boolean
    kafka_acl?: {
      host: string
      id: string
      operation:
        | 'All'
        | 'Alter'
        | 'AlterConfigs'
        | 'ClusterAction'
        | 'Create'
        | 'CreateTokens'
        | 'Delete'
        | 'Describe'
        | 'DescribeConfigs'
        | 'DescribeTokens'
        | 'IdempotentWrite'
        | 'Read'
        | 'Write'
      pattern_type: 'LITERAL' | 'PREFIXED'
      permission_type: 'ALLOW' | 'DENY'
      principal: string
      resource_name: string
      resource_type: 'Cluster' | 'DelegationToken' | 'Group' | 'Topic' | 'TransactionalId' | 'User'
    }[]
    maintenance?: {
      controlled_switchover?: {
        completed_at?: string
        enabled: boolean
        scheduled_start_time: string
        state: 'INACTIVE' | 'PENDING' | 'SCHEDULED' | 'RUNNING' | 'COMPLETED' | 'COMPLETED_EARLY'
        termination_reason?: string
      }
      dow:
        | 'monday'
        | 'tuesday'
        | 'wednesday'
        | 'thursday'
        | 'friday'
        | 'saturday'
        | 'sunday'
        | 'never'
      enabled: boolean
      time: string
      updates: {
        deadline?: string
        description?: string
        documentation_link?: string
        impact?: string
        impact_portable_text?: string
        start_after?: string
        start_at?: string
      }[]
    }
    metadata?: { [key: string]: unknown }
    node_count?: number
    node_cpu_count?: number
    node_memory_mb?: number
    node_states?: {
      availability_zone: string
      name: string
      progress_updates?: {
        completed: boolean
        current?: number
        max?: number
        min?: number
        phase: 'prepare' | 'basebackup' | 'basebackup_prepare' | 'stream' | 'finalize'
        position?: {
          backup_incremental: boolean
          backup_name: string
          chain_index: number
          chain_total: number
        }
        unit?: 'binlogs' | 'bytes_compressed' | 'bytes_uncompressed' | 'prepare_percent' | 'wal_lsn'
      }[]
      role?: 'master' | 'standby' | 'standby-leader' | 'read-replica'
      roles?: string
      shard?: { name?: string; position?: number }
      state: 'leaving' | 'running' | 'setting_up_vm' | 'syncing_data' | 'timing_out' | 'unknown'
    }[]
    plan: string
    project_vpc_id: string
    schema_registry_acl?: {
      id?: string
      permission: 'schema_registry_read' | 'schema_registry_write'
      resource: string
      username: string
    }[]
    server_group?: { enabled?: boolean; type?: string }
    service_integrations: {
      active: boolean
      description: string
      dest_endpoint?: string
      dest_endpoint_id?: string
      dest_project: string
      dest_service?: string
      dest_service_type: string
      enabled: boolean
      integration_status?: {
        state: {
          errors: string[]
          likely_error_cause?: 'null' | 'destination' | 'integration' | 'source' | 'unknown'
          nodes: { [key: string]: unknown }
          status: 'failed' | 'inactive' | 'running' | 'starting' | 'unknown'
        }
        status_user_desc: string
      }
      integration_type: string
      service_integration_id: string
      source_endpoint?: string
      source_endpoint_id?: string
      source_project: string
      source_service: string
      source_service_type: string
      user_config?: { [key: string]: unknown }
    }[]
    service_name: string
    service_notifications?: {
      level: 'notice' | 'warning'
      message: string
      metadata: {
        end_of_life_help_article_url?: string
        end_of_life_policy_url?: string
        expiring_cert_not_valid_after_time?: string
        service_end_of_life_time?: string
        upgrade_to_service_type?: string
        upgrade_to_version?: string
        usernames?: string[]
      }
      type: 'service_end_of_life' | 'service_powered_off_removal' | 'service_user_cert_expiring'
    }[]
    service_type: string
    service_type_description?: string
    service_uri: string
    service_uri_params?: { [key: string]: unknown }
    state: 'POWEROFF' | 'REBALANCING' | 'REBUILDING' | 'RUNNING'
    tags?: { [key: string]: unknown }
    tech_emails?: { email: string }[]
    termination_protection: boolean
    topics?: {
      cleanup_policy: string
      min_insync_replicas: number
      partitions: number
      replication: number
      retention_bytes: number
      retention_hours: number
      state?: 'ACTIVE' | 'CONFIGURING' | 'DELETING'
      topic_name: string
    }[]
    update_time: string
    user_config: { [key: string]: unknown }
    users?: {
      access_cert?: string
      access_cert_not_valid_after_time?: string
      access_control?: {
        pg_allow_replication?: boolean
        redis_acl_categories?: string[]
        redis_acl_channels?: string[]
        redis_acl_commands?: string[]
        redis_acl_keys?: string[]
        valkey_acl_categories?: string[]
        valkey_acl_channels?: string[]
        valkey_acl_commands?: string[]
        valkey_acl_databases?: string[]
        valkey_acl_keys?: string[]
      }
      access_key?: string
      authentication?: 'null' | 'caching_sha2_password' | 'mysql_native_password'
      expiring_cert_not_valid_after_time?: string
      password: string
      password_encryption_type?: 'scram-sha-256' | 'md5' | 'unknown'
      password_updated_time?: string
      type: string
      username: string
    }[]
  }
}
type ServiceEnableWritesResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message: string
  until?: string
}
type ServiceGetMigrationStatusResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  migration: {
    error?: string
    master_last_io_seconds_ago?: number
    master_link_status?: 'up' | 'down'
    method: '' | 'dump' | 'mysqldump' | 'pg_dump' | 'replication' | 'scan'
    status: 'done' | 'failed' | 'running' | 'syncing' | 'waiting'
  }
  migration_detail?: {
    dbname: string
    dump_tool?: 'mysqldump' | 'mydumper'
    error?: string
    method: '' | 'dump' | 'mysqldump' | 'pg_dump' | 'replication' | 'scan'
    status: 'done' | 'failed' | 'running' | 'syncing' | 'waiting'
  }[]
}
type ServiceMaintenanceStartResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceMetricsFetchRequestBody = {
  kafka_topic_name?: string
  period?: 'hour' | 'day' | 'week' | 'month' | 'year'
}
type ServiceMetricsFetchResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  metrics: { [key: string]: unknown }
}
type ServicePrivatelinkAWSConnectionListResponse = {
  connections: {
    dns_name: string
    privatelink_connection_id?: string
    state: 'pending-user-approval' | 'user-approved' | 'connected' | 'active'
    vpc_endpoint_id: string
  }[]
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServicePrivatelinkAWSCreateRequestBody = { principals: string[]; supported_regions?: string[] }
type ServicePrivatelinkAWSCreateResponse = {
  aws_service_id?: string
  aws_service_name?: string
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  principals: string[]
  state: 'creating' | 'active' | 'deleting'
  supported_regions?: string[]
}
type ServicePrivatelinkAWSDeleteResponse = {
  aws_service_id?: string
  aws_service_name?: string
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  principals: string[]
  state: 'creating' | 'active' | 'deleting'
  supported_regions?: string[]
}
type ServicePrivatelinkAWSGetResponse = {
  aws_service_id?: string
  aws_service_name?: string
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  principals: string[]
  state: 'creating' | 'active' | 'deleting'
  supported_regions?: string[]
}
type ServicePrivatelinkAWSUpdateRequestBody = {
  principals?: string[]
  supported_regions?: string[]
}
type ServicePrivatelinkAWSUpdateResponse = {
  aws_service_id?: string
  aws_service_name?: string
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  principals: string[]
  state: 'creating' | 'active' | 'deleting'
  supported_regions?: string[]
}
type ServicePrivatelinkAzureConnectionApprovalResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  private_endpoint_id: string
  privatelink_connection_id: string
  state: 'pending-user-approval' | 'user-approved' | 'connected' | 'active'
  user_ip_address: string
}
type ServicePrivatelinkAzureConnectionListResponse = {
  connections: {
    private_endpoint_id: string
    privatelink_connection_id: string
    state: 'pending-user-approval' | 'user-approved' | 'connected' | 'active'
    user_ip_address: string
  }[]
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServicePrivatelinkAzureConnectionUpdateRequestBody = { user_ip_address: string }
type ServicePrivatelinkAzureConnectionUpdateResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  private_endpoint_id: string
  privatelink_connection_id: string
  state: 'pending-user-approval' | 'user-approved' | 'connected' | 'active'
  user_ip_address: string
}
type ServicePrivatelinkAzureCreateRequestBody = { user_subscription_ids: string[] }
type ServicePrivatelinkAzureCreateResponse = {
  azure_service_alias?: string
  azure_service_id?: string
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  state: 'creating' | 'active' | 'deleting'
  user_subscription_ids: string[]
}
type ServicePrivatelinkAzureDeleteResponse = {
  azure_service_alias?: string
  azure_service_id?: string
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  state: 'creating' | 'active' | 'deleting'
  user_subscription_ids: string[]
}
type ServicePrivatelinkAzureGetResponse = {
  azure_service_alias?: string
  azure_service_id?: string
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  state: 'creating' | 'active' | 'deleting'
  user_subscription_ids: string[]
}
type ServicePrivatelinkAzureUpdateRequestBody = { user_subscription_ids: string[] }
type ServicePrivatelinkAzureUpdateResponse = {
  azure_service_alias?: string
  azure_service_id?: string
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  state: 'creating' | 'active' | 'deleting'
  user_subscription_ids: string[]
}
type ServicePrivatelinkAzureRefreshResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServicePrivatelinkGoogleConnectionCreateRequestBody = { user_ip_address: string }
type ServicePrivatelinkGoogleConnectionCreateResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  privatelink_connection_id: string
  psc_connection_id: string
  state: 'pending-user-approval' | 'user-approved' | 'connected' | 'active'
  user_ip_address: string
}
type ServicePrivatelinkGoogleConnectionListResponse = {
  connections: {
    privatelink_connection_id: string
    psc_connection_id: string
    state: 'pending-user-approval' | 'user-approved' | 'connected' | 'active'
    user_ip_address: string
  }[]
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServicePrivatelinkGoogleCreateResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  google_service_attachment: string
  message?: string
  state: 'creating' | 'active' | 'deleting'
}
type ServicePrivatelinkGoogleDeleteResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  google_service_attachment: string
  message?: string
  state: 'creating' | 'active' | 'deleting'
}
type ServicePrivatelinkGoogleGetResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  google_service_attachment: string
  message?: string
  state: 'creating' | 'active' | 'deleting'
}
type ServicePrivatelinkGoogleRefreshResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceQueryActivityRequestBody = { limit?: number; offset?: number; order_by?: string }
type ServiceQueryActivityResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  queries: {
    active_channel_subscriptions?: number
    active_database?: string
    active_pattern_matching_channel_subscriptions?: number
    application_name?: string
    backend_start?: string
    backend_type?: string
    backend_xid?: number
    backend_xmin?: number
    client_addr?: string
    client_hostname?: string
    client_port?: number
    connection_age_seconds?: number
    connection_idle_seconds?: number
    datid?: number
    datname?: string
    flags?: string[]
    flags_raw?: string
    id?: string
    leader_pid?: number
    multi_exec_commands?: number
    name?: string
    output_buffer?: number
    output_buffer_memory?: number
    output_list_length?: number
    pid?: number
    query?: string
    query_buffer?: number
    query_buffer_free?: number
    query_duration?: number
    query_id?: number
    query_start?: string
    state?: string
    state_change?: string
    usename?: string
    usesysid?: number
    wait_event?: string
    wait_event_type?: string
    waiting?: boolean
    xact_start?: string
  }[]
}
type ServiceQueryStatisticsResetResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  queries: { [key: string]: unknown }[]
}
type ServiceServiceTypeUpdateRequestBody = { service_type: string }
type ServiceServiceTypeUpdateResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  service: {
    acl?: {
      id?: string
      permission: 'admin' | 'read' | 'readwrite' | 'write'
      topic: string
      username: string
    }[]
    backups?: {
      additional_regions?: {
        cloud: string
        pause_reason?: string
        paused?: boolean
        region?: string
      }[]
      backup_name: string
      backup_time: string
      data_size: number
      incremental?: boolean
      storage_location?: string
      tiered_storage_data_size?: number
    }[]
    cloud_description?: string
    cloud_name: string
    cmk_id?: string
    components?: {
      az?: string
      component: string
      host: string
      kafka_authentication_method?: 'certificate' | 'sasl'
      kafka_ssl_ca?: 'project_ca' | 'letsencrypt'
      node_position?: number
      path?: string
      port: number
      privatelink_connection_id?: string
      route: 'dynamic' | 'public' | 'private' | 'privatelink'
      security_redirect_uris?: string[]
      shard_position?: number
      ssl?: boolean
      usage: 'disaster_recovery' | 'primary' | 'replica' | 'ha_replica' | 'shard' | 'node'
    }[]
    connection_info?: { [key: string]: unknown }
    connection_pools?: {
      connection_uri: string
      database: string
      pool_mode: 'session' | 'transaction' | 'statement'
      pool_name: string
      pool_size: number
      username?: string
    }[]
    create_time: string
    databases?: string[]
    disk_space_mb?: number
    features?: { [key: string]: unknown }
    first_use_time?: string
    group_list: string[]
    is_cluster_plan?: boolean
    kafka_acl?: {
      host: string
      id: string
      operation:
        | 'All'
        | 'Alter'
        | 'AlterConfigs'
        | 'ClusterAction'
        | 'Create'
        | 'CreateTokens'
        | 'Delete'
        | 'Describe'
        | 'DescribeConfigs'
        | 'DescribeTokens'
        | 'IdempotentWrite'
        | 'Read'
        | 'Write'
      pattern_type: 'LITERAL' | 'PREFIXED'
      permission_type: 'ALLOW' | 'DENY'
      principal: string
      resource_name: string
      resource_type: 'Cluster' | 'DelegationToken' | 'Group' | 'Topic' | 'TransactionalId' | 'User'
    }[]
    maintenance?: {
      controlled_switchover?: {
        completed_at?: string
        enabled: boolean
        scheduled_start_time: string
        state: 'INACTIVE' | 'PENDING' | 'SCHEDULED' | 'RUNNING' | 'COMPLETED' | 'COMPLETED_EARLY'
        termination_reason?: string
      }
      dow:
        | 'monday'
        | 'tuesday'
        | 'wednesday'
        | 'thursday'
        | 'friday'
        | 'saturday'
        | 'sunday'
        | 'never'
      enabled: boolean
      time: string
      updates: {
        deadline?: string
        description?: string
        documentation_link?: string
        impact?: string
        impact_portable_text?: string
        start_after?: string
        start_at?: string
      }[]
    }
    metadata?: { [key: string]: unknown }
    node_count?: number
    node_cpu_count?: number
    node_memory_mb?: number
    node_states?: {
      availability_zone: string
      name: string
      progress_updates?: {
        completed: boolean
        current?: number
        max?: number
        min?: number
        phase: 'prepare' | 'basebackup' | 'basebackup_prepare' | 'stream' | 'finalize'
        position?: {
          backup_incremental: boolean
          backup_name: string
          chain_index: number
          chain_total: number
        }
        unit?: 'binlogs' | 'bytes_compressed' | 'bytes_uncompressed' | 'prepare_percent' | 'wal_lsn'
      }[]
      role?: 'master' | 'standby' | 'standby-leader' | 'read-replica'
      roles?: string
      shard?: { name?: string; position?: number }
      state: 'leaving' | 'running' | 'setting_up_vm' | 'syncing_data' | 'timing_out' | 'unknown'
    }[]
    plan: string
    project_vpc_id: string
    schema_registry_acl?: {
      id?: string
      permission: 'schema_registry_read' | 'schema_registry_write'
      resource: string
      username: string
    }[]
    server_group?: { enabled?: boolean; type?: string }
    service_integrations: {
      active: boolean
      description: string
      dest_endpoint?: string
      dest_endpoint_id?: string
      dest_project: string
      dest_service?: string
      dest_service_type: string
      enabled: boolean
      integration_status?: {
        state: {
          errors: string[]
          likely_error_cause?: 'null' | 'destination' | 'integration' | 'source' | 'unknown'
          nodes: { [key: string]: unknown }
          status: 'failed' | 'inactive' | 'running' | 'starting' | 'unknown'
        }
        status_user_desc: string
      }
      integration_type: string
      service_integration_id: string
      source_endpoint?: string
      source_endpoint_id?: string
      source_project: string
      source_service: string
      source_service_type: string
      user_config?: { [key: string]: unknown }
    }[]
    service_name: string
    service_notifications?: {
      level: 'notice' | 'warning'
      message: string
      metadata: {
        end_of_life_help_article_url?: string
        end_of_life_policy_url?: string
        expiring_cert_not_valid_after_time?: string
        service_end_of_life_time?: string
        upgrade_to_service_type?: string
        upgrade_to_version?: string
        usernames?: string[]
      }
      type: 'service_end_of_life' | 'service_powered_off_removal' | 'service_user_cert_expiring'
    }[]
    service_type: string
    service_type_description?: string
    service_uri: string
    service_uri_params?: { [key: string]: unknown }
    state: 'POWEROFF' | 'REBALANCING' | 'REBUILDING' | 'RUNNING'
    tags?: { [key: string]: unknown }
    tech_emails?: { email: string }[]
    termination_protection: boolean
    topics?: {
      cleanup_policy: string
      min_insync_replicas: number
      partitions: number
      replication: number
      retention_bytes: number
      retention_hours: number
      state?: 'ACTIVE' | 'CONFIGURING' | 'DELETING'
      topic_name: string
    }[]
    update_time: string
    user_config: { [key: string]: unknown }
    users?: {
      access_cert?: string
      access_cert_not_valid_after_time?: string
      access_control?: {
        pg_allow_replication?: boolean
        redis_acl_categories?: string[]
        redis_acl_channels?: string[]
        redis_acl_commands?: string[]
        redis_acl_keys?: string[]
        valkey_acl_categories?: string[]
        valkey_acl_channels?: string[]
        valkey_acl_commands?: string[]
        valkey_acl_databases?: string[]
        valkey_acl_keys?: string[]
      }
      access_key?: string
      authentication?: 'null' | 'caching_sha2_password' | 'mysql_native_password'
      expiring_cert_not_valid_after_time?: string
      password: string
      password_encryption_type?: 'scram-sha-256' | 'md5' | 'unknown'
      password_updated_time?: string
      type: string
      username: string
    }[]
  }
}
type ServiceTaskCreateRequestBody = {
  create_user_backup?: { backup_name: string }
  dataset_import?: { dataset_name: 'pagila' }
  migration_check?: {
    ignore_dbs?: string
    ignore_roles?: string
    method?: 'dump' | 'replication'
    source_project_name?: string
    source_service_name?: string
    source_service_uri?: string
  }
  target_version?: string
  task_type: 'upgrade_check' | 'migration_check' | 'dataset_import' | 'create_user_backup'
  upgrade_check?: { async?: boolean; target_version: string }
}
type ServiceTaskCreateResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  task: {
    create_time: string
    result: string
    result_codes?: { code: string; dbname?: string }[]
    success: boolean
    task_id: string
    task_type: string
  }
}
type ServiceTaskGetResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  task: {
    create_time: string
    result: string
    result_codes?: { code: string; dbname?: string }[]
    success: boolean
    task_id: string
    task_type: string
  }
}
type ServiceUserCreateRequestBody = {
  access_control?: {
    pg_allow_replication?: boolean
    redis_acl_categories?: string[]
    redis_acl_channels?: string[]
    redis_acl_commands?: string[]
    redis_acl_keys?: string[]
    valkey_acl_categories?: string[]
    valkey_acl_channels?: string[]
    valkey_acl_commands?: string[]
    valkey_acl_databases?: string[]
    valkey_acl_keys?: string[]
  }
  authentication?: 'null' | 'caching_sha2_password' | 'mysql_native_password'
  mysql_grants?: string[]
  username: string
}
type ServiceUserCreateResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  user: {
    access_cert?: string
    access_cert_not_valid_after_time?: string
    access_control?: {
      pg_allow_replication?: boolean
      redis_acl_categories?: string[]
      redis_acl_channels?: string[]
      redis_acl_commands?: string[]
      redis_acl_keys?: string[]
      valkey_acl_categories?: string[]
      valkey_acl_channels?: string[]
      valkey_acl_commands?: string[]
      valkey_acl_databases?: string[]
      valkey_acl_keys?: string[]
    }
    access_key?: string
    authentication?: 'null' | 'caching_sha2_password' | 'mysql_native_password'
    expiring_cert_not_valid_after_time?: string
    password: string
    password_encryption_type?: 'scram-sha-256' | 'md5' | 'unknown'
    password_updated_time?: string
    type: string
    username: string
  }
}
type ServiceUserCredentialsModifyRequestBody = {
  access_control?: {
    pg_allow_replication?: boolean
    redis_acl_categories?: string[]
    redis_acl_channels?: string[]
    redis_acl_commands?: string[]
    redis_acl_keys?: string[]
    valkey_acl_categories?: string[]
    valkey_acl_channels?: string[]
    valkey_acl_commands?: string[]
    valkey_acl_databases?: string[]
    valkey_acl_keys?: string[]
  }
  authentication?: 'null' | 'caching_sha2_password' | 'mysql_native_password'
  new_password?: string
  operation: 'acknowledge-renewal' | 'reset-credentials' | 'set-access-control'
}
type ServiceUserCredentialsModifyResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  service: {
    acl?: {
      id?: string
      permission: 'admin' | 'read' | 'readwrite' | 'write'
      topic: string
      username: string
    }[]
    backups?: {
      additional_regions?: {
        cloud: string
        pause_reason?: string
        paused?: boolean
        region?: string
      }[]
      backup_name: string
      backup_time: string
      data_size: number
      incremental?: boolean
      storage_location?: string
      tiered_storage_data_size?: number
    }[]
    cloud_description?: string
    cloud_name: string
    cmk_id?: string
    components?: {
      az?: string
      component: string
      host: string
      kafka_authentication_method?: 'certificate' | 'sasl'
      kafka_ssl_ca?: 'project_ca' | 'letsencrypt'
      node_position?: number
      path?: string
      port: number
      privatelink_connection_id?: string
      route: 'dynamic' | 'public' | 'private' | 'privatelink'
      security_redirect_uris?: string[]
      shard_position?: number
      ssl?: boolean
      usage: 'disaster_recovery' | 'primary' | 'replica' | 'ha_replica' | 'shard' | 'node'
    }[]
    connection_info?: { [key: string]: unknown }
    connection_pools?: {
      connection_uri: string
      database: string
      pool_mode: 'session' | 'transaction' | 'statement'
      pool_name: string
      pool_size: number
      username?: string
    }[]
    create_time: string
    databases?: string[]
    disk_space_mb?: number
    features?: { [key: string]: unknown }
    first_use_time?: string
    group_list: string[]
    is_cluster_plan?: boolean
    kafka_acl?: {
      host: string
      id: string
      operation:
        | 'All'
        | 'Alter'
        | 'AlterConfigs'
        | 'ClusterAction'
        | 'Create'
        | 'CreateTokens'
        | 'Delete'
        | 'Describe'
        | 'DescribeConfigs'
        | 'DescribeTokens'
        | 'IdempotentWrite'
        | 'Read'
        | 'Write'
      pattern_type: 'LITERAL' | 'PREFIXED'
      permission_type: 'ALLOW' | 'DENY'
      principal: string
      resource_name: string
      resource_type: 'Cluster' | 'DelegationToken' | 'Group' | 'Topic' | 'TransactionalId' | 'User'
    }[]
    maintenance?: {
      controlled_switchover?: {
        completed_at?: string
        enabled: boolean
        scheduled_start_time: string
        state: 'INACTIVE' | 'PENDING' | 'SCHEDULED' | 'RUNNING' | 'COMPLETED' | 'COMPLETED_EARLY'
        termination_reason?: string
      }
      dow:
        | 'monday'
        | 'tuesday'
        | 'wednesday'
        | 'thursday'
        | 'friday'
        | 'saturday'
        | 'sunday'
        | 'never'
      enabled: boolean
      time: string
      updates: {
        deadline?: string
        description?: string
        documentation_link?: string
        impact?: string
        impact_portable_text?: string
        start_after?: string
        start_at?: string
      }[]
    }
    metadata?: { [key: string]: unknown }
    node_count?: number
    node_cpu_count?: number
    node_memory_mb?: number
    node_states?: {
      availability_zone: string
      name: string
      progress_updates?: {
        completed: boolean
        current?: number
        max?: number
        min?: number
        phase: 'prepare' | 'basebackup' | 'basebackup_prepare' | 'stream' | 'finalize'
        position?: {
          backup_incremental: boolean
          backup_name: string
          chain_index: number
          chain_total: number
        }
        unit?: 'binlogs' | 'bytes_compressed' | 'bytes_uncompressed' | 'prepare_percent' | 'wal_lsn'
      }[]
      role?: 'master' | 'standby' | 'standby-leader' | 'read-replica'
      roles?: string
      shard?: { name?: string; position?: number }
      state: 'leaving' | 'running' | 'setting_up_vm' | 'syncing_data' | 'timing_out' | 'unknown'
    }[]
    plan: string
    project_vpc_id: string
    schema_registry_acl?: {
      id?: string
      permission: 'schema_registry_read' | 'schema_registry_write'
      resource: string
      username: string
    }[]
    server_group?: { enabled?: boolean; type?: string }
    service_integrations: {
      active: boolean
      description: string
      dest_endpoint?: string
      dest_endpoint_id?: string
      dest_project: string
      dest_service?: string
      dest_service_type: string
      enabled: boolean
      integration_status?: {
        state: {
          errors: string[]
          likely_error_cause?: 'null' | 'destination' | 'integration' | 'source' | 'unknown'
          nodes: { [key: string]: unknown }
          status: 'failed' | 'inactive' | 'running' | 'starting' | 'unknown'
        }
        status_user_desc: string
      }
      integration_type: string
      service_integration_id: string
      source_endpoint?: string
      source_endpoint_id?: string
      source_project: string
      source_service: string
      source_service_type: string
      user_config?: { [key: string]: unknown }
    }[]
    service_name: string
    service_notifications?: {
      level: 'notice' | 'warning'
      message: string
      metadata: {
        end_of_life_help_article_url?: string
        end_of_life_policy_url?: string
        expiring_cert_not_valid_after_time?: string
        service_end_of_life_time?: string
        upgrade_to_service_type?: string
        upgrade_to_version?: string
        usernames?: string[]
      }
      type: 'service_end_of_life' | 'service_powered_off_removal' | 'service_user_cert_expiring'
    }[]
    service_type: string
    service_type_description?: string
    service_uri: string
    service_uri_params?: { [key: string]: unknown }
    state: 'POWEROFF' | 'REBALANCING' | 'REBUILDING' | 'RUNNING'
    tags?: { [key: string]: unknown }
    tech_emails?: { email: string }[]
    termination_protection: boolean
    topics?: {
      cleanup_policy: string
      min_insync_replicas: number
      partitions: number
      replication: number
      retention_bytes: number
      retention_hours: number
      state?: 'ACTIVE' | 'CONFIGURING' | 'DELETING'
      topic_name: string
    }[]
    update_time: string
    user_config: { [key: string]: unknown }
    users?: {
      access_cert?: string
      access_cert_not_valid_after_time?: string
      access_control?: {
        pg_allow_replication?: boolean
        redis_acl_categories?: string[]
        redis_acl_channels?: string[]
        redis_acl_commands?: string[]
        redis_acl_keys?: string[]
        valkey_acl_categories?: string[]
        valkey_acl_channels?: string[]
        valkey_acl_commands?: string[]
        valkey_acl_databases?: string[]
        valkey_acl_keys?: string[]
      }
      access_key?: string
      authentication?: 'null' | 'caching_sha2_password' | 'mysql_native_password'
      expiring_cert_not_valid_after_time?: string
      password: string
      password_encryption_type?: 'scram-sha-256' | 'md5' | 'unknown'
      password_updated_time?: string
      type: string
      username: string
    }[]
  }
}
type ServiceUserDeleteResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceUserGetResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  user: {
    access_cert?: string
    access_cert_not_valid_after_time?: string
    access_control?: {
      pg_allow_replication?: boolean
      redis_acl_categories?: string[]
      redis_acl_channels?: string[]
      redis_acl_commands?: string[]
      redis_acl_keys?: string[]
      valkey_acl_categories?: string[]
      valkey_acl_channels?: string[]
      valkey_acl_commands?: string[]
      valkey_acl_databases?: string[]
      valkey_acl_keys?: string[]
    }
    access_key?: string
    authentication?: 'null' | 'caching_sha2_password' | 'mysql_native_password'
    expiring_cert_not_valid_after_time?: string
    password: string
    password_encryption_type?: 'scram-sha-256' | 'md5' | 'unknown'
    password_updated_time?: string
    type: string
    username: string
  }
}
type ServiceUserCredentialsResetResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  service: {
    acl?: {
      id?: string
      permission: 'admin' | 'read' | 'readwrite' | 'write'
      topic: string
      username: string
    }[]
    backups?: {
      additional_regions?: {
        cloud: string
        pause_reason?: string
        paused?: boolean
        region?: string
      }[]
      backup_name: string
      backup_time: string
      data_size: number
      incremental?: boolean
      storage_location?: string
      tiered_storage_data_size?: number
    }[]
    cloud_description?: string
    cloud_name: string
    cmk_id?: string
    components?: {
      az?: string
      component: string
      host: string
      kafka_authentication_method?: 'certificate' | 'sasl'
      kafka_ssl_ca?: 'project_ca' | 'letsencrypt'
      node_position?: number
      path?: string
      port: number
      privatelink_connection_id?: string
      route: 'dynamic' | 'public' | 'private' | 'privatelink'
      security_redirect_uris?: string[]
      shard_position?: number
      ssl?: boolean
      usage: 'disaster_recovery' | 'primary' | 'replica' | 'ha_replica' | 'shard' | 'node'
    }[]
    connection_info?: { [key: string]: unknown }
    connection_pools?: {
      connection_uri: string
      database: string
      pool_mode: 'session' | 'transaction' | 'statement'
      pool_name: string
      pool_size: number
      username?: string
    }[]
    create_time: string
    databases?: string[]
    disk_space_mb?: number
    features?: { [key: string]: unknown }
    first_use_time?: string
    group_list: string[]
    is_cluster_plan?: boolean
    kafka_acl?: {
      host: string
      id: string
      operation:
        | 'All'
        | 'Alter'
        | 'AlterConfigs'
        | 'ClusterAction'
        | 'Create'
        | 'CreateTokens'
        | 'Delete'
        | 'Describe'
        | 'DescribeConfigs'
        | 'DescribeTokens'
        | 'IdempotentWrite'
        | 'Read'
        | 'Write'
      pattern_type: 'LITERAL' | 'PREFIXED'
      permission_type: 'ALLOW' | 'DENY'
      principal: string
      resource_name: string
      resource_type: 'Cluster' | 'DelegationToken' | 'Group' | 'Topic' | 'TransactionalId' | 'User'
    }[]
    maintenance?: {
      controlled_switchover?: {
        completed_at?: string
        enabled: boolean
        scheduled_start_time: string
        state: 'INACTIVE' | 'PENDING' | 'SCHEDULED' | 'RUNNING' | 'COMPLETED' | 'COMPLETED_EARLY'
        termination_reason?: string
      }
      dow:
        | 'monday'
        | 'tuesday'
        | 'wednesday'
        | 'thursday'
        | 'friday'
        | 'saturday'
        | 'sunday'
        | 'never'
      enabled: boolean
      time: string
      updates: {
        deadline?: string
        description?: string
        documentation_link?: string
        impact?: string
        impact_portable_text?: string
        start_after?: string
        start_at?: string
      }[]
    }
    metadata?: { [key: string]: unknown }
    node_count?: number
    node_cpu_count?: number
    node_memory_mb?: number
    node_states?: {
      availability_zone: string
      name: string
      progress_updates?: {
        completed: boolean
        current?: number
        max?: number
        min?: number
        phase: 'prepare' | 'basebackup' | 'basebackup_prepare' | 'stream' | 'finalize'
        position?: {
          backup_incremental: boolean
          backup_name: string
          chain_index: number
          chain_total: number
        }
        unit?: 'binlogs' | 'bytes_compressed' | 'bytes_uncompressed' | 'prepare_percent' | 'wal_lsn'
      }[]
      role?: 'master' | 'standby' | 'standby-leader' | 'read-replica'
      roles?: string
      shard?: { name?: string; position?: number }
      state: 'leaving' | 'running' | 'setting_up_vm' | 'syncing_data' | 'timing_out' | 'unknown'
    }[]
    plan: string
    project_vpc_id: string
    schema_registry_acl?: {
      id?: string
      permission: 'schema_registry_read' | 'schema_registry_write'
      resource: string
      username: string
    }[]
    server_group?: { enabled?: boolean; type?: string }
    service_integrations: {
      active: boolean
      description: string
      dest_endpoint?: string
      dest_endpoint_id?: string
      dest_project: string
      dest_service?: string
      dest_service_type: string
      enabled: boolean
      integration_status?: {
        state: {
          errors: string[]
          likely_error_cause?: 'null' | 'destination' | 'integration' | 'source' | 'unknown'
          nodes: { [key: string]: unknown }
          status: 'failed' | 'inactive' | 'running' | 'starting' | 'unknown'
        }
        status_user_desc: string
      }
      integration_type: string
      service_integration_id: string
      source_endpoint?: string
      source_endpoint_id?: string
      source_project: string
      source_service: string
      source_service_type: string
      user_config?: { [key: string]: unknown }
    }[]
    service_name: string
    service_notifications?: {
      level: 'notice' | 'warning'
      message: string
      metadata: {
        end_of_life_help_article_url?: string
        end_of_life_policy_url?: string
        expiring_cert_not_valid_after_time?: string
        service_end_of_life_time?: string
        upgrade_to_service_type?: string
        upgrade_to_version?: string
        usernames?: string[]
      }
      type: 'service_end_of_life' | 'service_powered_off_removal' | 'service_user_cert_expiring'
    }[]
    service_type: string
    service_type_description?: string
    service_uri: string
    service_uri_params?: { [key: string]: unknown }
    state: 'POWEROFF' | 'REBALANCING' | 'REBUILDING' | 'RUNNING'
    tags?: { [key: string]: unknown }
    tech_emails?: { email: string }[]
    termination_protection: boolean
    topics?: {
      cleanup_policy: string
      min_insync_replicas: number
      partitions: number
      replication: number
      retention_bytes: number
      retention_hours: number
      state?: 'ACTIVE' | 'CONFIGURING' | 'DELETING'
      topic_name: string
    }[]
    update_time: string
    user_config: { [key: string]: unknown }
    users?: {
      access_cert?: string
      access_cert_not_valid_after_time?: string
      access_control?: {
        pg_allow_replication?: boolean
        redis_acl_categories?: string[]
        redis_acl_channels?: string[]
        redis_acl_commands?: string[]
        redis_acl_keys?: string[]
        valkey_acl_categories?: string[]
        valkey_acl_channels?: string[]
        valkey_acl_commands?: string[]
        valkey_acl_databases?: string[]
        valkey_acl_keys?: string[]
      }
      access_key?: string
      authentication?: 'null' | 'caching_sha2_password' | 'mysql_native_password'
      expiring_cert_not_valid_after_time?: string
      password: string
      password_encryption_type?: 'scram-sha-256' | 'md5' | 'unknown'
      password_updated_time?: string
      type: string
      username: string
    }[]
  }
}
type ServiceIntegrationCreateRequestBody = {
  dest_endpoint_id?: string
  dest_project?: string
  dest_service?: string
  integration_type:
    | 'alert_triage_kafka'
    | 'alertmanager'
    | 'application_service_credential'
    | 'autoscaler'
    | 'autoscaler_service'
    | 'caching'
    | 'clickhouse_credentials'
    | 'clickhouse_kafka'
    | 'clickhouse_postgresql'
    | 'context_catalog_postgresql'
    | 'dashboard'
    | 'datadog'
    | 'datahub_metadata_ingestion'
    | 'datasource'
    | 'disaster_recovery'
    | 'external_aws_cloudwatch_logs'
    | 'external_aws_cloudwatch_metrics'
    | 'external_elasticsearch_logs'
    | 'external_google_cloud_logging'
    | 'external_opensearch_logs'
    | 'flink'
    | 'flink_external_bigquery'
    | 'flink_external_kafka'
    | 'flink_external_postgresql'
    | 'internal_connectivity'
    | 'jolokia'
    | 'kafka_connect'
    | 'kafka_connect_postgresql'
    | 'kafka_inkless_postgresql'
    | 'kafka_logs'
    | 'kafka_mirrormaker'
    | 'logs'
    | 'metrics'
    | 'opensearch_cross_cluster_replication'
    | 'opensearch_cross_cluster_search'
    | 'opentelemetry'
    | 'pg_for_analytics_credentials'
    | 'postgresql_clickhouse_cdc'
    | 'prometheus'
    | 'read_replica'
    | 'rsyslog'
    | 'schema_registry_proxy'
    | 'service_composition'
    | 'stresstester'
    | 'thanos_distributed_query'
    | 'thanos_migrate'
    | 'thanos_object_storage'
    | 'thanoscompactor'
    | 'thanosquery'
    | 'thanosruler'
    | 'thanosstore'
    | 'vector'
    | 'vmalert'
  source_endpoint_id?: string
  source_project?: string
  source_service?: string
  user_config?: { [key: string]: unknown }
}
type ServiceIntegrationCreateResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  service_integration: {
    active: boolean
    description: string
    dest_endpoint?: string
    dest_endpoint_id?: string
    dest_project: string
    dest_service?: string
    dest_service_type: string
    enabled: boolean
    integration_status?: {
      state: {
        errors: string[]
        likely_error_cause?: 'null' | 'destination' | 'integration' | 'source' | 'unknown'
        nodes: { [key: string]: unknown }
        status: 'failed' | 'inactive' | 'running' | 'starting' | 'unknown'
      }
      status_user_desc: string
    }
    integration_type: string
    service_integration_id: string
    source_endpoint?: string
    source_endpoint_id?: string
    source_project: string
    source_service: string
    source_service_type: string
    user_config?: { [key: string]: unknown }
  }
}
type ServiceIntegrationDeleteResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceIntegrationGetResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  service_integration: {
    active: boolean
    description: string
    dest_endpoint?: string
    dest_endpoint_id?: string
    dest_project: string
    dest_service?: string
    dest_service_type: string
    enabled: boolean
    integration_status?: {
      state: {
        errors: string[]
        likely_error_cause?: 'null' | 'destination' | 'integration' | 'source' | 'unknown'
        nodes: { [key: string]: unknown }
        status: 'failed' | 'inactive' | 'running' | 'starting' | 'unknown'
      }
      status_user_desc: string
    }
    integration_type: string
    service_integration_id: string
    source_endpoint?: string
    source_endpoint_id?: string
    source_project: string
    source_service: string
    source_service_type: string
    user_config?: { [key: string]: unknown }
  }
}
type ServiceIntegrationUpdateRequestBody = { user_config: { [key: string]: unknown } }
type ServiceIntegrationUpdateResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  service_integration: {
    active: boolean
    description: string
    dest_endpoint?: string
    dest_endpoint_id?: string
    dest_project: string
    dest_service?: string
    dest_service_type: string
    enabled: boolean
    integration_status?: {
      state: {
        errors: string[]
        likely_error_cause?: 'null' | 'destination' | 'integration' | 'source' | 'unknown'
        nodes: { [key: string]: unknown }
        status: 'failed' | 'inactive' | 'running' | 'starting' | 'unknown'
      }
      status_user_desc: string
    }
    integration_type: string
    service_integration_id: string
    source_endpoint?: string
    source_endpoint_id?: string
    source_project: string
    source_service: string
    source_service_type: string
    user_config?: { [key: string]: unknown }
  }
}
type ServiceIntegrationEndpointCreateRequestBody = {
  endpoint_name: string
  endpoint_type:
    | 'autoscaler'
    | 'autoscaler_service'
    | 'datadog'
    | 'external_aws_cloudwatch_logs'
    | 'external_aws_cloudwatch_metrics'
    | 'external_aws_s3'
    | 'external_azure_blob_storage'
    | 'external_clickhouse'
    | 'external_elasticsearch_logs'
    | 'external_google_cloud_bigquery'
    | 'external_google_cloud_logging'
    | 'external_kafka'
    | 'external_mysql'
    | 'external_object_storage_config'
    | 'external_opensearch_logs'
    | 'external_postgresql'
    | 'external_prometheus'
    | 'external_redis'
    | 'external_schema_registry'
    | 'external_sumologic_logs'
    | 'jolokia'
    | 'opentelemetry'
    | 'prometheus'
    | 'rsyslog'
  user_config: { [key: string]: unknown }
}
type ServiceIntegrationEndpointCreateResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  service_integration_endpoint: {
    endpoint_config: { [key: string]: unknown }
    endpoint_id: string
    endpoint_name: string
    endpoint_type:
      | 'autoscaler'
      | 'autoscaler_service'
      | 'datadog'
      | 'external_aws_cloudwatch_logs'
      | 'external_aws_cloudwatch_metrics'
      | 'external_aws_s3'
      | 'external_azure_blob_storage'
      | 'external_clickhouse'
      | 'external_elasticsearch_logs'
      | 'external_google_cloud_bigquery'
      | 'external_google_cloud_logging'
      | 'external_kafka'
      | 'external_mysql'
      | 'external_object_storage_config'
      | 'external_opensearch_logs'
      | 'external_postgresql'
      | 'external_prometheus'
      | 'external_redis'
      | 'external_schema_registry'
      | 'external_sumologic_logs'
      | 'jolokia'
      | 'opentelemetry'
      | 'prometheus'
      | 'rsyslog'
    user_config: { [key: string]: unknown }
  }
}
type ServiceIntegrationEndpointListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  service_integration_endpoints: {
    endpoint_config: { [key: string]: unknown }
    endpoint_id: string
    endpoint_name: string
    endpoint_type:
      | 'autoscaler'
      | 'autoscaler_service'
      | 'datadog'
      | 'external_aws_cloudwatch_logs'
      | 'external_aws_cloudwatch_metrics'
      | 'external_aws_s3'
      | 'external_azure_blob_storage'
      | 'external_clickhouse'
      | 'external_elasticsearch_logs'
      | 'external_google_cloud_bigquery'
      | 'external_google_cloud_logging'
      | 'external_kafka'
      | 'external_mysql'
      | 'external_object_storage_config'
      | 'external_opensearch_logs'
      | 'external_postgresql'
      | 'external_prometheus'
      | 'external_redis'
      | 'external_schema_registry'
      | 'external_sumologic_logs'
      | 'jolokia'
      | 'opentelemetry'
      | 'prometheus'
      | 'rsyslog'
    user_config: { [key: string]: unknown }
  }[]
}
type ServiceIntegrationEndpointDeleteResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceIntegrationEndpointGetResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  service_integration_endpoint: {
    endpoint_config: { [key: string]: unknown }
    endpoint_id: string
    endpoint_name: string
    endpoint_type:
      | 'autoscaler'
      | 'autoscaler_service'
      | 'datadog'
      | 'external_aws_cloudwatch_logs'
      | 'external_aws_cloudwatch_metrics'
      | 'external_aws_s3'
      | 'external_azure_blob_storage'
      | 'external_clickhouse'
      | 'external_elasticsearch_logs'
      | 'external_google_cloud_bigquery'
      | 'external_google_cloud_logging'
      | 'external_kafka'
      | 'external_mysql'
      | 'external_object_storage_config'
      | 'external_opensearch_logs'
      | 'external_postgresql'
      | 'external_prometheus'
      | 'external_redis'
      | 'external_schema_registry'
      | 'external_sumologic_logs'
      | 'jolokia'
      | 'opentelemetry'
      | 'prometheus'
      | 'rsyslog'
    user_config: { [key: string]: unknown }
  }
}
type ServiceIntegrationEndpointUpdateRequestBody = { user_config: { [key: string]: unknown } }
type ServiceIntegrationEndpointUpdateResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  service_integration_endpoint: {
    endpoint_config: { [key: string]: unknown }
    endpoint_id: string
    endpoint_name: string
    endpoint_type:
      | 'autoscaler'
      | 'autoscaler_service'
      | 'datadog'
      | 'external_aws_cloudwatch_logs'
      | 'external_aws_cloudwatch_metrics'
      | 'external_aws_s3'
      | 'external_azure_blob_storage'
      | 'external_clickhouse'
      | 'external_elasticsearch_logs'
      | 'external_google_cloud_bigquery'
      | 'external_google_cloud_logging'
      | 'external_kafka'
      | 'external_mysql'
      | 'external_object_storage_config'
      | 'external_opensearch_logs'
      | 'external_postgresql'
      | 'external_prometheus'
      | 'external_redis'
      | 'external_schema_registry'
      | 'external_sumologic_logs'
      | 'jolokia'
      | 'opentelemetry'
      | 'prometheus'
      | 'rsyslog'
    user_config: { [key: string]: unknown }
  }
}
type ServiceIntegrationEndpointTypesResponse = {
  endpoint_types: {
    endpoint_type: string
    service_types: string[]
    title: string
    user_config_schema: { [key: string]: unknown }
  }[]
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ServiceIntegrationListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  service_integrations: {
    active: boolean
    description: string
    dest_endpoint?: string
    dest_endpoint_id?: string
    dest_project: string
    dest_service?: string
    dest_service_type: string
    enabled: boolean
    integration_status?: {
      state: {
        errors: string[]
        likely_error_cause?: 'null' | 'destination' | 'integration' | 'source' | 'unknown'
        nodes: { [key: string]: unknown }
        status: 'failed' | 'inactive' | 'running' | 'starting' | 'unknown'
      }
      status_user_desc: string
    }
    integration_type: string
    service_integration_id: string
    source_endpoint?: string
    source_endpoint_id?: string
    source_project: string
    source_service: string
    source_service_type: string
    user_config?: { [key: string]: unknown }
  }[]
}
type ServiceIntegrationTypesResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  integration_types: {
    dest_description: string
    dest_service_type: string
    dest_service_types: string[]
    integration_type: string
    source_description: string
    source_service_types: string[]
    user_config_schema: { [key: string]: unknown }
  }[]
  message?: string
}
type ProjectStaticIPAssociateRequestBody = { service_name: string }
type ProjectStaticIPAssociateResponse = {
  cloud_name: string
  errors?: { message: string; more_info?: string; status: number }[]
  ip_address: string
  message?: string
  service_name: string
  state: 'creating' | 'created' | 'available' | 'assigned' | 'deleting' | 'deleted'
  static_ip_address_id: string
  termination_protection: boolean
}
type ProjectStaticIPDissociateResponse = {
  cloud_name: string
  errors?: { message: string; more_info?: string; status: number }[]
  ip_address: string
  message?: string
  service_name: string
  state: 'creating' | 'created' | 'available' | 'assigned' | 'deleting' | 'deleted'
  static_ip_address_id: string
  termination_protection: boolean
}
type ProjectStaticIPAvailabilityListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  static_ip_address_availability: { cloud_name: string; price_usd: string }[]
}
type ProjectStaticIPPatchRequestBody = { termination_protection?: boolean }
type ProjectStaticIPPatchResponse = {
  cloud_name: string
  errors?: { message: string; more_info?: string; status: number }[]
  ip_address: string
  message?: string
  service_name: string
  state: 'creating' | 'created' | 'available' | 'assigned' | 'deleting' | 'deleted'
  static_ip_address_id: string
  termination_protection: boolean
}
type StaticIPDeleteResponse = {
  cloud_name: string
  errors?: { message: string; more_info?: string; status: number }[]
  ip_address: string
  message?: string
  service_name: string
  state: 'creating' | 'created' | 'available' | 'assigned' | 'deleting' | 'deleted'
  static_ip_address_id: string
  termination_protection: boolean
}
type StaticIPCreateRequestBody = { cloud_name: string; termination_protection?: boolean }
type StaticIPCreateResponse = {
  cloud_name: string
  errors?: { message: string; more_info?: string; status: number }[]
  ip_address: string
  message?: string
  service_name: string
  state: 'creating' | 'created' | 'available' | 'assigned' | 'deleting' | 'deleted'
  static_ip_address_id: string
  termination_protection: boolean
}
type StaticIPListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  static_ips: {
    cloud_name: string
    ip_address: string
    service_name: string
    state: 'creating' | 'created' | 'available' | 'assigned' | 'deleting' | 'deleted'
    static_ip_address_id: string
    termination_protection: boolean
  }[]
}
type UpgradePipelineStepCreateRequestBody = {
  auto_validation_delay_days?: number
  destination_project_name: string
  destination_service_name: string
  source_project_name: string
  source_service_name: string
}
type UpgradePipelineStepCreateResponse = {
  auto_validation_delay_days: number
  destination_project_name: string
  destination_service_name: string
  last_validation: { comment: string; validated_at: string; validated_by_user: string }
  source_project_name: string
  source_service_name: string
  step_id: string
}
type UpgradePipelineStepListResponse = {
  first?: string
  last?: string
  next?: string
  prev?: string
  steps: {
    auto_validation_delay_days: number
    destination_project_name: string
    destination_service_name: string
    last_validation: { comment: string; validated_at: string; validated_by_user: string }
    source_project_name: string
    source_service_name: string
    step_id: string
  }[]
  total_count?: number
}
type UpgradePipelineStepGetResponse = {
  auto_validation_delay_days: number
  destination_project_name: string
  destination_service_name: string
  last_validation: { comment: string; validated_at: string; validated_by_user: string }
  source_project_name: string
  source_service_name: string
  step_id: string
}
type UpgradePipelineStepUpdateRequestBody = { auto_validation_delay_days?: number }
type UpgradePipelineStepUpdateResponse = {
  auto_validation_delay_days: number
  destination_project_name: string
  destination_service_name: string
  last_validation: { comment: string; validated_at: string; validated_by_user: string }
  source_project_name: string
  source_service_name: string
  step_id: string
}
type UpgradePipelineStepValidateRequestBody = { comment?: string }
type AccessTokenCreateRequestBody = {
  description: string
  extend_when_used?: boolean
  ip_allowlist?: string[]
  max_age_seconds?: number
  scopes?: string[]
}
type AccessTokenCreateResponse = {
  create_time: string
  created_manually: boolean
  currently_active?: boolean
  description?: string
  errors?: { message: string; more_info?: string; status: number }[]
  expiry_time?: string
  extend_when_used: boolean
  full_token: string
  ip_allowlist?: string[]
  last_ip?: string
  last_used_time?: string
  last_user_agent?: string
  last_user_agent_human_readable?: string
  max_age_seconds: number
  message?: string
  scopes?: string[]
  token_prefix: string
}
type AccessTokenListResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  tokens: {
    create_time: string
    created_manually: boolean
    currently_active?: boolean
    description?: string
    expiry_time?: string
    extend_when_used: boolean
    ip_allowlist?: string[]
    last_ip?: string
    last_used_time?: string
    last_user_agent?: string
    last_user_agent_human_readable?: string
    max_age_seconds: number
    scopes?: string[]
    token_prefix: string
  }[]
}
type AccessTokenRevokeResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type AccessTokenUpdateRequestBody = { description: string }
type AccessTokenUpdateResponse = {
  create_time: string
  created_manually?: boolean
  currently_active?: boolean
  description?: string
  errors?: { message: string; more_info?: string; status: number }[]
  expiry_time?: string
  extend_when_used: boolean
  ip_allowlist?: string[]
  last_ip?: string
  last_used_time?: string
  last_user_agent?: string
  last_user_agent_human_readable?: string
  max_age_seconds: number
  message?: string
  scopes?: string[]
  token_prefix: string
}
type CheckPasswordStrengthExistingUserRequestBody = { new_password: string; old_password: string }
type CheckPasswordStrengthExistingUserResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  password_strength: { is_acceptable?: boolean; message: string; score: number }
}
type CheckPasswordStrengthNewUserRequestBody = {
  email?: string
  password: string
  real_name?: string
}
type CheckPasswordStrengthNewUserResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  password_strength: { is_acceptable?: boolean; message: string; score: number }
}
type OrganizationMemberGroupsListResponse = {
  user_groups: {
    create_time: string
    description: string
    managed_by_scim: boolean
    update_time: string
    user_group_id: string
    user_group_name: string
  }[]
}
type OrganizationMemberPermissionsListResponse = {
  permissions: {
    permissions: string[]
    resource_id: string
    resource_type: 'project' | 'organization' | 'organization_unit' | 'application'
  }[]
}
type OrganizationUserAuthenticationMethodsListResponse = {
  authentication_methods: {
    is_enabled_2fa?: boolean
    last_used_time?: string
    local_provider_id?: string
    method_id?: string
    name?: string
    organization_id?: string
    remote_provider_id: string
    type?: string
    user_email?: string
    user_id?: string
  }[]
}
type OrganizationUserGetResponse = {
  is_super_admin: boolean
  join_time: string
  last_activity_time: string
  state: 'active' | 'deactivated' | 'deleted'
  user_id: string
  user_info: {
    city?: string
    country?: string
    create_time: string
    department?: string
    is_application_user: boolean
    job_title?: string
    managed_by_scim: boolean
    managing_organization_id?: string
    real_name: string
    state: string
    user_email: string
  }
}
type OrganizationUserUpdateRequestBody = {
  city?: string
  country?: string
  department?: string
  is_super_admin?: boolean
  job_title?: string
  real_name?: string
  state?: 'active' | 'deactivated' | 'deleted'
}
type OrganizationUserUpdateResponse = {
  is_super_admin: boolean
  join_time: string
  last_activity_time: string
  state: 'active' | 'deactivated' | 'deleted'
  user_id: string
  user_info: {
    city?: string
    country?: string
    create_time: string
    department?: string
    is_application_user: boolean
    job_title?: string
    managed_by_scim: boolean
    managing_organization_id?: string
    real_name: string
    state: string
    user_email: string
  }
}
type OrganizationUserListResponse = {
  users: {
    is_super_admin: boolean
    join_time: string
    last_activity_time: string
    state: 'active' | 'deactivated' | 'deleted'
    user_id: string
    user_info: {
      city?: string
      country?: string
      create_time: string
      department?: string
      is_application_user: boolean
      job_title?: string
      managed_by_scim: boolean
      managing_organization_id?: string
      real_name: string
      state: string
      user_email: string
    }
  }[]
}
type OrganizationUserTokensListResponse = {
  tokens: {
    description: string
    ip_allowlist: string[]
    last_ip: string
    last_used_time: string
    last_user_agent: string
    token_prefix: string
  }[]
}
type TwoFactorAuthConfigureRequestBody = { method: string; password: string }
type TwoFactorAuthConfigureResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  method: string
  qrcode?: string
  uri?: string
}
type TwoFactorAuthConfigureOTPRequestBody = { otp: string; password: string; uri: string }
type TwoFactorAuthConfigureOTPResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  method: string
  token: string
}
type UserAccountInvitesAcceptResponse = {
  account_invites: {
    account_id: string
    account_name: string
    create_time: string
    invited_by_user_email: string
    team_id: string
    team_name: string
    user_email: string
  }[]
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type UserAccountInvitesListResponse = {
  account_invites: {
    account_id: string
    account_name: string
    create_time: string
    invited_by_user_email: string
    team_id: string
    team_name: string
    user_email: string
  }[]
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type UserAccountInvitesRejectResponse = {
  account_invites: {
    account_id: string
    account_name: string
    create_time: string
    invited_by_user_email: string
    team_id: string
    team_name: string
    user_email: string
  }[]
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type UserAuthRequestBody = { email: string; otp?: string; password: string }
type UserAuthResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  return_url?: string
  state: string
  tenant?: string
  token: string
  user_email: string
}
type UserAuthLoginOptionsRequestBody = { email?: string }
type UserAuthLoginOptionsResponse = {
  None?: { [key: string]: unknown }[]
  action:
    | 'azure_oauth'
    | 'github_oauth'
    | 'google_oauth'
    | 'hasura_oauth'
    | 'password'
    | 'saml'
    | 'signup'
  method?: 'POST' | 'GET'
  name?: string
  redirect_url?: string
}
type UserAuthenticationMethodDeleteResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type UserAuthenticationMethodsListResponse = {
  authentication_methods: {
    authentication_method_account_id: string
    create_time: string
    currently_active: boolean
    delete_time: string
    last_used_time: string
    method_id: string
    name?: string
    public_remote_identity: string
    remote_provider_id: string
    state: 'active' | 'deleted'
    update_time: string
    user_email: string
  }[]
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type UserExpireTokensResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type UserInfoResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  user: {
    auth: string[]
    city?: string
    country?: string
    create_time?: string
    department?: string
    features?: { [key: string]: unknown }
    invitations: {
      invite_code: string
      invite_time: string
      inviting_user_email: string
      project_name: string
    }[]
    job_title?: string
    managed_by_scim?: boolean
    managing_organization_id?: string
    project_membership: {
      ANY?:
        | 'admin'
        | 'application:access:connect'
        | 'developer'
        | 'operator'
        | 'organization:app_users:write'
        | 'organization:billing:read'
        | 'organization:billing:write'
        | 'organization:domains:write'
        | 'organization:event_logs:read'
        | 'organization:groups:read'
        | 'organization:groups:write'
        | 'organization:networking:read'
        | 'organization:networking:write'
        | 'organization:projects:write'
        | 'organization:sustainability:read'
        | 'organization:users:read'
        | 'organization:users:write'
        | 'project:ai_gateway_keys:read'
        | 'project:ai_gateway_keys:write'
        | 'project:audit_logs:read'
        | 'project:event_logs:read'
        | 'project:integrations:read'
        | 'project:integrations:write'
        | 'project:networking:read'
        | 'project:networking:write'
        | 'project:permissions:read'
        | 'project:services:read'
        | 'project:services:write'
        | 'read_only'
        | 'role:organization:admin'
        | 'role:project:admin'
        | 'role:project:manager'
        | 'role:project:read'
        | 'role:services:maintenance'
        | 'role:services:recover'
        | 'service:configuration:write'
        | 'service:data:write'
        | 'service:logs:read'
        | 'service:metrics:read'
        | 'service:secrets:read'
        | 'service:users:write'
    }
    project_memberships: { ANY?: string[] }
    projects: string[]
    real_name: string
    state: string
    tenant: string
    token_validity_begin?: string
    user: string
    user_id: string
  }
}
type UserUpdateRequestBody = {
  city?: string
  country?: string
  department?: string
  job_title?: string
  real_name: string
}
type UserUpdateResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  user: {
    auth: string[]
    city?: string
    country?: string
    create_time?: string
    department?: string
    features?: { [key: string]: unknown }
    invitations: {
      invite_code: string
      invite_time: string
      inviting_user_email: string
      project_name: string
    }[]
    job_title?: string
    managed_by_scim?: boolean
    managing_organization_id?: string
    project_membership: {
      ANY?:
        | 'admin'
        | 'application:access:connect'
        | 'developer'
        | 'operator'
        | 'organization:app_users:write'
        | 'organization:billing:read'
        | 'organization:billing:write'
        | 'organization:domains:write'
        | 'organization:event_logs:read'
        | 'organization:groups:read'
        | 'organization:groups:write'
        | 'organization:networking:read'
        | 'organization:networking:write'
        | 'organization:projects:write'
        | 'organization:sustainability:read'
        | 'organization:users:read'
        | 'organization:users:write'
        | 'project:ai_gateway_keys:read'
        | 'project:ai_gateway_keys:write'
        | 'project:audit_logs:read'
        | 'project:event_logs:read'
        | 'project:integrations:read'
        | 'project:integrations:write'
        | 'project:networking:read'
        | 'project:networking:write'
        | 'project:permissions:read'
        | 'project:services:read'
        | 'project:services:write'
        | 'read_only'
        | 'role:organization:admin'
        | 'role:project:admin'
        | 'role:project:manager'
        | 'role:project:read'
        | 'role:services:maintenance'
        | 'role:services:recover'
        | 'service:configuration:write'
        | 'service:data:write'
        | 'service:logs:read'
        | 'service:metrics:read'
        | 'service:secrets:read'
        | 'service:users:write'
    }
    project_memberships: { ANY?: string[] }
    projects: string[]
    real_name: string
    state: string
    tenant: string
    token_validity_begin?: string
    user: string
    user_id: string
  }
}
type UserLogoutResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type UserPasswordChangeRequestBody = { new_password: string; password: string }
type UserPasswordChangeResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
  token: string
}
type UserPasswordResetRequestBody = { new_password: string }
type UserPasswordResetResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type UserPasswordResetRequestRequestBody = { email: string }
type UserPasswordResetRequestResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type UserVerifyEmailResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  invite_details: { user_email: string }
  message?: string
}
type ValidateCreditCodeResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
type ValidateReferralCodeResponse = {
  errors?: { message: string; more_info?: string; status: number }[]
  message?: string
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/project/:project/ai-gateway/keys': {
      $post:
        | {
            input: { param: { project: string } } & { json: AIGatewayKeyCreateRequestBody }
            output: AIGatewayKeyCreateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string } } & { json: AIGatewayKeyCreateRequestBody }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'bad_request' | 'ai_gateway_invalid_key_owner'
              }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project: string } } & { json: AIGatewayKeyCreateRequestBody }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?:
                  | 'request_forbidden'
                  | 'feature_not_enabled'
                  | 'ai_gateway_key_budget_above_default'
                  | 'ai_gateway_key_budget_unlimited_needs_organization_admin'
                  | 'ai_gateway_key_budget_exception_needs_organization_admin'
                  | 'ai_gateway_key_budget_reset_needs_organization_admin'
              }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project: string } } & { json: AIGatewayKeyCreateRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'ai_gateway_budget_setup_required' }[]
            }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { project: string } } & { json: AIGatewayKeyCreateRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'ai_gateway_unavailable' }[]
            }
            outputFormat: 'json'
            status: 503
          }
      $get:
        | {
            input: { param: { project: string } } & {
              query: {
                include_revoked?: string
                include_expired?: string
                cursor?: string
                limit?: unknown
                order_by?: 'asc' | 'desc'
                owner_user_id?: string
                owner_type?: 'human' | 'application_user'
              }
            }
            output: AIGatewayKeyListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string } } & {
              query: {
                include_revoked?: string
                include_expired?: string
                cursor?: string
                limit?: unknown
                order_by?: 'asc' | 'desc'
                owner_user_id?: string
                owner_type?: 'human' | 'application_user'
              }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'bad_request' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project: string } } & {
              query: {
                include_revoked?: string
                include_expired?: string
                cursor?: string
                limit?: unknown
                order_by?: 'asc' | 'desc'
                owner_user_id?: string
                owner_type?: 'human' | 'application_user'
              }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'feature_not_enabled' }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project: string } } & {
              query: {
                include_revoked?: string
                include_expired?: string
                cursor?: string
                limit?: unknown
                order_by?: 'asc' | 'desc'
                owner_user_id?: string
                owner_type?: 'human' | 'application_user'
              }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'ai_gateway_unavailable' }[]
            }
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/project/:project/ai-gateway/keys/:key_id': {
      $get:
        | {
            input: { param: { project: string; key_id: string } }
            output: AIGatewayKeyGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; key_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'feature_not_enabled' }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project: string; key_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'ai_gateway_key_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project: string; key_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'ai_gateway_unavailable' }[]
            }
            outputFormat: 'json'
            status: 503
          }
      $delete:
        | {
            input: { param: { project: string; key_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { project: string; key_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'feature_not_enabled' }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project: string; key_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'ai_gateway_key_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project: string; key_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'ai_gateway_key_not_active' }[]
            }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { project: string; key_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'ai_gateway_unavailable' }[]
            }
            outputFormat: 'json'
            status: 503
          }
      $patch:
        | {
            input: { param: { project: string; key_id: string } } & {
              json: AIGatewayKeyUpdateRequestBody
            }
            output: AIGatewayKeyUpdateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; key_id: string } } & {
              json: AIGatewayKeyUpdateRequestBody
            }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'bad_request' | 'ai_gateway_invalid_key_owner'
              }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project: string; key_id: string } } & {
              json: AIGatewayKeyUpdateRequestBody
            }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?:
                  | 'request_forbidden'
                  | 'feature_not_enabled'
                  | 'ai_gateway_key_budget_above_default'
                  | 'ai_gateway_key_budget_unlimited_needs_organization_admin'
                  | 'ai_gateway_key_budget_exception_needs_organization_admin'
                  | 'ai_gateway_key_budget_reset_needs_organization_admin'
              }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project: string; key_id: string } } & {
              json: AIGatewayKeyUpdateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'ai_gateway_key_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project: string; key_id: string } } & {
              json: AIGatewayKeyUpdateRequestBody
            }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'ai_gateway_key_not_active' | 'ai_gateway_budget_setup_required'
              }[]
            }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { project: string; key_id: string } } & {
              json: AIGatewayKeyUpdateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'ai_gateway_unavailable' }[]
            }
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/project/:project/ai-gateway/key-owners': {
      $get:
        | {
            input: { param: { project: string } } & {
              query: { cursor?: string; limit?: unknown; order_by?: 'asc' | 'desc' }
            }
            output: AIGatewayKeyOwnerListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string } } & {
              query: { cursor?: string; limit?: unknown; order_by?: 'asc' | 'desc' }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'bad_request' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project: string } } & {
              query: { cursor?: string; limit?: unknown; order_by?: 'asc' | 'desc' }
            }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'request_forbidden' | 'feature_not_enabled'
              }[]
            }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/project/:project/ai-gateway/models': {
      $get:
        | {
            input: { param: { project: string } }
            output: AIGatewayModelListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'feature_not_enabled' }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'ai_gateway_unavailable' }[]
            }
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/organization/:organization_id/ai-gateway/budget': {
      $put:
        | {
            input: { param: { organization_id: string } } & {
              json: AIGatewayOrganizationBudgetSetRequestBody
            }
            output: AIGatewayOrganizationBudgetSetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string } } & {
              json: AIGatewayOrganizationBudgetSetRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'bad_request' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organization_id: string } } & {
              json: AIGatewayOrganizationBudgetSetRequestBody
            }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'feature_not_enabled' | 'user_not_organization_admin'
              }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organization_id: string } } & {
              json: AIGatewayOrganizationBudgetSetRequestBody
            }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'ai_gateway_key_default_monthly_required'
              }[]
            }
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { organization_id: string } } & {
              json: AIGatewayOrganizationBudgetSetRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'ai_gateway_unavailable' }[]
            }
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/organization/:organization_id/ai-gateway/budgets': {
      $get:
        | {
            input: { param: { organization_id: string } }
            output: AIGatewayOrganizationBudgetsGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string } }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'feature_not_enabled' | 'user_not_organization_admin'
              }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organization_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'ai_gateway_unavailable' }[]
            }
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/organization/:organization_id/ai-gateway/keys/budgets': {
      $patch:
        | {
            input: { param: { organization_id: string } } & {
              json: AIGatewayOrganizationKeyBudgetsUpdateRequestBody
            }
            output: AIGatewayOrganizationKeyBudgetsUpdateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string } } & {
              json: AIGatewayOrganizationKeyBudgetsUpdateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'bad_request' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organization_id: string } } & {
              json: AIGatewayOrganizationKeyBudgetsUpdateRequestBody
            }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'feature_not_enabled' | 'user_not_organization_admin'
              }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organization_id: string } } & {
              json: AIGatewayOrganizationKeyBudgetsUpdateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'ai_gateway_unavailable' }[]
            }
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/organization/:organization_id/ai-gateway/keys': {
      $get:
        | {
            input: { param: { organization_id: string } } & {
              query: {
                project_name?: string
                owner_user_id?: string
                owner_type?: 'human' | 'application_user'
                include_revoked?: string
                include_expired?: string
              }
            }
            output: AIGatewayOrganizationKeyListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string } } & {
              query: {
                project_name?: string
                owner_user_id?: string
                owner_type?: 'human' | 'application_user'
                include_revoked?: string
                include_expired?: string
              }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'bad_request' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organization_id: string } } & {
              query: {
                project_name?: string
                owner_user_id?: string
                owner_type?: 'human' | 'application_user'
                include_revoked?: string
                include_expired?: string
              }
            }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'feature_not_enabled' | 'user_not_organization_admin'
              }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organization_id: string } } & {
              query: {
                project_name?: string
                owner_user_id?: string
                owner_type?: 'human' | 'application_user'
                include_revoked?: string
                include_expired?: string
              }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'ai_gateway_unavailable' }[]
            }
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/organization/:organization_id/ai-gateway/owner/:owner_user_id/budget': {
      $put:
        | {
            input: { param: { organization_id: string; owner_user_id: string } }
            output: AIGatewayOrganizationOwnerBudgetSetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; owner_user_id: string } }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'bad_request' | 'ai_gateway_invalid_key_owner'
              }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organization_id: string; owner_user_id: string } }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'feature_not_enabled' | 'user_not_organization_admin'
              }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organization_id: string; owner_user_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'ai_gateway_unavailable' }[]
            }
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/project/:project/ai-gateway/budget': {
      $get:
        | {
            input: { param: { project: string } }
            output: AIGatewayProjectBudgetGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'feature_not_enabled' }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'ai_gateway_unavailable' }[]
            }
            outputFormat: 'json'
            status: 503
          }
      $put:
        | {
            input: { param: { project: string } }
            output: AIGatewayProjectBudgetSetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'bad_request' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project: string } }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?:
                  | 'feature_not_enabled'
                  | 'ai_gateway_project_budget_needs_organization_admin'
              }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project: string } }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?:
                  | 'ai_gateway_budget_setup_required'
                  | 'ai_gateway_project_in_other_organization'
              }[]
            }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { project: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'ai_gateway_unavailable' }[]
            }
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/project/:project/ai-gateway/usage': {
      $get:
        | {
            input: { param: { project: string } } & {
              query: {
                key_id?: string
                starting_time?: string
                ending_time?: string
                granularity?: 'minute' | 'hour' | 'day'
              }
            }
            output: AIGatewayUsageGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string } } & {
              query: {
                key_id?: string
                starting_time?: string
                ending_time?: string
                granularity?: 'minute' | 'hour' | 'day'
              }
            }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'invalid_granularity' | 'invalid_time_range'
              }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project: string } } & {
              query: {
                key_id?: string
                starting_time?: string
                ending_time?: string
                granularity?: 'minute' | 'hour' | 'day'
              }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'feature_not_enabled' }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project: string } } & {
              query: {
                key_id?: string
                starting_time?: string
                ending_time?: string
                granularity?: 'minute' | 'hour' | 'day'
              }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'ai_gateway_key_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project: string } } & {
              query: {
                key_id?: string
                starting_time?: string
                ending_time?: string
                granularity?: 'minute' | 'hour' | 'day'
              }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'ai_gateway_unavailable' }[]
            }
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/account/:account_id/payment_methods': {
      $post: {
        input: { param: { account_id: string } }
        output: AccountAttachPaymentMethodResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { account_id: string } }
        output: AccountPaymentMethodsListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/account/:account_id/authentication': {
      $post: {
        input: { param: { account_id: string } } & {
          json: AccountAuthenticationMethodCreateRequestBody
        }
        output: AccountAuthenticationMethodCreateResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { account_id: string } }
        output: AccountAuthenticationMethodsListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/account/:account_id/authentication/:account_authentication_method_id': {
      $delete: {
        input: { param: { account_id: string; account_authentication_method_id: string } }
        output: AccountAuthenticationMethodDeleteResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { account_id: string; account_authentication_method_id: string } }
        output: AccountAuthenticationMethodGetResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { account_id: string; account_authentication_method_id: string } } & {
          json: AccountAuthenticationMethodUpdateRequestBody
        }
        output: AccountAuthenticationMethodUpdateResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/account/:account_id/billing-group': {
      $get:
        | {
            input: { param: { account_id: string } }
            output: AccountBillingGroupListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'retired_api_endpoint' }[]
            }
            outputFormat: 'json'
            status: 410
          }
    }
  } & {
    '/account': {
      $post:
        | {
            input: { json: AccountCreateRequestBody }
            output: AccountCreateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: AccountCreateRequestBody }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'marketplace_subscription_already_linked_to_organization'
              }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: AccountCreateRequestBody }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'account_unit_cannot_create_for_personal_tier'
              }[]
            }
            outputFormat: 'json'
            status: 403
          }
      $get: { input: {}; output: AccountListResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/account/:account_id': {
      $delete: {
        input: { param: { account_id: string } }
        output: AccountDeleteResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { account_id: string } }
        output: AccountGetResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { account_id: string } } & { json: AccountUpdateRequestBody }
        output: AccountUpdateResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/account/:account_id/events': {
      $get: {
        input: { param: { account_id: string } }
        output: AccountEventListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/account/:account_id/parent_account': {
      $put: {
        input: { param: { account_id: string } } & { json: AccountMoveRequestBody }
        output: AccountMoveResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/account/:account_id/payment_method/:card_id': {
      $delete: {
        input: { param: { account_id: string; card_id: string } }
        output: AccountPaymentMethodDeleteResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/account/:account_id/projects': {
      $get: {
        input: { param: { account_id: string } }
        output: AccountProjectsListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/account/:account_id/project/:project_name/teams': {
      $get: {
        input: { param: { account_id: string; project_name: string } }
        output: AccountProjectsTeamsListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/account/:account_id/teams': {
      $post:
        | {
            input: { param: { account_id: string } }
            output: AccountTeamCreateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'team_names_must_be_unique' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { account_id: string } }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'feature_not_enabled' | 'team_limit_exceeded'
              }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'account_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
      $get: {
        input: { param: { account_id: string } }
        output: AccountTeamListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/account/:account_id/team/:team_id': {
      $delete: {
        input: { param: { account_id: string; team_id: string } }
        output: AccountTeamDeleteResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { account_id: string; team_id: string } }
        output: AccountTeamGetResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { account_id: string; team_id: string } } & {
          json: AccountTeamUpdateRequestBody
        }
        output: AccountTeamUpdateResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/account/:account_id/team/:team_id/invites': {
      $get: {
        input: { param: { account_id: string; team_id: string } }
        output: AccountTeamInvitesListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/account/:account_id/team/:team_id/invites/:user_email': {
      $delete: {
        input: { param: { account_id: string; team_id: string; user_email: string } }
        output: AccountTeamMemberCancelInviteResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/account/:account_id/invite/:invite_verification_code': {
      $post: {
        input: { param: { account_id: string; invite_verification_code: string } }
        output: AccountTeamMemberVerifyInviteResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/account/:account_id/team/:team_id/member/:user_id': {
      $delete: {
        input: { param: { account_id: string; team_id: string; user_id: string } }
        output: AccountTeamMembersDeleteResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/account/:account_id/team/:team_id/members': {
      $post: {
        input: { param: { account_id: string; team_id: string } }
        output: AccountTeamMembersInviteResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { account_id: string; team_id: string } }
        output: AccountTeamMembersListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/account/:account_id/team/:team_id/project/:project': {
      $post: {
        input: { param: { account_id: string; team_id: string; project: string } } & {
          json: AccountTeamProjectAssociateRequestBody
        }
        output: AccountTeamProjectAssociateResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { account_id: string; team_id: string; project: string } } & {
          json: AccountTeamProjectAssociationUpdateRequestBody
        }
        output: AccountTeamProjectAssociationUpdateResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { account_id: string; team_id: string; project: string } }
        output: AccountTeamProjectDisassociateResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/account/:account_id/team/:team_id/projects': {
      $get: {
        input: { param: { account_id: string; team_id: string } }
        output: AccountTeamProjectListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/account/:account_id/user/:user_id/projects': {
      $get: {
        input: { param: { account_id: string; user_id: string } }
        output: AccountUserProjectsListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/account/:account_id/user/:user_id/teams': {
      $get: {
        input: { param: { account_id: string; user_id: string } }
        output: AccountUserTeamsListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/account/:account_id/users/search': {
      $post: {
        input: { param: { account_id: string } } & { json: AccountUsersSearchRequestBody }
        output: AccountUsersSearchResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/organization/:organization_id/application-users/:user_id/access-tokens': {
      $post: {
        input: { param: { organization_id: string; user_id: string } } & {
          json: ApplicationUserAccessTokenCreateRequestBody
        }
        output: ApplicationUserAccessTokenCreateResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { organization_id: string; user_id: string } }
        output: ApplicationUserAccessTokensListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/organization/:organization_id/application-users/:user_id/access-tokens/:token_prefix': {
      $delete: {
        input: { param: { organization_id: string; user_id: string; token_prefix: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/organization/:organization_id/application-users': {
      $post: {
        input: { param: { organization_id: string } } & { json: ApplicationUserCreateRequestBody }
        output: ApplicationUserCreateResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { organization_id: string } }
        output: ApplicationUsersListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/organization/:organization_id/application-users/:user_id': {
      $delete: {
        input: { param: { organization_id: string; user_id: string } }
        output: {}
        outputFormat: string
        status: 204
      }
      $get:
        | {
            input: { param: { organization_id: string; user_id: string } }
            output: ApplicationUserGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; user_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'user_not_application_user' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organization_id: string; user_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'user_is_internal_user' }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organization_id: string; user_id: string } }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'organization_not_found' | 'organization_user_not_found'
              }[]
            }
            outputFormat: 'json'
            status: 404
          }
      $patch:
        | {
            input: { param: { organization_id: string; user_id: string } } & {
              json: ApplicationUserUpdateRequestBody
            }
            output: ApplicationUserUpdateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; user_id: string } } & {
              json: ApplicationUserUpdateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'user_not_application_user' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organization_id: string; user_id: string } } & {
              json: ApplicationUserUpdateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'user_is_internal_user' }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organization_id: string; user_id: string } } & {
              json: ApplicationUserUpdateRequestBody
            }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'organization_not_found' | 'organization_user_not_found'
              }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/authentication-methods/:authentication_method_id/domains': {
      $put:
        | {
            input: { param: { organization_id: string; authentication_method_id: string } } & {
              json: OrganizationAuthDomainLinkRequestBody
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { organization_id: string; authentication_method_id: string } } & {
              json: OrganizationAuthDomainLinkRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_mismatch' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organization_id: string; authentication_method_id: string } } & {
              json: OrganizationAuthDomainLinkRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'user_not_organization_admin' }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organization_id: string; authentication_method_id: string } } & {
              json: OrganizationAuthDomainLinkRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { organization_id: string; authentication_method_id: string } }
            output: OrganizationAuthDomainListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; authentication_method_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'user_not_organization_admin' }[]
            }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/organization/:organization_id/authentication-methods/:authentication_method_id/domains/:domain_id': {
      $delete:
        | {
            input: {
              param: {
                organization_id: string
                authentication_method_id: string
                domain_id: string
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: {
              param: {
                organization_id: string
                authentication_method_id: string
                domain_id: string
              }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'user_not_organization_admin' }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: {
                organization_id: string
                authentication_method_id: string
                domain_id: string
              }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/billing-group': {
      $post:
        | { input: {}; output: BillingGroupCreateResponse; outputFormat: 'json'; status: 200 }
        | {
            input: {}
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'retired_api_endpoint' }[]
            }
            outputFormat: 'json'
            status: 410
          }
      $get:
        | { input: {}; output: BillingGroupListResponse; outputFormat: 'json'; status: 200 }
        | {
            input: {}
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'retired_api_endpoint' }[]
            }
            outputFormat: 'json'
            status: 410
          }
    }
  } & {
    '/billing-group/:billing_group_id/credits': {
      $post: {
        input: { param: { billing_group_id: string } } & {
          json: BillingGroupCreditsClaimRequestBody
        }
        output: BillingGroupCreditsClaimResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { billing_group_id: string } }
        output: BillingGroupCreditsListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/billing-group/:billing_group_id': {
      $delete:
        | {
            input: { param: { billing_group_id: string } }
            output: BillingGroupDeleteResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { billing_group_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'retired_api_endpoint' }[]
            }
            outputFormat: 'json'
            status: 410
          }
      $get:
        | {
            input: { param: { billing_group_id: string } }
            output: BillingGroupGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { billing_group_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'retired_api_endpoint' }[]
            }
            outputFormat: 'json'
            status: 410
          }
      $put:
        | {
            input: { param: { billing_group_id: string } }
            output: BillingGroupUpdateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { billing_group_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'retired_api_endpoint' }[]
            }
            outputFormat: 'json'
            status: 410
          }
    }
  } & {
    '/billing-group/:billing_group_id/events': {
      $get: {
        input: { param: { billing_group_id: string } }
        output: BillingGroupEventListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/organization/:organization_id/billing-group/:billing_group_id/fee-breakdown': {
      $get:
        | {
            input: { param: { organization_id: string; billing_group_id: string } } & {
              query: { since?: string }
            }
            output: BillingGroupFeeBreakdownAggregateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; billing_group_id: string } } & {
              query: { since?: string }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'invalid_date_format' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organization_id: string; billing_group_id: string } } & {
              query: { since?: string }
            }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'billing_group_not_found' | 'organization_not_found'
              }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/billing-group/:billing_group_id/fee-breakdown/download': {
      $get:
        | {
            input: { param: { organization_id: string; billing_group_id: string } } & {
              query: { since?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { organization_id: string; billing_group_id: string } } & {
              query: { since?: string }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'invalid_date_format' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organization_id: string; billing_group_id: string } } & {
              query: { since?: string }
            }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'billing_group_not_found' | 'organization_not_found'
              }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organization_id: string; billing_group_id: string } } & {
              query: { since?: string }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'too_many_records_to_download' }[]
            }
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/billing-group/:billing_group_id/invoice/:invoice_number/csv': {
      $get:
        | {
            input: { param: { billing_group_id: string; invoice_number: string } } & {
              query: { cookie: string; project?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { billing_group_id: string; invoice_number: string } } & {
              query: { cookie: string; project?: string }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'retired_api_endpoint' }[]
            }
            outputFormat: 'json'
            status: 410
          }
    }
  } & {
    '/billing-group/:billing_group_id/invoice/:invoice_number/:download_cookie': {
      $get:
        | {
            input: {
              param: { billing_group_id: string; invoice_number: string; download_cookie: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: { billing_group_id: string; invoice_number: string; download_cookie: string }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'retired_api_endpoint' }[]
            }
            outputFormat: 'json'
            status: 410
          }
    }
  } & {
    '/billing-group/:billing_group_id/invoice/:invoice_number': {
      $get:
        | {
            input: { param: { billing_group_id: string; invoice_number: string } }
            output: BillingGroupInvoiceGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { billing_group_id: string; invoice_number: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'retired_api_endpoint' }[]
            }
            outputFormat: 'json'
            status: 410
          }
    }
  } & {
    '/billing-group/:billing_group_id/invoice/:invoice_number/lines': {
      $get:
        | {
            input: { param: { billing_group_id: string; invoice_number: string } }
            output: BillingGroupInvoiceLinesListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { billing_group_id: string; invoice_number: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'retired_api_endpoint' }[]
            }
            outputFormat: 'json'
            status: 410
          }
    }
  } & {
    '/billing-group/:billing_group_id/invoice': {
      $get:
        | {
            input: { param: { billing_group_id: string } }
            output: BillingGroupInvoiceListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { billing_group_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'retired_api_endpoint' }[]
            }
            outputFormat: 'json'
            status: 410
          }
    }
  } & {
    '/billing-group/:billing_group_id/project-assign/:project': {
      $post:
        | {
            input: { param: { billing_group_id: string; project: string } }
            output: BillingGroupProjectAssignResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { billing_group_id: string; project: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'retired_api_endpoint' }[]
            }
            outputFormat: 'json'
            status: 410
          }
    }
  } & {
    '/billing-group/:billing_group_id/projects': {
      $get:
        | {
            input: { param: { billing_group_id: string } }
            output: BillingGroupProjectListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { billing_group_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'retired_api_endpoint' }[]
            }
            outputFormat: 'json'
            status: 410
          }
    }
  } & {
    '/billing-group/:billing_group_id/projects-assign': {
      $post:
        | {
            input: { param: { billing_group_id: string } }
            output: BillingGroupProjectsAssignResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { billing_group_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'retired_api_endpoint' }[]
            }
            outputFormat: 'json'
            status: 410
          }
    }
  } & {
    '/invoices/:invoice_number': {
      $get:
        | {
            input: { param: { invoice_number: string } }
            output: InvoiceGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { invoice_number: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'retired_api_endpoint' }[]
            }
            outputFormat: 'json'
            status: 410
          }
    }
  } & {
    '/organization/:organization_id/addresses': {
      $post:
        | {
            input: { param: { organization_id: string } } & {
              json: OrganizationAddressCreateRequestBody
            }
            output: OrganizationAddressCreateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string } } & {
              json: OrganizationAddressCreateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'user_not_organization_admin' }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organization_id: string } } & {
              json: OrganizationAddressCreateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { organization_id: string } }
            output: OrganizationAddressListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/address/:address_id': {
      $delete:
        | {
            input: { param: { organization_id: string; address_id: string } }
            output: OrganizationAddressDeleteResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; address_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'user_not_organization_admin' }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organization_id: string; address_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { organization_id: string; address_id: string } }
            output: OrganizationAddressGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; address_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
      $patch:
        | {
            input: { param: { organization_id: string; address_id: string } } & {
              json: OrganizationAddressUpdateRequestBody
            }
            output: OrganizationAddressUpdateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; address_id: string } } & {
              json: OrganizationAddressUpdateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'user_not_organization_admin' }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organization_id: string; address_id: string } } & {
              json: OrganizationAddressUpdateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/clouds': {
      $get: { input: {}; output: ListCloudsResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/project/:project/clouds': {
      $get: {
        input: { param: { project: string } } & { query: { sort_by_proximity?: string } }
        output: ListProjectCloudsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/tenants/:tenant/privatelink-availability': {
      $get: {
        input: { param: { tenant: string } }
        output: PublicPrivatelinkAvailabilityListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/tenants/:tenant/static-ip-availability': {
      $get: {
        input: { param: { tenant: string } }
        output: PublicStaticIPAvailabilityListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/organization/:organization_id/custom-cloud-environments': {
      $post: {
        input: { param: { organization_id: string } } & {
          json: CustomCloudEnvironmentCreateRequestBody
        }
        output: CustomCloudEnvironmentCreateResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id': {
      $delete:
        | {
            input: { param: { organization_id: string; custom_cloud_environment_id: string } }
            output: CustomCloudEnvironmentDeleteResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; custom_cloud_environment_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'request_forbidden' }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organization_id: string; custom_cloud_environment_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'custom_cloud_environment_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { organization_id: string; custom_cloud_environment_id: string } }
            output: CustomCloudEnvironmentGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; custom_cloud_environment_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'custom_cloud_environment_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { organization_id: string; custom_cloud_environment_id: string } } & {
              json: CustomCloudEnvironmentUpdateRequestBody
            }
            output: CustomCloudEnvironmentUpdateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; custom_cloud_environment_id: string } } & {
              json: CustomCloudEnvironmentUpdateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'request_forbidden' }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organization_id: string; custom_cloud_environment_id: string } } & {
              json: CustomCloudEnvironmentUpdateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'custom_cloud_environment_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id/permissions': {
      $get:
        | {
            input: { param: { organization_id: string; custom_cloud_environment_id: string } }
            output: CustomCloudEnvironmentPermissionsGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; custom_cloud_environment_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'custom_cloud_environment_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { organization_id: string; custom_cloud_environment_id: string } } & {
              json: CustomCloudEnvironmentPermissionsSetRequestBody
            }
            output: CustomCloudEnvironmentPermissionsSetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; custom_cloud_environment_id: string } } & {
              json: CustomCloudEnvironmentPermissionsSetRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'request_forbidden' }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organization_id: string; custom_cloud_environment_id: string } } & {
              json: CustomCloudEnvironmentPermissionsSetRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'custom_cloud_environment_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id/provision': {
      $post:
        | {
            input: { param: { organization_id: string; custom_cloud_environment_id: string } } & {
              json: CustomCloudEnvironmentProvisionRequestBody
            }
            output: CustomCloudEnvironmentProvisionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; custom_cloud_environment_id: string } } & {
              json: CustomCloudEnvironmentProvisionRequestBody
            }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'custom_cloud_environment_cloud_not_supported'
              }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organization_id: string; custom_cloud_environment_id: string } } & {
              json: CustomCloudEnvironmentProvisionRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'request_forbidden' }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organization_id: string; custom_cloud_environment_id: string } } & {
              json: CustomCloudEnvironmentProvisionRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'custom_cloud_environment_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/domains': {
      $post: {
        input: { param: { organization_id: string } } & { json: OrganizationDomainAddRequestBody }
        output: OrganizationDomainAddResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { organization_id: string } }
        output: OrganizationDomainsListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/organization/:organization_id/domains/:domain_id': {
      $patch: {
        input: { param: { organization_id: string; domain_id: string } } & {
          json: OrganizationDomainUpdateRequestBody
        }
        output: OrganizationDomainUpdateResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { organization_id: string; domain_id: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/organization/:organization_id/domains/:domain_id/verify': {
      $post: {
        input: { param: { organization_id: string; domain_id: string } }
        output: OrganizationDomainVerifyResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/organization/:organization_id/user-groups': {
      $post: {
        input: { param: { organization_id: string } } & { json: UserGroupCreateRequestBody }
        output: UserGroupCreateResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { organization_id: string } }
        output: UserGroupsListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/organization/:organization_id/user-groups/:user_group_id': {
      $delete:
        | {
            input: { param: { organization_id: string; user_group_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { organization_id: string; user_group_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'resource_managed_by_scim' }[]
            }
            outputFormat: 'json'
            status: 409
          }
      $get: {
        input: { param: { organization_id: string; user_group_id: string } }
        output: UserGroupGetResponse
        outputFormat: 'json'
        status: 200
      }
      $patch:
        | {
            input: { param: { organization_id: string; user_group_id: string } } & {
              json: UserGroupUpdateRequestBody
            }
            output: UserGroupUpdateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; user_group_id: string } } & {
              json: UserGroupUpdateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'resource_managed_by_scim' }[]
            }
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/organization/:organization_id/user-groups/:user_group_id/members': {
      $get: {
        input: { param: { organization_id: string; user_group_id: string } }
        output: UserGroupMemberListResponse
        outputFormat: 'json'
        status: 200
      }
      $patch:
        | {
            input: { param: { organization_id: string; user_group_id: string } } & {
              json: UserGroupMembersUpdateRequestBody
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { organization_id: string; user_group_id: string } } & {
              json: UserGroupMembersUpdateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'resource_managed_by_scim' }[]
            }
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/organization/:organization_id/kafka-connect/custom-connectors': {
      $get:
        | {
            input: { param: { organization_id: string } } & { query: { plugin_name?: string } }
            output: KafkaConnectCustomConnectorsListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string } } & { query: { plugin_name?: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'permission_denied' }[]
            }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/organization/:organization_id/kafka-connect/custom-plugin-classes/:plugin_class_name': {
      $get:
        | {
            input: { param: { organization_id: string; plugin_class_name: string } }
            output: KafkaConnectCustomPluginClassGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; plugin_class_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'custom_plugin_class_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { organization_id: string; plugin_class_name: string } } & {
              json: KafkaConnectCustomPluginClassUpdateRequestBody
            }
            output: KafkaConnectCustomPluginClassUpdateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; plugin_class_name: string } } & {
              json: KafkaConnectCustomPluginClassUpdateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'bad_request' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organization_id: string; plugin_class_name: string } } & {
              json: KafkaConnectCustomPluginClassUpdateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'custom_plugin_class_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/kafka-connect/custom-plugin-classes': {
      $get:
        | {
            input: { param: { organization_id: string } }
            output: KafkaConnectCustomPluginClassListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'permission_denied' }[]
            }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name/classes': {
      $get:
        | {
            input: { param: { organization_id: string; plugin_name: string } }
            output: KafkaConnectCustomPluginClassListByNameResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; plugin_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'custom_plugin_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name': {
      $delete:
        | {
            input: { param: { organization_id: string; plugin_name: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { organization_id: string; plugin_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'custom_plugin_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organization_id: string; plugin_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'custom_plugin_has_active_deployments' }[]
            }
            outputFormat: 'json'
            status: 409
          }
      $get:
        | {
            input: { param: { organization_id: string; plugin_name: string } }
            output: KafkaConnectCustomPluginGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; plugin_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'custom_plugin_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { organization_id: string; plugin_name: string } } & {
              json: KafkaConnectCustomPluginUpdateRequestBody
            }
            output: KafkaConnectCustomPluginUpdateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; plugin_name: string } } & {
              json: KafkaConnectCustomPluginUpdateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'bad_request' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organization_id: string; plugin_name: string } } & {
              json: KafkaConnectCustomPluginUpdateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'custom_plugin_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/kafka-connect/custom-plugin-files/:plugin_file_id/classes': {
      $get:
        | {
            input: { param: { organization_id: string; plugin_file_id: string } }
            output: KafkaConnectCustomPluginFileClassListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; plugin_file_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'custom_plugin_file_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/kafka-connect/custom-plugin-files': {
      $post:
        | {
            input: { param: { organization_id: string } } & {
              json: KafkaConnectCustomPluginFileCreateRequestBody
            }
            output: KafkaConnectCustomPluginFileCreateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string } } & {
              json: KafkaConnectCustomPluginFileCreateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'bad_request' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organization_id: string } } & {
              json: KafkaConnectCustomPluginFileCreateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'custom_plugin_file_already_exists' }[]
            }
            outputFormat: 'json'
            status: 409
          }
      $get:
        | {
            input: { param: { organization_id: string } }
            output: KafkaConnectCustomPluginFileListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'permission_denied' }[]
            }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/organization/:organization_id/kafka-connect/custom-plugin-files/:plugin_file_id': {
      $delete:
        | {
            input: { param: { organization_id: string; plugin_file_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { organization_id: string; plugin_file_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'custom_plugin_file_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organization_id: string; plugin_file_id: string } }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'custom_plugin_file_has_active_deployments'
              }[]
            }
            outputFormat: 'json'
            status: 409
          }
      $get:
        | {
            input: { param: { organization_id: string; plugin_file_id: string } }
            output: KafkaConnectCustomPluginFileGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; plugin_file_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'custom_plugin_file_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { organization_id: string; plugin_file_id: string } } & {
              json: KafkaConnectCustomPluginFileUpdateRequestBody
            }
            output: KafkaConnectCustomPluginFileUpdateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; plugin_file_id: string } } & {
              json: KafkaConnectCustomPluginFileUpdateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'bad_request' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organization_id: string; plugin_file_id: string } } & {
              json: KafkaConnectCustomPluginFileUpdateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'custom_plugin_file_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name/files/latest': {
      $get:
        | {
            input: { param: { organization_id: string; plugin_name: string } }
            output: KafkaConnectCustomPluginFileGetLatestResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; plugin_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'custom_plugin_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name/files': {
      $get:
        | {
            input: { param: { organization_id: string; plugin_name: string } }
            output: KafkaConnectCustomPluginFileListByNameResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; plugin_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'custom_plugin_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/kafka-connect/custom-plugins': {
      $get:
        | {
            input: { param: { organization_id: string } }
            output: KafkaConnectCustomPluginListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'permission_denied' }[]
            }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/organization/:organization_id/kafka-connect/plugin-deployments': {
      $get:
        | {
            input: { param: { organization_id: string } }
            output: KafkaConnectPluginDeploymentsListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'permission_denied' }[]
            }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/userinfo': {
      $get:
        | { input: {}; output: UserInfoGetResponse; outputFormat: 'json'; status: 200 }
        | {
            input: {}
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'request_forbidden' }[]
            }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/organization/:organization_id/billing-groups': {
      $post:
        | {
            input: { param: { organization_id: string } } & {
              json: OrganizationBillingGroupCreateRequestBody
            }
            output: OrganizationBillingGroupCreateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string } } & {
              json: OrganizationBillingGroupCreateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'invalid_email_format' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organization_id: string } } & {
              json: OrganizationBillingGroupCreateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { organization_id: string } } & {
              query: { cursor?: string; limit?: unknown }
            }
            output: OrganizationBillingGroupListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string } } & {
              query: { cursor?: string; limit?: unknown }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'bad_request' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organization_id: string } } & {
              query: { cursor?: string; limit?: unknown }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/billing-group/:billing_group_id': {
      $delete:
        | {
            input: { param: { organization_id: string; billing_group_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { organization_id: string; billing_group_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'billing_group_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { organization_id: string; billing_group_id: string } }
            output: OrganizationBillingGroupGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; billing_group_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'billing_group_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { organization_id: string; billing_group_id: string } } & {
              json: OrganizationBillingGroupUpdateRequestBody
            }
            output: OrganizationBillingGroupUpdateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; billing_group_id: string } } & {
              json: OrganizationBillingGroupUpdateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'action_forbidden_for_marketplace_users' }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organization_id: string; billing_group_id: string } } & {
              json: OrganizationBillingGroupUpdateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'billing_group_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/invoice/:invoice_number/csv': {
      $get:
        | {
            input: { param: { organization_id: string; invoice_number: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { organization_id: string; invoice_number: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'invoice_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organization_id: string; invoice_number: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'invoice_lines_not_supported' }[]
            }
            outputFormat: 'json'
            status: 501
          }
    }
  } & {
    '/organization/:organization_id/invoice/:invoice_number': {
      $get:
        | {
            input: { param: { organization_id: string; invoice_number: string } }
            output: OrganizationBillingInvoiceGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; invoice_number: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'invoice_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/invoice/:invoice_number/lines': {
      $get:
        | {
            input: { param: { organization_id: string; invoice_number: string } }
            output: OrganizationBillingInvoiceLinesListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; invoice_number: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organization_id: string; invoice_number: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'invoice_lines_not_supported' }[]
            }
            outputFormat: 'json'
            status: 501
          }
    }
  } & {
    '/organization/:organization_id/invoices': {
      $get:
        | {
            input: { param: { organization_id: string } } & {
              query: {
                billing_group_ids?: unknown
                state?: unknown
                starting_date?: string
                ending_date?: string
              }
            }
            output: OrganizationBillingInvoiceListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string } } & {
              query: {
                billing_group_ids?: unknown
                state?: unknown
                starting_date?: string
                ending_date?: string
              }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'bad_request' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organization_id: string } } & {
              query: {
                billing_group_ids?: unknown
                state?: unknown
                starting_date?: string
                ending_date?: string
              }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/invoice/:invoice_number/pdf': {
      $get:
        | {
            input: { param: { organization_id: string; invoice_number: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { organization_id: string; invoice_number: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/emissions': {
      $get:
        | {
            input: { param: { organization_id: string } } & {
              query: {
                project_id?: unknown
                billing_group_id?: unknown
                starting_time?: string
                ending_time?: string
                granularity?: 'day' | 'month'
                group_by?: 'none' | 'project' | 'billing_group'
              }
            }
            output: OrganizationEmissionsGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string } } & {
              query: {
                project_id?: unknown
                billing_group_id?: unknown
                starting_time?: string
                ending_time?: string
                granularity?: 'day' | 'month'
                group_by?: 'none' | 'project' | 'billing_group'
              }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/payment-method/bank-transfer/:payment_method_id': {
      $get:
        | {
            input: { param: { organization_id: string; payment_method_id: string } }
            output: BankTransferGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; payment_method_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/payment-method/bank-transfers': {
      $get:
        | {
            input: { param: { organization_id: string } }
            output: BankTransferListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/payment-method/credit-cards': {
      $post:
        | {
            input: { param: { organization_id: string } } & { json: CreditCardCreateRequestBody }
            output: CreditCardCreateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string } } & { json: CreditCardCreateRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { organization_id: string } }
            output: CreditCardListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/payment-method/credit-card/:payment_method_id': {
      $delete:
        | {
            input: { param: { organization_id: string; payment_method_id: string } }
            output: CreditCardDeleteResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; payment_method_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { organization_id: string; payment_method_id: string } }
            output: CreditCardGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; payment_method_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/payment-method/custom/:payment_method_id': {
      $get:
        | {
            input: { param: { organization_id: string; payment_method_id: string } }
            output: PaymentMethodCustomGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; payment_method_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/payment-method/custom': {
      $get:
        | {
            input: { param: { organization_id: string } }
            output: PaymentMethodCustomListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/payment-methods': {
      $get:
        | {
            input: { param: { organization_id: string } }
            output: PaymentMethodsListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/vpc-clouds': {
      $get:
        | {
            input: { param: { organization_id: string } }
            output: OrganizationVpcCloudsListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/vpcs': {
      $post:
        | {
            input: { param: { organization_id: string } } & {
              json: OrganizationVpcCreateRequestBody
            }
            output: OrganizationVpcCreateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string } } & {
              json: OrganizationVpcCreateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { organization_id: string } }
            output: OrganizationVpcListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/vpc/:organization_vpc_id': {
      $delete:
        | {
            input: { param: { organization_id: string; organization_vpc_id: string } }
            output: OrganizationVpcDeleteResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; organization_vpc_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { organization_id: string; organization_vpc_id: string } }
            output: OrganizationVpcGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; organization_vpc_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { organization_id: string; organization_vpc_id: string } } & {
              json: OrganizationVpcUpdateRequestBody
            }
            output: OrganizationVpcUpdateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; organization_vpc_id: string } } & {
              json: OrganizationVpcUpdateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/vpc/:organization_vpc_id/peering-connections': {
      $post:
        | {
            input: { param: { organization_id: string; organization_vpc_id: string } } & {
              json: OrganizationVpcPeeringConnectionCreateRequestBody
            }
            output: OrganizationVpcPeeringConnectionCreateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; organization_vpc_id: string } } & {
              json: OrganizationVpcPeeringConnectionCreateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/vpc/:organization_vpc_id/peering-connection/:peering_connection_id': {
      $delete:
        | {
            input: {
              param: {
                organization_id: string
                organization_vpc_id: string
                peering_connection_id: string
              }
            }
            output: OrganizationVpcPeeringConnectionDeleteByIdResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                organization_id: string
                organization_vpc_id: string
                peering_connection_id: string
              }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/vpc/:organization_vpc_id/peering-connection/:peering_connection_id/user-peer-network-cidrs': {
      $put:
        | {
            input: {
              param: {
                organization_id: string
                organization_vpc_id: string
                peering_connection_id: string
              }
            }
            output: OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                organization_id: string
                organization_vpc_id: string
                peering_connection_id: string
              }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/vpc/:organization_vpc_id/user-peer-network-cidrs': {
      $put:
        | {
            input: { param: { organization_id: string; organization_vpc_id: string } } & {
              json: OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateV2RequestBody
            }
            output: OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateV2Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; organization_vpc_id: string } } & {
              json: OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateV2RequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/vpc-peering-connection-types': {
      $get:
        | {
            input: { param: { organization_id: string } }
            output: OrganizationVpcPeeringConnectionTypesListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/vpc/:organization_vpc_id/peering-connections/refresh': {
      $post:
        | {
            input: { param: { organization_id: string; organization_vpc_id: string } }
            output: OrganizationVpcPeeringConnectionsRefreshResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; organization_vpc_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/discovered-organizations': {
      $get:
        | {
            input: { param: { organization_id: string } }
            output: DiscoveredOrganizationListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/config/authentication': {
      $get: {
        input: { param: { organization_id: string } }
        output: OrganizationAuthenticationConfigGetResponse
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { organization_id: string } } & {
          json: OrganizationAuthenticationConfigUpdateRequestBody
        }
        output: OrganizationAuthenticationConfigUpdateResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/organization/:organization_id/billing-report': {
      $post:
        | {
            input: { param: { organization_id: string } } & {
              json: OrganizationBillingReportReadRequestBody
            }
            output: OrganizationBillingReportReadResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string } } & {
              json: OrganizationBillingReportReadRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id': {
      $delete:
        | {
            input: { param: { organization_id: string } } & { query: { recursive: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { organization_id: string } } & { query: { recursive: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
      $get: {
        input: { param: { organization_id: string } }
        output: OrganizationGetResponse
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { organization_id: string } } & { json: OrganizationUpdateRequestBody }
        output: OrganizationUpdateResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/organization/:organization_id/event-logs/download': {
      $post:
        | {
            input: { param: { organization_id: string } } & {
              json: OrganizationEventLogsDownloadRequestBody
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { organization_id: string } } & {
              json: OrganizationEventLogsDownloadRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'bad_request' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organization_id: string } } & {
              json: OrganizationEventLogsDownloadRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organization_id: string } } & {
              json: OrganizationEventLogsDownloadRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'event_logs_backend_unavailable' }[]
            }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { param: { organization_id: string } } & {
              json: OrganizationEventLogsDownloadRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'event_logs_backend_timeout' }[]
            }
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/organization/:organization_id/event-logs': {
      $post:
        | {
            input: { param: { organization_id: string } } & {
              json: OrganizationEventLogsGetRequestBody
            }
            output: OrganizationEventLogsGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string } } & {
              json: OrganizationEventLogsGetRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'bad_request' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organization_id: string } } & {
              json: OrganizationEventLogsGetRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organization_id: string } } & {
              json: OrganizationEventLogsGetRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'event_logs_backend_unavailable' }[]
            }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { param: { organization_id: string } } & {
              json: OrganizationEventLogsGetRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'event_logs_backend_timeout' }[]
            }
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/organization/:organization_id/governance/access': {
      $post:
        | {
            input: { param: { organization_id: string } } & {
              json: OrganizationGovernanceAccessCreateRequestBody
            }
            output: OrganizationGovernanceAccessCreateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string } } & {
              json: OrganizationGovernanceAccessCreateRequestBody
            }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'kafka_governance_not_enabled' | 'kafka_console_governance_enabled'
              }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organization_id: string } } & {
              json: OrganizationGovernanceAccessCreateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { organization_id: string } } & {
              query: {
                cursor?: string
                limit?: unknown
                resource_name?: string
                owner_user_group_id?: string
              }
            }
            output: OrganizationGovernanceAccessListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string } } & {
              query: {
                cursor?: string
                limit?: unknown
                resource_name?: string
                owner_user_group_id?: string
              }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'kafka_governance_not_enabled' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organization_id: string } } & {
              query: {
                cursor?: string
                limit?: unknown
                resource_name?: string
                owner_user_group_id?: string
              }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/governance/access/:access_id/credentials': {
      $get:
        | {
            input: { param: { organization_id: string; access_id: string } }
            output: OrganizationGovernanceAccessCredentialsGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; access_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'kafka_governance_not_enabled' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organization_id: string; access_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/governance/access/:access_id': {
      $delete:
        | {
            input: { param: { organization_id: string; access_id: string } }
            output: OrganizationGovernanceAccessDeleteResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; access_id: string } }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'kafka_governance_not_enabled' | 'kafka_console_governance_enabled'
              }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organization_id: string; access_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { organization_id: string; access_id: string } }
            output: OrganizationGovernanceAccessGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; access_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'kafka_governance_not_enabled' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organization_id: string; access_id: string } }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'organization_not_found' | 'governance_access_not_found'
              }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/config/api-client-ip-allowlist': {
      $get:
        | {
            input: { param: { organization_id: string } }
            output: OrganizationIPAllowListGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { organization_id: string } } & {
              json: OrganizationIPAllowListSetRequestBody
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { organization_id: string } } & {
              json: OrganizationIPAllowListSetRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'api_client_ip_allowlist_blocks_caller' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organization_id: string } } & {
              json: OrganizationIPAllowListSetRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/projects': {
      $post:
        | {
            input: { param: { organization_id: string } } & {
              json: OrganizationProjectsCreateRequestBody
            }
            output: OrganizationProjectsCreateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string } } & {
              json: OrganizationProjectsCreateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'user_not_organization_admin' }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organization_id: string } } & {
              json: OrganizationProjectsCreateRequestBody
            }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'project_not_found' | 'organization_not_found'
              }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organization_id: string } } & {
              json: OrganizationProjectsCreateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'project_already_exists' }[]
            }
            outputFormat: 'json'
            status: 409
          }
      $get:
        | {
            input: { param: { organization_id: string } } & { query: { billing_group_id?: string } }
            output: OrganizationProjectsListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string } } & { query: { billing_group_id?: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'project_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/project/:project_id': {
      $delete:
        | {
            input: { param: { organization_id: string; project_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { organization_id: string; project_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'user_not_organization_admin' }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organization_id: string; project_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'project_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { organization_id: string; project_id: string } }
            output: OrganizationProjectsGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; project_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'project_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
      $patch:
        | {
            input: { param: { organization_id: string; project_id: string } } & {
              json: OrganizationProjectsUpdateRequestBody
            }
            output: OrganizationProjectsUpdateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; project_id: string } } & {
              json: OrganizationProjectsUpdateRequestBody
            }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?:
                  | 'user_not_organization_admin'
                  | 'project_move_organizations_internal_config_not_match'
              }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organization_id: string; project_id: string } } & {
              json: OrganizationProjectsUpdateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'project_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/project/:project_id/service/:service_id/logs/counts': {
      $post:
        | {
            input: {
              param: { organization_id: string; project_id: string; service_id: string }
            } & { json: OrganizationServiceLogCountsGetRequestBody }
            output: OrganizationServiceLogCountsGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { organization_id: string; project_id: string; service_id: string }
            } & { json: OrganizationServiceLogCountsGetRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'bad_request' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { organization_id: string; project_id: string; service_id: string }
            } & { json: OrganizationServiceLogCountsGetRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'service_logs_disabled' }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: { organization_id: string; project_id: string; service_id: string }
            } & { json: OrganizationServiceLogCountsGetRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: { organization_id: string; project_id: string; service_id: string }
            } & { json: OrganizationServiceLogCountsGetRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'service_logs_backend_unavailable' }[]
            }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: {
              param: { organization_id: string; project_id: string; service_id: string }
            } & { json: OrganizationServiceLogCountsGetRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'service_logs_backend_timeout' }[]
            }
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/organization/:organization_id/project/:project_id/service/:service_id/logs': {
      $post:
        | {
            input: {
              param: { organization_id: string; project_id: string; service_id: string }
            } & { json: OrganizationServiceLogsGetRequestBody }
            output: OrganizationServiceLogsGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { organization_id: string; project_id: string; service_id: string }
            } & { json: OrganizationServiceLogsGetRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'bad_request' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { organization_id: string; project_id: string; service_id: string }
            } & { json: OrganizationServiceLogsGetRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'service_logs_disabled' }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: { organization_id: string; project_id: string; service_id: string }
            } & { json: OrganizationServiceLogsGetRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: { organization_id: string; project_id: string; service_id: string }
            } & { json: OrganizationServiceLogsGetRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'service_logs_backend_unavailable' }[]
            }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: {
              param: { organization_id: string; project_id: string; service_id: string }
            } & { json: OrganizationServiceLogsGetRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'service_logs_backend_timeout' }[]
            }
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/organization/:organization_id/invitation/:user_email': {
      $post: {
        input: { param: { organization_id: string; user_email: string } } & {
          json: OrganizationUserInvitationAcceptRequestBody
        }
        output: {}
        outputFormat: string
        status: 204
      }
      $delete: {
        input: { param: { organization_id: string; user_email: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/organization/:organization_id/invitation': {
      $get: {
        input: { param: { organization_id: string } }
        output: OrganizationUserInvitationsListResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { organization_id: string } } & { json: OrganizationUserInviteRequestBody }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/organization/:organization_id/project/:project_id/event-logs/download': {
      $post:
        | {
            input: { param: { organization_id: string; project_id: string } } & {
              json: ProjectEventLogsDownloadRequestBody
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { organization_id: string; project_id: string } } & {
              json: ProjectEventLogsDownloadRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'bad_request' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organization_id: string; project_id: string } } & {
              json: ProjectEventLogsDownloadRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'project_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organization_id: string; project_id: string } } & {
              json: ProjectEventLogsDownloadRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'event_logs_backend_unavailable' }[]
            }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { param: { organization_id: string; project_id: string } } & {
              json: ProjectEventLogsDownloadRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'event_logs_backend_timeout' }[]
            }
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/organization/:organization_id/project/:project_id/event-logs': {
      $post:
        | {
            input: { param: { organization_id: string; project_id: string } } & {
              json: ProjectEventLogsGetRequestBody
            }
            output: ProjectEventLogsGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; project_id: string } } & {
              json: ProjectEventLogsGetRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'bad_request' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organization_id: string; project_id: string } } & {
              json: ProjectEventLogsGetRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'project_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organization_id: string; project_id: string } } & {
              json: ProjectEventLogsGetRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'event_logs_backend_unavailable' }[]
            }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { param: { organization_id: string; project_id: string } } & {
              json: ProjectEventLogsGetRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'event_logs_backend_timeout' }[]
            }
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/organizations': {
      $post: {
        input: { json: UserOrganizationCreateRequestBody }
        output: UserOrganizationCreateResponse
        outputFormat: 'json'
        status: 200
      }
      $get: { input: {}; output: UserOrganizationsListResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/organization/:organization_id/application/vcs-integrations': {
      $get:
        | {
            input: { param: { organization_id: string } }
            output: VcsIntegrationListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/application/vcs-integrations/:vcs_integration_id/repositories/:remote_repository_id/branches': {
      $get:
        | {
            input: {
              param: {
                organization_id: string
                vcs_integration_id: string
                remote_repository_id: string
              }
            } & { query: { cursor?: string; limit?: unknown } }
            output: VcsIntegrationRepositoryBranchListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                organization_id: string
                vcs_integration_id: string
                remote_repository_id: string
              }
            } & { query: { cursor?: string; limit?: unknown } }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'organization_not_found' | 'vcs_integration_not_found'
              }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: {
                organization_id: string
                vcs_integration_id: string
                remote_repository_id: string
              }
            } & { query: { cursor?: string; limit?: unknown } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'internal_server_error' }[]
            }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: {
              param: {
                organization_id: string
                vcs_integration_id: string
                remote_repository_id: string
              }
            } & { query: { cursor?: string; limit?: unknown } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'invalid_vcs_type' }[]
            }
            outputFormat: 'json'
            status: 501
          }
    }
  } & {
    '/organization/:organization_id/application/vcs-integrations/:vcs_integration_id/repositories/:remote_repository_id/refs/:commit_sha/container-manifest-files': {
      $get:
        | {
            input: {
              param: {
                organization_id: string
                vcs_integration_id: string
                remote_repository_id: string
                commit_sha: string
              }
            }
            output: VcsIntegrationRepositoryContainerManifestFilesListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                organization_id: string
                vcs_integration_id: string
                remote_repository_id: string
                commit_sha: string
              }
            }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'organization_not_found' | 'vcs_integration_not_found'
              }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: {
                organization_id: string
                vcs_integration_id: string
                remote_repository_id: string
                commit_sha: string
              }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'internal_server_error' }[]
            }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: {
              param: {
                organization_id: string
                vcs_integration_id: string
                remote_repository_id: string
                commit_sha: string
              }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'invalid_vcs_type' }[]
            }
            outputFormat: 'json'
            status: 501
          }
    }
  } & {
    '/organization/:organization_id/application/vcs-integrations/:vcs_integration_id/repositories/:remote_repository_id/refs/:commit_sha/scan-container-manifest': {
      $post:
        | {
            input: {
              param: {
                organization_id: string
                vcs_integration_id: string
                remote_repository_id: string
                commit_sha: string
              }
            } & { json: VcsIntegrationRepositoryFileScanRequestBody }
            output: VcsIntegrationRepositoryFileScanResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                organization_id: string
                vcs_integration_id: string
                remote_repository_id: string
                commit_sha: string
              }
            } & { json: VcsIntegrationRepositoryFileScanRequestBody }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'organization_not_found' | 'vcs_integration_not_found'
              }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: {
                organization_id: string
                vcs_integration_id: string
                remote_repository_id: string
                commit_sha: string
              }
            } & { json: VcsIntegrationRepositoryFileScanRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'internal_server_error' }[]
            }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: {
              param: {
                organization_id: string
                vcs_integration_id: string
                remote_repository_id: string
                commit_sha: string
              }
            } & { json: VcsIntegrationRepositoryFileScanRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'invalid_vcs_type' }[]
            }
            outputFormat: 'json'
            status: 501
          }
    }
  } & {
    '/organization/:organization_id/application/vcs-integrations/:vcs_integration_id/repositories': {
      $get:
        | {
            input: { param: { organization_id: string; vcs_integration_id: string } } & {
              query: { cursor?: string; limit?: unknown; search?: string }
            }
            output: VcsIntegrationRepositoryListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; vcs_integration_id: string } } & {
              query: { cursor?: string; limit?: unknown; search?: string }
            }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?:
                  | 'vcs_integration_repository_pagination_parameters_conflict'
                  | 'vcs_integration_repository_search_too_long'
              }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organization_id: string; vcs_integration_id: string } } & {
              query: { cursor?: string; limit?: unknown; search?: string }
            }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'organization_not_found' | 'vcs_integration_not_found'
              }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organization_id: string; vcs_integration_id: string } } & {
              query: { cursor?: string; limit?: unknown; search?: string }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'internal_server_error' }[]
            }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { organization_id: string; vcs_integration_id: string } } & {
              query: { cursor?: string; limit?: unknown; search?: string }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'invalid_vcs_type' }[]
            }
            outputFormat: 'json'
            status: 501
          }
    }
  } & {
    '/card': {
      $post:
        | { input: {}; output: UserCreditCardAddResponse; outputFormat: 'json'; status: 200 }
        | {
            input: {}
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'retired_api_endpoint' }[]
            }
            outputFormat: 'json'
            status: 410
          }
      $get:
        | { input: {}; output: UserCreditCardsListResponse; outputFormat: 'json'; status: 200 }
        | {
            input: {}
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'retired_api_endpoint' }[]
            }
            outputFormat: 'json'
            status: 410
          }
    }
  } & {
    '/card/:card_id': {
      $delete:
        | {
            input: { param: { card_id: string } }
            output: UserCreditCardDeleteResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { card_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'retired_api_endpoint' }[]
            }
            outputFormat: 'json'
            status: 410
          }
      $put:
        | {
            input: { param: { card_id: string } }
            output: UserCreditCardUpdateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { card_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'retired_api_endpoint' }[]
            }
            outputFormat: 'json'
            status: 410
          }
    }
  } & {
    '/organization/:organization_id/permissions/:resource_type/:resource_id': {
      $get:
        | {
            input: {
              param: {
                organization_id: string
                resource_type: 'project' | 'organization' | 'organization_unit'
                resource_id: string
              }
            }
            output: PermissionsGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                organization_id: string
                resource_type: 'project' | 'organization' | 'organization_unit'
                resource_id: string
              }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'unsupported_resource_type' }[]
            }
            outputFormat: 'json'
            status: 400
          }
      $put:
        | {
            input: {
              param: {
                organization_id: string
                resource_type: 'project' | 'organization' | 'organization_unit'
                resource_id: string
              }
            } & { json: PermissionsSetRequestBody }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: {
              param: {
                organization_id: string
                resource_type: 'project' | 'organization' | 'organization_unit'
                resource_id: string
              }
            } & { json: PermissionsSetRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'unsupported_resource_type' }[]
            }
            outputFormat: 'json'
            status: 400
          }
      $patch:
        | {
            input: {
              param: {
                organization_id: string
                resource_type: 'project' | 'organization' | 'organization_unit'
                resource_id: string
              }
            } & { json: PermissionsUpdateRequestBody }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: {
              param: {
                organization_id: string
                resource_type: 'project' | 'organization' | 'organization_unit'
                resource_id: string
              }
            } & { json: PermissionsUpdateRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'unsupported_resource_type' }[]
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/project/:project/vpc-peering-connection-types': {
      $get: {
        input: { param: { project: string } }
        output: ListProjectVpcPeeringConnectionTypesResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/alerts': {
      $get: {
        input: { param: { project: string } }
        output: ProjectAlertsListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project': {
      $post:
        | {
            input: { json: ProjectCreateRequestBody }
            output: ProjectCreateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: ProjectCreateRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'project_already_exists' }[]
            }
            outputFormat: 'json'
            status: 409
          }
      $get: { input: {}; output: ProjectListResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/project/:project': {
      $delete: {
        input: { param: { project: string } }
        output: ProjectDeleteResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { project: string } }
        output: ProjectGetResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { project: string } } & { json: ProjectUpdateRequestBody }
        output: ProjectUpdateResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/download-sbom/:file_format/:download_cookie': {
      $get: {
        input: { param: { project: string; file_format: string; download_cookie: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/project/:project/generate-sbom-download-url/:file_format': {
      $get: {
        input: { param: { project: string; file_format: string } }
        output: ProjectGenerateSbomDownloadUrlResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/events': {
      $get: {
        input: { param: { project: string } }
        output: ProjectGetEventLogsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/invite': {
      $post: {
        input: { param: { project: string } }
        output: ProjectInviteResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/invite/:invite_verification_code': {
      $post: {
        input: { param: { project: string; invite_verification_code: string } }
        output: ProjectInviteAcceptResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/invite/:invited_email': {
      $delete: {
        input: { param: { project: string; invited_email: string } }
        output: ProjectInviteDeleteResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/privatelink-availability': {
      $get: {
        input: { param: { project: string } }
        output: ProjectPrivatelinkAvailabilityListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service-types/:service_type/plans': {
      $get: {
        input: { param: { project: string; service_type: string } }
        output: ProjectServicePlanListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/pricing/service-types/:service_type/plans/:service_plan/clouds/:cloud': {
      $get: {
        input: {
          param: { project: string; service_type: string; service_plan: string; cloud: string }
        }
        output: ProjectServicePlanPriceGetResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service-types/:service_type/plans/:service_plan': {
      $get: {
        input: { param: { project: string; service_type: string; service_plan: string } }
        output: ProjectServicePlanSpecsGetResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service-types/:service_type': {
      $get: {
        input: { param: { project: string; service_type: string } }
        output: ProjectServiceTypesGetResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service-types': {
      $get: {
        input: { param: { project: string } }
        output: ProjectServiceTypesListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/tags': {
      $get: {
        input: { param: { project: string } }
        output: ProjectTagsListResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { project: string } } & { json: ProjectTagsReplaceRequestBody }
        output: ProjectTagsReplaceResponse
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { project: string } } & { json: ProjectTagsUpdateRequestBody }
        output: ProjectTagsUpdateResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/users': {
      $get: {
        input: { param: { project: string } }
        output: ProjectUserListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/user/:user_email': {
      $delete: {
        input: { param: { project: string; user_email: string } }
        output: ProjectUserRemoveResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { project: string; user_email: string } }
        output: ProjectUserUpdateResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/vpcs': {
      $post: {
        input: { param: { project: string } } & { json: VpcCreateRequestBody }
        output: VpcCreateResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { project: string } }
        output: VpcListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/vpcs/:project_vpc_id': {
      $delete: {
        input: { param: { project: string; project_vpc_id: string } }
        output: VpcDeleteResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { project: string; project_vpc_id: string } }
        output: VpcGetResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/vpcs/:project_vpc_id/peering-connections': {
      $post: {
        input: { param: { project: string; project_vpc_id: string } } & {
          json: VpcPeeringConnectionCreateRequestBody
        }
        output: VpcPeeringConnectionCreateResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/vpcs/:project_vpc_id/peering-connections/peer-accounts/:peer_cloud_account/peer-vpcs/:peer_vpc': {
      $delete: {
        input: {
          param: {
            project: string
            project_vpc_id: string
            peer_cloud_account: string
            peer_vpc: string
          }
        }
        output: VpcPeeringConnectionDeleteResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/vpcs/:project_vpc_id/user-peer-network-cidrs': {
      $put: {
        input: { param: { project: string; project_vpc_id: string } } & {
          json: VpcPeeringConnectionUpdateRequestBody
        }
        output: VpcPeeringConnectionUpdateResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/vpcs/:project_vpc_id/peering-connections/peer-accounts/:peer_cloud_account/peer-vpcs/:peer_vpc/peer-regions/:peer_region': {
      $delete: {
        input: {
          param: {
            project: string
            project_vpc_id: string
            peer_cloud_account: string
            peer_vpc: string
            peer_region: string
          }
        }
        output: VpcPeeringConnectionWithRegionDeleteResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/vpcs/:project_vpc_id/peering-connections/peer-accounts/:peer_cloud_account/peer-resource-groups/:peer_resource_group/peer-vpcs/:peer_vpc': {
      $delete: {
        input: {
          param: {
            project: string
            project_vpc_id: string
            peer_cloud_account: string
            peer_resource_group: string
            peer_vpc: string
          }
        }
        output: VpcPeeringConnectionWithResourceGroupDeleteResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/vpcs/:project_vpc_id/peering-connections/refresh': {
      $post: {
        input: { param: { project: string; project_vpc_id: string } }
        output: VpcPeeringConnectionsRefreshResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/credits': {
      $post:
        | {
            input: { param: { project: string } }
            output: ProjectCreditsClaimResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'retired_api_endpoint' }[]
            }
            outputFormat: 'json'
            status: 410
          }
      $get:
        | {
            input: { param: { project: string } }
            output: ProjectCreditsListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'retired_api_endpoint' }[]
            }
            outputFormat: 'json'
            status: 410
          }
    }
  } & {
    '/project/:project/invoice/:invoice_number/:download_cookie': {
      $get:
        | {
            input: { param: { project: string; invoice_number: string; download_cookie: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { project: string; invoice_number: string; download_cookie: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'retired_api_endpoint' }[]
            }
            outputFormat: 'json'
            status: 410
          }
    }
  } & {
    '/project/:project/invoice': {
      $get:
        | {
            input: { param: { project: string } }
            output: ProjectInvoiceListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'retired_api_endpoint' }[]
            }
            outputFormat: 'json'
            status: 410
          }
    }
  } & {
    '/project/:project/kms/ca': {
      $get: {
        input: { param: { project: string } }
        output: ProjectKmsGetCAResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/secrets/cmks/:cmk_id/access_check': {
      $post:
        | {
            input: { param: { project: string; cmk_id: string } }
            output: CMKAccessCheckTriggerResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; cmk_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'invalid_cmk_id' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project: string; cmk_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'feature_not_enabled' }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project: string; cmk_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'project_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/project/:project/secrets/cmks/accessors': {
      $get:
        | {
            input: { param: { project: string } }
            output: CMKAccessorsListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'feature_not_enabled' }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'project_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/project/:project/secrets/cmks': {
      $post:
        | {
            input: { param: { project: string } } & { json: CMKCreateRequestBody }
            output: CMKCreateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string } } & { json: CMKCreateRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'feature_not_enabled' }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project: string } } & { json: CMKCreateRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'project_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { project: string } }
            output: CMKListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'feature_not_enabled' }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'project_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/project/:project/secrets/cmks/:cmk_id': {
      $delete:
        | {
            input: { param: { project: string; cmk_id: string } }
            output: CMKDeleteResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; cmk_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'invalid_cmk_id' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project: string; cmk_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'feature_not_enabled' }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project: string; cmk_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'project_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { project: string; cmk_id: string } }
            output: CMKGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; cmk_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'invalid_cmk_id' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project: string; cmk_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'feature_not_enabled' }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project: string; cmk_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'project_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: { param: { project: string; cmk_id: string } } & { json: CMKUpdateRequestBody }
            output: CMKUpdateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; cmk_id: string } } & { json: CMKUpdateRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'invalid_cmk_id' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project: string; cmk_id: string } } & { json: CMKUpdateRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'feature_not_enabled' }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project: string; cmk_id: string } } & { json: CMKUpdateRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'project_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/project/:project/secrets/cmks/:cmk_id/service_associations': {
      $get:
        | {
            input: { param: { project: string; cmk_id: string } }
            output: CMKServiceAssociationsListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; cmk_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'invalid_cmk_id' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project: string; cmk_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'feature_not_enabled' }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project: string; cmk_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'project_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/project/:project/service/:service_name/application/redeploy': {
      $post:
        | {
            input: { param: { project: string; service_name: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { project: string; service_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'invalid_service' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project: string; service_name: string } }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'user_role_not_allowed_to_perform_operation'
              }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project: string; service_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'invalid_service_type' }[]
            }
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/project/:project/service/:service_name/clickhouse/query': {
      $get: {
        input: { param: { project: string; service_name: string } }
        output: ServiceClickHouseCurrentQueriesResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { project: string; service_name: string } } & {
          json: ServiceClickHouseQueryRequestBody
        }
        output: ServiceClickHouseQueryResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/clickhouse/db': {
      $post: {
        input: { param: { project: string; service_name: string } } & {
          json: ServiceClickHouseDatabaseCreateRequestBody
        }
        output: ServiceClickHouseDatabaseCreateResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { project: string; service_name: string } }
        output: ServiceClickHouseDatabaseListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/clickhouse/db/:database': {
      $delete: {
        input: { param: { project: string; service_name: string; database: string } }
        output: ServiceClickHouseDatabaseDeleteResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/clickhouse/user/:user_uuid/password': {
      $put: {
        input: { param: { project: string; service_name: string; user_uuid: string } } & {
          json: ServiceClickHousePasswordResetRequestBody
        }
        output: ServiceClickHousePasswordResetResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/clickhouse/query/stats': {
      $get: {
        input: { param: { project: string; service_name: string } } & {
          query: {
            limit?: unknown
            offset?: unknown
            order_by?:
              | 'calls:asc'
              | 'calls:desc'
              | 'min_time:asc'
              | 'min_time:desc'
              | 'max_time:asc'
              | 'max_time:desc'
              | 'mean_time:asc'
              | 'mean_time:desc'
              | 'p95_time:asc'
              | 'p95_time:desc'
              | 'stddev_time:asc'
              | 'stddev_time:desc'
              | 'total_time:asc'
              | 'total_time:desc'
          }
        }
        output: ServiceClickHouseQueryStatsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/clickhouse/role/:role_uuid': {
      $delete: {
        input: { param: { project: string; service_name: string; role_uuid: string } }
        output: ServiceClickHouseRoleDeleteResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/clickhouse/role': {
      $get: {
        input: { param: { project: string; service_name: string } }
        output: ServiceClickHouseRoleListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/clickhouse/tiered-storage/summary': {
      $get: {
        input: { param: { project: string; service_name: string } }
        output: ServiceClickHouseTieredStorageSummaryResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/clickhouse/user': {
      $post: {
        input: { param: { project: string; service_name: string } } & {
          json: ServiceClickHouseUserCreateRequestBody
        }
        output: ServiceClickHouseUserCreateResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { project: string; service_name: string } }
        output: ServiceClickHouseUserListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/clickhouse/user/:user_uuid': {
      $delete: {
        input: { param: { project: string; service_name: string; user_uuid: string } }
        output: ServiceClickHouseUserDeleteResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/flink/application/:application_id/deployment/:deployment_id/cancel': {
      $post: {
        input: {
          param: {
            project: string
            service_name: string
            application_id: string
            deployment_id: string
          }
        }
        output: ServiceFlinkCancelApplicationDeploymentResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment/:deployment_id/cancel': {
      $post: {
        input: {
          param: {
            project: string
            service_name: string
            application_id: string
            deployment_id: string
          }
        }
        output: ServiceFlinkCancelJarApplicationDeploymentResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/flink/application': {
      $post: {
        input: { param: { project: string; service_name: string } } & {
          json: ServiceFlinkCreateApplicationRequestBody
        }
        output: ServiceFlinkCreateApplicationResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { project: string; service_name: string } }
        output: ServiceFlinkListApplicationsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/flink/application/:application_id/deployment': {
      $post: {
        input: { param: { project: string; service_name: string; application_id: string } } & {
          json: ServiceFlinkCreateApplicationDeploymentRequestBody
        }
        output: ServiceFlinkCreateApplicationDeploymentResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { project: string; service_name: string; application_id: string } }
        output: ServiceFlinkListApplicationDeploymentsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/flink/application/:application_id/version': {
      $post: {
        input: { param: { project: string; service_name: string; application_id: string } } & {
          json: ServiceFlinkCreateApplicationVersionRequestBody
        }
        output: ServiceFlinkCreateApplicationVersionResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/flink/jar_application': {
      $post: {
        input: { param: { project: string; service_name: string } } & {
          json: ServiceFlinkCreateJarApplicationRequestBody
        }
        output: ServiceFlinkCreateJarApplicationResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { project: string; service_name: string } }
        output: ServiceFlinkListJarApplicationsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment': {
      $post: {
        input: { param: { project: string; service_name: string; application_id: string } } & {
          json: ServiceFlinkCreateJarApplicationDeploymentRequestBody
        }
        output: ServiceFlinkCreateJarApplicationDeploymentResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { project: string; service_name: string; application_id: string } }
        output: ServiceFlinkListJarApplicationDeploymentsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/flink/jar_application/:application_id/version': {
      $post: {
        input: { param: { project: string; service_name: string; application_id: string } }
        output: ServiceFlinkCreateJarApplicationVersionResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/flink/application/:application_id': {
      $delete: {
        input: { param: { project: string; service_name: string; application_id: string } }
        output: ServiceFlinkDeleteApplicationResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { project: string; service_name: string; application_id: string } }
        output: ServiceFlinkGetApplicationResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { project: string; service_name: string; application_id: string } } & {
          json: ServiceFlinkUpdateApplicationRequestBody
        }
        output: ServiceFlinkUpdateApplicationResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/flink/application/:application_id/deployment/:deployment_id': {
      $delete: {
        input: {
          param: {
            project: string
            service_name: string
            application_id: string
            deployment_id: string
          }
        }
        output: ServiceFlinkDeleteApplicationDeploymentResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: {
          param: {
            project: string
            service_name: string
            application_id: string
            deployment_id: string
          }
        }
        output: ServiceFlinkGetApplicationDeploymentResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/flink/application/:application_id/version/:application_version_id': {
      $delete: {
        input: {
          param: {
            project: string
            service_name: string
            application_id: string
            application_version_id: string
          }
        }
        output: ServiceFlinkDeleteApplicationVersionResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: {
          param: {
            project: string
            service_name: string
            application_id: string
            application_version_id: string
          }
        }
        output: ServiceFlinkGetApplicationVersionResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/flink/jar_application/:application_id': {
      $delete: {
        input: { param: { project: string; service_name: string; application_id: string } }
        output: ServiceFlinkDeleteJarApplicationResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { project: string; service_name: string; application_id: string } }
        output: ServiceFlinkGetJarApplicationResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { project: string; service_name: string; application_id: string } } & {
          json: ServiceFlinkUpdateJarApplicationRequestBody
        }
        output: ServiceFlinkUpdateJarApplicationResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment/:deployment_id': {
      $delete: {
        input: {
          param: {
            project: string
            service_name: string
            application_id: string
            deployment_id: string
          }
        }
        output: ServiceFlinkDeleteJarApplicationDeploymentResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: {
          param: {
            project: string
            service_name: string
            application_id: string
            deployment_id: string
          }
        }
        output: ServiceFlinkGetJarApplicationDeploymentResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/flink/jar_application/:application_id/version/:application_version_id': {
      $delete: {
        input: {
          param: {
            project: string
            service_name: string
            application_id: string
            application_version_id: string
          }
        }
        output: ServiceFlinkDeleteJarApplicationVersionResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: {
          param: {
            project: string
            service_name: string
            application_id: string
            application_version_id: string
          }
        }
        output: ServiceFlinkGetJarApplicationVersionResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/flink/job/:job_id': {
      $get: {
        input: { param: { project: string; service_name: string; job_id: string } }
        output: ServiceFlinkJobDetailsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/flink/job': {
      $get: {
        input: { param: { project: string; service_name: string } }
        output: ServiceFlinkJobsListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/flink/overview': {
      $get: {
        input: { param: { project: string; service_name: string } }
        output: ServiceFlinkOverviewResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/flink/application/:application_id/deployment/:deployment_id/stop': {
      $post: {
        input: {
          param: {
            project: string
            service_name: string
            application_id: string
            deployment_id: string
          }
        }
        output: ServiceFlinkStopApplicationDeploymentResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment/:deployment_id/stop': {
      $post: {
        input: {
          param: {
            project: string
            service_name: string
            application_id: string
            deployment_id: string
          }
        }
        output: ServiceFlinkStopJarApplicationDeploymentResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/flink/application/:application_id/version/validate': {
      $post: {
        input: { param: { project: string; service_name: string; application_id: string } } & {
          json: ServiceFlinkValidateApplicationVersionRequestBody
        }
        output: ServiceFlinkValidateApplicationVersionResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/acl': {
      $post:
        | {
            input: { param: { project: string; service_name: string } } & {
              json: ServiceKafkaAclAddRequestBody
            }
            output: ServiceKafkaAclAddResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; service_name: string } } & {
              json: ServiceKafkaAclAddRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'service_acl_too_many' }[]
            }
            outputFormat: 'json'
            status: 400
          }
      $get:
        | {
            input: { param: { project: string; service_name: string } }
            output: ServiceKafkaAclListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; service_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'service_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/project/:project/service/:service_name/acl/:kafka_acl_id': {
      $delete:
        | {
            input: { param: { project: string; service_name: string; kafka_acl_id: string } }
            output: ServiceKafkaAclDeleteResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; service_name: string; kafka_acl_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'service_acl_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/project/:project/service/:service_name/connectors': {
      $post: {
        input: { param: { project: string; service_name: string } } & {
          json: ServiceKafkaConnectCreateConnectorRequestBody
        }
        output: ServiceKafkaConnectCreateConnectorResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { project: string; service_name: string } }
        output: ServiceKafkaConnectListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/connectors/:connector_name': {
      $delete: {
        input: { param: { project: string; service_name: string; connector_name: string } }
        output: ServiceKafkaConnectDeleteConnectorResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { project: string; service_name: string; connector_name: string } } & {
          json: ServiceKafkaConnectEditConnectorRequestBody
        }
        output: ServiceKafkaConnectEditConnectorResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/available-connectors': {
      $get: {
        input: { param: { project: string; service_name: string } }
        output: ServiceKafkaConnectGetAvailableConnectorsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/connector-plugins/:connector_name/configuration': {
      $get: {
        input: { param: { project: string; service_name: string; connector_name: string } }
        output: ServiceKafkaConnectGetConnectorConfigurationResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/connectors/:connector_name/status': {
      $get: {
        input: { param: { project: string; service_name: string; connector_name: string } }
        output: ServiceKafkaConnectGetConnectorStatusResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/connectors/:connector_name/pause': {
      $post: {
        input: { param: { project: string; service_name: string; connector_name: string } }
        output: ServiceKafkaConnectPauseConnectorResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/connectors/:connector_name/restart': {
      $post: {
        input: { param: { project: string; service_name: string; connector_name: string } }
        output: ServiceKafkaConnectRestartConnectorResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/connectors/:connector_name/tasks/:task_id/restart': {
      $post: {
        input: {
          param: { project: string; service_name: string; connector_name: string; task_id: string }
        }
        output: ServiceKafkaConnectRestartConnectorTaskResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/connectors/:connector_name/resume': {
      $post: {
        input: { param: { project: string; service_name: string; connector_name: string } }
        output: ServiceKafkaConnectResumeConnectorResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/connectors/:connector_name/stop': {
      $post: {
        input: { param: { project: string; service_name: string; connector_name: string } }
        output: ServiceKafkaConnectStopConnectorResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/validate-custom-plugin-classes': {
      $post:
        | {
            input: { param: { project: string; service_name: string } } & {
              json: ServiceKafkaConnectValidateCustomPluginClassesRequestBody
            }
            output: ServiceKafkaConnectValidateCustomPluginClassesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; service_name: string } } & {
              json: ServiceKafkaConnectValidateCustomPluginClassesRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'bad_request' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project: string; service_name: string } } & {
              json: ServiceKafkaConnectValidateCustomPluginClassesRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'permission_denied' }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project: string; service_name: string } } & {
              json: ServiceKafkaConnectValidateCustomPluginClassesRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'custom_plugin_file_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/project/:project/service/:service_name/kafka/acl': {
      $post:
        | {
            input: { param: { project: string; service_name: string } } & {
              json: ServiceKafkaNativeAclAddRequestBody
            }
            output: ServiceKafkaNativeAclAddResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; service_name: string } } & {
              json: ServiceKafkaNativeAclAddRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'service_acl_too_many' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project: string; service_name: string } } & {
              json: ServiceKafkaNativeAclAddRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'kafka_acl_not_supported' }[]
            }
            outputFormat: 'json'
            status: 409
          }
      $get:
        | {
            input: { param: { project: string; service_name: string } }
            output: ServiceKafkaNativeAclListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; service_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'service_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project: string; service_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'service_maintenance_required' }[]
            }
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/project/:project/service/:service_name/kafka/acl/:kafka_acl_id': {
      $delete:
        | {
            input: { param: { project: string; service_name: string; kafka_acl_id: string } }
            output: ServiceKafkaNativeAclDeleteResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; service_name: string; kafka_acl_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'service_acl_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { project: string; service_name: string; kafka_acl_id: string } }
            output: ServiceKafkaNativeAclGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; service_name: string; kafka_acl_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'service_acl_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/project/:project/service/:service_name/quota': {
      $post: {
        input: { param: { project: string; service_name: string } } & {
          json: ServiceKafkaQuotaCreateRequestBody
        }
        output: ServiceKafkaQuotaCreateResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { project: string; service_name: string } } & {
          query: { 'client-id'?: string; user?: string }
        }
        output: ServiceKafkaQuotaDeleteResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { project: string; service_name: string } }
        output: ServiceKafkaQuotaListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/quota/describe': {
      $get: {
        input: { param: { project: string; service_name: string } } & {
          query: { 'client-id'?: string; user?: string }
        }
        output: ServiceKafkaQuotaDescribeResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/kafka/tiered-storage/storage-usage/by-topic': {
      $get: {
        input: { param: { project: string; service_name: string } }
        output: ServiceKafkaTieredStorageStorageUsageByTopicResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/kafka/tiered-storage/storage-usage/total': {
      $get: {
        input: { param: { project: string; service_name: string } }
        output: ServiceKafkaTieredStorageStorageUsageTotalResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/kafka/tiered-storage/summary': {
      $get: {
        input: { param: { project: string; service_name: string } }
        output: ServiceKafkaTieredStorageSummaryResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/topic': {
      $post:
        | {
            input: { param: { project: string; service_name: string } } & {
              json: ServiceKafkaTopicCreateRequestBody
            }
            output: ServiceKafkaTopicCreateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; service_name: string } } & {
              json: ServiceKafkaTopicCreateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'kafka_topic_invalid_config' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project: string; service_name: string } } & {
              json: ServiceKafkaTopicCreateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'kafka_topic_already_exists' }[]
            }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { project: string; service_name: string } } & {
              json: ServiceKafkaTopicCreateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'kafka_service_unavailable' }[]
            }
            outputFormat: 'json'
            status: 503
          }
      $get: {
        input: { param: { project: string; service_name: string } }
        output: ServiceKafkaTopicListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/topic/:topic_name': {
      $delete:
        | {
            input: { param: { project: string; service_name: string; topic_name: string } }
            output: ServiceKafkaTopicDeleteResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; service_name: string; topic_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'kafka_topic_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project: string; service_name: string; topic_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'kafka_topic_reserved' }[]
            }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { project: string; service_name: string; topic_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'kafka_service_unavailable' }[]
            }
            outputFormat: 'json'
            status: 503
          }
      $get:
        | {
            input: { param: { project: string; service_name: string; topic_name: string } }
            output: ServiceKafkaTopicGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; service_name: string; topic_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'kafka_topic_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project: string; service_name: string; topic_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'kafka_topic_not_synchronized' }[]
            }
            outputFormat: 'json'
            status: 409
          }
      $put:
        | {
            input: { param: { project: string; service_name: string; topic_name: string } } & {
              json: ServiceKafkaTopicUpdateRequestBody
            }
            output: ServiceKafkaTopicUpdateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; service_name: string; topic_name: string } } & {
              json: ServiceKafkaTopicUpdateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'kafka_topic_invalid_config' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project: string; service_name: string; topic_name: string } } & {
              json: ServiceKafkaTopicUpdateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'kafka_topic_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project: string; service_name: string; topic_name: string } } & {
              json: ServiceKafkaTopicUpdateRequestBody
            }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'kafka_partition_reassignment_in_progress'
              }[]
            }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { project: string; service_name: string; topic_name: string } } & {
              json: ServiceKafkaTopicUpdateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'kafka_service_unavailable' }[]
            }
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/project/:project/service/:service_name/kafka/rest/topics/:topic_name/messages': {
      $post: {
        input: { param: { project: string; service_name: string; topic_name: string } } & {
          json: ServiceKafkaTopicMessageListRequestBody
        }
        output: ServiceKafkaTopicMessageListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/kafka/rest/topics/:topic_name/produce': {
      $post: {
        input: { param: { project: string; service_name: string; topic_name: string } } & {
          json: ServiceKafkaTopicMessageProduceRequestBody
        }
        output: ServiceKafkaTopicMessageProduceResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/kafka/schema-registry/acl': {
      $post:
        | {
            input: { param: { project: string; service_name: string } } & {
              json: ServiceSchemaRegistryAclAddRequestBody
            }
            output: ServiceSchemaRegistryAclAddResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; service_name: string } } & {
              json: ServiceSchemaRegistryAclAddRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'service_acl_too_many' }[]
            }
            outputFormat: 'json'
            status: 400
          }
      $get: {
        input: { param: { project: string; service_name: string } }
        output: ServiceSchemaRegistryAclListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/kafka/schema-registry/acl/:schema_registry_acl_id': {
      $delete: {
        input: { param: { project: string; service_name: string; schema_registry_acl_id: string } }
        output: ServiceSchemaRegistryAclDeleteResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/kafka/schema/compatibility/subjects/:subject_name/versions/:version_id': {
      $post: {
        input: {
          param: { project: string; service_name: string; subject_name: string; version_id: string }
        } & { json: ServiceSchemaRegistryCompatibilityRequestBody }
        output: ServiceSchemaRegistryCompatibilityResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/kafka/schema/config': {
      $get: {
        input: { param: { project: string; service_name: string } }
        output: ServiceSchemaRegistryGlobalConfigGetResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { project: string; service_name: string } } & {
          json: ServiceSchemaRegistryGlobalConfigPutRequestBody
        }
        output: ServiceSchemaRegistryGlobalConfigPutResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/kafka/schema/schemas/ids/:schema_id': {
      $get: {
        input: { param: { project: string; service_name: string; schema_id: string } }
        output: ServiceSchemaRegistrySchemaGetResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/kafka/schema/config/:subject_name': {
      $get: {
        input: { param: { project: string; service_name: string; subject_name: string } }
        output: ServiceSchemaRegistrySubjectConfigGetResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { project: string; service_name: string; subject_name: string } } & {
          json: ServiceSchemaRegistrySubjectConfigPutRequestBody
        }
        output: ServiceSchemaRegistrySubjectConfigPutResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name': {
      $delete: {
        input: { param: { project: string; service_name: string; subject_name: string } }
        output: ServiceSchemaRegistrySubjectDeleteResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions/:version_id': {
      $delete: {
        input: {
          param: { project: string; service_name: string; subject_name: string; version_id: string }
        }
        output: ServiceSchemaRegistrySubjectVersionDeleteResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: {
          param: { project: string; service_name: string; subject_name: string; version_id: string }
        }
        output: ServiceSchemaRegistrySubjectVersionGetResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions': {
      $post: {
        input: { param: { project: string; service_name: string; subject_name: string } } & {
          json: ServiceSchemaRegistrySubjectVersionPostRequestBody
        }
        output: ServiceSchemaRegistrySubjectVersionPostResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { project: string; service_name: string; subject_name: string } }
        output: ServiceSchemaRegistrySubjectVersionsGetResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions/:version_id/schema': {
      $get: {
        input: {
          param: { project: string; service_name: string; subject_name: string; version_id: string }
        }
        output: ServiceSchemaRegistrySubjectVersionSchemaGetResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/kafka/schema/subjects': {
      $get: {
        input: { param: { project: string; service_name: string } }
        output: ServiceSchemaRegistrySubjectsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/mirrormaker/replication-flows': {
      $post: {
        input: { param: { project: string; service_name: string } } & {
          json: ServiceKafkaMirrorMakerCreateReplicationFlowRequestBody
        }
        output: ServiceKafkaMirrorMakerCreateReplicationFlowResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { project: string; service_name: string } }
        output: ServiceKafkaMirrorMakerGetReplicationFlowsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/mirrormaker/replication-flows/:source_cluster/:target_cluster': {
      $delete: {
        input: {
          param: {
            project: string
            service_name: string
            source_cluster: string
            target_cluster: string
          }
        }
        output: ServiceKafkaMirrorMakerDeleteReplicationFlowResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: {
          param: {
            project: string
            service_name: string
            source_cluster: string
            target_cluster: string
          }
        }
        output: ServiceKafkaMirrorMakerGetReplicationFlowResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: {
          param: {
            project: string
            service_name: string
            source_cluster: string
            target_cluster: string
          }
        } & { json: ServiceKafkaMirrorMakerPatchReplicationFlowRequestBody }
        output: ServiceKafkaMirrorMakerPatchReplicationFlowResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/organization/:organization_id/project/:project/managed-agents/agent': {
      $post:
        | {
            input: { param: { organization_id: string; project: string } } & {
              json: ManagedAgentsAgentCreateRequestBody
            }
            output: ManagedAgentsAgentCreateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; project: string } } & {
              json: ManagedAgentsAgentCreateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'request_forbidden' }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organization_id: string; project: string } } & {
              json: ManagedAgentsAgentCreateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'request_already_exists' }[]
            }
            outputFormat: 'json'
            status: 409
          }
      $get:
        | {
            input: { param: { organization_id: string; project: string } }
            output: ManagedAgentsAgentListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; project: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'bad_request' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organization_id: string; project: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'request_forbidden' }[]
            }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/schedule': {
      $post:
        | {
            input: { param: { organization_id: string; project: string; agent_id: string } } & {
              json: ManagedAgentsAgentScheduleCreateRequestBody
            }
            output: ManagedAgentsAgentScheduleCreateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; project: string; agent_id: string } } & {
              json: ManagedAgentsAgentScheduleCreateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'bad_request' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organization_id: string; project: string; agent_id: string } } & {
              json: ManagedAgentsAgentScheduleCreateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'request_forbidden' }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organization_id: string; project: string; agent_id: string } } & {
              json: ManagedAgentsAgentScheduleCreateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'service_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/schedule/:schedule_id': {
      $patch:
        | {
            input: {
              param: {
                organization_id: string
                project: string
                agent_id: string
                schedule_id: string
              }
            } & { json: ManagedAgentsAgentScheduleUpdateRequestBody }
            output: ManagedAgentsAgentScheduleUpdateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                organization_id: string
                project: string
                agent_id: string
                schedule_id: string
              }
            } & { json: ManagedAgentsAgentScheduleUpdateRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'bad_request' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: {
                organization_id: string
                project: string
                agent_id: string
                schedule_id: string
              }
            } & { json: ManagedAgentsAgentScheduleUpdateRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'request_forbidden' }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: {
                organization_id: string
                project: string
                agent_id: string
                schedule_id: string
              }
            } & { json: ManagedAgentsAgentScheduleUpdateRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'service_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id': {
      $patch:
        | {
            input: { param: { organization_id: string; project: string; agent_id: string } } & {
              json: ManagedAgentsAgentUpdateRequestBody
            }
            output: ManagedAgentsAgentUpdateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; project: string; agent_id: string } } & {
              json: ManagedAgentsAgentUpdateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'request_forbidden' }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organization_id: string; project: string; agent_id: string } } & {
              json: ManagedAgentsAgentUpdateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'service_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/project/:project/managed-agents/environment/:environment/integration': {
      $post:
        | {
            input: { param: { organization_id: string; project: string; environment: string } } & {
              json: ManagedAgentsEnvIntegrationCreateRequestBody
            }
            output: ManagedAgentsEnvIntegrationCreateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; project: string; environment: string } } & {
              json: ManagedAgentsEnvIntegrationCreateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'bad_request' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organization_id: string; project: string; environment: string } } & {
              json: ManagedAgentsEnvIntegrationCreateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'request_forbidden' }[]
            }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/organization/:organization_id/project/:project/managed-agents/integration/catalog': {
      $get:
        | {
            input: { param: { organization_id: string; project: string } }
            output: ManagedAgentsIntegrationCatalogResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; project: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'request_forbidden' }[]
            }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/session/:session_id/message': {
      $get:
        | {
            input: {
              param: {
                organization_id: string
                project: string
                agent_id: string
                session_id: string
              }
            }
            output: ManagedAgentsMessageListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                organization_id: string
                project: string
                agent_id: string
                session_id: string
              }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'bad_request' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: {
                organization_id: string
                project: string
                agent_id: string
                session_id: string
              }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'request_forbidden' }[]
            }
            outputFormat: 'json'
            status: 403
          }
      $post:
        | {
            input: {
              param: {
                organization_id: string
                project: string
                agent_id: string
                session_id: string
              }
            } & { json: ManagedAgentsMessageSendRequestBody }
            output: ManagedAgentsMessageSendResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                organization_id: string
                project: string
                agent_id: string
                session_id: string
              }
            } & { json: ManagedAgentsMessageSendRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'request_forbidden' }[]
            }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/session': {
      $post:
        | {
            input: { param: { organization_id: string; project: string; agent_id: string } } & {
              json: ManagedAgentsSessionCreateRequestBody
            }
            output: ManagedAgentsSessionCreateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; project: string; agent_id: string } } & {
              json: ManagedAgentsSessionCreateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'request_forbidden' }[]
            }
            outputFormat: 'json'
            status: 403
          }
      $get:
        | {
            input: { param: { organization_id: string; project: string; agent_id: string } } & {
              query: { limit?: unknown }
            }
            output: ManagedAgentsSessionListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; project: string; agent_id: string } } & {
              query: { limit?: unknown }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'bad_request' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organization_id: string; project: string; agent_id: string } } & {
              query: { limit?: unknown }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'request_forbidden' }[]
            }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/account/:account_id/mysql/query/optimize': {
      $post:
        | {
            input: { param: { account_id: string } } & {
              json: MySQLAccountQueryOptimizeRequestBody
            }
            output: MySQLAccountQueryOptimizeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } } & {
              json: MySQLAccountQueryOptimizeRequestBody
            }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'optimization_failed' | 'unable_to_parse_query'
              }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { account_id: string } } & {
              json: MySQLAccountQueryOptimizeRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'account_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/mysql/database-metadata-query': {
      $get: {
        input: {}
        output: MySQLServiceDatabaseMetadataQueryResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/mysql/query/metadata-validate': {
      $post:
        | {
            input: { json: MySQLServiceMetadataValidateRequestBody }
            output: MySQLServiceMetadataValidateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: MySQLServiceMetadataValidateRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'metadata_validation_failed' }[]
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/project/:project/service/:service_name/mysql/query/stats': {
      $post: {
        input: { param: { project: string; service_name: string } } & {
          json: MySQLServiceQueryStatisticsRequestBody
        }
        output: MySQLServiceQueryStatisticsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/mysql/query/validate': {
      $post:
        | {
            input: { json: MySQLServiceQueryValidateRequestBody }
            output: MySQLServiceQueryValidateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: MySQLServiceQueryValidateRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'query_validation_failed' }[]
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/project/:project/service/:service_name/opensearch/acl': {
      $get: {
        input: { param: { project: string; service_name: string } }
        output: ServiceOpenSearchAclGetResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { project: string; service_name: string } } & {
          json: ServiceOpenSearchAclSetRequestBody
        }
        output: ServiceOpenSearchAclSetResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { project: string; service_name: string } } & {
          json: ServiceOpenSearchAclUpdateRequestBody
        }
        output: ServiceOpenSearchAclUpdateResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/opensearch/:index_pattern/_close': {
      $post:
        | {
            input: { param: { project: string; service_name: string; index_pattern: string } }
            output: ServiceOpenSearchIndexCloseResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; service_name: string; index_pattern: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'index_close_failed' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project: string; service_name: string; index_pattern: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'not_powered' }[]
            }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { project: string; service_name: string; index_pattern: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'opensearch_too_many_requests' }[]
            }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { project: string; service_name: string; index_pattern: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'opensearch_service_unavailable' }[]
            }
            outputFormat: 'json'
            status: 502
          }
    }
  } & {
    '/project/:project/service/:service_name/index/close_multiple': {
      $post:
        | {
            input: { param: { project: string; service_name: string } } & {
              json: ServiceOpenSearchIndexCloseMultipleRequestBody
            }
            output: ServiceOpenSearchIndexCloseMultipleResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; service_name: string } } & {
              json: ServiceOpenSearchIndexCloseMultipleRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'not_powered' }[]
            }
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/project/:project/service/:service_name/index/:index_pattern': {
      $delete:
        | {
            input: { param: { project: string; service_name: string; index_pattern: string } }
            output: ServiceOpenSearchIndexDeleteResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; service_name: string; index_pattern: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'opensearch_delete_system_index' }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project: string; service_name: string; index_pattern: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'index_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project: string; service_name: string; index_pattern: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'not_powered' }[]
            }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { project: string; service_name: string; index_pattern: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'opensearch_too_many_requests' }[]
            }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { project: string; service_name: string; index_pattern: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'opensearch_service_unavailable' }[]
            }
            outputFormat: 'json'
            status: 502
          }
    }
  } & {
    '/project/:project/service/:service_name/index': {
      $get:
        | {
            input: { param: { project: string; service_name: string } }
            output: ServiceOpenSearchIndexListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; service_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'not_powered' }[]
            }
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/project/:project/service/:service_name/opensearch/:index_pattern/_open': {
      $post:
        | {
            input: { param: { project: string; service_name: string; index_pattern: string } }
            output: ServiceOpenSearchIndexOpenResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; service_name: string; index_pattern: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'not_powered' }[]
            }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { project: string; service_name: string; index_pattern: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'opensearch_too_many_requests' }[]
            }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { project: string; service_name: string; index_pattern: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'opensearch_service_unavailable' }[]
            }
            outputFormat: 'json'
            status: 502
          }
    }
  } & {
    '/project/:project/service/:service_name/index/open_multiple': {
      $post:
        | {
            input: { param: { project: string; service_name: string } } & {
              json: ServiceOpenSearchIndexOpenMultipleRequestBody
            }
            output: ServiceOpenSearchIndexOpenMultipleResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; service_name: string } } & {
              json: ServiceOpenSearchIndexOpenMultipleRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'not_powered' }[]
            }
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/project/:project/service/:service_name/opensearch/security': {
      $get: {
        input: { param: { project: string; service_name: string } }
        output: ServiceOpenSearchSecurityGetResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/opensearch/security/admin': {
      $put: {
        input: { param: { project: string; service_name: string } } & {
          json: ServiceOpenSearchSecurityResetRequestBody
        }
        output: ServiceOpenSearchSecurityResetResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { project: string; service_name: string } } & {
          json: ServiceOpenSearchSecuritySetRequestBody
        }
        output: ServiceOpenSearchSecuritySetResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name': {
      $post:
        | {
            input: {
              param: {
                project: string
                service_name: string
                repository_name: string
                snapshot_name: string
              }
            } & { json: ServiceOpensearchCustomRepoCreateSnapshotRequestBody }
            output: ServiceOpensearchCustomRepoCreateSnapshotResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                project: string
                service_name: string
                repository_name: string
                snapshot_name: string
              }
            } & { json: ServiceOpensearchCustomRepoCreateSnapshotRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'snapshot_creation_failed' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: {
                project: string
                service_name: string
                repository_name: string
                snapshot_name: string
              }
            } & { json: ServiceOpensearchCustomRepoCreateSnapshotRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'repository_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: {
                project: string
                service_name: string
                repository_name: string
                snapshot_name: string
              }
            } & { json: ServiceOpensearchCustomRepoCreateSnapshotRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'not_powered' }[]
            }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              param: {
                project: string
                service_name: string
                repository_name: string
                snapshot_name: string
              }
            } & { json: ServiceOpensearchCustomRepoCreateSnapshotRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'opensearch_too_many_requests' }[]
            }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: {
              param: {
                project: string
                service_name: string
                repository_name: string
                snapshot_name: string
              }
            } & { json: ServiceOpensearchCustomRepoCreateSnapshotRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'opensearch_service_unavailable' }[]
            }
            outputFormat: 'json'
            status: 502
          }
      $delete:
        | {
            input: {
              param: {
                project: string
                service_name: string
                repository_name: string
                snapshot_name: string
              }
            }
            output: ServiceOpensearchCustomRepoDeleteSnapshotResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                project: string
                service_name: string
                repository_name: string
                snapshot_name: string
              }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'snapshot_deletion_failed' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: {
                project: string
                service_name: string
                repository_name: string
                snapshot_name: string
              }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'repository_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: {
                project: string
                service_name: string
                repository_name: string
                snapshot_name: string
              }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'not_powered' }[]
            }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              param: {
                project: string
                service_name: string
                repository_name: string
                snapshot_name: string
              }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'opensearch_too_many_requests' }[]
            }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: {
              param: {
                project: string
                service_name: string
                repository_name: string
                snapshot_name: string
              }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'opensearch_service_unavailable' }[]
            }
            outputFormat: 'json'
            status: 502
          }
      $get:
        | {
            input: {
              param: {
                project: string
                service_name: string
                repository_name: string
                snapshot_name: string
              }
            }
            output: ServiceOpensearchCustomRepoShowSnapshotResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                project: string
                service_name: string
                repository_name: string
                snapshot_name: string
              }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'repository_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: {
                project: string
                service_name: string
                repository_name: string
                snapshot_name: string
              }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'not_powered' }[]
            }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              param: {
                project: string
                service_name: string
                repository_name: string
                snapshot_name: string
              }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'opensearch_too_many_requests' }[]
            }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: {
              param: {
                project: string
                service_name: string
                repository_name: string
                snapshot_name: string
              }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'opensearch_service_unavailable' }[]
            }
            outputFormat: 'json'
            status: 502
          }
    }
  } & {
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/_all': {
      $get:
        | {
            input: { param: { project: string; service_name: string; repository_name: string } }
            output: ServiceOpensearchCustomRepoListSnapshotsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; service_name: string; repository_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'repository_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project: string; service_name: string; repository_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'not_powered' }[]
            }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { project: string; service_name: string; repository_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'opensearch_too_many_requests' }[]
            }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { project: string; service_name: string; repository_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'opensearch_service_unavailable' }[]
            }
            outputFormat: 'json'
            status: 502
          }
    }
  } & {
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/_verify': {
      $post:
        | {
            input: { param: { project: string; service_name: string; repository_name: string } }
            output: ServiceOpensearchCustomRepoNameVerifyResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; service_name: string; repository_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'snapshot_deletion_failed' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project: string; service_name: string; repository_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'repository_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project: string; service_name: string; repository_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'not_powered' }[]
            }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { project: string; service_name: string; repository_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'opensearch_too_many_requests' }[]
            }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { project: string; service_name: string; repository_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'opensearch_service_unavailable' }[]
            }
            outputFormat: 'json'
            status: 502
          }
    }
  } & {
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name/_restore': {
      $post:
        | {
            input: {
              param: {
                project: string
                service_name: string
                repository_name: string
                snapshot_name: string
              }
            } & { json: ServiceOpensearchCustomRepoRestoreSnapshotRequestBody }
            output: ServiceOpensearchCustomRepoRestoreSnapshotResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                project: string
                service_name: string
                repository_name: string
                snapshot_name: string
              }
            } & { json: ServiceOpensearchCustomRepoRestoreSnapshotRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'snapshot_restoration_failed' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: {
                project: string
                service_name: string
                repository_name: string
                snapshot_name: string
              }
            } & { json: ServiceOpensearchCustomRepoRestoreSnapshotRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'repository_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: {
                project: string
                service_name: string
                repository_name: string
                snapshot_name: string
              }
            } & { json: ServiceOpensearchCustomRepoRestoreSnapshotRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'not_powered' }[]
            }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              param: {
                project: string
                service_name: string
                repository_name: string
                snapshot_name: string
              }
            } & { json: ServiceOpensearchCustomRepoRestoreSnapshotRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'opensearch_too_many_requests' }[]
            }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: {
              param: {
                project: string
                service_name: string
                repository_name: string
                snapshot_name: string
              }
            } & { json: ServiceOpensearchCustomRepoRestoreSnapshotRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'opensearch_internal_server_error' }[]
            }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: {
              param: {
                project: string
                service_name: string
                repository_name: string
                snapshot_name: string
              }
            } & { json: ServiceOpensearchCustomRepoRestoreSnapshotRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'opensearch_service_unavailable' }[]
            }
            outputFormat: 'json'
            status: 502
          }
    }
  } & {
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name/_restore_check': {
      $post:
        | {
            input: {
              param: {
                project: string
                service_name: string
                repository_name: string
                snapshot_name: string
              }
            } & { json: ServiceOpensearchCustomRepoRestoreSnapshotCheckRequestBody }
            output: ServiceOpensearchCustomRepoRestoreSnapshotCheckResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                project: string
                service_name: string
                repository_name: string
                snapshot_name: string
              }
            } & { json: ServiceOpensearchCustomRepoRestoreSnapshotCheckRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'snapshot_restoration_failed' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: {
                project: string
                service_name: string
                repository_name: string
                snapshot_name: string
              }
            } & { json: ServiceOpensearchCustomRepoRestoreSnapshotCheckRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'repository_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: {
                project: string
                service_name: string
                repository_name: string
                snapshot_name: string
              }
            } & { json: ServiceOpensearchCustomRepoRestoreSnapshotCheckRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'not_powered' }[]
            }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              param: {
                project: string
                service_name: string
                repository_name: string
                snapshot_name: string
              }
            } & { json: ServiceOpensearchCustomRepoRestoreSnapshotCheckRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'opensearch_too_many_requests' }[]
            }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: {
              param: {
                project: string
                service_name: string
                repository_name: string
                snapshot_name: string
              }
            } & { json: ServiceOpensearchCustomRepoRestoreSnapshotCheckRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'opensearch_internal_server_error' }[]
            }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: {
              param: {
                project: string
                service_name: string
                repository_name: string
                snapshot_name: string
              }
            } & { json: ServiceOpensearchCustomRepoRestoreSnapshotCheckRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'opensearch_service_unavailable' }[]
            }
            outputFormat: 'json'
            status: 502
          }
    }
  } & {
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name/_status': {
      $get:
        | {
            input: {
              param: {
                project: string
                service_name: string
                repository_name: string
                snapshot_name: string
              }
            }
            output: ServiceOpensearchCustomRepoShowSnapshotStatusResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                project: string
                service_name: string
                repository_name: string
                snapshot_name: string
              }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'repository_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: {
                project: string
                service_name: string
                repository_name: string
                snapshot_name: string
              }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'not_powered' }[]
            }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              param: {
                project: string
                service_name: string
                repository_name: string
                snapshot_name: string
              }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'opensearch_too_many_requests' }[]
            }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: {
              param: {
                project: string
                service_name: string
                repository_name: string
                snapshot_name: string
              }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'opensearch_service_unavailable' }[]
            }
            outputFormat: 'json'
            status: 502
          }
    }
  } & {
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/_status': {
      $get:
        | {
            input: { param: { project: string; service_name: string; repository_name: string } }
            output: ServiceOpensearchCustomRepoSnapshotsInProgressResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; service_name: string; repository_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'repository_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project: string; service_name: string; repository_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'not_powered' }[]
            }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { project: string; service_name: string; repository_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'opensearch_too_many_requests' }[]
            }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { project: string; service_name: string; repository_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'opensearch_service_unavailable' }[]
            }
            outputFormat: 'json'
            status: 502
          }
    }
  } & {
    '/project/:project/service/:service_name/opensearch/_snapshot': {
      $get:
        | {
            input: { param: { project: string; service_name: string } }
            output: ServiceOpensearchListCustomReposResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; service_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'not_powered' }[]
            }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { project: string; service_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'opensearch_too_many_requests' }[]
            }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { project: string; service_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'opensearch_service_unavailable' }[]
            }
            outputFormat: 'json'
            status: 502
          }
    }
  } & {
    '/project/:project/service/:service_name/opensearch/_snapshot/restoration_in_progress': {
      $get:
        | {
            input: { param: { project: string; service_name: string } }
            output: ServiceOpensearchListRestorationsInProgressResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; service_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'repository_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project: string; service_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'not_powered' }[]
            }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { project: string; service_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'opensearch_too_many_requests' }[]
            }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { project: string; service_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'opensearch_service_unavailable' }[]
            }
            outputFormat: 'json'
            status: 502
          }
    }
  } & {
    '/project/:project/service/:service_name/opensearch/tiered-storage/summary': {
      $get:
        | {
            input: { param: { project: string; service_name: string } }
            output: ServiceOpensearchTieredStorageSummaryResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; service_name: string } }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'project_does_not_exist' | 'service_does_not_exist'
              }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/account/:account_id/pg/query/optimize': {
      $post:
        | {
            input: { param: { account_id: string } } & { json: PGAccountQueryOptimizeRequestBody }
            output: PGAccountQueryOptimizeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } } & { json: PGAccountQueryOptimizeRequestBody }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'optimization_failed' | 'unable_to_parse_query'
              }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { account_id: string } } & { json: PGAccountQueryOptimizeRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'account_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/project/:project/service/:service_name/pg/available-extensions': {
      $get: {
        input: { param: { project: string; service_name: string } }
        output: PGServiceAvailableExtensionsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/pg/database-metadata-query': {
      $get: {
        input: {}
        output: PGServiceDatabaseMetadataQueryResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/pg/query/metadata-validate': {
      $post:
        | {
            input: { json: PGServiceMetadataValidateRequestBody }
            output: PGServiceMetadataValidateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: PGServiceMetadataValidateRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'metadata_validation_failed' }[]
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/project/:project/service/:service_name/pg/query/stats': {
      $post: {
        input: { param: { project: string; service_name: string } } & {
          json: PGServiceQueryStatisticsRequestBody
        }
        output: PGServiceQueryStatisticsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/query/stats': {
      $post: {
        input: { param: { project: string; service_name: string } }
        output: PGServiceQueryStatisticsDeprecatedResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/pg/query/validate': {
      $post:
        | {
            input: { json: PGServiceQueryValidateRequestBody }
            output: PGServiceQueryValidateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: PGServiceQueryValidateRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'query_validation_failed' }[]
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/project/:project/service/:service_name/connection_pool': {
      $post: {
        input: { param: { project: string; service_name: string } } & {
          json: ServicePGBouncerCreateRequestBody
        }
        output: ServicePGBouncerCreateResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/connection_pool/:pool_name': {
      $delete: {
        input: { param: { project: string; service_name: string; pool_name: string } }
        output: ServicePGBouncerDeleteResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { project: string; service_name: string; pool_name: string } } & {
          json: ServicePGBouncerUpdateRequestBody
        }
        output: ServicePGBouncerUpdateResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/thanos/storage/summary': {
      $get:
        | {
            input: { param: { project: string; service_name: string } }
            output: ServiceThanosStorageSummaryResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; service_name: string } }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'project_does_not_exist' | 'service_does_not_exist'
              }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/project/:project/service_types': {
      $get: {
        input: { param: { project: string } }
        output: ListProjectServiceTypesResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/service_types': {
      $get: { input: {}; output: ListPublicServiceTypesResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/service_versions': {
      $get: {
        input: { query: { visible_until?: 'end-of-availability' | 'end-of-life' } }
        output: ListServiceVersionsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/tenants/:tenant/os-available-plugins': {
      $get:
        | {
            input: { param: { tenant: string } }
            output: OsAvailablePluginsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tenant: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'internal_server_error' }[]
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tenants/:tenant/pg-available-extensions': {
      $get: {
        input: { param: { tenant: string } }
        output: PgAvailableExtensionsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/logs': {
      $post: {
        input: { param: { project: string; service_name: string } } & {
          json: ProjectGetServiceLogsRequestBody
        }
        output: ProjectGetServiceLogsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/tags': {
      $get: {
        input: { param: { project: string; service_name: string } }
        output: ProjectServiceTagsListResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { project: string; service_name: string } } & {
          json: ProjectServiceTagsReplaceRequestBody
        }
        output: ProjectServiceTagsReplaceResponse
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { project: string; service_name: string } } & {
          json: ProjectServiceTagsUpdateRequestBody
        }
        output: ProjectServiceTagsUpdateResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/alerts': {
      $get: {
        input: { param: { project: string; service_name: string } }
        output: ServiceAlertsListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/backup_to_another_region/report': {
      $post: {
        input: { param: { project: string; service_name: string } } & {
          json: ServiceBackupToAnotherRegionReportRequestBody
        }
        output: ServiceBackupToAnotherRegionReportResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/backups': {
      $get: {
        input: { param: { project: string; service_name: string } }
        output: ServiceBackupsGetResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/query/cancel': {
      $post: {
        input: { param: { project: string; service_name: string } } & {
          json: ServiceCancelQueryRequestBody
        }
        output: ServiceCancelQueryResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service': {
      $post: {
        input: { param: { project: string } } & { json: ServiceCreateRequestBody }
        output: ServiceCreateResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { project: string } } & {
          query: { include_secrets?: string; view?: 'full' | 'basic' }
        }
        output: ServiceListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/rotate-internal-secrets': {
      $post:
        | {
            input: { param: { project: string; service_name: string } }
            output: ServiceDataHubRotateInternalSecretsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; service_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'service_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project: string; service_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'service_type_not_allowed' }[]
            }
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/project/:project/service/:service_name/rotate-secret-service-encryption-key': {
      $post:
        | {
            input: { param: { project: string; service_name: string } }
            output: ServiceDataHubRotateSecretServiceEncryptionKeyResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; service_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'service_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project: string; service_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'service_type_not_allowed' }[]
            }
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/project/:project/service/:service_name/rotate-token-service-secrets': {
      $post:
        | {
            input: { param: { project: string; service_name: string } }
            output: ServiceDataHubRotateTokenServiceSecretsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; service_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'service_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project: string; service_name: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'service_type_not_allowed' }[]
            }
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/project/:project/service/:service_name/db': {
      $post: {
        input: { param: { project: string; service_name: string } } & {
          json: ServiceDatabaseCreateRequestBody
        }
        output: ServiceDatabaseCreateResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { project: string; service_name: string } } & {
          query: { maxItems?: unknown; after?: string }
        }
        output: ServiceDatabaseListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/db/:dbname': {
      $delete: {
        input: { param: { project: string; service_name: string; dbname: string } }
        output: ServiceDatabaseDeleteResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name': {
      $delete: {
        input: { param: { project: string; service_name: string } }
        output: ServiceDeleteResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { project: string; service_name: string } } & {
          query: { include_secrets?: string }
        }
        output: ServiceGetResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { project: string; service_name: string } } & {
          query: { allow_unclean_poweroff?: string }
        } & { json: ServiceUpdateRequestBody }
        output: ServiceUpdateResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/enable-writes': {
      $post: {
        input: { param: { project: string; service_name: string } }
        output: ServiceEnableWritesResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/migration': {
      $get: {
        input: { param: { project: string; service_name: string } }
        output: ServiceGetMigrationStatusResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/maintenance/start': {
      $put: {
        input: { param: { project: string; service_name: string } }
        output: ServiceMaintenanceStartResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/metrics': {
      $post: {
        input: { param: { project: string; service_name: string } } & {
          json: ServiceMetricsFetchRequestBody
        }
        output: ServiceMetricsFetchResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/privatelink/aws/connections': {
      $get: {
        input: { param: { project: string; service_name: string } }
        output: ServicePrivatelinkAWSConnectionListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/privatelink/aws': {
      $post: {
        input: { param: { project: string; service_name: string } } & {
          json: ServicePrivatelinkAWSCreateRequestBody
        }
        output: ServicePrivatelinkAWSCreateResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { project: string; service_name: string } }
        output: ServicePrivatelinkAWSDeleteResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { project: string; service_name: string } }
        output: ServicePrivatelinkAWSGetResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { project: string; service_name: string } } & {
          json: ServicePrivatelinkAWSUpdateRequestBody
        }
        output: ServicePrivatelinkAWSUpdateResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/privatelink/azure/connections/:privatelink_connection_id/approve': {
      $post: {
        input: {
          param: { project: string; service_name: string; privatelink_connection_id: string }
        }
        output: ServicePrivatelinkAzureConnectionApprovalResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/privatelink/azure/connections': {
      $get: {
        input: { param: { project: string; service_name: string } }
        output: ServicePrivatelinkAzureConnectionListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/privatelink/azure/connections/:privatelink_connection_id': {
      $put: {
        input: {
          param: { project: string; service_name: string; privatelink_connection_id: string }
        } & { json: ServicePrivatelinkAzureConnectionUpdateRequestBody }
        output: ServicePrivatelinkAzureConnectionUpdateResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/privatelink/azure': {
      $post: {
        input: { param: { project: string; service_name: string } } & {
          json: ServicePrivatelinkAzureCreateRequestBody
        }
        output: ServicePrivatelinkAzureCreateResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { project: string; service_name: string } }
        output: ServicePrivatelinkAzureDeleteResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { project: string; service_name: string } }
        output: ServicePrivatelinkAzureGetResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { project: string; service_name: string } } & {
          json: ServicePrivatelinkAzureUpdateRequestBody
        }
        output: ServicePrivatelinkAzureUpdateResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/privatelink/azure/refresh': {
      $post: {
        input: { param: { project: string; service_name: string } }
        output: ServicePrivatelinkAzureRefreshResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/privatelink/google/connections/:privatelink_connection_id/approve': {
      $post: {
        input: {
          param: { project: string; service_name: string; privatelink_connection_id: string }
        } & { json: ServicePrivatelinkGoogleConnectionCreateRequestBody }
        output: ServicePrivatelinkGoogleConnectionCreateResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/privatelink/google/connections': {
      $get: {
        input: { param: { project: string; service_name: string } }
        output: ServicePrivatelinkGoogleConnectionListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/privatelink/google': {
      $post: {
        input: { param: { project: string; service_name: string } }
        output: ServicePrivatelinkGoogleCreateResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { project: string; service_name: string } }
        output: ServicePrivatelinkGoogleDeleteResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { project: string; service_name: string } }
        output: ServicePrivatelinkGoogleGetResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/privatelink/google/refresh': {
      $post: {
        input: { param: { project: string; service_name: string } }
        output: ServicePrivatelinkGoogleRefreshResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/query/activity': {
      $post: {
        input: { param: { project: string; service_name: string } } & {
          json: ServiceQueryActivityRequestBody
        }
        output: ServiceQueryActivityResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/query/stats/reset': {
      $put: {
        input: { param: { project: string; service_name: string } }
        output: ServiceQueryStatisticsResetResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/service_type': {
      $patch:
        | {
            input: { param: { project: string; service_name: string } } & {
              json: ServiceServiceTypeUpdateRequestBody
            }
            output: ServiceServiceTypeUpdateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; service_name: string } } & {
              json: ServiceServiceTypeUpdateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'service_type_not_allowed' }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project: string; service_name: string } } & {
              json: ServiceServiceTypeUpdateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'service_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project: string; service_name: string } } & {
              json: ServiceServiceTypeUpdateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'service_maintenance_required' }[]
            }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { project: string; service_name: string } } & {
              json: ServiceServiceTypeUpdateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'retired_api_endpoint' }[]
            }
            outputFormat: 'json'
            status: 410
          }
    }
  } & {
    '/project/:project/service/:service_name/task': {
      $post: {
        input: { param: { project: string; service_name: string } } & {
          json: ServiceTaskCreateRequestBody
        }
        output: ServiceTaskCreateResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/task/:task_id': {
      $get: {
        input: { param: { project: string; service_name: string; task_id: string } }
        output: ServiceTaskGetResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/user': {
      $post: {
        input: { param: { project: string; service_name: string } } & {
          json: ServiceUserCreateRequestBody
        }
        output: ServiceUserCreateResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/user/:service_username': {
      $put: {
        input: { param: { project: string; service_name: string; service_username: string } } & {
          json: ServiceUserCredentialsModifyRequestBody
        }
        output: ServiceUserCredentialsModifyResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { project: string; service_name: string; service_username: string } }
        output: ServiceUserDeleteResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { project: string; service_name: string; service_username: string } } & {
          query: { include_secrets?: string }
        }
        output: ServiceUserGetResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/user/:service_username/credentials/reset': {
      $put: {
        input: { param: { project: string; service_name: string; service_username: string } }
        output: ServiceUserCredentialsResetResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/integration': {
      $post: {
        input: { param: { project: string } } & { json: ServiceIntegrationCreateRequestBody }
        output: ServiceIntegrationCreateResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/integration/:integration_id': {
      $delete: {
        input: { param: { project: string; integration_id: string } }
        output: ServiceIntegrationDeleteResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { project: string; integration_id: string } }
        output: ServiceIntegrationGetResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { project: string; integration_id: string } } & {
          json: ServiceIntegrationUpdateRequestBody
        }
        output: ServiceIntegrationUpdateResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/integration_endpoint': {
      $post: {
        input: { param: { project: string } } & {
          json: ServiceIntegrationEndpointCreateRequestBody
        }
        output: ServiceIntegrationEndpointCreateResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { project: string } }
        output: ServiceIntegrationEndpointListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/integration_endpoint/:integration_endpoint_id': {
      $delete: {
        input: { param: { project: string; integration_endpoint_id: string } }
        output: ServiceIntegrationEndpointDeleteResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { project: string; integration_endpoint_id: string } } & {
          query: { include_secrets?: string }
        }
        output: ServiceIntegrationEndpointGetResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { project: string; integration_endpoint_id: string } } & {
          json: ServiceIntegrationEndpointUpdateRequestBody
        }
        output: ServiceIntegrationEndpointUpdateResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/integration_endpoint_types': {
      $get: {
        input: { param: { project: string } }
        output: ServiceIntegrationEndpointTypesResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/service/:service_name/integration': {
      $get: {
        input: { param: { project: string; service_name: string } }
        output: ServiceIntegrationListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/integration_types': {
      $get: {
        input: { param: { project: string } }
        output: ServiceIntegrationTypesResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/static-ips/:static_ip_address_id/association': {
      $post: {
        input: { param: { project: string; static_ip_address_id: string } } & {
          json: ProjectStaticIPAssociateRequestBody
        }
        output: ProjectStaticIPAssociateResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { project: string; static_ip_address_id: string } }
        output: ProjectStaticIPDissociateResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/static-ip-availability': {
      $get: {
        input: { param: { project: string } }
        output: ProjectStaticIPAvailabilityListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/project/:project/static-ips/:static_ip_address_id': {
      $patch: {
        input: { param: { project: string; static_ip_address_id: string } } & {
          json: ProjectStaticIPPatchRequestBody
        }
        output: ProjectStaticIPPatchResponse
        outputFormat: 'json'
        status: 200
      }
      $delete:
        | {
            input: { param: { project: string; static_ip_address_id: string } }
            output: StaticIPDeleteResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; static_ip_address_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'project_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/project/:project/static-ips': {
      $post: {
        input: { param: { project: string } } & { json: StaticIPCreateRequestBody }
        output: StaticIPCreateResponse
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { project: string } }
        output: StaticIPListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/organization/:organization_id/upgrade-pipeline/steps': {
      $post:
        | {
            input: { param: { organization_id: string } } & {
              json: UpgradePipelineStepCreateRequestBody
            }
            output: UpgradePipelineStepCreateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string } } & {
              json: UpgradePipelineStepCreateRequestBody
            }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'upgrade_pipeline_not_enabled_for_project'
              }[]
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organization_id: string } } & {
              json: UpgradePipelineStepCreateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'project_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organization_id: string } } & {
              json: UpgradePipelineStepCreateRequestBody
            }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'upgrade_step_destination_already_has_source'
              }[]
            }
            outputFormat: 'json'
            status: 409
          }
      $get:
        | {
            input: { param: { organization_id: string } } & {
              query: {
                cursor?: string
                limit?: unknown
                source_project_name?: string
                source_service_name?: string
                destination_project_name?: string
                destination_service_name?: string
              }
            }
            output: UpgradePipelineStepListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string } } & {
              query: {
                cursor?: string
                limit?: unknown
                source_project_name?: string
                source_service_name?: string
                destination_project_name?: string
                destination_service_name?: string
              }
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/upgrade-pipeline/steps/:step_id': {
      $delete:
        | {
            input: { param: { organization_id: string; step_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { organization_id: string; step_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'upgrade_step_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { organization_id: string; step_id: string } }
            output: UpgradePipelineStepGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; step_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'upgrade_step_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
      $patch:
        | {
            input: { param: { organization_id: string; step_id: string } } & {
              json: UpgradePipelineStepUpdateRequestBody
            }
            output: UpgradePipelineStepUpdateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; step_id: string } } & {
              json: UpgradePipelineStepUpdateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'upgrade_step_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/project/:project/service/:service_name/upgrade-validation': {
      $post:
        | {
            input: { param: { project: string; service_name: string } } & {
              json: UpgradePipelineStepValidateRequestBody
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { project: string; service_name: string } } & {
              json: UpgradePipelineStepValidateRequestBody
            }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'project_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project: string; service_name: string } } & {
              json: UpgradePipelineStepValidateRequestBody
            }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?: 'upgrade_step_validation_not_possible_due_to_service_state'
              }[]
            }
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/access_token': {
      $post: {
        input: { json: AccessTokenCreateRequestBody }
        output: AccessTokenCreateResponse
        outputFormat: 'json'
        status: 200
      }
      $get: { input: {}; output: AccessTokenListResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/access_token/:token_prefix': {
      $delete: {
        input: { param: { token_prefix: string } }
        output: AccessTokenRevokeResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { token_prefix: string } } & { json: AccessTokenUpdateRequestBody }
        output: AccessTokenUpdateResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/me/password_strength': {
      $post: {
        input: { json: CheckPasswordStrengthExistingUserRequestBody }
        output: CheckPasswordStrengthExistingUserResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/user/password_strength': {
      $post: {
        input: { json: CheckPasswordStrengthNewUserRequestBody }
        output: CheckPasswordStrengthNewUserResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/organization/:organization_id/user/:member_user_id/user-groups': {
      $get: {
        input: { param: { organization_id: string; member_user_id: string } }
        output: OrganizationMemberGroupsListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/organization/:organization_id/user/:member_user_id/permissions': {
      $get:
        | {
            input: { param: { organization_id: string; member_user_id: string } }
            output: OrganizationMemberPermissionsListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: string; member_user_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'organization_not_found' }[]
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/organization/:organization_id/user/:member_user_id/authentication_methods': {
      $get: {
        input: { param: { organization_id: string; member_user_id: string } }
        output: OrganizationUserAuthenticationMethodsListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/organization/:organization_id/user/:member_user_id': {
      $delete:
        | {
            input: { param: { organization_id: string; member_user_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { organization_id: string; member_user_id: string } }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?:
                  | 'cannot_remove_managed_users_from_organization'
                  | 'organization_must_have_one_super_admin'
              }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organization_id: string; member_user_id: string } }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'action_forbidden_for_managed_users' }[]
            }
            outputFormat: 'json'
            status: 403
          }
      $get: {
        input: { param: { organization_id: string; member_user_id: string } }
        output: OrganizationUserGetResponse
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { organization_id: string; member_user_id: string } } & {
          json: OrganizationUserUpdateRequestBody
        }
        output: OrganizationUserUpdateResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/organization/:organization_id/user': {
      $get: {
        input: { param: { organization_id: string } } & {
          query: { include_application_users?: string }
        }
        output: OrganizationUserListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/organization/:organization_id/user/:member_user_id/reset_password': {
      $post: {
        input: { param: { organization_id: string; member_user_id: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/organization/:organization_id/user/:member_user_id/access-token/:token_prefix': {
      $delete: {
        input: { param: { organization_id: string; member_user_id: string; token_prefix: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/organization/:organization_id/user/:member_user_id/access-tokens': {
      $get: {
        input: { param: { organization_id: string; member_user_id: string } }
        output: OrganizationUserTokensListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/me/2fa': {
      $put: {
        input: { json: TwoFactorAuthConfigureRequestBody }
        output: TwoFactorAuthConfigureResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/me/2fa/otp': {
      $put: {
        input: { json: TwoFactorAuthConfigureOTPRequestBody }
        output: TwoFactorAuthConfigureOTPResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/user/:user_id': {
      $delete:
        | { input: { param: { user_id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { user_id: string } }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?:
                  | 'cannot_delete_active_managed_users'
                  | 'cannot_delete_users_with_organizations_memberships'
              }[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { user_id: string } }
            output: {
              message?: string
              errors?: {
                message?: string
                error_code?:
                  | 'action_forbidden_for_managed_users'
                  | 'action_forbidden_on_application_users'
                  | 'action_forbidden_on_unmanaged_users'
                  | 'user_not_organization_admin'
              }[]
            }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/me/account/invites/accept': {
      $post: {
        input: {}
        output: UserAccountInvitesAcceptResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/me/account/invites': {
      $get: { input: {}; output: UserAccountInvitesListResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/me/account/invites/reject': {
      $post: {
        input: {}
        output: UserAccountInvitesRejectResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/userauth': {
      $post:
        | {
            input: { json: UserAuthRequestBody }
            output: UserAuthResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: UserAuthRequestBody }
            output: {
              message?: string
              errors?: { message?: string; error_code?: 'user_deactivated' }[]
            }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/userauth/login_options': {
      $post: {
        input: { json: UserAuthLoginOptionsRequestBody }
        output: UserAuthLoginOptionsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/me/authentication_methods/:user_authentication_method_id': {
      $delete: {
        input: { param: { user_authentication_method_id: string } }
        output: UserAuthenticationMethodDeleteResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/me/authentication_methods': {
      $get: {
        input: {}
        output: UserAuthenticationMethodsListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/me/expire_tokens': {
      $post: { input: {}; output: UserExpireTokensResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/me': {
      $get: { input: {}; output: UserInfoResponse; outputFormat: 'json'; status: 200 }
      $patch: {
        input: { json: UserUpdateRequestBody }
        output: UserUpdateResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/me/logout': {
      $post: { input: {}; output: UserLogoutResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/me/password': {
      $put: {
        input: { json: UserPasswordChangeRequestBody }
        output: UserPasswordChangeResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/user/password_reset/:verification_code': {
      $post: {
        input: { param: { verification_code: string } } & { json: UserPasswordResetRequestBody }
        output: UserPasswordResetResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/user/password_reset_request': {
      $post: {
        input: { json: UserPasswordResetRequestRequestBody }
        output: UserPasswordResetRequestResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/user/verify_email/:verification_code': {
      $post: {
        input: { param: { verification_code: string } }
        output: UserVerifyEmailResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/user/credit_code/:credit_code': {
      $get: {
        input: { param: { credit_code: string } }
        output: ValidateCreditCodeResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/me/referral/validation/:referral_code': {
      $get: {
        input: { param: { referral_code: string } }
        output: ValidateReferralCodeResponse
        outputFormat: 'json'
        status: 200
      }
    }
  },
  '/'
>
export default routes
