import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Layers, ShieldCheck } from 'lucide-react';
import { MARKET_SECTORS } from '../../data/astroData';
import { useSite } from '../../context/SiteContext';

export default function DivisionsGridSection() {
  const { openQuoteModal } = useSite();

  return (
    <section className="w-full border-b-2 border-navy/15 bg-white py-12 text-navy">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        {/* Header Split Matching PEG Industrial Services Banner */}
        <div className="mb-8 grid grid-cols-1 items-center gap-6 border-b border-navy/15 pb-6 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-8">
            <div className="inline-flex items-center gap-2 border-l-2 border-astro bg-canvas px-3 py-1 font-mono text-[11px] font-black uppercase tracking-[0.2em] text-astro">
              <Layers className="h-3.5 w-3.5 text-astro" />
              <span>Core Precast Divisions</span>
            </div>
            <h2 className="font-display text-3xl font-black uppercase leading-[0.95] tracking-tighter text-navy sm:text-4xl md:text-5xl">
              Engineered <span className="text-astro">Precast Sectors.</span>
            </h2>
            <p className="max-w-2xl text-xs font-semibold leading-relaxed text-navy/75 sm:text-sm">
              Six specialized wet-cast divisions precision-formed in steel molds to satisfy Suffolk, Nassau, NYSDOT, AASHTO HS20-44, and commercial civil engineering specifications.
            </p>
          </div>

          <div className="flex justify-start lg:col-span-4 lg:justify-end">
            <div className="w-full border-2 border-navy bg-canvas p-5">
              <div className="flex items-center gap-2 font-mono text-[10px] font-black uppercase tracking-widest text-astro">
                <ShieldCheck className="h-4 w-4 text-astro" />
                <span>Custom Casting &amp; Submittals</span>
              </div>
              <p className="mt-1.5 text-xs font-medium leading-relaxed text-navy/80">
                Need non-standard manhole pipe knockouts, step locations, or heavy HS20-44 slabs?
              </p>
              <button
                type="button"
                onClick={() => openQuoteModal('Custom Division Engineering Request')}
                className="mt-3 inline-flex items-center gap-1.5 bg-navy px-4 py-2 font-display text-[11px] font-black uppercase tracking-wider text-white transition hover:bg-astro"
              >
                <span>Request Technical Quote</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* 6 Sweep-Animation Precast Division Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MARKET_SECTORS.map((sector) => {
            const isTransparentPng = sector.image.endsWith('.png');
            return (
              <Link
                key={sector.code}
                to={sector.href}
                className="group relative flex flex-col justify-between overflow-hidden border border-navy/15 bg-navy-deep p-5 text-white transition-all duration-300"
              >
                {/* Signature Rising Blue Curtain Sweep on Hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-0 translate-y-full bg-astro transition-transform duration-500 ease-out group-hover:translate-y-0"
                />

                <div className="relative z-10 flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-xs font-black tracking-widest text-sky-300 transition-colors group-hover:text-white">
                      DIV {sector.code} · {sector.catalogRef}
                    </span>
                    <h3 className="mt-1.5 font-display text-xl font-black uppercase leading-tight tracking-tight text-white sm:text-2xl">
                      {sector.title}
                    </h3>
                  </div>
                  <span className="font-mono text-xs font-black uppercase text-white/25 group-hover:text-white/40">
                    {sector.bgWord}
                  </span>
                </div>

                {/* Large White Product Frame inside Industrial Card */}
                <div className="relative z-10 my-4 flex h-44 w-full items-center justify-center overflow-hidden border border-white/15 bg-white p-3">
                  <img
                    src={sector.image}
                    alt={sector.title}
                    className={`h-full w-full object-contain transition-transform duration-500 group-hover:scale-105 ${
                      isTransparentPng ? 'drop-shadow-md' : ''
                    }`}
                  />
                  <span className="absolute bottom-2 right-2 bg-navy/90 px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-white">
                    {sector.sizeRange}
                  </span>
                </div>

                <div className="relative z-10 space-y-3">
                  <p className="text-xs font-medium leading-relaxed text-sky-200/90 transition-colors group-hover:text-white">
                    {sector.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {sector.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-white/20 bg-white/10 px-2 py-0.5 font-mono text-[10px] font-bold text-white"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between border-t border-white/15 pt-3 font-mono text-[11px] font-black uppercase tracking-wider">
                    <span className="text-sky-300 group-hover:text-white">
                      {sector.concreteSpec}
                    </span>
                    <span className="inline-flex items-center gap-1 text-white">
                      <span>Explore</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
