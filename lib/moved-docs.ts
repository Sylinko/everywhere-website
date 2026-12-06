// Former public document URLs. Unknown paths still return 404.
const presetMode = '/docs/models#preset-mode';
const pages = new Map<string, string>([
  ['/docs/community', '/docs/community/contributor'],
  ['/docs/quick-start', '/docs#get-started'],
  ['/docs/model-provider', '/docs/models'],
  ['/docs/model-provider/anthropic', presetMode],
  ['/docs/model-provider/deepseek', presetMode],
  ['/docs/model-provider/google', presetMode],
  ['/docs/model-provider/minimax', presetMode],
  ['/docs/model-provider/moonshot', presetMode],
  ['/docs/model-provider/openai', presetMode],
  ['/docs/model-provider/openrouter', presetMode],
  ['/docs/model-provider/siliconcloud', presetMode],
  ['/docs/model-provider/ollama', '/docs/models#local-and-custom-endpoints'],
  ['/docs/model-provider/other', '/docs/models#local-and-custom-endpoints'],
  [
    '/docs/chat-tools/windows-specific/everything',
    '/docs/chat-tools/platform-specific/everything',
  ],
]);

// The old .md exports moved with their HTML pages. Keep their media type.
export const movedMarkdown = new Map(
  Array.from(pages, ([from, to]) => [from + '.md', to.split('#')[0] + '.md'])
);

export function movedDoc(path: string) {
  return pages.get(path) ?? movedMarkdown.get(path);
}
