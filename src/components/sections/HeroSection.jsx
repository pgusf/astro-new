import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  BookOpen,
  Box,
  Check,
  ChevronDown,
  ChevronUp,
  Download,
  Eye,
  EyeOff,
  FileText,
  Layers,
  Maximize2,
  Pause,
  Play,
  Plus,
  Repeat,
  Ruler,
  Share2,
  ShieldCheck,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useSite } from '../../context/SiteContext';

function WorkflowWireframeIcon({ type }) {
  if (type === 'formwork') {
    return (
      <svg viewBox="0 0 96 58" className="h-11 w-20" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polygon points="16,18 58,8 82,20 40,30" fill="currentColor" fillOpacity="0.08" />
        <polygon points="16,18 40,30 40,50 16,38" />
        <polygon points="40,30 82,20 82,40 40,50" />
        <line x1="28" y1="24" x2="28" y2="44" opacity="0.65" />
        <line x1="54" y1="26.5" x2="54" y2="46.5" opacity="0.65" />
        <line x1="68" y1="23" x2="68" y2="43" opacity="0.65" />
        <ellipse cx="49" cy="18.5" rx="7" ry="3" />
      </svg>
    );
  }
  if (type === 'casting') {
    return (
      <svg viewBox="0 0 96 58" className="h-11 w-20" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polygon points="18,16 58,7 80,18 40,27" fill="currentColor" fillOpacity="0.1" />
        <polygon points="18,16 40,27 40,48 18,37" />
        <polygon points="40,27 80,18 80,39 40,48" />
        <ellipse cx="49" cy="17" rx="8" ry="3.5" />
        <line x1="24" y1="27" x2="34" y2="32" />
        <line x1="24" y1="34" x2="34" y2="39" />
        <line x1="47" y1="31" x2="73" y2="25" strokeDasharray="3 2" opacity="0.7" />
        <line x1="47" y1="38" x2="73" y2="32" strokeDasharray="3 2" opacity="0.7" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 110 58" className="h-11 w-24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="14" y="34" width="60" height="8" />
      <polygon points="74,25 90,25 96,33 96,42 74,42" fill="currentColor" fillOpacity="0.08" />
      <rect x="78" y="28" width="9" height="5" />
      <circle cx="26" cy="46" r="5" />
      <circle cx="40" cy="46" r="5" />
      <circle cx="64" cy="46" r="5" />
      <circle cx="86" cy="46" r="5" />
      <line x1="56" y1="34" x2="56" y2="22" />
      <polygon points="54,24 92,8 95,12 58,28" fill="currentColor" fillOpacity="0.12" />
      <line x1="92" y1="12" x2="92" y2="20" />
      <path d="M90 21a2.5 2.5 0 1 0 4 2" />
      <rect x="20" y="22" width="22" height="12" fill="currentColor" fillOpacity="0.08" />
    </svg>
  );
}

const WORKFLOW_STEPS = [
  {
    code: '01',
    word: 'Formed.',
    esWord: 'Moldeado.',
    label: 'STEEL FORMWORK',
    esLabel: 'MOLDES DE ACERO',
    sublabel: 'Hinged Molds',
    iconType: 'formwork',
    footerSpec: 'Hinged steel forms · ±1/8" dimensional tolerance',
    defaultDeck: 1,
  },
  {
    code: '02',
    word: 'Batch-Cast.',
    esWord: 'Fundido.',
    label: 'BATCH CASTING',
    esLabel: 'FUNDICIÓN',
    sublabel: '4,000+ PSI Wet-Cast',
    iconType: 'casting',
    footerSpec: '4,000+ PSI concrete · ASTM A-615 Grade 60 steel',
    defaultDeck: 1,
  },
  {
    code: '03',
    word: 'Delivered.',
    esWord: 'Entregado.',
    label: 'SITE DELIVERY',
    esLabel: 'ENTREGA EN OBRA',
    sublabel: 'Boom-Truck Fleet',
    iconType: 'delivery',
    footerSpec: 'Crane-boom fleet dispatch · Long Island & Regional',
    defaultDeck: 3,
  },
];

const SHOWCASE_DECKS = [
  {
    id: 'yard-overview',
    index: 0,
    num: '00',
    shortLabel: 'Yard HQ',
    sector: 'FOUNDRY YARD',
    title: 'Deer Park Batching & Boom-Truck Yard',
    sku: 'ASTRO HQ',
    weight: '50,000 LBS Max',
    load: 'DOT Facility',
    thumb: '/images/astro/astro-hq-hero.jpg',
    image: '/images/astro/astro-hq-hero.jpg',
    drawingImg: '/images/flipbook/page-001.webp',
    scaleClass: 'scale-100',
    href: '/engineering',
    callouts: [
      { label: 'DEER PARK PLANT', sub: '928 Long Island Ave', top: '20%', right: '5%' },
      { label: 'BOOM-TRUCK FLEET', sub: 'Direct trench placement', bottom: '20%', right: '5%' },
    ],
  },
  {
    id: 'galley-form',
    index: 1,
    num: '01',
    shortLabel: 'Galley',
    sector: 'STORMWATER',
    title: 'Leaching Galley • Hinged Steel Form',
    sku: 'AR 3 LG',
    weight: '4,800 LBS',
    load: 'HS20-44',
    thumb: '/images/astro/mold-angle.jpg',
    video: '/Animation/anm1.mp4',
    poster: '/images/astro/mold-angle.jpg',
    drawingImg: '/images/flipbook/page-046.webp',
    scaleClass: 'scale-[1.18]',
    href: '/products/lg-3ft',
    callouts: [
      { label: 'TOP SLAB OPENING', sub: 'HS20-44 Traffic Rated', top: '16%', right: '4%' },
      { label: 'HINGED STEEL FORM', sub: '104 Side Percolation Slots', bottom: '24%', right: '4%' },
    ],
  },
  {
    id: 'slab-form',
    index: 2,
    num: '02',
    shortLabel: 'Slab/Ring',
    sector: 'CIRCULAR RINGS',
    title: 'Gang-Cast Circular Slab & Ring Form',
    sku: 'AR SL-412',
    weight: '2,200–7,400 LBS',
    load: 'ASTM A-615',
    thumb: '/images/astro/precast-slab.webp',
    video: '/Animation/anm2.mp4',
    poster: '/images/astro/precast-slab.webp',
    drawingImg: '/images/flipbook/page-064.webp',
    scaleClass: 'scale-[1.16]',
    href: '/products/sl-gang',
    callouts: [
      { label: 'GANG-CAST CAVITIES', sub: "4' to 12' Diameter", top: '16%', right: '4%' },
      { label: 'REBAR REINFORCED', sub: 'ASTM A-615 Grade 60', bottom: '24%', right: '4%' },
    ],
  },
  {
    id: 'basin-form',
    index: 3,
    num: '03',
    shortLabel: 'Basin',
    sector: 'DOT DRAINAGE',
    title: '4-Way Hinged Catch Basin Mold',
    sku: 'AR 36 CB',
    weight: '3,600 LBS',
    load: 'Suffolk DOT',
    thumb: '/images/astro/catch-basin.webp',
    video: '/Animation/anm3.mp4',
    poster: '/images/astro/catch-basin.webp',
    drawingImg: '/images/flipbook/page-003.webp',
    scaleClass: 'scale-[1.16]',
    href: '/products/cb-b01d',
    callouts: [
      { label: 'DOT KNOCKOUTS', sub: 'Custom pipe sleeves', top: '16%', right: '4%' },
      { label: '4-WAY COLLAPSE', sub: 'Clean hydraulic strip', bottom: '24%', right: '4%' },
    ],
  },
];

const formatTime = (secs) => {
  if (!Number.isFinite(secs) || secs < 0) return '00:00';
  const mins = Math.floor(secs / 60);
  const rem = Math.floor(secs % 60);
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
};

export default function HeroSection() {
  const { lang, openQuoteModal, addToQuote, quoteItems } = useSite();
  const [stepIdx, setStepIdx] = useState(1);
  const [autoSteps, setAutoSteps] = useState(true);
  const [stepHovered, setStepHovered] = useState(false);
  const [deckIdx, setDeckIdx] = useState(1);
  const [viewTab, setViewTab] = useState('3d'); // '3d' | 'drawing'
  const [drawingZoom, setDrawingZoom] = useState(false);
  const [showCallouts, setShowCallouts] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isLooping, setIsLooping] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(20);
  const [fullscreen, setFullscreen] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  const videoRef = useRef(null);
  const activeStep = WORKFLOW_STEPS[stepIdx];
  const activeDeck = SHOWCASE_DECKS[deckIdx];
  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const autoPaused = !autoSteps || stepHovered;

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || viewTab !== '3d' || !activeDeck.video) return;
    if (isPlaying) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [deckIdx, viewTab, isPlaying, activeDeck.video]);

  const selectDeck = (idx) => {
    setDeckIdx(idx);
    setCurrentTime(0);
    setDrawingZoom(false);
    setIsPlaying(true);
  };

  const handleTogglePlay = () => {
    const vid = videoRef.current;
    if (!vid || !activeDeck.video) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const handleSeek = (e) => {
    const nextTime = parseFloat(e.target.value);
    setCurrentTime(nextTime);
    if (videoRef.current) {
      videoRef.current.currentTime = nextTime;
    }
  };

  const handleShare = () => {
    const shareUrl = `${window.location.origin}${activeDeck.href}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl).catch(() => {});
    }
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  const handleKeyDown = (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    if (e.key === 'ArrowRight') {
      selectDeck((deckIdx + 1) % SHOWCASE_DECKS.length);
    } else if (e.key === 'ArrowLeft') {
      selectDeck(deckIdx <= 0 ? SHOWCASE_DECKS.length - 1 : deckIdx - 1);
    } else if (e.key === 'Escape' && fullscreen) {
      setFullscreen(false);
    }
  };

  return (
    <section
      aria-label="ASTRO Precast Engineering & Formwork Showcase"
      onKeyDown={handleKeyDown}
      tabIndex={-1}
      className="relative flex min-h-[calc(100svh-11.25rem)] w-full select-none flex-col justify-between overflow-hidden bg-navy-deep text-white focus:outline-none"
    >
      {/* Background Blueprint Drafting Field */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 74% 48%, rgba(0, 114, 206, 0.34) 0%, rgba(0, 59, 115, 0.88) 46%, rgba(0, 26, 54, 1) 100%)',
          }}
        />
        <div className="hero-blueprint-grid absolute inset-0 opacity-75" />

        {/* Architectural Orthographic Silhouette behind left headline */}
        <svg
          viewBox="0 0 460 460"
          className="absolute -left-16 top-16 h-[34rem] w-[34rem] text-sky-300/[0.07]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        >
          <polygon points="180,45 340,15 390,75 230,105" />
          <polygon points="180,45 230,105 230,225 180,165" />
          <polygon points="230,105 390,75 390,195 230,225" />
          <circle cx="310" cy="150" r="24" />
          <circle cx="115" cy="290" r="105" />
          <circle cx="115" cy="290" r="72" />
          <circle cx="115" cy="290" r="36" strokeDasharray="4 4" />
          <path d="M115 160v260M0 290h245" strokeDasharray="6 6" />
        </svg>

        {/* Outer Corner Crosshairs */}
        <span className="absolute left-3 top-11 font-mono text-xs text-sky-300/45">+</span>
        <span className="absolute right-3 top-11 font-mono text-xs text-sky-300/45">+</span>
        <span className="absolute bottom-3 left-3 font-mono text-xs text-sky-300/45">+</span>
        <span className="absolute bottom-3 right-3 font-mono text-xs text-sky-300/45">+</span>
      </div>

      {/* Slim Top Datum Strip (Frames top edge cleanly while Header is hidden) */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 bg-navy-deep/75 px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-sky-200/80 backdrop-blur-xs sm:px-6 lg:px-10 xl:px-12">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-white">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping bg-sky opacity-80" />
              <span className="relative inline-flex h-2 w-2 bg-sky" />
            </span>
            <span>ASTRO PRECAST</span>
          </span>
          <span className="hidden text-white/25 sm:inline">|</span>
          <span className="hidden sm:inline">928 LONG ISLAND AVE · DEER PARK, NY</span>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden md:inline">ASTM C857 · AASHTO HS20-44</span>
          <span className="border border-sky/40 bg-astro/20 px-2 py-0.5 text-[9.5px] font-black text-sky-200">
            PLANT ACTIVE · 2026 SPEC
          </span>
        </div>
      </div>

      {/* Main 12-Column Architectural Split Grid */}
      <div className="relative z-10 grid w-full flex-1 grid-cols-1 items-center gap-8 px-4 py-6 sm:px-6 lg:grid-cols-12 lg:px-10 xl:gap-12 xl:px-12">
        {/* LEFT 5 COLUMNS: Headline + Foundry Workflow Card + Upgraded Machined CTAs */}
        <div className="flex flex-col space-y-5 lg:col-span-5">
          {/* Eyebrow Pill */}
          <div className="inline-flex w-fit items-center gap-2.5 border border-white/15 bg-white/[0.06] px-3 py-1.5 font-mono text-[10.5px] font-extrabold uppercase tracking-[0.2em] text-sky-200">
            <span className="h-2 w-2 bg-sky" />
            <span>
              {lang === 'ES'
                ? 'PLANTA PREFABRICADOS / DEER PARK, NY'
                : 'WET-CAST FOUNDRY / DEER PARK, NY'}
            </span>
          </div>

          {/* 3-Line Foundry Display Headline */}
          <h1 className="font-display text-[2.45rem] font-black uppercase leading-[0.93] tracking-tight sm:text-5xl xl:text-[3.5rem] 2xl:text-[4.1rem]">
            <span className="block">{lang === 'ES' ? 'CONCRETO' : 'ENGINEERED'}</span>
            <span className="relative my-1.5 inline-block border-t border-sky-300/60 bg-gradient-to-r from-astro to-[#005ca9] px-3.5 py-1 text-white shadow-[0_12px_30px_rgba(0,114,206,0.45)]">
              <span className="absolute left-0 top-0 h-2 w-2 border-l-2 border-t-2 border-white/80" />
              <span className="absolute bottom-0 right-0 h-2 w-2 border-b-2 border-r-2 border-sky-200/80" />
              PRECAST
            </span>
            <span className="block">{lang === 'ES' ? 'BAJO NORMA.' : 'BUILT TO SPEC.'}</span>
          </h1>

          {/* 3-Word Pipeline Tabs */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-display text-2xl font-black tracking-tight sm:text-3xl">
            {WORKFLOW_STEPS.map((st, idx) => {
              const active = idx === stepIdx;
              return (
                <button
                  key={st.code}
                  type="button"
                  onClick={() => {
                    setStepIdx(idx);
                    selectDeck(st.defaultDeck);
                  }}
                  className={`relative cursor-pointer pb-1.5 transition-colors ${
                    active ? 'text-white' : 'text-white/35 hover:text-white/75'
                  }`}
                >
                  {lang === 'ES' ? st.esWord : st.word}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-astro via-sky to-sky-200" />
                  )}
                </button>
              );
            })}
          </div>

          <p className="max-w-lg text-sm font-medium leading-relaxed text-sky-200/90 sm:text-base">
            {lang === 'ES'
              ? 'Pozos de captación, galerías de lixiviación y tanques sépticos fabricados con entrega por grúa en todo Long Island.'
              : 'Precision-cast catch basins, leaching galleys and tanks, with crane-boom delivery across Long Island and the Tri-State corridor.'}
          </p>

          {/* Upgraded Foundry Workflow 3-Bay Console */}
          <div
            onPointerEnter={() => setStepHovered(true)}
            onPointerLeave={() => setStepHovered(false)}
            className="relative border border-white/25 bg-navy-deep/85 shadow-[0_18px_45px_-18px_rgba(0,0,0,0.65)] backdrop-blur-sm"
          >
            {/* Corner Technical Ticks */}
            <span className="pointer-events-none absolute -left-px -top-px h-2.5 w-2.5 border-l-2 border-t-2 border-sky" />
            <span className="pointer-events-none absolute -right-px -top-px h-2.5 w-2.5 border-r-2 border-t-2 border-sky" />

            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/15 px-4 py-2 font-mono text-[10px] font-black uppercase tracking-[0.2em]">
              <span className="inline-flex items-center gap-2 text-white">
                <span className={`h-2 w-2 bg-sky ${autoPaused ? '' : 'animate-pulse'}`} />
                <span>FOUNDRY WORKFLOW</span>
              </span>

              <button
                type="button"
                onClick={() => setAutoSteps((a) => !a)}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-white/20 bg-white/5 px-2.5 py-0.5 text-[9.5px] font-black text-sky-200 transition hover:border-sky hover:bg-astro hover:text-white"
              >
                {autoSteps ? <Pause className="h-2.5 w-2.5" /> : <Play className="h-2.5 w-2.5" />}
                <span>{autoSteps ? (stepHovered ? 'HOLD' : 'AUTO') : 'MANUAL'}</span>
              </button>
            </div>

            {/* 3 Workflow Bays with Live Timer Fill Bar */}
            <div className="grid grid-cols-3 divide-x divide-white/15">
              {WORKFLOW_STEPS.map((st, idx) => {
                const active = idx === stepIdx;
                return (
                  <button
                    key={st.code}
                    type="button"
                    onClick={() => {
                      setStepIdx(idx);
                      selectDeck(st.defaultDeck);
                    }}
                    className={`group relative flex cursor-pointer flex-col items-center justify-between px-2 pb-4 pt-2.5 text-center transition-all duration-300 sm:px-3 ${
                      active
                        ? 'bg-gradient-to-b from-astro to-[#005aa5] text-white'
                        : 'text-white/75 hover:bg-white/[0.06] hover:text-white'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span className="font-mono text-lg font-black leading-none sm:text-2xl">
                        {st.code}
                      </span>
                      <span
                        className={`h-1.5 w-1.5 transition-colors ${
                          active ? 'bg-sky-200' : 'bg-white/20 group-hover:bg-sky'
                        }`}
                      />
                    </div>

                    <div className="my-2 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                      <WorkflowWireframeIcon type={st.iconType} />
                    </div>

                    <span className="font-mono text-[9.5px] font-black uppercase tracking-wider text-white sm:text-[10px]">
                      {lang === 'ES' ? st.esLabel : st.label}
                    </span>

                    {active && (
                      <span className="absolute bottom-0 left-0 right-0 h-1 bg-navy-deep/50">
                        <span
                          key={stepIdx}
                          className="hero-step-timer block h-full bg-sky-200"
                          style={{
                            animationDuration: '5500ms',
                            animationPlayState: autoPaused ? 'paused' : 'running',
                          }}
                          onAnimationEnd={() =>
                            setStepIdx((prev) => (prev + 1) % WORKFLOW_STEPS.length)
                          }
                        />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Footer Spec Line */}
            <div className="flex items-center justify-between gap-3 border-t border-white/15 bg-navy-deep/90 px-4 py-2.5 font-mono text-[11px] text-sky-200">
              <div className="flex min-w-0 items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-sky" />
                <span className="truncate">{activeStep.footerSpec}</span>
              </div>
              <span className="shrink-0 text-[10px] font-black text-white/55">
                {activeStep.code}/03
              </span>
            </div>
          </div>

          {/* Upgraded Split-Chamber Foundry Action Buttons (Distinct from old flat buttons) */}
          <div className="grid grid-cols-1 gap-3.5 pt-1 sm:grid-cols-2">
            {/* Primary Chamfered Split-Chamber Button */}
            <button
              type="button"
              onClick={() => openQuoteModal('Sitework Bid Request')}
              className="btn-foundry-chamfer group relative flex h-14 cursor-pointer items-stretch overflow-hidden border border-sky-300/60 bg-gradient-to-r from-astro to-[#005aa5] text-left text-white shadow-[0_12px_28px_-8px_rgba(0,114,206,0.7)] transition-all duration-300 hover:border-white hover:shadow-[0_16px_34px_-8px_rgba(35,174,241,0.75)]"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <div className="relative z-10 flex flex-1 flex-col justify-center px-4">
                <span className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-sky-200">
                  {quoteItems.length > 0 ? `${quoteItems.length} STAGED IN BID` : 'DIRECT ESTIMATING'}
                </span>
                <span className="font-display text-xs font-black uppercase tracking-wider sm:text-[13px]">
                  Request Sitework Bid
                </span>
              </div>
              <div className="relative z-10 flex w-12 items-center justify-center border-l border-white/25 bg-navy-deep/45 transition-colors group-hover:bg-white group-hover:text-navy-deep">
                <ArrowUpRight className="h-4.5 w-4.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
            </button>

            {/* Secondary Reticle Ghost Plate Button */}
            <Link
              to="/catalogs"
              className="group relative flex h-14 items-center gap-3.5 border border-white/25 bg-white/[0.04] px-4 text-white backdrop-blur-xs transition-all duration-300 hover:border-sky hover:bg-white hover:text-navy-deep"
            >
              {/* Expanding Corner Brackets */}
              <span className="pointer-events-none absolute left-0 top-0 h-2.5 w-2.5 border-l-2 border-t-2 border-sky transition-all duration-300 group-hover:h-3.5 group-hover:w-3.5 group-hover:border-astro" />
              <span className="pointer-events-none absolute bottom-0 right-0 h-2.5 w-2.5 border-b-2 border-r-2 border-sky transition-all duration-300 group-hover:h-3.5 group-hover:w-3.5 group-hover:border-astro" />

              <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/20 bg-navy-deep/80 text-sky-300 transition-colors group-hover:border-astro group-hover:bg-astro group-hover:text-white">
                <BookOpen className="h-4 w-4" />
              </div>
              <div className="min-w-0 leading-tight">
                <span className="block font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-sky-200 transition-colors group-hover:text-astro">
                  CAD &amp; Shop Sheets
                </span>
                <span className="block truncate font-display text-xs font-black uppercase tracking-wider sm:text-[13px]">
                  146-Page Catalog
                </span>
              </div>
            </Link>
          </div>
        </div>

        {/* RIGHT 7 COLUMNS: Upgraded Interactive Formwork & Shop Drawing CAD Console */}
        <div className="flex flex-col lg:col-span-7">
          {/* Header Strip Above Console */}
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-3 font-mono text-[10.5px] font-black uppercase tracking-[0.2em]">
            <div className="flex items-center gap-2.5 text-white">
              <span className="h-2.5 w-2.5 bg-sky" />
              <span>INTERACTIVE FORMWORK &amp; CASTING</span>
              <span className="hidden border border-white/20 bg-white/10 px-2 py-0.5 text-[9px] font-bold text-sky-200 sm:inline">
                H.264 + 2D CAD
              </span>
            </div>

            <button
              type="button"
              onClick={() => setFullscreen(true)}
              className="group inline-flex cursor-pointer items-center gap-1.5 border border-white/25 bg-white/[0.06] px-3 py-1 text-[10px] font-black text-sky-200 transition hover:border-white hover:bg-white hover:text-navy-deep"
            >
              <Maximize2 className="h-3 w-3 transition-transform group-hover:scale-110" />
              <span>FULL SCREEN</span>
            </button>
          </div>

          {/* Main Elevated Engineering Chassis */}
          <div className="relative border-2 border-white bg-white text-navy shadow-[0_30px_80px_-20px_rgba(0,10,28,0.8)]">
            {/* Blueprint Frame Outer Tick Marks */}
            <span aria-hidden="true" className="pointer-events-none absolute -left-2 -top-2 h-3.5 w-3.5 border-l-2 border-t-2 border-sky" />
            <span aria-hidden="true" className="pointer-events-none absolute -right-2 -top-2 h-3.5 w-3.5 border-r-2 border-t-2 border-sky" />
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-2 -left-2 h-3.5 w-3.5 border-b-2 border-l-2 border-sky" />
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-2 -right-2 h-3.5 w-3.5 border-b-2 border-r-2 border-sky" />

            {/* Top Viewer Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy/15 bg-white px-4 py-2.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-stretch font-mono text-[10px] font-black uppercase tracking-wider text-white">
                  <span className="bg-navy-deep px-2 py-1 text-sky-300">{activeDeck.num}</span>
                  <span className="bg-astro px-2.5 py-1">{activeDeck.sector}</span>
                </div>
                <h2 className="font-display text-sm font-black tracking-tight text-navy sm:text-base">
                  {activeDeck.title}
                </h2>
              </div>

              <div className="flex items-center gap-2.5 border-l border-navy/15 pl-3 font-mono">
                <span className="hidden text-[9px] font-bold uppercase tracking-widest text-navy/45 sm:inline">
                  REV 2026
                </span>
                <span className="bg-canvas px-2 py-0.5 text-xs font-black uppercase tracking-wider text-navy">
                  {activeDeck.sku}
                </span>
              </div>
            </div>

            {/* Viewport Row: Main Stage + Right Vertical Deck Strip */}
            <div className="grid grid-cols-1 border-b border-navy/15 sm:grid-cols-[minmax(0,1fr)_7.25rem]">
              {/* Main Live Viewport */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-navy/15 bg-white sm:border-b-0 sm:border-r">
                {/* CAD Ruler Ticks */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-10 h-2 border-b border-navy/10 bg-[repeating-linear-gradient(90deg,rgba(0,59,115,0.22)_0px,rgba(0,59,115,0.22)_1px,transparent_1px,transparent_12px)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 z-10 w-2 border-r border-navy/10 bg-[repeating-linear-gradient(180deg,rgba(0,59,115,0.2)_0px,rgba(0,59,115,0.2)_1px,transparent_1px,transparent_12px)]"
                />

                {/* Upgraded Floating Segmented Mode Toggle */}
                <div className="absolute left-4 top-4 z-20 inline-flex items-center border border-navy/20 bg-navy-deep p-0.5 shadow-md">
                  <button
                    type="button"
                    onClick={() => {
                      setViewTab('3d');
                      setDrawingZoom(false);
                    }}
                    className={`inline-flex cursor-pointer items-center gap-1.5 px-3 py-1 font-mono text-[10.5px] font-black uppercase tracking-wider transition ${
                      viewTab === '3d'
                        ? 'bg-astro text-white'
                        : 'text-sky-200/80 hover:text-white'
                    }`}
                  >
                    <Box className="h-3 w-3" />
                    <span>3D View</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewTab('drawing')}
                    className={`inline-flex cursor-pointer items-center gap-1.5 px-3 py-1 font-mono text-[10.5px] font-black uppercase tracking-wider transition ${
                      viewTab === 'drawing'
                        ? 'bg-astro text-white'
                        : 'text-sky-200/80 hover:text-white'
                    }`}
                  >
                    <Ruler className="h-3 w-3" />
                    <span>Drawing</span>
                  </button>
                </div>

                {/* Drawing Zoom Utility (Top Right inside Stage when viewing 2D CAD) */}
                {viewTab === 'drawing' && (
                  <button
                    type="button"
                    onClick={() => setDrawingZoom((z) => !z)}
                    className="absolute right-3 top-4 z-20 inline-flex cursor-pointer items-center gap-1 border border-navy/25 bg-white/95 px-2.5 py-1 font-mono text-[10px] font-black uppercase text-navy shadow-xs transition hover:border-astro hover:bg-astro hover:text-white"
                  >
                    {drawingZoom ? <ZoomOut className="h-3.5 w-3.5" /> : <ZoomIn className="h-3.5 w-3.5" />}
                    <span>{drawingZoom ? 'Fit' : '1.5x'}</span>
                  </button>
                )}

                {/* Minimal Toggleable Callout Pins on 3D View */}
                {viewTab === '3d' && showCallouts && (
                  <div className="pointer-events-none hidden sm:block">
                    {activeDeck.callouts.map((pin) => (
                      <div
                        key={pin.label}
                        style={{ top: pin.top, right: pin.right, bottom: pin.bottom }}
                        className="absolute z-20 border-l-2 border-astro bg-white/92 px-2.5 py-1.5 shadow-sm backdrop-blur-xs"
                      >
                        <div className="flex items-center gap-1.5 font-mono text-[9.5px] font-black uppercase tracking-wider text-navy">
                          <span className="h-1.5 w-1.5 bg-astro" />
                          <span>{pin.label}</span>
                        </div>
                        <span className="block font-mono text-[9px] font-semibold text-navy/65">
                          {pin.sub}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Active Media Layer */}
                <div key={`${activeDeck.id}-${viewTab}`} className="hero-deck-enter h-full w-full">
                  {viewTab === 'drawing' ? (
                    <img
                      src={activeDeck.drawingImg}
                      alt={`${activeDeck.title} 2D Engineering Sheet`}
                      onClick={() => setDrawingZoom((z) => !z)}
                      className={`h-full w-full cursor-zoom-in bg-white object-contain p-3 pt-12 transition-transform duration-300 ${
                        drawingZoom ? 'scale-150 cursor-zoom-out' : 'scale-100'
                      }`}
                    />
                  ) : activeDeck.video ? (
                    <video
                      ref={videoRef}
                      key={activeDeck.video}
                      src={activeDeck.video}
                      poster={activeDeck.poster}
                      autoPlay
                      loop={isLooping}
                      muted
                      playsInline
                      onLoadedMetadata={(e) =>
                        setDuration(Math.round(e.currentTarget.duration) || 20)
                      }
                      onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                      className={`h-full w-full object-cover object-center ${activeDeck.scaleClass}`}
                    />
                  ) : (
                    <img
                      src={activeDeck.image}
                      alt={activeDeck.title}
                      className="h-full w-full object-cover object-center"
                    />
                  )}
                </div>

                {/* Isometric XYZ Triad Bottom-Left */}
                <svg
                  viewBox="0 0 64 64"
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 left-4 z-20 h-11 w-11"
                >
                  <line x1="20" y1="42" x2="20" y2="14" stroke="#0072ce" strokeWidth="2" />
                  <polygon points="20,9 17,15 23,15" fill="#0072ce" />
                  <text x="16" y="9" fontSize="9" fontWeight="bold" fill="#003b73">
                    Z
                  </text>
                  <line x1="20" y1="42" x2="46" y2="50" stroke="#dc2626" strokeWidth="2" />
                  <polygon points="51,52 44,47 46,53" fill="#dc2626" />
                  <text x="51" y="55" fontSize="9" fontWeight="bold" fill="#dc2626">
                    X
                  </text>
                  <line x1="20" y1="42" x2="39" y2="29" stroke="#16a34a" strokeWidth="2" />
                  <polygon points="43,26 36,28 40,32" fill="#16a34a" />
                  <text x="44" y="27" fontSize="9" fontWeight="bold" fill="#16a34a">
                    Y
                  </text>
                </svg>

                {/* Live State Badge Bottom-Right */}
                <div className="pointer-events-none absolute bottom-3 right-3 z-20 flex items-center gap-1.5 border border-navy/15 bg-white/92 px-2 py-0.5 font-mono text-[9px] font-black uppercase tracking-wider text-navy">
                  <span
                    className={`h-1.5 w-1.5 ${
                      viewTab === '3d' && activeDeck.video && isPlaying
                        ? 'animate-pulse bg-astro'
                        : 'bg-navy/40'
                    }`}
                  />
                  <span>
                    {viewTab === 'drawing'
                      ? '2D SHOP SHEET'
                      : activeDeck.video
                        ? isPlaying
                          ? 'LOOPING · HD'
                          : 'PAUSED'
                        : 'FACILITY PHOTO'}
                  </span>
                </div>
              </div>

              {/* Right Thumbnail Selector Rail */}
              <div className="flex flex-row items-center justify-between gap-1.5 bg-canvas p-2 sm:flex-col">
                <button
                  type="button"
                  onClick={() =>
                    selectDeck(deckIdx <= 0 ? SHOWCASE_DECKS.length - 1 : deckIdx - 1)
                  }
                  aria-label="Previous showcase item"
                  className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center border border-navy/15 bg-white text-navy transition hover:border-astro hover:bg-astro hover:text-white sm:w-full"
                >
                  <ChevronUp className="h-4 w-4" />
                </button>

                <div className="flex flex-1 flex-row gap-2 overflow-x-auto sm:w-full sm:flex-col sm:overflow-visible">
                  {SHOWCASE_DECKS.map((deck) => {
                    const isOn = deck.index === deckIdx;
                    return (
                      <button
                        key={deck.id}
                        type="button"
                        onClick={() => selectDeck(deck.index)}
                        className={`group relative flex w-20 shrink-0 cursor-pointer flex-col overflow-hidden border-2 bg-white text-left transition sm:w-full ${
                          isOn
                            ? 'border-astro shadow-[0_0_0_2px_rgba(0,114,206,0.22)]'
                            : 'border-navy/15 opacity-80 hover:border-astro hover:opacity-100'
                        }`}
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-white">
                          <img
                            src={deck.thumb}
                            alt={deck.title}
                            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                          />
                          <span
                            className={`absolute left-1 top-1 px-1 py-0.5 font-mono text-[8.5px] font-black leading-none ${
                              isOn ? 'bg-astro text-white' : 'bg-navy/85 text-white'
                            }`}
                          >
                            {deck.num}
                          </span>
                        </div>
                        <span
                          className={`block truncate px-1.5 py-0.5 font-mono text-[8.5px] font-extrabold uppercase tracking-wider ${
                            isOn ? 'bg-navy text-white' : 'bg-canvas text-navy/80'
                          }`}
                        >
                          {deck.shortLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => selectDeck((deckIdx + 1) % SHOWCASE_DECKS.length)}
                  aria-label="Next showcase item"
                  className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center border border-navy/15 bg-white text-navy transition hover:border-astro hover:bg-astro hover:text-white sm:w-full"
                >
                  <ChevronDown className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Upgraded Custom Video Control & Scrubber Deck */}
            <div className="flex items-center gap-3 border-t-2 border-astro bg-navy-deep px-3.5 py-2 text-white">
              <button
                type="button"
                onClick={handleTogglePlay}
                disabled={!activeDeck.video || viewTab !== '3d'}
                aria-label={isPlaying ? 'Pause video' : 'Play video'}
                className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center bg-astro text-white transition hover:bg-sky hover:text-navy-deep disabled:bg-white/10 disabled:opacity-40"
              >
                {isPlaying && activeDeck.video && viewTab === '3d' ? (
                  <Pause className="h-3.5 w-3.5" />
                ) : (
                  <Play className="h-3.5 w-3.5" />
                )}
              </button>

              {activeDeck.video && viewTab === '3d' ? (
                <>
                  <span className="w-10 shrink-0 font-mono text-[11px] font-bold tabular-nums text-sky-200">
                    {formatTime(currentTime)}
                  </span>

                  {/* Custom Rendered Progress Track Over Invisible Range Input */}
                  <div className="relative flex h-5 flex-1 items-center">
                    <div className="h-1.5 w-full overflow-hidden bg-white/15">
                      <div
                        className="h-full bg-gradient-to-r from-astro to-sky transition-[width] duration-100"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                    <span
                      style={{ left: `${progressPct}%` }}
                      className="pointer-events-none absolute h-3 w-3 -translate-x-1/2 border border-navy-deep bg-white shadow-sm"
                    />
                    <input
                      type="range"
                      min={0}
                      max={duration || 20}
                      step={0.1}
                      value={Math.min(currentTime, duration || 20)}
                      onChange={handleSeek}
                      aria-label="Video playback position"
                      className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                    />
                  </div>

                  <span className="w-10 shrink-0 text-right font-mono text-[11px] font-bold tabular-nums text-white/70">
                    {formatTime(duration)}
                  </span>
                </>
              ) : (
                <div className="flex flex-1 items-center gap-2 font-mono text-[10.5px] font-bold uppercase tracking-widest text-sky-200/85">
                  <Layers className="h-3.5 w-3.5 text-sky" />
                  <span>
                    {viewTab === 'drawing'
                      ? `Inspecting 2D Catalog Sheet · ${activeDeck.sku}`
                      : 'Deer Park HQ Facility Photography'}
                  </span>
                </div>
              )}

              <div className="flex items-center gap-1.5 border-l border-white/15 pl-2.5">
                {viewTab === '3d' && (
                  <button
                    type="button"
                    onClick={() => setShowCallouts((s) => !s)}
                    title={showCallouts ? 'Hide CAD callouts' : 'Show CAD callouts'}
                    aria-label={showCallouts ? 'Hide CAD callouts' : 'Show CAD callouts'}
                    className={`flex h-7 w-7 cursor-pointer items-center justify-center border transition ${
                      showCallouts
                        ? 'border-sky/60 bg-sky/20 text-sky-200'
                        : 'border-white/15 text-white/50 hover:text-white'
                    }`}
                  >
                    {showCallouts ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setIsLooping((l) => !l)}
                  title="Toggle loop"
                  aria-label="Toggle video loop"
                  className={`flex h-7 w-7 cursor-pointer items-center justify-center border transition ${
                    isLooping
                      ? 'border-sky/60 bg-sky/20 text-sky-200'
                      : 'border-white/15 text-white/50 hover:text-white'
                  }`}
                >
                  <Repeat className="h-3.5 w-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => setFullscreen(true)}
                  title="Expand viewer"
                  aria-label="Expand viewer"
                  className="flex h-7 w-7 cursor-pointer items-center justify-center border border-white/15 text-white/80 transition hover:border-white hover:bg-white hover:text-navy-deep"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Upgraded 5-Column Engineering Metadata Title Block */}
            <div className="grid grid-cols-2 divide-y border-b border-navy/15 sm:grid-cols-5 sm:divide-x sm:divide-y-0">
              {[
                { label: 'SKU CODE', value: activeDeck.sku, mono: true },
                { label: 'SECTOR', value: activeDeck.sector, mono: false },
                { label: 'WEIGHT', value: activeDeck.weight, mono: true },
                { label: 'LOAD RATING', value: activeDeck.load, mono: true },
              ].map((cell) => (
                <div key={cell.label} className="px-3.5 py-2.5">
                  <span className="flex items-center gap-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-navy/55">
                    <span className="h-1 w-1 bg-astro" />
                    <span>{cell.label}</span>
                  </span>
                  <span
                    className={`mt-0.5 block truncate text-xs font-black text-navy ${
                      cell.mono ? 'font-mono' : 'font-display'
                    }`}
                  >
                    {cell.value}
                  </span>
                </div>
              ))}

              {/* Active Sheet Index Cell (Highlighted Navy) */}
              <div className="col-span-2 flex flex-col justify-center bg-navy px-3.5 py-2.5 text-white sm:col-span-1">
                <span className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-sky-300">
                  SHEET
                </span>
                <div className="mt-0.5 flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-black tabular-nums">
                    0{activeDeck.index + 1} / 0{SHOWCASE_DECKS.length}
                  </span>
                  <span className="flex items-center gap-1" aria-hidden="true">
                    {SHOWCASE_DECKS.map((d) => (
                      <span
                        key={d.id}
                        className={`h-1.5 w-1.5 transition-colors ${
                          d.index === deckIdx ? 'bg-sky-300' : 'bg-white/25'
                        }`}
                      />
                    ))}
                  </span>
                </div>
              </div>
            </div>

            {/* Upgraded Bottom Action Dock (Segmented Tools + Split Action Buttons) */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-canvas px-3.5 py-3">
              {/* Left: Compact Segmented Utility Strip */}
              <div className="inline-flex divide-x divide-navy/15 border border-navy/20 bg-white">
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 px-3 font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-navy transition hover:bg-canvas hover:text-astro"
                >
                  {copiedShare ? (
                    <Check className="h-3.5 w-3.5 text-astro" />
                  ) : (
                    <Share2 className="h-3.5 w-3.5 text-astro" />
                  )}
                  <span>{copiedShare ? 'Copied' : 'Share'}</span>
                </button>

                <a
                  href="/catalogs/astro-masonry-product-catalog.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 px-3 font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-navy transition hover:bg-canvas hover:text-astro"
                >
                  <Download className="h-3.5 w-3.5 text-astro" />
                  <span>Catalog</span>
                  <span className="bg-navy/10 px-1 py-0.5 text-[9px] text-navy">PDF</span>
                </a>

                <Link
                  to="/catalogs"
                  className="hidden h-9 items-center gap-1.5 px-3 font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-navy transition hover:bg-canvas hover:text-astro md:inline-flex"
                >
                  <FileText className="h-3.5 w-3.5 text-astro" />
                  <span>Flipbook</span>
                </Link>
              </div>

              {/* Right: Upgraded Split-Icon Action Buttons */}
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    addToQuote({
                      id: activeDeck.id,
                      sku: activeDeck.sku,
                      name: activeDeck.title,
                    });
                    openQuoteModal(activeDeck.title);
                  }}
                  className="btn-foundry-chamfer group inline-flex h-9 cursor-pointer items-stretch overflow-hidden bg-astro text-white transition hover:bg-navy"
                >
                  <span className="flex items-center px-3.5 font-mono text-[10.5px] font-black uppercase tracking-wider">
                    Add to bid
                  </span>
                  <span className="flex w-9 items-center justify-center border-l border-white/25 bg-navy-deep/35 transition-colors group-hover:bg-sky group-hover:text-navy-deep">
                    <Plus className="h-3.5 w-3.5" />
                  </span>
                </button>

                <Link
                  to={activeDeck.href}
                  className="group inline-flex h-9 items-stretch border border-navy-deep bg-white text-navy-deep transition hover:bg-navy-deep hover:text-white"
                >
                  <span className="flex items-center px-3.5 font-mono text-[10.5px] font-black uppercase tracking-wider">
                    Open Spec
                  </span>
                  <span className="flex w-9 items-center justify-center border-l border-navy-deep bg-navy-deep text-white transition-colors group-hover:bg-astro">
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Formwork & Drawing Inspector Lightbox */}
      {fullscreen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-navy-deep/95 p-4 text-white sm:p-8">
          <div className="flex items-center justify-between border-b border-white/15 pb-3">
            <div className="flex items-center gap-3">
              <span className="bg-astro px-2.5 py-1 font-mono text-xs font-black uppercase">
                {activeDeck.sku}
              </span>
              <span className="font-display text-base font-extrabold uppercase sm:text-lg">
                {activeDeck.title}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setFullscreen(false)}
              aria-label="Close fullscreen showcase"
              className="flex h-10 w-10 cursor-pointer items-center justify-center border border-white/25 bg-white/10 text-white hover:bg-astro"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="mt-4 flex flex-1 items-center justify-center overflow-hidden bg-white p-3">
            {viewTab === 'drawing' ? (
              <img
                src={activeDeck.drawingImg}
                alt={activeDeck.title}
                className="h-full max-h-[82vh] w-full object-contain"
              />
            ) : activeDeck.video ? (
              <video
                src={activeDeck.video}
                autoPlay
                loop
                muted
                controls
                playsInline
                className="h-full max-h-[82vh] w-full object-contain"
              />
            ) : (
              <img
                src={activeDeck.image}
                alt={activeDeck.title}
                className="h-full max-h-[82vh] w-full object-contain"
              />
            )}
          </div>
        </div>
      )}
    </section>
  );
}
