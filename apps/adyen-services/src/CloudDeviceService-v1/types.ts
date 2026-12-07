type ConnectedDevicesResponse = { uniqueDeviceIds: string[] }
type InvalidField = { message: string; name: string; value: string }
type DefaultErrorResponseEntity = {
  detail?: string
  errorCode?: string
  instance?: string
  invalidFields?: InvalidField[]
  requestId?: string
  status?: number
  title?: string
  type?: string
}
type DeviceStatus = 'ONLINE' | 'OFFLINE'
type DeviceStatusResponse = { deviceId?: string; lastSeenOnlineAt?: string; status?: DeviceStatus }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/merchants/:merchantAccount/connectedDevices': {
      $get:
        | {
            input: { param: { merchantAccount: string } } & { query: { store?: string } }
            output: ConnectedDevicesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { merchantAccount: string } } & { query: { store?: string } }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { merchantAccount: string } } & { query: { store?: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { merchantAccount: string } } & { query: { store?: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/merchants/:merchantAccount/devices/:deviceId/async': {
      $post:
        | {
            input: { param: { merchantAccount: string; deviceId: string } } & { json: string }
            output: string
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { merchantAccount: string; deviceId: string } } & { json: string }
            output: {}
            outputFormat: string
            status: 308
          }
    }
  } & {
    '/merchants/:merchantAccount/devices/:deviceId/status': {
      $get:
        | {
            input: { param: { merchantAccount: string; deviceId: string } }
            output: DeviceStatusResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { merchantAccount: string; deviceId: string } }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { merchantAccount: string; deviceId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { merchantAccount: string; deviceId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/merchants/:merchantAccount/devices/:deviceId/sync': {
      $post:
        | {
            input: { param: { merchantAccount: string; deviceId: string } } & { json: string }
            output: string
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { merchantAccount: string; deviceId: string } } & { json: string }
            output: {}
            outputFormat: string
            status: 308
          }
    }
  },
  '/'
>
export default routes
