import { defineConfig } from 'hono-takibi'

export default defineConfig({
  // M-Bus HTTPD API, official OpenAPI spec:
  // https://github.com/packom/mbus-api/blob/cdcfc1c3c2eafb01e86428684fe0bea1285be58d/api/openapi.yaml
  input: 'https://raw.githubusercontent.com/packom/mbus-api/master/api/openapi.yaml',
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
    baseUrl: 'http://localhost',
  },
})
