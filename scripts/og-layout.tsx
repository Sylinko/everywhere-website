import React from 'react';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import satori from 'satori';
import sharp from 'sharp';

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

const icon = await sharp(
  readFileSync(new URL('../public/Everywhere.webp', import.meta.url))
)
  .resize(144, 144)
  .png()
  .toBuffer();
const everywhereIconDataUrl = `data:image/png;base64,${icon.toString('base64')}`;

const heroMeadow = await sharp(
  readFileSync(new URL('../public/home/hero-meadow-1600.webp', import.meta.url))
)
  .resize(1200, 800)
  .extract({ left: 0, top: 65, width: 1200, height: 630 })
  .jpeg({ quality: 92 })
  .toBuffer();
const heroMeadowDataUrl = `data:image/jpeg;base64,${heroMeadow.toString('base64')}`;

async function loadCapturePreview(lang: 'en' | 'zh') {
  const buf = await sharp(
    readFileSync(
      new URL(
        `../public/showcases/${lang}/capture.light.still.webp`,
        import.meta.url
      )
    )
  )
    .resize(436, 232, { fit: 'cover', position: 'centre' })
    .jpeg({ quality: 90 })
    .toBuffer();
  return `data:image/jpeg;base64,${buf.toString('base64')}`;
}

const capturePreviewDataUrls = {
  en: await loadCapturePreview('en'),
  zh: await loadCapturePreview('zh'),
} as const;

// Fonts are build dependencies, not Worker assets or network requests.
const require = createRequire(import.meta.url);
function loadFonts(subset: 'latin' | 'chinese-simplified') {
  return ([400, 600, 700] as const).map((weight) => ({
    name: subset === 'latin' ? 'Noto Sans' : 'Noto Sans SC',
    weight,
    style: 'normal' as const,
    data: readFileSync(
      require.resolve(
        `@fontsource/noto-sans-sc/files/noto-sans-sc-${subset}-${weight}-normal.woff`
      )
    ),
  }));
}

async function renderCard(
  element: React.ReactElement,
  options: Parameters<typeof satori>[1]
) {
  const svg = await satori(element, options);
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
}

const latin = loadFonts('latin');
const bilingual = [...latin, ...loadFonts('chinese-simplified')];

function truncateText(text: string | undefined, maxLength: number): string {
  if (!text) return '';
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (normalized.length <= maxLength) return normalized;
  return `${normalized.slice(0, maxLength - 1).trimEnd()}…`;
}

function normalizeTitleLines(text: string, maxLength: number): string[] {
  const rawLines = text
    .split('\n')
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .filter(Boolean);
  if (rawLines.length === 0) return ['Everywhere'];
  if (rawLines.length === 1) return [truncateText(rawLines[0], maxLength)];
  return rawLines;
}

function estimateVisualUnits(text: string): number {
  let units = 0;
  for (const ch of text) {
    units += /[^\u0000-\u00ff]/.test(ch) ? 1.85 : 1;
  }
  return units;
}

function getDocsTitleSize(title: string): number {
  const units = estimateVisualUnits(title);
  if (units <= 20) return 56;
  if (units <= 34) return 48;
  if (units <= 52) return 42;
  return 38;
}

function getSiteTitleSize(title: string, isTwoColumn: boolean): number {
  const units = estimateVisualUnits(title);
  if (isTwoColumn) {
    if (units <= 18) return 48;
    if (units <= 30) return 42;
    return 38;
  }
  if (units <= 24) return 56;
  if (units <= 40) return 48;
  return 40;
}

function HomeHeroScrim() {
  return (
    <svg
      width={OG_WIDTH}
      height={OG_HEIGHT}
      viewBox={`0 0 ${OG_WIDTH} ${OG_HEIGHT}`}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: OG_WIDTH,
        height: OG_HEIGHT,
      }}
    >
      <defs>
        <linearGradient id="home-left-scrim" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#071a40" stopOpacity="0.82" />
          <stop offset="38%" stopColor="#071a40" stopOpacity="0.68" />
          <stop offset="58%" stopColor="#09204c" stopOpacity="0.26" />
          <stop offset="76%" stopColor="#0b2a5c" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="home-bottom-veil" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#071a40" stopOpacity="0.46" />
          <stop offset="100%" stopColor="#071a40" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width={OG_WIDTH} height={OG_HEIGHT} fill="url(#home-left-scrim)" />
      <rect
        x="0"
        y={OG_HEIGHT - 210}
        width={OG_WIDTH}
        height={210}
        fill="url(#home-bottom-veil)"
      />
    </svg>
  );
}

function LightSkyBackdrop() {
  return (
    <svg
      width={OG_WIDTH}
      height={OG_HEIGHT}
      viewBox={`0 0 ${OG_WIDTH} ${OG_HEIGHT}`}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: OG_WIDTH,
        height: OG_HEIGHT,
      }}
    >
      <defs>
        <linearGradient id="sky-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ECF5FF" />
          <stop offset="52%" stopColor="#F8FBFF" />
          <stop offset="100%" stopColor="#EDF8F2" />
        </linearGradient>
        <radialGradient id="sky-glow" cx="84%" cy="18%" r="52%">
          <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#60A5FA" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="meadow-glow" cx="15%" cy="92%" r="48%">
          <stop offset="0%" stopColor="#34D399" stopOpacity="0.09" />
          <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="light-accent" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0F6FE0" />
          <stop offset="55%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#34D399" />
        </linearGradient>
      </defs>
      <rect width={OG_WIDTH} height={OG_HEIGHT} fill="url(#sky-bg)" />
      <rect width={OG_WIDTH} height={OG_HEIGHT} fill="url(#sky-glow)" />
      <rect width={OG_WIDTH} height={OG_HEIGHT} fill="url(#meadow-glow)" />
      <rect x="0" y="0" width={OG_WIDTH} height="4" fill="url(#light-accent)" />
    </svg>
  );
}

function LightHeader({ section }: { section: string }) {
  return (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        gap: 12,
      }}
    >
      <img
        src={everywhereIconDataUrl}
        width={38}
        height={38}
        alt="Everywhere"
        style={{ borderRadius: 10 }}
      />
      <span
        style={{
          fontSize: 23,
          fontWeight: 700,
          color: '#0F172A',
          letterSpacing: '-0.02em',
        }}
      >
        Everywhere
      </span>
      <span
        style={{
          fontSize: 20,
          fontWeight: 400,
          color: '#94A3B8',
        }}
      >
        /
      </span>
      <span
        style={{
          fontSize: 19,
          fontWeight: 600,
          color: '#0F6FE0',
        }}
      >
        {section}
      </span>
    </div>
  );
}

function LightFooter({ url }: { url: string }) {
  return (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
      }}
    >
      <span
        style={{
          fontSize: 18,
          fontWeight: 400,
          color: '#64748B',
        }}
      >
        {url}
      </span>
    </div>
  );
}

export interface SiteOgOptions {
  lang: string;
  variant: 'home' | 'download' | 'pricing' | 'policy';
  title: string;
  description: string;
  url?: string;
}

export async function createSiteOgResponse(options: SiteOgOptions) {
  const { lang, variant, title, description, url } = options;
  const isZh = lang === 'zh';
  const langKey = isZh ? 'zh' : 'en';
  const fonts =
    isZh || /[^\u0000-\u00ff]/.test(title + description) ? bilingual : latin;

  if (variant === 'home') {
    const titleLines = normalizeTitleLines(title, isZh ? 28 : 54);
    const cleanDescription = truncateText(description, isZh ? 56 : 120);
    const domainUrl = `everywhere.sylinko.com${url ?? `/${langKey}`}`;

    return renderCard(
      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: OG_WIDTH,
          height: OG_HEIGHT,
          padding: '44px 64px 104px 64px',
          boxSizing: 'border-box',
          backgroundColor: '#1e5599',
          color: '#ffffff',
          fontFamily: '"Noto Sans", "Noto Sans SC", sans-serif',
          overflow: 'hidden',
        }}
      >
        <img
          src={heroMeadowDataUrl}
          width={OG_WIDTH}
          height={OG_HEIGHT}
          alt=""
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: OG_WIDTH,
            height: OG_HEIGHT,
          }}
        />
        <HomeHeroScrim />

        {/* Top-left white brand */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <img
            src={everywhereIconDataUrl}
            width={40}
            height={40}
            alt="Everywhere"
            style={{ borderRadius: 10 }}
          />
          <span
            style={{
              fontSize: 25,
              fontWeight: 700,
              color: '#ffffff',
              letterSpacing: '-0.02em',
            }}
          >
            Everywhere
          </span>
        </div>

        {/* Middle-left editorial block kept cleanly left of Evy */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            width: isZh ? 550 : 650,
            gap: 18,
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
              fontSize: isZh ? 50 : 37,
              fontWeight: 700,
              lineHeight: 1.18,
              letterSpacing: '-0.025em',
              color: '#ffffff',
            }}
          >
            {titleLines.map((line, i) => (
              <div key={i} style={{ display: 'flex' }}>
                {line}
              </div>
            ))}
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: isZh ? 22 : 20,
              fontWeight: 400,
              lineHeight: 1.54,
              color: 'rgba(255, 255, 255, 0.92)',
              maxWidth: 520,
            }}
          >
            {cleanDescription}
          </div>
        </div>

        {/* Bottom-left URL + platforms */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <span
            style={{
              fontSize: 18,
              fontWeight: 600,
              color: 'rgba(255, 255, 255, 0.94)',
            }}
          >
            {domainUrl}
          </span>
          <span
            style={{
              fontSize: 18,
              fontWeight: 400,
              color: 'rgba(255, 255, 255, 0.56)',
            }}
          >
            ·
          </span>
          <span
            style={{
              fontSize: 17,
              fontWeight: 400,
              color: 'rgba(255, 255, 255, 0.78)',
            }}
          >
            Windows · macOS · Linux
          </span>
        </div>
      </div>,
      {
        width: OG_WIDTH,
        height: OG_HEIGHT,
        fonts,
      }
    );
  }

  const sectionLabel =
    variant === 'download'
      ? isZh
        ? '下载'
        : 'Download'
      : variant === 'pricing'
        ? isZh
          ? '定价'
          : 'Pricing'
        : isZh
          ? '政策与条款'
          : 'Legal';

  const footerUrl = `everywhere.sylinko.com${
    url ??
    (variant === 'download'
      ? `/${langKey}/download`
      : variant === 'pricing'
        ? `/${langKey}/pricing`
        : `/${langKey}/policies`)
  }`;

  if (variant === 'policy') {
    const cleanTitle = truncateText(title, isZh ? 34 : 70);
    const cleanDescription = truncateText(description, isZh ? 76 : 150);
    const titleFontSize = getSiteTitleSize(cleanTitle, false);

    return renderCard(
      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: OG_WIDTH,
          height: OG_HEIGHT,
          padding: '44px 64px 104px 64px',
          boxSizing: 'border-box',
          backgroundColor: '#F3F8FF',
          color: '#0F172A',
          fontFamily: '"Noto Sans", "Noto Sans SC", sans-serif',
          overflow: 'hidden',
        }}
      >
        <LightSkyBackdrop />
        <LightHeader section={sectionLabel} />

        <div
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            width: 1020,
            gap: 20,
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: titleFontSize,
              fontWeight: 700,
              lineHeight: 1.18,
              letterSpacing: '-0.03em',
              color: '#0F172A',
            }}
          >
            {cleanTitle}
          </div>
          {cleanDescription ? (
            <div
              style={{
                display: 'flex',
                fontSize: 25,
                fontWeight: 400,
                lineHeight: 1.5,
                color: '#475569',
                maxWidth: 940,
              }}
            >
              {cleanDescription}
            </div>
          ) : null}
        </div>

        <LightFooter url={footerUrl} />
      </div>,
      {
        width: OG_WIDTH,
        height: OG_HEIGHT,
        fonts,
      }
    );
  }

  const cleanTitle = truncateText(title, isZh ? 30 : 62);
  const cleanDescription = truncateText(description, isZh ? 64 : 130);
  const titleFontSize = getSiteTitleSize(cleanTitle, true);

  return renderCard(
    <div
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: OG_WIDTH,
        height: OG_HEIGHT,
        padding: '44px 64px 104px 64px',
        boxSizing: 'border-box',
        backgroundColor: '#F3F8FF',
        color: '#0F172A',
        fontFamily: '"Noto Sans", "Noto Sans SC", sans-serif',
        overflow: 'hidden',
      }}
    >
      <LightSkyBackdrop />
      <LightHeader section={sectionLabel} />

      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: 1072,
        }}
      >
        {/* Left editorial column */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            width: variant === 'download' ? 584 : 600,
            gap: 18,
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: titleFontSize,
              fontWeight: 700,
              lineHeight: 1.18,
              letterSpacing: '-0.03em',
              color: '#0F172A',
            }}
          >
            {cleanTitle}
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 22,
              fontWeight: 400,
              lineHeight: 1.52,
              color: '#475569',
              maxWidth: 576,
            }}
          >
            {cleanDescription}
          </div>

          {variant === 'download' ? (
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                gap: 10,
                marginTop: 6,
              }}
            >
              {(['Windows', 'macOS', 'Linux'] as const).map((platform) => (
                <div
                  key={platform}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '7px 16px',
                    borderRadius: 999,
                    backgroundColor: '#ffffff',
                    border: '1px solid rgba(15, 23, 42, 0.1)',
                    fontSize: 15,
                    fontWeight: 600,
                    color: '#1E293B',
                  }}
                >
                  {platform}
                </div>
              ))}
            </div>
          ) : null}
        </div>

        {/* Right clean visual frame */}
        {variant === 'download' ? (
          <div
            style={{
              display: 'flex',
              width: 436,
              height: 232,
              borderRadius: 18,
              overflow: 'hidden',
              backgroundColor: '#ffffff',
              border: '1px solid rgba(15, 23, 42, 0.1)',
              boxShadow: '0 20px 50px -12px rgba(15, 40, 80, 0.16)',
            }}
          >
            <img
              src={capturePreviewDataUrls[langKey]}
              width={436}
              height={232}
              alt=""
              style={{ width: 436, height: 232 }}
            />
          </div>
        ) : (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              width: 408,
              gap: 16,
            }}
          >
            {/* Card 1: BYOK */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                padding: '20px 22px',
                boxSizing: 'border-box',
                borderRadius: 18,
                backgroundColor: '#ffffff',
                border: '1px solid rgba(15, 23, 42, 0.09)',
                boxShadow: '0 10px 30px -12px rgba(15, 40, 80, 0.08)',
                gap: 8,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span
                  style={{
                    fontSize: 19,
                    fontWeight: 700,
                    color: '#0F172A',
                  }}
                >
                  {isZh ? '自带密钥（BYOK）' : 'Bring Your Own Key'}
                </span>
                <span
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: '#64748B',
                  }}
                >
                  {isZh ? '永久免费' : 'Free forever'}
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  fontSize: 15,
                  fontWeight: 400,
                  lineHeight: 1.48,
                  color: '#475569',
                }}
              >
                {isZh
                  ? '自由接入 OpenAI、Claude、Gemini 或本地 Ollama'
                  : 'Connect OpenAI, Claude, Gemini, or local Ollama'}
              </div>
            </div>

            {/* Card 2: Everywhere Cloud */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                padding: '20px 22px',
                boxSizing: 'border-box',
                borderRadius: 18,
                backgroundColor: 'rgba(239, 246, 255, 0.94)',
                border: '1px solid rgba(15, 111, 224, 0.24)',
                boxShadow: '0 14px 36px -14px rgba(15, 111, 224, 0.16)',
                gap: 8,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span
                  style={{
                    fontSize: 19,
                    fontWeight: 700,
                    color: '#0F172A',
                  }}
                >
                  Everywhere Cloud
                </span>
                <span
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: '#0F6FE0',
                  }}
                >
                  {isZh ? '开箱即用' : 'Zero setup'}
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  fontSize: 15,
                  fontWeight: 400,
                  lineHeight: 1.48,
                  color: '#334155',
                }}
              >
                {isZh
                  ? '内置前沿大模型，无需配置，按工作流灵活订阅'
                  : 'Frontier models built in with flexible workflow tiers'}
              </div>
            </div>
          </div>
        )}
      </div>

      <LightFooter url={footerUrl} />
    </div>,
    {
      width: OG_WIDTH,
      height: OG_HEIGHT,
      fonts,
    }
  );
}

export interface DocsOgOptions {
  lang: string;
  title: string;
  description?: string;
  url?: string;
}

export async function createDocsOgResponse(options: DocsOgOptions) {
  const { lang, title, description, url } = options;
  const isZh = lang === 'zh';

  const cleanTitle = truncateText(title, isZh ? 34 : 70);
  const cleanDescription = truncateText(description, isZh ? 76 : 155);
  const titleFontSize = getDocsTitleSize(cleanTitle);

  const sectionLabel = isZh ? '文档' : 'Docs';
  const footerUrl = `everywhere.sylinko.com${url ?? `/${lang}/docs`}`;

  const fonts =
    isZh || /[^\u0000-\u00ff]/.test(cleanTitle + cleanDescription)
      ? bilingual
      : latin;

  return renderCard(
    <div
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: OG_WIDTH,
        height: OG_HEIGHT,
        padding: '44px 64px 104px 64px',
        boxSizing: 'border-box',
        backgroundColor: '#F3F8FF',
        color: '#0F172A',
        fontFamily: '"Noto Sans", "Noto Sans SC", sans-serif',
        overflow: 'hidden',
      }}
    >
      <LightSkyBackdrop />
      <LightHeader section={sectionLabel} />

      {/* Middle row: Clean editorial title & description */}
      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          width: 1020,
          gap: 22,
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: titleFontSize,
            fontWeight: 700,
            lineHeight: 1.18,
            letterSpacing: '-0.03em',
            color: '#0F172A',
          }}
        >
          {cleanTitle}
        </div>
        {cleanDescription ? (
          <div
            style={{
              display: 'flex',
              fontSize: 25,
              fontWeight: 400,
              lineHeight: 1.5,
              color: '#475569',
              maxWidth: 940,
            }}
          >
            {cleanDescription}
          </div>
        ) : null}
      </div>

      <LightFooter url={footerUrl} />
    </div>,
    {
      width: OG_WIDTH,
      height: OG_HEIGHT,
      fonts,
    }
  );
}
