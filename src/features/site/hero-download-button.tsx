import { IconDownload } from '@tabler/icons-react';
import Link from '@/components/site-link';
import { cn } from '@/lib/cn';
import { useDetectOS, platforms } from '@/lib/os-detect';

const variantClasses = {
  sky: 'bg-[#0F6FE0] text-white shadow-[0_14px_34px_-10px_rgba(8,36,88,0.52)] hover:bg-[#0B5FC4] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white',
  brand:
    'bg-[#0F6FE0] text-white shadow-[0_10px_28px_-10px_rgba(15,111,224,0.45)] hover:bg-[#0B5FC4] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6FE0]',
  contrast:
    'bg-[#111318] text-white hover:bg-zinc-800 dark:bg-white dark:text-[#09090B] dark:hover:bg-zinc-100',
} as const;

export function HeroDownloadButton({
  label,
  lang,
  variant = 'brand',
  className,
}: {
  label: string;
  lang: string;
  variant?: keyof typeof variantClasses;
  className?: string;
}) {
  const { os, mounted } = useDetectOS();
  const platform = os ? platforms[os] : null;
  const isExternal = Boolean(platform && os !== 'linux');
  const href = platform
    ? isExternal
      ? platform.primaryLink
      : `/${lang}${platform.primaryLink}`
    : `/${lang}/download`;

  return (
    <Link
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener' : undefined}
      data-track-event="docs_download_click"
      data-track-section="hero"
      data-track-param-os={os ?? undefined}
      data-track-param-variant={`hero_${variant}`}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-[15px] font-medium tracking-tight transition-all duration-200',
        variantClasses[variant],
        className
      )}
    >
      {mounted && platform ? (
        platform.smallIcon
      ) : (
        <IconDownload aria-hidden="true" className="size-4" />
      )}
      {label}
    </Link>
  );
}
