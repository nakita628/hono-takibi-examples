import type { InferRequestType, ClientRequestOptions } from 'hono/client'
import { parseResponse } from 'hono/client'
import { client } from './client'

export async function postApiAuth(
  args: InferRequestType<typeof client.api.auth.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.auth.$post(args, options))
}

export async function postApiAuthCheck(
  args: InferRequestType<typeof client.api.auth.check.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.auth.check.$post(args, options))
}

export async function postApiAuthLogout(options?: ClientRequestOptions) {
  return await parseResponse(client.api.auth.logout.$post(undefined, options))
}

export async function getApiBlockImage(
  args: InferRequestType<typeof client.api.block.image.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.block.image.$get(args, options))
}

export async function postApiBlockImage(
  args: InferRequestType<typeof client.api.block.image.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.block.image.$post(args, options))
}

export async function getApiBlockImageCloneFormatVersion(options?: ClientRequestOptions) {
  return await parseResponse(client.api.block.image.clone_format_version.$get(undefined, options))
}

export async function getApiBlockImageDefaultFeatures(options?: ClientRequestOptions) {
  return await parseResponse(client.api.block.image.default_features.$get(undefined, options))
}

export async function getApiBlockImageTrash(
  args: InferRequestType<typeof client.api.block.image.trash.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.block.image.trash.$get(args, options))
}

export async function postApiBlockImageTrashPurge(
  args: InferRequestType<typeof client.api.block.image.trash.purge.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.block.image.trash.purge.$post(args, options))
}

export async function deleteApiBlockImageTrashImageIdSpec(
  args: InferRequestType<(typeof client.api.block.image.trash)[':image_id_spec']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.block.image.trash[':image_id_spec'].$delete(args, options))
}

export async function postApiBlockImageTrashImageIdSpecRestore(
  args: InferRequestType<
    (typeof client.api.block.image.trash)[':image_id_spec']['restore']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.block.image.trash[':image_id_spec'].restore.$post(args, options),
  )
}

export async function getApiBlockImageImageSpec(
  args: InferRequestType<(typeof client.api.block.image)[':image_spec']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.block.image[':image_spec'].$get(args, options))
}

export async function putApiBlockImageImageSpec(
  args: InferRequestType<(typeof client.api.block.image)[':image_spec']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.block.image[':image_spec'].$put(args, options))
}

export async function deleteApiBlockImageImageSpec(
  args: InferRequestType<(typeof client.api.block.image)[':image_spec']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.block.image[':image_spec'].$delete(args, options))
}

export async function postApiBlockImageImageSpecCopy(
  args: InferRequestType<(typeof client.api.block.image)[':image_spec']['copy']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.block.image[':image_spec'].copy.$post(args, options))
}

export async function postApiBlockImageImageSpecFlatten(
  args: InferRequestType<(typeof client.api.block.image)[':image_spec']['flatten']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.block.image[':image_spec'].flatten.$post(args, options))
}

export async function postApiBlockImageImageSpecMoveTrash(
  args: InferRequestType<(typeof client.api.block.image)[':image_spec']['move_trash']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.block.image[':image_spec'].move_trash.$post(args, options))
}

export async function postApiBlockImageImageSpecSnap(
  args: InferRequestType<(typeof client.api.block.image)[':image_spec']['snap']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.block.image[':image_spec'].snap.$post(args, options))
}

export async function putApiBlockImageImageSpecSnapSnapshotName(
  args: InferRequestType<
    (typeof client.api.block.image)[':image_spec']['snap'][':snapshot_name']['$put']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.block.image[':image_spec'].snap[':snapshot_name'].$put(args, options),
  )
}

export async function deleteApiBlockImageImageSpecSnapSnapshotName(
  args: InferRequestType<
    (typeof client.api.block.image)[':image_spec']['snap'][':snapshot_name']['$delete']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.block.image[':image_spec'].snap[':snapshot_name'].$delete(args, options),
  )
}

export async function postApiBlockImageImageSpecSnapSnapshotNameClone(
  args: InferRequestType<
    (typeof client.api.block.image)[':image_spec']['snap'][':snapshot_name']['clone']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.block.image[':image_spec'].snap[':snapshot_name'].clone.$post(args, options),
  )
}

export async function postApiBlockImageImageSpecSnapSnapshotNameRollback(
  args: InferRequestType<
    (typeof client.api.block.image)[':image_spec']['snap'][':snapshot_name']['rollback']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.block.image[':image_spec'].snap[':snapshot_name'].rollback.$post(args, options),
  )
}

export async function getApiBlockMirroringPoolPoolName(
  args: InferRequestType<(typeof client.api.block.mirroring.pool)[':pool_name']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.block.mirroring.pool[':pool_name'].$get(args, options))
}

export async function putApiBlockMirroringPoolPoolName(
  args: InferRequestType<(typeof client.api.block.mirroring.pool)[':pool_name']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.block.mirroring.pool[':pool_name'].$put(args, options))
}

export async function postApiBlockMirroringPoolPoolNameBootstrapPeer(
  args: InferRequestType<
    (typeof client.api.block.mirroring.pool)[':pool_name']['bootstrap']['peer']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.block.mirroring.pool[':pool_name'].bootstrap.peer.$post(args, options),
  )
}

export async function postApiBlockMirroringPoolPoolNameBootstrapToken(
  args: InferRequestType<
    (typeof client.api.block.mirroring.pool)[':pool_name']['bootstrap']['token']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.block.mirroring.pool[':pool_name'].bootstrap.token.$post(args, options),
  )
}

export async function getApiBlockMirroringPoolPoolNamePeer(
  args: InferRequestType<(typeof client.api.block.mirroring.pool)[':pool_name']['peer']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.block.mirroring.pool[':pool_name'].peer.$get(args, options))
}

export async function postApiBlockMirroringPoolPoolNamePeer(
  args: InferRequestType<(typeof client.api.block.mirroring.pool)[':pool_name']['peer']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.block.mirroring.pool[':pool_name'].peer.$post(args, options),
  )
}

export async function getApiBlockMirroringPoolPoolNamePeerPeerUuid(
  args: InferRequestType<
    (typeof client.api.block.mirroring.pool)[':pool_name']['peer'][':peer_uuid']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.block.mirroring.pool[':pool_name'].peer[':peer_uuid'].$get(args, options),
  )
}

export async function putApiBlockMirroringPoolPoolNamePeerPeerUuid(
  args: InferRequestType<
    (typeof client.api.block.mirroring.pool)[':pool_name']['peer'][':peer_uuid']['$put']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.block.mirroring.pool[':pool_name'].peer[':peer_uuid'].$put(args, options),
  )
}

export async function deleteApiBlockMirroringPoolPoolNamePeerPeerUuid(
  args: InferRequestType<
    (typeof client.api.block.mirroring.pool)[':pool_name']['peer'][':peer_uuid']['$delete']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.block.mirroring.pool[':pool_name'].peer[':peer_uuid'].$delete(args, options),
  )
}

export async function getApiBlockMirroringSiteName(options?: ClientRequestOptions) {
  return await parseResponse(client.api.block.mirroring.site_name.$get(undefined, options))
}

export async function putApiBlockMirroringSiteName(
  args: InferRequestType<typeof client.api.block.mirroring.site_name.$put>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.block.mirroring.site_name.$put(args, options))
}

export async function getApiBlockMirroringSummary(options?: ClientRequestOptions) {
  return await parseResponse(client.api.block.mirroring.summary.$get(undefined, options))
}

export async function getApiBlockMirroringPoolNameImageNameSummary(
  args: InferRequestType<
    (typeof client.api.block.mirroring)[':pool_name'][':image_name']['summary']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.block.mirroring[':pool_name'][':image_name'].summary.$get(args, options),
  )
}

export async function getApiBlockPoolPoolNameGroup(
  args: InferRequestType<(typeof client.api.block.pool)[':pool_name']['group']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.block.pool[':pool_name'].group.$get(args, options))
}

export async function postApiBlockPoolPoolNameGroup(
  args: InferRequestType<(typeof client.api.block.pool)[':pool_name']['group']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.block.pool[':pool_name'].group.$post(args, options))
}

export async function getApiBlockPoolPoolNameGroupGroupName(
  args: InferRequestType<
    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.block.pool[':pool_name'].group[':group_name'].$get(args, options),
  )
}

export async function putApiBlockPoolPoolNameGroupGroupName(
  args: InferRequestType<
    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['$put']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.block.pool[':pool_name'].group[':group_name'].$put(args, options),
  )
}

export async function deleteApiBlockPoolPoolNameGroupGroupName(
  args: InferRequestType<
    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['$delete']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.block.pool[':pool_name'].group[':group_name'].$delete(args, options),
  )
}

export async function postApiBlockPoolPoolNameGroupGroupNameImage(
  args: InferRequestType<
    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['image']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.block.pool[':pool_name'].group[':group_name'].image.$post(args, options),
  )
}

export async function deleteApiBlockPoolPoolNameGroupGroupNameImage(
  args: InferRequestType<
    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['image']['$delete']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.block.pool[':pool_name'].group[':group_name'].image.$delete(args, options),
  )
}

export async function getApiBlockPoolPoolNameGroupGroupNameSnap(
  args: InferRequestType<
    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.block.pool[':pool_name'].group[':group_name'].snap.$get(args, options),
  )
}

export async function postApiBlockPoolPoolNameGroupGroupNameSnap(
  args: InferRequestType<
    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.block.pool[':pool_name'].group[':group_name'].snap.$post(args, options),
  )
}

export async function getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName(
  args: InferRequestType<
    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.block.pool[':pool_name'].group[':group_name'].snap[':snapshot_name'].$get(
      args,
      options,
    ),
  )
}

export async function putApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName(
  args: InferRequestType<
    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['$put']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.block.pool[':pool_name'].group[':group_name'].snap[':snapshot_name'].$put(
      args,
      options,
    ),
  )
}

export async function deleteApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName(
  args: InferRequestType<
    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['$delete']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.block.pool[':pool_name'].group[':group_name'].snap[':snapshot_name'].$delete(
      args,
      options,
    ),
  )
}

export async function postApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRollback(
  args: InferRequestType<
    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['rollback']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.block.pool[':pool_name'].group[':group_name'].snap[':snapshot_name'].rollback.$post(
      args,
      options,
    ),
  )
}

export async function getApiBlockPoolPoolNameNamespace(
  args: InferRequestType<(typeof client.api.block.pool)[':pool_name']['namespace']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.block.pool[':pool_name'].namespace.$get(args, options))
}

export async function postApiBlockPoolPoolNameNamespace(
  args: InferRequestType<(typeof client.api.block.pool)[':pool_name']['namespace']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.block.pool[':pool_name'].namespace.$post(args, options))
}

export async function deleteApiBlockPoolPoolNameNamespaceNamespace(
  args: InferRequestType<
    (typeof client.api.block.pool)[':pool_name']['namespace'][':namespace']['$delete']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.block.pool[':pool_name'].namespace[':namespace'].$delete(args, options),
  )
}

export async function getApiCephfs(options?: ClientRequestOptions) {
  return await parseResponse(client.api.cephfs.$get(undefined, options))
}

export async function postApiCephfs(
  args: InferRequestType<typeof client.api.cephfs.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs.$post(args, options))
}

export async function putApiCephfsAuth(
  args: InferRequestType<typeof client.api.cephfs.auth.$put>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs.auth.$put(args, options))
}

export async function postApiCephfsMirror(
  args: InferRequestType<typeof client.api.cephfs.mirror.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs.mirror.$post(args, options))
}

export async function getApiCephfsMirrorDaemonStatus(options?: ClientRequestOptions) {
  return await parseResponse(client.api.cephfs.mirror.daemon.status.$get(undefined, options))
}

export async function postApiCephfsMirrorDirectory(
  args: InferRequestType<typeof client.api.cephfs.mirror.directory.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs.mirror.directory.$post(args, options))
}

export async function deleteApiCephfsMirrorDirectory(
  args: InferRequestType<typeof client.api.cephfs.mirror.directory.$delete>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs.mirror.directory.$delete(args, options))
}

export async function getApiCephfsMirrorDirectoryFsName(
  args: InferRequestType<(typeof client.api.cephfs.mirror.directory)[':fs_name']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs.mirror.directory[':fs_name'].$get(args, options))
}

export async function postApiCephfsMirrorDisable(
  args: InferRequestType<typeof client.api.cephfs.mirror.disable.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs.mirror.disable.$post(args, options))
}

export async function postApiCephfsMirrorEnable(
  args: InferRequestType<typeof client.api.cephfs.mirror.enable.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs.mirror.enable.$post(args, options))
}

export async function postApiCephfsMirrorToken(
  args: InferRequestType<typeof client.api.cephfs.mirror.token.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs.mirror.token.$post(args, options))
}

export async function getApiCephfsMirrorFsName(
  args: InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs.mirror[':fs_name'].$get(args, options))
}

export async function getApiCephfsMirrorFsNameCheckpoint(
  args: InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs.mirror[':fs_name'].checkpoint.$get(args, options))
}

export async function postApiCephfsMirrorFsNameCheckpoint(
  args: InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs.mirror[':fs_name'].checkpoint.$post(args, options))
}

export async function deleteApiCephfsMirrorFsNameCheckpoint(
  args: InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs.mirror[':fs_name'].checkpoint.$delete(args, options))
}

export async function postApiCephfsMirrorFsNameCheckpointNow(
  args: InferRequestType<
    (typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['now']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.cephfs.mirror[':fs_name'].checkpoint.now.$post(args, options),
  )
}

export async function getApiCephfsMirrorFsNameStatus(
  args: InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['status']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs.mirror[':fs_name'].status.$get(args, options))
}

export async function deleteApiCephfsMirrorFsNamePeerUuid(
  args: InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name'][':peer_uuid']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.cephfs.mirror[':fs_name'][':peer_uuid'].$delete(args, options),
  )
}

export async function deleteApiCephfsRemoveName(
  args: InferRequestType<(typeof client.api.cephfs.remove)[':name']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs.remove[':name'].$delete(args, options))
}

export async function putApiCephfsRename(
  args: InferRequestType<typeof client.api.cephfs.rename.$put>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs.rename.$put(args, options))
}

export async function postApiCephfsSnapshotSchedule(
  args: InferRequestType<typeof client.api.cephfs.snapshot.schedule.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs.snapshot.schedule.$post(args, options))
}

export async function getApiCephfsSnapshotScheduleFs(
  args: InferRequestType<(typeof client.api.cephfs.snapshot.schedule)[':fs']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs.snapshot.schedule[':fs'].$get(args, options))
}

export async function putApiCephfsSnapshotScheduleFsPath(
  args: InferRequestType<(typeof client.api.cephfs.snapshot.schedule)[':fs'][':path']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.cephfs.snapshot.schedule[':fs'][':path'].$put(args, options),
  )
}

export async function postApiCephfsSnapshotScheduleFsPathActivate(
  args: InferRequestType<
    (typeof client.api.cephfs.snapshot.schedule)[':fs'][':path']['activate']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.cephfs.snapshot.schedule[':fs'][':path'].activate.$post(args, options),
  )
}

export async function postApiCephfsSnapshotScheduleFsPathDeactivate(
  args: InferRequestType<
    (typeof client.api.cephfs.snapshot.schedule)[':fs'][':path']['deactivate']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.cephfs.snapshot.schedule[':fs'][':path'].deactivate.$post(args, options),
  )
}

export async function deleteApiCephfsSnapshotScheduleFsPathDeleteSnapshot(
  args: InferRequestType<
    (typeof client.api.cephfs.snapshot.schedule)[':fs'][':path']['delete_snapshot']['$delete']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.cephfs.snapshot.schedule[':fs'][':path'].delete_snapshot.$delete(args, options),
  )
}

export async function postApiCephfsSubvolume(
  args: InferRequestType<typeof client.api.cephfs.subvolume.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs.subvolume.$post(args, options))
}

export async function postApiCephfsSubvolumeGroup(
  args: InferRequestType<typeof client.api.cephfs.subvolume.group.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs.subvolume.group.$post(args, options))
}

export async function getApiCephfsSubvolumeGroupVolName(
  args: InferRequestType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs.subvolume.group[':vol_name'].$get(args, options))
}

export async function putApiCephfsSubvolumeGroupVolName(
  args: InferRequestType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs.subvolume.group[':vol_name'].$put(args, options))
}

export async function deleteApiCephfsSubvolumeGroupVolName(
  args: InferRequestType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs.subvolume.group[':vol_name'].$delete(args, options))
}

export async function getApiCephfsSubvolumeGroupVolNameInfo(
  args: InferRequestType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['info']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.cephfs.subvolume.group[':vol_name'].info.$get(args, options),
  )
}

export async function postApiCephfsSubvolumeSnapshot(
  args: InferRequestType<typeof client.api.cephfs.subvolume.snapshot.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs.subvolume.snapshot.$post(args, options))
}

export async function postApiCephfsSubvolumeSnapshotClone(
  args: InferRequestType<typeof client.api.cephfs.subvolume.snapshot.clone.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs.subvolume.snapshot.clone.$post(args, options))
}

export async function getApiCephfsSubvolumeSnapshotVolNameSubvolName(
  args: InferRequestType<
    (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.cephfs.subvolume.snapshot[':vol_name'][':subvol_name'].$get(args, options),
  )
}

export async function deleteApiCephfsSubvolumeSnapshotVolNameSubvolName(
  args: InferRequestType<
    (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['$delete']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.cephfs.subvolume.snapshot[':vol_name'][':subvol_name'].$delete(args, options),
  )
}

export async function getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfo(
  args: InferRequestType<
    (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['info']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.cephfs.subvolume.snapshot[':vol_name'][':subvol_name'].info.$get(args, options),
  )
}

export async function getApiCephfsSubvolumeVolName(
  args: InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs.subvolume[':vol_name'].$get(args, options))
}

export async function putApiCephfsSubvolumeVolName(
  args: InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs.subvolume[':vol_name'].$put(args, options))
}

export async function deleteApiCephfsSubvolumeVolName(
  args: InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs.subvolume[':vol_name'].$delete(args, options))
}

export async function getApiCephfsSubvolumeVolNameExists(
  args: InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['exists']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs.subvolume[':vol_name'].exists.$get(args, options))
}

export async function getApiCephfsSubvolumeVolNameInfo(
  args: InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['info']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs.subvolume[':vol_name'].info.$get(args, options))
}

export async function getApiCephfsSubvolumeVolNameSnapshotVisibility(
  args: InferRequestType<
    (typeof client.api.cephfs.subvolume)[':vol_name']['snapshot-visibility']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.cephfs.subvolume[':vol_name']['snapshot-visibility'].$get(args, options),
  )
}

export async function putApiCephfsSubvolumeVolNameSnapshotVisibility(
  args: InferRequestType<
    (typeof client.api.cephfs.subvolume)[':vol_name']['snapshot-visibility']['$put']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.cephfs.subvolume[':vol_name']['snapshot-visibility'].$put(args, options),
  )
}

export async function getApiCephfsFsId(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs[':fs_id'].$get(args, options))
}

export async function deleteApiCephfsFsIdClientClientId(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['client'][':client_id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.cephfs[':fs_id'].client[':client_id'].$delete(args, options),
  )
}

export async function getApiCephfsFsIdClients(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['clients']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs[':fs_id'].clients.$get(args, options))
}

export async function getApiCephfsFsIdGetRootDirectory(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['get_root_directory']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs[':fs_id'].get_root_directory.$get(args, options))
}

export async function getApiCephfsFsIdLsDir(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['ls_dir']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs[':fs_id'].ls_dir.$get(args, options))
}

export async function getApiCephfsFsIdMdsCounters(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['mds_counters']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs[':fs_id'].mds_counters.$get(args, options))
}

export async function getApiCephfsFsIdQuota(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['quota']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs[':fs_id'].quota.$get(args, options))
}

export async function putApiCephfsFsIdQuota(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['quota']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs[':fs_id'].quota.$put(args, options))
}

export async function putApiCephfsFsIdRenamePath(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['rename-path']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs[':fs_id']['rename-path'].$put(args, options))
}

export async function postApiCephfsFsIdSnapshot(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['snapshot']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs[':fs_id'].snapshot.$post(args, options))
}

export async function deleteApiCephfsFsIdSnapshot(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['snapshot']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs[':fs_id'].snapshot.$delete(args, options))
}

export async function getApiCephfsFsIdStatfs(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['statfs']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs[':fs_id'].statfs.$get(args, options))
}

export async function postApiCephfsFsIdTree(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['tree']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs[':fs_id'].tree.$post(args, options))
}

export async function deleteApiCephfsFsIdTree(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['tree']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs[':fs_id'].tree.$delete(args, options))
}

export async function deleteApiCephfsFsIdUnlink(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['unlink']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs[':fs_id'].unlink.$delete(args, options))
}

export async function postApiCephfsFsIdWriteToFile(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['write_to_file']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cephfs[':fs_id'].write_to_file.$post(args, options))
}

export async function getApiCluster(options?: ClientRequestOptions) {
  return await parseResponse(client.api.cluster.$get(undefined, options))
}

export async function putApiCluster(
  args: InferRequestType<typeof client.api.cluster.$put>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cluster.$put(args, options))
}

export async function getApiClusterUpgrade(
  args: InferRequestType<typeof client.api.cluster.upgrade.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cluster.upgrade.$get(args, options))
}

export async function putApiClusterUpgradePause(options?: ClientRequestOptions) {
  return await parseResponse(client.api.cluster.upgrade.pause.$put(undefined, options))
}

export async function putApiClusterUpgradeResume(options?: ClientRequestOptions) {
  return await parseResponse(client.api.cluster.upgrade.resume.$put(undefined, options))
}

export async function postApiClusterUpgradeStart(
  args: InferRequestType<typeof client.api.cluster.upgrade.start.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cluster.upgrade.start.$post(args, options))
}

export async function getApiClusterUpgradeStatus(options?: ClientRequestOptions) {
  return await parseResponse(client.api.cluster.upgrade.status.$get(undefined, options))
}

export async function putApiClusterUpgradeStop(options?: ClientRequestOptions) {
  return await parseResponse(client.api.cluster.upgrade.stop.$put(undefined, options))
}

export async function getApiClusterUser(options?: ClientRequestOptions) {
  return await parseResponse(client.api.cluster.user.$get(undefined, options))
}

export async function putApiClusterUser(
  args: InferRequestType<typeof client.api.cluster.user.$put>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cluster.user.$put(args, options))
}

export async function postApiClusterUser(
  args: InferRequestType<typeof client.api.cluster.user.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cluster.user.$post(args, options))
}

export async function postApiClusterUserExport(
  args: InferRequestType<typeof client.api.cluster.user.export.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cluster.user.export.$post(args, options))
}

export async function deleteApiClusterUserUserEntities(
  args: InferRequestType<(typeof client.api.cluster.user)[':user_entities']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cluster.user[':user_entities'].$delete(args, options))
}

export async function getApiClusterConf(options?: ClientRequestOptions) {
  return await parseResponse(client.api.cluster_conf.$get(undefined, options))
}

export async function putApiClusterConf(
  args: InferRequestType<typeof client.api.cluster_conf.$put>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cluster_conf.$put(args, options))
}

export async function postApiClusterConf(
  args: InferRequestType<typeof client.api.cluster_conf.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cluster_conf.$post(args, options))
}

export async function getApiClusterConfFilter(
  args: InferRequestType<typeof client.api.cluster_conf.filter.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cluster_conf.filter.$get(args, options))
}

export async function getApiClusterConfName(
  args: InferRequestType<(typeof client.api.cluster_conf)[':name']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cluster_conf[':name'].$get(args, options))
}

export async function deleteApiClusterConfName(
  args: InferRequestType<(typeof client.api.cluster_conf)[':name']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.cluster_conf[':name'].$delete(args, options))
}

export async function getApiCrushRule(options?: ClientRequestOptions) {
  return await parseResponse(client.api.crush_rule.$get(undefined, options))
}

export async function postApiCrushRule(
  args: InferRequestType<typeof client.api.crush_rule.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.crush_rule.$post(args, options))
}

export async function getApiCrushRuleName(
  args: InferRequestType<(typeof client.api.crush_rule)[':name']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.crush_rule[':name'].$get(args, options))
}

export async function deleteApiCrushRuleName(
  args: InferRequestType<(typeof client.api.crush_rule)[':name']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.crush_rule[':name'].$delete(args, options))
}

export async function getApiDaemon(
  args: InferRequestType<typeof client.api.daemon.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.daemon.$get(args, options))
}

export async function putApiDaemonDaemonName(
  args: InferRequestType<(typeof client.api.daemon)[':daemon_name']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.daemon[':daemon_name'].$put(args, options))
}

export async function getApiErasureCodeProfile(options?: ClientRequestOptions) {
  return await parseResponse(client.api.erasure_code_profile.$get(undefined, options))
}

export async function postApiErasureCodeProfile(
  args: InferRequestType<typeof client.api.erasure_code_profile.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.erasure_code_profile.$post(args, options))
}

export async function getApiErasureCodeProfileName(
  args: InferRequestType<(typeof client.api.erasure_code_profile)[':name']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.erasure_code_profile[':name'].$get(args, options))
}

export async function deleteApiErasureCodeProfileName(
  args: InferRequestType<(typeof client.api.erasure_code_profile)[':name']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.erasure_code_profile[':name'].$delete(args, options))
}

export async function getApiFeatureToggles(options?: ClientRequestOptions) {
  return await parseResponse(client.api.feature_toggles.$get(undefined, options))
}

export async function getApiFeedback(options?: ClientRequestOptions) {
  return await parseResponse(client.api.feedback.$get(undefined, options))
}

export async function postApiFeedback(
  args: InferRequestType<typeof client.api.feedback.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.feedback.$post(args, options))
}

export async function getApiFeedbackApiKey(options?: ClientRequestOptions) {
  return await parseResponse(client.api.feedback.api_key.$get(undefined, options))
}

export async function postApiFeedbackApiKey(
  args: InferRequestType<typeof client.api.feedback.api_key.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.feedback.api_key.$post(args, options))
}

export async function deleteApiFeedbackApiKey(options?: ClientRequestOptions) {
  return await parseResponse(client.api.feedback.api_key.$delete(undefined, options))
}

export async function postApiGrafanaDashboards(options?: ClientRequestOptions) {
  return await parseResponse(client.api.grafana.dashboards.$post(undefined, options))
}

export async function getApiGrafanaUrl(options?: ClientRequestOptions) {
  return await parseResponse(client.api.grafana.url.$get(undefined, options))
}

export async function getApiGrafanaValidationParams(
  args: InferRequestType<(typeof client.api.grafana.validation)[':params']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.grafana.validation[':params'].$get(args, options))
}

export async function getApiHardwareCompression(options?: ClientRequestOptions) {
  return await parseResponse(client.api.hardware.compression.$get(undefined, options))
}

export async function getApiHardwareHosts(
  args: InferRequestType<typeof client.api.hardware.hosts.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.hardware.hosts.$get(args, options))
}

export async function getApiHardwareHostsHostname(
  args: InferRequestType<(typeof client.api.hardware.hosts)[':hostname']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.hardware.hosts[':hostname'].$get(args, options))
}

export async function getApiHardwareSummary(
  args: InferRequestType<typeof client.api.hardware.summary.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.hardware.summary.$get(args, options))
}

export async function getApiHealthFull(options?: ClientRequestOptions) {
  return await parseResponse(client.api.health.full.$get(undefined, options))
}

export async function getApiHealthGetClusterCapacity(options?: ClientRequestOptions) {
  return await parseResponse(client.api.health.get_cluster_capacity.$get(undefined, options))
}

export async function getApiHealthGetClusterFsid(options?: ClientRequestOptions) {
  return await parseResponse(client.api.health.get_cluster_fsid.$get(undefined, options))
}

export async function getApiHealthGetTelemetryStatus(options?: ClientRequestOptions) {
  return await parseResponse(client.api.health.get_telemetry_status.$get(undefined, options))
}

export async function getApiHealthMinimal(options?: ClientRequestOptions) {
  return await parseResponse(client.api.health.minimal.$get(undefined, options))
}

export async function getApiHealthSnapshot(options?: ClientRequestOptions) {
  return await parseResponse(client.api.health.snapshot.$get(undefined, options))
}

export async function getApiHost(
  args: InferRequestType<typeof client.api.host.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.host.$get(args, options))
}

export async function postApiHost(
  args: InferRequestType<typeof client.api.host.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.host.$post(args, options))
}

export async function getApiHostHostname(
  args: InferRequestType<(typeof client.api.host)[':hostname']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.host[':hostname'].$get(args, options))
}

export async function putApiHostHostname(
  args: InferRequestType<(typeof client.api.host)[':hostname']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.host[':hostname'].$put(args, options))
}

export async function deleteApiHostHostname(
  args: InferRequestType<(typeof client.api.host)[':hostname']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.host[':hostname'].$delete(args, options))
}

export async function getApiHostHostnameDaemons(
  args: InferRequestType<(typeof client.api.host)[':hostname']['daemons']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.host[':hostname'].daemons.$get(args, options))
}

export async function getApiHostHostnameDevices(
  args: InferRequestType<(typeof client.api.host)[':hostname']['devices']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.host[':hostname'].devices.$get(args, options))
}

export async function postApiHostHostnameIdentifyDevice(
  args: InferRequestType<(typeof client.api.host)[':hostname']['identify_device']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.host[':hostname'].identify_device.$post(args, options))
}

export async function getApiHostHostnameInventory(
  args: InferRequestType<(typeof client.api.host)[':hostname']['inventory']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.host[':hostname'].inventory.$get(args, options))
}

export async function getApiHostHostnameSmart(
  args: InferRequestType<(typeof client.api.host)[':hostname']['smart']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.host[':hostname'].smart.$get(args, options))
}

export async function getApiIscsiDiscoveryauth(options?: ClientRequestOptions) {
  return await parseResponse(client.api.iscsi.discoveryauth.$get(undefined, options))
}

export async function putApiIscsiDiscoveryauth(
  args: InferRequestType<typeof client.api.iscsi.discoveryauth.$put>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.iscsi.discoveryauth.$put(args, options))
}

export async function getApiIscsiTarget(options?: ClientRequestOptions) {
  return await parseResponse(client.api.iscsi.target.$get(undefined, options))
}

export async function postApiIscsiTarget(
  args: InferRequestType<typeof client.api.iscsi.target.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.iscsi.target.$post(args, options))
}

export async function getApiIscsiTargetTargetIqn(
  args: InferRequestType<(typeof client.api.iscsi.target)[':target_iqn']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.iscsi.target[':target_iqn'].$get(args, options))
}

export async function putApiIscsiTargetTargetIqn(
  args: InferRequestType<(typeof client.api.iscsi.target)[':target_iqn']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.iscsi.target[':target_iqn'].$put(args, options))
}

export async function deleteApiIscsiTargetTargetIqn(
  args: InferRequestType<(typeof client.api.iscsi.target)[':target_iqn']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.iscsi.target[':target_iqn'].$delete(args, options))
}

export async function getApiLogsAll(options?: ClientRequestOptions) {
  return await parseResponse(client.api.logs.all.$get(undefined, options))
}

export async function getApiLokiLabelNameValues(
  args: InferRequestType<(typeof client.api.loki.label)[':name']['values']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.loki.label[':name'].values.$get(args, options))
}

export async function getApiLokiLabels(options?: ClientRequestOptions) {
  return await parseResponse(client.api.loki.labels.$get(undefined, options))
}

export async function getApiLokiQuery(options?: ClientRequestOptions) {
  return await parseResponse(client.api.loki.query.$get(undefined, options))
}

export async function getApiLokiQueryRange(options?: ClientRequestOptions) {
  return await parseResponse(client.api.loki.query_range.$get(undefined, options))
}

export async function getApiMgrModule(options?: ClientRequestOptions) {
  return await parseResponse(client.api.mgr.module.$get(undefined, options))
}

export async function getApiMgrModuleModuleName(
  args: InferRequestType<(typeof client.api.mgr.module)[':module_name']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.mgr.module[':module_name'].$get(args, options))
}

export async function putApiMgrModuleModuleName(
  args: InferRequestType<(typeof client.api.mgr.module)[':module_name']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.mgr.module[':module_name'].$put(args, options))
}

export async function postApiMgrModuleModuleNameDisable(
  args: InferRequestType<(typeof client.api.mgr.module)[':module_name']['disable']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.mgr.module[':module_name'].disable.$post(args, options))
}

export async function postApiMgrModuleModuleNameEnable(
  args: InferRequestType<(typeof client.api.mgr.module)[':module_name']['enable']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.mgr.module[':module_name'].enable.$post(args, options))
}

export async function getApiMgrModuleModuleNameOptions(
  args: InferRequestType<(typeof client.api.mgr.module)[':module_name']['options']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.mgr.module[':module_name'].options.$get(args, options))
}

export async function getApiMonitor(options?: ClientRequestOptions) {
  return await parseResponse(client.api.monitor.$get(undefined, options))
}

export async function postApiMotd(
  args: InferRequestType<typeof client.api.motd.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.motd.$post(args, options))
}

export async function deleteApiMotdClear(options?: ClientRequestOptions) {
  return await parseResponse(client.api.motd.clear.$delete(undefined, options))
}

export async function postApiMultiClusterAuth(
  args: InferRequestType<(typeof client.api)['multi-cluster']['auth']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api['multi-cluster'].auth.$post(args, options))
}

export async function getApiMultiClusterCheckTokenStatus(options?: ClientRequestOptions) {
  return await parseResponse(
    client.api['multi-cluster'].check_token_status.$get(undefined, options),
  )
}

export async function deleteApiMultiClusterDeleteClusterClusterNameClusterUser(
  args: InferRequestType<
    (typeof client.api)['multi-cluster']['delete_cluster'][':cluster_name'][':cluster_user']['$delete']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api['multi-cluster'].delete_cluster[':cluster_name'][':cluster_user'].$delete(
      args,
      options,
    ),
  )
}

export async function putApiMultiClusterEditCluster(
  args: InferRequestType<(typeof client.api)['multi-cluster']['edit_cluster']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api['multi-cluster'].edit_cluster.$put(args, options))
}

export async function getApiMultiClusterGetConfig(options?: ClientRequestOptions) {
  return await parseResponse(client.api['multi-cluster'].get_config.$get(undefined, options))
}

export async function getApiMultiClusterGetPrometheusApiUrl(options?: ClientRequestOptions) {
  return await parseResponse(
    client.api['multi-cluster'].get_prometheus_api_url.$get(undefined, options),
  )
}

export async function putApiMultiClusterReconnectCluster(
  args: InferRequestType<(typeof client.api)['multi-cluster']['reconnect_cluster']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api['multi-cluster'].reconnect_cluster.$put(args, options))
}

export async function getApiMultiClusterSecurityConfig(options?: ClientRequestOptions) {
  return await parseResponse(client.api['multi-cluster'].security_config.$get(undefined, options))
}

export async function putApiMultiClusterSetConfig(
  args: InferRequestType<(typeof client.api)['multi-cluster']['set_config']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api['multi-cluster'].set_config.$put(args, options))
}

export async function getApiNfsGaneshaCluster(
  args: InferRequestType<(typeof client.api)['nfs-ganesha']['cluster']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api['nfs-ganesha'].cluster.$get(args, options))
}

export async function postApiNfsGaneshaCluster(
  args: InferRequestType<(typeof client.api)['nfs-ganesha']['cluster']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api['nfs-ganesha'].cluster.$post(args, options))
}

export async function getApiNfsGaneshaClusterClusterId(
  args: InferRequestType<(typeof client.api)['nfs-ganesha']['cluster'][':cluster_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api['nfs-ganesha'].cluster[':cluster_id'].$get(args, options))
}

export async function deleteApiNfsGaneshaClusterClusterId(
  args: InferRequestType<(typeof client.api)['nfs-ganesha']['cluster'][':cluster_id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api['nfs-ganesha'].cluster[':cluster_id'].$delete(args, options),
  )
}

export async function getApiNfsGaneshaExport(
  args: InferRequestType<(typeof client.api)['nfs-ganesha']['export']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api['nfs-ganesha'].export.$get(args, options))
}

export async function postApiNfsGaneshaExport(
  args: InferRequestType<(typeof client.api)['nfs-ganesha']['export']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api['nfs-ganesha'].export.$post(args, options))
}

export async function getApiNfsGaneshaExportClusterIdExportId(
  args: InferRequestType<
    (typeof client.api)['nfs-ganesha']['export'][':cluster_id'][':export_id']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api['nfs-ganesha'].export[':cluster_id'][':export_id'].$get(args, options),
  )
}

export async function putApiNfsGaneshaExportClusterIdExportId(
  args: InferRequestType<
    (typeof client.api)['nfs-ganesha']['export'][':cluster_id'][':export_id']['$put']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api['nfs-ganesha'].export[':cluster_id'][':export_id'].$put(args, options),
  )
}

export async function deleteApiNfsGaneshaExportClusterIdExportId(
  args: InferRequestType<
    (typeof client.api)['nfs-ganesha']['export'][':cluster_id'][':export_id']['$delete']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api['nfs-ganesha'].export[':cluster_id'][':export_id'].$delete(args, options),
  )
}

export async function getApiNvmeofGateway(
  args: InferRequestType<typeof client.api.nvmeof.gateway.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.nvmeof.gateway.$get(args, options))
}

export async function getApiNvmeofGatewayGroup(options?: ClientRequestOptions) {
  return await parseResponse(client.api.nvmeof.gateway.group.$get(undefined, options))
}

export async function putApiNvmeofGatewayIoStats(
  args: InferRequestType<typeof client.api.nvmeof.gateway.io_stats.$put>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.nvmeof.gateway.io_stats.$put(args, options))
}

export async function getApiNvmeofGatewayListenerInfoNqn(
  args: InferRequestType<(typeof client.api.nvmeof.gateway.listener_info)[':nqn']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.nvmeof.gateway.listener_info[':nqn'].$get(args, options))
}

export async function getApiNvmeofGatewayLogLevel(
  args: InferRequestType<typeof client.api.nvmeof.gateway.log_level.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.nvmeof.gateway.log_level.$get(args, options))
}

export async function putApiNvmeofGatewayLogLevel(
  args: InferRequestType<typeof client.api.nvmeof.gateway.log_level.$put>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.nvmeof.gateway.log_level.$put(args, options))
}

export async function putApiNvmeofGatewayRefreshNetwork(
  args: InferRequestType<typeof client.api.nvmeof.gateway.refresh_network.$put>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.nvmeof.gateway.refresh_network.$put(args, options))
}

export async function getApiNvmeofGatewayStats(
  args: InferRequestType<typeof client.api.nvmeof.gateway.stats.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.nvmeof.gateway.stats.$get(args, options))
}

export async function getApiNvmeofGatewayThreadStats(
  args: InferRequestType<typeof client.api.nvmeof.gateway.thread_stats.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.nvmeof.gateway.thread_stats.$get(args, options))
}

export async function getApiNvmeofGatewayVersion(
  args: InferRequestType<typeof client.api.nvmeof.gateway.version.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.nvmeof.gateway.version.$get(args, options))
}

export async function getApiNvmeofSpdkLogLevel(
  args: InferRequestType<typeof client.api.nvmeof.spdk.log_level.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.nvmeof.spdk.log_level.$get(args, options))
}

export async function putApiNvmeofSpdkLogLevel(
  args: InferRequestType<typeof client.api.nvmeof.spdk.log_level.$put>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.nvmeof.spdk.log_level.$put(args, options))
}

export async function putApiNvmeofSpdkLogLevelDisable(
  args: InferRequestType<typeof client.api.nvmeof.spdk.log_level.disable.$put>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.nvmeof.spdk.log_level.disable.$put(args, options))
}

export async function getApiNvmeofSubsystem(
  args: InferRequestType<typeof client.api.nvmeof.subsystem.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.nvmeof.subsystem.$get(args, options))
}

export async function postApiNvmeofSubsystem(
  args: InferRequestType<typeof client.api.nvmeof.subsystem.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.nvmeof.subsystem.$post(args, options))
}

export async function getApiNvmeofSubsystemNqn(
  args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.nvmeof.subsystem[':nqn'].$get(args, options))
}

export async function deleteApiNvmeofSubsystemNqn(
  args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.nvmeof.subsystem[':nqn'].$delete(args, options))
}

export async function putApiNvmeofSubsystemNqnChangeKey(
  args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['change_key']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.nvmeof.subsystem[':nqn'].change_key.$put(args, options))
}

export async function getApiNvmeofSubsystemNqnConnection(
  args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['connection']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.nvmeof.subsystem[':nqn'].connection.$get(args, options))
}

export async function getApiNvmeofSubsystemNqnHost(
  args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['host']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.nvmeof.subsystem[':nqn'].host.$get(args, options))
}

export async function postApiNvmeofSubsystemNqnHost(
  args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['host']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.nvmeof.subsystem[':nqn'].host.$post(args, options))
}

export async function deleteApiNvmeofSubsystemNqnHostHostNqn(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['$delete']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.nvmeof.subsystem[':nqn'].host[':host_nqn'].$delete(args, options),
  )
}

export async function putApiNvmeofSubsystemNqnHostHostNqnChangeControllerKey(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['change_controller_key']['$put']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.nvmeof.subsystem[':nqn'].host[':host_nqn'].change_controller_key.$put(args, options),
  )
}

export async function putApiNvmeofSubsystemNqnHostHostNqnChangeKey(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['change_key']['$put']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.nvmeof.subsystem[':nqn'].host[':host_nqn'].change_key.$put(args, options),
  )
}

export async function putApiNvmeofSubsystemNqnHostHostNqnDelControllerKey(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['del_controller_key']['$put']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.nvmeof.subsystem[':nqn'].host[':host_nqn'].del_controller_key.$put(args, options),
  )
}

export async function putApiNvmeofSubsystemNqnHostHostNqnDelKey(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['del_key']['$put']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.nvmeof.subsystem[':nqn'].host[':host_nqn'].del_key.$put(args, options),
  )
}

export async function getApiNvmeofSubsystemNqnListener(
  args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['listener']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.nvmeof.subsystem[':nqn'].listener.$get(args, options))
}

export async function postApiNvmeofSubsystemNqnListener(
  args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['listener']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.nvmeof.subsystem[':nqn'].listener.$post(args, options))
}

export async function deleteApiNvmeofSubsystemNqnListenerHostNameTraddrTrsvcid(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['listener'][':host_name'][':traddr'][':trsvcid']['$delete']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.nvmeof.subsystem[':nqn'].listener[':host_name'][':traddr'][':trsvcid'].$delete(
      args,
      options,
    ),
  )
}

export async function getApiNvmeofSubsystemNqnNamespace(
  args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.nvmeof.subsystem[':nqn'].namespace.$get(args, options))
}

export async function postApiNvmeofSubsystemNqnNamespace(
  args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.nvmeof.subsystem[':nqn'].namespace.$post(args, options))
}

export async function getApiNvmeofSubsystemNqnNamespaceListHosts(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['list_hosts']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.nvmeof.subsystem[':nqn'].namespace.list_hosts.$get(args, options),
  )
}

export async function getApiNvmeofSubsystemNqnNamespaceListLocations(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['list_locations']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.nvmeof.subsystem[':nqn'].namespace.list_locations.$get(args, options),
  )
}

export async function getApiNvmeofSubsystemNqnNamespaceNsid(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].$get(args, options),
  )
}

export async function deleteApiNvmeofSubsystemNqnNamespaceNsid(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['$delete']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].$delete(args, options),
  )
}

export async function patchApiNvmeofSubsystemNqnNamespaceNsid(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['$patch']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].$patch(args, options),
  )
}

export async function putApiNvmeofSubsystemNqnNamespaceNsidAddHost(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['add_host']['$put']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].add_host.$put(args, options),
  )
}

export async function putApiNvmeofSubsystemNqnNamespaceNsidChangeLoadBalancingGroup(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['change_load_balancing_group']['$put']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].change_load_balancing_group.$put(
      args,
      options,
    ),
  )
}

export async function putApiNvmeofSubsystemNqnNamespaceNsidChangeLocation(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['change_location']['$put']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].change_location.$put(args, options),
  )
}

export async function putApiNvmeofSubsystemNqnNamespaceNsidChangeVisibility(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['change_visibility']['$put']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].change_visibility.$put(args, options),
  )
}

export async function putApiNvmeofSubsystemNqnNamespaceNsidDelHost(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['del_host']['$put']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].del_host.$put(args, options),
  )
}

export async function getApiNvmeofSubsystemNqnNamespaceNsidIoStats(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['io_stats']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].io_stats.$get(args, options),
  )
}

export async function putApiNvmeofSubsystemNqnNamespaceNsidRefreshSize(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['refresh_size']['$put']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].refresh_size.$put(args, options),
  )
}

export async function putApiNvmeofSubsystemNqnNamespaceNsidResize(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['resize']['$put']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].resize.$put(args, options),
  )
}

export async function putApiNvmeofSubsystemNqnNamespaceNsidSetAutoResize(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['set_auto_resize']['$put']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].set_auto_resize.$put(args, options),
  )
}

export async function putApiNvmeofSubsystemNqnNamespaceNsidSetQos(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['set_qos']['$put']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].set_qos.$put(args, options),
  )
}

export async function putApiNvmeofSubsystemNqnNamespaceNsidSetRbdTrashImage(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['set_rbd_trash_image']['$put']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].set_rbd_trash_image.$put(args, options),
  )
}

export async function putApiNvmeofSubsystemNqnNamespaceNsidUnpin(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['unpin']['$put']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].unpin.$put(args, options),
  )
}

export async function putApiNvmeofSubsystemNqnUseGroupConfigNetworkMasks(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['use_group_config_network_masks']['$put']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.nvmeof.subsystem[':nqn'].use_group_config_network_masks.$put(args, options),
  )
}

export async function getApiOsd(
  args: InferRequestType<typeof client.api.osd.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.osd.$get(args, options))
}

export async function postApiOsd(
  args: InferRequestType<typeof client.api.osd.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.osd.$post(args, options))
}

export async function getApiOsdFlags(options?: ClientRequestOptions) {
  return await parseResponse(client.api.osd.flags.$get(undefined, options))
}

export async function putApiOsdFlags(
  args: InferRequestType<typeof client.api.osd.flags.$put>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.osd.flags.$put(args, options))
}

export async function getApiOsdFlagsIndividual(options?: ClientRequestOptions) {
  return await parseResponse(client.api.osd.flags.individual.$get(undefined, options))
}

export async function putApiOsdFlagsIndividual(
  args: InferRequestType<typeof client.api.osd.flags.individual.$put>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.osd.flags.individual.$put(args, options))
}

export async function getApiOsdSafeToDelete(
  args: InferRequestType<typeof client.api.osd.safe_to_delete.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.osd.safe_to_delete.$get(args, options))
}

export async function getApiOsdSafeToDestroy(
  args: InferRequestType<typeof client.api.osd.safe_to_destroy.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.osd.safe_to_destroy.$get(args, options))
}

export async function getApiOsdSettings(options?: ClientRequestOptions) {
  return await parseResponse(client.api.osd.settings.$get(undefined, options))
}

export async function getApiOsdSvcId(
  args: InferRequestType<(typeof client.api.osd)[':svc_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.osd[':svc_id'].$get(args, options))
}

export async function putApiOsdSvcId(
  args: InferRequestType<(typeof client.api.osd)[':svc_id']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.osd[':svc_id'].$put(args, options))
}

export async function deleteApiOsdSvcId(
  args: InferRequestType<(typeof client.api.osd)[':svc_id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.osd[':svc_id'].$delete(args, options))
}

export async function postApiOsdSvcIdDestroy(
  args: InferRequestType<(typeof client.api.osd)[':svc_id']['destroy']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.osd[':svc_id'].destroy.$post(args, options))
}

export async function getApiOsdSvcIdDevices(
  args: InferRequestType<(typeof client.api.osd)[':svc_id']['devices']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.osd[':svc_id'].devices.$get(args, options))
}

export async function getApiOsdSvcIdHistogram(
  args: InferRequestType<(typeof client.api.osd)[':svc_id']['histogram']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.osd[':svc_id'].histogram.$get(args, options))
}

export async function putApiOsdSvcIdMark(
  args: InferRequestType<(typeof client.api.osd)[':svc_id']['mark']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.osd[':svc_id'].mark.$put(args, options))
}

export async function postApiOsdSvcIdPurge(
  args: InferRequestType<(typeof client.api.osd)[':svc_id']['purge']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.osd[':svc_id'].purge.$post(args, options))
}

export async function postApiOsdSvcIdReweight(
  args: InferRequestType<(typeof client.api.osd)[':svc_id']['reweight']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.osd[':svc_id'].reweight.$post(args, options))
}

export async function postApiOsdSvcIdScrub(
  args: InferRequestType<(typeof client.api.osd)[':svc_id']['scrub']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.osd[':svc_id'].scrub.$post(args, options))
}

export async function getApiOsdSvcIdSmart(
  args: InferRequestType<(typeof client.api.osd)[':svc_id']['smart']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.osd[':svc_id'].smart.$get(args, options))
}

export async function getApiPerfCounters(options?: ClientRequestOptions) {
  return await parseResponse(client.api.perf_counters.$get(undefined, options))
}

export async function getApiPerfCountersMdsServiceId(
  args: InferRequestType<(typeof client.api.perf_counters.mds)[':service_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.perf_counters.mds[':service_id'].$get(args, options))
}

export async function getApiPerfCountersMgrServiceId(
  args: InferRequestType<(typeof client.api.perf_counters.mgr)[':service_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.perf_counters.mgr[':service_id'].$get(args, options))
}

export async function getApiPerfCountersMonServiceId(
  args: InferRequestType<(typeof client.api.perf_counters.mon)[':service_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.perf_counters.mon[':service_id'].$get(args, options))
}

export async function getApiPerfCountersOsdServiceId(
  args: InferRequestType<(typeof client.api.perf_counters.osd)[':service_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.perf_counters.osd[':service_id'].$get(args, options))
}

export async function getApiPerfCountersRbdMirrorServiceId(
  args: InferRequestType<(typeof client.api.perf_counters)['rbd-mirror'][':service_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.perf_counters['rbd-mirror'][':service_id'].$get(args, options),
  )
}

export async function getApiPerfCountersRgwServiceId(
  args: InferRequestType<(typeof client.api.perf_counters.rgw)[':service_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.perf_counters.rgw[':service_id'].$get(args, options))
}

export async function getApiPerfCountersTcmuRunnerServiceId(
  args: InferRequestType<(typeof client.api.perf_counters)['tcmu-runner'][':service_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.perf_counters['tcmu-runner'][':service_id'].$get(args, options),
  )
}

export async function getApiPool(
  args: InferRequestType<typeof client.api.pool.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.pool.$get(args, options))
}

export async function postApiPool(
  args: InferRequestType<typeof client.api.pool.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.pool.$post(args, options))
}

export async function getApiPoolPoolName(
  args: InferRequestType<(typeof client.api.pool)[':pool_name']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.pool[':pool_name'].$get(args, options))
}

export async function putApiPoolPoolName(
  args: InferRequestType<(typeof client.api.pool)[':pool_name']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.pool[':pool_name'].$put(args, options))
}

export async function deleteApiPoolPoolName(
  args: InferRequestType<(typeof client.api.pool)[':pool_name']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.pool[':pool_name'].$delete(args, options))
}

export async function getApiPoolPoolNameConfiguration(
  args: InferRequestType<(typeof client.api.pool)[':pool_name']['configuration']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.pool[':pool_name'].configuration.$get(args, options))
}

export async function postApiPoolPoolNameMigrate(
  args: InferRequestType<(typeof client.api.pool)[':pool_name']['migrate']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.pool[':pool_name'].migrate.$post(args, options))
}

export async function getApiPrometheus(
  args: InferRequestType<typeof client.api.prometheus.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.prometheus.$get(args, options))
}

export async function getApiPrometheusAlertgroup(
  args: InferRequestType<typeof client.api.prometheus.alertgroup.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.prometheus.alertgroup.$get(args, options))
}

export async function getApiPrometheusData(options?: ClientRequestOptions) {
  return await parseResponse(client.api.prometheus.data.$get(undefined, options))
}

export async function getApiPrometheusNotifications(options?: ClientRequestOptions) {
  return await parseResponse(client.api.prometheus.notifications.$get(undefined, options))
}

export async function getApiPrometheusPrometheusQueryData(options?: ClientRequestOptions) {
  return await parseResponse(client.api.prometheus.prometheus_query_data.$get(undefined, options))
}

export async function putApiPrometheusRemoveRemoteWrite(
  args: InferRequestType<typeof client.api.prometheus.remove_remote_write.$put>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.prometheus.remove_remote_write.$put(args, options))
}

export async function getApiPrometheusRules(options?: ClientRequestOptions) {
  return await parseResponse(client.api.prometheus.rules.$get(undefined, options))
}

export async function putApiPrometheusSetRemoteWrite(
  args: InferRequestType<typeof client.api.prometheus.set_remote_write.$put>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.prometheus.set_remote_write.$put(args, options))
}

export async function postApiPrometheusSilence(options?: ClientRequestOptions) {
  return await parseResponse(client.api.prometheus.silence.$post(undefined, options))
}

export async function deleteApiPrometheusSilenceSId(
  args: InferRequestType<(typeof client.api.prometheus.silence)[':s_id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.prometheus.silence[':s_id'].$delete(args, options))
}

export async function getApiPrometheusSilences(options?: ClientRequestOptions) {
  return await parseResponse(client.api.prometheus.silences.$get(undefined, options))
}

export async function getApiRgwAccounts(
  args: InferRequestType<typeof client.api.rgw.accounts.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.accounts.$get(args, options))
}

export async function postApiRgwAccounts(
  args: InferRequestType<typeof client.api.rgw.accounts.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.accounts.$post(args, options))
}

export async function getApiRgwAccountsExists(
  args: InferRequestType<typeof client.api.rgw.accounts.exists.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.accounts.exists.$get(args, options))
}

export async function getApiRgwAccountsAccountId(
  args: InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.accounts[':account_id'].$get(args, options))
}

export async function putApiRgwAccountsAccountId(
  args: InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.accounts[':account_id'].$put(args, options))
}

export async function deleteApiRgwAccountsAccountId(
  args: InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.accounts[':account_id'].$delete(args, options))
}

export async function putApiRgwAccountsAccountIdQuota(
  args: InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['quota']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.accounts[':account_id'].quota.$put(args, options))
}

export async function putApiRgwAccountsAccountIdQuotaStatus(
  args: InferRequestType<
    (typeof client.api.rgw.accounts)[':account_id']['quota']['status']['$put']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.rgw.accounts[':account_id'].quota.status.$put(args, options),
  )
}

export async function getApiRgwAccountsAccountIdRoles(
  args: InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.accounts[':account_id'].roles.$get(args, options))
}

export async function putApiRgwAccountsAccountIdRoles(
  args: InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.accounts[':account_id'].roles.$put(args, options))
}

export async function postApiRgwAccountsAccountIdRoles(
  args: InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.accounts[':account_id'].roles.$post(args, options))
}

export async function getApiRgwAccountsAccountIdRolesRoleName(
  args: InferRequestType<
    (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.rgw.accounts[':account_id'].roles[':role_name'].$get(args, options),
  )
}

export async function deleteApiRgwAccountsAccountIdRolesRoleName(
  args: InferRequestType<
    (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['$delete']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.rgw.accounts[':account_id'].roles[':role_name'].$delete(args, options),
  )
}

export async function getApiRgwAccountsAccountIdRolesRoleNamePolicy(
  args: InferRequestType<
    (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.rgw.accounts[':account_id'].roles[':role_name'].policy.$get(args, options),
  )
}

export async function postApiRgwAccountsAccountIdRolesRoleNamePolicy(
  args: InferRequestType<
    (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.rgw.accounts[':account_id'].roles[':role_name'].policy.$post(args, options),
  )
}

export async function getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyName(
  args: InferRequestType<
    (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy'][':policy_name']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.rgw.accounts[':account_id'].roles[':role_name'].policy[':policy_name'].$get(
      args,
      options,
    ),
  )
}

export async function deleteApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyName(
  args: InferRequestType<
    (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy'][':policy_name']['$delete']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.rgw.accounts[':account_id'].roles[':role_name'].policy[':policy_name'].$delete(
      args,
      options,
    ),
  )
}

export async function getApiRgwBucket(
  args: InferRequestType<typeof client.api.rgw.bucket.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.bucket.$get(args, options))
}

export async function postApiRgwBucket(
  args: InferRequestType<typeof client.api.rgw.bucket.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.bucket.$post(args, options))
}

export async function deleteApiRgwBucketDeleteEncryption(
  args: InferRequestType<typeof client.api.rgw.bucket.deleteEncryption.$delete>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.bucket.deleteEncryption.$delete(args, options))
}

export async function getApiRgwBucketGetEncryption(
  args: InferRequestType<typeof client.api.rgw.bucket.getEncryption.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.bucket.getEncryption.$get(args, options))
}

export async function getApiRgwBucketGetEncryptionConfig(
  args: InferRequestType<typeof client.api.rgw.bucket.getEncryptionConfig.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.bucket.getEncryptionConfig.$get(args, options))
}

export async function getApiRgwBucketLifecycle(
  args: InferRequestType<typeof client.api.rgw.bucket.lifecycle.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.bucket.lifecycle.$get(args, options))
}

export async function putApiRgwBucketLifecycle(
  args: InferRequestType<typeof client.api.rgw.bucket.lifecycle.$put>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.bucket.lifecycle.$put(args, options))
}

export async function getApiRgwBucketNotification(
  args: InferRequestType<typeof client.api.rgw.bucket.notification.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.bucket.notification.$get(args, options))
}

export async function putApiRgwBucketNotification(
  args: InferRequestType<typeof client.api.rgw.bucket.notification.$put>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.bucket.notification.$put(args, options))
}

export async function deleteApiRgwBucketNotification(
  args: InferRequestType<typeof client.api.rgw.bucket.notification.$delete>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.bucket.notification.$delete(args, options))
}

export async function getApiRgwBucketRatelimit(
  args: InferRequestType<typeof client.api.rgw.bucket.ratelimit.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.bucket.ratelimit.$get(args, options))
}

export async function putApiRgwBucketSetEncryptionConfig(
  args: InferRequestType<typeof client.api.rgw.bucket.setEncryptionConfig.$put>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.bucket.setEncryptionConfig.$put(args, options))
}

export async function getApiRgwBucketBucket(
  args: InferRequestType<(typeof client.api.rgw.bucket)[':bucket']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.bucket[':bucket'].$get(args, options))
}

export async function putApiRgwBucketBucket(
  args: InferRequestType<(typeof client.api.rgw.bucket)[':bucket']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.bucket[':bucket'].$put(args, options))
}

export async function deleteApiRgwBucketBucket(
  args: InferRequestType<(typeof client.api.rgw.bucket)[':bucket']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.bucket[':bucket'].$delete(args, options))
}

export async function getApiRgwBucketUidRatelimit(
  args: InferRequestType<(typeof client.api.rgw.bucket)[':uid']['ratelimit']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.bucket[':uid'].ratelimit.$get(args, options))
}

export async function putApiRgwBucketUidRatelimit(
  args: InferRequestType<(typeof client.api.rgw.bucket)[':uid']['ratelimit']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.bucket[':uid'].ratelimit.$put(args, options))
}

export async function getApiRgwDaemon(options?: ClientRequestOptions) {
  return await parseResponse(client.api.rgw.daemon.$get(undefined, options))
}

export async function putApiRgwDaemonSetMultisiteConfig(
  args: InferRequestType<typeof client.api.rgw.daemon.set_multisite_config.$put>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.daemon.set_multisite_config.$put(args, options))
}

export async function getApiRgwDaemonSvcId(
  args: InferRequestType<(typeof client.api.rgw.daemon)[':svc_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.daemon[':svc_id'].$get(args, options))
}

export async function putApiRgwMultisiteSyncFlow(
  args: InferRequestType<(typeof client.api.rgw.multisite)['sync-flow']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.multisite['sync-flow'].$put(args, options))
}

export async function deleteApiRgwMultisiteSyncFlowFlowIdFlowTypeGroupId(
  args: InferRequestType<
    (typeof client.api.rgw.multisite)['sync-flow'][':flow_id'][':flow_type'][':group_id']['$delete']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.rgw.multisite['sync-flow'][':flow_id'][':flow_type'][':group_id'].$delete(
      args,
      options,
    ),
  )
}

export async function putApiRgwMultisiteSyncPipe(
  args: InferRequestType<(typeof client.api.rgw.multisite)['sync-pipe']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.multisite['sync-pipe'].$put(args, options))
}

export async function deleteApiRgwMultisiteSyncPipeGroupIdPipeId(
  args: InferRequestType<
    (typeof client.api.rgw.multisite)['sync-pipe'][':group_id'][':pipe_id']['$delete']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.rgw.multisite['sync-pipe'][':group_id'][':pipe_id'].$delete(args, options),
  )
}

export async function getApiRgwMultisiteSyncPolicy(
  args: InferRequestType<(typeof client.api.rgw.multisite)['sync-policy']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.multisite['sync-policy'].$get(args, options))
}

export async function putApiRgwMultisiteSyncPolicyGroup(
  args: InferRequestType<(typeof client.api.rgw.multisite)['sync-policy-group']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.multisite['sync-policy-group'].$put(args, options))
}

export async function postApiRgwMultisiteSyncPolicyGroup(
  args: InferRequestType<(typeof client.api.rgw.multisite)['sync-policy-group']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.multisite['sync-policy-group'].$post(args, options))
}

export async function getApiRgwMultisiteSyncPolicyGroupGroupId(
  args: InferRequestType<
    (typeof client.api.rgw.multisite)['sync-policy-group'][':group_id']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.rgw.multisite['sync-policy-group'][':group_id'].$get(args, options),
  )
}

export async function deleteApiRgwMultisiteSyncPolicyGroupGroupId(
  args: InferRequestType<
    (typeof client.api.rgw.multisite)['sync-policy-group'][':group_id']['$delete']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.rgw.multisite['sync-policy-group'][':group_id'].$delete(args, options),
  )
}

export async function getApiRgwMultisiteSyncStatus(
  args: InferRequestType<typeof client.api.rgw.multisite.sync_status.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.multisite.sync_status.$get(args, options))
}

export async function getApiRgwRealm(
  args: InferRequestType<typeof client.api.rgw.realm.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.realm.$get(args, options))
}

export async function postApiRgwRealm(
  args: InferRequestType<typeof client.api.rgw.realm.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.realm.$post(args, options))
}

export async function getApiRgwRealmGetAllRealmsInfo(options?: ClientRequestOptions) {
  return await parseResponse(client.api.rgw.realm.get_all_realms_info.$get(undefined, options))
}

export async function getApiRgwRealmGetRealmTokens(options?: ClientRequestOptions) {
  return await parseResponse(client.api.rgw.realm.get_realm_tokens.$get(undefined, options))
}

export async function postApiRgwRealmImportRealmToken(
  args: InferRequestType<typeof client.api.rgw.realm.import_realm_token.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.realm.import_realm_token.$post(args, options))
}

export async function getApiRgwRealmRealmName(
  args: InferRequestType<(typeof client.api.rgw.realm)[':realm_name']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.realm[':realm_name'].$get(args, options))
}

export async function putApiRgwRealmRealmName(
  args: InferRequestType<(typeof client.api.rgw.realm)[':realm_name']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.realm[':realm_name'].$put(args, options))
}

export async function deleteApiRgwRealmRealmName(
  args: InferRequestType<(typeof client.api.rgw.realm)[':realm_name']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.realm[':realm_name'].$delete(args, options))
}

export async function getApiRgwSite(
  args: InferRequestType<typeof client.api.rgw.site.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.site.$get(args, options))
}

export async function getApiRgwTopic(options?: ClientRequestOptions) {
  return await parseResponse(client.api.rgw.topic.$get(undefined, options))
}

export async function postApiRgwTopic(
  args: InferRequestType<typeof client.api.rgw.topic.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.topic.$post(args, options))
}

export async function getApiRgwTopicKey(
  args: InferRequestType<(typeof client.api.rgw.topic)[':key']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.topic[':key'].$get(args, options))
}

export async function deleteApiRgwTopicKey(
  args: InferRequestType<(typeof client.api.rgw.topic)[':key']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.topic[':key'].$delete(args, options))
}

export async function getApiRgwUser(
  args: InferRequestType<typeof client.api.rgw.user.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.user.$get(args, options))
}

export async function postApiRgwUser(
  args: InferRequestType<typeof client.api.rgw.user.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.user.$post(args, options))
}

export async function getApiRgwUserGetEmails(
  args: InferRequestType<typeof client.api.rgw.user.get_emails.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.user.get_emails.$get(args, options))
}

export async function getApiRgwUserRatelimit(
  args: InferRequestType<typeof client.api.rgw.user.ratelimit.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.user.ratelimit.$get(args, options))
}

export async function getApiRgwUserUid(
  args: InferRequestType<(typeof client.api.rgw.user)[':uid']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.user[':uid'].$get(args, options))
}

export async function putApiRgwUserUid(
  args: InferRequestType<(typeof client.api.rgw.user)[':uid']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.user[':uid'].$put(args, options))
}

export async function deleteApiRgwUserUid(
  args: InferRequestType<(typeof client.api.rgw.user)[':uid']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.user[':uid'].$delete(args, options))
}

export async function postApiRgwUserUidCapability(
  args: InferRequestType<(typeof client.api.rgw.user)[':uid']['capability']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.user[':uid'].capability.$post(args, options))
}

export async function deleteApiRgwUserUidCapability(
  args: InferRequestType<(typeof client.api.rgw.user)[':uid']['capability']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.user[':uid'].capability.$delete(args, options))
}

export async function postApiRgwUserUidKey(
  args: InferRequestType<(typeof client.api.rgw.user)[':uid']['key']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.user[':uid'].key.$post(args, options))
}

export async function deleteApiRgwUserUidKey(
  args: InferRequestType<(typeof client.api.rgw.user)[':uid']['key']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.user[':uid'].key.$delete(args, options))
}

export async function getApiRgwUserUidQuota(
  args: InferRequestType<(typeof client.api.rgw.user)[':uid']['quota']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.user[':uid'].quota.$get(args, options))
}

export async function putApiRgwUserUidQuota(
  args: InferRequestType<(typeof client.api.rgw.user)[':uid']['quota']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.user[':uid'].quota.$put(args, options))
}

export async function getApiRgwUserUidRatelimit(
  args: InferRequestType<(typeof client.api.rgw.user)[':uid']['ratelimit']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.user[':uid'].ratelimit.$get(args, options))
}

export async function putApiRgwUserUidRatelimit(
  args: InferRequestType<(typeof client.api.rgw.user)[':uid']['ratelimit']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.user[':uid'].ratelimit.$put(args, options))
}

export async function postApiRgwUserUidSubuser(
  args: InferRequestType<(typeof client.api.rgw.user)[':uid']['subuser']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.user[':uid'].subuser.$post(args, options))
}

export async function deleteApiRgwUserUidSubuserSubuser(
  args: InferRequestType<(typeof client.api.rgw.user)[':uid']['subuser'][':subuser']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.user[':uid'].subuser[':subuser'].$delete(args, options))
}

export async function getApiRgwZone(options?: ClientRequestOptions) {
  return await parseResponse(client.api.rgw.zone.$get(undefined, options))
}

export async function postApiRgwZone(
  args: InferRequestType<typeof client.api.rgw.zone.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.zone.$post(args, options))
}

export async function putApiRgwZoneCreateSystemUser(
  args: InferRequestType<typeof client.api.rgw.zone.create_system_user.$put>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.zone.create_system_user.$put(args, options))
}

export async function getApiRgwZoneGetAllZonesInfo(options?: ClientRequestOptions) {
  return await parseResponse(client.api.rgw.zone.get_all_zones_info.$get(undefined, options))
}

export async function getApiRgwZoneGetPoolNames(options?: ClientRequestOptions) {
  return await parseResponse(client.api.rgw.zone.get_pool_names.$get(undefined, options))
}

export async function getApiRgwZoneGetUserList(
  args: InferRequestType<typeof client.api.rgw.zone.get_user_list.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.zone.get_user_list.$get(args, options))
}

export async function putApiRgwZoneStorageClass(
  args: InferRequestType<(typeof client.api.rgw.zone)['storage-class']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.zone['storage-class'].$put(args, options))
}

export async function postApiRgwZoneStorageClass(
  args: InferRequestType<(typeof client.api.rgw.zone)['storage-class']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.zone['storage-class'].$post(args, options))
}

export async function getApiRgwZoneZoneName(
  args: InferRequestType<(typeof client.api.rgw.zone)[':zone_name']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.zone[':zone_name'].$get(args, options))
}

export async function putApiRgwZoneZoneName(
  args: InferRequestType<(typeof client.api.rgw.zone)[':zone_name']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.zone[':zone_name'].$put(args, options))
}

export async function deleteApiRgwZoneZoneName(
  args: InferRequestType<(typeof client.api.rgw.zone)[':zone_name']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.zone[':zone_name'].$delete(args, options))
}

export async function getApiRgwZonegroup(options?: ClientRequestOptions) {
  return await parseResponse(client.api.rgw.zonegroup.$get(undefined, options))
}

export async function postApiRgwZonegroup(
  args: InferRequestType<typeof client.api.rgw.zonegroup.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.zonegroup.$post(args, options))
}

export async function getApiRgwZonegroupGetAllZonegroupsInfo(options?: ClientRequestOptions) {
  return await parseResponse(
    client.api.rgw.zonegroup.get_all_zonegroups_info.$get(undefined, options),
  )
}

export async function getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementId(
  args: InferRequestType<
    (typeof client.api.rgw.zonegroup.get_placement_target_by_placement_id)[':placement_id']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.rgw.zonegroup.get_placement_target_by_placement_id[':placement_id'].$get(
      args,
      options,
    ),
  )
}

export async function putApiRgwZonegroupStorageClass(
  args: InferRequestType<(typeof client.api.rgw.zonegroup)['storage-class']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.zonegroup['storage-class'].$put(args, options))
}

export async function postApiRgwZonegroupStorageClass(
  args: InferRequestType<(typeof client.api.rgw.zonegroup)['storage-class']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.zonegroup['storage-class'].$post(args, options))
}

export async function deleteApiRgwZonegroupStorageClassPlacementIdStorageClass(
  args: InferRequestType<
    (typeof client.api.rgw.zonegroup)['storage-class'][':placement_id'][':storage_class']['$delete']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.rgw.zonegroup['storage-class'][':placement_id'][':storage_class'].$delete(
      args,
      options,
    ),
  )
}

export async function getApiRgwZonegroupZonegroupName(
  args: InferRequestType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.zonegroup[':zonegroup_name'].$get(args, options))
}

export async function putApiRgwZonegroupZonegroupName(
  args: InferRequestType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.zonegroup[':zonegroup_name'].$put(args, options))
}

export async function deleteApiRgwZonegroupZonegroupName(
  args: InferRequestType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.rgw.zonegroup[':zonegroup_name'].$delete(args, options))
}

export async function getApiRole(options?: ClientRequestOptions) {
  return await parseResponse(client.api.role.$get(undefined, options))
}

export async function postApiRole(
  args: InferRequestType<typeof client.api.role.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.role.$post(args, options))
}

export async function getApiRoleName(
  args: InferRequestType<(typeof client.api.role)[':name']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.role[':name'].$get(args, options))
}

export async function putApiRoleName(
  args: InferRequestType<(typeof client.api.role)[':name']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.role[':name'].$put(args, options))
}

export async function deleteApiRoleName(
  args: InferRequestType<(typeof client.api.role)[':name']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.role[':name'].$delete(args, options))
}

export async function postApiRoleNameClone(
  args: InferRequestType<(typeof client.api.role)[':name']['clone']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.role[':name'].clone.$post(args, options))
}

export async function getApiService(
  args: InferRequestType<typeof client.api.service.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.service.$get(args, options))
}

export async function postApiService(
  args: InferRequestType<typeof client.api.service.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.service.$post(args, options))
}

export async function getApiServiceCertificate(
  args: InferRequestType<typeof client.api.service.certificate.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.service.certificate.$get(args, options))
}

export async function getApiServiceCertificateRootCa(options?: ClientRequestOptions) {
  return await parseResponse(client.api.service.certificate['root-ca'].$get(undefined, options))
}

export async function getApiServiceCertificateServiceName(
  args: InferRequestType<(typeof client.api.service.certificate)[':service_name']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.service.certificate[':service_name'].$get(args, options))
}

export async function getApiServiceKnownTypes(options?: ClientRequestOptions) {
  return await parseResponse(client.api.service.known_types.$get(undefined, options))
}

export async function getApiServiceServiceName(
  args: InferRequestType<(typeof client.api.service)[':service_name']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.service[':service_name'].$get(args, options))
}

export async function putApiServiceServiceName(
  args: InferRequestType<(typeof client.api.service)[':service_name']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.service[':service_name'].$put(args, options))
}

export async function deleteApiServiceServiceName(
  args: InferRequestType<(typeof client.api.service)[':service_name']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.service[':service_name'].$delete(args, options))
}

export async function getApiServiceServiceNameDaemons(
  args: InferRequestType<(typeof client.api.service)[':service_name']['daemons']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.service[':service_name'].daemons.$get(args, options))
}

export async function getApiSettings(
  args: InferRequestType<typeof client.api.settings.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.settings.$get(args, options))
}

export async function putApiSettings(options?: ClientRequestOptions) {
  return await parseResponse(client.api.settings.$put(undefined, options))
}

export async function getApiSettingsName(
  args: InferRequestType<(typeof client.api.settings)[':name']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.settings[':name'].$get(args, options))
}

export async function putApiSettingsName(
  args: InferRequestType<(typeof client.api.settings)[':name']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.settings[':name'].$put(args, options))
}

export async function deleteApiSettingsName(
  args: InferRequestType<(typeof client.api.settings)[':name']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.settings[':name'].$delete(args, options))
}

export async function getApiSmbCluster(options?: ClientRequestOptions) {
  return await parseResponse(client.api.smb.cluster.$get(undefined, options))
}

export async function postApiSmbCluster(
  args: InferRequestType<typeof client.api.smb.cluster.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.smb.cluster.$post(args, options))
}

export async function getApiSmbClusterClusterId(
  args: InferRequestType<(typeof client.api.smb.cluster)[':cluster_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.smb.cluster[':cluster_id'].$get(args, options))
}

export async function deleteApiSmbClusterClusterId(
  args: InferRequestType<(typeof client.api.smb.cluster)[':cluster_id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.smb.cluster[':cluster_id'].$delete(args, options))
}

export async function getApiSmbJoinauth(options?: ClientRequestOptions) {
  return await parseResponse(client.api.smb.joinauth.$get(undefined, options))
}

export async function postApiSmbJoinauth(
  args: InferRequestType<typeof client.api.smb.joinauth.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.smb.joinauth.$post(args, options))
}

export async function getApiSmbJoinauthAuthId(
  args: InferRequestType<(typeof client.api.smb.joinauth)[':auth_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.smb.joinauth[':auth_id'].$get(args, options))
}

export async function deleteApiSmbJoinauthAuthId(
  args: InferRequestType<(typeof client.api.smb.joinauth)[':auth_id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.smb.joinauth[':auth_id'].$delete(args, options))
}

export async function getApiSmbShare(
  args: InferRequestType<typeof client.api.smb.share.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.smb.share.$get(args, options))
}

export async function postApiSmbShare(
  args: InferRequestType<typeof client.api.smb.share.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.smb.share.$post(args, options))
}

export async function putApiSmbShareQos(
  args: InferRequestType<typeof client.api.smb.share.qos.$put>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.smb.share.qos.$put(args, options))
}

export async function getApiSmbShareClusterIdShareId(
  args: InferRequestType<(typeof client.api.smb.share)[':cluster_id'][':share_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.smb.share[':cluster_id'][':share_id'].$get(args, options))
}

export async function deleteApiSmbShareClusterIdShareId(
  args: InferRequestType<(typeof client.api.smb.share)[':cluster_id'][':share_id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.smb.share[':cluster_id'][':share_id'].$delete(args, options),
  )
}

export async function getApiSmbUsersgroups(options?: ClientRequestOptions) {
  return await parseResponse(client.api.smb.usersgroups.$get(undefined, options))
}

export async function postApiSmbUsersgroups(
  args: InferRequestType<typeof client.api.smb.usersgroups.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.smb.usersgroups.$post(args, options))
}

export async function getApiSmbUsersgroupsUsersGroupsId(
  args: InferRequestType<(typeof client.api.smb.usersgroups)[':users_groups_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.smb.usersgroups[':users_groups_id'].$get(args, options))
}

export async function deleteApiSmbUsersgroupsUsersGroupsId(
  args: InferRequestType<(typeof client.api.smb.usersgroups)[':users_groups_id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.smb.usersgroups[':users_groups_id'].$delete(args, options))
}

export async function getApiSummary(options?: ClientRequestOptions) {
  return await parseResponse(client.api.summary.$get(undefined, options))
}

export async function getApiTask(
  args: InferRequestType<typeof client.api.task.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.task.$get(args, options))
}

export async function putApiTelemetry(
  args: InferRequestType<typeof client.api.telemetry.$put>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.telemetry.$put(args, options))
}

export async function getApiTelemetryReport(
  args: InferRequestType<typeof client.api.telemetry.report.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.telemetry.report.$get(args, options))
}

export async function getApiUser(options?: ClientRequestOptions) {
  return await parseResponse(client.api.user.$get(undefined, options))
}

export async function postApiUser(
  args: InferRequestType<typeof client.api.user.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.user.$post(args, options))
}

export async function postApiUserValidatePassword(
  args: InferRequestType<typeof client.api.user.validate_password.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.user.validate_password.$post(args, options))
}

export async function getApiUserUsername(
  args: InferRequestType<(typeof client.api.user)[':username']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.user[':username'].$get(args, options))
}

export async function putApiUserUsername(
  args: InferRequestType<(typeof client.api.user)[':username']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.user[':username'].$put(args, options))
}

export async function deleteApiUserUsername(
  args: InferRequestType<(typeof client.api.user)[':username']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.user[':username'].$delete(args, options))
}

export async function postApiUserUsernameChangePassword(
  args: InferRequestType<(typeof client.api.user)[':username']['change_password']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.user[':username'].change_password.$post(args, options))
}
