import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronsLeft,
  ChevronsRight,
  Download,
  ExternalLink,
  FileDown,
  Maximize2,
  Pause,
  Play,
  Share2,
  Sparkles,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { CATALOG_CHAPTERS } from '../../data/astroData';

const TOTAL_PAGES = 146;
const PDF_URL = '/catalogs/astro-masonry-product-catalog.pdf';
const pageUrl = (n) => `/images/flipbook/page-${String(n).padStart(3, '0')}.webp`;
const CHAPTERS = [{ num: '00', name: 'Cover', page: 'p. 1' }, ...CATALOG_CHAPTERS];
const parsePageNum = (pageStr) => parseInt(pageStr.replace(/[^0-9]/g, ''), 10) || 1;

function CatalogShowcaseLeaf({ isBackCover = false, onOpenNext }) {
  return (
    <div className="blueprint-grid relative flex aspect-[11/8.5] max-h-[68vh] w-full flex-col justify-between overflow-hidden bg-white p-5 text-navy sm:p-8">
      {/* Top Blue Hardcover Accent Bar */}
      <span className="absolute left-0 right-0 top-0 h-1.5 bg-gradient-to-r from-navy via-astro to-sky" />

      {/* Header */}
      <div className="flex items-center justify-between gap-2 border-b border-navy/15 pb-3 pt-1 font-mono text-[10px] font-black uppercase tracking-[0.2em]">
        <span className="inline-flex items-center gap-2 text-astro">
          <span className="h-2 w-2 bg-astro" />
          <span>{isBackCover ? 'Catalog Summary' : '2026 Catalog Showcase'}</span>
        </span>
        <span className="text-navy/55">Deer Park, NY</span>
      </div>

      {/* Center Logo & Editorial Summary */}
      <div className="my-auto flex flex-col items-center px-2 py-4 text-center sm:px-6">
        <img
          src="/images/astro-logo.png"
          alt="ASTRO Precast Concrete Manufacturing"
          className="h-14 w-auto object-contain sm:h-20"
        />

        <span className="mt-4 h-[2px] w-12 bg-astro" />

        <h3 className="mt-4 font-display text-xl font-black uppercase leading-tight tracking-tight text-navy sm:text-2xl xl:text-[1.85rem]">
          {isBackCover ? (
            <>
              End Of <span className="text-astro">Specification Book</span>
            </>
          ) : (
            <>
              Precast Product <span className="text-astro">Catalog Showcase</span>
            </>
          )}
        </h3>

        <p className="mt-2.5 max-w-sm text-xs font-medium leading-relaxed text-navy/70 sm:text-sm">
          {isBackCover
            ? 'Thank you for reviewing our 2026 precast catalog. Contact our Deer Park estimating desk for custom knockouts, submittals, and crane-boom quotes.'
            : '146 full-scale engineering sheets covering catch basins, leaching galleys, septic & grease tanks, domes, circular rings, slabs & retaining blocks.'}
        </p>

        {/* Mini Spec Chips */}
        <div className="mt-5 grid w-full max-w-sm grid-cols-3 divide-x divide-navy/15 border border-navy/15 bg-canvas/70">
          <div className="px-2 py-2.5">
            <span className="block font-display text-base font-black leading-none text-navy sm:text-lg">
              146
            </span>
            <span className="mt-1 block font-mono text-[8.5px] font-bold uppercase tracking-wider text-astro">
              Sheets
            </span>
          </div>
          <div className="px-2 py-2.5">
            <span className="block font-display text-base font-black leading-none text-navy sm:text-lg">
              16
            </span>
            <span className="mt-1 block font-mono text-[8.5px] font-bold uppercase tracking-wider text-astro">
              Chapters
            </span>
          </div>
          <div className="px-2 py-2.5">
            <span className="block font-display text-base font-black leading-none text-navy sm:text-lg">
              HS20
            </span>
            <span className="mt-1 block font-mono text-[8.5px] font-bold uppercase tracking-wider text-astro">
              4,000 PSI
            </span>
          </div>
        </div>
      </div>

      {/* Footer Flyleaf Info */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-navy/15 pt-3 font-mono text-[9.5px] font-bold uppercase tracking-wider text-navy/65">
        <span>(631) 667-3300 · ASTM / AASHTO</span>
        {onOpenNext && (
          <button
            type="button"
            onClick={onOpenNext}
            className="cursor-pointer font-black text-astro transition hover:text-navy"
          >
            {isBackCover ? '← Previous Spread' : 'Open Catalog →'}
          </button>
        )}
      </div>

      {/* Center Book Gutter Shadow */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-navy-deep/20 via-navy-deep/5 to-transparent" />
    </div>
  );
}

export default function CatalogFlipbookSection() {
  const [currentPage, setCurrentPage] = useState(2);
  const [viewMode, setViewMode] = useState('spread'); // 'spread' | 'single'
  const [effectMode, setEffectMode] = useState('leaf'); // 'leaf' | 'blueprint'
  const [autoPlay, setAutoPlay] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [jumpInput, setJumpInput] = useState('');
  const [fullscreen, setFullscreen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [flipState, setFlipState] = useState({ dir: null, key: 0, ghostImg: null });

  const isClosedFront = viewMode === 'spread' && currentPage <= 1;
  const leftPage =
    viewMode === 'single'
      ? currentPage
      : isClosedFront
        ? 1
        : currentPage % 2 === 0
          ? currentPage
          : currentPage - 1;

  const rightPage =
    viewMode === 'spread' && !isClosedFront && leftPage < TOTAL_PAGES ? leftPage + 1 : null;

  const isClosedBack = viewMode === 'spread' && !isClosedFront && !rightPage && leftPage === TOTAL_PAGES;
  const hasCompanionLeft = viewMode === 'spread' && !rightPage;
  const spreadCount = Math.ceil((TOTAL_PAGES - 1) / 2) + 1;

  const activeChapter =
    [...CHAPTERS]
      .reverse()
      .find((ch) => parsePageNum(ch.page) <= (rightPage || leftPage)) || CHAPTERS[0];

  const leftStackPx = isClosedFront ? 0 : Math.max(4, Math.min(18, Math.round((leftPage / TOTAL_PAGES) * 18)));
  const rightStackPx = isClosedBack ? 0 : Math.max(4, Math.min(18, Math.round(((TOTAL_PAGES - (rightPage || leftPage)) / TOTAL_PAGES) * 18)));

  useEffect(() => {
    [leftPage - 2, leftPage - 1, leftPage + 2, leftPage + 3].forEach((p) => {
      if (p >= 1 && p <= TOTAL_PAGES) {
        const img = new Image();
        img.src = pageUrl(p);
      }
    });
  }, [leftPage]);

  useEffect(() => {
    if (!autoPlay) return undefined;
    const timer = setInterval(() => {
      setCurrentPage((prev) => {
        const next = viewMode === 'single' ? prev + 1 : prev <= 1 ? 2 : prev + 2;
        if (next > TOTAL_PAGES) return 1;
        setFlipState((fs) => ({
          dir: 'next',
          key: fs.key + 1,
          ghostImg: pageUrl(Math.min(TOTAL_PAGES, prev)),
        }));
        return next;
      });
    }, 4500);
    return () => clearInterval(timer);
  }, [autoPlay, viewMode]);

  const goToPage = (target, forcedDir = null) => {
    const clamped = Math.max(1, Math.min(TOTAL_PAGES, target));
    if (clamped === currentPage) return;
    const dir = forcedDir || (clamped > currentPage ? 'next' : 'prev');
    const ghostPage = dir === 'next' ? rightPage || leftPage : leftPage;
    setFlipState((prev) => ({
      dir,
      key: prev.key + 1,
      ghostImg: pageUrl(ghostPage),
    }));
    setZoomed(false);
    setCurrentPage(clamped);
  };

  const stepPrev = () => {
    if (viewMode === 'single') goToPage(currentPage - 1, 'prev');
    else goToPage(leftPage <= 2 ? 1 : leftPage - 2, 'prev');
  };

  const stepNext = () => {
    if (viewMode === 'single') goToPage(currentPage + 1, 'next');
    else goToPage(isClosedFront ? 2 : leftPage + 2, 'next');
  };

  const handleJump = (e) => {
    e.preventDefault();
    const num = parseInt(jumpInput, 10);
    if (!Number.isNaN(num)) {
      goToPage(num);
      setJumpInput('');
    }
  };

  const handleKeyDown = (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    if (e.key === 'ArrowRight') stepNext();
    else if (e.key === 'ArrowLeft') stepPrev();
    else if (e.key === 'Escape' && fullscreen) setFullscreen(false);
  };

  const handleShare = () => {
    const url = `${window.location.origin}/catalogs?page=${leftPage}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const thumbStart = Math.max(1, Math.min(TOTAL_PAGES - 11, leftPage - 4));
  const thumbPages = Array.from({ length: 12 }, (_, i) => thumbStart + i);

  return (
    <section
      id="catalog-flipbook"
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      className="blueprint-grid-dark relative w-full select-none overflow-hidden border-b-2 border-astro bg-navy-deep py-12 text-white focus:outline-none sm:py-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(0, 114, 206, 0.22) 0%, rgba(0, 34, 72, 0) 68%)',
        }}
      />

      <span aria-hidden="true" className="pointer-events-none absolute left-3 top-3 font-mono text-xs text-sky-300/40">+</span>
      <span aria-hidden="true" className="pointer-events-none absolute right-3 top-3 font-mono text-xs text-sky-300/40">+</span>
      <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 font-mono text-xs text-sky-300/40">+</span>
      <span aria-hidden="true" className="pointer-events-none absolute bottom-3 right-3 font-mono text-xs text-sky-300/40">+</span>

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        {/* Horizontal Flipbook Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-5 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 border-l-2 border-sky bg-white/10 px-3 py-1 font-mono text-[10.5px] font-black uppercase tracking-[0.2em] text-sky-200">
              <BookOpen className="h-3.5 w-3.5 text-sky" />
              <span>EDITION 02 · HORIZONTAL 2-PAGE FLIPBOOK</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-black uppercase leading-none tracking-tight text-white sm:text-4xl">
              ASTRO Precast &amp; <span className="text-sky-300">Masonry Catalog.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-4 border border-white/20 bg-navy/85 px-4 py-2 font-mono text-xs">
              <div>
                <span className="text-base font-black text-white">{TOTAL_PAGES}</span>{' '}
                <span className="text-[10px] font-bold uppercase text-sky-200/75">Pages</span>
              </div>
              <span className="h-4 w-px bg-white/20" />
              <div>
                <span className="text-base font-black text-sky-300">{spreadCount}</span>{' '}
                <span className="text-[10px] font-bold uppercase text-sky-200/75">Spreads</span>
              </div>
              <span className="h-4 w-px bg-white/20" />
              <div>
                <span className="text-base font-black text-white">11×8.5</span>{' '}
                <span className="text-[10px] font-bold uppercase text-sky-200/75">Horizontal</span>
              </div>
            </div>

            <a
              href="https://heyzine.com/flip-book/3d0f4b59a2.html"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 border border-white/25 bg-white/5 px-3.5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-wider text-sky-200 transition hover:border-sky hover:bg-astro hover:text-white"
            >
              <span>Heyzine</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Horizontal Chapter Jump Tabs */}
        <div className="mt-4 flex items-center gap-1.5 overflow-x-auto pb-2 [scrollbar-width:thin]">
          {CHAPTERS.map((ch) => {
            const targetPage = parsePageNum(ch.page);
            const isCurrent = activeChapter.num === ch.num;
            return (
              <button
                key={ch.num}
                type="button"
                onClick={() => goToPage(targetPage)}
                className={`shrink-0 cursor-pointer border px-3 py-1.5 font-mono text-[11px] font-black uppercase transition ${
                  isCurrent
                    ? 'border-sky bg-astro text-white'
                    : 'border-white/15 bg-white/[0.06] text-white/75 hover:border-sky/60 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className={isCurrent ? 'text-sky-200' : 'text-sky-300'}>{ch.num}</span>{' '}
                {ch.name}{' '}
                <span className={isCurrent ? 'text-white/80' : 'text-white/45'}>{ch.page}</span>
              </button>
            );
          })}
        </div>

        {/* Horizontal Hardcover Spread Reading Stage */}
        <div className="mt-3 border border-white/20 bg-[#001730]/95 p-3 shadow-[0_28px_70px_-20px_rgba(0,0,0,0.75)] sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em]">
            <span className="text-sky-200/80">
              {rightPage
                ? `Open Spread · Pages ${leftPage}–${rightPage} of ${TOTAL_PAGES}`
                : isClosedFront
                  ? `Front Cover · Page 1 of ${TOTAL_PAGES}`
                  : isClosedBack
                    ? `Back Cover · Page ${TOTAL_PAGES} of ${TOTAL_PAGES}`
                    : `Single Sheet · Page ${leftPage} of ${TOTAL_PAGES}`}
            </span>
            <span className="inline-flex items-center gap-2 font-black text-sky-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {activeChapter.num} · {activeChapter.name}
              </span>
            </span>
          </div>

          {autoPlay && (
            <div className="mb-3 h-1 w-full overflow-hidden bg-white/10">
              <div
                key={`hz-auto-${currentPage}`}
                className="hero-step-timer h-full bg-gradient-to-r from-astro to-sky"
                style={{ animationDuration: '4500ms' }}
              />
            </div>
          )}

          <div className="relative flex items-center justify-center py-2">
            <button
              type="button"
              onClick={stepPrev}
              disabled={leftPage <= 1}
              aria-label="Previous spread"
              className="absolute left-0 z-30 hidden h-12 w-10 cursor-pointer items-center justify-center border border-white/25 bg-navy/90 text-white shadow-lg transition hover:border-sky hover:bg-astro disabled:opacity-25 lg:flex"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>

            <div
              className={`relative mx-auto flex w-full items-stretch justify-center transition-all duration-300 ${
                rightPage || hasCompanionLeft ? 'max-w-[92rem]' : 'max-w-[54rem]'
              }`}
            >
              {(leftStackPx > 0 || hasCompanionLeft) && (rightPage || hasCompanionLeft) && (
                <div
                  aria-hidden="true"
                  style={{ width: `${Math.max(hasCompanionLeft ? 6 : 0, leftStackPx)}px` }}
                  className="paper-stack-left hidden shrink-0 sm:block"
                />
              )}

              <div className="relative flex-1 overflow-hidden border border-white/40 bg-white shadow-[0_24px_60px_-16px_rgba(0,0,0,0.85)]">
                <div
                  key={`hz-${flipState.key}`}
                  className={`animate-spread-reveal grid w-full ${
                    rightPage || hasCompanionLeft ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
                  }`}
                >
                  {hasCompanionLeft ? (
                    <>
                      <CatalogShowcaseLeaf
                        isBackCover={isClosedBack}
                        onOpenNext={isClosedBack ? stepPrev : stepNext}
                      />
                      <button
                        type="button"
                        onClick={zoomed ? () => setZoomed(false) : isClosedBack ? stepPrev : stepNext}
                        className={`group relative block w-full overflow-hidden border-t border-navy/10 bg-white text-left focus:outline-none md:border-l md:border-t-0 ${
                          zoomed ? 'cursor-zoom-out' : 'cursor-pointer'
                        }`}
                      >
                        <img
                          src={pageUrl(leftPage)}
                          alt={`ASTRO Catalog Page ${leftPage}`}
                          decoding="async"
                          className={`aspect-[11/8.5] max-h-[68vh] w-full bg-white object-contain transition-transform duration-300 ${
                            zoomed ? 'scale-150' : 'scale-100'
                          }`}
                        />
                        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-navy-deep/18 via-navy-deep/5 to-transparent" />
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={zoomed ? () => setZoomed(false) : stepPrev}
                        className={`group relative block w-full overflow-hidden bg-white text-left focus:outline-none ${
                          zoomed ? 'cursor-zoom-out' : 'cursor-pointer'
                        }`}
                      >
                        <img
                          src={pageUrl(leftPage)}
                          alt={`ASTRO Catalog Page ${leftPage}`}
                          decoding="async"
                          className={`aspect-[11/8.5] max-h-[68vh] w-full bg-white object-contain transition-transform duration-300 ${
                            zoomed ? 'scale-150' : 'scale-100'
                          }`}
                        />
                        {rightPage && (
                          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-navy-deep/20 via-navy-deep/5 to-transparent" />
                        )}
                      </button>

                      {rightPage && (
                        <button
                          type="button"
                          onClick={zoomed ? () => setZoomed(false) : stepNext}
                          className={`group relative block w-full overflow-hidden border-t border-navy/10 bg-white text-left focus:outline-none md:border-l md:border-t-0 ${
                            zoomed ? 'cursor-zoom-out' : 'cursor-pointer'
                          }`}
                        >
                          <img
                            src={pageUrl(rightPage)}
                            alt={`ASTRO Catalog Page ${rightPage}`}
                            decoding="async"
                            className={`aspect-[11/8.5] max-h-[68vh] w-full bg-white object-contain transition-transform duration-300 ${
                              zoomed ? 'scale-150' : 'scale-100'
                            }`}
                          />
                          <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-navy-deep/18 via-navy-deep/5 to-transparent" />
                        </button>
                      )}
                    </>
                  )}
                </div>

                {effectMode === 'leaf' && flipState.dir && flipState.ghostImg && rightPage && (
                  <div
                    key={`hz-leaf-${flipState.key}`}
                    onAnimationEnd={() => setFlipState((prev) => ({ ...prev, dir: null }))}
                    className={`pointer-events-none absolute bottom-0 top-0 hidden w-1/2 bg-white shadow-2xl md:block ${
                      flipState.dir === 'next'
                        ? 'animate-flip-next right-0 border-l border-navy/20'
                        : 'animate-flip-prev left-0 border-r border-navy/20'
                    }`}
                  >
                    <img src={flipState.ghostImg} alt="" className="h-full w-full object-contain" />
                    <div
                      className={`pointer-events-none absolute inset-0 ${
                        flipState.dir === 'next'
                          ? 'bg-gradient-to-r from-navy-deep/20 via-transparent to-navy-deep/8'
                          : 'bg-gradient-to-l from-navy-deep/20 via-transparent to-navy-deep/8'
                      }`}
                    />
                  </div>
                )}

                {effectMode === 'blueprint' && flipState.dir && (
                  <div
                    key={`hz-bp-${flipState.key}`}
                    onAnimationEnd={() => setFlipState((prev) => ({ ...prev, dir: null }))}
                    className={`bp-roller-bar ${flipState.dir === 'prev' ? 'is-prev' : ''}`}
                  />
                )}
              </div>

              {rightStackPx > 0 && rightPage && (
                <div
                  aria-hidden="true"
                  style={{ width: `${rightStackPx}px` }}
                  className="paper-stack-right hidden shrink-0 sm:block"
                />
              )}
            </div>

            <button
              type="button"
              onClick={stepNext}
              disabled={(rightPage || leftPage) >= TOTAL_PAGES}
              aria-label="Next spread"
              className="absolute right-0 z-30 hidden h-12 w-10 cursor-pointer items-center justify-center border border-white/25 bg-navy/90 text-white shadow-lg transition hover:border-sky hover:bg-astro disabled:opacity-25 lg:flex"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>

          {/* Control Bar */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex divide-x divide-white/15 border border-white/25 bg-navy">
                <button
                  type="button"
                  onClick={() => goToPage(1, 'prev')}
                  disabled={leftPage <= 1}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center text-white hover:bg-astro disabled:opacity-30"
                >
                  <ChevronsLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={stepPrev}
                  disabled={leftPage <= 1}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center text-white hover:bg-astro disabled:opacity-30"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={stepNext}
                  disabled={(rightPage || leftPage) >= TOTAL_PAGES}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center text-white hover:bg-astro disabled:opacity-30"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => goToPage(TOTAL_PAGES, 'next')}
                  disabled={(rightPage || leftPage) >= TOTAL_PAGES}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center text-white hover:bg-astro disabled:opacity-30"
                >
                  <ChevronsRight className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleJump} className="flex items-center">
                <input
                  type="number"
                  min={1}
                  max={TOTAL_PAGES}
                  value={jumpInput}
                  onChange={(e) => setJumpInput(e.target.value)}
                  placeholder="1–146"
                  className="h-9 w-20 border border-white/25 bg-navy px-2.5 font-mono text-xs text-white placeholder:text-white/45 focus:border-sky focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-9 cursor-pointer border border-l-0 border-white/25 bg-white/10 px-3 font-mono text-[10.5px] font-black uppercase text-white hover:bg-astro"
                >
                  Go
                </button>
              </form>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex border border-white/25 bg-navy p-0.5 font-mono text-[10px] font-black uppercase">
                <button
                  type="button"
                  onClick={() => setEffectMode('leaf')}
                  className={`cursor-pointer px-2.5 py-1.5 transition ${
                    effectMode === 'leaf' ? 'bg-astro text-white' : 'text-sky-200/75 hover:text-white'
                  }`}
                >
                  3D Leaf
                </button>
                <button
                  type="button"
                  onClick={() => setEffectMode('blueprint')}
                  className={`cursor-pointer px-2.5 py-1.5 transition ${
                    effectMode === 'blueprint' ? 'bg-astro text-white' : 'text-sky-200/75 hover:text-white'
                  }`}
                >
                  Blueprint Roll
                </button>
              </div>

              <button
                type="button"
                onClick={() => setViewMode((m) => (m === 'spread' ? 'single' : 'spread'))}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 border border-white/25 bg-navy px-3 font-mono text-[10.5px] font-bold uppercase text-white hover:border-sky hover:bg-astro"
              >
                <BookOpen className="h-3.5 w-3.5 text-sky-300" />
                <span>{viewMode === 'spread' ? 'Single' : 'Spread'}</span>
              </button>

              <button
                type="button"
                onClick={() => setAutoPlay((p) => !p)}
                className={`inline-flex h-9 cursor-pointer items-center gap-1.5 border px-3 font-mono text-[10.5px] font-bold uppercase transition ${
                  autoPlay ? 'border-sky bg-astro text-white' : 'border-white/25 bg-navy text-white hover:border-sky'
                }`}
              >
                {autoPlay ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span>{autoPlay ? 'Pause' : 'Auto'}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className={`flex h-9 w-9 cursor-pointer items-center justify-center border ${
                  zoomed ? 'border-sky bg-astro text-white' : 'border-white/25 bg-navy text-white hover:border-sky'
                }`}
              >
                {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex h-9 cursor-pointer items-center gap-1 border border-white/25 bg-navy px-2.5 font-mono text-[10.5px] font-bold uppercase text-white hover:border-sky"
              >
                {copiedLink ? <Check className="h-3.5 w-3.5 text-sky-300" /> : <Share2 className="h-3.5 w-3.5" />}
                <span className="hidden xl:inline">{copiedLink ? 'Copied' : 'Share'}</span>
              </button>

              <a
                href={pageUrl(leftPage)}
                download={`astro-catalog-page-${leftPage}.webp`}
                className="inline-flex h-9 items-center gap-1 border border-white/25 bg-navy px-2.5 font-mono text-[10.5px] font-bold uppercase text-white hover:border-sky"
              >
                <Download className="h-3.5 w-3.5" />
                <span className="hidden xl:inline">Sheet</span>
              </a>

              <a
                href={PDF_URL}
                download="astro-masonry-product-catalog.pdf"
                className="btn-foundry-chamfer inline-flex h-9 items-center gap-1.5 bg-sky px-3.5 font-mono text-[10.5px] font-black uppercase text-navy-deep hover:bg-white"
              >
                <FileDown className="h-3.5 w-3.5" />
                <span>Full PDF</span>
              </a>

              <button
                type="button"
                onClick={() => setFullscreen(true)}
                aria-label="Fullscreen catalog viewer"
                className="flex h-9 w-9 cursor-pointer items-center justify-center border border-white/25 bg-navy text-white hover:border-sky hover:bg-astro"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Sliding 12-Page Thumbnail Filmstrip */}
        <div className="mt-4 grid grid-cols-6 gap-2 sm:grid-cols-12">
          {thumbPages.map((pNum) => {
            const isActive = pNum === leftPage || pNum === rightPage;
            return (
              <button
                key={`hz-thumb-${pNum}`}
                type="button"
                onClick={() => goToPage(pNum)}
                className={`relative cursor-pointer overflow-hidden border bg-white p-0.5 transition ${
                  isActive
                    ? 'border-sky ring-2 ring-sky'
                    : 'border-white/20 opacity-65 hover:border-white hover:opacity-100'
                }`}
              >
                <img
                  src={pageUrl(pNum)}
                  alt={`Page ${pNum}`}
                  className="aspect-[11/8.5] w-full object-contain"
                />
                <span
                  className={`absolute bottom-0 right-0 px-1 py-0.5 font-mono text-[8.5px] font-black leading-none ${
                    isActive ? 'bg-astro text-white' : 'bg-navy/85 text-white'
                  }`}
                >
                  {pNum}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Theater Modal */}
      {fullscreen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-[#001329]/98 p-4 text-white sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-3">
            <span className="font-display text-sm font-black uppercase sm:text-base">
              ASTRO Catalog — {rightPage ? `Pages ${leftPage}–${rightPage}` : `Page ${leftPage}`} / {TOTAL_PAGES}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={stepPrev}
                disabled={leftPage <= 1}
                className="flex h-9 w-9 cursor-pointer items-center justify-center border border-white/25 bg-white/10 hover:bg-astro disabled:opacity-30"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={stepNext}
                disabled={(rightPage || leftPage) >= TOTAL_PAGES}
                className="flex h-9 w-9 cursor-pointer items-center justify-center border border-white/25 bg-white/10 hover:bg-astro disabled:opacity-30"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setFullscreen(false)}
                aria-label="Close fullscreen reader"
                className="flex h-9 w-9 cursor-pointer items-center justify-center border border-white/25 bg-white/10 hover:bg-astro"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="mt-4 flex flex-1 items-center justify-center overflow-hidden">
            <div
              className={`grid max-h-[84vh] w-full max-w-[95rem] overflow-hidden bg-white shadow-2xl ${
                rightPage || hasCompanionLeft ? 'grid-cols-1 md:grid-cols-2' : 'max-w-4xl grid-cols-1'
              }`}
            >
              {hasCompanionLeft ? (
                <>
                  <CatalogShowcaseLeaf isBackCover={isClosedBack} />
                  <img
                    src={pageUrl(leftPage)}
                    alt={`Page ${leftPage}`}
                    className="max-h-[84vh] w-full border-t border-navy/15 object-contain md:border-l md:border-t-0"
                  />
                </>
              ) : (
                <>
                  <img src={pageUrl(leftPage)} alt={`Page ${leftPage}`} className="max-h-[84vh] w-full object-contain" />
                  {rightPage && (
                    <img
                      src={pageUrl(rightPage)}
                      alt={`Page ${rightPage}`}
                      className="max-h-[84vh] w-full border-t border-navy/15 object-contain md:border-l md:border-t-0"
                    />
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
