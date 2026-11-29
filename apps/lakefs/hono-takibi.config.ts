import { defineConfig } from 'hono-takibi'

export default defineConfig({
  // lakeFS API, official OpenAPI spec:
  // https://github.com/treeverse/lakeFS/blob/817bbeb0e9a93e524a67d4f949b7bef3336a3f2c/api/swagger.yml
  input: 'https://raw.githubusercontent.com/treeverse/lakeFS/master/api/swagger.yml',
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
    baseUrl: 'http://localhost:8000/api/v1',
  },
})
