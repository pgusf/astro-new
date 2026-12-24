import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Pause, Play, Radio, Wrench } from 'lucide-react';
import { CUSTOM_CAPABILITIES, FABRICATION_MILESTONES, LIVE_BAYS } from '../../data/astroData';
import { useSite } from '../../context/SiteContext';

export default function LiveFloorAndCustomSection() {
  const { openQuoteModal } = useSite();
  const [selectedBayIdx, setSelectedBayIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setSelectedBayIdx((prev) => (prev + 1) % LIVE_BAYS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused]);

  const bay = LIVE_BAYS[selectedBayIdx];
  const isTransparentPng = bay.image.endsWith('.png');

  return (
    <section
      id="live-floor"
      className="relative w-full overflow-hidden border-b-2 border-astro bg-navy-deep py-14 text-white"
    >
      <div aria-hidden="true" className="blueprint-grid-dark pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative z-10 w-full space-y-12 px-4 sm:px-6 lg:px-10 xl:px-14">
        {/* Header Bar */}
        <div className="flex flex-col justify-between gap-5 border-b border-white/15 pb-6 lg:flex-row lg:items-end">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 border-l-2 border-sky bg-white/10 px-3 py-1 font-mono text-[11px] font-black uppercase tracking-[0.2em] text-white">
              <Radio className="h-3.5 w-3.5 animate-pulse text-sky" />
              <span>Deer Park Foundry Floor &amp; Custom Fabrication</span>
            </div>
            <h2 className="font-display text-3xl font-black uppercase leading-none tracking-tighter text-white sm:text-4xl md:text-5xl">
              Live Casting Bays &amp; <span className="text-sky-300">Custom Steel Forms.</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="inline-flex items-center gap-2 border border-white/25 bg-white/10 px-4 py-2 font-mono text-xs font-bold uppercase text-white transition hover:border-sky hover:bg-astro"
            >
              {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              <span>{paused ? 'Resume Auto Bay' : 'Pause Cycle'}</span>
            </button>
            <button
              type="button"
              onClick={() => openQuoteModal('Custom Precast Engineering & Bay Inquiry')}
              className="inline-flex items-center gap-2 bg-astro px-5 py-2 font-display text-xs font-black uppercase tracking-wider text-white transition hover:bg-white hover:text-navy"
            >
              <span>Request Custom Pour</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Live Bay Telemetry + Active Stage */}
        <div
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          className="grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          {/* Left 5 Cols: Selectable Bay List */}
          <div className="space-y-2.5 lg:col-span-5">
            {LIVE_BAYS.map((item, idx) => {
              const active = idx === selectedBayIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedBayIdx(idx)}
                  className={`w-full border p-4 text-left transition ${
                    active
                      ? 'border-sky bg-astro text-white'
                      : 'border-white/15 bg-navy/80 text-white hover:border-white/40 hover:bg-navy'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] font-black uppercase tracking-widest">
                    <span className={active ? 'text-white' : 'text-sky-300'}>{item.id}</span>
                    <span className={active ? 'text-white/90' : 'text-white/60'}>{item.code}</span>
                  </div>
                  <h3 className="mt-1 font-display text-sm font-black uppercase tracking-tight sm:text-base">
                    {item.title}
                  </h3>
                  <div className="mt-2.5 flex items-center gap-3 font-mono text-[10px]">
                    <div className="h-1.5 flex-1 bg-white/20">
                      <div
                        className={`h-full transition-all duration-500 ${
                          active ? 'bg-white' : 'bg-sky'
                        }`}
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                    <span className="font-bold">{item.progress}%</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right 7 Cols: Active Bay Showcase Panel */}
          <div className="flex flex-col justify-between border border-white/20 bg-navy p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-3 font-mono text-xs">
              <span className="font-bold text-sky-300">{bay.cam}</span>
              <span className="border border-white/20 bg-white/10 px-2.5 py-0.5 text-[10px] font-black uppercase text-white">
                {bay.threshold}
              </span>
            </div>

            <div className="my-4 flex h-72 w-full items-center justify-center overflow-hidden border border-white/15 bg-white p-4 sm:h-80">
              <img
                src={bay.image}
                alt={bay.title}
                className={`h-full w-full object-contain ${
                  isTransparentPng ? 'drop-shadow-md' : ''
                }`}
              />
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="font-display text-xl font-black uppercase tracking-tight text-white">
                  {bay.title}
                </h3>
                <p className="mt-1 text-xs font-medium leading-relaxed text-sky-200/85 sm:text-sm">
                  {bay.detail}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 border-t border-white/15 pt-4 font-mono text-xs sm:grid-cols-3">
                <div>
                  <span className="block text-[10px] uppercase text-sky-300">CONCRETE MIX</span>
                  <span className="font-bold text-white">{bay.mix}</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase text-sky-300">PLACEMENT</span>
                  <span className="font-bold text-white">{bay.placement}</span>
                </div>
                <div className="col-span-2 flex items-center sm:col-span-1 sm:justify-end">
                  <Link
                    to="/products"
                    className="inline-flex items-center gap-1.5 bg-white px-4 py-2 font-mono text-[11px] font-black uppercase text-navy transition hover:bg-astro hover:text-white"
                  >
                    <span>Browse Bay SKUs</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Fabrication Sequence & Custom Capabilities Loaded Upfront */}
        <div className="space-y-6 border-t border-white/15 pt-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-xs font-black uppercase tracking-[0.2em] text-sky-300">
              <Wrench className="h-4 w-4 text-sky" />
              <span>5-Stage QC Sequence &amp; Custom Precast Engineering</span>
            </div>
            <Link
              to="/engineering"
              className="inline-flex items-center gap-1 font-mono text-xs font-black uppercase text-white hover:text-sky-300"
            >
              <span>Engineering Portal</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {FABRICATION_MILESTONES.map((m) => (
              <div
                key={m.step}
                className="border border-white/15 bg-navy/85 p-4 transition hover:border-sky"
              >
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="font-black text-sky-300">STAGE {m.step}</span>
                  <span className="border border-white/15 bg-white/10 px-2 py-0.5 text-[9px] font-bold uppercase text-white">
                    {m.state}
                  </span>
                </div>
                <h4 className="mt-2 font-display text-sm font-black uppercase leading-snug text-white">
                  {m.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-sky-200/80">{m.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CUSTOM_CAPABILITIES.map((cap) => (
              <div
                key={cap.title}
                className="group relative overflow-hidden border border-white/15 bg-navy p-5 transition hover:border-sky"
              >
                <span className="absolute left-0 top-0 h-1 w-0 bg-sky transition-all duration-300 group-hover:w-full" />
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-black uppercase tracking-widest text-sky-300">
                    {cap.subtitle}
                  </span>
                  <CheckCircle2 className="h-4 w-4 text-sky" />
                </div>
                <h4 className="mt-2 font-display text-lg font-black uppercase tracking-tight text-white">
                  {cap.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-sky-200/85">{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* PEG PrecastSkeletonShowcase Bottom Bright-Blue Conveyor Banner */}
      <div className="relative z-20 mt-8 w-full overflow-hidden bg-astro py-2 shadow-xs">
        <div className="animate-marquee-right flex w-max items-center whitespace-nowrap font-mono text-[11px] font-black uppercase tracking-[0.22em] text-white">
          {[
            '4,000+ PSI WET-CAST CONCRETE',
            'AASHTO HS20-44 TRAFFIC RATED',
            'SUFFOLK & NASSAU COUNTY DOT SPEC',
            'HINGED STEEL FORMWORK ACCURACY',
            'CRANE-BOOM FLEET DIRECT DELIVERY',
            'ASTM C857 · C478 · SS-S-00210',
            '4,000+ PSI WET-CAST CONCRETE',
            'AASHTO HS20-44 TRAFFIC RATED',
            'SUFFOLK & NASSAU COUNTY DOT SPEC',
            'HINGED STEEL FORMWORK ACCURACY',
            'CRANE-BOOM FLEET DIRECT DELIVERY',
            'ASTM C857 · C478 · SS-S-00210',
          ].map((label, i) => (
            <span key={`${label}-${i}`} className="inline-flex items-center gap-6 px-6">
              <span>{label}</span>
              <span className="h-1.5 w-1.5 bg-white" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
