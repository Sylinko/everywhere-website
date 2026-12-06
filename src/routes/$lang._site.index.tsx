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
          ? 'Everywhere 是一键呼出的桌面 AI 助手。选中文字或让它读取当前屏幕，就能在原来的应用里总结网页、解释报错，也可以选择适合自己的 AI 模型。'
          : undefined,
      image: getSiteOgImageUrl(lang, 'home'),
    }),
  component: () => <Home lang={Route.useParams().lang} />,
});
