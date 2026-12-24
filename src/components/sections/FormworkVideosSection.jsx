import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Layers,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { ASSOCIATION_LOGOS } from '../../data/astroData';
import { useSite } from '../../context/SiteContext';

const VIDEOS = [
  {
    code: '01',
    sku: 'AR 1–4 LG',
    src: '/Animation/anm1.mp4',
    poster: '/images/astro/mold-angle.jpg',
    name: 'Leaching Galley Hinged Steel Form',
    esName: 'Galería de Lixiviación · Molde Articulado',
    spec: '4-Wall Hinged Stripping · 10"×4" Slots',
    href: '/products/lg-3ft',
    scaleClass: 'scale-[1.22]',
  },
  {
    code: '02',
    sku: 'AR SL-412',
    src: '/Animation/anm2.mp4',
    poster: '/images/astro/precast-slab.webp',
    name: 'Gang-Cast Circular Slab & Ring Form',
    esName: 'Losas y Anillos Circulares · Molde Múltiple',
    spec: "Multi-Cavity Cast · 4' to 12' Diameter",
    href: '/products/sl-gang',
    scaleClass: 'scale-[1.28]',
  },
  {
    code: '03',
    sku: 'AR 36 CB',
    src: '/Animation/anm3.mp4',
    poster: '/images/astro/catch-basin.webp',
    name: '4-Way Hinged Catch Basin Mold',
    esName: 'Pozo de Captación · Molde de 4 Lados',
    spec: 'DOT HS20-44 · Custom Pipe Knockouts',
    href: '/products/cb-b01d',
    scaleClass: 'scale-[1.22]',
  },
];

const FOUNDRY_METRICS = [
  { value: '27+', label: 'YEARS\nFOUNDRY' },
  { value: '100%', label: 'STANDARDS\nCOMPLIANCE' },
  { value: '0', label: 'COMPROMISES\nON QUALITY' },
];

const SHOW_FORMWORK_VIDEOS = false;

export default function FormworkVideosSection() {
  const { lang, openQuoteModal } = useSite();
  const [reverseScroll, setReverseScroll] = useState(false);

  return (
    <div id="formwork-showcase" className="w-full">
      {/* Section 2: Clean Minimalist Edge-to-Edge White Standards & Logo Scroller */}
      <section className="w-full select-none border-b border-navy/10 bg-white py-14 sm:py-16 lg:py-20">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-16">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Minimalist Statement & Outlined CTA */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-8 bg-astro" />
                <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.22em] text-navy/65">
                  Trusted Nationwide
                </span>
              </div>

              <h2 className="mt-5 font-display text-4xl font-black uppercase leading-[0.96] tracking-tight text-navy-deep sm:text-5xl xl:text-[3.35rem]">
                COMPLYING
                <span className="block">
                  TO <span className="text-astro">EVERY</span> STANDARD.
                </span>
              </h2>

              <p className="mt-5 max-w-md text-sm font-normal leading-relaxed text-navy/65">
                Our precast structures are designed and manufactured to meet rigorous ASTM, AASHTO HS20-44, and DOT standards, supporting safety, durability, and long-term performance.
              </p>

              <div className="mt-8">
                <Link
                  to="/resources"
                  className="group inline-flex items-center gap-4 border border-astro bg-white px-7 py-4 font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] text-astro transition hover:bg-astro hover:text-white"
                >
                  <span>View All Certifications</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Center Column: Clean Circular Arrow Controls + Hairline Logo Track */}
            <div className="flex flex-col justify-center gap-7 lg:col-span-5">
              <div className="flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setReverseScroll(true)}
                  aria-label="Scroll logos left"
                  className={`flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border transition ${
                    reverseScroll
                      ? 'border-astro text-astro'
                      : 'border-navy/20 text-navy/70 hover:border-astro hover:text-astro'
                  }`}
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>

                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.25em] text-navy/55">
                  Industry Standards
                </span>

                <button
                  type="button"
                  onClick={() => setReverseScroll(false)}
                  aria-label="Scroll logos right"
                  className={`flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border transition ${
                    !reverseScroll
                      ? 'border-astro text-astro'
                      : 'border-navy/20 text-navy/70 hover:border-astro hover:text-astro'
                  }`}
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="relative w-full overflow-hidden py-1">
                <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent" />
                <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent" />

                <div
                  className={`flex w-max items-center gap-4 whitespace-nowrap ${
                    reverseScroll ? 'animate-marquee-right' : 'animate-marquee-left'
                  }`}
                >
                  {[...ASSOCIATION_LOGOS, ...ASSOCIATION_LOGOS].map((logo, idx) => (
                    <div
                      key={`${logo.id}-${idx}`}
                      className="flex h-24 w-44 shrink-0 items-center justify-center border border-navy/12 bg-white px-5 py-3 transition hover:border-astro/50"
                    >
                      <img
                        src={logo.src}
                        alt={logo.alt}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-center gap-3">
                <span className="h-[2px] w-7 bg-astro" />
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-navy/55">
                  Global Standards. Local Impact.
                </span>
              </div>
            </div>

            {/* Right Column: Clean Hairline-Separated Stacked Metrics */}
            <div className="grid grid-cols-3 gap-6 border-t border-navy/15 pt-8 lg:col-span-2 lg:grid-cols-1 lg:gap-0 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              {FOUNDRY_METRICS.map((metric, idx) => (
                <div
                  key={metric.value}
                  className={`flex flex-col ${
                    idx < FOUNDRY_METRICS.length - 1
                      ? 'lg:border-b lg:border-navy/12 lg:pb-6 lg:mb-6'
                      : ''
                  }`}
                >
                  <span className="font-display text-3xl font-extrabold leading-none tracking-tight text-navy-deep sm:text-[2.1rem]">
                    {metric.value}
                  </span>
                  <span className="mt-2 whitespace-pre-line font-mono text-[10px] font-bold uppercase leading-tight tracking-[0.12em] text-navy/60">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Formwork 3-Video Production Bay Showcase */}
      {SHOW_FORMWORK_VIDEOS && (
        <section className="relative w-full overflow-hidden border-b-2 border-astro bg-navy py-10 text-white md:py-12">
        <div aria-hidden="true" className="blueprint-grid-dark pointer-events-none absolute inset-0 opacity-60" />

        <div className="relative z-10 w-full space-y-8 px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="flex flex-col items-start justify-between gap-4 border-b border-white/15 pb-6 md:flex-row md:items-end">
            <div className="border-l-4 border-astro pl-4 sm:border-l-8 sm:pl-6">
              <div className="mb-1.5 inline-flex items-center gap-2 font-mono text-[11px] font-black uppercase tracking-[0.2em] text-sky-300">
                <Wrench className="h-3.5 w-3.5 text-sky" />
                <span>Automated Steel Formwork Systems</span>
              </div>
              <h2 className="font-display text-3xl font-black uppercase leading-none tracking-tighter text-white sm:text-4xl md:text-5xl">
                PRECISION <span className="text-sky-300">STEEL FORMWORK.</span>
              </h2>
              <p className="mt-2 max-w-2xl text-xs font-medium leading-relaxed text-white/80 sm:text-sm">
                Hinged steel molds, collapsing inner cores, and gang-cast rings built to hold tight NPCA &amp; AASHTO HS20-44 tolerances across every production cycle.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 border border-white/20 bg-white/10 px-3.5 py-2 font-mono text-xs font-bold text-white">
                <ShieldCheck className="h-4 w-4 text-sky-300" />
                <span>NPCA &amp; AASHTO Tolerances</span>
              </div>
              <button
                type="button"
                onClick={() => openQuoteModal('Custom Steel Formwork Inquiry')}
                className="inline-flex items-center gap-2 bg-astro px-5 py-2.5 font-display text-xs font-black uppercase tracking-wider text-white transition hover:bg-white hover:text-navy"
              >
                <span>Request Mold Quote</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="grid w-full grid-cols-1 gap-5 lg:grid-cols-3">
            {VIDEOS.map((video) => (
              <Link
                key={video.code}
                to={video.href}
                className="group relative flex flex-col justify-between overflow-hidden border border-white/20 bg-navy-deep transition hover:border-sky"
              >
                <span className="absolute left-0 top-0 z-20 h-1 w-0 bg-sky transition-all duration-300 group-hover:w-full" />

                <div className="relative aspect-[16/10] w-full overflow-hidden bg-white">
                  <video
                    src={video.src}
                    poster={video.poster}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className={`h-full w-full object-cover object-center transition-transform duration-500 group-hover:brightness-[0.98] ${video.scaleClass}`}
                  />
                  <span className="absolute left-3 top-3 z-10 bg-navy/95 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-sky-300">
                    {video.sku}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-white/15 bg-navy-deep px-5 py-4 text-white transition-colors group-hover:bg-astro">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider text-sky-300 group-hover:text-white/90">
                      <span>MOLD {video.code}</span>
                      <span>·</span>
                      <span className="truncate">{video.spec}</span>
                    </div>
                    <h3 className="mt-1 truncate font-display text-sm font-extrabold uppercase tracking-tight text-white sm:text-base">
                      {lang === 'ES' ? video.esName : video.name}
                    </h3>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-sky-300 transition-transform group-hover:translate-x-1 group-hover:text-white" />
                </div>
              </Link>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-3 border border-white/15 bg-navy-deep/75 p-4 font-mono text-xs sm:grid-cols-3">
            <div className="flex items-center gap-2.5 text-sky-200">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-sky" />
              <span>Rapid Side-Wall Stripping</span>
            </div>
            <div className="flex items-center gap-2.5 text-sky-200">
              <Layers className="h-4 w-4 shrink-0 text-sky" />
              <span>Interchangeable Knockout &amp; Port Sleeves</span>
            </div>
            <div className="flex items-center gap-2.5 text-sky-200">
              <ShieldCheck className="h-4 w-4 shrink-0 text-sky" />
              <span>Chamfered Arris Edges &amp; Tight Seams</span>
            </div>
          </div>
        </div>
        </section>
      )}
    </div>
  );
}
