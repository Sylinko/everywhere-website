import { spawnSync } from 'node:child_process';
import { pageSchema, metaSchema } from 'fumadocs-core/source/schema';
import { defineConfig, defineDocs } from 'fumadocs-mdx/config';
import lastModified from 'fumadocs-mdx/plugins/last-modified';
import { llmMarkdownOptions, remarkLLMUrls } from './lib/llm-markdown';

const documentSchema = pageSchema.extend({
  seoDescription: pageSchema.shape.description,
});

export const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    schema: documentSchema,
    postprocess: {
      includeProcessedMarkdown: llmMarkdownOptions,
    },
  },
  meta: {
    schema: metaSchema,
  },
});

export const policies = defineDocs({
  dir: 'content/policies',
  docs: {
    schema: documentSchema,
    postprocess: {
      includeProcessedMarkdown: llmMarkdownOptions,
    },
  },
  meta: {
    schema: metaSchema,
  },
});

// At a shallow boundary Git lists older files as if they all changed together.
const history = spawnSync('git', ['rev-parse', '--is-shallow-repository'], {
  encoding: 'utf8',
});
export default defineConfig({
  plugins: [
    lastModified({
      versionControl:
        history.status === 0 && history.stdout.trim() === 'false'
          ? 'git'
          : async () => undefined,
    }),
  ],
  mdxOptions: {
    remarkImageOptions: { useImport: false, external: false },
    remarkPlugins: [remarkLLMUrls],
  },
});
