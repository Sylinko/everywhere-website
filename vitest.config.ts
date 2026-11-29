import { cloudflareTest } from '@cloudflare/vitest-plugin';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [
    cloudflareTest({
      wrangler: { configPath: './wrangler.jsonc', environment: 'dev' },
      miniflare: {
        outboundService() {
          throw new Error('Worker tests must use local service bindings');
        },
        workers: [
          {
            name: 'everywhere-ai-gateway',
            modules: true,
            scriptPath: './test/workers/gateway.mjs',
          },
        ],
      },
    }),
  ],
  test: { include: ['test/workers/*.spec.ts'] },
});
