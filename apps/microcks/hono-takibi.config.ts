import { defineConfig } from 'hono-takibi'

export default defineConfig({
  // Microcks API v1.7, official OpenAPI spec:
  // https://github.com/microcks/microcks/blob/055ab5e3980343a4c56bee0abfe76121765f8b95/api/microcks-openapi-v1.7.yaml
  input: 'https://raw.githubusercontent.com/microcks/microcks/master/api/microcks-openapi-v1.7.yaml',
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
    baseUrl: 'http://microcks.example.com/api',
  },
})
