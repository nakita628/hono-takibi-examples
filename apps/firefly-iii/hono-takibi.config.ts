import { defineConfig } from 'hono-takibi'

export default defineConfig({
  // Firefly III API v6.7.8, official OpenAPI spec:
  // https://github.com/firefly-iii/api-docs/blob/599501f4eb55b4078f4670d27bd9eebd370b8f31/dist/firefly-iii-v6.7.8-v1.yaml
  input: 'https://raw.githubusercontent.com/firefly-iii/api-docs/v6.7.8/dist/firefly-iii-v6.7.8-v1.yaml',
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
    baseUrl: 'https://demo.firefly-iii.org/api',
  },
})
