import { defineConfig } from 'hono-takibi'

export default defineConfig({
  // Apicurio Registry API [v2], official OpenAPI spec:
  // https://github.com/Apicurio/apicurio-registry/blob/ba838529f7dc6543c4422bb3f30dca1c79ec011b/app/src/main/resources-unfiltered/META-INF/resources/api-specifications/registry/v2/openapi.json
  input: 'https://raw.githubusercontent.com/Apicurio/apicurio-registry/main/app/src/main/resources-unfiltered/META-INF/resources/api-specifications/registry/v2/openapi.json',
  output: './src/routes.ts',
  template: { routeHandler: true },
  type: { output: './src/types.ts' },
  // No client, rpc, or hooks: paths["x-codegen-contextRoot"] is a string, and
  // isOpenAPIPaths rejects the document ("Invalid OpenAPI paths"), so the run
  // aborts (nakita628/hono-takibi#698).
  docs: {
    output: './src/api.md',
    curl: true,
    baseUrl: 'http://localhost:8080',
  },
})
