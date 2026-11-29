import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { createTestHarness, unstable_readConfig } from 'wrangler';

const root = fileURLToPath(new URL('./', import.meta.url));
const siteDir = new URL('../../dist/server/', import.meta.url);
const gatewayFile = new URL(
  '../../../everywhere-ai-gateway/wrangler.jsonc',
  import.meta.url
);

test('the built site serves its Markdown asset and the real Gateway pricing catalog', async (t) => {
  const site = JSON.parse(
    await readFile(new URL('wrangler.json', siteDir), 'utf8')
  );
  const gateway = unstable_readConfig({
    config: fileURLToPath(gatewayFile),
    env: 'production',
  });
  // Keep the built site's actual RPC target and the Gateway's own published name.
  // Inline configs resolve from the test directory, away from developer .dev.vars.
  const server = createTestHarness({
    root,
    workers: [
      {
        config: {
          name: site.name,
          main: fileURLToPath(new URL(site.main, siteDir)),
          compatibility_date: site.compatibility_date,
          compatibility_flags: site.compatibility_flags,
          no_bundle: site.no_bundle,
          rules: site.rules,
          services: site.services,
          assets: {
            ...site.assets,
            directory: fileURLToPath(new URL(site.assets.directory, siteDir)),
          },
        },
      },
      {
        config: {
          name: gateway.name,
          main: gateway.main,
          define: gateway.define,
          compatibility_date: gateway.compatibility_date,
          compatibility_flags: gateway.compatibility_flags,
          durable_objects: gateway.durable_objects,
          migrations: gateway.migrations,
        },
      },
    ],
  });
  try {
    await server.listen();
    t.mock.method(globalThis, 'fetch', () => {
      throw new Error(
        'Unexpected outbound request from the website or Gateway'
      );
    });
    const response = await server.fetch('/api/models');
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('Cache-Control'), 'public, max-age=600');
    const { models } = await response.json();
    const luna = models.find(
      (row) => row.company === 'OpenAI' && row.model === 'GPT-6 Luna'
    );
    assert.ok(
      luna,
      'the published Gateway catalog must reach the website over RPC'
    );
    assert.equal(luna.minimumTier, 'free');
    assert.deepEqual(luna.pricing[0], {
      threshold: 0,
      pricing: { input: 10, output: 50, cacheRead: 1, cacheWrite: 12.5 },
    });

    const markdown = await server.fetch('/en/docs.md');
    assert.equal(markdown.status, 200);
    assert.match(markdown.headers.get('Content-Type') ?? '', /^text\/markdown/);
    assert.equal(
      await markdown.text(),
      await readFile(new URL('../client/en/docs.md', siteDir), 'utf8')
    );
  } finally {
    await server.close();
  }
});
