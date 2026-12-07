'use client';

import { useRef } from 'react';
import styles from './home-sections.module.css';
import {
  IconAppWindow,
  IconBrandGithub,
  IconCheck,
  IconFileDescription,
  IconHeart,
  IconHighlight,
  IconKeyboard,
  IconLayersSubtract,
  IconLayoutGrid,
  IconStar,
  IconTerminal2,
  IconWorld,
  IconX,
} from '@tabler/icons-react';
import { DynamicLink } from 'fumadocs-core/dynamic-link';
import Link from '@/components/site-link';
import { HeroDownloadButton } from './hero-download-button';
import { cn } from '@/lib/cn';

export interface ShowcaseMediaSpec {
  lang: string;
  baseName: string;
  alt: string;
  width: number;
  height: number;
  hasStill?: boolean;
  aboveFold?: boolean;
  className?: string;
}

export function ThemeShowcaseMedia({
  lang,
  baseName,
  alt,
  width,
  height,
  hasStill = false,
  aboveFold = false,
  className,
}: ShowcaseMediaSpec) {
  const lightSrc = `/showcases/${lang}/${baseName}.light.webp`;
  const darkSrc = `/showcases/${lang}/${baseName}.dark.webp`;
  const lightStill = `/showcases/${lang}/${baseName}.light.still.webp`;
  const darkStill = `/showcases/${lang}/${baseName}.dark.still.webp`;

  return (
    <>
      <picture className="block dark:hidden">
        {hasStill && (
          <source
            media="(prefers-reduced-motion: reduce)"
            srcSet={lightStill}
          />
        )}
        <img
          src={lightSrc}
          alt={alt}
          width={width}
          height={height}
          loading={aboveFold ? 'eager' : 'lazy'}
          decoding="async"
          className={cn('block h-auto w-full object-cover', className)}
        />
      </picture>

      <picture className="hidden dark:block" data-markdown-ignore="true">
        {hasStill && (
          <source media="(prefers-reduced-motion: reduce)" srcSet={darkStill} />
        )}
        <img
          src={darkSrc}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          fetchPriority={aboveFold ? 'low' : undefined}
          decoding="async"
          className={cn('block h-auto w-full object-cover', className)}
        />
      </picture>
    </>
  );
}

export function BridgeShowcaseSection({
  lang,
  caption,
  imageAlt,
  badges,
}: {
  lang: string;
  caption: string;
  imageAlt: string;
  badges: { href: string; src: string; darkSrc?: string; alt: string }[];
}) {
  return (
    <section className="relative z-30 mx-auto -mt-22 max-w-[1120px] px-4 sm:-mt-30 sm:px-6 md:-mt-38">
      {/* Raw floating desktop capture frame — no outer bezel or stacked borders */}
      <div className="overflow-hidden rounded-2xl bg-white shadow-[0_32px_90px_-24px_rgba(15,23,42,0.26)] ring-1 ring-black/[0.06] sm:rounded-[22px] dark:bg-[#09090B] dark:shadow-[0_36px_100px_-20px_rgba(0,0,0,0.85)] dark:ring-white/[0.09]">
        <ThemeShowcaseMedia
          lang={lang}
          baseName="capture"
          alt={imageAlt}
          width={1280}
          height={680}
          hasStill
          aboveFold
        />
      </div>

      <p className="mx-auto mt-10 max-w-3xl text-center text-base leading-relaxed text-[#525A66] sm:text-lg sm:whitespace-pre-line dark:text-[#A1AAB8]">
        {caption}
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-4 sm:gap-5">
        {badges.map((badge) => (
          <a
            key={badge.href}
            href={badge.href}
            target="_blank"
            rel="noopener"
            className="opacity-90 transition-opacity hover:opacity-100"
          >
            {badge.darkSrc ? (
              <>
                <img
                  src={badge.src}
                  alt={badge.alt}
                  width={220}
                  height={42}
                  loading="lazy"
                  decoding="async"
                  className="h-[44px] w-auto sm:h-[48px] dark:hidden"
                />
                <img
                  src={badge.darkSrc}
                  alt={badge.alt}
                  width={220}
                  height={42}
                  loading="lazy"
                  decoding="async"
                  data-markdown-ignore="true"
                  className="hidden h-[44px] w-auto sm:h-[48px] dark:block"
                />
              </>
            ) : (
              <img
                src={badge.src}
                alt={badge.alt}
                width={220}
                height={42}
                loading="lazy"
                decoding="async"
                className="h-[44px] w-auto sm:h-[48px]"
              />
            )}
          </a>
        ))}
      </div>
    </section>
  );
}

export function PhilosophyBand({
  statement,
  pillars,
}: {
  statement: string;
  pillars: {
    icon: 'tray' | 'shortcut' | 'selection' | 'page';
    title: string;
    note: string;
  }[];
}) {
  const icons = {
    tray: IconAppWindow,
    shortcut: IconKeyboard,
    selection: IconHighlight,
    page: IconLayoutGrid,
  };

  return (
    <section className="relative -my-10 bg-[linear-gradient(180deg,#EDF5FD_0%,#F2F8F3_100%)] py-32 text-[#162235] sm:-my-12 sm:py-40 dark:bg-[linear-gradient(180deg,#101723_0%,#111B1D_100%)] dark:text-[#EEF3FA]">
      <div className="mx-auto max-w-[1040px] px-5 sm:px-8">
        <p className="font-display-rounded mx-auto max-w-3xl text-center text-2xl leading-[1.32] font-medium tracking-[-0.025em] text-balance sm:text-4xl sm:whitespace-pre-line">
          {statement}
        </p>

        <div className="mt-16 grid grid-cols-2 gap-y-8 divide-[#162235]/10 sm:mt-20 lg:grid-cols-4 lg:divide-x dark:divide-white/10">
          {pillars.map((item) => {
            const Icon = icons[item.icon];
            return (
              <div
                key={item.title}
                className="flex flex-col items-center px-4 text-center sm:px-6"
              >
                <Icon
                  aria-hidden="true"
                  className="size-5 text-[#0F6FE0]/75 dark:text-sky-400/80"
                  stroke={1.6}
                />
                <h3 className="mt-3.5 text-sm font-medium sm:text-[15px] sm:whitespace-pre-line">
                  {item.title}
                </h3>
                <p className="mt-1 max-w-[19ch] text-xs leading-relaxed text-[#526275] sm:text-[13px] sm:whitespace-pre-line dark:text-[#98A6B8]">
                  {item.note}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function CapabilitiesSection({
  lang,
  title,
  intro,
  selectionAlt,
  highlights,
  executionHeading,
  executionSubheading,
  executionItems,
}: {
  lang: string;
  title: string;
  intro: string;
  selectionAlt: string;
  highlights: { title: string; desc: string }[];
  executionHeading: string;
  executionSubheading: string;
  executionItems: {
    icon: 'globe' | 'terminal' | 'file' | 'layers';
    title: string;
    desc: string;
  }[];
}) {
  const execIcons = {
    globe: IconWorld,
    terminal: IconTerminal2,
    file: IconFileDescription,
    layers: IconLayersSubtract,
  };

  return (
    <section
      id="capabilities"
      className="mx-auto max-w-[1120px] px-5 pt-28 sm:px-8 sm:pt-36"
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-[-0.03em] text-balance text-[#111318] sm:text-[2.6rem] sm:leading-[1.15] sm:whitespace-pre-line dark:text-[#F3F5F8]">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-[60ch] text-base leading-[1.7] text-[#666D77] sm:text-[17px] sm:whitespace-pre-line dark:text-[#959EAA]">
          {intro}
        </p>
      </div>

      {/* Full-width raw showcase */}
      <div className="mx-auto mt-12 max-w-[1040px] overflow-hidden rounded-2xl bg-white shadow-[0_28px_84px_-24px_rgba(15,23,42,0.18)] ring-1 ring-black/[0.06] sm:mt-14 sm:rounded-[22px] dark:bg-[#09090B] dark:shadow-[0_32px_90px_-24px_rgba(0,0,0,0.85)] dark:ring-white/[0.09]">
        <ThemeShowcaseMedia
          lang={lang}
          baseName="selection"
          alt={selectionAlt}
          width={1280}
          height={720}
          hasStill
        />
      </div>

      {/* Unboxed 2-column editorial notes */}
      <div className="mx-auto mt-14 grid max-w-[920px] grid-cols-1 gap-10 md:grid-cols-2 md:gap-16">
        {highlights.map((item) => (
          <div key={item.title}>
            <h3 className="text-lg font-semibold tracking-tight text-[#111318] sm:whitespace-pre-line dark:text-[#F3F5F8]">
              {item.title}
            </h3>
            <p className="mt-2.5 text-[15px] leading-[1.7] text-[#666D77] sm:whitespace-pre-line dark:text-[#959EAA]">
              {item.desc}
            </p>
          </div>
        ))}
      </div>

      {/* 2x2 Fading Intersecting Hairline Matrix — zero outer border, zero icon squares */}
      <div className="mt-28 sm:mt-36">
        <div className="mx-auto max-w-2xl text-center">
          <h3 className="text-2xl font-semibold tracking-[-0.025em] text-[#111318] sm:text-3xl sm:whitespace-pre-line dark:text-[#F3F5F8]">
            {executionHeading}
          </h3>
          <p className="mx-auto mt-3 max-w-[56ch] text-sm leading-relaxed text-[#666D77] sm:text-base sm:whitespace-pre-line dark:text-[#959EAA]">
            {executionSubheading}
          </p>
        </div>

        <div className="relative mx-auto mt-14 max-w-[960px]">
          <div
            aria-hidden="true"
            className="hairline-x pointer-events-none absolute inset-x-0 top-1/2 hidden -translate-y-1/2 md:block"
          />
          <div
            aria-hidden="true"
            className="hairline-y pointer-events-none absolute inset-y-0 left-1/2 hidden -translate-x-1/2 md:block"
          />

          <div className="grid grid-cols-1 md:grid-cols-2">
            {executionItems.map((item, idx) => {
              const Icon = execIcons[item.icon];
              return (
                <div
                  key={item.title}
                  className={cn(
                    'py-8 md:p-10',
                    idx > 0 &&
                      'border-t border-black/[0.06] md:border-t-0 dark:border-white/[0.08]'
                  )}
                >
                  <div className="flex items-center gap-2.5 text-[#111318] dark:text-[#F3F5F8]">
                    <Icon
                      aria-hidden="true"
                      className="size-4.5 text-[#666D77] dark:text-[#959EAA]"
                      stroke={1.7}
                    />
                    <h4 className="text-base font-semibold tracking-tight sm:text-[17px] sm:whitespace-pre-line">
                      {item.title}
                    </h4>
                  </div>
                  <p className="mt-2.5 text-sm leading-[1.7] text-[#666D77] sm:text-[15px] sm:whitespace-pre-line dark:text-[#959EAA]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export interface ScenarioItem {
  title: string;
  quote: string;
  desc: string;
  baseName: string;
  imageAlt: string;
}

export function ScenariosSection({
  lang,
  title,
  subtitle,
  items,
}: {
  lang: string;
  title: string;
  subtitle: string;
  items: ScenarioItem[];
}) {
  const [lead, second, third] = items;

  return (
    <section
      id="examples"
      className="mx-auto max-w-[1120px] px-5 pt-32 sm:px-8 sm:pt-40"
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-[-0.03em] text-balance text-[#111318] sm:text-[2.6rem] sm:leading-[1.15] sm:whitespace-pre-line dark:text-[#F3F5F8]">
          {title}
        </h2>
        <p className="mx-auto mt-3.5 max-w-2xl text-base leading-[1.7] text-pretty text-[#666D77] sm:whitespace-pre-line dark:text-[#959EAA]">
          {subtitle}
        </p>
      </div>

      {/* Lead Scenario: Centered Full-Width Showcase */}
      {lead && (
        <div className="mt-16 sm:mt-20">
          <div className="mx-auto max-w-3xl text-center">
            <h3 className="text-xl font-semibold tracking-tight text-[#111318] sm:text-2xl sm:whitespace-pre-line dark:text-[#F3F5F8]">
              {lead.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed font-medium text-pretty text-[#0F6FE0] sm:text-base sm:whitespace-pre-line dark:text-sky-400">
              “{lead.quote}”
            </p>
            <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-[1.7] text-[#666D77] sm:whitespace-pre-line dark:text-[#959EAA]">
              {lead.desc}
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-[1040px] overflow-hidden rounded-2xl bg-white shadow-[0_28px_84px_-24px_rgba(15,23,42,0.18)] ring-1 ring-black/[0.06] sm:rounded-[22px] dark:bg-[#09090B] dark:shadow-[0_32px_90px_-24px_rgba(0,0,0,0.85)] dark:ring-white/[0.09]">
            <ThemeShowcaseMedia
              lang={lang}
              baseName={lead.baseName}
              alt={lead.imageAlt}
              width={1280}
              height={680}
            />
          </div>
        </div>
      )}

      {/* Second Scenario: Asymmetric Left Text / Right Raw Showcase */}
      {second && (
        <div className="mt-28 grid grid-cols-1 items-center gap-10 sm:mt-36 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <h3 className="text-xl font-semibold tracking-tight text-[#111318] sm:text-2xl sm:whitespace-pre-line dark:text-[#F3F5F8]">
              {second.title}
            </h3>
            <p className="mt-3.5 border-l-2 border-[#0F6FE0]/45 pl-4 text-sm leading-relaxed font-medium text-[#111318]/85 sm:whitespace-pre-line dark:border-sky-400/50 dark:text-zinc-200">
              “{second.quote}”
            </p>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#666D77] sm:whitespace-pre-line dark:text-[#959EAA]">
              {second.desc}
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl bg-white shadow-[0_24px_70px_-22px_rgba(15,23,42,0.16)] ring-1 ring-black/[0.06] sm:rounded-[20px] dark:bg-[#09090B] dark:shadow-[0_28px_80px_-20px_rgba(0,0,0,0.85)] dark:ring-white/[0.09]">
              <ThemeShowcaseMedia
                lang={lang}
                baseName={second.baseName}
                alt={second.imageAlt}
                width={1280}
                height={680}
              />
            </div>
          </div>
        </div>
      )}

      {/* Third Scenario: Asymmetric Left Raw Showcase / Right Text */}
      {third && (
        <div className="mt-28 grid grid-cols-1 items-center gap-10 sm:mt-36 lg:grid-cols-12 lg:gap-14">
          <div className="lg:order-2 lg:col-span-5">
            <h3 className="text-xl font-semibold tracking-tight text-[#111318] sm:text-2xl sm:whitespace-pre-line dark:text-[#F3F5F8]">
              {third.title}
            </h3>
            <p className="mt-3.5 border-l-2 border-[#0F6FE0]/45 pl-4 text-sm leading-relaxed font-medium text-[#111318]/85 sm:whitespace-pre-line dark:border-sky-400/50 dark:text-zinc-200">
              “{third.quote}”
            </p>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#666D77] sm:whitespace-pre-line dark:text-[#959EAA]">
              {third.desc}
            </p>
          </div>

          <div className="lg:order-1 lg:col-span-7">
            <div className="overflow-hidden rounded-2xl bg-white shadow-[0_24px_70px_-22px_rgba(15,23,42,0.16)] ring-1 ring-black/[0.06] sm:rounded-[20px] dark:bg-[#09090B] dark:shadow-[0_28px_80px_-20px_rgba(0,0,0,0.85)] dark:ring-white/[0.09]">
              <ThemeShowcaseMedia
                lang={lang}
                baseName={third.baseName}
                alt={third.imageAlt}
                width={1280}
                height={680}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export interface ProviderItem {
  icon: React.ReactNode;
  link: string;
  title: string;
}

export function SkyArchitectureBand({
  lang,
  providersTitle,
  providersDesc,
  configureLabel,
  cloudTagline,
  providers,
  harnessTitle,
  harnessDesc,
  harnessItems,
}: {
  lang: string;
  providersTitle: string;
  providersDesc: string;
  configureLabel: string;
  cloudTagline: string;
  providers: ProviderItem[];
  harnessTitle: string;
  harnessDesc: string;
  harnessItems: { title: string; desc: string }[];
}) {
  const numberOfRows = 3;

  return (
    <section
      id="harness"
      className="relative -my-10 overflow-x-clip bg-[linear-gradient(180deg,#E9F3FC_0%,#F0F6FE_54%,#EDF6F1_100%)] py-36 text-[#142236] sm:-my-12 sm:py-44 dark:bg-[linear-gradient(180deg,#0E1828_0%,#112036_54%,#0F1D26_100%)] dark:text-[#F1F5FA]"
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-balance sm:text-[2.6rem] sm:leading-[1.15] sm:whitespace-pre-line">
            {providersTitle}
          </h2>
          <p className="mx-auto mt-4 max-w-[60ch] text-base leading-[1.7] text-[#4F5F73] sm:whitespace-pre-line dark:text-slate-300">
            {providersDesc}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-5">
            <Link
              href={`/${lang}/pricing`}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#0F6FE0]/15 bg-white/90 px-4 py-2 text-sm font-medium text-[#142236] shadow-xs transition-colors hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
            >
              <img
                src="/Everywhere.webp"
                alt="Everywhere Cloud"
                width={20}
                height={20}
                loading="lazy"
                decoding="async"
                className="size-5 rounded-md object-contain"
              />
              <span>Everywhere Cloud</span>
              <span className="text-xs text-[#526275] dark:text-slate-300">
                {cloudTagline}
              </span>
            </Link>

            <DynamicLink
              href="/[lang]/docs/models"
              className="text-sm font-medium text-[#0F6FE0] underline-offset-4 transition-colors hover:text-[#0B5FC4] hover:underline dark:text-sky-300 dark:hover:text-white"
            >
              {configureLabel}
            </DynamicLink>
          </div>
        </div>
      </div>

      {/* Frameless 3-row marquee floating across soft sky/meadow backdrop */}
      <div
        className={cn(
          styles.marqueeGroup,
          'relative mx-auto mt-12 max-w-[1400px] overflow-hidden py-4'
        )}
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)',
        }}
      >
        <div className="flex flex-col gap-4">
          {Array.from({ length: numberOfRows }).map((_, rowIndex) => {
            const centerIndex = Math.floor(numberOfRows / 2);
            const dist = Math.abs(rowIndex - centerIndex);
            const opacity = 1 - dist * 0.25;
            const blurAmount = dist * 1.4;
            const rowPermutations = [
              [3, 8, 1, 6, 10, 0, 4, 9, 2, 5, 7],
              [5, 1, 9, 3, 10, 0, 7, 2, 8, 4, 6],
              [9, 4, 0, 7, 2, 6, 1, 10, 3, 8, 5],
            ];
            const pattern = rowPermutations[rowIndex % rowPermutations.length];
            const seen = new Set<number>();
            const orderedIndices: number[] = [];
            for (const idx of pattern) {
              if (idx < providers.length && !seen.has(idx)) {
                seen.add(idx);
                orderedIndices.push(idx);
              }
            }
            for (let idx = 0; idx < providers.length; idx++) {
              if (!seen.has(idx)) orderedIndices.push(idx);
            }
            const rowModels = orderedIndices.map((idx) => providers[idx]);
            const repeated = [...rowModels, ...rowModels, ...rowModels];
            const duration = 64 - dist * 12;

            return (
              <div
                key={rowIndex}
                className={cn(styles.providerMarquee, 'flex w-max gap-3.5')}
                style={
                  {
                    opacity,
                    filter: `blur(${blurAmount}px)`,
                    '--animation-duration': `${duration}s`,
                  } as React.CSSProperties
                }
              >
                {repeated.map((model, i) => (
                  <a
                    key={`${rowIndex}-${model.title}-${i}`}
                    href={model.link}
                    target="_blank"
                    rel="noopener"
                    data-markdown-ignore={
                      rowIndex > 0 || i >= rowModels.length || undefined
                    }
                    className="flex shrink-0 items-center gap-2.5 rounded-2xl border border-[#142236]/[0.08] bg-white/85 px-4 py-2 text-sm font-medium text-[#142236] shadow-[0_2px_10px_-4px_rgba(15,40,80,0.08)] backdrop-blur-sm transition-colors hover:bg-white dark:border-white/[0.1] dark:bg-white/[0.06] dark:text-white/95 dark:hover:bg-white/[0.12]"
                  >
                    <span
                      aria-hidden="true"
                      className="inline-flex items-center"
                    >
                      {model.icon}
                    </span>
                    <span>{model.title}</span>
                  </a>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      {/* Hairline divider + Agent Harness 3-col borderless typography */}
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div
          aria-hidden="true"
          className="my-20 h-px bg-gradient-to-r from-transparent via-[#142236]/12 to-transparent dark:via-white/15"
        />

        <div className="mx-auto max-w-4xl text-center">
          <h3 className="text-2xl font-semibold tracking-[-0.025em] text-balance sm:text-3xl sm:whitespace-pre-line">
            {harnessTitle}
          </h3>
          <p className="mx-auto mt-3.5 max-w-[60ch] text-base leading-[1.7] text-[#4F5F73] sm:whitespace-pre-line dark:text-slate-300">
            {harnessDesc}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 divide-y divide-[#142236]/10 lg:grid-cols-3 lg:divide-x lg:divide-y-0 dark:divide-white/10">
          {harnessItems.map((item) => (
            <div
              key={item.title}
              className="py-7 first:pt-0 last:pb-0 lg:px-8 lg:py-2 lg:first:pl-0 lg:last:pr-0"
            >
              <h4 className="text-base font-semibold sm:text-[17px] sm:whitespace-pre-line">
                {item.title}
              </h4>
              <p className="mt-3 text-sm leading-[1.72] text-[#4F5F73] sm:text-[15px] sm:whitespace-pre-line dark:text-slate-300">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export interface ModPathItem {
  title: string;
  desc: string;
}

export interface CreatorSpotlightContent {
  headline: string;
  desc: string;
  modBadge: string;
  prompt: string;
  steps: string[];
}

export function ModEcosystemSection({
  title,
  intro,
  licenseNote,
  paths,
  creatorSpotlight,
  links,
}: {
  title: string;
  intro: string;
  licenseNote: string;
  paths: ModPathItem[];
  creatorSpotlight: CreatorSpotlightContent;
  links: { label: string; href: string }[];
}) {
  return (
    <section
      id="mods"
      className="mx-auto max-w-[1120px] px-5 pt-28 sm:px-8 sm:pt-36"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left narrative + inline links */}
        <div className="lg:col-span-5">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#111318] sm:text-[2.4rem] sm:leading-[1.15] sm:whitespace-pre-line dark:text-[#F3F5F8]">
            {title}
          </h2>
          <p className="mt-4 text-base leading-[1.7] text-[#666D77] sm:whitespace-pre-line dark:text-[#959EAA]">
            {intro}
          </p>
          <p className="mt-3 text-sm leading-[1.7] text-[#666D77]/90 sm:whitespace-pre-line dark:text-[#959EAA]/90">
            {licenseNote}
          </p>

          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2.5 text-sm font-medium text-[#111318] dark:text-[#F3F5F8]">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener"
                className="underline decoration-black/25 underline-offset-4 transition-colors hover:text-[#0F6FE0] hover:decoration-[#0F6FE0] dark:decoration-white/25 dark:hover:text-sky-400"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Right borderless hairline list */}
        <div className="lg:col-span-7">
          <div className="divide-y divide-black/[0.08] border-y border-black/[0.08] dark:divide-white/[0.08] dark:border-white/[0.08]">
            {paths.map((item) => (
              <div key={item.title} className="py-6">
                <h3 className="text-base font-semibold text-[#111318] sm:whitespace-pre-line dark:text-[#F3F5F8]">
                  {item.title}
                </h3>
                <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[#666D77] sm:whitespace-pre-line dark:text-[#959EAA]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Distinct focal moment: Build mods directly inside Everywhere chat */}
      <div className="mt-20 border-t border-black/[0.07] pt-16 sm:mt-24 dark:border-white/[0.08]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <h3 className="text-2xl font-semibold tracking-[-0.025em] text-balance text-[#111318] sm:text-[1.85rem] sm:leading-[1.2] sm:whitespace-pre-line dark:text-[#F3F5F8]">
              {creatorSpotlight.headline}
            </h3>
            <p className="mt-3.5 text-[15px] leading-[1.7] text-[#666D77] sm:whitespace-pre-line dark:text-[#959EAA]">
              {creatorSpotlight.desc}
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[24px] bg-[#F4F8FD] p-5 ring-1 ring-[#0F6FE0]/12 sm:p-6 dark:bg-[#101927] dark:ring-white/10">
              <div className="flex items-center gap-2 border-b border-[#142236]/[0.07] pb-3.5 dark:border-white/[0.08]">
                <img
                  src="/Everywhere.webp"
                  alt="Everywhere"
                  width={18}
                  height={18}
                  loading="lazy"
                  decoding="async"
                  className="size-4.5 rounded-sm object-contain"
                />
                <span className="text-xs font-medium text-[#142236] dark:text-zinc-200">
                  Everywhere
                </span>
                <span
                  aria-hidden="true"
                  className="text-xs text-[#666D77]/60 dark:text-zinc-500"
                >
                  /
                </span>
                <span className="font-mono text-xs text-[#0F6FE0] dark:text-sky-300">
                  {creatorSpotlight.modBadge}
                </span>
              </div>

              <div className="mt-4 flex justify-end">
                <p className="max-w-lg rounded-2xl rounded-tr-sm bg-[#0F6FE0] px-4 py-2.5 text-sm leading-relaxed text-white shadow-xs sm:whitespace-pre-line">
                  {creatorSpotlight.prompt}
                </p>
              </div>

              <ul className="mt-4 space-y-2 text-sm text-[#142236] dark:text-zinc-200">
                {creatorSpotlight.steps.map((step) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <IconCheck
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                    />
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function EvySection({
  lang,
  title,
  story,
  trademarkLabel,
  bannerAlt,
  sheetAlt,
  openSheetLabel,
  sheetTitle,
  closeLabel,
}: {
  lang: string;
  title: string;
  story: string;
  trademarkLabel: string;
  bannerAlt: string;
  sheetAlt: string;
  openSheetLabel: string;
  sheetTitle: string;
  closeLabel: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <section
      id="evy"
      className="mx-auto max-w-[1120px] px-5 pt-28 sm:px-8 sm:pt-36"
    >
      <div aria-hidden="true" className="hairline-x mb-20 sm:mb-24" />

      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="flex justify-center lg:col-span-6">
          <img
            src="/home/evy-banner.webp"
            alt={bannerAlt}
            width={783}
            height={360}
            loading="lazy"
            decoding="async"
            className="h-auto w-full max-w-[480px]"
          />
        </div>

        <div className="lg:col-span-6">
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-[#111318] sm:text-3xl sm:whitespace-pre-line dark:text-[#F3F5F8]">
            {title}
          </h2>
          <p className="mt-4 max-w-[54ch] text-base leading-[1.7] text-[#666D77] sm:whitespace-pre-line dark:text-[#959EAA]">
            {story}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-6 text-sm font-medium">
            <button
              type="button"
              data-markdown-ignore="true"
              onClick={() => dialogRef.current?.showModal()}
              className="rounded-2xl bg-[#111318] px-4 py-2.5 text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-[#09090B] dark:hover:bg-zinc-200"
            >
              {openSheetLabel}
            </button>

            <Link
              href={`/${lang}/policies/trademark`}
              className="text-[#111318] underline decoration-black/25 underline-offset-4 transition-colors hover:text-[#0F6FE0] dark:text-[#F3F5F8] dark:decoration-white/25 dark:hover:text-sky-400"
            >
              {trademarkLabel}
            </Link>
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label={sheetTitle}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            dialogRef.current.close();
          }
        }}
        className="m-auto w-[min(92vw,840px)] rounded-3xl border border-black/10 bg-white p-4 shadow-2xl backdrop:bg-black/65 backdrop:backdrop-blur-sm sm:p-6 dark:border-white/15 dark:bg-[#14161A]"
      >
        <div className="mb-3 flex items-center justify-between gap-4">
          <h3 className="text-base font-semibold text-[#111318] sm:whitespace-pre-line dark:text-white">
            {sheetTitle}
          </h3>
          <button
            type="button"
            data-markdown-ignore="true"
            onClick={() => dialogRef.current?.close()}
            aria-label={closeLabel}
            className="inline-flex size-8 items-center justify-center rounded-full border border-black/10 text-zinc-600 transition-colors hover:bg-zinc-100 dark:border-white/15 dark:text-zinc-300 dark:hover:bg-white/10"
          >
            <IconX aria-hidden="true" className="size-4" />
          </button>
        </div>
        <div className="overflow-hidden rounded-2xl">
          <img
            src="/home/evy-character-sheet.webp"
            alt={sheetAlt}
            width={1024}
            height={1024}
            loading="lazy"
            decoding="async"
            className="h-auto w-full object-contain"
          />
        </div>
      </dialog>
    </section>
  );
}

export function SupportAndClosingSection({
  lang,
  supportTitle,
  supportDesc,
  starLabel,
  githubSponsorsLabel,
  afdianLabel,
  sponsorsTitle,
  sponsorsDesc,
  sponsors,
  closingTitle,
  closingDescription,
  platformsNote,
  downloadLabel,
  docsLabel,
}: {
  lang: string;
  supportTitle: string;
  supportDesc: string;
  starLabel: string;
  githubSponsorsLabel: string;
  afdianLabel: string;
  sponsorsTitle: string;
  sponsorsDesc: string;
  sponsors: {
    title: string;
    iconPath: string;
    link: string;
    themeDifferentiated?: boolean;
  }[];
  closingTitle: string;
  closingDescription: string;
  platformsNote: string;
  downloadLabel: string;
  docsLabel: string;
}) {
  return (
    <section
      id="support"
      className="mx-auto max-w-[1120px] px-5 pt-28 pb-24 sm:px-8 sm:pt-32 sm:pb-32"
    >
      <div aria-hidden="true" className="hairline-x mb-20" />

      {/* Open 2-column support & sponsor split without boxed cards */}
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-[#111318] sm:whitespace-pre-line dark:text-[#F3F5F8]">
            {supportTitle}
          </h2>
          <p className="mt-3 max-w-[52ch] text-[15px] leading-[1.7] text-[#666D77] sm:whitespace-pre-line dark:text-[#959EAA]">
            {supportDesc}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-6 text-sm font-medium">
            <a
              href="https://github.com/Sylinko/Everywhere"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-1.5 text-[#111318] underline decoration-black/25 underline-offset-4 transition-colors hover:text-[#0F6FE0] dark:text-[#F3F5F8] dark:decoration-white/25 dark:hover:text-sky-400"
            >
              <IconStar aria-hidden="true" className="size-4 text-amber-500" />
              <span>{starLabel}</span>
            </a>

            <a
              href="https://github.com/sponsors/Sylinko"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-1.5 text-[#111318] underline decoration-black/25 underline-offset-4 transition-colors hover:text-[#0F6FE0] dark:text-[#F3F5F8] dark:decoration-white/25 dark:hover:text-sky-400"
            >
              <IconBrandGithub aria-hidden="true" className="size-4" />
              <span>{githubSponsorsLabel}</span>
            </a>

            <a
              href="https://afdian.com/a/DearVa"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-1.5 text-[#111318] underline decoration-black/25 underline-offset-4 transition-colors hover:text-[#0F6FE0] dark:text-[#F3F5F8] dark:decoration-white/25 dark:hover:text-sky-400"
            >
              <IconHeart aria-hidden="true" className="size-4 text-pink-500" />
              <span>{afdianLabel}</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#111318] sm:whitespace-pre-line dark:text-[#F3F5F8]">
            {sponsorsTitle}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#666D77] sm:whitespace-pre-line dark:text-[#959EAA]">
            {sponsorsDesc}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-10">
            {sponsors.map((sponsor) => (
              <a
                key={sponsor.title}
                href={sponsor.link}
                target="_blank"
                rel="noopener sponsored"
                className="inline-flex items-center opacity-90 transition-opacity hover:opacity-100"
              >
                {sponsor.themeDifferentiated ? (
                  <>
                    <img
                      src={`${sponsor.iconPath}-light.svg`}
                      alt={sponsor.title}
                      width={180}
                      height={56}
                      loading="lazy"
                      decoding="async"
                      className="h-11 w-auto object-contain dark:hidden"
                    />
                    <img
                      src={`${sponsor.iconPath}-dark.svg`}
                      alt={sponsor.title}
                      width={180}
                      height={56}
                      loading="lazy"
                      decoding="async"
                      data-markdown-ignore="true"
                      className="hidden h-11 w-auto object-contain dark:block"
                    />
                  </>
                ) : (
                  <img
                    src={`${sponsor.iconPath}.svg`}
                    alt={sponsor.title}
                    width={180}
                    height={56}
                    loading="lazy"
                    decoding="async"
                    className="sponsor-img auto-gray h-11 w-auto object-contain"
                  />
                )}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Atmospheric Horizon Closing without boxed border */}
      <div className="relative mt-28 pt-20 text-center sm:mt-36 sm:pt-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-72 rounded-full bg-[radial-gradient(60%_100%_at_50%_20%,rgba(15,111,224,0.09),transparent)] blur-2xl dark:bg-[radial-gradient(60%_100%_at_50%_20%,rgba(56,189,248,0.12),transparent)]"
        />

        <h2 className="relative z-10 text-3xl font-semibold tracking-[-0.03em] text-balance text-[#111318] sm:text-5xl sm:whitespace-pre-line dark:text-[#F3F5F8]">
          {closingTitle}
        </h2>
        <p className="relative z-10 mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#666D77] sm:text-lg sm:whitespace-pre-line dark:text-[#959EAA]">
          {closingDescription}
        </p>

        <div className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-6">
          <HeroDownloadButton
            label={downloadLabel}
            lang={lang}
            variant="brand"
          />
          <DynamicLink
            href="/[lang]/docs"
            className="text-sm font-medium text-[#111318] underline decoration-black/25 underline-offset-4 transition-colors hover:text-[#0F6FE0] dark:text-[#F3F5F8] dark:decoration-white/25 dark:hover:text-sky-400"
          >
            {docsLabel}
          </DynamicLink>
        </div>

        <p className="relative z-10 mt-5 text-xs text-[#666D77] sm:whitespace-pre-line dark:text-[#959EAA]">
          {platformsNote}
        </p>
      </div>
    </section>
  );
}
