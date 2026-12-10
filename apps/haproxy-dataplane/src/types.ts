type Endpoint = { description?: string; title?: string; url?: string }
type Endpoints = Endpoint[]
type Error = { code: number | null; message: string | null }
type Health = { haproxy?: 'up' | 'down' | 'unknown' }
type Info = {
  api?: { build_date?: string; version?: string }
  system?: {
    cpu_info?: { model?: string; num_cpus?: number }
    hostname?: string
    mem_info?: { dataplaneapi_memory?: number; free_memory?: number; total_memory?: number }
    os_string?: string
    time?: number
    uptime?: number | null
  }
}
type AwsFilters = { key: string; value: string }
type AwsRegion = {
  access_key_id?: string
  allowlist?: AwsFilters[]
  denylist?: AwsFilters[]
  description?: string
  enabled: boolean
  id?: string | null
  ipv4_address: 'private' | 'public'
  name: string
  region: string
  retry_timeout: number
  secret_access_key?: string
  server_slots_base?: number
  server_slots_growth_increment?: number
  server_slots_growth_type?: 'linear' | 'exponential'
}
type AwsRegions = AwsRegion[]
type Consul = {
  address: string
  defaults?: string
  description?: string
  enabled: boolean
  health_check_policy?: 'none' | 'any' | 'all' | 'min'
  health_check_policy_min?: number
  id?: string | null
  mode?: 'http' | 'https'
  name?: string
  namespace?: string
  port: number
  retry_timeout: number
  server_slots_base?: number
  server_slots_growth_increment?: number
  server_slots_growth_type?: 'linear' | 'exponential'
  service_allowlist?: string[]
  service_denylist?: string[]
  service_name_regexp?: string
  token?: string
}
type Consuls = Consul[]
type AcmeProvider = {
  account_key?: string
  acme_provider?: string
  acme_vars?: { [key: string]: string }
  bits?: number | null
  challenge?: 'http-01' | 'dns-01' | 'dns-persist-01'
  challenge_ready?: ('cli' | 'dns' | 'none')[]
  contact?: string
  curves?: string
  directory: string
  dns_delay?: number | null
  dns_timeout?: number | null
  eab_key_id?: string
  eab_mac_alg?: 'HS256' | 'HS384' | 'HS512'
  eab_mac_key?: string
  keytype?: 'RSA' | 'ECDSA'
  map?: string
  metadata?: { [key: string]: { [key: string]: unknown } }
  name: string
  profile?: string
  reuse_key?: 'enabled' | 'disabled'
}
type AcmeProviders = AcmeProvider[]
type Balance = {
  algorithm:
    | 'first'
    | 'hash'
    | 'hdr'
    | 'leastconn'
    | 'random'
    | 'rdp-cookie'
    | 'roundrobin'
    | 'source'
    | 'static-rr'
    | 'uri'
    | 'url_param'
  hash_expression?: string
  hdr_name?: string
  hdr_use_domain_only?: boolean
  random_draws?: number
  rdp_cookie_name?: string
  uri_depth?: number
  uri_len?: number
  uri_path_only?: boolean
  uri_whole?: boolean
  url_param?: string
  url_param_check_post?: number
  url_param_max_wait?: number
}
type Compression = {
  'algo-req'?: 'identity' | 'gzip' | 'deflate' | 'raw-deflate'
  algorithms?: ('identity' | 'gzip' | 'deflate' | 'raw-deflate')[]
  'algos-res'?: ('identity' | 'gzip' | 'deflate' | 'raw-deflate')[]
  direction?: 'request' | 'response' | 'both'
  minsize_req?: number
  minsize_res?: number
  offload?: boolean
  types?: string[]
  'types-req'?: string[]
  'types-res'?: string[]
}
type Cookie = {
  attr?: { value?: string }[]
  domain?: { value?: string }[]
  dynamic?: boolean
  httponly?: boolean
  indirect?: boolean
  maxidle?: number
  maxlife?: number
  name: string
  nocache?: boolean
  postonly?: boolean
  preserve?: boolean
  secure?: boolean
  type?: 'rewrite' | 'insert' | 'prefix'
}
type Decompression = {
  algos_req?: ('uslz-auto' | 'gzip' | 'deflate' | 'raw-deflate')[]
  algos_res?: ('uslz-auto' | 'gzip' | 'deflate' | 'raw-deflate')[]
  mode_req?: 'none' | 'auto' | 'always'
  mode_res?: 'none' | 'auto' | 'always'
}
type ServerParams = {
  'agent-addr'?: string
  'agent-check'?: 'enabled' | 'disabled'
  'agent-inter'?: number | null
  'agent-port'?: number | null
  'agent-send'?: string
  allow_0rtt?: boolean
  alpn?: string
  backup?: 'enabled' | 'disabled'
  cc?: string
  check?: 'enabled' | 'disabled'
  'check-pool-conn-name'?: string
  'check-reuse-pool'?: 'enabled' | 'disabled'
  'check-send-proxy'?: 'enabled' | 'disabled'
  'check-sni'?: string
  'check-ssl'?: 'enabled' | 'disabled'
  check_alpn?: string
  check_proto?: string
  check_sni_auto?: 'enabled' | 'disabled'
  check_via_socks4?: 'enabled' | 'disabled'
  ciphers?: string
  ciphersuites?: string
  client_sigalgs?: string
  cookie?: string
  crl_file?: string
  curves?: string
  downinter?: number | null
  error_limit?: number
  fall?: number | null
  fastinter?: number | null
  force_sslv3?: 'enabled' | 'disabled'
  force_tlsv10?: 'enabled' | 'disabled'
  force_tlsv11?: 'enabled' | 'disabled'
  force_tlsv12?: 'enabled' | 'disabled'
  force_tlsv13?: 'enabled' | 'disabled'
  guid?: string
  hash_key?: string
  health_check_address?: string
  health_check_port?: number | null
  healthcheck?: string
  http_hardening?: string
  idle_ping?: number | null
  'init-addr'?: string | null
  'init-state'?: 'fully-up' | 'up' | 'down' | 'fully-down'
  inter?: number | null
  ktls?: 'on' | 'off'
  'log-bufsize'?: number | null
  log_proto?: 'legacy' | 'octet-count'
  maintenance?: 'enabled' | 'disabled'
  max_reuse?: number | null
  maxconn?: number | null
  maxqueue?: number | null
  minconn?: number | null
  namespace?: string
  no_sslv3?: 'enabled' | 'disabled'
  no_tlsv10?: 'enabled' | 'disabled'
  no_tlsv11?: 'enabled' | 'disabled'
  no_tlsv12?: 'enabled' | 'disabled'
  no_tlsv13?: 'enabled' | 'disabled'
  no_verifyhost?: 'enabled' | 'disabled'
  npn?: string
  observe?: 'layer4' | 'layer7'
  'on-error'?: 'fastinter' | 'fail-check' | 'sudden-death' | 'mark-down'
  'on-marked-down'?: 'shutdown-sessions'
  'on-marked-up'?: 'shutdown-backup-sessions'
  pha?: 'enabled' | 'disabled'
  pool_conn_name?: string
  pool_low_conn?: number | null
  pool_max_conn?: number | null
  pool_purge_delay?: number | null
  proto?: string
  'proxy-v2-options'?: (
    | 'authority'
    | 'cert-cn'
    | 'cert-key'
    | 'cert-sig'
    | 'crc32c'
    | 'ssl'
    | 'ssl-cipher'
    | 'unique-id'
  )[]
  'quic-cc-algo'?: 'cubic' | 'newreno' | 'bbr' | 'nocc'
  quic_cc_algo_max_window?: number | null
  redir?: string
  renegotiate?: 'enabled' | 'disabled'
  'resolve-net'?: string
  'resolve-prefer'?: 'ipv4' | 'ipv6'
  resolve_opts?: string
  resolvers?: string
  rise?: number | null
  'send-proxy'?: 'enabled' | 'disabled'
  'send-proxy-v2'?: 'enabled' | 'disabled'
  send_proxy_v2_ssl?: 'enabled' | 'disabled'
  send_proxy_v2_ssl_cn?: 'enabled' | 'disabled'
  'set-proxy-v2-tlv-fmt'?: { id: string; value: string }
  shard?: number
  sigalgs?: string
  slowstart?: number | null
  sni?: string
  sni_auto?: 'enabled' | 'disabled'
  socks4?: string
  source?: string
  ssl?: 'enabled' | 'disabled'
  ssl_cafile?: string
  ssl_certificate?: string
  ssl_max_ver?: 'SSLv3' | 'TLSv1.0' | 'TLSv1.1' | 'TLSv1.2' | 'TLSv1.3'
  ssl_min_ver?: 'SSLv3' | 'TLSv1.0' | 'TLSv1.1' | 'TLSv1.2' | 'TLSv1.3'
  ssl_reuse?: 'enabled' | 'disabled'
  sslv3?: 'enabled' | 'disabled'
  stick?: 'enabled' | 'disabled'
  'strict-maxconn'?: boolean
  tcp_md5sig?: string
  tcp_ut?: number | null
  tfo?: 'enabled' | 'disabled'
  tls_tickets?: 'enabled' | 'disabled'
  tlsv10?: 'enabled' | 'disabled'
  tlsv11?: 'enabled' | 'disabled'
  tlsv12?: 'enabled' | 'disabled'
  tlsv13?: 'enabled' | 'disabled'
  track?: string
  verify?: 'none' | 'required'
  verifyhost?: string
  weight?: number | null
  ws?: 'auto' | 'h1' | 'h2'
}
type DefaultServer = ServerParams
type EmailAlert = {
  from: string
  level?: 'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'
  mailers: string
  metadata?: { [key: string]: { [key: string]: unknown } }
  myhostname?: string
  to: string
}
type Errorfile = {
  code?:
    | 200
    | 400
    | 401
    | 403
    | 404
    | 405
    | 407
    | 408
    | 410
    | 413
    | 425
    | 429
    | 500
    | 501
    | 502
    | 503
    | 504
  file?: string
}
type Errorfiles = {
  codes?: (
    | 200
    | 400
    | 401
    | 403
    | 404
    | 405
    | 407
    | 408
    | 410
    | 413
    | 425
    | 429
    | 500
    | 501
    | 502
    | 503
    | 504
  )[]
  metadata?: { [key: string]: { [key: string]: unknown } }
  name?: string
}
type Errorloc = {
  code:
    | 200
    | 400
    | 401
    | 403
    | 404
    | 405
    | 407
    | 408
    | 410
    | 413
    | 425
    | 429
    | 500
    | 501
    | 502
    | 503
    | 504
  metadata?: { [key: string]: { [key: string]: unknown } }
  url: string
}
type Forwarded = {
  by?: boolean
  by_expr?: string
  by_port?: boolean
  by_port_expr?: string
  enabled: 'enabled' | 'disabled'
  for?: boolean
  for_expr?: string
  for_port?: boolean
  for_port_expr?: string
  host?: boolean
  host_expr?: string
  proto?: boolean
}
type Forwardfor = { enabled: 'enabled'; except?: string; header?: string; ifnone?: boolean }
type HashType = {
  function?: 'sdbm' | 'djb2' | 'wt6' | 'crc32' | 'none'
  method?: 'map-based' | 'consistent'
  modifier?: 'avalanche'
}
type HttpchkParams = {
  host?: string
  method?: 'HEAD' | 'PUT' | 'POST' | 'GET' | 'TRACE' | 'PATCH' | 'DELETE' | 'CONNECT' | 'OPTIONS'
  uri?: string
  version?: string
}
type MysqlCheckParams = { client_version?: 'pre-41' | 'post-41'; username?: string }
type Originalto = { enabled: 'enabled'; except?: string; header?: string }
type PersistRule = { rdp_cookie_name?: string; type: 'rdp-cookie' }
type PgsqlCheckParams = { username?: string }
type Redispatch = { enabled: 'enabled' | 'disabled'; interval?: number | null }
type SmtpchkParams = { domain?: string; hello?: string }
type Source = {
  address: string
  address_second?: string
  hdr?: string
  interface?: string
  occ?: string
  port?: number
  port_second?: number
  usesrc?: 'address' | 'client' | 'clientip' | 'hdr_ip'
}
type StatsAuth = { passwd: string; user: string }
type StatsHttpRequest = {
  cond?: string
  cond_test?: string
  realm?: string
  type: 'allow' | 'deny' | 'auth'
}
type StatsOptions = {
  stats_admin?: boolean
  stats_admin_cond?: 'if' | 'unless'
  stats_admin_cond_test?: string
  stats_auths?: StatsAuth[]
  stats_enable?: boolean
  stats_hide_version?: boolean
  stats_http_requests?: StatsHttpRequest[]
  stats_maxconn?: number
  stats_realm?: boolean
  stats_realm_realm?: string | null
  stats_refresh_delay?: number | null
  stats_show_desc?: string | null
  stats_show_legends?: boolean
  stats_show_modules?: boolean
  stats_show_node_name?: string | null
  stats_show_version?: boolean
  stats_uri_prefix?: string
}
type ConfigStickTable = {
  expire?: number | null
  keylen?: number | null
  metadata?: { [key: string]: { [key: string]: unknown } }
  nopurge?: boolean
  peers?: string
  recv_only?: boolean
  size?: number | null
  srvkey?: 'addr' | 'name' | null
  store?: string
  type?: 'ip' | 'ipv6' | 'integer' | 'string' | 'binary'
  write_to?: string | null
}
type UseSmallBuffers = {
  check?: boolean
  enabled: 'enabled' | 'disabled'
  l7_retries?: boolean
  queue?: boolean
}
type BackendBase = {
  abortonclose?: 'enabled' | 'disabled'
  accept_invalid_http_response?: 'enabled' | 'disabled'
  accept_unsafe_violations_in_http_response?: 'enabled' | 'disabled'
  adv_check?:
    | 'httpchk'
    | 'ldap-check'
    | 'mysql-check'
    | 'pgsql-check'
    | 'redis-check'
    | 'smtpchk'
    | 'ssl-hello-chk'
    | 'tcp-check'
  allbackups?: 'enabled' | 'disabled'
  balance?: Balance
  be_unpublished?: boolean
  check_timeout?: number | null
  checkcache?: 'enabled' | 'disabled'
  compression?: Compression
  connect_timeout?: number | null
  cookie?: Cookie
  decompression?: Decompression
  default_server?: DefaultServer
  description?: string
  disabled?: boolean
  dynamic_cookie_key?: string
  email_alert?: EmailAlert
  enabled?: boolean
  error_files?: Errorfile[]
  errorfiles_from_http_errors?: Errorfiles[]
  errorloc302?: Errorloc
  errorloc303?: Errorloc
  external_check?: 'enabled' | 'disabled'
  external_check_command?: string
  external_check_path?: string
  force_persist?: { cond: 'if' | 'unless'; cond_test: string }
  force_persist_list?: { cond: 'if' | 'unless'; cond_test: string }[]
  forwarded?: Forwarded
  forwardfor?: Forwardfor
  from?: string
  fullconn?: number | null
  guid?: string
  h1_case_adjust_bogus_server?: 'enabled' | 'disabled'
  hash_balance_factor?: number | null
  hash_preserve_affinity?: 'always' | 'maxconn' | 'maxqueue'
  hash_type?: HashType
  'http-buffer-request'?: 'enabled' | 'disabled'
  'http-drop-request-trailers'?: 'enabled' | 'disabled'
  'http-no-delay'?: 'enabled' | 'disabled'
  http_connection_mode?: 'httpclose' | 'http-server-close' | 'http-keep-alive'
  http_keep_alive_timeout?: number | null
  http_pretend_keepalive?: 'enabled' | 'disabled'
  http_request_timeout?: number | null
  http_restrict_req_hdr_names?: 'preserve' | 'delete' | 'reject'
  http_reuse?: 'aggressive' | 'always' | 'never' | 'safe'
  http_send_name_header?: string | null
  httpchk_params?: HttpchkParams
  id?: number | null
  ignore_persist?: { cond: 'if' | 'unless'; cond_test: string }
  ignore_persist_list?: { cond: 'if' | 'unless'; cond_test: string }[]
  independent_streams?: 'enabled' | 'disabled'
  load_server_state_from_file?: 'global' | 'local' | 'none'
  log_health_checks?: 'enabled' | 'disabled'
  log_tag?: string
  max_keep_alive_queue?: number | null
  metadata?: { [key: string]: { [key: string]: unknown } }
  mode?: 'http' | 'tcp' | 'log'
  mysql_check_params?: MysqlCheckParams
  name: string
  nolinger?: 'enabled' | 'disabled'
  originalto?: Originalto
  persist?: 'enabled' | 'disabled'
  persist_rule?: PersistRule
  pgsql_check_params?: PgsqlCheckParams
  prefer_last_server?: 'enabled' | 'disabled'
  queue_timeout?: number | null
  redispatch?: Redispatch
  retries?: number | null
  retry_on?: string
  server_fin_timeout?: number | null
  server_state_file_name?: string
  server_timeout?: number | null
  smtpchk_params?: SmtpchkParams
  source?: Source
  splice_auto?: 'enabled' | 'disabled'
  splice_request?: 'enabled' | 'disabled'
  splice_response?: 'enabled' | 'disabled'
  spop_check?: 'enabled' | 'disabled'
  srvtcpka?: 'enabled' | 'disabled'
  srvtcpka_cnt?: number | null
  srvtcpka_idle?: number | null
  srvtcpka_intvl?: number | null
  stats_options?: StatsOptions
  stick_table?: ConfigStickTable
  tarpit_timeout?: number | null
  tcp_smart_connect?: 'enabled' | 'disabled'
  tcpka?: 'enabled' | 'disabled'
  transparent?: 'enabled' | 'disabled'
  tunnel_timeout?: number | null
  use_fcgi_app?: string
  use_small_buffers?: UseSmallBuffers
}
type Acl = {
  acl_name: string
  criterion: string
  metadata?: { [key: string]: { [key: string]: unknown } }
  value?: string
}
type Acls = Acl[]
type FilterConfig = {
  class:
    | 'trace'
    | 'http-comp-req'
    | 'http-comp-res'
    | 'decomp-req'
    | 'decomp-res'
    | 'spoe'
    | 'cache-store'
    | 'fcgi'
    | 'bwlim-in'
    | 'bwlim-out'
    | 'lua'
  default_limit?: number
  default_period?: number
  enabled?: boolean
  id?: string
  key?: string
  limit?: number
  lua_args?: string[]
  metadata?: { [key: string]: { [key: string]: unknown } }
  min_size?: number
  spoe_config?: string
  spoe_engine?: string
  table?: string
  trace_hexdump?: boolean
  trace_max_fwd?: number | null
  trace_quiet?: boolean
  trace_rnd_forwarding?: boolean
  trace_rnd_parsing?: boolean
}
type FilterConfigs = FilterConfig[]
type Filter = {
  app_name?: string
  bandwidth_limit_name?: string
  cache_name?: string
  default_limit?: number
  default_period?: number
  key?: string
  limit?: number
  lua_args?: string[]
  lua_name?: string
  metadata?: { [key: string]: { [key: string]: unknown } }
  min_size?: number
  spoe_config?: string
  spoe_engine?: string
  table?: string
  trace_hexdump?: boolean
  trace_max_fwd?: number | null
  trace_name?: string
  trace_quiet?: boolean
  trace_rnd_forwarding?: boolean
  trace_rnd_parsing?: boolean
  type:
    | 'bwlim-in'
    | 'bwlim-out'
    | 'cache'
    | 'compression'
    | 'comp-req'
    | 'comp-res'
    | 'decomp-req'
    | 'decomp-res'
    | 'fcgi-app'
    | 'spoe'
    | 'trace'
    | 'lua'
}
type Filters = Filter[]
type FilterSelector = { class: string; id?: string }
type FilterRule = {
  filters: FilterSelector[]
  metadata?: { [key: string]: { [key: string]: unknown } }
  type: 'enable' | 'disable'
}
type FilterRules = FilterRule[]
type FilterSequenceRule = {
  direction: 'before' | 'after'
  instance: FilterSelector
  target: FilterSelector
}
type FilterSequence = {
  metadata?: { [key: string]: { [key: string]: unknown } }
  rules: FilterSequenceRule[]
  side: 'global' | 'request' | 'response'
}
type FilterSequences = FilterSequence[]
type HttpAfterResponseRule = {
  acl_file?: string
  acl_keyfmt?: string
  capture_id?: number | null
  capture_len?: number
  capture_sample?: string
  cond?: 'if' | 'unless'
  cond_test?: string
  hdr_expr?: string
  hdr_format?: string
  hdr_match?: string
  hdr_method?: string
  hdr_name?: string
  hdr_prefix?: string
  log_level?:
    | 'emerg'
    | 'alert'
    | 'crit'
    | 'err'
    | 'warning'
    | 'notice'
    | 'info'
    | 'debug'
    | 'silent'
  log_profile?: string
  loggers?: string[]
  map_file?: string
  map_keyfmt?: string
  map_valuefmt?: string
  metadata?: { [key: string]: { [key: string]: unknown } }
  sc_expr?: string
  sc_id?: number
  sc_idx?: number
  sc_int?: number | null
  status?: number
  status_reason?: string
  strict_mode?: 'on' | 'off'
  type:
    | 'add-header'
    | 'add-headers-bin'
    | 'allow'
    | 'capture'
    | 'del-acl'
    | 'del-header'
    | 'del-headers-bin'
    | 'del-map'
    | 'replace-header'
    | 'replace-value'
    | 'sc-add-gpc'
    | 'sc-inc-gpc'
    | 'sc-inc-gpc0'
    | 'sc-inc-gpc1'
    | 'sc-set-gpt'
    | 'sc-set-gpt0'
    | 'set-header'
    | 'set-headers-bin'
    | 'set-log-level'
    | 'set-map'
    | 'set-status'
    | 'set-var'
    | 'set-var-fmt'
    | 'strict-mode'
    | 'unset-var'
    | 'do-log'
    | 'set-vars-from-map'
  var_expr?: string
  var_format?: string
  var_name?: string
  var_scope?: string
  var_type?: 'str' | 'int' | 'bool'
}
type HttpAfterResponseRules = HttpAfterResponseRule[]
type ReturnHeader = { fmt: string; name: string }
type HttpCheck = {
  addr?: string
  alpn?: string
  body?: string
  body_log_format?: string
  check_comment?: string
  default?: boolean
  error_status?: 'L7OKC' | 'L7RSP' | 'L7STS' | 'L6RSP' | 'L4CON'
  exclamation_mark?: boolean
  headers?: ReturnHeader[]
  linger?: boolean
  map_file?: string
  match?: 'status' | 'rstatus' | 'hdr' | 'fhdr' | 'string' | 'rstring'
  metadata?: { [key: string]: { [key: string]: unknown } }
  method?: 'HEAD' | 'PUT' | 'POST' | 'GET' | 'TRACE' | 'PATCH' | 'DELETE' | 'CONNECT' | 'OPTIONS'
  min_recv?: number | null
  ok_status?: 'L7OK' | 'L7OKC' | 'L6OK' | 'L4OK'
  on_error?: string
  on_success?: string
  pattern?: string
  port?: number | null
  port_string?: string
  proto?: string
  send_proxy?: boolean
  sni?: string
  ssl?: boolean
  'status-code'?: string
  tout_status?: 'L7TOUT' | 'L6TOUT' | 'L4TOUT'
  type:
    | 'comment'
    | 'connect'
    | 'disable-on-404'
    | 'expect'
    | 'send'
    | 'send-state'
    | 'set-var'
    | 'set-var-fmt'
    | 'unset-var'
    | 'set-vars-from-map'
  uri?: string
  uri_log_format?: string
  var_expr?: string
  var_format?: string
  var_name?: string
  var_scope?: string
  var_type?: 'str' | 'int' | 'bool'
  version?: string
  via_socks4?: boolean
}
type HttpChecks = HttpCheck[]
type HttpErrorRule = {
  metadata?: { [key: string]: { [key: string]: unknown } }
  return_content?: string
  return_content_format?:
    | 'default-errorfiles'
    | 'errorfile'
    | 'errorfiles'
    | 'file'
    | 'lf-file'
    | 'string'
    | 'lf-string'
  return_content_type?: string | null
  return_hdrs?: ReturnHeader[]
  status:
    | 200
    | 400
    | 401
    | 403
    | 404
    | 405
    | 407
    | 408
    | 410
    | 413
    | 425
    | 429
    | 500
    | 501
    | 502
    | 503
    | 504
  type: 'status'
}
type HttpErrorRules = HttpErrorRule[]
type HttpRequestRule = {
  acl_file?: string
  acl_keyfmt?: string
  auth_realm?: string
  bandwidth_limit_limit?: string
  bandwidth_limit_name?: string
  bandwidth_limit_period?: string
  cache_name?: string
  capture_id?: number | null
  capture_len?: number
  capture_sample?: string
  cond?: 'if' | 'unless'
  cond_test?: string
  deny_status?: number | null
  expr?: string
  hdr_expr?: string
  hdr_format?: string
  hdr_match?: string
  hdr_method?: string
  hdr_name?: string
  hdr_prefix?: string
  hint_format?: string
  hint_name?: string
  log_level?:
    | 'emerg'
    | 'alert'
    | 'crit'
    | 'err'
    | 'warning'
    | 'notice'
    | 'info'
    | 'debug'
    | 'silent'
  log_profile?: string
  loggers?: string[]
  lua_action?: string
  lua_params?: string
  map_file?: string
  map_keyfmt?: string
  map_valuefmt?: string
  mark_value?: string
  metadata?: { [key: string]: { [key: string]: unknown } }
  method_fmt?: string
  nice_value?: number
  no_early_hints?: boolean
  normalizer?:
    | 'fragment-encode'
    | 'fragment-strip'
    | 'path-merge-slashes'
    | 'path-strip-dot'
    | 'path-strip-dotdot'
    | 'percent-decode-unreserved'
    | 'percent-to-uppercase'
    | 'query-sort-by-name'
  normalizer_full?: boolean
  normalizer_strict?: boolean
  ocsp_reason_var?: string
  ocsp_status_var?: string
  path_fmt?: string
  path_match?: string
  protocol?: 'ipv4' | 'ipv6'
  'query-fmt'?: string
  redir_code?: 301 | 302 | 303 | 307 | 308 | null
  redir_option?: string
  redir_type?: 'location' | 'prefix' | 'scheme'
  redir_value?: string
  resolvers?: string
  return_content?: string
  return_content_format?:
    | 'default-errorfiles'
    | 'errorfile'
    | 'errorfiles'
    | 'file'
    | 'lf-file'
    | 'string'
    | 'lf-string'
  return_content_type?: string | null
  return_hdrs?: ReturnHeader[]
  return_status_code?: number | null
  rst_ttl?: number
  sc_expr?: string
  sc_id?: number
  sc_idx?: number
  sc_int?: number | null
  service_name?: string
  spoe_engine?: string
  spoe_group?: string
  strict_mode?: 'on' | 'off'
  timeout?: string
  timeout_type?: 'client' | 'connect' | 'queue' | 'server' | 'tarpit' | 'tunnel'
  tos_value?: string
  track_sc_key?: string
  track_sc_stick_counter?: number | null
  track_sc_table?: string
  type:
    | 'add-acl'
    | 'add-header'
    | 'add-headers-bin'
    | 'allow'
    | 'auth'
    | 'cache-use'
    | 'capture'
    | 'del-acl'
    | 'del-header'
    | 'del-headers-bin'
    | 'del-map'
    | 'deny'
    | 'disable-l7-retry'
    | 'do-resolve'
    | 'early-hint'
    | 'lua'
    | 'normalize-uri'
    | 'pause'
    | 'redirect'
    | 'reject'
    | 'replace-header'
    | 'replace-path'
    | 'replace-pathq'
    | 'replace-uri'
    | 'replace-value'
    | 'return'
    | 'sc-add-gpc'
    | 'sc-inc-gpc'
    | 'sc-inc-gpc0'
    | 'sc-inc-gpc1'
    | 'sc-set-gpt'
    | 'sc-set-gpt0'
    | 'send-spoe-group'
    | 'set-bc-mark'
    | 'set-bc-tos'
    | 'set-dst'
    | 'set-dst-port'
    | 'set-fc-mark'
    | 'set-fc-tos'
    | 'set-header'
    | 'set-headers-bin'
    | 'set-log-level'
    | 'set-map'
    | 'set-mark'
    | 'set-method'
    | 'set-nice'
    | 'set-path'
    | 'set-pathq'
    | 'set-priority-class'
    | 'set-priority-offset'
    | 'set-query'
    | 'set-src'
    | 'set-src-port'
    | 'set-timeout'
    | 'set-tos'
    | 'set-uri'
    | 'set-var'
    | 'set-var-fmt'
    | 'silent-drop'
    | 'strict-mode'
    | 'tarpit'
    | 'track-sc'
    | 'unset-var'
    | 'use-service'
    | 'wait-for-body'
    | 'wait-for-handshake'
    | 'set-bandwidth-limit'
    | 'set-retries'
    | 'do-log'
    | 'set-vars-from-map'
    | 'do-ocsp-request'
  'uri-fmt'?: string
  'uri-match'?: string
  var_expr?: string
  var_format?: string
  var_name?: string
  var_scope?: string
  var_type?: 'str' | 'int' | 'bool'
  wait_at_least?: number | null
  wait_time?: number | null
}
type HttpRequestRules = HttpRequestRule[]
type HttpResponseRule = {
  acl_file?: string
  acl_keyfmt?: string
  bandwidth_limit_limit?: string
  bandwidth_limit_name?: string
  bandwidth_limit_period?: string
  cache_name?: string
  capture_id?: number | null
  capture_sample?: string
  cond?: 'if' | 'unless'
  cond_test?: string
  deny_status?: number | null
  expr?: string
  hdr_expr?: string
  hdr_format?: string
  hdr_match?: string
  hdr_method?: string
  hdr_name?: string
  hdr_prefix?: string
  log_level?:
    | 'emerg'
    | 'alert'
    | 'crit'
    | 'err'
    | 'warning'
    | 'notice'
    | 'info'
    | 'debug'
    | 'silent'
  log_profile?: string
  loggers?: string[]
  lua_action?: string
  lua_params?: string
  map_file?: string
  map_keyfmt?: string
  map_valuefmt?: string
  mark_value?: string
  metadata?: { [key: string]: { [key: string]: unknown } }
  nice_value?: number
  redir_code?: 301 | 302 | 303 | 307 | 308 | null
  redir_option?: string
  redir_type?: 'location' | 'prefix' | 'scheme'
  redir_value?: string
  return_content?: string
  return_content_format?:
    | 'default-errorfiles'
    | 'errorfile'
    | 'errorfiles'
    | 'file'
    | 'lf-file'
    | 'string'
    | 'lf-string'
  return_content_type?: string | null
  return_hdrs?: ReturnHeader[]
  return_status_code?: number | null
  rst_ttl?: number
  sc_expr?: string
  sc_id?: number
  sc_idx?: number
  sc_int?: number | null
  spoe_engine?: string
  spoe_group?: string
  status?: number
  status_reason?: string
  strict_mode?: 'on' | 'off'
  timeout?: string
  timeout_type?: 'client' | 'connect' | 'queue' | 'server' | 'tarpit' | 'tunnel'
  tos_value?: string
  track_sc_key?: string
  track_sc_stick_counter?: number | null
  track_sc_table?: string
  type:
    | 'add-acl'
    | 'add-header'
    | 'add-headers-bin'
    | 'allow'
    | 'cache-store'
    | 'capture'
    | 'del-acl'
    | 'del-header'
    | 'del-headers-bin'
    | 'del-map'
    | 'deny'
    | 'lua'
    | 'pause'
    | 'redirect'
    | 'replace-header'
    | 'replace-value'
    | 'return'
    | 'sc-add-gpc'
    | 'sc-inc-gpc'
    | 'sc-inc-gpc0'
    | 'sc-inc-gpc1'
    | 'sc-set-gpt'
    | 'sc-set-gpt0'
    | 'send-spoe-group'
    | 'set-fc-mark'
    | 'set-fc-tos'
    | 'set-header'
    | 'set-headers-bin'
    | 'set-log-level'
    | 'set-map'
    | 'set-mark'
    | 'set-nice'
    | 'set-status'
    | 'set-timeout'
    | 'set-tos'
    | 'set-var'
    | 'set-var-fmt'
    | 'silent-drop'
    | 'strict-mode'
    | 'track-sc'
    | 'unset-var'
    | 'wait-for-body'
    | 'set-bandwidth-limit'
    | 'do-log'
    | 'set-vars-from-map'
  var_expr?: string
  var_format?: string
  var_name?: string
  var_scope?: string
  var_type?: 'str' | 'int' | 'bool'
  wait_at_least?: number | null
  wait_time?: number | null
}
type HttpResponseRules = HttpResponseRule[]
type LogTarget = {
  address?: string
  facility?:
    | 'kern'
    | 'user'
    | 'mail'
    | 'daemon'
    | 'auth'
    | 'syslog'
    | 'lpr'
    | 'news'
    | 'uucp'
    | 'cron'
    | 'auth2'
    | 'ftp'
    | 'ntp'
    | 'audit'
    | 'alert'
    | 'cron2'
    | 'local0'
    | 'local1'
    | 'local2'
    | 'local3'
    | 'local4'
    | 'local5'
    | 'local6'
    | 'local7'
  format?: 'local' | 'rfc3164' | 'rfc5424' | 'priority' | 'short' | 'timed' | 'iso' | 'raw'
  global?: boolean
  length?: number
  level?: 'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'
  loggers?: string[]
  metadata?: { [key: string]: { [key: string]: unknown } }
  minlevel?: 'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'
  nolog?: boolean
  profile?: string
  sample_range?: string
  sample_size?: number
}
type LogTargets = LogTarget[]
type ServerSwitchingRule = {
  cond?: 'if' | 'unless'
  cond_test?: string
  metadata?: { [key: string]: { [key: string]: unknown } }
  target_server: string
}
type ServerSwitchingRules = ServerSwitchingRule[]
type ServerTemplate = ServerParams & {
  fqdn: string
  id?: number | null
  metadata?: { [key: string]: { [key: string]: unknown } }
  num_or_range: string
  port?: number | null
  prefix: string
}
type Server = ServerParams & {
  address: string
  id?: number | null
  metadata?: { [key: string]: { [key: string]: unknown } }
  name: string
  port?: number | null
}
type StickRule = {
  cond?: 'if' | 'unless'
  cond_test?: string
  metadata?: { [key: string]: { [key: string]: unknown } }
  pattern: string
  table?: string
  type: 'match' | 'on' | 'store-request' | 'store-response'
}
type StickRules = StickRule[]
type TcpCheck = {
  action:
    | 'comment'
    | 'connect'
    | 'expect'
    | 'send'
    | 'send-lf'
    | 'send-binary'
    | 'send-binary-lf'
    | 'set-var'
    | 'set-var-fmt'
    | 'unset-var'
    | 'set-vars-from-map'
  addr?: string
  alpn?: string
  check_comment?: string
  data?: string
  default?: boolean
  error_status?: 'L7OKC' | 'L7RSP' | 'L7STS' | 'L6RSP' | 'L4CON'
  exclamation_mark?: boolean
  fmt?: string
  hex_fmt?: string
  hex_string?: string
  linger?: boolean
  map_file?: string
  match?: 'string' | 'rstring' | 'string-lf' | 'binary' | 'rbinary' | 'binary-lf'
  metadata?: { [key: string]: { [key: string]: unknown } }
  min_recv?: number
  ok_status?: 'L7OK' | 'L7OKC' | 'L6OK' | 'L4OK'
  on_error?: string
  on_success?: string
  pattern?: string
  port?: number | null
  port_string?: string
  proto?: string
  send_proxy?: boolean
  sni?: string
  ssl?: boolean
  'status-code'?: string
  tout_status?: 'L7TOUT' | 'L6TOUT' | 'L4TOUT'
  var_expr?: string
  var_fmt?: string
  var_name?: string
  var_scope?: string
  var_type?: 'str' | 'int' | 'bool'
  via_socks4?: boolean
}
type TcpChecks = TcpCheck[]
type TcpRequestRule = {
  action?:
    | 'accept'
    | 'attach-srv'
    | 'capture'
    | 'do-resolve'
    | 'expect-netscaler-cip'
    | 'expect-proxy'
    | 'lua'
    | 'reject'
    | 'sc-add-gpc'
    | 'sc-inc-gpc'
    | 'sc-inc-gpc0'
    | 'sc-inc-gpc1'
    | 'sc-set-gpt'
    | 'sc-set-gpt0'
    | 'send-spoe-group'
    | 'set-bandwidth-limit'
    | 'set-bc-mark'
    | 'set-bc-tos'
    | 'set-dst-port'
    | 'set-dst'
    | 'set-fc-mark'
    | 'set-fc-tos'
    | 'set-log-level'
    | 'set-mark'
    | 'set-nice'
    | 'set-priority-class'
    | 'set-priority-offset'
    | 'set-src'
    | 'set-src-port'
    | 'set-tos'
    | 'set-var'
    | 'set-var-fmt'
    | 'silent-drop'
    | 'switch-mode'
    | 'track-sc'
    | 'unset-var'
    | 'use-service'
    | 'set-retries'
    | 'do-log'
    | 'set-vars-from-map'
    | 'do-ocsp-request'
  bandwidth_limit_limit?: string
  bandwidth_limit_name?: string
  bandwidth_limit_period?: string
  capture_len?: number
  capture_sample?: string
  cond?: 'if' | 'unless'
  cond_test?: string
  expr?: string
  gpt_value?: string
  log_level?:
    | 'emerg'
    | 'alert'
    | 'crit'
    | 'err'
    | 'warning'
    | 'notice'
    | 'info'
    | 'debug'
    | 'silent'
  log_profile?: string
  loggers?: string[]
  lua_action?: string
  lua_params?: string
  map_file?: string
  mark_value?: string
  metadata?: { [key: string]: { [key: string]: unknown } }
  nice_value?: number
  ocsp_reason_var?: string
  ocsp_status_var?: string
  resolve_protocol?: 'ipv4' | 'ipv6'
  resolve_resolvers?: string
  resolve_var?: string
  rst_ttl?: number
  sc_idx?: string
  sc_inc_id?: string
  sc_int?: number | null
  server_name?: string
  service_name?: string
  spoe_engine_name?: string
  spoe_group_name?: string
  switch_mode_proto?: string
  timeout?: number | null
  tos_value?: string
  track_key?: string
  track_stick_counter?: number | null
  track_table?: string
  type: 'connection' | 'content' | 'inspect-delay' | 'session'
  var_format?: string
  var_name?: string
  var_scope?: string
  var_type?: 'str' | 'int' | 'bool'
}
type TcpRequestRules = TcpRequestRule[]
type TcpResponseRule = {
  action?:
    | 'accept'
    | 'close'
    | 'lua'
    | 'reject'
    | 'sc-add-gpc'
    | 'sc-inc-gpc'
    | 'sc-inc-gpc0'
    | 'sc-inc-gpc1'
    | 'sc-set-gpt'
    | 'sc-set-gpt0'
    | 'send-spoe-group'
    | 'set-bandwidth-limit'
    | 'set-fc-mark'
    | 'set-fc-tos'
    | 'set-log-level'
    | 'set-mark'
    | 'set-nice'
    | 'set-tos'
    | 'set-var'
    | 'set-var-fmt'
    | 'silent-drop'
    | 'unset-var'
    | 'do-log'
    | 'set-vars-from-map'
  bandwidth_limit_limit?: string
  bandwidth_limit_name?: string
  bandwidth_limit_period?: string
  cond?: 'if' | 'unless'
  cond_test?: string
  expr?: string
  log_level?:
    | 'emerg'
    | 'alert'
    | 'crit'
    | 'err'
    | 'warning'
    | 'notice'
    | 'info'
    | 'debug'
    | 'silent'
  log_profile?: string
  loggers?: string[]
  lua_action?: string
  lua_params?: string
  map_file?: string
  mark_value?: string
  metadata?: { [key: string]: { [key: string]: unknown } }
  nice_value?: number
  rst_ttl?: number
  sc_expr?: string
  sc_id?: number
  sc_idx?: number
  sc_int?: number | null
  spoe_engine?: string
  spoe_group?: string
  timeout?: number | null
  tos_value?: string
  type: 'content' | 'inspect-delay'
  var_format?: string
  var_name?: string
  var_scope?: string
  var_type?: 'str' | 'int' | 'bool'
}
type TcpResponseRules = TcpResponseRule[]
type Backend = BackendBase & {
  acl_list?: Acls
  filter_config_list?: FilterConfigs
  filter_list?: Filters
  filter_rule_list?: FilterRules
  filter_sequence_list?: FilterSequences
  http_after_response_rule_list?: HttpAfterResponseRules
  http_check_list?: HttpChecks
  http_error_rule_list?: HttpErrorRules
  http_request_rule_list?: HttpRequestRules
  http_response_rule_list?: HttpResponseRules
  log_target_list?: LogTargets
  server_switching_rule_list?: ServerSwitchingRules
  server_templates?: { [key: string]: ServerTemplate }
  servers?: { [key: string]: Server }
  stick_rule_list?: StickRules
  tcp_check_rule_list?: TcpChecks
  tcp_request_rule_list?: TcpRequestRules
  tcp_response_rule_list?: TcpResponseRules
}
type Backends = Backend[]
type ServerTemplates = ServerTemplate[]
type Servers = Server[]
type Cache = {
  early_hints?: { mode: 'on' | 'off' | 'only'; ratio?: number | null } | null
  max_age?: number
  max_object_size?: number
  max_secondary_entries?: number
  metadata?: { [key: string]: { [key: string]: unknown } }
  name: string
  process_vary?: boolean | null
  total_max_size?: number
}
type Caches = Cache[]
type CrtStoreBase = {
  crt_base?: string
  key_base?: string
  metadata?: { [key: string]: { [key: string]: unknown } }
  name: string
}
type CrtLoad = {
  acme?: string
  alias?: string
  bits?: number | null
  certificate: string
  curves?: string
  domains?: string[]
  generate_dummy?: 'enabled' | 'disabled'
  ips?: string[]
  issuer?: string
  jwt?: 'enabled' | 'disabled'
  key?: string
  keytype?: 'RSA' | 'ECDSA'
  metadata?: { [key: string]: { [key: string]: unknown } }
  ocsp?: string
  ocsp_update?: 'enabled' | 'disabled'
  sctl?: string
}
type CrtStore = CrtStoreBase & { crt_loads?: { [key: string]: CrtLoad } }
type CrtStores = CrtStore[]
type CrtLoads = CrtLoad[]
type MonitorUri = string
type DefaultsBase = {
  abortonclose?: 'enabled' | 'disabled'
  accept_invalid_http_request?: 'enabled' | 'disabled'
  accept_invalid_http_response?: 'enabled' | 'disabled'
  accept_unsafe_violations_in_http_request?: 'enabled' | 'disabled'
  accept_unsafe_violations_in_http_response?: 'enabled' | 'disabled'
  adv_check?:
    | 'httpchk'
    | 'ldap-check'
    | 'mysql-check'
    | 'pgsql-check'
    | 'redis-check'
    | 'smtpchk'
    | 'ssl-hello-chk'
    | 'tcp-check'
  allbackups?: 'enabled' | 'disabled'
  backlog?: number | null
  balance?: Balance
  check_timeout?: number | null
  checkcache?: 'enabled' | 'disabled'
  clflog?: boolean
  client_fin_timeout?: number | null
  client_hs_timeout?: number | null
  client_timeout?: number | null
  clitcpka?: 'enabled' | 'disabled'
  clitcpka_cnt?: number | null
  clitcpka_idle?: number | null
  clitcpka_intvl?: number | null
  compression?: Compression
  connect_timeout?: number | null
  contstats?: 'enabled'
  cookie?: Cookie
  decompression?: Decompression
  default_backend?: string
  default_server?: DefaultServer
  disable_h2_upgrade?: 'enabled' | 'disabled'
  disabled?: boolean
  dontlog_normal?: 'enabled' | 'disabled'
  dontlognull?: 'enabled' | 'disabled'
  dynamic_cookie_key?: string
  email_alert?: EmailAlert
  enabled?: boolean
  error_files?: Errorfile[]
  error_log_format?: string
  errorfiles_from_http_errors?: Errorfiles[]
  errorloc302?: Errorloc
  errorloc303?: Errorloc
  external_check?: 'enabled' | 'disabled'
  external_check_command?: string
  external_check_path?: string
  forwarded?: Forwarded
  forwardfor?: Forwardfor
  from?: string
  fullconn?: number | null
  h1_case_adjust_bogus_client?: 'enabled' | 'disabled'
  h1_case_adjust_bogus_server?: 'enabled' | 'disabled'
  hash_balance_factor?: number | null
  hash_preserve_affinity?: 'always' | 'maxconn' | 'maxqueue'
  hash_type?: HashType
  'http-buffer-request'?: 'enabled' | 'disabled'
  'http-drop-request-trailers'?: 'enabled' | 'disabled'
  'http-drop-response-trailers'?: 'enabled' | 'disabled'
  http_connection_mode?: 'httpclose' | 'http-server-close' | 'http-keep-alive'
  http_ignore_probes?: 'enabled' | 'disabled'
  http_keep_alive_timeout?: number | null
  http_no_delay?: 'enabled' | 'disabled'
  http_pretend_keepalive?: 'enabled' | 'disabled'
  http_request_timeout?: number | null
  http_restrict_req_hdr_names?: 'preserve' | 'delete' | 'reject'
  http_reuse?: 'aggressive' | 'always' | 'never' | 'safe'
  http_send_name_header?: string | null
  http_use_proxy_header?: 'enabled' | 'disabled'
  httpchk_params?: HttpchkParams
  httplog?: boolean
  httpslog?: 'enabled' | 'disabled'
  idle_close_on_response?: 'enabled' | 'disabled'
  independent_streams?: 'enabled' | 'disabled'
  load_server_state_from_file?: 'global' | 'local' | 'none'
  log_format?: string
  log_format_sd?: string
  log_health_checks?: 'enabled' | 'disabled'
  log_separate_errors?: 'enabled' | 'disabled'
  log_steps?: ('accept' | 'request' | 'connect' | 'response' | 'close' | 'error' | 'any')[]
  log_tag?: string
  logasap?: 'enabled' | 'disabled'
  max_keep_alive_queue?: number | null
  max_session_srv_conns?: number | null
  maxconn?: number | null
  metadata?: { [key: string]: { [key: string]: unknown } }
  mode?: 'tcp' | 'http' | 'log'
  monitor_uri?: MonitorUri
  mysql_check_params?: MysqlCheckParams
  name: string
  nolinger?: 'enabled' | 'disabled'
  originalto?: Originalto
  persist?: 'enabled' | 'disabled'
  persist_rule?: PersistRule
  pgsql_check_params?: PgsqlCheckParams
  prefer_last_server?: 'enabled' | 'disabled'
  queue_timeout?: number | null
  rate_limit_sessions?: number | null
  redispatch?: Redispatch
  retries?: number | null
  retry_on?: string
  server_fin_timeout?: number | null
  server_timeout?: number | null
  smtpchk_params?: SmtpchkParams
  socket_stats?: 'enabled' | 'disabled'
  source?: Source
  splice_auto?: 'enabled' | 'disabled'
  splice_request?: 'enabled' | 'disabled'
  splice_response?: 'enabled' | 'disabled'
  spop_check?: 'enabled' | 'disabled'
  srvtcpka?: 'enabled' | 'disabled'
  srvtcpka_cnt?: number | null
  srvtcpka_idle?: number | null
  srvtcpka_intvl?: number | null
  stats_options?: StatsOptions
  tarpit_timeout?: number | null
  tcp_clflog?: boolean
  tcp_smart_accept?: 'enabled' | 'disabled'
  tcp_smart_connect?: 'enabled' | 'disabled'
  tcpka?: 'enabled' | 'disabled'
  tcplog?: boolean
  transparent?: 'enabled' | 'disabled'
  tunnel_timeout?: number | null
  unique_id_format?: string
  unique_id_header?: string
  use_small_buffers?: UseSmallBuffers
}
type QuicInitialRule = {
  cond?: 'if' | 'unless'
  cond_test?: string
  log_profile?: string
  loggers?: string[]
  metadata?: { [key: string]: { [key: string]: unknown } }
  type: 'reject' | 'accept' | 'send-retry' | 'dgram-drop' | 'do-log'
}
type QuicInitialRules = QuicInitialRule[]
type Defaults = DefaultsBase & {
  acl_list?: Acls
  filter_config_list?: FilterConfigs
  filter_rule_list?: FilterRules
  filter_sequence_list?: FilterSequences
  http_after_response_rule_list?: HttpAfterResponseRules
  http_check_list?: HttpChecks
  http_error_rule_list?: HttpErrorRules
  http_request_rule_list?: HttpRequestRules
  http_response_rule_list?: HttpResponseRules
  log_target_list?: LogTargets
  quic_initial_rule_list?: QuicInitialRules
  tcp_check_rule_list?: TcpChecks
  tcp_request_rule_list?: TcpRequestRules
  tcp_response_rule_list?: TcpResponseRules
}
type DefaultsSections = Defaults[]
type FcgiLogStderr = {
  address?: string
  facility?: string
  format?: string
  global?: boolean
  len?: number
  level?: string
  minlevel?: string
  sample?: { ranges: string; size: number }
}
type FcgiPassHeader = { cond?: 'if' | 'unless'; cond_test?: string; name?: string }
type FcgiSetParam = { cond?: 'if' | 'unless'; cond_test?: string; format?: string; name?: string }
type FcgiAppBase = {
  docroot: string
  get_values?: 'enabled' | 'disabled'
  index?: string
  keep_conn?: 'enabled' | 'disabled'
  log_stderrs?: FcgiLogStderr[]
  max_reqs?: number
  metadata?: { [key: string]: { [key: string]: unknown } }
  mpxs_conns?: 'enabled' | 'disabled'
  name: string
  pass_headers?: FcgiPassHeader[]
  path_info?: string
  set_params?: FcgiSetParam[]
}
type FcgiApp = FcgiAppBase & { acl_list?: Acls }
type FcgiApps = FcgiApp[]
type MonitorFail = { cond: 'if' | 'unless'; cond_test: string }
type FrontendBase = {
  abortonclose?: 'enabled' | 'disabled'
  accept_invalid_http_request?: 'enabled' | 'disabled'
  accept_unsafe_violations_in_http_request?: 'enabled' | 'disabled'
  backlog?: number | null
  clflog?: boolean
  client_fin_timeout?: number | null
  client_hs_timeout?: number | null
  client_timeout?: number | null
  clitcpka?: 'enabled' | 'disabled'
  clitcpka_cnt?: number | null
  clitcpka_idle?: number | null
  clitcpka_intvl?: number | null
  compression?: Compression
  contstats?: 'enabled'
  decompression?: Decompression
  default_backend?: string
  description?: string
  disable_h2_upgrade?: 'enabled' | 'disabled'
  disabled?: boolean
  dontlog_normal?: 'enabled' | 'disabled'
  dontlognull?: 'enabled' | 'disabled'
  email_alert?: EmailAlert
  enabled?: boolean
  error_files?: Errorfile[]
  error_log_format?: string
  errorfiles_from_http_errors?: Errorfiles[]
  errorloc302?: Errorloc
  errorloc303?: Errorloc
  forwarded?: Forwarded
  forwardfor?: Forwardfor
  from?: string
  guid?: string
  h1_case_adjust_bogus_client?: 'enabled' | 'disabled'
  'http-buffer-request'?: 'enabled' | 'disabled'
  'http-drop-response-trailers'?: 'enabled' | 'disabled'
  http_connection_mode?: 'httpclose' | 'http-server-close' | 'http-keep-alive'
  http_ignore_probes?: 'enabled' | 'disabled'
  http_keep_alive_timeout?: number | null
  http_no_delay?: 'enabled' | 'disabled'
  http_request_timeout?: number | null
  http_restrict_req_hdr_names?: 'preserve' | 'delete' | 'reject'
  http_use_proxy_header?: 'enabled' | 'disabled'
  httplog?: boolean
  httpslog?: 'enabled' | 'disabled'
  id?: number | null
  idle_close_on_response?: 'enabled' | 'disabled'
  independent_streams?: 'enabled' | 'disabled'
  log_format?: string
  log_format_sd?: string
  log_separate_errors?: 'enabled' | 'disabled'
  log_steps?: ('accept' | 'request' | 'connect' | 'response' | 'close' | 'error' | 'any')[]
  log_tag?: string
  logasap?: 'enabled' | 'disabled'
  max_session_srv_conns?: number | null
  maxconn?: number | null
  metadata?: { [key: string]: { [key: string]: unknown } }
  mode?: 'http' | 'tcp'
  monitor_fail?: MonitorFail
  monitor_uri?: MonitorUri
  name: string
  nolinger?: 'enabled' | 'disabled'
  originalto?: Originalto
  rate_limit_sessions?: number | null
  socket_stats?: 'enabled' | 'disabled'
  splice_auto?: 'enabled' | 'disabled'
  splice_request?: 'enabled' | 'disabled'
  splice_response?: 'enabled' | 'disabled'
  stats_options?: StatsOptions
  stick_table?: ConfigStickTable
  tarpit_timeout?: number | null
  tcp_clflog?: boolean
  tcp_smart_accept?: 'enabled' | 'disabled'
  tcpka?: 'enabled' | 'disabled'
  tcplog?: boolean
  unique_id_format?: string
  unique_id_header?: string
}
type BackendSwitchingRule = {
  cond?: 'if' | 'unless'
  cond_test?: string
  metadata?: { [key: string]: { [key: string]: unknown } }
  name: string
}
type BackendSwitchingRules = BackendSwitchingRule[]
type BindParams = {
  accept_netscaler_cip?: number
  accept_proxy?: boolean
  allow_0rtt?: boolean
  alpn?: string
  backlog?: string
  ca_ignore_err?: string
  ca_sign_file?: string
  ca_sign_pass?: string
  ca_verify_file?: string
  cc?: string
  ciphers?: string
  ciphersuites?: string
  client_sigalgs?: string
  crl_file?: string
  crt_ignore_err?: string
  crt_list?: string
  curves?: string
  default_crt_list?: string[]
  defer_accept?: boolean
  ecdhe?: string
  expose_fd_listeners?: boolean
  force_sslv3?: boolean
  force_strict_sni?: 'enabled' | 'disabled'
  force_tlsv10?: boolean
  force_tlsv11?: boolean
  force_tlsv12?: boolean
  force_tlsv13?: boolean
  generate_certificates?: boolean
  gid?: number
  group?: string
  guid_prefix?: string
  http_hardening?: string
  id?: string
  idle_ping?: number | null
  interface?: string
  ktls?: 'on' | 'off'
  label?: string
  level?: 'user' | 'operator' | 'admin'
  maxconn?: number
  mode?: string
  mss?: string
  namespace?: string
  nbconn?: number
  nice?: number
  no_alpn?: boolean
  no_ca_names?: boolean
  no_sslv3?: boolean
  no_strict_sni?: boolean
  no_tls_tickets?: boolean
  no_tlsv10?: boolean
  no_tlsv11?: boolean
  no_tlsv12?: boolean
  no_tlsv13?: boolean
  npn?: string
  prefer_client_ciphers?: boolean
  proto?: string
  'quic-cc-algo'?: 'cubic' | 'newreno' | 'bbr' | 'nocc'
  'quic-force-retry'?: boolean
  'quic-socket'?: 'connection' | 'listener'
  quic_cc_algo_burst_size?: number | null
  quic_cc_algo_max_window?: number | null
  severity_output?: 'none' | 'number' | 'string'
  shards?: string
  sigalgs?: string
  ssl?: boolean
  ssl_cafile?: string
  ssl_certificate?: string
  ssl_max_ver?: 'SSLv3' | 'TLSv1.0' | 'TLSv1.1' | 'TLSv1.2' | 'TLSv1.3'
  ssl_min_ver?: 'SSLv3' | 'TLSv1.0' | 'TLSv1.1' | 'TLSv1.2' | 'TLSv1.3'
  sslv3?: 'enabled' | 'disabled'
  strict_sni?: boolean
  tcp_md5sig?: string
  tcp_ss?: 1 | 2 | 3
  tcp_user_timeout?: number | null
  tfo?: boolean
  thread?: string
  tls_ticket_keys?: string
  tls_tickets?: 'enabled' | 'disabled'
  tlsv10?: 'enabled' | 'disabled'
  tlsv11?: 'enabled' | 'disabled'
  tlsv12?: 'enabled' | 'disabled'
  tlsv13?: 'enabled' | 'disabled'
  transparent?: boolean
  uid?: string
  user?: string
  v4v6?: boolean
  v6only?: boolean
  verify?: 'none' | 'optional' | 'required'
}
type Bind = BindParams & {
  address?: string
  metadata?: { [key: string]: { [key: string]: unknown } }
  name: string
  port?: number | null
  'port-range-end'?: number | null
}
type Capture = {
  length: number
  metadata?: { [key: string]: { [key: string]: unknown } }
  type: 'request' | 'response'
}
type Captures = Capture[]
type ForceBeSwitch = {
  cond: 'if' | 'unless'
  cond_test: string
  metadata?: { [key: string]: { [key: string]: unknown } }
}
type ForceBeSwitches = ForceBeSwitch[]
type SslFrontUse = {
  allow_0rtt?: boolean
  alpn?: string
  ca_file?: string
  certificate: string
  ciphers?: string
  ciphersuites?: string
  client_sigalgs?: string
  crl_file?: string
  curves?: string
  ecdhe?: string
  issuer?: string
  key?: string
  metadata?: { [key: string]: { [key: string]: unknown } }
  no_alpn?: boolean
  no_ca_names?: boolean
  npn?: string
  ocsp?: string
  ocsp_update?: 'enabled' | 'disabled'
  sctl?: string
  sigalgs?: string
  ssl_max_ver?: 'SSLv3' | 'TLSv1.0' | 'TLSv1.1' | 'TLSv1.2' | 'TLSv1.3'
  ssl_min_ver?: 'SSLv3' | 'TLSv1.0' | 'TLSv1.1' | 'TLSv1.2' | 'TLSv1.3'
  verify?: 'none' | 'optional' | 'required'
}
type SslFrontUses = SslFrontUse[]
type Frontend = FrontendBase & {
  acl_list?: Acls
  backend_switching_rule_list?: BackendSwitchingRules
  binds?: { [key: string]: Bind }
  capture_list?: Captures
  filter_config_list?: FilterConfigs
  filter_list?: Filters
  filter_rule_list?: FilterRules
  filter_sequence_list?: FilterSequences
  force_be_switch_list?: ForceBeSwitches
  http_after_response_rule_list?: HttpAfterResponseRules
  http_error_rule_list?: HttpErrorRules
  http_request_rule_list?: HttpRequestRules
  http_response_rule_list?: HttpResponseRules
  log_target_list?: LogTargets
  quic_initial_rule_list?: QuicInitialRules
  ssl_front_use_list?: SslFrontUses
  tcp_request_rule_list?: TcpRequestRules
}
type Frontends = Frontend[]
type Binds = Bind[]
type DebugOptions = {
  anonkey?: number | null
  counters?: 'enabled' | 'disabled'
  quick_exit?: boolean
  quiet?: boolean
  stress_level?: number | null
  zero_warning?: boolean
}
type DeviceAtlasOptions = {
  json_file?: string
  log_level?: string
  properties_cookie?: string
  separator?: string
}
type EnvironmentOptions = {
  presetenv?: { name: string; value: string }[]
  resetenv?: string
  setenv?: { name: string; value: string }[]
  unsetenv?: string
}
type FiftyOneDegreesOptions = {
  cache_size?: number
  data_file?: string
  property_name_list?: string
  property_separator?: string
}
type HttpClientOptions = {
  resolvers_disabled?: 'enabled' | 'disabled'
  resolvers_id?: string
  resolvers_prefer?: 'ipv4' | 'ipv6'
  retries?: number
  ssl_ca_file?: string
  ssl_verify?: '' | 'none' | 'required' | null
  timeout_connect?: number | null
}
type HttpCodes = { value: string }
type JwtOptions = { allow_none_alg?: boolean; decrypt_alg_list?: string; decrypt_enc_list?: string }
type LuaOptions = {
  load_per_thread?: string
  loads?: { file: string }[]
  prepend_path?: { path: string; type?: 'path' | 'cpath' }[]
}
type OcspUpdateOptions = {
  disable?: boolean | null
  httpproxy?: { address?: string; port?: number | null }
  maxdelay?: number | null
  mindelay?: number | null
  mode?: 'enabled' | 'disabled'
  timeout?: number | null
}
type PerformanceOptions = {
  busy_polling?: boolean
  fd_hard_limit?: number | null
  max_spread_checks?: number | null
  maxcompcpuusage?: number
  maxcomprate?: number
  maxconn?: number
  maxconnrate?: number
  maxpipes?: number
  maxsessrate?: number
  maxzlibmem?: number
  no_memory_trimming?: boolean
  noepoll?: boolean
  noevports?: boolean
  nogetaddrinfo?: boolean
  nokqueue?: boolean
  noktls?: boolean
  nopoll?: boolean
  noreuseport?: boolean
  nosplice?: boolean
  profiling_memory?: 'enabled' | 'disabled'
  profiling_tasks?: 'auto' | 'enabled' | 'disabled'
  server_state_base?: string
  server_state_file?: string
  spread_checks?: number
  thread_hard_limit?: number | null
}
type SslOptions = {
  acme_scheduler?: 'auto' | 'off'
  ca_base?: string
  crt_base?: string
  default_bind_ciphers?: string
  default_bind_ciphersuites?: string
  default_bind_client_sigalgs?: string
  default_bind_curves?: string
  default_bind_options?: string
  default_bind_sigalgs?: string
  default_server_ciphers?: string
  default_server_ciphersuites?: string
  default_server_client_sigalgs?: string
  default_server_curves?: string
  default_server_options?: string
  default_server_sigalgs?: string
  dh_param_file?: string
  engines?: { algorithms?: string | null; name: string }[]
  issuers_chain_path?: string
  key_base?: string
  load_extra_del_ext?: boolean
  load_extra_files?: string
  maxsslconn?: number
  maxsslrate?: number
  mode_async?: 'enabled' | 'disabled'
  passphrase_cmd?: string
  propquery?: string
  provider?: string
  provider_path?: string
  security_level?: number | null
  server_verify?: 'none' | 'required'
  skip_self_issued_ca?: boolean
}
type TuneBufferOptions = {
  buffers_limit?: number | null
  buffers_reserve?: number
  bufsize?: number
  bufsize_large?: number | null
  bufsize_small?: number | null
  pipesize?: number
  rcvbuf_backend?: number | null
  rcvbuf_client?: number | null
  rcvbuf_frontend?: number | null
  rcvbuf_server?: number | null
  recv_enough?: number
  sndbuf_backend?: number | null
  sndbuf_client?: number | null
  sndbuf_frontend?: number | null
  sndbuf_server?: number | null
}
type TuneLuaOptions = {
  bool_sample_conversion?: 'normal' | 'pre-3.1-bug'
  burst_timeout?: number | null
  forced_yield?: number
  log_loggers?: 'enabled' | 'disabled'
  log_stderr?: 'auto' | 'enabled' | 'disabled'
  maxmem?: number | null
  openlibs?: string
  service_timeout?: number | null
  session_timeout?: number | null
  task_timeout?: number | null
}
type TuneOptions = {
  applet_zero_copy_forwarding?: 'enabled' | 'disabled'
  cli_max_payload_size?: number | null
  comp_maxlevel?: number
  comp_res_ring?: 'enabled' | 'disabled'
  debug_file_directories?: string[]
  defaults_purge?: boolean
  defaults_purge_servers?: boolean
  disable_elf_symbols?: boolean
  disable_fast_forward?: boolean
  disable_zero_copy_forwarding?: boolean
  epoll_mask_events?: ('err' | 'hup' | 'rdhup')[]
  events_max_events_at_once?: number
  fail_alloc?: boolean
  fd_edge_triggered?: 'enabled' | 'disabled'
  fd_tables?: 'shared' | 'per-thread-group'
  glitches_kill_cpu_usage?: number | null
  h1_be_glitches_threshold?: number
  h1_fe_glitches_threshold?: number
  h1_zero_copy_fwd_recv?: 'enabled' | 'disabled'
  h1_zero_copy_fwd_send?: 'enabled' | 'disabled'
  h2_be_glitches_threshold?: number | null
  h2_be_initial_window_size?: number
  h2_be_max_concurrent_streams?: number
  h2_be_max_frames_at_once?: number
  h2_be_rxbuf?: number | null
  h2_fe_enabled?: 'enabled' | 'disabled'
  h2_fe_glitches_threshold?: number | null
  h2_fe_initial_window_size?: number
  h2_fe_max_concurrent_streams?: number
  h2_fe_max_frames_at_once?: number
  h2_fe_max_rst_at_once?: number
  h2_fe_max_total_streams?: number | null
  h2_fe_rxbuf?: number | null
  h2_header_table_size?: number
  h2_initial_window_size?: number | null
  h2_log_errors?: 'none' | 'connection' | 'stream'
  h2_max_concurrent_streams?: number
  h2_max_frame_size?: number
  h2_zero_copy_fwd_send?: 'enabled' | 'disabled'
  http_cookielen?: number
  http_logurilen?: number
  http_maxhdr?: number
  idle_pool_shared?: 'enabled' | 'disabled' | 'full'
  idletimer?: number | null
  listener_default_shards?: 'by-process' | 'by-thread' | 'by-group'
  listener_multi_queue?: 'enabled' | 'disabled'
  max_checks_per_thread?: number | null
  max_rules_at_once?: number | null
  maxaccept?: number
  maxpollevents?: number
  maxrewrite?: number
  memory_hot_size?: number | null
  notsent_lowat_client?: number | null
  notsent_lowat_server?: number | null
  pattern_cache_size?: number | null
  peers_max_updates_at_once?: number
  pool_high_fd_ratio?: number
  pool_low_fd_ratio?: number
  pt_zero_copy_forwarding?: 'enabled' | 'disabled'
  renice_runtime?: number | null
  renice_startup?: number | null
  ring_queues?: number | null
  runqueue_depth?: number
  sched_low_latency?: 'enabled' | 'disabled'
  sched_remote_work_budget?: number
  stick_counters?: number | null
  streams_elasticity?: number | null
  takeover_other_tg_connections?: 'none' | 'restricted' | 'full'
}
type TuneQuicOptions = {
  be_cc_cubic_min_losses?: number | null
  be_cc_hystart?: 'enabled' | 'disabled'
  be_cc_max_frame_loss?: number | null
  be_cc_max_win_size?: number | null
  be_cc_reorder_ratio?: number | null
  be_max_idle_timeout?: number | null
  be_sec_glitches_threshold?: number | null
  be_stream_data_ratio?: number | null
  be_stream_max_concurrent?: number | null
  be_stream_rxbuf?: number | null
  be_tx_pacing?: 'enabled' | 'disabled'
  be_tx_udp_gso?: 'enabled' | 'disabled'
  fe_cc_cubic_min_losses?: number | null
  fe_cc_hystart?: 'enabled' | 'disabled'
  fe_cc_max_frame_loss?: number | null
  fe_cc_max_win_size?: number | null
  fe_cc_reorder_ratio?: number | null
  fe_max_idle_timeout?: number | null
  fe_sec_glitches_threshold?: number | null
  fe_sec_retry_threshold?: number | null
  fe_sock_per_conn?: 'default-on' | 'force-off'
  fe_stream_data_ratio?: number | null
  fe_stream_max_concurrent?: number | null
  fe_stream_rxbuf?: number | null
  fe_tx_pacing?: 'enabled' | 'disabled'
  fe_tx_udp_gso?: 'enabled' | 'disabled'
  frontend_max_idle_timeout?: number | null
  frontend_max_streams_bidi?: number | null
  frontend_max_tx_memory?: number | null
  frontend_stream_max_total?: number | null
  listen?: 'enabled' | 'disabled'
  max_frame_loss?: number | null
  mem_tx_max?: number | null
  reorder_ratio?: number | null
  retry_threshold?: number | null
  sec_stateless_reset_rate?: number | null
  socket_owner?: 'listener' | 'connection'
  zero_copy_fwd_send?: 'enabled' | 'disabled'
}
type TuneSslOptions = {
  cachesize?: number | null
  capture_buffer_size?: number | null
  certificate_compression?: 'auto' | 'disabled'
  ctx_cache_size?: number
  default_dh_param?: number
  force_private_cache?: boolean
  hard_maxrecord?: number | null
  keylog?: 'enabled' | 'disabled'
  keyupdate_rate_limit?: number | null
  ktls_unsafe?: boolean
  lifetime?: number | null
  maxrecord?: number | null
  ocsp_update_max_delay?: number | null
  ocsp_update_min_delay?: number | null
}
type TuneVarsOptions = {
  from_map_max?: number | null
  global_max_size?: number | null
  proc_max_size?: number | null
  reqres_max_size?: number | null
  sess_max_size?: number | null
  txn_max_size?: number | null
}
type TuneZlibOptions = { memlevel?: number; windowsize?: number }
type WurflOptions = {
  cache_size?: number
  data_file?: string
  information_list?: string
  information_list_separator?: string
  patch_file?: string
}
type GlobalBase = {
  acceptable_http_request_violations?: string[]
  acceptable_http_response_violations?: string[]
  chroot?: string
  close_spread_time?: number | null
  cluster_secret?: string
  cpu_affinity?: {
    affinity: 'per-core' | 'per-group' | 'auto' | 'per-thread' | 'per-ccx'
    argument?: 'auto' | 'loose'
  }
  cpu_maps?: { cpu_set: string; process: string }[]
  cpu_policy?:
    | 'none'
    | 'efficiency'
    | 'first-usable-node'
    | 'group-by-2-ccx'
    | 'group-by-2-clusters'
    | 'group-by-3-ccx'
    | 'group-by-3-clusters'
    | 'group-by-4-ccx'
    | 'group-by-4-cluster'
    | 'group-by-ccx'
    | 'group-by-cluster'
    | 'performance'
    | 'resource'
  cpu_set?: {
    directive:
      | 'reset'
      | 'drop-cpu'
      | 'only-cpu'
      | 'drop-node'
      | 'only-node'
      | 'drop-cluster'
      | 'only-cluster'
      | 'drop-core'
      | 'only-core'
      | 'drop-thread'
      | 'only-thread'
    set?: string
  }[]
  daemon?: boolean
  debug_options?: DebugOptions
  default_path?: { path?: string; type: 'current' | 'config' | 'parent' | 'origin' }
  description?: string
  device_atlas_options?: DeviceAtlasOptions
  dns_accept_family?: string
  environment_options?: EnvironmentOptions
  expose_deprecated_directives?: boolean
  expose_experimental_directives?: boolean
  external_check?: boolean
  fifty_one_degrees_options?: FiftyOneDegreesOptions
  filter_api?: 'default' | 'downgrade-to-legacy'
  force_cfg_parser_pause?: number | null
  gid?: number
  grace?: number | null
  group?: string
  h1_accept_payload_with_any_method?: boolean
  h1_case_adjust?: { from: string; to: string }[]
  h1_case_adjust_file?: string
  h1_do_not_close_on_insecure_transfer_encoding?: boolean
  h2_workaround_bogus_websocket_clients?: boolean
  hard_stop_after?: number | null
  harden?: {
    reject_privileged_ports?: { quic?: 'enabled' | 'disabled'; tcp?: 'enabled' | 'disabled' }
  }
  http_client_options?: HttpClientOptions
  http_err_codes?: HttpCodes[]
  http_fail_codes?: HttpCodes[]
  insecure_fork_wanted?: boolean
  insecure_setuid_wanted?: boolean
  jwt_options?: JwtOptions
  limited_quic?: boolean
  localpeer?: string
  log_send_hostname?: { enabled: 'enabled' | 'disabled'; param?: string }
  log_tag?: string
  lua_options?: LuaOptions
  'master-worker'?: boolean
  max_threads_per_group?: number | null
  metadata?: { [key: string]: { [key: string]: unknown } }
  mworker_max_reloads?: number | null
  nbthread?: number
  no_quic?: boolean
  node?: string
  numa_cpu_mapping?: 'enabled' | 'disabled'
  ocsp_update_options?: OcspUpdateOptions
  on_unreliable_rules?: 'notice' | 'warn' | 'ignore'
  performance_options?: PerformanceOptions
  pidfile?: string
  pp2_never_send_local?: boolean
  prealloc_fd?: boolean
  runtime_apis?: (BindParams & { address: string; name?: string })[]
  set_dumpable?: boolean
  set_var?: { expr: string; name: string }[]
  set_var_fmt?: { format: string; name: string }[]
  setcap?: string
  shm_stats_file?: string
  shm_stats_file_max_objects?: number | null
  ssl_options?: SslOptions
  stats_calculate_max_counters?: 'enabled' | 'disabled'
  stats_file?: string
  stats_maxconn?: number | null
  stats_timeout?: number | null
  strict_limits?: boolean
  thread_group_lines?: { group: string; num_or_range: string }[]
  thread_groups?: number
  tune_buffer_options?: TuneBufferOptions
  tune_lua_options?: TuneLuaOptions
  tune_options?: TuneOptions
  tune_quic_options?: TuneQuicOptions
  tune_ssl_options?: TuneSslOptions
  tune_vars_options?: TuneVarsOptions
  tune_zlib_options?: TuneZlibOptions
  uid?: number
  ulimit_n?: number
  unresolvable_server_fqdn?: 'fail' | 'warn'
  user?: string
  warn_blocked_traffic_after?: number | null
  worker_id?: string
  wurfl_options?: WurflOptions
}
type Global = GlobalBase & { log_target_list?: LogTargets }
type Group = {
  metadata?: { [key: string]: { [key: string]: unknown } }
  name: string
  users?: string
}
type Groups = Group[]
type HealthCheck = { [key: string]: unknown }
type HealthChecks = HealthCheck[]
type HttpErrorsSection = {
  error_files: Errorfile[]
  metadata?: { [key: string]: { [key: string]: unknown } }
  name: string
}
type HttpErrorsSections = HttpErrorsSection[]
type HttpHardening = {
  all?: 'on' | 'off'
  all_delete?: 'on' | 'off'
  all_reject?: 'on' | 'off'
  delete_all_trailer_fields?: 'on' | 'off'
  delete_underscore_in_header_name?: 'on' | 'off'
  delete_underscore_in_trailer_name?: 'on' | 'off'
  delete_unregistered_header_fields?: 'on' | 'off'
  delete_unregistered_trailer_fields?: 'on' | 'off'
  from?: string
  metadata?: { [key: string]: { [key: string]: unknown } }
  name: string
  reject_advanced_methods?: 'on' | 'off'
  reject_content_length_leading_zero?: 'on' | 'off'
  reject_content_length_with_te?: 'on' | 'off'
  reject_ctl_in_header_trailer?: 'on' | 'off'
  reject_duplicate_content_length?: 'on' | 'off'
  reject_duplicate_host_header?: 'on' | 'off'
  reject_forbidden_payload?: 'on' | 'off'
  reject_header_trailer_folding?: 'on' | 'off'
  reject_lowercase_method?: 'on' | 'off'
  reject_out_of_range_status?: 'on' | 'off'
  reject_underscore_in_header_name?: 'on' | 'off'
  reject_underscore_in_trailer_name?: 'on' | 'off'
  reject_unexpected_request_payload?: 'on' | 'off'
  reject_unexpected_request_upgrade?: 'on' | 'off'
}
type HttpHardenings = HttpHardening[]
type LogForwardBase = {
  'assume-rfc6587-ntf'?: boolean
  backlog?: number | null
  'dont-parse-log'?: boolean
  host?: 'append' | 'fill' | 'keep' | 'replace'
  maxconn?: number | null
  metadata?: { [key: string]: { [key: string]: unknown } }
  name: string
  timeout_client?: number | null
}
type DgramBind = {
  address?: string
  interface?: string
  metadata?: { [key: string]: { [key: string]: unknown } }
  name: string
  namespace?: string
  port?: number | null
  'port-range-end'?: number | null
  transparent?: boolean
}
type LogForward = LogForwardBase & {
  binds?: { [key: string]: Bind }
  dgram_binds?: { [key: string]: DgramBind }
  log_target_list?: LogTargets
}
type LogForwards = LogForward[]
type DgramBinds = DgramBind[]
type LogProfileStep = {
  drop?: 'enabled' | 'disabled'
  format?: string
  metadata?: { [key: string]: { [key: string]: unknown } }
  sd?: string
  step:
    | 'accept'
    | 'any'
    | 'close'
    | 'connect'
    | 'error'
    | 'request'
    | 'response'
    | 'http-req'
    | 'http-res'
    | 'http-after-res'
    | 'quic-init'
    | 'tcp-req-conn'
    | 'tcp-req-cont'
    | 'tcp-req-sess'
}
type LogProfileSteps = LogProfileStep[]
type LogProfile = {
  log_tag?: string
  metadata?: { [key: string]: { [key: string]: unknown } }
  name: string
  steps?: LogProfileSteps
}
type LogProfiles = LogProfile[]
type LoggersSectionBase = { metadata?: { [key: string]: { [key: string]: unknown } }; name: string }
type LoggersSection = LoggersSectionBase & { log_target_list?: LogTargets }
type LoggersSections = LoggersSection[]
type MailerEntry = {
  address: string
  metadata?: { [key: string]: { [key: string]: unknown } }
  name: string
  port: number
}
type MailerEntries = MailerEntry[]
type MailersSectionBase = {
  metadata?: { [key: string]: { [key: string]: unknown } }
  name: string
  timeout?: number | null
}
type MailersSection = MailersSectionBase & { mailer_entries?: { [key: string]: MailerEntry } }
type MailersSections = MailersSection[]
type Nameserver = {
  address: string
  metadata?: { [key: string]: { [key: string]: unknown } }
  name: string
  port?: number | null
}
type Nameservers = Nameserver[]
type PeerEntry = {
  address: string
  metadata?: { [key: string]: { [key: string]: unknown } }
  name: string
  port: number | null
  shard?: number
}
type PeerEntries = PeerEntry[]
type DefaultBind = BindParams & {
  metadata?: { [key: string]: { [key: string]: unknown } }
  name?: string
}
type PeerSectionBase = {
  default_bind?: DefaultBind
  default_server?: DefaultServer
  disabled?: boolean
  enabled?: boolean
  metadata?: { [key: string]: { [key: string]: unknown } }
  name: string
  shards?: number
}
type Table = {
  expire?: string | null
  metadata?: { [key: string]: { [key: string]: unknown } }
  name: string
  no_purge?: boolean
  recv_only?: boolean
  size?: string
  store?: string
  type?: 'ip' | 'integer' | 'string' | 'binary'
  type_len?: number | null
  write_to?: string | null
}
type PeerSection = PeerSectionBase & {
  binds?: { [key: string]: Bind }
  log_target_list?: LogTargets
  peer_entries?: { [key: string]: PeerEntry }
  servers?: { [key: string]: Server }
  tables?: { [key: string]: Table }
}
type PeerSections = PeerSection[]
type Tables = Table[]
type ResolverBase = {
  accepted_payload_size?: number
  hold_nx?: number | null
  hold_obsolete?: number | null
  hold_other?: number | null
  hold_refused?: number | null
  hold_timeout?: number | null
  hold_valid?: number | null
  metadata?: { [key: string]: { [key: string]: unknown } }
  name: string
  'parse-resolv-conf'?: boolean
  resolve_retries?: number
  timeout_resolve?: number
  timeout_retry?: number
}
type Resolver = ResolverBase & { nameservers?: { [key: string]: Nameserver } }
type Resolvers = Resolver[]
type RingBase = {
  backing_file?: string
  description?: string
  format?: 'iso' | 'local' | 'raw' | 'rfc3164' | 'rfc5424' | 'short' | 'priority' | 'timed'
  maxlen?: number | null
  metadata?: { [key: string]: { [key: string]: unknown } }
  name: string
  size?: number | null
  timeout_connect?: number | null
  timeout_server?: number | null
}
type Ring = RingBase & { servers?: { [key: string]: Server } }
type Rings = Ring[]
type TraceEntry = { metadata?: { [key: string]: { [key: string]: unknown } }; trace: string }
type TraceEntries = TraceEntry[]
type Traces = { entries?: TraceEntries; metadata?: { [key: string]: { [key: string]: unknown } } }
type UserlistBase = { metadata?: { [key: string]: { [key: string]: unknown } }; name: string }
type User = {
  groups?: string
  metadata?: { [key: string]: { [key: string]: unknown } }
  password: string
  secure_password: boolean
  username: string
}
type Userlist = UserlistBase & {
  groups?: { [key: string]: Group }
  users?: { [key: string]: User }
}
type Userlists = Userlist[]
type Users = User[]
type Reload = {
  id?: string
  reload_timestamp?: number
  response?: string
  status?: 'failed' | 'in_progress' | 'succeeded'
}
type Reloads = Reload[]
type AclFile = { description?: string; id?: string; storage_name?: string }
type AclFiles = AclFile[]
type AclFileEntry = { id?: string; value?: string }
type AclFilesEntries = AclFileEntry[]
type AcmeCertificateStatus = {
  acme_section?: string
  certificate?: string
  expiries_in?: string
  expiry_date?: string
  renewal_in?: string
  scheduled_renewal?: string
  state?: string
}
type AcmeStatus = AcmeCertificateStatus[]
type RuntimeServer = {
  address?: string
  admin_state?: 'ready' | 'maint' | 'drain'
  agent_addr?: string
  agent_port?: number | null
  agent_state?: number | null
  backend_forced_id?: number | null
  backend_id?: number | null
  backend_name?: string
  check_addr?: string
  check_health?: number | null
  check_port?: number | null
  check_result?: number | null
  check_state?: number | null
  check_status?: number | null
  forced_id?: number | null
  fqdn?: string
  id?: string
  iweight?: number | null
  last_time_change?: number | null
  name?: string
  operational_state?: 'up' | 'down' | 'stopping'
  port?: number | null
  srvrecord?: string
  use_ssl?: boolean
  uweight?: number | null
  weight?: number | null
}
type RuntimeServers = RuntimeServer[]
type RuntimeAddServer = {
  address?: string
  'agent-addr'?: string
  'agent-check'?: 'enabled' | 'disabled'
  'agent-inter'?: number | null
  'agent-port'?: number | null
  'agent-send'?: string
  allow_0rtt?: boolean
  alpn?: string
  backup?: 'enabled' | 'disabled'
  check?: 'enabled' | 'disabled'
  'check-send-proxy'?: 'enabled' | 'disabled'
  'check-sni'?: string
  'check-ssl'?: 'enabled' | 'disabled'
  check_alpn?: string
  check_proto?: string
  check_via_socks4?: 'enabled' | 'disabled'
  ciphers?: string
  ciphersuites?: string
  crl_file?: string
  downinter?: number | null
  error_limit?: number | null
  fall?: number | null
  fastinter?: number | null
  force_sslv3?: 'enabled' | 'disabled'
  force_tlsv10?: 'enabled' | 'disabled'
  force_tlsv11?: 'enabled' | 'disabled'
  force_tlsv12?: 'enabled' | 'disabled'
  force_tlsv13?: 'enabled' | 'disabled'
  health_check_address?: string
  health_check_port?: number | null
  id?: string
  inter?: number | null
  maintenance?: 'enabled' | 'disabled'
  maxconn?: number | null
  maxqueue?: number | null
  minconn?: number | null
  name?: string
  no_sslv3?: 'enabled' | 'disabled'
  no_tlsv10?: 'enabled' | 'disabled'
  no_tlsv11?: 'enabled' | 'disabled'
  no_tlsv12?: 'enabled' | 'disabled'
  no_tlsv13?: 'enabled' | 'disabled'
  npn?: string
  observe?: 'layer4' | 'layer7'
  'on-error'?: 'fastinter' | 'fail-check' | 'sudden-death' | 'mark-down'
  'on-marked-down'?: 'shutdown-sessions'
  'on-marked-up'?: 'shutdown-backup-sessions'
  pool_low_conn?: number | null
  pool_max_conn?: number | null
  pool_purge_delay?: number | null
  port?: number | null
  proto?: string
  'proxy-v2-options'?: (
    | 'authority'
    | 'cert-cn'
    | 'cert-key'
    | 'cert-sig'
    | 'crc32c'
    | 'ssl'
    | 'ssl-cipher'
    | 'unique-id'
  )[]
  rise?: number | null
  'send-proxy'?: 'enabled' | 'disabled'
  'send-proxy-v2'?: 'enabled' | 'disabled'
  send_proxy_v2_ssl?: 'enabled' | 'disabled'
  send_proxy_v2_ssl_cn?: 'enabled' | 'disabled'
  slowstart?: number | null
  sni?: string
  source?: string
  ssl?: 'enabled' | 'disabled'
  ssl_cafile?: string
  ssl_certificate?: string
  ssl_max_ver?: 'SSLv3' | 'TLSv1.0' | 'TLSv1.1' | 'TLSv1.2' | 'TLSv1.3'
  ssl_min_ver?: 'SSLv3' | 'TLSv1.0' | 'TLSv1.1' | 'TLSv1.2' | 'TLSv1.3'
  ssl_reuse?: 'enabled' | 'disabled'
  tfo?: 'enabled' | 'disabled'
  tls_tickets?: 'enabled' | 'disabled'
  track?: string
  verify?: 'none' | 'required'
  verifyhost?: string
  weight?: number | null
  ws?: 'auto' | 'h1' | 'h2'
}
type ProcessInfoItem = {
  active_peers?: number | null
  busy_polling?: number | null
  bytes_out_rate?: number | null
  compress_bps_in?: number | null
  compress_bps_out?: number | null
  compress_bps_rate_lim?: number | null
  conn_rate?: number | null
  conn_rate_limit?: number | null
  connected_peers?: number | null
  cum_conns?: number | null
  cum_req?: number | null
  cum_ssl_conns?: number | null
  curr_conns?: number | null
  curr_ssl_conns?: number | null
  dropped_logs?: number | null
  failed_resolutions?: number | null
  hard_max_conn?: number | null
  idle_pct?: number | null
  jobs?: number | null
  listeners?: number | null
  max_conn?: number | null
  max_conn_rate?: number | null
  max_pipes?: number | null
  max_sess_rate?: number | null
  max_sock?: number | null
  max_ssl_conns?: number | null
  max_ssl_rate?: number | null
  max_zlib_mem_usage?: number | null
  mem_max_mb?: number | null
  nbthread?: number | null
  node?: string
  pid?: number | null
  pipes_free?: number | null
  pipes_used?: number | null
  pool_alloc_mb?: number | null
  pool_failed?: number | null
  pool_used_mb?: number | null
  process_num?: number | null
  processes?: number | null
  release_date?: string
  run_queue?: number | null
  sess_rate?: number | null
  sess_rate_limit?: number | null
  ssl_backend_key_rate?: number | null
  ssl_backend_max_key_rate?: number | null
  ssl_cache_lookups?: number | null
  ssl_cache_misses?: number | null
  ssl_frontend_key_rate?: number | null
  ssl_frontend_max_key_rate?: number | null
  ssl_frontend_session_reuse?: number | null
  ssl_rate?: number | null
  ssl_rate_limit?: number | null
  stopping?: number | null
  tasks?: number | null
  total_bytes_out?: number | null
  ulimit_n?: number | null
  unstoppable?: number | null
  uptime?: number | null
  version?: string
  zlib_mem_usage?: number | null
}
type ProcessInfo = { error?: string; info?: ProcessInfoItem; runtimeAPI?: string }
type Map = {
  description?: string
  file?: string
  id?: string
  size?: number | null
  storage_name?: string
}
type Maps = Map[]
type MapEntry = { id?: string; key?: string; value?: string }
type MapEntries = MapEntry[]
type SslCaFile = { count?: string; file?: string; storage_name?: string }
type SslCaFiles = SslCaFile[]
type SslCertificate = {
  algorithm?: string
  authority_key_id?: string
  chain_issuer?: string
  chain_subject?: string
  description?: string
  domains?: string
  file?: string
  ip_addresses?: string
  issuers?: string
  not_after?: string | null
  not_before?: string | null
  serial?: string
  sha1_finger_print?: string
  sha256_finger_print?: string
  size?: number | null
  status?: string
  storage_name?: string
  subject?: string
  subject_alternative_names?: string
  subject_key_id?: string
}
type SslCertificates = SslCertificate[]
type SslCrl = { description?: string; file?: string; storage_name?: string }
type SslCrls = SslCrl[]
type SslCrlEntry = {
  issuer?: string
  last_update?: string
  next_update?: string
  revoked_certificates?: { revocation_date?: string; serial_number?: string }[]
  signature_algorithm?: string
  status?: string
  storage_name?: string
  version?: string
}
type SslCrlEntries = SslCrlEntry[]
type SslCrtList = { file?: string }
type SslCrtLists = SslCrtList[]
type SslCrtListEntry = {
  file?: string
  line_number?: number
  sni_filter?: string[]
  ssl_bind_config?: string
}
type SslCrtListEntries = SslCrtListEntry[]
type StickTable = {
  fields?: {
    field?:
      | 'bytes_in_cnt'
      | 'bytes_in_rate'
      | 'bytes_out_cnt'
      | 'bytes_out_rate'
      | 'conn_cnt'
      | 'conn_cur'
      | 'conn_rate'
      | 'glitch_cnt'
      | 'glitch_rate'
      | 'gpc'
      | 'gpc_rate'
      | 'gpc0'
      | 'gpc0_rate'
      | 'gpc1'
      | 'gpc1_rate'
      | 'gpt0'
      | 'gpt'
      | 'http_req_cnt'
      | 'http_req_rate'
      | 'http_err_cnt'
      | 'http_err_rate'
      | 'http_fail_cnt'
      | 'http_fail_rate'
      | 'server_id'
      | 'sess_cnt'
      | 'sess_rate'
    idx?: number
    period?: number
    type?: 'rate' | 'counter'
  }[]
  name?: string
  size?: number | null
  type?: 'ip' | 'ipv6' | 'integer' | 'string' | 'binary'
  used?: number | null
}
type StickTables = StickTable[]
type StickTableEntry = {
  bytes_in_cnt?: number | null
  bytes_in_rate?: number | null
  bytes_out_cnt?: number | null
  bytes_out_rate?: number | null
  conn_cnt?: number | null
  conn_cur?: number | null
  conn_rate?: number | null
  exp?: number | null
  glitch_cnt?: number | null
  glitch_rate?: number | null
  gpc?: { idx?: number; value?: number | null }
  gpc_rate?: { idx?: number; value?: number | null }
  gpc0?: number | null
  gpc0_rate?: number | null
  gpc1?: number | null
  gpc1_rate?: number | null
  gpt?: { idx?: number; value?: number | null }
  gpt0?: number | null
  http_err_cnt?: number | null
  http_err_rate?: number | null
  http_fail_cnt?: number | null
  http_fail_rate?: number | null
  http_req_cnt?: number | null
  http_req_rate?: number | null
  id?: string
  key?: string
  server_id?: number | null
  sess_cnt?: number | null
  sess_rate?: number | null
  use?: boolean
}
type StickTableEntries = StickTableEntry[]
type Site = {
  farms?: {
    balance?: Balance
    cond?: 'if' | 'unless'
    cond_test?: string
    forwardfor?: Forwardfor
    mode?: 'http' | 'tcp'
    name: string
    servers?: Server[]
    use_as: 'default' | 'conditional'
  }[]
  name: string
  service?: {
    http_connection_mode?:
      | 'http-tunnel'
      | 'httpclose'
      | 'forced-close'
      | 'http-server-close'
      | 'http-keep-alive'
    listeners?: Bind[]
    maxconn?: number | null
    mode?: 'http' | 'tcp'
  }
}
type Sites = Site[]
type SpoeFiles = string[]
type SpoeScope = string
type SpoeScopes = SpoeScope[]
type SpoeAgent = {
  async?: 'enabled' | 'disabled'
  'continue-on-error'?: 'enabled'
  'dontlog-normal'?: 'enabled' | 'disabled'
  'engine-name'?: string
  'force-set-var'?: 'enabled'
  groups?: string
  hello_timeout?: number
  idle_timeout?: number
  log?: LogTargets
  'max-frame-size'?: number
  'max-waiting-frames'?: number
  maxconnrate?: number
  maxerrrate?: number
  messages?: string
  name: string
  'option_set-on-error'?: string
  'option_set-process-time'?: string
  'option_set-total-time'?: string
  'option_var-prefix'?: string
  pipelining?: 'enabled' | 'disabled'
  processing_timeout?: number
  'register-var-names'?: string
  'send-frag-payload'?: 'enabled' | 'disabled'
  'use-backend'?: string
}
type SpoeAgents = SpoeAgent[]
type SpoeGroup = { messages?: string; name: string }
type SpoeGroups = SpoeGroup[]
type SpoeMessage = {
  acl?: Acls
  args?: string
  event?: {
    cond?: 'if' | 'unless'
    cond_test?: string
    name:
      | 'on-backend-http-request'
      | 'on-backend-tcp-request'
      | 'on-client-session'
      | 'on-frontend-http-request'
      | 'on-frontend-tcp-request'
      | 'on-http-response'
      | 'on-server-session'
      | 'on-tcp-response'
  }
  name: string
}
type SpoeMessages = SpoeMessage[]
type SpoeTransaction = {
  _version?: number
  id?: string
  status?: 'failed' | 'in_progress' | 'success'
}
type SpoeTransactions = SpoeTransaction[]
type NativeStatStats = {
  act?: number | null
  addr?: string
  agent_code?: number | null
  agent_desc?: string
  agent_duration?: number | null
  agent_fall?: number | null
  agent_health?: number | null
  agent_rise?: number | null
  agent_status?: 'UNK' | 'INI' | 'SOCKERR' | 'L4OK' | 'L4TOUT' | 'L4CON' | 'L7OK' | 'L7STS'
  algo?: string
  bck?: number | null
  bin?: number | null
  bout?: number | null
  check_code?: number | null
  check_desc?: string
  check_duration?: number | null
  check_fall?: number | null
  check_health?: number | null
  check_rise?: number | null
  check_status?:
    | 'UNK'
    | 'INI'
    | 'SOCKERR'
    | 'L4OK'
    | 'L4TOUT'
    | 'L4CON'
    | 'L6OK'
    | 'L6TOUT'
    | 'L6RSP'
    | 'L7OK'
    | 'L7OKC'
    | 'L7TOUT'
    | 'L7RSP'
    | 'L7STS'
  chkdown?: number | null
  chkfail?: number | null
  cli_abrt?: number | null
  comp_byp?: number | null
  comp_in?: number | null
  comp_out?: number | null
  comp_rsp?: number | null
  conn_rate?: number | null
  conn_rate_max?: number | null
  conn_tot?: number | null
  cookie?: string
  ctime?: number | null
  dcon?: number | null
  downtime?: number | null
  dreq?: number | null
  dresp?: number | null
  dses?: number | null
  econ?: number | null
  ereq?: number | null
  eresp?: number | null
  hanafail?: string
  hrsp_1xx?: number | null
  hrsp_2xx?: number | null
  hrsp_3xx?: number | null
  hrsp_4xx?: number | null
  hrsp_5xx?: number | null
  hrsp_other?: number | null
  iid?: number | null
  intercepted?: number | null
  last_agt?: string | null
  last_chk?: string | null
  lastchg?: number | null
  lastsess?: number | null
  lbtot?: number | null
  mode?: 'tcp' | 'http' | 'health' | 'unknown'
  pid?: number | null
  qcur?: number | null
  qlimit?: number | null
  qmax?: number | null
  qtime?: number | null
  rate?: number | null
  rate_lim?: number | null
  rate_max?: number | null
  req_rate?: number | null
  req_rate_max?: number | null
  req_tot?: number | null
  rtime?: number | null
  scur?: number | null
  sid?: number | null
  slim?: number | null
  smax?: number | null
  srv_abrt?: number | null
  status?: 'UP' | 'DOWN' | 'NOLB' | 'MAINT' | 'no check'
  stot?: number | null
  throttle?: number | null
  tracked?: string
  ttime?: number | null
  weight?: number | null
  wredis?: number | null
  wretr?: number | null
}
type NativeStat = {
  backend_name?: string
  name?: string
  stats?: NativeStatStats
  type?: 'backend' | 'server' | 'frontend'
}
type NativeStats = { error?: string; runtimeAPI?: string; stats?: NativeStat[] }
type GeneralFile = {
  description?: string
  file?: string
  id?: string
  size?: number | null
  storage_name?: string
}
type GeneralFiles = GeneralFile[]
type SslCrtListFile = {
  description?: string
  file?: string
  size?: number | null
  storage_name?: string
}
type SslCrtListFiles = SslCrtListFile[]
type Transaction = {
  _version?: number
  id?: string
  status?: 'failed' | 'outdated' | 'in_progress' | 'success'
}
type Transactions = Transaction[]
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/': {
      $get:
        | { input: {}; output: Endpoints; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/health': {
      $get:
        | { input: {}; output: Health; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/info': {
      $get:
        | { input: {}; output: Info; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/service_discovery/aws': {
      $get:
        | { input: {}; output: AwsRegions; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
      $post:
        | { input: { json: AwsRegion }; output: AwsRegion; outputFormat: 'json'; status: 201 }
        | { input: { json: AwsRegion }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { json: AwsRegion }; output: Error; outputFormat: 'json'; status: 409 }
        | { input: { json: AwsRegion }; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/service_discovery/aws/:id': {
      $delete:
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { id: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { id: string } }; output: Error; outputFormat: 'json'; status: 200 }
      $get:
        | { input: { param: { id: string } }; output: AwsRegion; outputFormat: 'json'; status: 200 }
        | { input: { param: { id: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { id: string } }; output: Error; outputFormat: 'json'; status: 200 }
      $put:
        | {
            input: { param: { id: string } } & { json: AwsRegion }
            output: AwsRegion
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: AwsRegion }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { json: AwsRegion }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { json: AwsRegion }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/service_discovery/consul': {
      $get:
        | { input: {}; output: Consuls; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
      $post:
        | { input: { json: Consul }; output: Consul; outputFormat: 'json'; status: 201 }
        | { input: { json: Consul }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { json: Consul }; output: Error; outputFormat: 'json'; status: 409 }
        | { input: { json: Consul }; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/service_discovery/consul/:id': {
      $delete:
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { id: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { id: string } }; output: Error; outputFormat: 'json'; status: 200 }
      $get:
        | { input: { param: { id: string } }; output: Consul; outputFormat: 'json'; status: 200 }
        | { input: { param: { id: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { id: string } }; output: Error; outputFormat: 'json'; status: 200 }
      $put:
        | {
            input: { param: { id: string } } & { json: Consul }
            output: Consul
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: Consul }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { json: Consul }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { json: Consul }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services': {
      $get:
        | { input: {}; output: Endpoints; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/services/haproxy': {
      $get:
        | { input: {}; output: Endpoints; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/services/haproxy/configuration': {
      $get:
        | { input: {}; output: Endpoints; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/services/haproxy/configuration/acme': {
      $get:
        | {
            input: { query: { transaction_id?: string } }
            output: AcmeProviders
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: AcmeProvider }
            output: AcmeProvider
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: AcmeProvider }
            output: AcmeProvider
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: AcmeProvider }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: AcmeProvider }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: AcmeProvider }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/acme/:name': {
      $delete:
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { name: string } } & { query: { transaction_id?: string } }
            output: AcmeProvider
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: AcmeProvider }
            output: AcmeProvider
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: AcmeProvider }
            output: AcmeProvider
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: AcmeProvider }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: AcmeProvider }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: AcmeProvider }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends': {
      $get:
        | {
            input: { query: { transaction_id?: string; full_section?: string } }
            output: Backends
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { transaction_id?: string; full_section?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Backend }
            output: Backend
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Backend }
            output: Backend
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Backend }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Backend }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Backend }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:name': {
      $delete:
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: Backend
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Backend }
            output: Backend
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Backend }
            output: Backend
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Backend }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Backend }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Backend }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:parent_name/acls': {
      $get:
        | {
            input: { param: { parent_name: string } } & {
              query: { acl_name?: string; transaction_id?: string }
            }
            output: Acls
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { acl_name?: string; transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acls }
            output: Acls
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acls }
            output: Acls
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acls }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acls }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:parent_name/acls/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Acl
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Acl
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Acl
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Acl
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Acl
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:parent_name/filter_configs': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: FilterConfigs
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfigs }
            output: FilterConfigs
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfigs }
            output: FilterConfigs
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfigs }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfigs }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:parent_name/filter_configs/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: FilterConfig
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfig }
            output: FilterConfig
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfig }
            output: FilterConfig
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfig }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfig }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfig }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfig }
            output: FilterConfig
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfig }
            output: FilterConfig
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfig }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfig }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfig }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:parent_name/filter_rules': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: FilterRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRules }
            output: FilterRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRules }
            output: FilterRules
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRules }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRules }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:parent_name/filter_rules/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: FilterRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRule }
            output: FilterRule
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRule }
            output: FilterRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRule }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRule }
            output: FilterRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRule }
            output: FilterRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRule }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:parent_name/filter_sequences': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: FilterSequences
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequences }
            output: FilterSequences
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequences }
            output: FilterSequences
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequences }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequences }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:parent_name/filter_sequences/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: FilterSequence
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequence }
            output: FilterSequence
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequence }
            output: FilterSequence
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequence }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequence }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequence }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequence }
            output: FilterSequence
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequence }
            output: FilterSequence
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequence }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequence }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequence }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:parent_name/filters': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Filters
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Filters }
            output: Filters
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Filters }
            output: Filters
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Filters }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Filters }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:parent_name/filters/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Filter
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Filter }
            output: Filter
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Filter }
            output: Filter
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Filter }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Filter }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Filter }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Filter }
            output: Filter
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Filter }
            output: Filter
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Filter }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Filter }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Filter }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:parent_name/http_after_response_rules': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: HttpAfterResponseRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRules }
            output: HttpAfterResponseRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRules }
            output: HttpAfterResponseRules
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRules }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRules }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:parent_name/http_after_response_rules/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: HttpAfterResponseRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRule }
            output: HttpAfterResponseRule
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRule }
            output: HttpAfterResponseRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRule }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRule }
            output: HttpAfterResponseRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRule }
            output: HttpAfterResponseRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRule }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:parent_name/http_checks': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: HttpChecks
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpChecks }
            output: HttpChecks
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpChecks }
            output: HttpChecks
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpChecks }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpChecks }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:parent_name/http_checks/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: HttpCheck
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpCheck }
            output: HttpCheck
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpCheck }
            output: HttpCheck
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpCheck }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpCheck }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpCheck }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpCheck }
            output: HttpCheck
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpCheck }
            output: HttpCheck
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpCheck }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpCheck }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpCheck }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:parent_name/http_error_rules': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: HttpErrorRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRules }
            output: HttpErrorRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRules }
            output: HttpErrorRules
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRules }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRules }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:parent_name/http_error_rules/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: HttpErrorRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRule }
            output: HttpErrorRule
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRule }
            output: HttpErrorRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRule }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRule }
            output: HttpErrorRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRule }
            output: HttpErrorRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRule }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:parent_name/http_request_rules': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: HttpRequestRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRules }
            output: HttpRequestRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRules }
            output: HttpRequestRules
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRules }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRules }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:parent_name/http_request_rules/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: HttpRequestRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRule }
            output: HttpRequestRule
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRule }
            output: HttpRequestRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRule }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRule }
            output: HttpRequestRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRule }
            output: HttpRequestRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRule }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:parent_name/http_response_rules': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: HttpResponseRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRules }
            output: HttpResponseRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRules }
            output: HttpResponseRules
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRules }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRules }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:parent_name/http_response_rules/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: HttpResponseRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRule }
            output: HttpResponseRule
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRule }
            output: HttpResponseRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRule }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRule }
            output: HttpResponseRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRule }
            output: HttpResponseRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRule }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:parent_name/log_targets': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: LogTargets
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTargets }
            output: LogTargets
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTargets }
            output: LogTargets
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTargets }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTargets }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:parent_name/log_targets/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: LogTarget
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: LogTarget
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: LogTarget
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: LogTarget
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: LogTarget
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:parent_name/server_switching_rules': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: ServerSwitchingRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: ServerSwitchingRules }
            output: ServerSwitchingRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: ServerSwitchingRules }
            output: ServerSwitchingRules
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: ServerSwitchingRules }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: ServerSwitchingRules }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:parent_name/server_switching_rules/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: ServerSwitchingRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: ServerSwitchingRule }
            output: ServerSwitchingRule
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: ServerSwitchingRule }
            output: ServerSwitchingRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: ServerSwitchingRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: ServerSwitchingRule }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: ServerSwitchingRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: ServerSwitchingRule }
            output: ServerSwitchingRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: ServerSwitchingRule }
            output: ServerSwitchingRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: ServerSwitchingRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: ServerSwitchingRule }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: ServerSwitchingRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:parent_name/server_templates': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: ServerTemplates
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: ServerTemplate }
            output: ServerTemplate
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: ServerTemplate }
            output: ServerTemplate
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: ServerTemplate }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: ServerTemplate }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: ServerTemplate }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:parent_name/server_templates/:prefix': {
      $delete:
        | {
            input: { param: { prefix: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { prefix: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { prefix: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { prefix: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { prefix: string; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: ServerTemplate
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { prefix: string; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { prefix: string; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { prefix: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: ServerTemplate }
            output: ServerTemplate
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { prefix: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: ServerTemplate }
            output: ServerTemplate
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { prefix: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: ServerTemplate }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { prefix: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: ServerTemplate }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { prefix: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: ServerTemplate }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:parent_name/servers': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Servers
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Server }
            output: Server
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Server }
            output: Server
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Server }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Server }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Server }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:parent_name/servers/:name': {
      $delete:
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Server
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Server }
            output: Server
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Server }
            output: Server
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Server }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Server }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Server }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:parent_name/stick_rules': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: StickRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: StickRules }
            output: StickRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: StickRules }
            output: StickRules
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: StickRules }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: StickRules }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:parent_name/stick_rules/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: StickRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: StickRule }
            output: StickRule
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: StickRule }
            output: StickRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: StickRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: StickRule }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: StickRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: StickRule }
            output: StickRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: StickRule }
            output: StickRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: StickRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: StickRule }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: StickRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:parent_name/tcp_checks': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: TcpChecks
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpChecks }
            output: TcpChecks
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpChecks }
            output: TcpChecks
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpChecks }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpChecks }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:parent_name/tcp_checks/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: TcpCheck
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpCheck }
            output: TcpCheck
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpCheck }
            output: TcpCheck
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpCheck }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpCheck }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpCheck }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpCheck }
            output: TcpCheck
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpCheck }
            output: TcpCheck
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpCheck }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpCheck }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpCheck }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:parent_name/tcp_request_rules': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: TcpRequestRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRules }
            output: TcpRequestRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRules }
            output: TcpRequestRules
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRules }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRules }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:parent_name/tcp_request_rules/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: TcpRequestRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRule }
            output: TcpRequestRule
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRule }
            output: TcpRequestRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRule }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRule }
            output: TcpRequestRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRule }
            output: TcpRequestRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRule }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:parent_name/tcp_response_rules': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: TcpResponseRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpResponseRules }
            output: TcpResponseRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpResponseRules }
            output: TcpResponseRules
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpResponseRules }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpResponseRules }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/backends/:parent_name/tcp_response_rules/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: TcpResponseRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpResponseRule }
            output: TcpResponseRule
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpResponseRule }
            output: TcpResponseRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpResponseRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpResponseRule }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpResponseRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpResponseRule }
            output: TcpResponseRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpResponseRule }
            output: TcpResponseRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpResponseRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpResponseRule }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpResponseRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/caches': {
      $get:
        | {
            input: { query: { transaction_id?: string } }
            output: Caches
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Cache }
            output: Cache
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Cache }
            output: Cache
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Cache }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Cache }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Cache }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/caches/:name': {
      $delete:
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { name: string } } & { query: { transaction_id?: string } }
            output: Cache
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Cache }
            output: Cache
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Cache }
            output: Cache
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Cache }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Cache }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Cache }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/crt_stores': {
      $get:
        | {
            input: { query: { transaction_id?: string; full_section?: string } }
            output: CrtStores
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { transaction_id?: string; full_section?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: CrtStore }
            output: CrtStore
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: CrtStore }
            output: CrtStore
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: CrtStore }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: CrtStore }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: CrtStore }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/crt_stores/:crt_store/crt_loads': {
      $get:
        | {
            input: { param: { crt_store: string } } & { query: { transaction_id?: string } }
            output: CrtLoads
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { crt_store: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { crt_store: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: CrtLoad }
            output: CrtLoad
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { crt_store: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: CrtLoad }
            output: CrtLoad
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { crt_store: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: CrtLoad }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { crt_store: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: CrtLoad }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { crt_store: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: CrtLoad }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/crt_stores/:crt_store/crt_loads/:certificate': {
      $delete:
        | {
            input: { param: { crt_store: string; certificate: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { crt_store: string; certificate: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { crt_store: string; certificate: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { crt_store: string; certificate: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { crt_store: string; certificate: string } } & {
              query: { transaction_id?: string }
            }
            output: CrtLoad
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { crt_store: string; certificate: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { crt_store: string; certificate: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { crt_store: string; certificate: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: CrtLoad }
            output: CrtLoad
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { crt_store: string; certificate: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: CrtLoad }
            output: CrtLoad
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { crt_store: string; certificate: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: CrtLoad }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { crt_store: string; certificate: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: CrtLoad }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { crt_store: string; certificate: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: CrtLoad }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/crt_stores/:name': {
      $delete:
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: CrtStore
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: CrtStore }
            output: CrtStore
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: CrtStore }
            output: CrtStore
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: CrtStore }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: CrtStore }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: CrtStore }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/defaults': {
      $get:
        | {
            input: { query: { transaction_id?: string; full_section?: string } }
            output: DefaultsSections
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { transaction_id?: string; full_section?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Defaults }
            output: Defaults
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Defaults }
            output: Defaults
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Defaults }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Defaults }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Defaults }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Defaults }
            output: Defaults
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Defaults }
            output: Defaults
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Defaults }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Defaults }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Defaults }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/defaults/:name': {
      $delete:
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: Defaults
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Defaults }
            output: Defaults
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Defaults }
            output: Defaults
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Defaults }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Defaults }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Defaults }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/defaults/:parent_name/acls': {
      $get:
        | {
            input: { param: { parent_name: string } } & {
              query: { acl_name?: string; transaction_id?: string }
            }
            output: Acls
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { acl_name?: string; transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acls }
            output: Acls
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acls }
            output: Acls
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acls }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acls }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/defaults/:parent_name/acls/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Acl
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Acl
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Acl
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Acl
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Acl
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/defaults/:parent_name/filter_configs': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: FilterConfigs
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfigs }
            output: FilterConfigs
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfigs }
            output: FilterConfigs
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfigs }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfigs }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/defaults/:parent_name/filter_configs/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: FilterConfig
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfig }
            output: FilterConfig
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfig }
            output: FilterConfig
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfig }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfig }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfig }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfig }
            output: FilterConfig
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfig }
            output: FilterConfig
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfig }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfig }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfig }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/defaults/:parent_name/filter_rules': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: FilterRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRules }
            output: FilterRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRules }
            output: FilterRules
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRules }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRules }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/defaults/:parent_name/filter_rules/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: FilterRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRule }
            output: FilterRule
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRule }
            output: FilterRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRule }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRule }
            output: FilterRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRule }
            output: FilterRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRule }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/defaults/:parent_name/filter_sequences': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: FilterSequences
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequences }
            output: FilterSequences
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequences }
            output: FilterSequences
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequences }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequences }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/defaults/:parent_name/filter_sequences/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: FilterSequence
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequence }
            output: FilterSequence
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequence }
            output: FilterSequence
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequence }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequence }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequence }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequence }
            output: FilterSequence
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequence }
            output: FilterSequence
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequence }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequence }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequence }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/defaults/:parent_name/http_after_response_rules': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: HttpAfterResponseRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRules }
            output: HttpAfterResponseRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRules }
            output: HttpAfterResponseRules
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRules }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRules }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/defaults/:parent_name/http_after_response_rules/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: HttpAfterResponseRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRule }
            output: HttpAfterResponseRule
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRule }
            output: HttpAfterResponseRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRule }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRule }
            output: HttpAfterResponseRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRule }
            output: HttpAfterResponseRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRule }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/defaults/:parent_name/http_checks': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: HttpChecks
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpChecks }
            output: HttpChecks
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpChecks }
            output: HttpChecks
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpChecks }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpChecks }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/defaults/:parent_name/http_checks/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: HttpCheck
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpCheck }
            output: HttpCheck
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpCheck }
            output: HttpCheck
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpCheck }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpCheck }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpCheck }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpCheck }
            output: HttpCheck
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpCheck }
            output: HttpCheck
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpCheck }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpCheck }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpCheck }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/defaults/:parent_name/http_error_rules': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: HttpErrorRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRules }
            output: HttpErrorRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRules }
            output: HttpErrorRules
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRules }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRules }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/defaults/:parent_name/http_error_rules/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: HttpErrorRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRule }
            output: HttpErrorRule
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRule }
            output: HttpErrorRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRule }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRule }
            output: HttpErrorRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRule }
            output: HttpErrorRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRule }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/defaults/:parent_name/http_request_rules': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: HttpRequestRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRules }
            output: HttpRequestRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRules }
            output: HttpRequestRules
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRules }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRules }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/defaults/:parent_name/http_request_rules/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: HttpRequestRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRule }
            output: HttpRequestRule
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRule }
            output: HttpRequestRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRule }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRule }
            output: HttpRequestRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRule }
            output: HttpRequestRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRule }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/defaults/:parent_name/http_response_rules': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: HttpResponseRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRules }
            output: HttpResponseRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRules }
            output: HttpResponseRules
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRules }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRules }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/defaults/:parent_name/http_response_rules/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: HttpResponseRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRule }
            output: HttpResponseRule
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRule }
            output: HttpResponseRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRule }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRule }
            output: HttpResponseRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRule }
            output: HttpResponseRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRule }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/defaults/:parent_name/log_targets': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: LogTargets
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTargets }
            output: LogTargets
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTargets }
            output: LogTargets
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTargets }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTargets }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/defaults/:parent_name/log_targets/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: LogTarget
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: LogTarget
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: LogTarget
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: LogTarget
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: LogTarget
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/defaults/:parent_name/quic_initial_rules': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: QuicInitialRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: QuicInitialRules }
            output: QuicInitialRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: QuicInitialRules }
            output: QuicInitialRules
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: QuicInitialRules }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: QuicInitialRules }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/defaults/:parent_name/quic_initial_rules/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: QuicInitialRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: QuicInitialRule }
            output: QuicInitialRule
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: QuicInitialRule }
            output: QuicInitialRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: QuicInitialRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: QuicInitialRule }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: QuicInitialRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: QuicInitialRule }
            output: QuicInitialRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: QuicInitialRule }
            output: QuicInitialRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: QuicInitialRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: QuicInitialRule }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: QuicInitialRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/defaults/:parent_name/tcp_checks': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: TcpChecks
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpChecks }
            output: TcpChecks
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpChecks }
            output: TcpChecks
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpChecks }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpChecks }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/defaults/:parent_name/tcp_checks/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: TcpCheck
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpCheck }
            output: TcpCheck
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpCheck }
            output: TcpCheck
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpCheck }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpCheck }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpCheck }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpCheck }
            output: TcpCheck
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpCheck }
            output: TcpCheck
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpCheck }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpCheck }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpCheck }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/defaults/:parent_name/tcp_request_rules': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: TcpRequestRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRules }
            output: TcpRequestRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRules }
            output: TcpRequestRules
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRules }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRules }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/defaults/:parent_name/tcp_request_rules/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: TcpRequestRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRule }
            output: TcpRequestRule
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRule }
            output: TcpRequestRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRule }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRule }
            output: TcpRequestRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRule }
            output: TcpRequestRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRule }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/defaults/:parent_name/tcp_response_rules': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: TcpResponseRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpResponseRules }
            output: TcpResponseRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpResponseRules }
            output: TcpResponseRules
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpResponseRules }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpResponseRules }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/defaults/:parent_name/tcp_response_rules/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: TcpResponseRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpResponseRule }
            output: TcpResponseRule
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpResponseRule }
            output: TcpResponseRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpResponseRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpResponseRule }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpResponseRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpResponseRule }
            output: TcpResponseRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpResponseRule }
            output: TcpResponseRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpResponseRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpResponseRule }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpResponseRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/fcgi_apps': {
      $get:
        | {
            input: { query: { transaction_id?: string; full_section?: string } }
            output: FcgiApps
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { transaction_id?: string; full_section?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: FcgiApp }
            output: FcgiApp
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: FcgiApp }
            output: FcgiApp
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: FcgiApp }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: FcgiApp }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: FcgiApp }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/fcgi_apps/:name': {
      $delete:
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: FcgiApp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: FcgiApp }
            output: FcgiApp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: FcgiApp }
            output: FcgiApp
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: FcgiApp }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: FcgiApp }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: FcgiApp }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/fcgi_apps/:parent_name/acls': {
      $get:
        | {
            input: { param: { parent_name: string } } & {
              query: { acl_name?: string; transaction_id?: string }
            }
            output: Acls
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { acl_name?: string; transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acls }
            output: Acls
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acls }
            output: Acls
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acls }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acls }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/fcgi_apps/:parent_name/acls/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Acl
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Acl
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Acl
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Acl
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Acl
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/frontends': {
      $get:
        | {
            input: { query: { transaction_id?: string; full_section?: string } }
            output: Frontends
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { transaction_id?: string; full_section?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Frontend }
            output: Frontend
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Frontend }
            output: Frontend
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Frontend }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Frontend }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Frontend }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/frontends/:name': {
      $delete:
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: Frontend
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Frontend }
            output: Frontend
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Frontend }
            output: Frontend
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Frontend }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Frontend }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Frontend }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/frontends/:parent_name/acls': {
      $get:
        | {
            input: { param: { parent_name: string } } & {
              query: { acl_name?: string; transaction_id?: string }
            }
            output: Acls
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { acl_name?: string; transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acls }
            output: Acls
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acls }
            output: Acls
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acls }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acls }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/frontends/:parent_name/acls/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Acl
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Acl
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Acl
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Acl
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Acl
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Acl }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/frontends/:parent_name/backend_switching_rules': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: BackendSwitchingRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: BackendSwitchingRules }
            output: BackendSwitchingRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: BackendSwitchingRules }
            output: BackendSwitchingRules
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: BackendSwitchingRules }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: BackendSwitchingRules }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/frontends/:parent_name/backend_switching_rules/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: BackendSwitchingRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: BackendSwitchingRule }
            output: BackendSwitchingRule
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: BackendSwitchingRule }
            output: BackendSwitchingRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: BackendSwitchingRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: BackendSwitchingRule }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: BackendSwitchingRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: BackendSwitchingRule }
            output: BackendSwitchingRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: BackendSwitchingRule }
            output: BackendSwitchingRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: BackendSwitchingRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: BackendSwitchingRule }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: BackendSwitchingRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/frontends/:parent_name/binds': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Binds
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Bind }
            output: Bind
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Bind }
            output: Bind
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Bind }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Bind }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Bind }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/frontends/:parent_name/binds/:name': {
      $delete:
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Bind
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Bind }
            output: Bind
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Bind }
            output: Bind
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Bind }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Bind }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Bind }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/frontends/:parent_name/captures': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Captures
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Captures }
            output: Captures
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Captures }
            output: Captures
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Captures }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Captures }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/frontends/:parent_name/captures/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Capture
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Capture }
            output: Capture
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Capture }
            output: Capture
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Capture }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Capture }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Capture }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Capture }
            output: Capture
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Capture }
            output: Capture
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Capture }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Capture }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Capture }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/frontends/:parent_name/filter_configs': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: FilterConfigs
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfigs }
            output: FilterConfigs
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfigs }
            output: FilterConfigs
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfigs }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfigs }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/frontends/:parent_name/filter_configs/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: FilterConfig
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfig }
            output: FilterConfig
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfig }
            output: FilterConfig
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfig }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfig }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfig }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfig }
            output: FilterConfig
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfig }
            output: FilterConfig
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfig }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfig }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterConfig }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/frontends/:parent_name/filter_rules': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: FilterRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRules }
            output: FilterRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRules }
            output: FilterRules
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRules }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRules }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/frontends/:parent_name/filter_rules/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: FilterRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRule }
            output: FilterRule
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRule }
            output: FilterRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRule }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRule }
            output: FilterRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRule }
            output: FilterRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRule }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/frontends/:parent_name/filter_sequences': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: FilterSequences
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequences }
            output: FilterSequences
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequences }
            output: FilterSequences
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequences }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequences }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/frontends/:parent_name/filter_sequences/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: FilterSequence
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequence }
            output: FilterSequence
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequence }
            output: FilterSequence
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequence }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequence }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequence }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequence }
            output: FilterSequence
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequence }
            output: FilterSequence
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequence }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequence }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: FilterSequence }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/frontends/:parent_name/filters': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Filters
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Filters }
            output: Filters
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Filters }
            output: Filters
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Filters }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Filters }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/frontends/:parent_name/filters/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Filter
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Filter }
            output: Filter
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Filter }
            output: Filter
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Filter }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Filter }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Filter }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Filter }
            output: Filter
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Filter }
            output: Filter
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Filter }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Filter }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Filter }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/frontends/:parent_name/force_be_switches': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: ForceBeSwitches
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: ForceBeSwitch }
            output: ForceBeSwitch
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: ForceBeSwitch }
            output: ForceBeSwitch
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: ForceBeSwitch }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: ForceBeSwitch }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: ForceBeSwitch }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/frontends/:parent_name/force_be_switches/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: ForceBeSwitch
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: ForceBeSwitch }
            output: ForceBeSwitch
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: ForceBeSwitch }
            output: ForceBeSwitch
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: ForceBeSwitch }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: ForceBeSwitch }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: ForceBeSwitch }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/frontends/:parent_name/http_after_response_rules': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: HttpAfterResponseRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRules }
            output: HttpAfterResponseRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRules }
            output: HttpAfterResponseRules
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRules }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRules }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/frontends/:parent_name/http_after_response_rules/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: HttpAfterResponseRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRule }
            output: HttpAfterResponseRule
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRule }
            output: HttpAfterResponseRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRule }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRule }
            output: HttpAfterResponseRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRule }
            output: HttpAfterResponseRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRule }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpAfterResponseRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/frontends/:parent_name/http_error_rules': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: HttpErrorRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRules }
            output: HttpErrorRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRules }
            output: HttpErrorRules
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRules }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRules }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/frontends/:parent_name/http_error_rules/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: HttpErrorRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRule }
            output: HttpErrorRule
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRule }
            output: HttpErrorRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRule }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRule }
            output: HttpErrorRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRule }
            output: HttpErrorRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRule }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/frontends/:parent_name/http_request_rules': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: HttpRequestRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRules }
            output: HttpRequestRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRules }
            output: HttpRequestRules
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRules }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRules }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/frontends/:parent_name/http_request_rules/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: HttpRequestRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRule }
            output: HttpRequestRule
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRule }
            output: HttpRequestRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRule }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRule }
            output: HttpRequestRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRule }
            output: HttpRequestRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRule }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpRequestRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/frontends/:parent_name/http_response_rules': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: HttpResponseRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRules }
            output: HttpResponseRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRules }
            output: HttpResponseRules
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRules }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRules }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/frontends/:parent_name/http_response_rules/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: HttpResponseRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRule }
            output: HttpResponseRule
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRule }
            output: HttpResponseRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRule }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRule }
            output: HttpResponseRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRule }
            output: HttpResponseRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRule }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpResponseRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/frontends/:parent_name/log_targets': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: LogTargets
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTargets }
            output: LogTargets
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTargets }
            output: LogTargets
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTargets }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTargets }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/frontends/:parent_name/log_targets/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: LogTarget
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: LogTarget
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: LogTarget
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: LogTarget
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: LogTarget
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/frontends/:parent_name/quic_initial_rules': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: QuicInitialRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: QuicInitialRules }
            output: QuicInitialRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: QuicInitialRules }
            output: QuicInitialRules
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: QuicInitialRules }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: QuicInitialRules }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/frontends/:parent_name/quic_initial_rules/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: QuicInitialRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: QuicInitialRule }
            output: QuicInitialRule
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: QuicInitialRule }
            output: QuicInitialRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: QuicInitialRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: QuicInitialRule }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: QuicInitialRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: QuicInitialRule }
            output: QuicInitialRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: QuicInitialRule }
            output: QuicInitialRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: QuicInitialRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: QuicInitialRule }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: QuicInitialRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/frontends/:parent_name/ssl_front_uses': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: SslFrontUses
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: SslFrontUse }
            output: SslFrontUse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: SslFrontUse }
            output: SslFrontUse
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: SslFrontUse }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: SslFrontUse }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: SslFrontUse }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/frontends/:parent_name/ssl_front_uses/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: SslFrontUse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: SslFrontUse }
            output: SslFrontUse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: SslFrontUse }
            output: SslFrontUse
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: SslFrontUse }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: SslFrontUse }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: SslFrontUse }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/frontends/:parent_name/tcp_request_rules': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: TcpRequestRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRules }
            output: TcpRequestRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRules }
            output: TcpRequestRules
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRules }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRules }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/frontends/:parent_name/tcp_request_rules/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: TcpRequestRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRule }
            output: TcpRequestRule
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRule }
            output: TcpRequestRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRule }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRule }
            output: TcpRequestRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRule }
            output: TcpRequestRule
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRule }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpRequestRule }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/global': {
      $get:
        | {
            input: { query: { transaction_id?: string; full_section?: string } }
            output: Global
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { transaction_id?: string; full_section?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Global }
            output: Global
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Global }
            output: Global
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Global }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Global }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/global/log_targets': {
      $get:
        | {
            input: { query: { transaction_id?: string } }
            output: LogTargets
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTargets }
            output: LogTargets
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTargets }
            output: LogTargets
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTargets }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTargets }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/global/log_targets/:index': {
      $delete:
        | {
            input: { param: { index: unknown } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown } } & { query: { transaction_id?: string } }
            output: LogTarget
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: LogTarget
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: LogTarget
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: LogTarget
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: LogTarget
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/groups': {
      $get:
        | {
            input: { query: { userlist: string; transaction_id?: string } }
            output: Groups
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { userlist: string; transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              query: {
                userlist: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: Group }
            output: Group
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              query: {
                userlist: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: Group }
            output: Group
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              query: {
                userlist: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: Group }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                userlist: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: Group }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              query: {
                userlist: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: Group }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/groups/:name': {
      $delete:
        | {
            input: { param: { name: string } } & {
              query: {
                userlist: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: {
                userlist: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string } } & {
              query: {
                userlist: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: {
                userlist: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { name: string } } & {
              query: { userlist: string; transaction_id?: string }
            }
            output: Group
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: { userlist: string; transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { userlist: string; transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { name: string } } & {
              query: {
                userlist: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: Group }
            output: Group
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: {
                userlist: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: Group }
            output: Group
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: {
                userlist: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: Group }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & {
              query: {
                userlist: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: Group }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: {
                userlist: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: Group }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/healthchecks': {
      $get:
        | {
            input: { query: { transaction_id?: string; full_section?: string } }
            output: HealthChecks
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { transaction_id?: string; full_section?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: HealthCheck }
            output: HealthCheck
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: HealthCheck }
            output: HealthCheck
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: HealthCheck }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: HealthCheck }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: HealthCheck }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/healthchecks/:name': {
      $delete:
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: HealthCheck
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: HealthCheck }
            output: HealthCheck
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: HealthCheck }
            output: HealthCheck
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: HealthCheck }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: HealthCheck }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: HealthCheck }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/healthchecks/:parent_name/http_checks': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: HttpChecks
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpChecks }
            output: HttpChecks
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpChecks }
            output: HttpChecks
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpChecks }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpChecks }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/healthchecks/:parent_name/http_checks/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: HttpCheck
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpCheck }
            output: HttpCheck
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpCheck }
            output: HttpCheck
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpCheck }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpCheck }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpCheck }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpCheck }
            output: HttpCheck
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpCheck }
            output: HttpCheck
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpCheck }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpCheck }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpCheck }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/healthchecks/:parent_name/tcp_checks': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: TcpChecks
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpChecks }
            output: TcpChecks
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpChecks }
            output: TcpChecks
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpChecks }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpChecks }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/healthchecks/:parent_name/tcp_checks/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: TcpCheck
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpCheck }
            output: TcpCheck
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpCheck }
            output: TcpCheck
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpCheck }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpCheck }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpCheck }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpCheck }
            output: TcpCheck
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpCheck }
            output: TcpCheck
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpCheck }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpCheck }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TcpCheck }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/http_errors_sections': {
      $get:
        | {
            input: { query: { transaction_id?: string } }
            output: HttpErrorsSections
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorsSection }
            output: HttpErrorsSection
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorsSection }
            output: HttpErrorsSection
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorsSection }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorsSection }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorsSection }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/http_errors_sections/:name': {
      $delete:
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { name: string } } & { query: { transaction_id?: string } }
            output: HttpErrorsSection
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorsSection }
            output: HttpErrorsSection
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorsSection }
            output: HttpErrorsSection
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorsSection }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorsSection }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpErrorsSection }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/http_hardenings': {
      $get:
        | {
            input: { query: { transaction_id?: string } }
            output: HttpHardenings
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpHardening }
            output: HttpHardening
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpHardening }
            output: HttpHardening
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpHardening }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpHardening }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpHardening }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/http_hardenings/:name': {
      $delete:
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { name: string } } & { query: { transaction_id?: string } }
            output: HttpHardening
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpHardening }
            output: HttpHardening
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpHardening }
            output: HttpHardening
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpHardening }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpHardening }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: HttpHardening }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/log_forwards': {
      $get:
        | {
            input: { query: { transaction_id?: string; full_section?: string } }
            output: LogForwards
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { transaction_id?: string; full_section?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: LogForward }
            output: LogForward
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: LogForward }
            output: LogForward
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: LogForward }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: LogForward }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: LogForward }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/log_forwards/:name': {
      $delete:
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: LogForward
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: LogForward }
            output: LogForward
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: LogForward }
            output: LogForward
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: LogForward }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: LogForward }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: LogForward }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/log_forwards/:parent_name/binds': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Binds
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Bind }
            output: Bind
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Bind }
            output: Bind
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Bind }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Bind }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Bind }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/log_forwards/:parent_name/binds/:name': {
      $delete:
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Bind
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Bind }
            output: Bind
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Bind }
            output: Bind
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Bind }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Bind }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Bind }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/log_forwards/:parent_name/dgram_binds': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: DgramBinds
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: DgramBind }
            output: DgramBind
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: DgramBind }
            output: DgramBind
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: DgramBind }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: DgramBind }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: DgramBind }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/log_forwards/:parent_name/dgram_binds/:name': {
      $delete:
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: DgramBind
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: DgramBind }
            output: DgramBind
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: DgramBind }
            output: DgramBind
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: DgramBind }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: DgramBind }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: DgramBind }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/log_forwards/:parent_name/log_targets': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: LogTargets
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTargets }
            output: LogTargets
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTargets }
            output: LogTargets
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTargets }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTargets }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/log_forwards/:parent_name/log_targets/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: LogTarget
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: LogTarget
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: LogTarget
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: LogTarget
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: LogTarget
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/log_profiles': {
      $get:
        | {
            input: { query: { transaction_id?: string } }
            output: LogProfiles
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogProfile }
            output: LogProfile
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogProfile }
            output: LogProfile
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogProfile }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogProfile }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogProfile }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/log_profiles/:name': {
      $delete:
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { name: string } } & { query: { transaction_id?: string } }
            output: LogProfile
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogProfile }
            output: LogProfile
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogProfile }
            output: LogProfile
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogProfile }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogProfile }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogProfile }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/loggers_sections': {
      $get:
        | {
            input: { query: { transaction_id?: string; full_section?: string } }
            output: LoggersSections
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { transaction_id?: string; full_section?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: LoggersSection }
            output: LoggersSection
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: LoggersSection }
            output: LoggersSection
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: LoggersSection }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: LoggersSection }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: LoggersSection }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/loggers_sections/:name': {
      $delete:
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: LoggersSection
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: LoggersSection }
            output: LoggersSection
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: LoggersSection }
            output: LoggersSection
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: LoggersSection }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: LoggersSection }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: LoggersSection }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/loggers_sections/:parent_name/log_targets': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: LogTargets
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTargets }
            output: LogTargets
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTargets }
            output: LogTargets
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTargets }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTargets }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/loggers_sections/:parent_name/log_targets/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: LogTarget
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: LogTarget
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: LogTarget
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: LogTarget
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: LogTarget
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/mailer_entries': {
      $get:
        | {
            input: { query: { mailers_section: string; transaction_id?: string } }
            output: MailerEntries
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { mailers_section: string; transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              query: {
                mailers_section: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: MailerEntry }
            output: MailerEntry
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              query: {
                mailers_section: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: MailerEntry }
            output: MailerEntry
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              query: {
                mailers_section: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: MailerEntry }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                mailers_section: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: MailerEntry }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              query: {
                mailers_section: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: MailerEntry }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/mailer_entries/:name': {
      $delete:
        | {
            input: { param: { name: string } } & {
              query: {
                mailers_section: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: {
                mailers_section: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string } } & {
              query: {
                mailers_section: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: {
                mailers_section: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { name: string } } & {
              query: { mailers_section: string; transaction_id?: string }
            }
            output: MailerEntry
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: { mailers_section: string; transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { mailers_section: string; transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { name: string } } & {
              query: {
                mailers_section: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: MailerEntry }
            output: MailerEntry
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: {
                mailers_section: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: MailerEntry }
            output: MailerEntry
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: {
                mailers_section: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: MailerEntry }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & {
              query: {
                mailers_section: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: MailerEntry }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: {
                mailers_section: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: MailerEntry }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/mailers_section': {
      $get:
        | {
            input: { query: { transaction_id?: string; full_section?: string } }
            output: MailersSections
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { transaction_id?: string; full_section?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: MailersSection }
            output: MailersSection
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: MailersSection }
            output: MailersSection
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: MailersSection }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: MailersSection }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: MailersSection }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/mailers_section/:name': {
      $delete:
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: MailersSection
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: MailersSection }
            output: MailersSection
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: MailersSection }
            output: MailersSection
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: MailersSection }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: MailersSection }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: MailersSection }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/nameservers': {
      $get:
        | {
            input: { query: { resolver: string; transaction_id?: string } }
            output: Nameservers
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { resolver: string; transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              query: {
                resolver: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: Nameserver }
            output: Nameserver
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              query: {
                resolver: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: Nameserver }
            output: Nameserver
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              query: {
                resolver: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: Nameserver }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                resolver: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: Nameserver }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              query: {
                resolver: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: Nameserver }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/nameservers/:name': {
      $delete:
        | {
            input: { param: { name: string } } & {
              query: {
                resolver: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: {
                resolver: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string } } & {
              query: {
                resolver: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: {
                resolver: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { name: string } } & {
              query: { resolver: string; transaction_id?: string }
            }
            output: Nameserver
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: { resolver: string; transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { resolver: string; transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { name: string } } & {
              query: {
                resolver: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: Nameserver }
            output: Nameserver
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: {
                resolver: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: Nameserver }
            output: Nameserver
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: {
                resolver: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: Nameserver }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & {
              query: {
                resolver: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: Nameserver }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: {
                resolver: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: Nameserver }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/peer_entries': {
      $get:
        | {
            input: { query: { peer_section: string; transaction_id?: string } }
            output: PeerEntries
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { peer_section: string; transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              query: {
                peer_section: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: PeerEntry }
            output: PeerEntry
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              query: {
                peer_section: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: PeerEntry }
            output: PeerEntry
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              query: {
                peer_section: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: PeerEntry }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                peer_section: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: PeerEntry }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              query: {
                peer_section: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: PeerEntry }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/peer_entries/:name': {
      $delete:
        | {
            input: { param: { name: string } } & {
              query: {
                peer_section: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: {
                peer_section: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string } } & {
              query: {
                peer_section: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: {
                peer_section: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { name: string } } & {
              query: { peer_section: string; transaction_id?: string }
            }
            output: PeerEntry
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: { peer_section: string; transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { peer_section: string; transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { name: string } } & {
              query: {
                peer_section: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: PeerEntry }
            output: PeerEntry
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: {
                peer_section: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: PeerEntry }
            output: PeerEntry
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: {
                peer_section: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: PeerEntry }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & {
              query: {
                peer_section: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: PeerEntry }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: {
                peer_section: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: PeerEntry }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/peer_section': {
      $get:
        | {
            input: { query: { transaction_id?: string; full_section?: string } }
            output: PeerSections
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { transaction_id?: string; full_section?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: PeerSection }
            output: PeerSection
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: PeerSection }
            output: PeerSection
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: PeerSection }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: PeerSection }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: PeerSection }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/peer_section/:name': {
      $delete:
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: PeerSection
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/peers/:parent_name/binds': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Binds
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Bind }
            output: Bind
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Bind }
            output: Bind
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Bind }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Bind }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Bind }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/peers/:parent_name/binds/:name': {
      $delete:
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Bind
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Bind }
            output: Bind
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Bind }
            output: Bind
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Bind }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Bind }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Bind }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/peers/:parent_name/log_targets': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: LogTargets
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTargets }
            output: LogTargets
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTargets }
            output: LogTargets
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTargets }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTargets }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/peers/:parent_name/log_targets/:index': {
      $delete:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: LogTarget
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: LogTarget
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: LogTarget
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: LogTarget
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: LogTarget
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { index: unknown; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: LogTarget }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/peers/:parent_name/servers': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Servers
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Server }
            output: Server
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Server }
            output: Server
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Server }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Server }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Server }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/peers/:parent_name/servers/:name': {
      $delete:
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Server
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Server }
            output: Server
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Server }
            output: Server
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Server }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Server }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Server }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/peers/:parent_name/tables': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Tables
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Table }
            output: Table
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Table }
            output: Table
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Table }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Table }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Table }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/peers/:parent_name/tables/:name': {
      $delete:
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Table
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Table }
            output: Table
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Table }
            output: Table
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Table }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Table }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Table }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/raw': {
      $get:
        | {
            input: { query: { transaction_id?: string; version?: unknown } }
            output: string
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { query: { transaction_id?: string; version?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              query: {
                version?: unknown
                force_reload?: string
                skip_version?: string
                skip_reload?: string
                only_validate?: string
              }
            } & { header: { 'X-Runtime-Actions'?: string } }
            output: string
            outputFormat: 'text'
            status: 201
          }
        | {
            input: {
              query: {
                version?: unknown
                force_reload?: string
                skip_version?: string
                skip_reload?: string
                only_validate?: string
              }
            } & { header: { 'X-Runtime-Actions'?: string } }
            output: string
            outputFormat: 'text'
            status: 202
          }
        | {
            input: {
              query: {
                version?: unknown
                force_reload?: string
                skip_version?: string
                skip_reload?: string
                only_validate?: string
              }
            } & { header: { 'X-Runtime-Actions'?: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                version?: unknown
                force_reload?: string
                skip_version?: string
                skip_reload?: string
                only_validate?: string
              }
            } & { header: { 'X-Runtime-Actions'?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/resolvers': {
      $get:
        | {
            input: { query: { transaction_id?: string; full_section?: string } }
            output: Resolvers
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { transaction_id?: string; full_section?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Resolver }
            output: Resolver
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Resolver }
            output: Resolver
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Resolver }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Resolver }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Resolver }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/resolvers/:name': {
      $delete:
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: Resolver
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Resolver }
            output: Resolver
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Resolver }
            output: Resolver
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Resolver }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Resolver }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Resolver }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/rings': {
      $get:
        | {
            input: { query: { transaction_id?: string; full_section?: string } }
            output: Rings
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { transaction_id?: string; full_section?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Ring }
            output: Ring
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Ring }
            output: Ring
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Ring }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Ring }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Ring }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/rings/:name': {
      $delete:
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: Ring
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Ring }
            output: Ring
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Ring }
            output: Ring
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Ring }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Ring }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Ring }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/rings/:parent_name/servers': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Servers
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Server }
            output: Server
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Server }
            output: Server
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Server }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Server }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Server }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/rings/:parent_name/servers/:name': {
      $delete:
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Server
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Server }
            output: Server
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Server }
            output: Server
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Server }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Server }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string; parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Server }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/traces': {
      $delete:
        | {
            input: { query: { transaction_id?: string; version?: unknown; force_reload?: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { query: { transaction_id?: string; version?: unknown; force_reload?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { query: { transaction_id?: string; version?: unknown; force_reload?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { transaction_id?: string; version?: unknown; force_reload?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { query: { transaction_id?: string; full_section?: string } }
            output: Traces
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { transaction_id?: string; full_section?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { transaction_id?: string; full_section?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Traces }
            output: Traces
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Traces }
            output: Traces
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Traces }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Traces }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Traces }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Traces }
            output: Traces
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Traces }
            output: Traces
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Traces }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Traces }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Traces }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/traces/entries': {
      $delete:
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TraceEntry }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TraceEntry }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TraceEntry }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TraceEntry }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TraceEntry }
            output: TraceEntry
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TraceEntry }
            output: TraceEntry
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TraceEntry }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TraceEntry }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: TraceEntry }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/userlists': {
      $get:
        | {
            input: { query: { transaction_id?: string; full_section?: string } }
            output: Userlists
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { transaction_id?: string; full_section?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Userlist }
            output: Userlist
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Userlist }
            output: Userlist
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Userlist }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Userlist }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              query: {
                transaction_id?: string
                version?: unknown
                force_reload?: string
                full_section?: string
              }
            } & { json: Userlist }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/userlists/:name': {
      $delete:
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: Userlist
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; full_section?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/users': {
      $get:
        | {
            input: { query: { userlist: string; transaction_id?: string } }
            output: Users
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { userlist: string; transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              query: {
                userlist: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: User }
            output: User
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              query: {
                userlist: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: User }
            output: User
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              query: {
                userlist: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: User }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                userlist: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: User }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              query: {
                userlist: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: User }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/users/:username': {
      $delete:
        | {
            input: { param: { username: string } } & {
              query: {
                userlist: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { username: string } } & {
              query: {
                userlist: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { username: string } } & {
              query: {
                userlist: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { username: string } } & {
              query: {
                userlist: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { username: string } } & {
              query: { userlist: string; transaction_id?: string }
            }
            output: User
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string } } & {
              query: { userlist: string; transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { username: string } } & {
              query: { userlist: string; transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { username: string } } & {
              query: {
                userlist: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: User }
            output: User
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string } } & {
              query: {
                userlist: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: User }
            output: User
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { username: string } } & {
              query: {
                userlist: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: User }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { username: string } } & {
              query: {
                userlist: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: User }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { username: string } } & {
              query: {
                userlist: string
                transaction_id?: string
                version?: unknown
                force_reload?: string
              }
            } & { json: User }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/configuration/version': {
      $get:
        | {
            input: { query: { transaction_id?: string } }
            output: number
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/reloads': {
      $get:
        | { input: {}; output: Reloads; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/services/haproxy/reloads/:id': {
      $get:
        | { input: { param: { id: string } }; output: Reload; outputFormat: 'json'; status: 200 }
        | { input: { param: { id: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { id: string } }; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/services/haproxy/runtime': {
      $get:
        | { input: {}; output: Endpoints; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/services/haproxy/runtime/acls': {
      $get:
        | { input: {}; output: AclFiles; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/services/haproxy/runtime/acls/:id': {
      $get:
        | { input: { param: { id: string } }; output: AclFile; outputFormat: 'json'; status: 200 }
        | { input: { param: { id: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { id: string } }; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/services/haproxy/runtime/acls/:parent_name/entries': {
      $get:
        | {
            input: { param: { parent_name: string } }
            output: AclFilesEntries
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { parent_name: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { parent_name: string } } & { json: AclFileEntry }
            output: AclFileEntry
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { parent_name: string } } & { json: AclFileEntry }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & { json: AclFileEntry }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { parent_name: string } } & { json: AclFileEntry }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & { json: AclFilesEntries }
            output: AclFilesEntries
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { parent_name: string } } & { json: AclFilesEntries }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & { json: AclFilesEntries }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/runtime/acls/:parent_name/entries/:id': {
      $delete:
        | {
            input: { param: { parent_name: string; id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { parent_name: string; id: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string; id: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { parent_name: string; id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { parent_name: string; id: string } }
            output: AclFileEntry
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string; id: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string; id: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { parent_name: string; id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/runtime/acme': {
      $get:
        | { input: {}; output: AcmeStatus; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 404 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
      $put:
        | {
            input: { query: { certificate: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { query: { certificate: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { certificate: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/runtime/backends/:parent_name/servers': {
      $get:
        | {
            input: { param: { parent_name: string } }
            output: RuntimeServers
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { parent_name: string } } & { json: RuntimeAddServer }
            output: RuntimeAddServer
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { parent_name: string } } & { json: RuntimeAddServer }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & { json: RuntimeAddServer }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { parent_name: string } } & { json: RuntimeAddServer }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { parent_name: string } } & { json: RuntimeAddServer }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/runtime/backends/:parent_name/servers/:name': {
      $delete:
        | {
            input: { param: { parent_name: string; name: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { parent_name: string; name: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string; name: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { parent_name: string; name: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { parent_name: string; name: string } }
            output: RuntimeServer
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string; name: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { parent_name: string; name: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string; name: string } } & { json: RuntimeServer }
            output: RuntimeServer
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string; name: string } } & { json: RuntimeServer }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string; name: string } } & { json: RuntimeServer }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { parent_name: string; name: string } } & { json: RuntimeServer }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/runtime/info': {
      $get:
        | { input: {}; output: ProcessInfo; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/services/haproxy/runtime/maps': {
      $get:
        | {
            input: { query: { include_unmanaged?: string } }
            output: Maps
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { include_unmanaged?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { include_unmanaged?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/runtime/maps/:name': {
      $delete:
        | {
            input: { param: { name: string } } & {
              query: { forceDelete?: string; force_sync?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string } } & {
              query: { forceDelete?: string; force_sync?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { forceDelete?: string; force_sync?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | { input: { param: { name: string } }; output: Map; outputFormat: 'json'; status: 200 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 200 }
      $put:
        | {
            input: { param: { name: string } } & { query: { force_sync?: string } } & {
              json: MapEntries
            }
            output: MapEntries
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { name: string } } & { query: { force_sync?: string } } & {
              json: MapEntries
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & { query: { force_sync?: string } } & {
              json: MapEntries
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/runtime/maps/:parent_name/entries': {
      $get:
        | {
            input: { param: { parent_name: string } }
            output: MapEntries
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { parent_name: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { parent_name: string } } & { query: { force_sync?: string } } & {
              json: MapEntry
            }
            output: MapEntry
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { parent_name: string } } & { query: { force_sync?: string } } & {
              json: MapEntry
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & { query: { force_sync?: string } } & {
              json: MapEntry
            }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { parent_name: string } } & { query: { force_sync?: string } } & {
              json: MapEntry
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string } } & { query: { force_sync?: string } } & {
              json: MapEntries
            }
            output: MapEntries
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { force_sync?: string } } & {
              json: MapEntries
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & { query: { force_sync?: string } } & {
              json: MapEntries
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { parent_name: string } } & { query: { force_sync?: string } } & {
              json: MapEntries
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/runtime/maps/:parent_name/entries/:id': {
      $delete:
        | {
            input: { param: { parent_name: string; id: string } } & {
              query: { force_sync?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { parent_name: string; id: string } } & {
              query: { force_sync?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { parent_name: string; id: string } } & {
              query: { force_sync?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { parent_name: string; id: string } }
            output: MapEntry
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string; id: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { parent_name: string; id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string; id: string } } & {
              query: { force_sync?: string }
            } & { json: { value: string } }
            output: MapEntry
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string; id: string } } & {
              query: { force_sync?: string }
            } & { json: { value: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string; id: string } } & {
              query: { force_sync?: string }
            } & { json: { value: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { parent_name: string; id: string } } & {
              query: { force_sync?: string }
            } & { json: { value: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/runtime/ssl_ca_files': {
      $get:
        | { input: {}; output: SslCaFiles; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
      $post:
        | { input: { form: { file_upload: File } }; output: {}; outputFormat: string; status: 201 }
        | {
            input: { form: { file_upload: File } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { form: { file_upload: File } }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { form: { file_upload: File } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/runtime/ssl_ca_files/:name': {
      $delete:
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 200 }
      $get:
        | {
            input: { param: { name: string } }
            output: SslCaFile
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 200 }
      $put:
        | {
            input: { param: { name: string } } & { form: { file_upload: File } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { name: string } } & { form: { file_upload: File } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & { form: { file_upload: File } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/runtime/ssl_ca_files/:name/entries': {
      $post:
        | {
            input: { param: { name: string } } & { form: { file_upload: File } }
            output: SslCertificate
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { name: string } } & { form: { file_upload: File } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & { form: { file_upload: File } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/runtime/ssl_ca_files/:name/entries/:index': {
      $get:
        | {
            input: { param: { name: string; index: unknown } }
            output: SslCertificate
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string; index: unknown } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string; index: unknown } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/runtime/ssl_certs': {
      $get:
        | { input: {}; output: SslCertificates; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
      $post:
        | { input: { form: { file_upload: File } }; output: {}; outputFormat: string; status: 201 }
        | {
            input: { form: { file_upload: File } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { form: { file_upload: File } }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { form: { file_upload: File } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/runtime/ssl_certs/:name': {
      $delete:
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 200 }
      $get:
        | {
            input: { param: { name: string } }
            output: SslCertificate
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 200 }
      $put:
        | {
            input: { param: { name: string } } & { form: { file_upload: File } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { name: string } } & { form: { file_upload: File } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & { form: { file_upload: File } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/runtime/ssl_crl_files': {
      $get:
        | { input: {}; output: SslCrls; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
      $post:
        | { input: { form: { file_upload: File } }; output: {}; outputFormat: string; status: 201 }
        | {
            input: { form: { file_upload: File } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { form: { file_upload: File } }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { form: { file_upload: File } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/runtime/ssl_crl_files/:name': {
      $delete:
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 200 }
      $get:
        | {
            input: { param: { name: string } } & { query: { index?: unknown } }
            output: SslCrlEntries
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & { query: { index?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & { query: { index?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { name: string } } & { form: { file_upload: File } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { name: string } } & { form: { file_upload: File } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & { form: { file_upload: File } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/runtime/ssl_crt_lists': {
      $get:
        | { input: {}; output: SslCrtLists; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/services/haproxy/runtime/ssl_crt_lists/entries': {
      $delete:
        | {
            input: { query: { name: string; cert_file: string; line_number?: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { query: { name: string; cert_file: string; line_number?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { name: string; cert_file: string; line_number?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { name: string; cert_file: string; line_number?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { query: { name: string } }
            output: SslCrtListEntries
            outputFormat: 'json'
            status: 200
          }
        | { input: { query: { name: string } }; output: Error; outputFormat: 'json'; status: 200 }
      $post:
        | {
            input: { query: { name: string } } & { json: SslCrtListEntry }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { query: { name: string } } & { json: SslCrtListEntry }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { name: string } } & { json: SslCrtListEntry }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { query: { name: string } } & { json: SslCrtListEntry }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/runtime/stick_tables': {
      $get:
        | { input: {}; output: StickTables; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/services/haproxy/runtime/stick_tables/:name': {
      $get:
        | {
            input: { param: { name: string } }
            output: StickTable
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/services/haproxy/runtime/stick_tables/:parent_name/entries': {
      $get:
        | {
            input: { param: { parent_name: string } } & {
              query: { filter?: string; key?: string; count?: unknown; offset?: unknown }
            }
            output: StickTableEntries
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { filter?: string; key?: string; count?: unknown; offset?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { parent_name: string } } & {
              json: { data_type: StickTableEntry; key: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { parent_name: string } } & {
              json: { data_type: StickTableEntry; key: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/sites': {
      $get:
        | {
            input: { query: { transaction_id?: string } }
            output: Sites
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Site }
            output: Site
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Site }
            output: Site
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Site }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Site }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Site }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/sites/:name': {
      $delete:
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { name: string } } & { query: { transaction_id?: string } }
            output: Site
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Site }
            output: Site
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Site }
            output: Site
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Site }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Site }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { transaction_id?: string; version?: unknown; force_reload?: string }
            } & { json: Site }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/spoe': {
      $get:
        | { input: {}; output: Endpoints; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/services/haproxy/spoe/:parent_name/version': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: number
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/spoe/spoe_files': {
      $get:
        | { input: {}; output: SpoeFiles; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 404 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
      $post:
        | {
            input: { form: { file_upload?: File } }
            output: string
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { form: { file_upload?: File } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { form: { file_upload?: File } }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { form: { file_upload?: File } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/spoe/spoe_files/:name': {
      $delete:
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 200 }
      $get:
        | {
            input: { param: { name: string } }
            output: { data?: string }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes': {
      $get:
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: SpoeScopes
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & { query: { transaction_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            } & { json: SpoeScope }
            output: SpoeScope
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            } & { json: SpoeScope }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            } & { json: SpoeScope }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            } & { json: SpoeScope }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:name': {
      $delete:
        | {
            input: { param: { parent_name: string; name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { parent_name: string; name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { parent_name: string; name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { parent_name: string; name: string } } & {
              query: { transaction_id?: string }
            }
            output: SpoeScope
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string; name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { parent_name: string; name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/agents': {
      $get:
        | {
            input: { param: { parent_name: string; scope_name: string } } & {
              query: { transaction_id?: string }
            }
            output: SpoeAgents
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string; scope_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { parent_name: string; scope_name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            } & { json: SpoeAgent }
            output: SpoeAgent
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { parent_name: string; scope_name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            } & { json: SpoeAgent }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string; scope_name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            } & { json: SpoeAgent }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { parent_name: string; scope_name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            } & { json: SpoeAgent }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/agents/:name': {
      $delete:
        | {
            input: { param: { parent_name: string; scope_name: string; name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { parent_name: string; scope_name: string; name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { parent_name: string; scope_name: string; name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { parent_name: string; scope_name: string; name: string } } & {
              query: { transaction_id?: string }
            }
            output: SpoeAgent
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string; scope_name: string; name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { parent_name: string; scope_name: string; name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string; scope_name: string; name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            } & { json: SpoeAgent }
            output: SpoeAgent
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string; scope_name: string; name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            } & { json: SpoeAgent }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string; scope_name: string; name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            } & { json: SpoeAgent }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { parent_name: string; scope_name: string; name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            } & { json: SpoeAgent }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/groups': {
      $get:
        | {
            input: { param: { parent_name: string; scope_name: string } } & {
              query: { transaction_id?: string }
            }
            output: SpoeGroups
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string; scope_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { parent_name: string; scope_name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            } & { json: SpoeGroup }
            output: SpoeGroup
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { parent_name: string; scope_name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            } & { json: SpoeGroup }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string; scope_name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            } & { json: SpoeGroup }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { parent_name: string; scope_name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            } & { json: SpoeGroup }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/groups/:name': {
      $delete:
        | {
            input: { param: { parent_name: string; scope_name: string; name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { parent_name: string; scope_name: string; name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { parent_name: string; scope_name: string; name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { parent_name: string; scope_name: string; name: string } } & {
              query: { transaction_id?: string }
            }
            output: SpoeGroup
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string; scope_name: string; name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { parent_name: string; scope_name: string; name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string; scope_name: string; name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            } & { json: SpoeGroup }
            output: SpoeGroup
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string; scope_name: string; name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            } & { json: SpoeGroup }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string; scope_name: string; name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            } & { json: SpoeGroup }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { parent_name: string; scope_name: string; name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            } & { json: SpoeGroup }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/messages': {
      $get:
        | {
            input: { param: { parent_name: string; scope_name: string } } & {
              query: { transaction_id?: string }
            }
            output: SpoeMessages
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string; scope_name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { parent_name: string; scope_name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            } & { json: SpoeMessage }
            output: SpoeMessage
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { parent_name: string; scope_name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            } & { json: SpoeMessage }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string; scope_name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            } & { json: SpoeMessage }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { parent_name: string; scope_name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            } & { json: SpoeMessage }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/messages/:name': {
      $delete:
        | {
            input: { param: { parent_name: string; scope_name: string; name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { parent_name: string; scope_name: string; name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { parent_name: string; scope_name: string; name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { parent_name: string; scope_name: string; name: string } } & {
              query: { transaction_id?: string }
            }
            output: SpoeMessage
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string; scope_name: string; name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { parent_name: string; scope_name: string; name: string } } & {
              query: { transaction_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string; scope_name: string; name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            } & { json: SpoeMessage }
            output: SpoeMessage
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string; scope_name: string; name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            } & { json: SpoeMessage }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string; scope_name: string; name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            } & { json: SpoeMessage }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { parent_name: string; scope_name: string; name: string } } & {
              query: { transaction_id?: string; version?: unknown }
            } & { json: SpoeMessage }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/spoe/spoe_files/:parent_name/transactions': {
      $get:
        | {
            input: { param: { parent_name: string } } & {
              query: { status?: 'failed' | 'in_progress' }
            }
            output: SpoeTransactions
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string } } & {
              query: { status?: 'failed' | 'in_progress' }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { parent_name: string } } & { query: { version: unknown } }
            output: SpoeTransaction
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { parent_name: string } } & { query: { version: unknown } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { parent_name: string } } & { query: { version: unknown } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/spoe/spoe_files/:parent_name/transactions/:id': {
      $delete:
        | {
            input: { param: { parent_name: string; id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { parent_name: string; id: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { parent_name: string; id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { parent_name: string; id: string } }
            output: SpoeTransaction
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string; id: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { parent_name: string; id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { parent_name: string; id: string } } & {
              query: { force_reload?: string }
            }
            output: SpoeTransaction
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { parent_name: string; id: string } } & {
              query: { force_reload?: string }
            }
            output: SpoeTransaction
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { parent_name: string; id: string } } & {
              query: { force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { parent_name: string; id: string } } & {
              query: { force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { parent_name: string; id: string } } & {
              query: { force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/stats': {
      $get:
        | { input: {}; output: Endpoints; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/services/haproxy/stats/native': {
      $get:
        | {
            input: {
              query: { type?: 'frontend' | 'backend' | 'server'; name?: string; parent?: string }
            }
            output: NativeStats
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { type?: 'frontend' | 'backend' | 'server'; name?: string; parent?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: {
              query: { type?: 'frontend' | 'backend' | 'server'; name?: string; parent?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/storage': {
      $get:
        | { input: {}; output: Endpoints; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/services/haproxy/storage/general': {
      $get:
        | { input: {}; output: GeneralFiles; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 404 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
      $post:
        | {
            input: { form: { file_upload?: File } }
            output: GeneralFile
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { form: { file_upload?: File } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { form: { file_upload?: File } }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { form: { file_upload?: File } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/storage/general/:name': {
      $delete:
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 200 }
      $get:
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 200 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 200 }
      $put:
        | {
            input: { param: { name: string } } & {
              query: { skip_reload?: string; force_reload?: string }
            } & { form: { file_upload?: File } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: { skip_reload?: string; force_reload?: string }
            } & { form: { file_upload?: File } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string } } & {
              query: { skip_reload?: string; force_reload?: string }
            } & { form: { file_upload?: File } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & {
              query: { skip_reload?: string; force_reload?: string }
            } & { form: { file_upload?: File } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { skip_reload?: string; force_reload?: string }
            } & { form: { file_upload?: File } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/storage/maps': {
      $get:
        | { input: {}; output: Maps; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 404 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
      $post:
        | {
            input: { form: { file_upload?: File } }
            output: Map
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { form: { file_upload?: File } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { form: { file_upload?: File } }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { form: { file_upload?: File } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/storage/maps/:name': {
      $delete:
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 200 }
      $get:
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 200 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 200 }
      $put:
        | {
            input: { param: { name: string } } & {
              query: { skip_reload?: string; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: { skip_reload?: string; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string } } & {
              query: { skip_reload?: string; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & {
              query: { skip_reload?: string; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { skip_reload?: string; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/storage/ssl_certificates': {
      $get:
        | { input: {}; output: SslCertificates; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 404 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
      $post:
        | {
            input: { query: { skip_reload?: string; force_reload?: string } } & {
              form: { file_upload?: File }
            }
            output: SslCertificate
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { skip_reload?: string; force_reload?: string } } & {
              form: { file_upload?: File }
            }
            output: SslCertificate
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { query: { skip_reload?: string; force_reload?: string } } & {
              form: { file_upload?: File }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { skip_reload?: string; force_reload?: string } } & {
              form: { file_upload?: File }
            }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { query: { skip_reload?: string; force_reload?: string } } & {
              form: { file_upload?: File }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/storage/ssl_certificates/:name': {
      $delete:
        | {
            input: { param: { name: string } } & {
              query: { skip_reload?: string; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: { skip_reload?: string; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string } } & {
              query: { skip_reload?: string; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { skip_reload?: string; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { name: string } }
            output: SslCertificate
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 200 }
      $put:
        | {
            input: { param: { name: string } } & {
              query: { skip_reload?: string; force_reload?: string }
            }
            output: SslCertificate
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: { skip_reload?: string; force_reload?: string }
            }
            output: SslCertificate
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: { skip_reload?: string; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & {
              query: { skip_reload?: string; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { skip_reload?: string; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/storage/ssl_crt_lists': {
      $get:
        | { input: {}; output: SslCrtListFiles; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 404 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
      $post:
        | {
            input: { query: { force_reload?: string } } & { form: { file_upload?: File } }
            output: SslCrtListFile
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { force_reload?: string } } & { form: { file_upload?: File } }
            output: SslCrtListFile
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { query: { force_reload?: string } } & { form: { file_upload?: File } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { force_reload?: string } } & { form: { file_upload?: File } }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { query: { force_reload?: string } } & { form: { file_upload?: File } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/storage/ssl_crt_lists/:name': {
      $delete:
        | {
            input: { param: { name: string } } & {
              query: { skip_reload?: string; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: { skip_reload?: string; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string } } & {
              query: { skip_reload?: string; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { skip_reload?: string; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 200 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 200 }
      $put:
        | {
            input: { param: { name: string } } & {
              query: { skip_reload?: string; force_reload?: string }
            }
            output: SslCrtListFile
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: { skip_reload?: string; force_reload?: string }
            }
            output: SslCrtListFile
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: { skip_reload?: string; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & {
              query: { skip_reload?: string; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { skip_reload?: string; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/storage/ssl_crt_lists/:name/entries': {
      $delete:
        | {
            input: { param: { name: string } } & {
              query: { certificate: string; line_number: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              query: { certificate: string; line_number: unknown; force_reload?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string } } & {
              query: { certificate: string; line_number: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & {
              query: { certificate: string; line_number: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              query: { certificate: string; line_number: unknown; force_reload?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { name: string } }
            output: SslCrtListEntries
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 200 }
      $post:
        | {
            input: { param: { name: string } } & { query: { force_reload?: string } } & {
              json: SslCrtListEntry
            }
            output: SslCrtListEntry
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { name: string } } & { query: { force_reload?: string } } & {
              json: SslCrtListEntry
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { name: string } } & { query: { force_reload?: string } } & {
              json: SslCrtListEntry
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & { query: { force_reload?: string } } & {
              json: SslCrtListEntry
            }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { name: string } } & { query: { force_reload?: string } } & {
              json: SslCrtListEntry
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/transactions': {
      $get:
        | {
            input: { query: { status?: 'failed' | 'in_progress' } }
            output: Transactions
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { status?: 'failed' | 'in_progress' } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { query: { version: unknown } }
            output: Transaction
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { version: unknown } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { query: { version: unknown } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/haproxy/transactions/:id': {
      $delete:
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { id: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { id: string } }; output: Error; outputFormat: 'json'; status: 200 }
      $get:
        | {
            input: { param: { id: string } }
            output: Transaction
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { id: string } }; output: Error; outputFormat: 'json'; status: 200 }
      $put:
        | {
            input: { param: { id: string } } & { query: { force_reload?: string } }
            output: Transaction
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { force_reload?: string } }
            output: Transaction
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { id: string } } & { query: { force_reload?: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { force_reload?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { query: { force_reload?: string } }
            output: Error
            outputFormat: 'json'
            status: 406
          }
        | {
            input: { param: { id: string } } & { query: { force_reload?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/specification': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/specification_openapiv3': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
    }
  },
  '/'
>
export default routes
