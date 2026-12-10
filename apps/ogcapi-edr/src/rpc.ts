import type { InferRequestType, ClientRequestOptions } from 'hono/client'
import { parseResponse } from 'hono/client'
import { client } from './client'

export async function get(
  args: InferRequestType<typeof client.index.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.index.$get(args, options))
}

export async function getConformance(
  args: InferRequestType<typeof client.conformance.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.conformance.$get(args, options))
}

export async function getCollections(
  args: InferRequestType<typeof client.collections.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.collections.$get(args, options))
}

export async function getCollectionsCollectionId(
  args: InferRequestType<(typeof client.collections)[':collectionId']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.collections[':collectionId'].$get(args, options))
}

export async function getCollectionsCollectionIdPosition(
  args: InferRequestType<(typeof client.collections)[':collectionId']['position']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.collections[':collectionId'].position.$get(args, options))
}

export async function postCollectionsCollectionIdPosition(
  args: InferRequestType<(typeof client.collections)[':collectionId']['position']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.collections[':collectionId'].position.$post(args, options))
}

export async function getCollectionsCollectionIdRadius(
  args: InferRequestType<(typeof client.collections)[':collectionId']['radius']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.collections[':collectionId'].radius.$get(args, options))
}

export async function postCollectionsCollectionIdRadius(
  args: InferRequestType<(typeof client.collections)[':collectionId']['radius']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.collections[':collectionId'].radius.$post(args, options))
}

export async function getCollectionsCollectionIdArea(
  args: InferRequestType<(typeof client.collections)[':collectionId']['area']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.collections[':collectionId'].area.$get(args, options))
}

export async function postCollectionsCollectionIdArea(
  args: InferRequestType<(typeof client.collections)[':collectionId']['area']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.collections[':collectionId'].area.$post(args, options))
}

export async function getCollectionsCollectionIdCube(
  args: InferRequestType<(typeof client.collections)[':collectionId']['cube']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.collections[':collectionId'].cube.$get(args, options))
}

export async function postCollectionsCollectionIdCube(
  args: InferRequestType<(typeof client.collections)[':collectionId']['cube']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.collections[':collectionId'].cube.$post(args, options))
}

export async function getCollectionsCollectionIdTrajectory(
  args: InferRequestType<(typeof client.collections)[':collectionId']['trajectory']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.collections[':collectionId'].trajectory.$get(args, options))
}

export async function postCollectionsCollectionIdTrajectory(
  args: InferRequestType<(typeof client.collections)[':collectionId']['trajectory']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.collections[':collectionId'].trajectory.$post(args, options))
}

export async function getCollectionsCollectionIdCorridor(
  args: InferRequestType<(typeof client.collections)[':collectionId']['corridor']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.collections[':collectionId'].corridor.$get(args, options))
}

export async function postCollectionsCollectionIdCorridor(
  args: InferRequestType<(typeof client.collections)[':collectionId']['corridor']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.collections[':collectionId'].corridor.$post(args, options))
}

export async function getCollectionsCollectionIdItems(
  args: InferRequestType<(typeof client.collections)[':collectionId']['items']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.collections[':collectionId'].items.$get(args, options))
}

export async function postCollectionsCollectionIdItems(
  args: InferRequestType<(typeof client.collections)[':collectionId']['items']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.collections[':collectionId'].items.$post(args, options))
}

export async function getCollectionsCollectionIdItemsItemId(
  args: InferRequestType<(typeof client.collections)[':collectionId']['items'][':itemId']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.collections[':collectionId'].items[':itemId'].$get(args, options),
  )
}

export async function postCollectionsCollectionIdItemsItemId(
  args: InferRequestType<(typeof client.collections)[':collectionId']['items'][':itemId']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.collections[':collectionId'].items[':itemId'].$post(args, options),
  )
}

export async function getCollectionsCollectionIdInstances(
  args: InferRequestType<(typeof client.collections)[':collectionId']['instances']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.collections[':collectionId'].instances.$get(args, options))
}

export async function getCollectionsCollectionIdInstancesInstanceIdPosition(
  args: InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['position']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.collections[':collectionId'].instances[':instanceId'].position.$get(args, options),
  )
}

export async function postCollectionsCollectionIdInstancesInstanceIdPosition(
  args: InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['position']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.collections[':collectionId'].instances[':instanceId'].position.$post(args, options),
  )
}

export async function getCollectionsCollectionIdInstancesInstanceIdRadius(
  args: InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['radius']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.collections[':collectionId'].instances[':instanceId'].radius.$get(args, options),
  )
}

export async function postCollectionsCollectionIdInstancesInstanceIdRadius(
  args: InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['radius']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.collections[':collectionId'].instances[':instanceId'].radius.$post(args, options),
  )
}

export async function getCollectionsCollectionIdInstancesInstanceIdArea(
  args: InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['area']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.collections[':collectionId'].instances[':instanceId'].area.$get(args, options),
  )
}

export async function postCollectionsCollectionIdInstancesInstanceIdArea(
  args: InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['area']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.collections[':collectionId'].instances[':instanceId'].area.$post(args, options),
  )
}

export async function getCollectionsCollectionIdInstancesInstanceIdCube(
  args: InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['cube']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.collections[':collectionId'].instances[':instanceId'].cube.$get(args, options),
  )
}

export async function postCollectionsCollectionIdInstancesInstanceIdCube(
  args: InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['cube']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.collections[':collectionId'].instances[':instanceId'].cube.$post(args, options),
  )
}

export async function getCollectionsCollectionIdInstancesInstanceIdTrajectory(
  args: InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['trajectory']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.collections[':collectionId'].instances[':instanceId'].trajectory.$get(args, options),
  )
}

export async function postCollectionsCollectionIdInstancesInstanceIdTrajectory(
  args: InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['trajectory']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.collections[':collectionId'].instances[':instanceId'].trajectory.$post(args, options),
  )
}

export async function getCollectionsCollectionIdInstancesInstanceIdCorridor(
  args: InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['corridor']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.collections[':collectionId'].instances[':instanceId'].corridor.$get(args, options),
  )
}

export async function postCollectionsCollectionIdInstancesInstanceIdCorridor(
  args: InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['corridor']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.collections[':collectionId'].instances[':instanceId'].corridor.$post(args, options),
  )
}

export async function getCollectionsCollectionIdLocations(
  args: InferRequestType<(typeof client.collections)[':collectionId']['locations']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.collections[':collectionId'].locations.$get(args, options))
}

export async function postCollectionsCollectionIdLocations(
  args: InferRequestType<(typeof client.collections)[':collectionId']['locations']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.collections[':collectionId'].locations.$post(args, options))
}

export async function getCollectionsCollectionIdLocationsLocationId(
  args: InferRequestType<
    (typeof client.collections)[':collectionId']['locations'][':locationId']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.collections[':collectionId'].locations[':locationId'].$get(args, options),
  )
}

export async function postCollectionsCollectionIdLocationsLocationId(
  args: InferRequestType<
    (typeof client.collections)[':collectionId']['locations'][':locationId']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.collections[':collectionId'].locations[':locationId'].$post(args, options),
  )
}

export async function getCollectionsCollectionIdInstancesInstanceIdLocations(
  args: InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['locations']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.collections[':collectionId'].instances[':instanceId'].locations.$get(args, options),
  )
}

export async function postCollectionsCollectionIdInstancesInstanceIdLocations(
  args: InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['locations']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.collections[':collectionId'].instances[':instanceId'].locations.$post(args, options),
  )
}

export async function getCollectionsCollectionIdInstancesInstanceIdLocationsLocationId(
  args: InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['locations'][':locationId']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.collections[':collectionId'].instances[':instanceId'].locations[':locationId'].$get(
      args,
      options,
    ),
  )
}

export async function postCollectionsCollectionIdInstancesInstanceIdLocationsLocationId(
  args: InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['locations'][':locationId']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.collections[':collectionId'].instances[':instanceId'].locations[':locationId'].$post(
      args,
      options,
    ),
  )
}
