export const RepoUrl = 'https://github.com/Sylinko/Everywhere';

export const DownloadLinks = {
  windows: {
    installer:
      'https://download.sylinko.com/download?product=everywhere&os=win-x64&type=setup&version=latest',
    portable:
      'https://download.sylinko.com/download?product=everywhere&os=win-x64&type=zip&version=latest',
  },
  macos: {
    silicon:
      'https://download.sylinko.com/download?product=everywhere&os=osx-arm64&type=pkg&version=latest',
    intel:
      'https://download.sylinko.com/download?product=everywhere&os=osx-x64&type=pkg&version=latest',
  },
  linux: {
    deb: 'https://download.sylinko.com/download?product=everywhere&os=linux-x64&type=deb&version=latest',
    rpm: 'https://download.sylinko.com/download?product=everywhere&os=linux-x64&type=rpm&version=latest',
    tarZst:
      'https://download.sylinko.com/download?product=everywhere&os=linux-x64&type=tar.zst&version=latest',
  },
} as const;

export const LinuxInstallCommand =
  'curl -fsSL https://aka.sylinko.com/get-everywhere.sh | sh';
export const LinuxAurInstallCommand = 'yay -S everywhere-bin';

export const OfficialUrl = 'https://sylinko.com';
export const AccountUrl = 'https://account.sylinko.com';

export const ProductHuntUrl = 'https://www.producthunt.com/products/everywhere';

export const QQGroupUrl = 'https://aka.sylinko.com/everywhere-qq-group';
export const DiscordUrl = 'https://aka.sylinko.com/everywhere-discord';

export const EverywhereTitles: Record<string, string> = {
  en: 'Everywhere — Desktop AI Agent You Can Summon Anywhere',
  zh: 'Everywhere — 随处唤起的桌面 AI Agent',
};

export const EverywhereDescriptions: Record<string, string> = {
  en: 'Everywhere is a lightweight desktop AI agent that sits quietly in your tray until summoned — start from your active window, selected text, or files and carry tasks through with tools and subagents.',
  zh: 'Everywhere 是一个可以随处唤起的桌面 AI Agent。围绕当前屏幕、选中文本和本地文件直接开始对话，借助工具、子代理与计算机操作解决各类问题。',
};

// ── Sitemap configuration ────────────────────────────────────────────────

export interface StaticPageConfig {
  path: string;
  priority: number;
  changeFrequency:
    'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
}

/** Marketing / product pages that live outside the docs tree. */
export const staticPages: StaticPageConfig[] = [
  {
    path: 'download',
    priority: 0.9,
    changeFrequency: 'weekly',
  },
  {
    path: 'pricing',
    priority: 0.8,
    changeFrequency: 'weekly',
  },
];
