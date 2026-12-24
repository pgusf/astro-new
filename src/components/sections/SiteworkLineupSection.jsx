import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Plus, Search, Shield } from 'lucide-react';
import { SITEWORK_LINEUP } from '../../data/astroData';
import { useSite } from '../../context/SiteContext';

const POPULAR_NODES = [
  { label: 'Catch Basins', query: 'CATCH BASINS' },
  { label: 'Leaching Galleys', query: 'LEACHING GALLEYS' },
  { label: 'Septic & Grease', query: 'SEPTIC' },
  { label: 'Low & High Domes', query: 'DOMES' },
  { label: 'Storm Rings', query: 'RINGS' },
  { label: 'Slabs & Curb Stops', query: 'SLABS' },
];

export default function SiteworkLineupSection() {
  const { addToQuote, openQuoteModal } = useSite();
  const [search, setSearch] = useState('');
  const [submittedSearch, setSubmittedSearch] = useState('');

  const activeQuery = (submittedSearch || search).trim().toUpperCase();

  const filteredItems = SITEWORK_LINEUP.filter((item) => {
    if (!activeQuery) return true;
    const hay = `${item.title} ${item.catalogRange} ${item.summary} ${item.bullets.join(' ')}`.toUpperCase();
    return hay.includes(activeQuery);
  });

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSubmittedSearch(search);
  };

  return (
    <section id="sitework-lineup" className="w-full border-b-2 border-navy/15 bg-white text-navy">
      {/* PEG-Style HeroEngineering Industrial Search Command Band */}
      <div className="relative w-full overflow-hidden border-b border-white/10 bg-navy py-10 text-white">
        <div aria-hidden="true" className="blueprint-grid-dark pointer-events-none absolute inset-0 opacity-60" />

        <div className="relative z-10 flex w-full flex-col items-center space-y-5 px-4 text-center sm:px-6 lg:px-10 xl:px-14">
          <div className="space-y-1.5">
            <p className="font-mono text-[10px] font-black uppercase tracking-[0.26em] text-sky-300">
              ASTRO Foundry Sitework Directory
            </p>
            <h2 className="font-display text-3xl font-black uppercase leading-none tracking-tighter text-white sm:text-4xl md:text-5xl">
              PRECAST LINEUP <span className="text-sky-300">READY TO DELIVER.</span>
            </h2>
          </div>

          {/* Sharp Square Full-Width Search Form Matching PEG */}
          <form
            onSubmit={handleSearchSubmit}
            className="flex w-full max-w-4xl items-stretch overflow-hidden border-2 border-white/25 bg-white shadow-[0_12px_30px_rgba(0,0,0,0.25)]"
          >
            <div className="flex items-center pl-4 text-astro">
              <Search className="h-5 w-5" />
            </div>
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                if (!e.target.value.trim()) setSubmittedSearch('');
              }}
              placeholder="Search Catch Basins, Leaching Galleys, Septic Tanks, HS20-44..."
              aria-label="Search sitework precast lineup"
              className="w-full border-0 bg-transparent px-4 py-4 font-display text-sm font-bold text-navy placeholder:text-astro/70 focus:outline-none sm:text-base"
            />
            <button
              type="submit"
              className="shrink-0 cursor-pointer bg-astro px-5 font-display text-xs font-black uppercase tracking-widest text-white transition hover:bg-navy-deep sm:px-8"
            >
              FILTER LINEUP
            </button>
          </form>

          {/* Quick Family Filter Links */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[10px] font-black uppercase tracking-[0.2em]">
            <span className="text-white/65">Product Families:</span>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setSubmittedSearch('');
              }}
              className={`cursor-pointer transition-colors ${
                !activeQuery ? 'text-white underline' : 'text-sky-300 hover:text-white'
              }`}
            >
              All Families (6)
            </button>
            {POPULAR_NODES.map((node) => {
              const isSelected = activeQuery === node.query;
              return (
                <button
                  key={node.label}
                  type="button"
                  onClick={() => {
                    setSearch(node.query);
                    setSubmittedSearch(node.query);
                  }}
                  className={`cursor-pointer transition-colors ${
                    isSelected ? 'text-white underline' : 'text-sky-300 hover:text-white'
                  }`}
                >
                  {node.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main White-Ground Blueprint Grid Product Portfolio */}
      <div className="blueprint-grid w-full bg-canvas py-12">
        <div className="w-full space-y-6 px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-navy/15 pb-4">
            <div className="inline-flex items-center gap-2 border-l-2 border-astro bg-white px-3 py-1 font-mono text-[11px] font-black uppercase tracking-[0.2em] text-astro">
              <Shield className="h-3.5 w-3.5 text-astro" />
              <span>DOT &amp; Municipal Precast Lineup</span>
            </div>
            <span className="font-mono text-xs font-bold uppercase text-navy/70">
              Showing {filteredItems.length} of {SITEWORK_LINEUP.length} Core Families
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => {
              const isTransparentPng = item.image.endsWith('.png');
              return (
                <article
                  key={item.title}
                  className="group relative flex flex-col justify-between overflow-hidden border border-navy/20 bg-white transition hover:border-astro hover:shadow-xl"
                >
                  <span className="absolute left-0 top-0 z-20 h-1 w-0 bg-astro transition-all duration-300 group-hover:w-full" />

                  <div>
                    <div className="relative flex h-56 w-full items-center justify-center overflow-hidden border-b border-navy/10 bg-white p-4">
                      <span className="absolute left-3 top-3 z-10 bg-navy px-2.5 py-1 font-mono text-[10px] font-black uppercase tracking-wider text-white">
                        {item.catalogRange}
                      </span>
                      <img
                        src={item.image}
                        alt={item.title}
                        className={`h-full w-full object-contain transition-transform duration-500 group-hover:scale-105 ${
                          isTransparentPng ? 'drop-shadow-md' : ''
                        }`}
                      />
                    </div>

                    <div className="p-5">
                      <h3 className="font-display text-xl font-black uppercase tracking-tight text-navy group-hover:text-astro">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs font-medium leading-relaxed text-navy/75">
                        {item.summary}
                      </p>

                      <ul className="mt-4 space-y-1.5 border-t border-navy/10 pt-3">
                        {item.bullets.map((b) => (
                          <li
                            key={b}
                            className="flex items-start gap-2 font-mono text-[11px] font-semibold text-navy/85"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-astro" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex items-center border-t border-navy/15 bg-canvas">
                    <Link
                      to={item.href}
                      className="flex flex-1 items-center justify-center gap-1.5 border-r border-navy/15 px-4 py-3 font-mono text-[11px] font-black uppercase tracking-wider text-navy transition hover:bg-navy hover:text-white"
                    >
                      <span>Inspect Specs</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        addToQuote({
                          id: item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                          sku: item.catalogRange,
                          name: item.title,
                        });
                        openQuoteModal(item.title);
                      }}
                      className="flex items-center justify-center gap-1.5 bg-astro px-4 py-3 font-mono text-[11px] font-black uppercase tracking-wider text-white transition hover:bg-navy-deep"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Add to Bid</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {filteredItems.length === 0 && (
            <div className="border border-navy/20 bg-white p-8 text-center">
              <p className="font-display text-sm font-black uppercase text-navy">
                No sitework families match &ldquo;{search}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setSubmittedSearch('');
                }}
                className="mt-3 bg-navy px-4 py-2 font-mono text-xs font-bold uppercase text-white"
              >
                Reset Filter
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
