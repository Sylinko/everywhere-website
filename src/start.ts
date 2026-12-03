import {
  createCsrfMiddleware,
  createMiddleware,
  createStart,
} from '@tanstack/react-start';
import {
  setResponseHeader,
  setResponseHeaders,
} from '@tanstack/react-start/server';
import { getLocalePath, getPreferredLanguage, i18n } from '@/lib/i18n';
import { movedDoc } from '@/lib/moved-docs';

const headers = new Headers({
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
});
const responseHeaders = createMiddleware().server(({ next }) => {
  setResponseHeaders(headers);
  return next();
});

const regionalAliases: Record<string, string> = {
  'zh-cn': 'zh',
  'en-us': 'en',
};

const pageLanguage = createMiddleware().server(
  ({ request, pathname, handlerType, next }) => {
    if (handlerType !== 'router' || !['GET', 'HEAD'].includes(request.method))
      return next();

    const hasTrailingSlash = pathname.length > 1 && pathname.endsWith('/');
    const cleanPath = hasTrailingSlash ? pathname.slice(0, -1) : pathname;
    const [, first = ''] = cleanPath.split('/');
    const firstLower = first.toLowerCase();

    const alias = regionalAliases[firstLower];
    if (alias || i18n.languages.includes(first)) {
      const path = cleanPath.slice(first.length + 1);
      const moved = movedDoc(path);
      if (alias || hasTrailingSlash || moved) {
        const target = new URL(
          getLocalePath(alias ?? first, moved ?? path),
          request.url
        );
        target.search = new URL(request.url).search;
        return Response.redirect(target.href, 301);
      }
      setResponseHeader('Content-Language', first === 'zh' ? 'zh-CN' : 'en');
      return next();
    }

    // API, framework and static asset URLs are global. Markdown docs and the
    // full-text export are the site's localized file-shaped URLs.
    if (/^\/(?:api|assets|og|[._][^/]*)(?:\/|$)/.test(cleanPath)) return next();
    if (
      /\.[^/]+\/?$/.test(cleanPath) &&
      !/^\/(?:docs(?:\/.*)?\.md|llms-full\.txt)\/?$/.test(cleanPath)
    )
      return next();

    const target = new URL(
      getLocalePath(
        getPreferredLanguage(request.headers.get('Accept-Language')),
        movedDoc(cleanPath) ?? cleanPath
      ),
      request.url
    );
    target.search = new URL(request.url).search;
    return new Response(null, {
      status: 307,
      headers: {
        Location: target.href,
        Vary: 'Accept-Language',
        'Cache-Control': 'private, no-store',
      },
    });
  }
);

export const startInstance = createStart(() => ({
  requestMiddleware: [
    responseHeaders,
    pageLanguage,
    createCsrfMiddleware({
      filter: ({ handlerType }) => handlerType === 'serverFn',
    }),
  ],
}));
