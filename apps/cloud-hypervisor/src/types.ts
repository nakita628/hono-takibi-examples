type VmmPingResponse = { build_version: string; version: string; pid: bigint; features: string[] }
type CpuTopology = {
  threads_per_core: number
  cores_per_die: number
  dies_per_package: number
  packages: number
}
type CpuAffinity = { vcpu: number; host_cpus: number[] }
type CpuFeatures = { amx?: boolean }
type CoreSchedulingMode = 'Vm' | 'Vcpu' | 'Off'
type CpuProfileConfig = 'Host' | { File: string }
type CpuidValue = string
type CpuidOverride = {
  leaf: CpuidValue
  subleaf: CpuidValue
  eax: CpuidValue
  ebx: CpuidValue
  ecx: CpuidValue
  edx: CpuidValue
}
type CpusConfig = {
  boot_vcpus: number
  max_vcpus: number
  topology?: CpuTopology
  kvm_hyperv?: boolean
  kvm_hint_realtime?: boolean
  max_phys_bits?: number
  nested?: boolean
  affinity?: CpuAffinity[]
  features?: CpuFeatures
  core_scheduling?: CoreSchedulingMode
  profile?: CpuProfileConfig
  'x-cpuid-overrides'?: CpuidOverride[]
}
type MemoryZoneConfig = {
  id: string
  size: bigint
  file?: string
  mergeable?: boolean
  shared?: boolean
  hugepages?: boolean
  hugepage_size?: bigint
  host_numa_node?: number
  hotplug_size?: bigint
  hotplugged_size?: bigint
  prefault?: boolean
  reserve?: boolean
}
type MemoryConfig = {
  size: bigint
  hotplug_size?: bigint
  hotplugged_size?: bigint
  mergeable?: boolean
  hotplug_method?: 'Acpi' | 'VirtioMem'
  shared?: boolean
  hugepages?: boolean
  hugepage_size?: bigint
  prefault?: boolean
  reserve?: boolean
  thp?: boolean
  zones?: MemoryZoneConfig[]
}
type PayloadConfig = {
  firmware?: string
  kernel?: string
  cmdline?: string
  initramfs?: string
  igvm?: string
  host_data?: string
}
type TokenBucket = {
  size: bigint
  one_time_burst?: bigint
  refill_time: bigint
  burst_rate?: bigint
  burst_seconds?: bigint
  burst_recharge_seconds?: bigint
}
type RateLimiterConfig = { bandwidth?: TokenBucket; ops?: TokenBucket }
type RateLimitGroupConfig = { id: string; rate_limiter_config: RateLimiterConfig }
type IommuType = 'Off' | 'Virtio' | 'Smmuv3'
type VirtQueueAffinity = { queue_index: number; host_cpus: number[] }
type ImageType = 'FlatVmdk' | 'FixedVhd' | 'Qcow2' | 'Raw' | 'Vhdx' | 'Unknown'
type LockGranularity = 'ByteRange' | 'Full'
type DiskConfig = {
  path?: string
  readonly?: boolean
  direct?: boolean
  iommu?: IommuType
  num_queues?: number
  queue_size?: number
  vhost_user?: boolean
  vhost_socket?: string
  rate_limiter_config?: RateLimiterConfig
  pci_segment?: number
  pci_device_id?: number
  id?: string
  serial?: string
  rate_limit_group?: string
  queue_affinity?: VirtQueueAffinity[]
  backing_files?: boolean
  sparse?: boolean
  image_type?: ImageType
  lock_granularity?: LockGranularity
  guest_block_size?: number
}
type NetConfig = {
  tap?: string
  ip?: string
  mask?: string
  mac?: string
  host_mac?: string
  mtu?: number
  iommu?: IommuType
  num_queues?: number
  queue_size?: number
  vhost_user?: boolean
  vhost_socket?: string
  vhost_mode?: 'Client' | 'Server'
  id?: string
  pci_segment?: number
  pci_device_id?: number
  rate_limiter_config?: RateLimiterConfig
  offload_tso?: boolean
  offload_ufo?: boolean
  offload_csum?: boolean
}
type RngConfig = {
  id?: string
  pci_segment?: number
  pci_device_id?: number
  iommu?: IommuType
  src: string
}
type BalloonConfig = {
  id?: string
  pci_segment?: number
  pci_device_id?: number
  iommu?: IommuType
  size: bigint
  deflate_on_oom?: boolean
  free_page_reporting?: boolean
}
type FsConfig = {
  tag: string
  socket: string
  num_queues?: number
  queue_size?: number
  pci_segment?: number
  pci_device_id?: number
  id?: string
}
type GenericVhostUserConfig = {
  socket: string
  queue_sizes: number[]
  pci_segment?: number
  pci_device_id?: number
  id?: string
  device_type: number
}
type PmemConfig = {
  file: string
  size?: bigint
  iommu?: IommuType
  discard_writes?: boolean
  pci_segment?: number
  pci_device_id?: number
  id?: string
}
type TcpConsoleConfig = { address: string; server?: true }
type ConsoleMode = 'Off' | 'Pty' | 'Tty' | 'File' | 'Socket' | 'Tcp' | 'Null'
type SerialConfig = { file?: string; socket?: string; tcp?: TcpConsoleConfig; mode: ConsoleMode }
type ConsoleConfig = {
  file?: string
  socket?: string
  tcp?: TcpConsoleConfig
  mode: ConsoleMode
  iommu?: IommuType
  id?: string
  pci_segment?: number
  pci_device_id?: number
}
type DebugConsoleConfig = { file?: string; mode: 'Off' | 'Tty' | 'File' | 'Null'; iobase?: number }
type DeviceConfig = {
  path?: string
  iommu?: IommuType
  pci_segment?: number
  pci_device_id?: number
  id?: string
  x_nv_gpudirect_clique?: number
  x_exclude_mmap_bars?: bigint[]
}
type UserDeviceConfig = {
  socket: string
  id?: string
  pci_segment?: number
  pci_device_id?: number
}
type VdpaConfig = {
  path: string
  num_queues?: number
  iommu?: IommuType
  pci_segment?: number
  pci_device_id?: number
  id?: string
}
type VsockConfig = {
  cid: bigint
  socket: string
  socket_type?: 'Stream' | 'SeqPacket'
  iommu?: IommuType
  pci_segment?: number
  pci_device_id?: number
  id?: string
}
type NumaDistance = { destination: number; distance: number }
type NumaConfig = {
  guest_numa_id: number
  cpus?: number[]
  distances?: NumaDistance[]
  memory_zones?: string[]
  pci_segments?: number[]
  device_id?: string
}
type RtcConfig = { id?: string; pci_segment?: number; pci_device_id?: number; iommu?: IommuType }
type PciSegmentConfig = {
  pci_segment?: number
  mmio32_aperture_weight?: number
  mmio64_aperture_weight?: number
}
type PlatformConfig = {
  num_pci_segments?: number
  iommu_segments?: number[]
  iommu_address_width_bits?: number
  system_serial_number?: string
  system_uuid?: string
  oem_strings?: string[]
  system_manufacturer?: string
  system_product_name?: string
  system_version?: string
  system_family?: string
  system_sku_number?: string
  chassis_asset_tag?: string
  sev_snp?: boolean
  iommufd?: boolean
  vfio_p2p_dma?: boolean
  vm_type?: 'Default' | 'SevSnp'
}
type TpmConfig = { socket: string }
type LandlockConfig = { path: string; access: string }
type VmConfig = {
  cpus?: CpusConfig
  memory?: MemoryConfig
  payload: PayloadConfig
  rate_limit_groups?: RateLimitGroupConfig[]
  disks?: DiskConfig[]
  net?: NetConfig[]
  rng?: RngConfig
  balloon?: BalloonConfig
  fs?: FsConfig[]
  generic_vhost_user?: GenericVhostUserConfig[]
  pmem?: PmemConfig[]
  serial?: SerialConfig
  console?: ConsoleConfig
  debug_console?: DebugConsoleConfig
  devices?: DeviceConfig[]
  user_devices?: UserDeviceConfig[]
  vdpa?: VdpaConfig[]
  vsock?: VsockConfig
  numa?: NumaConfig[]
  watchdog?: boolean
  rtc?: RtcConfig
  pvpanic?: boolean
  pci_segments?: PciSegmentConfig[]
  platform?: PlatformConfig
  tpm?: TpmConfig
  landlock_enable?: boolean
  landlock_rules?: LandlockConfig[]
}
type VmState = 'Created' | 'Running' | 'Shutdown' | 'Paused' | 'BreakPoint'
type DeviceNode = {
  id: string
  resources: { [key: string]: unknown }[]
  parent?: string
  children: string[]
  pci_bdf?: string
}
type VmInfo = {
  config: VmConfig
  state: VmState
  memory_actual_size: bigint
  device_tree?: { [key: string]: DeviceNode }
}
type VmCounters = { [key: string]: { device_type: string } }
type BalloonStats = {
  swap_in?: bigint
  swap_out?: bigint
  major_faults?: bigint
  minor_faults?: bigint
  free_memory?: bigint
  total_memory?: bigint
  available_memory?: bigint
  disk_caches?: bigint
  hugetlb_allocations?: bigint
  hugetlb_failures?: bigint
  oom_kills?: bigint
  alloc_stalls?: bigint
  async_scans?: bigint
  direct_scans?: bigint
  async_reclaims?: bigint
  direct_reclaims?: bigint
}
type BalloonStatsResponse = { balloon_actual: bigint; last_update: bigint; stats: BalloonStats }
type VmResize = { desired_vcpus?: number; desired_ram?: bigint; desired_balloon?: bigint }
type VmResizeDisk = { id: string; desired_size: bigint }
type VmResizeZone = { id: string; desired_ram: bigint }
type PciDeviceInfo = { id: string; bdf: string }
type VmRemoveDevice = { id: string }
type VmAddUserDevice = { socket: string; pci_segment?: number; pci_device_id?: number; id?: string }
type VmSnapshotConfig = { destination_url: string }
type VmCoredumpData = { destination_url: string }
type MemoryRestoreMode = 'Copy' | 'OnDemand' | 'OnDemandNoBackgroundFetchPages' | 'CopyOnWrite'
type RestoredNetConfig = { id: string; num_fds?: bigint; fds?: number[] }
type RestoredVfioConfig = { id: string; fd?: number }
type SnapshotClockMode = 'Advance' | 'Preserve'
type VmMemoryZoneUpdateData = { id: string; host_numa_node: number }
type ExternalFdDeviceId = { id: string }
type ExternalFdNetTarget = { Net: ExternalFdDeviceId }
type ExternalFdVfioTarget = { Vfio: ExternalFdDeviceId }
type ExternalFdDeviceTarget = ExternalFdNetTarget | ExternalFdVfioTarget
type ExternalFdVmTarget = 'Iommu'
type ExternalFdTarget = ExternalFdDeviceTarget | ExternalFdVmTarget
type RestoreConfig = {
  source_url: string
  prefault?: boolean
  memory_restore_mode?: MemoryRestoreMode
  net_fds?: RestoredNetConfig[]
  vfio_fds?: RestoredVfioConfig[]
  iommufd_fd?: number
  resume?: boolean
  clock_restore_mode?: SnapshotClockMode
  zone_updates?: VmMemoryZoneUpdateData[]
  serial?: SerialConfig
  console?: SerialConfig
  external_fds?: { target: ExternalFdTarget; expected_fds: bigint }[]
}
type ReceiveMigrationData = {
  receiver_url: string
  clock_restore_mode?: SnapshotClockMode
  vfio_fds?: RestoredVfioConfig[]
  iommufd_fd?: number
  tls_dir?: string
  zone_updates?: VmMemoryZoneUpdateData[]
  background_fetch_pages?: boolean
  serial?: SerialConfig
  console?: SerialConfig
  external_fds?: { target: ExternalFdTarget; expected_fds: bigint }[]
}
type TimeoutStrategy = 'Cancel' | 'Ignore'
type MigrationMode = 'MemFDs' | 'Precopy' | 'Postcopy'
type SendMigrationData = {
  destination_url: string
  local?: boolean
  preserve_source?: boolean
  downtime_ms?: bigint
  timeout_s?: bigint
  timeout_strategy?: TimeoutStrategy
  connections?: bigint
  tls_dir?: string
  memory_mode?: MigrationMode
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/vmm.ping': { $get: { input: {}; output: VmmPingResponse; outputFormat: 'json'; status: 200 } }
  } & {
    '/vmm.shutdown': {
      $put:
        | { input: {}; output: {}; outputFormat: string; status: 204 }
        | { input: {}; output: {}; outputFormat: string; status: 409 }
    }
  } & {
    '/vm.info': {
      $get:
        | { input: {}; output: VmInfo; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/vm.counters': {
      $get:
        | { input: {}; output: VmCounters; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 409 }
    }
  } & {
    '/vm.balloon-stats': {
      $get:
        | { input: {}; output: BalloonStatsResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 409 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/vm.create': {
      $put:
        | { input: { json: VmConfig }; output: {}; outputFormat: string; status: 204 }
        | { input: { json: VmConfig }; output: {}; outputFormat: string; status: 409 }
    }
  } & {
    '/vm.delete': {
      $put:
        | { input: {}; output: {}; outputFormat: string; status: 204 }
        | { input: {}; output: {}; outputFormat: string; status: 409 }
    }
  } & {
    '/vm.boot': {
      $put:
        | { input: {}; output: {}; outputFormat: string; status: 204 }
        | { input: {}; output: {}; outputFormat: string; status: 404 }
        | { input: {}; output: {}; outputFormat: string; status: 409 }
    }
  } & {
    '/vm.pause': {
      $put:
        | { input: {}; output: {}; outputFormat: string; status: 204 }
        | { input: {}; output: {}; outputFormat: string; status: 404 }
        | { input: {}; output: {}; outputFormat: string; status: 405 }
        | { input: {}; output: {}; outputFormat: string; status: 409 }
    }
  } & {
    '/vm.resume': {
      $put:
        | { input: {}; output: {}; outputFormat: string; status: 204 }
        | { input: {}; output: {}; outputFormat: string; status: 404 }
        | { input: {}; output: {}; outputFormat: string; status: 405 }
        | { input: {}; output: {}; outputFormat: string; status: 409 }
    }
  } & {
    '/vm.shutdown': {
      $put:
        | { input: {}; output: {}; outputFormat: string; status: 204 }
        | { input: {}; output: {}; outputFormat: string; status: 404 }
        | { input: {}; output: {}; outputFormat: string; status: 405 }
        | { input: {}; output: {}; outputFormat: string; status: 409 }
    }
  } & {
    '/vm.reboot': {
      $put:
        | { input: {}; output: {}; outputFormat: string; status: 204 }
        | { input: {}; output: {}; outputFormat: string; status: 404 }
        | { input: {}; output: {}; outputFormat: string; status: 405 }
        | { input: {}; output: {}; outputFormat: string; status: 409 }
    }
  } & {
    '/vm.power-button': {
      $put:
        | { input: {}; output: {}; outputFormat: string; status: 204 }
        | { input: {}; output: {}; outputFormat: string; status: 404 }
        | { input: {}; output: {}; outputFormat: string; status: 405 }
        | { input: {}; output: {}; outputFormat: string; status: 409 }
    }
  } & {
    '/vm.resize': {
      $put:
        | { input: { json: VmResize }; output: {}; outputFormat: string; status: 204 }
        | { input: { json: VmResize }; output: {}; outputFormat: string; status: 404 }
        | { input: { json: VmResize }; output: {}; outputFormat: string; status: 409 }
        | { input: { json: VmResize }; output: {}; outputFormat: string; status: 429 }
    }
  } & {
    '/vm.resize-disk': {
      $put:
        | { input: { json: VmResizeDisk }; output: {}; outputFormat: string; status: 204 }
        | { input: { json: VmResizeDisk }; output: {}; outputFormat: string; status: 404 }
        | { input: { json: VmResizeDisk }; output: {}; outputFormat: string; status: 409 }
        | { input: { json: VmResizeDisk }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/vm.resize-zone': {
      $put:
        | { input: { json: VmResizeZone }; output: {}; outputFormat: string; status: 204 }
        | { input: { json: VmResizeZone }; output: {}; outputFormat: string; status: 404 }
        | { input: { json: VmResizeZone }; output: {}; outputFormat: string; status: 409 }
        | { input: { json: VmResizeZone }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/vm.add-device': {
      $put:
        | {
            input: { json: DeviceConfig }
            output: PciDeviceInfo
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: DeviceConfig }; output: {}; outputFormat: string; status: 204 }
        | { input: { json: DeviceConfig }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: DeviceConfig }; output: {}; outputFormat: string; status: 404 }
        | { input: { json: DeviceConfig }; output: {}; outputFormat: string; status: 409 }
    }
  } & {
    '/vm.remove-device': {
      $put:
        | { input: { json: VmRemoveDevice }; output: {}; outputFormat: string; status: 204 }
        | { input: { json: VmRemoveDevice }; output: {}; outputFormat: string; status: 404 }
        | { input: { json: VmRemoveDevice }; output: {}; outputFormat: string; status: 409 }
    }
  } & {
    '/vm.add-disk': {
      $put:
        | { input: { json: DiskConfig }; output: PciDeviceInfo; outputFormat: 'json'; status: 200 }
        | { input: { json: DiskConfig }; output: {}; outputFormat: string; status: 204 }
        | { input: { json: DiskConfig }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: DiskConfig }; output: {}; outputFormat: string; status: 404 }
        | { input: { json: DiskConfig }; output: {}; outputFormat: string; status: 409 }
        | { input: { json: DiskConfig }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/vm.add-fs': {
      $put:
        | { input: { json: FsConfig }; output: PciDeviceInfo; outputFormat: 'json'; status: 200 }
        | { input: { json: FsConfig }; output: {}; outputFormat: string; status: 204 }
        | { input: { json: FsConfig }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: FsConfig }; output: {}; outputFormat: string; status: 404 }
        | { input: { json: FsConfig }; output: {}; outputFormat: string; status: 409 }
        | { input: { json: FsConfig }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/vm.add-generic-vhost-user': {
      $put:
        | {
            input: { json: GenericVhostUserConfig }
            output: PciDeviceInfo
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: GenericVhostUserConfig }; output: {}; outputFormat: string; status: 204 }
        | { input: { json: GenericVhostUserConfig }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: GenericVhostUserConfig }; output: {}; outputFormat: string; status: 404 }
        | { input: { json: GenericVhostUserConfig }; output: {}; outputFormat: string; status: 409 }
        | { input: { json: GenericVhostUserConfig }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/vm.add-pmem': {
      $put:
        | { input: { json: PmemConfig }; output: PciDeviceInfo; outputFormat: 'json'; status: 200 }
        | { input: { json: PmemConfig }; output: {}; outputFormat: string; status: 204 }
        | { input: { json: PmemConfig }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: PmemConfig }; output: {}; outputFormat: string; status: 404 }
        | { input: { json: PmemConfig }; output: {}; outputFormat: string; status: 409 }
        | { input: { json: PmemConfig }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/vm.add-net': {
      $put:
        | { input: { json: NetConfig }; output: PciDeviceInfo; outputFormat: 'json'; status: 200 }
        | { input: { json: NetConfig }; output: {}; outputFormat: string; status: 204 }
        | { input: { json: NetConfig }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: NetConfig }; output: {}; outputFormat: string; status: 404 }
        | { input: { json: NetConfig }; output: {}; outputFormat: string; status: 409 }
        | { input: { json: NetConfig }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/vm.add-vsock': {
      $put:
        | { input: { json: VsockConfig }; output: PciDeviceInfo; outputFormat: 'json'; status: 200 }
        | { input: { json: VsockConfig }; output: {}; outputFormat: string; status: 204 }
        | { input: { json: VsockConfig }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: VsockConfig }; output: {}; outputFormat: string; status: 404 }
        | { input: { json: VsockConfig }; output: {}; outputFormat: string; status: 409 }
        | { input: { json: VsockConfig }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/vm.add-vdpa': {
      $put:
        | { input: { json: VdpaConfig }; output: PciDeviceInfo; outputFormat: 'json'; status: 200 }
        | { input: { json: VdpaConfig }; output: {}; outputFormat: string; status: 204 }
        | { input: { json: VdpaConfig }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: VdpaConfig }; output: {}; outputFormat: string; status: 404 }
        | { input: { json: VdpaConfig }; output: {}; outputFormat: string; status: 409 }
        | { input: { json: VdpaConfig }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/vm.add-user-device': {
      $put:
        | {
            input: { json: VmAddUserDevice }
            output: PciDeviceInfo
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: VmAddUserDevice }; output: {}; outputFormat: string; status: 204 }
        | { input: { json: VmAddUserDevice }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: VmAddUserDevice }; output: {}; outputFormat: string; status: 404 }
        | { input: { json: VmAddUserDevice }; output: {}; outputFormat: string; status: 409 }
    }
  } & {
    '/vm.snapshot': {
      $put:
        | { input: { json: VmSnapshotConfig }; output: {}; outputFormat: string; status: 204 }
        | { input: { json: VmSnapshotConfig }; output: {}; outputFormat: string; status: 404 }
        | { input: { json: VmSnapshotConfig }; output: {}; outputFormat: string; status: 405 }
        | { input: { json: VmSnapshotConfig }; output: {}; outputFormat: string; status: 409 }
    }
  } & {
    '/vm.coredump': {
      $put:
        | { input: { json: VmCoredumpData }; output: {}; outputFormat: string; status: 204 }
        | { input: { json: VmCoredumpData }; output: {}; outputFormat: string; status: 404 }
        | { input: { json: VmCoredumpData }; output: {}; outputFormat: string; status: 405 }
        | { input: { json: VmCoredumpData }; output: {}; outputFormat: string; status: 409 }
    }
  } & {
    '/vm.nmi': {
      $put:
        | { input: {}; output: {}; outputFormat: string; status: 204 }
        | { input: {}; output: {}; outputFormat: string; status: 409 }
    }
  } & {
    '/vm.restore': {
      $put:
        | { input: { json: RestoreConfig }; output: {}; outputFormat: string; status: 204 }
        | { input: { json: RestoreConfig }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: RestoreConfig }; output: {}; outputFormat: string; status: 404 }
        | { input: { json: RestoreConfig }; output: {}; outputFormat: string; status: 409 }
    }
  } & {
    '/vm.receive-migration': {
      $put:
        | { input: { json: ReceiveMigrationData }; output: {}; outputFormat: string; status: 204 }
        | { input: { json: ReceiveMigrationData }; output: {}; outputFormat: string; status: 409 }
        | { input: { json: ReceiveMigrationData }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/vm.send-migration': {
      $put:
        | { input: { json: SendMigrationData }; output: {}; outputFormat: string; status: 204 }
        | { input: { json: SendMigrationData }; output: {}; outputFormat: string; status: 409 }
        | { input: { json: SendMigrationData }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/vm.cancel-migration': {
      $put:
        | { input: {}; output: {}; outputFormat: string; status: 204 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  },
  '/'
>
export default routes
