import { defineConfig } from 'hono-takibi'

export default defineConfig({
  // Forem API V1, official OpenAPI spec:
  // https://github.com/forem/forem/blob/7ce788240491ba7fbb56fc8597fb99586a1911bf/swagger/v1/api_v1.json
  input: 'https://raw.githubusercontent.com/forem/forem/main/swagger/v1/api_v1.json',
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
    baseUrl: 'https://dev.to',
  },
})
