import { defineConfig } from 'hono-takibi'

export default defineConfig({
  // SFTPGo, official OpenAPI spec:
  // https://github.com/drakkan/sftpgo/blob/b1d9a566d2a1c68769fb8468ad5a041dc0244f39/openapi/openapi.yaml
  input: 'https://raw.githubusercontent.com/drakkan/sftpgo/main/openapi/openapi.yaml',
  output: './src/routes.ts',
  template: { routeHandler: true },
  type: { output: './src/types.ts' },
  client: { output: './src/client.ts', baseUrl: '/' },
  rpc: { output: './src/rpc.ts', parseResponse: true },
  swr: { output: './src/hooks/swr.ts' },
  'tanstack-query': { output: './src/hooks/tanstack-query.ts' },
  'preact-query': { output: './src/hooks/preact-query.ts' },
  'solid-query': { output: './src/hooks/solid-query.ts' },
  'vue-query': { output: './src/hooks/vue-query.ts' },
  'svelte-query': { output: './src/hooks/svelte-query.ts' },
  'angular-query': { output: './src/hooks/angular-query.ts' },
  docs: {
    output: './src/api.md',
    curl: true,
    baseUrl: 'http://localhost:8080/api/v2',
  },
})
