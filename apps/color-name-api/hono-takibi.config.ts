import { defineConfig } from 'hono-takibi'

export default defineConfig({
  // Color Name API, official OpenAPI spec:
  // https://github.com/meodai/color-name-api/blob/79e740540421701c611c72047efe8aac79c6828f/color-names-v1-OpenAPI.yml
  input: 'https://raw.githubusercontent.com/meodai/color-name-api/main/color-names-v1-OpenAPI.yml',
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
    baseUrl: 'https://api.color.pizza/',
  },
})
