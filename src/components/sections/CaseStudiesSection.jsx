import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2, Layers } from 'lucide-react';
import { ASSOCIATION_LOGOS, CASE_STUDIES } from '../../data/astroData';

const STUDY_FILTERS = ['All', 'Spans & Crossings', 'Retaining Walls', 'Pipe & Drainage', 'Treatment Systems'];

// Partition 28 association logos into 4 vertical scrolling columns for Opposite Alliance Matrix
const ALLIANCE_COLUMNS = [0, 1, 2, 3].map((colIdx) => {
  const slice = ASSOCIATION_LOGOS.filter((_, i) => i % 4 === colIdx);
  return [...slice, ...slice];
});

export default function CaseStudiesSection() {
  const [filter, setFilter] = useState('All');

  const visibleStudies = CASE_STUDIES.filter(
    (s) => filter === 'All' || s.category === filter
  );
  const featuredStudy = visibleStudies[0] || CASE_STUDIES[0];
  const restStudies = visibleStudies.slice(1);

  return (
    <div className="w-full">
      {/* Section A: Civil Engineering Case Studies & Featured Project Stage */}
      <section className="blueprint-grid w-full border-b-2 border-navy/15 bg-canvas py-12 text-navy">
        <div className="w-full space-y-8 px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="flex flex-col justify-between gap-4 border-b border-navy/15 pb-6 md:flex-row md:items-end">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 border-l-2 border-astro bg-white px-3 py-1 font-mono text-[11px] font-black uppercase tracking-[0.2em] text-astro">
                <Layers className="h-3.5 w-3.5 text-astro" />
                <span>Heavy Civil Field Case Studies</span>
              </div>
              <h2 className="font-display text-3xl font-black uppercase leading-[0.95] tracking-tighter text-navy sm:text-4xl md:text-5xl">
                Infrastructure <span className="text-astro">In The Ground.</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {STUDY_FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`border px-3 py-2 font-mono text-[11px] font-black uppercase tracking-wider transition ${
                    filter === cat
                      ? 'border-navy bg-navy text-white'
                      : 'border-navy/20 bg-white text-navy hover:border-astro hover:text-astro'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Featured Case Study Split Banner */}
          <div className="grid grid-cols-1 overflow-hidden border-2 border-navy bg-white shadow-lg lg:grid-cols-12">
            <div className="flex min-h-[260px] items-center justify-center border-b border-navy/15 bg-white p-6 lg:col-span-7 lg:min-h-[340px] lg:border-b-0 lg:border-r">
              <img
                src={featuredStudy.image}
                alt={featuredStudy.title}
                className="max-h-72 w-full object-contain"
              />
            </div>

            <div className="flex flex-col justify-between bg-navy-deep p-6 text-white lg:col-span-5 sm:p-8">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] font-black uppercase tracking-widest">
                  <span className="bg-astro px-2.5 py-1 text-white">FEATURED PROJECT</span>
                  <span className="text-sky-300">{featuredStudy.badge}</span>
                </div>
                <span className="block font-mono text-[11px] font-bold uppercase text-sky-200">
                  {featuredStudy.region}
                </span>
                <h3 className="font-display text-2xl font-black uppercase leading-tight tracking-tight text-white">
                  {featuredStudy.title}
                </h3>
                <p className="text-xs font-medium leading-relaxed text-sky-200/85 sm:text-sm">
                  {featuredStudy.summary}
                </p>

                <ul className="space-y-1.5 pt-2">
                  {featuredStudy.specs.map((sp) => (
                    <li
                      key={sp}
                      className="flex items-center gap-2 font-mono text-xs font-semibold text-white/90"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-sky" />
                      <span>{sp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-4">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 bg-white px-5 py-2.5 font-mono text-xs font-black uppercase tracking-wider text-navy transition hover:bg-astro hover:text-white"
                >
                  <span>Full Project Portfolio</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Remaining Case Studies Grid */}
          {restStudies.length > 0 && (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {restStudies.map((study) => {
                const isTransparentPng = study.image.endsWith('.png');
                return (
                  <article
                    key={study.id}
                    className="group relative flex flex-col justify-between overflow-hidden border border-navy/20 bg-white transition hover:border-astro hover:shadow-lg"
                  >
                    <span className="absolute left-0 top-0 z-20 h-1 w-0 bg-astro transition-all duration-300 group-hover:w-full" />

                    <div>
                      <div className="relative flex h-48 w-full items-center justify-center border-b border-navy/10 bg-white p-4">
                        <span className="absolute left-3 top-3 bg-navy px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-white">
                          {study.category}
                        </span>
                        <img
                          src={study.image}
                          alt={study.title}
                          className={`h-full w-full object-contain transition-transform duration-500 group-hover:scale-105 ${
                            isTransparentPng ? 'drop-shadow-md' : ''
                          }`}
                        />
                      </div>

                      <div className="p-5">
                        <span className="font-mono text-[10px] font-black uppercase tracking-wider text-astro">
                          {study.badge}
                        </span>
                        <h3 className="mt-1 font-display text-lg font-black uppercase leading-snug text-navy group-hover:text-astro">
                          {study.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-navy/75">
                          {study.summary}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-navy/10 bg-canvas px-5 py-3">
                      <span className="truncate font-mono text-[10px] font-bold uppercase text-navy/65">
                        {study.region}
                      </span>
                      <Link
                        to="/projects"
                        className="inline-flex items-center gap-1 font-mono text-[11px] font-black uppercase text-astro hover:text-navy"
                      >
                        <span>Inspect</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Section B: 4-Column Opposite-Scrolling Precast Alliance Matrix (HexagonLogoShowcase Pattern) */}
      <section className="w-full select-none overflow-hidden border-b-2 border-navy/15 bg-white py-12 text-navy">
        <div className="w-full space-y-6 px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="flex flex-col justify-between gap-4 border-b border-navy/15 pb-5 md:flex-row md:items-end">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 border-l-2 border-astro bg-canvas px-3 py-1 font-mono text-[10.5px] font-black uppercase tracking-[0.2em] text-astro">
                <span>Precast Industry Affiliations</span>
              </div>
              <h2 className="font-display text-3xl font-black uppercase leading-none tracking-tighter text-navy sm:text-4xl">
                Associations &amp; <span className="text-astro">Technical Councils.</span>
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-3 border border-navy/15 bg-canvas p-3 text-center sm:grid-cols-4">
              <div>
                <span className="block font-mono text-[9px] font-bold uppercase text-navy/60">
                  Network Scale
                </span>
                <span className="font-display text-xs font-black uppercase text-navy">
                  28 Accredited Bodies
                </span>
              </div>
              <div>
                <span className="block font-mono text-[9px] font-bold uppercase text-navy/60">
                  Governing Codes
                </span>
                <span className="font-display text-xs font-black uppercase text-astro">
                  ACI · ASTM · AASHTO
                </span>
              </div>
              <div>
                <span className="block font-mono text-[9px] font-bold uppercase text-navy/60">
                  Scope
                </span>
                <span className="font-display text-xs font-black uppercase text-navy">
                  DOT &amp; Municipal
                </span>
              </div>
              <div>
                <span className="block font-mono text-[9px] font-bold uppercase text-navy/60">
                  Loop
                </span>
                <span className="font-display text-xs font-black uppercase text-astro">
                  Live Bidirectional
                </span>
              </div>
            </div>
          </div>

          <div className="grid h-[340px] grid-cols-2 gap-3 overflow-hidden sm:gap-4 md:grid-cols-4 lg:gap-6">
            {ALLIANCE_COLUMNS.map((col, colIdx) => {
              const goUp = colIdx % 2 === 0;
              return (
                <div
                  key={colIdx}
                  className="relative h-full overflow-hidden border border-navy/10 bg-canvas/60 px-2.5"
                >
                  <div
                    className={`flex flex-col gap-3.5 py-2 ${
                      goUp ? 'animate-marquee-up' : 'animate-marquee-down'
                    }`}
                  >
                    {col.map((item, idx) => (
                      <div
                        key={`${item.id}-${idx}`}
                        className="precast-concrete-slab flex items-center justify-between gap-3 border border-navy/15 p-3"
                      >
                        <div className="flex h-11 w-16 shrink-0 items-center justify-center bg-white p-1.5">
                          <img
                            src={item.src}
                            alt={item.alt}
                            className="h-full w-full object-contain"
                          />
                        </div>
                        <div className="min-w-0 flex-1 text-right">
                          <span className="block font-mono text-[9px] font-black uppercase text-astro">
                            MEMBER {String(item.id).padStart(2, '0')}
                          </span>
                          <span className="block truncate font-display text-[11px] font-black uppercase text-navy">
                            {item.title}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
