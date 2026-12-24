import { useEffect, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Download,
  FileDown,
  Maximize2,
  Pause,
  Play,
  Share2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

const TOTAL_PAGES = 15;
const PDF_URL = '/catalogs/peg-product-catalogue.pdf';
const pageUrl = (n) => `/images/flipbook-peg/page-${String(n).padStart(3, '0')}.png`;

const PEG_CHAPTERS = [
  { num: '00', name: 'Cover', page: 1 },
  { num: '01', name: 'Product Categories', page: 2 },
  { num: '02', name: 'Box Culverts', page: 3 },
  { num: '03', name: 'Utility Vaults', page: 4 },
  { num: '04', name: 'Trenching Systems', page: 5 },
  { num: '05', name: 'Manholes & Risers', page: 6 },
  { num: '06', name: 'Retaining Walls', page: 7 },
  { num: '07', name: 'Custom Molds', page: 8 },
  { num: '08', name: '3-Side Interlock', page: 9 },
  { num: '09', name: '45° Interlock', page: 10 },
  { num: '10', name: 'Chamfer Trench', page: 11 },
  { num: '11', name: 'Shop Drawings & CAD', page: 12 },
  { num: '12', name: 'Concrete Pipe', page: 13 },
  { num: '13', name: 'Structural Eng.', page: 14 },
  { num: '14', name: 'Services & Contact', page: 15 },
];

export default function CalendarFlipbookSection() {
  const [currentPage, setCurrentPage] = useState(1);
  const [autoPlay, setAutoPlay] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [flipState, setFlipState] = useState({ dir: null, key: 0, ghostPage: null });

  const activeChapter =
    PEG_CHAPTERS.find((c) => c.page === currentPage) || PEG_CHAPTERS[0];

  // Preload adjacent calendar sheets
  useEffect(() => {
    [currentPage - 1, currentPage + 1, currentPage + 2].forEach((p) => {
      if (p >= 1 && p <= TOTAL_PAGES) {
        const img = new Image();
        img.src = pageUrl(p);
      }
    });
  }, [currentPage]);

  // Auto-flip timer
  useEffect(() => {
    if (!autoPlay) return undefined;
    const timer = setInterval(() => {
      setCurrentPage((prev) => {
        const next = prev >= TOTAL_PAGES ? 1 : prev + 1;
        setFlipState((fs) => ({ dir: 'next', key: fs.key + 1, ghostPage: prev }));
        return next;
      });
    }, 4200);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const goToPage = (target, forcedDir = null) => {
    const clamped = Math.max(1, Math.min(TOTAL_PAGES, target));
    if (clamped === currentPage) return;
    const dir = forcedDir || (clamped > currentPage ? 'next' : 'prev');
    setFlipState((fs) => ({
      dir,
      key: fs.key + 1,
      ghostPage: dir === 'next' ? currentPage : clamped,
    }));
    setZoomed(false);
    setCurrentPage(clamped);
  };

  const stepPrev = () => goToPage(currentPage <= 1 ? TOTAL_PAGES : currentPage - 1, 'prev');
  const stepNext = () => goToPage(currentPage >= TOTAL_PAGES ? 1 : currentPage + 1, 'next');

  const handleKeyDown = (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      stepNext();
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      stepPrev();
    } else if (e.key === 'Escape' && fullscreen) {
      setFullscreen(false);
    }
  };

  const handleShare = () => {
    const url = `${window.location.origin}/#calendar-flipbook`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <section
      id="calendar-flipbook"
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      className="blueprint-grid relative w-full select-none border-b-2 border-navy/15 bg-canvas py-12 text-navy focus:outline-none sm:py-14"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        {/* Section Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-navy/15 pb-5 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 border-l-2 border-astro bg-white px-3 py-1 font-mono text-[10.5px] font-black uppercase tracking-[0.2em] text-astro">
              <span>EDITION 01 · VERTICAL CALENDAR FLIPBOOK</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-black uppercase leading-none tracking-tight text-navy sm:text-4xl">
              Precast Engineering <span className="text-astro">Product Catalogue.</span>
            </h2>
            <p className="mt-2 max-w-2xl text-xs font-medium text-navy/75 sm:text-sm">
              Spiral-bound vertical wall-calendar flipbook—click sheets or press Up/Down arrows to flip each 8.5×11 specification page upward over the steel binder rings.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-4 border border-navy/15 bg-white px-4 py-2 font-mono text-xs">
              <div>
                <span className="text-base font-black text-navy">{TOTAL_PAGES}</span>{' '}
                <span className="text-[10px] font-bold uppercase text-navy/60">Sheets</span>
              </div>
              <span className="h-4 w-px bg-navy/15" />
              <div>
                <span className="text-base font-black text-astro">8.5×11</span>{' '}
                <span className="text-[10px] font-bold uppercase text-navy/60">Vertical</span>
              </div>
              <span className="h-4 w-px bg-navy/15" />
              <div>
                <span className="text-base font-black text-navy">Flip Up</span>{' '}
                <span className="text-[10px] font-bold uppercase text-navy/60">Calendar</span>
              </div>
            </div>

            <a
              href={PDF_URL}
              download="precast-engineering-product-catalogue.pdf"
              className="btn-foundry-chamfer inline-flex h-10 items-center gap-2 bg-navy px-4 font-mono text-[11px] font-black uppercase tracking-wider text-white transition hover:bg-astro"
            >
              <FileDown className="h-4 w-4" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        {/* Main 3-Column Calendar Desk Layout */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left 3 Cols: Vertical Binder Chapter Tabs (.vc-tabs style) */}
          <div className="flex flex-row gap-1.5 overflow-x-auto pb-2 lg:col-span-3 lg:flex-col lg:overflow-visible lg:pb-0">
            {PEG_CHAPTERS.map((ch) => {
              const isOn = ch.page === currentPage;
              return (
                <button
                  key={ch.num}
                  type="button"
                  onClick={() => goToPage(ch.page)}
                  className={`flex shrink-0 cursor-pointer items-center justify-between gap-2 border border-l-[5px] px-3 py-2 text-left font-display text-[11.5px] font-black uppercase tracking-tight transition-all duration-200 ${
                    isOn
                      ? 'border-astro bg-astro text-white shadow-md lg:translate-x-2'
                      : 'border-navy/15 border-l-astro bg-white text-navy hover:border-astro lg:hover:translate-x-1'
                  }`}
                >
                  <span className="truncate">{ch.name}</span>
                  <span
                    className={`shrink-0 px-1.5 py-0.5 font-mono text-[9.5px] font-black ${
                      isOn ? 'bg-white text-navy' : 'bg-navy text-white'
                    }`}
                  >
                    {ch.num}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Center 6 Cols: Hanging Spiral Wall-Calendar Flipbook Stage */}
          <div className="flex flex-col items-center lg:col-span-6">
            {/* Hanging Triangle Hook + Spiral Metal Coil Rings */}
            <div className="relative flex w-full max-w-[33rem] flex-col items-center">
              <div className="cal-hanger-hook -mb-1" aria-hidden="true" />
              <div className="cal-binder-rings relative z-20 w-full shadow-md" aria-hidden="true" />

              {/* Main Hanging Portrait Calendar Card */}
              <div className="relative w-full border-2 border-navy bg-white shadow-[0_28px_60px_-20px_rgba(0,34,72,0.45)]">
                {autoPlay && (
                  <div className="h-1 w-full overflow-hidden bg-navy/10">
                    <div
                      key={`cal-auto-${currentPage}`}
                      className="hero-step-timer h-full bg-astro"
                      style={{ animationDuration: '4200ms' }}
                    />
                  </div>
                )}

                {/* Underlying Active Sheet */}
                <button
                  type="button"
                  onClick={zoomed ? () => setZoomed(false) : stepNext}
                  title={zoomed ? 'Click to reset zoom' : 'Click sheet to flip up to next page'}
                  className={`block w-full overflow-hidden bg-white focus:outline-none ${
                    zoomed ? 'cursor-zoom-out' : 'cursor-pointer'
                  }`}
                >
                  <img
                    src={pageUrl(currentPage)}
                    alt={`${activeChapter.name} — Page ${currentPage}`}
                    className={`aspect-[8.5/11] w-full bg-white object-contain transition-transform duration-300 ${
                      zoomed ? 'scale-150' : 'scale-100'
                    }`}
                  />
                </button>

                {/* Animated Top-Hinged Calendar Flip Leaf */}
                {flipState.dir && flipState.ghostPage && (
                  <div
                    key={`cal-leaf-${flipState.key}`}
                    onAnimationEnd={() => setFlipState((prev) => ({ ...prev, dir: null }))}
                    className={`pointer-events-none absolute inset-0 z-10 overflow-hidden bg-white shadow-2xl ${
                      flipState.dir === 'next' ? 'animate-cal-next' : 'animate-cal-prev'
                    }`}
                  >
                    <img
                      src={pageUrl(flipState.ghostPage)}
                      alt=""
                      className="aspect-[8.5/11] h-full w-full object-contain"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy-deep/15 via-transparent to-navy-deep/20" />
                  </div>
                )}

                {/* Bottom Layered Paper Thickness Edge */}
                <div
                  aria-hidden="true"
                  className="h-2.5 w-full border-t border-navy/15 bg-[repeating-linear-gradient(to_bottom,#cbd5e1_0px,#cbd5e1_1px,#ffffff_1px,#ffffff_3px)]"
                />
              </div>
            </div>

            {/* Compact Vertical Flip Control Bar */}
            <div className="mt-5 flex w-full max-w-[33rem] flex-wrap items-center justify-between gap-2 border border-navy/20 bg-white p-2.5 shadow-sm">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={stepPrev}
                  aria-label="Flip calendar sheet down"
                  className="inline-flex h-9 cursor-pointer items-center gap-1 border border-navy/20 bg-canvas px-3 font-mono text-[10.5px] font-black uppercase text-navy transition hover:border-astro hover:bg-astro hover:text-white"
                >
                  <ChevronDown className="h-4 w-4" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={stepNext}
                  aria-label="Flip calendar sheet up"
                  className="inline-flex h-9 cursor-pointer items-center gap-1 bg-navy px-3 font-mono text-[10.5px] font-black uppercase text-white transition hover:bg-astro"
                >
                  <ChevronUp className="h-4 w-4" />
                  <span>Flip Up</span>
                </button>
              </div>

              <span className="font-mono text-xs font-black text-navy">
                SHEET {String(currentPage).padStart(2, '0')} / {TOTAL_PAGES}
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setAutoPlay((p) => !p)}
                  className={`inline-flex h-9 cursor-pointer items-center gap-1 border px-2.5 font-mono text-[10px] font-black uppercase transition ${
                    autoPlay
                      ? 'border-astro bg-astro text-white'
                      : 'border-navy/20 bg-canvas text-navy hover:border-astro'
                  }`}
                >
                  {autoPlay ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  <span>{autoPlay ? 'Pause' : 'Auto'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  aria-label="Toggle sheet zoom"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center border border-navy/20 bg-canvas text-navy transition hover:border-astro hover:text-astro"
                >
                  {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
                </button>

                <button
                  type="button"
                  onClick={() => setFullscreen(true)}
                  aria-label="Expand calendar sheet"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center border border-navy/20 bg-canvas text-navy transition hover:border-astro hover:text-astro"
                >
                  <Maximize2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right 3 Cols: Active Sheet Info Panel & All 15 Mini Thumbnails */}
          <div className="space-y-4 lg:col-span-3">
            <div className="border border-t-4 border-navy/20 border-t-astro bg-white p-4 shadow-sm">
              <span className="font-mono text-[10px] font-black uppercase tracking-[0.2em] text-astro">
                Active Sheet · {activeChapter.num}
              </span>
              <h3 className="mt-1 font-display text-lg font-black uppercase leading-snug text-navy">
                {activeChapter.name}
              </h3>
              <p className="mt-1.5 font-mono text-[11px] text-navy/65">
                Page {currentPage} of {TOTAL_PAGES} · Vertical Spiral Calendar
              </p>

              <div className="mt-4 flex flex-wrap gap-2 border-t border-navy/10 pt-3">
                <a
                  href={pageUrl(currentPage)}
                  download={`peg-catalog-sheet-${currentPage}.png`}
                  className="inline-flex h-8 flex-1 items-center justify-center gap-1.5 border border-navy/20 bg-canvas px-3 font-mono text-[10px] font-black uppercase text-navy transition hover:border-astro hover:text-astro"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Save PNG</span>
                </a>
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex h-8 flex-1 cursor-pointer items-center justify-center gap-1.5 border border-navy/20 bg-canvas px-3 font-mono text-[10px] font-black uppercase text-navy transition hover:border-astro hover:text-astro"
                >
                  {copiedLink ? <Check className="h-3.5 w-3.5 text-astro" /> : <Share2 className="h-3.5 w-3.5" />}
                  <span>{copiedLink ? 'Copied' : 'Share'}</span>
                </button>
              </div>
            </div>

            {/* 3x5 Grid of All 15 Page Previews */}
            <div className="border border-navy/15 bg-white p-3">
              <div className="mb-2 flex items-center justify-between font-mono text-[10px] font-black uppercase tracking-wider text-navy/70">
                <span>All 15 Calendar Sheets</span>
                <span className="text-astro">Jump</span>
              </div>
              <div className="grid grid-cols-5 gap-1.5 lg:grid-cols-3">
                {PEG_CHAPTERS.map((ch) => {
                  const isOn = ch.page === currentPage;
                  return (
                    <button
                      key={`grid-${ch.page}`}
                      type="button"
                      onClick={() => goToPage(ch.page)}
                      className={`relative cursor-pointer overflow-hidden border bg-white p-0.5 transition ${
                        isOn
                          ? 'border-astro ring-2 ring-astro/40'
                          : 'border-navy/15 opacity-75 hover:border-astro hover:opacity-100'
                      }`}
                    >
                      <img
                        src={pageUrl(ch.page)}
                        alt={`Sheet ${ch.page}`}
                        className="aspect-[8.5/11] w-full object-contain"
                      />
                      <span
                        className={`absolute bottom-0 right-0 px-1 py-0.5 font-mono text-[8px] font-black leading-none ${
                          isOn ? 'bg-astro text-white' : 'bg-navy/85 text-white'
                        }`}
                      >
                        {ch.page}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Vertical Sheet Modal */}
      {fullscreen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-navy-deep/95 p-4 text-white sm:p-6">
          <div className="flex items-center justify-between border-b border-white/15 pb-3">
            <div className="flex items-center gap-3">
              <span className="bg-astro px-2.5 py-1 font-mono text-xs font-black uppercase">
                {activeChapter.num} · {activeChapter.name}
              </span>
              <span className="font-mono text-xs text-sky-200">
                Sheet {currentPage} / {TOTAL_PAGES}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={stepPrev}
                className="flex h-9 w-9 cursor-pointer items-center justify-center border border-white/25 bg-white/10 hover:bg-astro"
              >
                <ChevronDown className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={stepNext}
                className="flex h-9 w-9 cursor-pointer items-center justify-center border border-white/25 bg-white/10 hover:bg-astro"
              >
                <ChevronUp className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setFullscreen(false)}
                aria-label="Close fullscreen calendar"
                className="flex h-9 w-9 cursor-pointer items-center justify-center border border-white/25 bg-white/10 hover:bg-astro"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
          <div className="mt-4 flex flex-1 items-center justify-center overflow-hidden">
            <img
              src={pageUrl(currentPage)}
              alt={`Sheet ${currentPage}`}
              className="max-h-[84vh] w-auto bg-white object-contain shadow-2xl"
            />
          </div>
        </div>
      )}
    </section>
  );
}
