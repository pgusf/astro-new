import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Layers, Plus, ShieldCheck } from 'lucide-react';
import { AZ_QUICK_LINKS, FEATURED_PRODUCTS } from '../../data/astroData';
import { useSite } from '../../context/SiteContext';

const CATEGORIES = [
  'All',
  'Septic & Interceptors',
  'Storm Drain & Sewer',
  'Stormwater Mgmt',
  'Slabs & Footings',
  'Curbs & Blocks',
];

export default function FeaturedProductsSection() {
  const { addToQuote, openQuoteModal } = useSite();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const visibleProducts = FEATURED_PRODUCTS.filter(
    (p) => selectedCategory === 'All' || p.category === selectedCategory
  );

  return (
    <section
      id="featured-products"
      className="w-full border-b-2 border-navy/15 bg-white py-12 text-navy"
    >
      <div className="w-full space-y-8 px-4 sm:px-6 lg:px-10 xl:px-14">
        {/* Industrial Header + Category Tabs */}
        <div className="flex flex-col justify-between gap-5 border-b border-navy/15 pb-6 lg:flex-row lg:items-end">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 border-l-2 border-astro bg-canvas px-3 py-1 font-mono text-[11px] font-black uppercase tracking-[0.2em] text-astro">
              <Layers className="h-3.5 w-3.5 text-astro" />
              <span>Deer Park Foundry Inventory · 15 Flagship SKUs</span>
            </div>
            <h2 className="font-display text-3xl font-black uppercase leading-[0.95] tracking-tighter text-navy sm:text-4xl md:text-5xl">
              Production <span className="text-astro">Precast Inventory.</span>
            </h2>
            <p className="max-w-2xl text-xs font-semibold leading-relaxed text-navy/75 sm:text-sm">
              In-stock precast concrete structures with documented dimensions, ASTM/AASHTO ratings, and catalog page cross-references—ready for direct yard pickup or boom-truck delivery.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`border px-3 py-2 font-mono text-[11px] font-black uppercase tracking-wider transition ${
                  selectedCategory === cat
                    ? 'border-navy bg-navy text-white'
                    : 'border-navy/20 bg-canvas text-navy hover:border-astro hover:text-astro'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Inventory Grid (Clean White Image Stages + Square Foundry Chrome) */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleProducts.map((product) => {
            const isTransparentPng = product.image.endsWith('.png');
            return (
              <article
                key={product.id}
                className="group relative flex flex-col justify-between overflow-hidden border border-navy/20 bg-white transition hover:border-astro hover:shadow-lg"
              >
                <span className="absolute left-0 top-0 z-20 h-1 w-0 bg-astro transition-all duration-300 group-hover:w-full" />

                <div>
                  <div className="relative flex h-48 w-full items-center justify-center border-b border-navy/10 bg-white p-4">
                    <span className="absolute left-2.5 top-2.5 bg-navy px-2 py-0.5 font-mono text-[10px] font-black uppercase text-white">
                      {product.sku}
                    </span>
                    <span className="absolute right-2.5 top-2.5 border border-navy/15 bg-canvas px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-astro">
                      {product.status} · {product.catalogPage}
                    </span>
                    <img
                      src={product.image}
                      alt={product.name}
                      className={`h-full w-full object-contain transition-transform duration-500 group-hover:scale-105 ${
                        isTransparentPng ? 'drop-shadow-md' : ''
                      }`}
                    />
                  </div>

                  <div className="p-4">
                    <span className="font-mono text-[10px] font-extrabold uppercase tracking-widest text-astro">
                      {product.category}
                    </span>
                    <h3 className="mt-1 line-clamp-2 font-display text-sm font-black uppercase leading-snug text-navy group-hover:text-astro">
                      {product.name}
                    </h3>
                    <p className="mt-2 font-mono text-[11px] leading-snug text-navy/75">
                      {product.dimensions}
                    </p>
                    <div className="mt-3 flex items-center gap-1.5 border-t border-navy/10 pt-2.5 font-mono text-[10px] font-bold uppercase text-navy/85">
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-astro" />
                      <span className="truncate">{product.standard}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center border-t border-navy/15 bg-canvas">
                  <Link
                    to={`/products/${product.id}`}
                    className="flex flex-1 items-center justify-center gap-1 border-r border-navy/15 px-3 py-2.5 font-mono text-[10.5px] font-black uppercase tracking-wider text-navy transition hover:bg-navy hover:text-white"
                  >
                    <span>Spec Sheet</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      addToQuote({ id: product.id, sku: product.sku, name: product.name });
                      openQuoteModal(product.name);
                    }}
                    className="flex items-center justify-center gap-1 bg-astro px-3.5 py-2.5 font-mono text-[10.5px] font-black uppercase tracking-wider text-white transition hover:bg-navy-deep"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Bid</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Continuous Two-Way A–Z Quick Spec Strip */}
        <div className="border-t-2 border-navy/15 pt-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-black uppercase tracking-[0.2em] text-navy">
              Direct A–Z Engineering Index · Instant Product Links
            </span>
            <Link
              to="/products"
              className="inline-flex items-center gap-1 font-mono text-xs font-black uppercase tracking-wider text-astro hover:text-navy"
            >
              <span>Open Full Directory (33+ SKUs)</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="overflow-hidden border border-navy/15 bg-canvas py-2.5">
            <div className="animate-marquee-right flex w-max items-center gap-2.5 whitespace-nowrap px-2">
              {[...AZ_QUICK_LINKS, ...AZ_QUICK_LINKS].map((link, idx) => (
                <Link
                  key={`${link.label}-${idx}`}
                  to={link.href}
                  className="inline-flex items-center gap-2 border border-navy/15 bg-white px-3 py-1.5 font-mono text-[11px] font-bold text-navy transition hover:border-astro hover:bg-navy hover:text-white"
                >
                  <span className="bg-astro px-1.5 py-0.5 text-[10px] font-black text-white">
                    {link.letter}
                  </span>
                  <span>{link.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
