import {
  readFileSync,
  mkdirSync,
  writeFileSync,
  globSync,
  unlinkSync,
} from 'node:fs';
import { dirname, resolve, relative } from 'node:path';
import matter from 'gray-matter';
import { contentPages } from './static-paths.ts';
import { i18n } from '../lib/i18n.ts';
import {
  createDocsOgResponse,
  createSiteOgResponse,
  type SiteOgOptions,
} from './og-layout.tsx';

const sitePageContent: Record<
  string,
  Record<'home' | 'download' | 'pricing', Omit<SiteOgOptions, 'lang' | 'url'>>
> = {
  en: {
    home: {
      variant: 'home',
      title: "Understands what's on your screen.\nCarries the work through.",
      description:
        'A desktop AI agent you can summon anywhere — start straight from your active window, selected text, or files.',
    },
    download: {
      variant: 'download',
      title: 'Native Desktop AI for Every Window.',
      description:
        'Download Everywhere for Windows, macOS, and Linux. Summon on-screen intelligence with one shortcut.',
    },
    pricing: {
      variant: 'pricing',
      title: 'Plans Built for Your Flow.',
      description:
        'Bring your own API keys for free forever, or subscribe to Everywhere Cloud for instant access to frontier models.',
    },
  },
  zh: {
    home: {
      variant: 'home',
      title: '既懂你眼前的内容\n也能自主完成任务',
      description:
        '可以随处唤起的桌面 AI Agent。围绕当前屏幕、选中文本与本地文件直接开聊。',
    },
    download: {
      variant: 'download',
      title: '即刻获取桌面端 Everywhere',
      description:
        '支持 Windows、macOS 与 Linux。无需切换应用，随时随地一键呼出屏幕情境 AI 助手。',
    },
    pricing: {
      variant: 'pricing',
      title: '灵活的个人与云端方案',
      description:
        '自带密钥永久免费使用，或订阅 Everywhere Cloud，无需繁琐配置即可随时调用前沿模型。',
    },
  },
};

const destination = resolve('public/og');
const expected = new Set<string>();
function save(url: string, png: Buffer) {
  const path = resolve('public', '.' + url);
  if (
    png.readUInt32BE() !== 0x89504e47 ||
    png.readUInt32BE(16) !== 1200 ||
    png.readUInt32BE(20) !== 630
  )
    throw new Error(`Invalid OG image: ${url}`);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, png);
  expected.add(relative(destination, path));
}
for (const lang of i18n.languages) {
  for (const [name, page] of Object.entries(sitePageContent[lang])) {
    save(
      `/og/site/${lang}/${name}.png`,
      await createSiteOgResponse({
        lang,
        url: name === 'home' ? `/${lang}` : `/${lang}/${name}`,
        ...page,
      })
    );
  }
  for (const section of ['docs', 'policies'] as const) {
    for (const page of contentPages(section, lang)) {
      const { title, description } = matter(
        readFileSync(page.file, 'utf8')
      ).data;
      if (typeof title !== 'string')
        throw new Error('Missing OG title: ' + page.file);
      save(
        page.image,
        section === 'docs'
          ? await createDocsOgResponse({
              lang,
              title,
              description,
              url: page.url,
            })
          : await createSiteOgResponse({
              lang,
              variant: 'policy',
              title,
              url: page.url,
              description:
                description ??
                (lang === 'zh'
                  ? '查看 Everywhere 的服务条款、隐私声明与相关合规政策。'
                  : 'Read Everywhere legal terms, privacy commitments, and service policies.'),
            })
      );
    }
  }
}
// This directory contains generated cards only. A renamed page must not leave its old image live.
for (const file of globSync('**/*.png', { cwd: destination }))
  if (!expected.has(file)) unlinkSync(resolve(destination, file));
console.log(`Generated ${expected.size} localized Open Graph images.`);
