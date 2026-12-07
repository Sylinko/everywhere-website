import { createFileRoute } from '@tanstack/react-router';
import { Home } from '@/src/features/site/home';
import { EverywhereDescriptions, EverywhereTitles } from '@/lib/constants';
import { getSiteOgImageUrl, pageHead } from '@/lib/metadata';

export const Route = createFileRoute('/$lang/_site/')({
  head: ({ params: { lang } }) =>
    pageHead({
      lang,
      path: '',
      title: EverywhereTitles[lang],
      description: EverywhereDescriptions[lang],
      seoDescription:
        lang === 'zh'
          ? 'Everywhere 是一个可以随处唤起的桌面 AI Agent：平时安静待在系统托盘，按键或划词即可读取当前上下文，调用本地文件、终端、OfficeCLI 与社区模组完成真实任务。'
          : 'Everywhere is a lightweight desktop AI agent you can summon anywhere by shortcut or text selection to read on-screen context and carry tasks through with tools, OfficeCLI, subagents, and mods.',
      image: getSiteOgImageUrl(lang, 'home'),
    }),
  component: () => <Home lang={Route.useParams().lang} />,
});
