'use client';

import { useEffect, useRef } from 'react';
import { DynamicLink } from 'fumadocs-core/dynamic-link';
import { HeroDownloadButton } from './hero-download-button';

export interface MeadowHeroContent {
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  downloadLabel: string;
  quickStartLabel: string;
  watchDemoLabel: string;
  platformNote: string;
  demoUrl: string;
  imageAlt: string;
}

interface GlyphParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  char: string;
  size: number;
  phase: number;
  speed: number;
  maxAlpha: number;
  tint: 'cyan' | 'white';
}

interface BreezeMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
  speed: number;
  maxAlpha: number;
  warm: boolean;
}

const GLYPHS = ['0', '1', 'X', '#'] as const;

function createGlyphParticles(width: number, height: number): GlyphParticle[] {
  // Scatter sparse digital glyphs along the outer sky flanks so the central text stays clean.
  const count = width < 640 ? 14 : 26;
  return Array.from({ length: count }, (_, i) => {
    const isLeftFlank = i % 2 === 0;
    const bandFrac = ((i * 37 + 13) % 100) / 100;
    const xFrac = isLeftFlank ? 0.04 + bandFrac * 0.22 : 0.74 + bandFrac * 0.22;

    return {
      x: xFrac * width,
      y: (0.09 + ((i * 41 + 11) % 46) / 100) * height,
      vx: 3.2 + (i % 4) * 1.4,
      vy: ((i % 3) - 1) * 0.9,
      char: GLYPHS[i % GLYPHS.length],
      size: 11 + (i % 3) * 1.5,
      phase: (i * 0.7) % (Math.PI * 2),
      speed: 0.45 + (i % 5) * 0.14,
      maxAlpha: 0.08 + (i % 4) * 0.045,
      tint: i % 3 === 0 ? 'cyan' : 'white',
    };
  });
}

function createBreezeMotes(width: number, height: number): BreezeMote[] {
  const count = width < 640 ? 18 : 28;
  return Array.from({ length: count }, (_, i) => ({
    x: (((i * 67 + 29) % 100) / 100) * width,
    y: (0.5 + ((i * 37 + 7) % 40) / 100) * height,
    vx: 10 + (i % 6) * 3.2,
    vy: -(3.2 + (i % 4) * 1.6),
    radius: 1.4 + (i % 3) * 0.85,
    phase: (i * 1.1) % (Math.PI * 2),
    speed: 0.65 + (i % 4) * 0.2,
    maxAlpha: 0.22 + (i % 4) * 0.11,
    warm: i % 4 !== 0,
  }));
}

function MeadowAtmosphereCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    let prefersReduced = motionQuery?.matches ?? false;
    let isVisible = true;
    let rafId: number | null = null;
    let width = canvas.clientWidth;
    let height = canvas.clientHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let glyphs = createGlyphParticles(width, height);
    let motes = createBreezeMotes(width, height);

    let pointerTargetX = 0;
    let pointerTargetY = 0;
    let pointerX = 0;
    let pointerY = 0;

    const drawFrame = (now: number, dtSec: number) => {
      if (width === 0 || height === 0) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const time = now * 0.001;
      pointerX += (pointerTargetX - pointerX) * Math.min(1, dtSec * 4 + 0.08);
      pointerY += (pointerTargetY - pointerY) * Math.min(1, dtSec * 4 + 0.08);

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (const g of glyphs) {
        if (dtSec > 0) {
          g.x += g.vx * dtSec;
          g.y += g.vy * dtSec;
          if (g.x > width + 24) g.x = -24;
          if (g.y < height * 0.07) g.y = height * 0.55;
          if (g.y > height * 0.57) g.y = height * 0.09;
        }
        const breath =
          0.35 + 0.65 * (0.5 + 0.5 * Math.sin(time * g.speed + g.phase));
        const alpha = g.maxAlpha * breath;
        const px = g.x + pointerX * 10;
        const py = g.y + pointerY * 6;

        ctx.font = `500 ${g.size}px ui-monospace, SFMono-Regular, Menlo, monospace`;
        ctx.fillStyle =
          g.tint === 'cyan'
            ? `rgba(186, 238, 255, ${alpha.toFixed(3)})`
            : `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.fillText(g.char, px, py);
      }

      for (const m of motes) {
        if (dtSec > 0) {
          m.x += m.vx * dtSec;
          m.y += m.vy * dtSec;
          if (m.x > width + 20) m.x = -20;
          if (m.y < height * 0.44) {
            m.y = height * (0.76 + ((m.phase * 17) % 16) / 100);
          }
        }
        const shimmer =
          0.4 + 0.6 * (0.5 + 0.5 * Math.sin(time * m.speed + m.phase));
        const alpha = m.maxAlpha * shimmer;
        const px = m.x + pointerX * 16;
        const py = m.y + pointerY * 9;

        const glow = ctx.createRadialGradient(
          px,
          py,
          0,
          px,
          py,
          m.radius * 3.4
        );
        if (m.warm) {
          glow.addColorStop(0, `rgba(254, 249, 210, ${alpha.toFixed(3)})`);
          glow.addColorStop(
            0.45,
            `rgba(232, 250, 176, ${(alpha * 0.5).toFixed(3)})`
          );
          glow.addColorStop(1, 'rgba(232, 250, 176, 0)');
        } else {
          glow.addColorStop(0, `rgba(218, 248, 255, ${alpha.toFixed(3)})`);
          glow.addColorStop(1, 'rgba(218, 248, 255, 0)');
        }
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(px, py, m.radius * 3.4, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      if (width === 0 || height === 0) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      glyphs = createGlyphParticles(width, height);
      motes = createBreezeMotes(width, height);
      drawFrame(performance.now(), 0);
    };

    let lastTime = performance.now();
    const tick = (now: number) => {
      if (prefersReduced || !isVisible) {
        rafId = null;
        return;
      }
      const dtSec = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      drawFrame(now, dtSec);
      rafId = window.requestAnimationFrame(tick);
    };

    const syncLoop = () => {
      if (prefersReduced || !isVisible) {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
        drawFrame(performance.now(), 0);
        return;
      }
      if (rafId === null) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || width === 0 || height === 0) return;
      const rect = canvas.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      pointerTargetX = Math.max(-1, Math.min(1, nx));
      pointerTargetY = Math.max(-1, Math.min(1, ny));
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      prefersReduced = e.matches;
      syncLoop();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
        syncLoop();
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(canvas);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    motionQuery?.addEventListener('change', onMotionChange);

    resize();
    syncLoop();

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      motionQuery?.removeEventListener('change', onMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 size-full"
    />
  );
}

export function MeadowHero({
  lang,
  content,
}: {
  lang: string;
  content: MeadowHeroContent;
}) {
  return (
    <section
      aria-label="Hero"
      className="relative isolate flex min-h-[760px] w-full flex-col overflow-hidden bg-[#1e5599] pb-40 sm:h-[94svh] sm:max-h-[980px] sm:min-h-[680px] sm:pb-0"
    >
      {/* Preload-discoverable HTML <picture> backdrop */}
      <picture className="pointer-events-none absolute inset-0 z-0 size-full">
        <source
          type="image/webp"
          srcSet="/home/hero-meadow-960.webp 960w, /home/hero-meadow-1600.webp 1536w"
          sizes="100vw"
        />
        <img
          src="/home/hero-meadow.jpg"
          alt={content.imageAlt}
          width={1536}
          height={1024}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="size-full object-cover object-[52%_72%] select-none sm:object-[50%_60%]"
        />
      </picture>

      {/* Upper-sky readability veil over bright clouds */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] bg-[linear-gradient(180deg,rgba(8,29,68,0.44)_0%,rgba(11,42,92,0.24)_38%,rgba(11,42,92,0.05)_58%,rgba(11,42,92,0)_74%)]"
      />

      {/* Living sky flank glyphs & meadow breeze motes */}
      <MeadowAtmosphereCanvas />

      {/* Horizon mist dissolving into pure #FFFFFF (light) or #09090B (dark) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-44 bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.62)_58%,#ffffff_100%)] sm:h-56 md:h-68 dark:bg-[linear-gradient(180deg,rgba(9,9,11,0)_0%,rgba(9,9,11,0.72)_58%,#09090b_100%)]"
      />

      {/* Open-sky headline and single primary CTA */}
      <div className="relative z-30 mx-auto flex w-full max-w-[1120px] flex-col items-center px-5 pt-32 text-center sm:px-8 sm:pt-36 md:pt-40">
        <h1 className="max-w-5xl text-3xl font-semibold tracking-[-0.03em] text-balance text-white drop-shadow-[0_4px_24px_rgba(7,26,64,0.42)] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.12]">
          <span className="block sm:whitespace-pre-line">
            {content.titleLine1}
          </span>
          <span className="mt-1 block sm:whitespace-pre-line">
            {content.titleLine2}
          </span>
        </h1>

        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-pretty text-white/95 drop-shadow-[0_2px_14px_rgba(7,26,64,0.48)] sm:text-[17px] sm:whitespace-pre-line">
          {content.subtitle}
        </p>

        <div className="relative mt-8 flex flex-col items-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-16 -inset-y-6 -z-10 bg-[radial-gradient(closest-side,rgba(7,26,64,0.34),rgba(7,26,64,0.14)_58%,transparent_100%)]"
          />

          <HeroDownloadButton
            label={content.downloadLabel}
            lang={lang}
            variant="sky"
          />

          <div className="mt-4 flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-white [text-shadow:0_1px_2px_rgba(6,22,54,0.75),0_2px_14px_rgba(6,22,54,0.62)]">
            <DynamicLink
              href="/[lang]/docs/installation"
              data-track-event="docs_get_started_click"
              data-track-section="hero"
              data-track-param-cta-id="hero_get_started"
              className="underline-offset-4 transition-opacity hover:underline hover:opacity-100"
            >
              {content.quickStartLabel}
            </DynamicLink>

            <a
              href={content.demoUrl}
              target="_blank"
              rel="noopener"
              data-track-event="hero_watch_demo_click"
              data-track-section="hero"
              className="underline-offset-4 transition-opacity hover:underline hover:opacity-100"
            >
              {content.watchDemoLabel}
            </a>
          </div>

          <p className="mt-2.5 text-[13px] font-medium text-white/95 [text-shadow:0_1px_2px_rgba(6,22,54,0.78),0_2px_12px_rgba(6,22,54,0.62)] sm:whitespace-pre-line">
            {content.platformNote}
          </p>
        </div>
      </div>
    </section>
  );
}
