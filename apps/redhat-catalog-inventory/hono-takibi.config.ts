import { defineConfig } from 'hono-takibi'

export default defineConfig({
  // Catalog Inventory, official OpenAPI spec:
  // https://github.com/RedHatInsights/catalog_inventory-api/blob/407146382faa4405c5221dc38b926b04a0bfaf77/public/doc/openapi-3-v1.0.json
  input: 'https://raw.githubusercontent.com/RedHatInsights/catalog_inventory-api/main/public/doc/openapi-3-v1.0.json',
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
    baseUrl: 'https://cloud.redhat.com/api/catalog-inventory/v1.0',
  },
})
