import { createFileRoute } from '@tanstack/react-router';
import { Download } from '@/src/features/site/download/download';
import { getSiteOgImageUrl, pageHead } from '@/lib/metadata';

export const Route = createFileRoute('/$lang/_site/download')({
  head: ({ params: { lang } }) =>
    pageHead({
      lang,
      path: 'download',
      title: lang === 'zh' ? '下载' : 'Download',
      description:
        lang === 'zh'
          ? '下载 Everywhere — 获取你的通用 AI 智能体。随处感知情境，即刻提供协助。支持 Windows、macOS 和 Linux。'
          : 'Download Everywhere — Get your Universal AI Agent. On-screen awareness assistance, delivered instantly. Supporting Windows, macOS, and Linux.',
      seoDescription:
        lang === 'zh'
          ? '按操作系统下载 Everywhere 桌面助手：Windows 可选安装包或便携版，macOS 提供 Apple 芯片和 Intel 版本，Linux 可按发行版选择安装方式。'
          : undefined,
      image: getSiteOgImageUrl(lang, 'download'),
    }),
  component: () => <Download lang={Route.useParams().lang} />,
});
