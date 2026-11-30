import { IconDownload } from '@tabler/icons-react';
import { buttonVariants } from '@/components/common/variants';
import { cn } from '@/lib/cn';
import Link from '@/components/site-link';
import { DownloadLinks } from '@/lib/constants';
import { useDetectOS, platforms, type OSId } from '@/lib/os-detect';

interface Variant {
  name: string;
  note: string;
  key: string;
  link: string;
}

const osVariants: Record<
  Exclude<OSId, 'linux'>,
  { primary: Variant; others: Variant[] }
> = {
  windows: {
    primary: {
      name: 'Installer',
      note: '.exe',
      key: 'installer',
      link: DownloadLinks.windows.installer,
    },
    others: [
      {
        name: 'Portable',
        note: '.zip',
        key: 'portable',
        link: DownloadLinks.windows.portable,
      },
    ],
  },
  macos: {
    primary: {
      name: 'Apple Silicon (M Series)',
      note: '.pkg',
      key: 'silicon',
      link: DownloadLinks.macos.silicon,
    },
    others: [
      {
        name: 'Intel (x64)',
        note: '.pkg',
        key: 'intel',
        link: DownloadLinks.macos.intel,
      },
    ],
  },
};

export function DownloadAutoDetect({
  dictionary,
}: {
  dictionary: {
    downloadFor: string;
    loading: string;
    linuxInstall: string;
  };
}) {
  const { os, mounted } = useDetectOS();

  if (!mounted) {
    return (
      <div
        data-markdown-ignore="true"
        className="flex h-24 items-center justify-center"
      >
        <span className="text-muted-foreground animate-pulse">
          {dictionary.loading}
        </span>
      </div>
    );
  }

  if (!os) return null;

  if (os === 'linux') {
    return (
      <Link
        href="#linux"
        className={cn(
          buttonVariants({ size: 'lg' }),
          'h-14 gap-3 rounded-full px-8 text-lg'
        )}
      >
        <span className="size-5">{platforms.linux.icon}</span>
        {dictionary.linuxInstall}
      </Link>
    );
  }

  const platform = platforms[os];
  const variants = osVariants[os];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-8 flex flex-col items-center duration-600">
      <div className="flex flex-col items-center gap-2">
        <Link
          href={variants.primary.link}
          target="_blank"
          rel="noopener"
          data-track-event="docs_download_click"
          data-track-section="download"
          data-track-param-os={os}
          data-track-param-variant={variants.primary.key}
          className={cn(
            buttonVariants({ size: 'lg' }),
            'h-14 gap-3 rounded-full px-8 text-lg'
          )}
        >
          {platform.icon}
          {dictionary.downloadFor.replace('{os}', platform.name)}
          <IconDownload aria-hidden="true" className="size-5" />
        </Link>

        <span className="text-muted-foreground text-sm">
          {variants.primary.name} ({variants.primary.note})
        </span>
      </div>
    </div>
  );
}
