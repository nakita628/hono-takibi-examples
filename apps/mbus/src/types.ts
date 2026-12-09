type TextError = string
type Hat = {
  product?: string
  productId?: string
  productVer?: string
  uuid?: string
  vendor?: string
}
type Device = string
type Slaves = string
type Address = string
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/mbus/api': {
      $get:
        | { input: {}; output: {}; outputFormat: string; status: 200 }
        | { input: {}; output: TextError; outputFormat: 'text'; status: 404 }
    }
  } & {
    '/mbus/hat': {
      $get:
        | { input: {}; output: Hat; outputFormat: 'json'; status: 200 }
        | { input: {}; output: TextError; outputFormat: 'text'; status: 404 }
    }
  } & {
    '/mbus/hat/on': {
      $post:
        | { input: {}; output: {}; outputFormat: string; status: 200 }
        | { input: {}; output: TextError; outputFormat: 'text'; status: 404 }
    }
  } & {
    '/mbus/hat/off': {
      $post:
        | { input: {}; output: {}; outputFormat: string; status: 200 }
        | { input: {}; output: TextError; outputFormat: 'text'; status: 404 }
    }
  } & {
    '/mbus/scan/:device/:baudrate': {
      $post:
        | {
            input: { param: { device: Device; baudrate: unknown } }
            output: Slaves
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { device: Device; baudrate: unknown } }
            output: TextError
            outputFormat: 'text'
            status: 400
          }
        | {
            input: { param: { device: Device; baudrate: unknown } }
            output: TextError
            outputFormat: 'text'
            status: 404
          }
    }
  } & {
    '/mbus/get/:device/:baudrate/:address': {
      $post:
        | {
            input: { param: { device: Device; baudrate: unknown; address: Address } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { device: Device; baudrate: unknown; address: Address } }
            output: TextError
            outputFormat: 'text'
            status: 400
          }
        | {
            input: { param: { device: Device; baudrate: unknown; address: Address } }
            output: TextError
            outputFormat: 'text'
            status: 404
          }
    }
  } & {
    '/mbus/getMulti/:device/:baudrate/:address/:maxframes': {
      $post:
        | {
            input: {
              param: { device: Device; baudrate: unknown; address: Address; maxframes: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: { device: Device; baudrate: unknown; address: Address; maxframes: unknown }
            }
            output: TextError
            outputFormat: 'text'
            status: 400
          }
        | {
            input: {
              param: { device: Device; baudrate: unknown; address: Address; maxframes: unknown }
            }
            output: TextError
            outputFormat: 'text'
            status: 404
          }
    }
  },
  '/'
>
export default routes
