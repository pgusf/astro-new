import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Globe2, Mail, MapPin, PhoneCall } from 'lucide-react';
import { COMPANY_INFO, PRODUCT_CATEGORIES } from '../../data/astroData';
import { useSite } from '../../context/SiteContext';

export default function Footer() {
  const { openQuoteModal } = useSite();
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="border-t-2 border-astro bg-navy-deep text-surface">
      <div className="w-full px-4 py-12 sm:px-6 lg:px-10 xl:px-14">
        <div className="grid grid-cols-1 items-center gap-8 border-b border-white/15 pb-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center bg-white px-4 py-2.5">
              <img
                src="/images/astro-logo.png"
                alt="ASTRO Precast Concrete Manufacturing"
                className="h-11 w-auto object-contain"
              />
            </div>
            <p className="mt-4 max-w-md text-xs font-medium leading-relaxed text-sky-200/85 sm:text-sm">
              Engineered precast concrete manufacturing, custom hinged steel formwork, PE-stamped submittals, and crane-boom dispatch for heavy civil and utility infrastructure.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {COMPANY_INFO.regions.map((region) => (
                <span
                  key={region}
                  className="border border-white/20 bg-white/5 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-sky-300"
                >
                  {region}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 border border-white/15 bg-navy/70 p-4 sm:grid-cols-3">
              <div>
                <div className="flex items-center gap-1.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-sky-300">
                  <MapPin className="h-3.5 w-3.5 text-sky" />
                  <span>NY FOUNDRY HQ</span>
                </div>
                <p className="mt-1 text-xs font-bold text-white">{COMPANY_INFO.address}</p>
              </div>
              <div>
                <div className="flex items-center gap-1.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-sky-300">
                  <PhoneCall className="h-3.5 w-3.5 text-sky" />
                  <span>DISPATCH DESK</span>
                </div>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="mt-1 block text-xs font-bold text-white transition hover:text-sky-300"
                >
                  {COMPANY_INFO.phone} · {COMPANY_INFO.hours}
                </a>
              </div>
              <div>
                <div className="flex items-center gap-1.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-sky-300">
                  <Mail className="h-3.5 w-3.5 text-sky" />
                  <span>ESTIMATING &amp; SUBMITTALS</span>
                </div>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="mt-1 block truncate text-xs font-bold text-white transition hover:text-sky-300"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center gap-2 font-mono text-[10px] font-black uppercase tracking-[0.2em] text-white">
                <span className="h-2 w-2 bg-astro" />
                <span>Core ASTRO Precast Product Divisions</span>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                {PRODUCT_CATEGORIES.slice(0, 5).map((item) => (
                  <Link
                    key={item.id}
                    to={item.href}
                    className="group flex items-center justify-between border border-white/15 bg-white/5 px-3 py-2 font-display text-[11px] font-extrabold uppercase tracking-wider text-white transition hover:border-sky hover:bg-astro"
                  >
                    <span className="truncate">{item.name}</span>
                    <ArrowUpRight className="h-3 w-3 shrink-0 text-sky-300 group-hover:text-white" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="border-b border-white/15 py-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <h4 className="flex items-center gap-2 font-mono text-xs font-black uppercase tracking-[0.22em] text-white">
              <Globe2 className="h-4 w-4 text-sky" />
              <span>WHERE WE OPERATE — LONG ISLAND, TRI-STATE, FLORIDA &amp; EASTERN SEABOARD</span>
            </h4>
            <span className="self-start border border-astro/60 bg-astro/15 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-sky-300 sm:self-auto">
              Suffolk &amp; Nassau DPW · AASHTO HS20-44
            </span>
          </div>
          <p className="mt-2 max-w-4xl text-xs font-medium leading-relaxed text-sky-200/80">
            {COMPANY_INFO.name} manufactures and dispatches wet-cast concrete infrastructure directly from Deer Park, NY, conforming to municipal DOT drainage standards, ASTM C857/C478, AASHTO HS20-44 traffic load specs, and SS-S-00210 butyl joint criteria.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 py-8 md:grid-cols-4 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <h4 className="font-mono text-[11px] font-extrabold uppercase tracking-[0.2em] text-sky-300">
              Drainage &amp; Catch Basins
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-sky-200/85">
              <li><Link to="/products/cb-b01d" className="hover:text-white">Catch Basins (12&quot;–84&quot;)</Link></li>
              <li><Link to="/products/lg-1ft" className="hover:text-white">Leaching Galleys (1&apos;–4&apos;)</Link></li>
              <li><Link to="/products/ar-83-str" className="hover:text-white">Storm &amp; Drywell Rings</Link></li>
              <li><Link to="/products/mh-4800" className="hover:text-white">Perforated Sanitary Rings</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-mono text-[11px] font-extrabold uppercase tracking-[0.2em] text-sky-300">
              Septic, Slabs &amp; Domes
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-sky-200/85">
              <li><Link to="/products/mf-em90" className="hover:text-white">Septic Tanks (1,000–2,500G)</Link></li>
              <li><Link to="/products/ww-int2500" className="hover:text-white">Grease Traps &amp; D-Box (5&apos;×7&apos;)</Link></li>
              <li><Link to="/products/ar-6-hd" className="hover:text-white">Low &amp; High Domes (6&apos;–12&apos;)</Link></li>
              <li><Link to="/products/sl-gang" className="hover:text-white">Circular Slabs &amp; Curb Stops</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-mono text-[11px] font-extrabold uppercase tracking-[0.2em] text-sky-300">
              Platform &amp; Engineering
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-sky-200/85">
              <li><Link to="/catalogs" className="hover:text-white">146-Page HD Flipbook &amp; PDF</Link></li>
              <li><Link to="/engineering#live-floor" className="hover:text-white">Live Production Floor</Link></li>
              <li><Link to="/engineering" className="hover:text-white">PE Engineering &amp; Submittals</Link></li>
              <li><Link to="/sitework" className="hover:text-white">Sitework Complete Lineup</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-mono text-[11px] font-extrabold uppercase tracking-[0.2em] text-sky-300">
              Projects &amp; Actions
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-sky-200/85">
              <li><Link to="/projects" className="hover:text-white">Civil Case Studies</Link></li>
              <li><Link to="/resources" className="hover:text-white">Standards &amp; Resources</Link></li>
              <li><Link to="/products" className="hover:text-white">Full A–Z Product Index</Link></li>
              <li>
                <button
                  type="button"
                  onClick={() => openQuoteModal('Sitework Quote & Bid Desk')}
                  className="font-bold text-sky-300 transition hover:text-white"
                >
                  Request Project Proposal →
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-sky-200/75">
          <div className="flex flex-wrap items-center gap-3">
            <span>{COMPANY_INFO.copyright}</span>
            <span className="hidden text-white/25 sm:inline">|</span>
            <span className="font-mono text-[11px]">{COMPANY_INFO.standards}</span>
          </div>

          <button
            type="button"
            onClick={scrollTop}
            className="inline-flex items-center gap-1.5 border border-white/20 bg-white/5 px-3.5 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-white transition hover:border-sky hover:bg-astro"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
