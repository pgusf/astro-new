import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Compass,
  FileText,
  Globe,
  Mail,
  Menu,
  PhoneCall,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { COMPANY_INFO } from '../../data/astroData';
import { useSite } from '../../context/SiteContext';
import ProductsMenu from './menu/ProductsMenu';
import DivisionsMenu from './menu/DivisionsMenu';
import EngineeringMenu from './menu/EngineeringMenu';
import ProjectsMenu from './menu/ProjectsMenu';
import MobileMenu from './menu/MobileMenu';

const MENU_TABS = [
  { id: 'products', label: 'Products', to: '/products' },
  { id: 'divisions', label: 'Sitework', to: '/sitework' },
  { id: 'engineering', label: 'Engineering', to: '/engineering' },
  { id: 'projects', label: 'Projects', to: '/projects' },
];

const TOP_TICKER_ITEMS = [
  { label: 'Deer Park, NY Precast Foundry', icon: Compass },
  { label: 'Hinged Steel Formwork Precision', icon: Wrench },
  { label: 'ASTM · AASHTO HS20-44 · 4,000+ PSI', icon: ShieldCheck },
  { label: 'Suffolk & Nassau County DOT Approved', icon: CheckCircle2 },
  { label: 'Direct Crane-Boom Jobsite Delivery', icon: CheckCircle2 },
];

export default function Header() {
  const { lang, setLang, quoteItems, openQuoteModal, headerHidden } = useSite();
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef(null);
  const location = useLocation();
  const [menuRoute, setMenuRoute] = useState(location.pathname + location.hash);

  const currentRoute = location.pathname + location.hash;
  const effectiveActiveMenu = menuRoute === currentRoute ? activeMenu : null;
  const effectiveMobileOpen = menuRoute === currentRoute ? mobileOpen : false;

  useEffect(() => {
    const handleOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setActiveMenu(null);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setActiveMenu(null);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const openMenu = (id) => {
    setMenuRoute(currentRoute);
    setActiveMenu(id);
  };

  const isCollapsed = headerHidden && !effectiveActiveMenu && !effectiveMobileOpen;

  return (
    <header
      ref={headerRef}
      onMouseLeave={() => setActiveMenu(null)}
      className="fixed left-0 right-0 top-0 z-40 w-full select-none bg-white shadow-sm"
    >
      {/* Tier 1: Deep Navy Operations & Direct Dispatch Bar */}
      <div className="h-9 w-full border-b border-white/10 bg-navy-deep text-white sm:h-10">
        <div className="flex h-full w-full items-center justify-between gap-4 px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="min-w-0 flex-1 overflow-hidden">
            <div className="animate-ticker flex w-max items-center">
              {[...TOP_TICKER_ITEMS, ...TOP_TICKER_ITEMS].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <span
                    key={`${item.label}-${idx}`}
                    className="inline-flex shrink-0 items-center gap-1.5 pr-8 font-mono text-[10px] font-bold uppercase tracking-wider text-sky-200 sm:text-[11px]"
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0 text-sky" />
                    <span>{item.label}</span>
                  </span>
                );
              })}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3 sm:gap-5">
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="hidden items-center gap-1.5 font-mono text-[11px] font-bold tracking-wider text-white/90 transition hover:text-sky-300 md:inline-flex"
            >
              <Mail className="h-3.5 w-3.5 text-sky" />
              <span>{COMPANY_INFO.email}</span>
            </a>

            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] font-extrabold tracking-wider text-white transition hover:text-sky-300"
            >
              <PhoneCall className="h-3.5 w-3.5 text-sky" />
              <span>{COMPANY_INFO.phone}</span>
            </a>

            <div
              role="group"
              aria-label="Language selector"
              className="inline-flex items-center border border-white/20 bg-navy p-0.5 font-mono text-[10px] font-extrabold"
            >
              <Globe className="mx-1 h-3 w-3 text-sky" />
              {['EN', 'ES'].map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`px-1.5 py-0.5 transition ${
                    lang === code
                      ? 'bg-astro text-white'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tier 2: Architectural Brand Bar (Collapses cleanly on downward scroll) */}
      <div
        className={`w-full overflow-hidden bg-white transition-[height] duration-300 ease-out ${
          isCollapsed ? 'h-0' : 'h-16 sm:h-20 xl:h-[6rem]'
        }`}
      >
        <div className="flex h-full w-full items-center justify-between gap-4 px-4 sm:px-6 lg:px-10 xl:px-14">
          <Link
            to="/"
            onClick={() => setActiveMenu(null)}
            className="group flex shrink-0 items-center gap-3.5"
          >
            <img
              src="/images/astro-logo.png"
              alt="ASTRO Precast Concrete Manufacturing"
              className="h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02] sm:h-14 xl:h-[3.85rem]"
            />
            <div className="hidden border-l-2 border-navy/15 pl-3.5 sm:block">
              <span className="block font-display text-xs font-black uppercase tracking-wider text-navy">
                ASTRO Precast Manufacturing
              </span>
              <span className="block font-mono text-[10px] font-semibold uppercase tracking-widest text-astro">
                Deer Park, NY · Est. 1999
              </span>
            </div>
          </Link>

          {/* Center Structural Spec Callout */}
          <div
            aria-hidden="true"
            className="hidden min-w-0 flex-1 justify-center px-4 lg:flex xl:px-10"
          >
            <div className="w-full max-w-2xl text-navy">
              <div className="flex items-center justify-between font-mono text-[9.5px] font-bold uppercase tracking-[0.22em] text-navy/60">
                <span>Spec Sheet 01–146</span>
                <span className="font-black text-astro">Batch-Cast · Inspected · Delivered</span>
                <span>Long Island &amp; Regional</span>
              </div>
              <div className="mt-1.5 flex items-center">
                <span className="h-3.5 w-px bg-astro" />
                <span className="h-0 w-0 border-y-[4px] border-r-[8px] border-y-transparent border-r-astro" />
                <span className="h-px flex-1 bg-navy/35" />
                <span className="mx-3 whitespace-nowrap border border-navy bg-canvas px-3.5 py-0.5 font-mono text-[10px] font-black uppercase tracking-widest text-navy">
                  4,000+ PSI · AASHTO HS20-44
                </span>
                <span className="h-px flex-1 bg-navy/35" />
                <span className="h-0 w-0 border-l-[8px] border-y-[4px] border-y-transparent border-l-astro" />
                <span className="h-3.5 w-px bg-astro" />
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            <Link
              to="/catalogs"
              className="group hidden items-center gap-2.5 border border-navy/20 bg-canvas px-3.5 py-2 transition hover:border-astro hover:bg-white sm:inline-flex"
            >
              <FileText className="h-4 w-4 text-astro" />
              <div className="text-left leading-tight">
                <span className="block font-mono text-[9px] font-bold uppercase tracking-wider text-navy/60">
                  146-Page Book
                </span>
                <span className="inline-flex items-center gap-1 font-display text-xs font-black uppercase text-navy group-hover:text-astro">
                  <span>Spec Catalog</span>
                  <ArrowUpRight className="h-3 w-3" />
                </span>
              </div>
            </Link>

            <button
              type="button"
              onClick={() => {
                setMenuRoute(currentRoute);
                setMobileOpen(true);
              }}
              aria-label="Open menu"
              className="inline-flex h-10 w-10 items-center justify-center border border-navy/25 bg-canvas text-navy transition hover:border-astro hover:text-astro lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Tier 3: Bright ASTRO Blue Navigation Bar */}
      <div className="relative h-11 w-full border-b-2 border-navy bg-astro text-white">
        <div className="flex h-full w-full items-center justify-between gap-2 px-4 sm:px-6 lg:px-10 xl:px-14">
          <nav
            className="hidden h-full items-center lg:flex"
            aria-label="Primary Navigation"
          >
            {MENU_TABS.map((tab) => {
              const isOpen = effectiveActiveMenu === tab.id;
              const isCurrent = location.pathname.startsWith(tab.to);
              return (
                <div
                  key={tab.id}
                  onMouseEnter={() => openMenu(tab.id)}
                  className="relative flex h-full items-center"
                >
                  <Link
                    to={tab.to}
                    onClick={() => setActiveMenu(null)}
                    className={`flex h-full items-center gap-1 whitespace-nowrap border-t-4 px-3.5 font-display text-xs font-black uppercase tracking-wider transition-all duration-200 ${
                      isOpen || isCurrent
                        ? 'border-white bg-navy text-white'
                        : 'border-transparent text-white hover:border-sky-200 hover:bg-navy'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-white' : 'text-white/80'
                      }`}
                    />
                  </Link>
                </div>
              );
            })}

            <Link
              to="/catalogs"
              onMouseEnter={() => setActiveMenu(null)}
              className={`flex h-full items-center whitespace-nowrap border-t-4 px-3.5 font-display text-xs font-black uppercase tracking-wider transition-all duration-200 ${
                location.pathname === '/catalogs'
                  ? 'border-white bg-navy text-white'
                  : 'border-transparent text-white hover:border-sky-200 hover:bg-navy'
              }`}
            >
              Flipbook
            </Link>

            <Link
              to="/resources"
              onMouseEnter={() => setActiveMenu(null)}
              className={`flex h-full items-center whitespace-nowrap border-t-4 px-3.5 font-display text-xs font-black uppercase tracking-wider transition-all duration-200 ${
                location.pathname === '/resources'
                  ? 'border-white bg-navy text-white'
                  : 'border-transparent text-white hover:border-sky-200 hover:bg-navy'
              }`}
            >
              Resources
            </Link>

            <Link
              to="/products"
              onMouseEnter={() => setActiveMenu(null)}
              className="flex h-full items-center whitespace-nowrap border-t-4 border-transparent px-3.5 font-display text-xs font-black uppercase tracking-wider text-sky-200 transition-all duration-200 hover:border-sky-200 hover:bg-navy hover:text-white"
            >
              A–Z Index
            </Link>
          </nav>

          <span className="truncate font-mono text-[10px] font-black uppercase tracking-[0.2em] text-white lg:hidden">
            ASTRO Precast Concrete
          </span>

          <button
            type="button"
            onClick={() => openQuoteModal('Sitework Quote & Bid Desk')}
            className="inline-flex h-full items-center gap-2 whitespace-nowrap bg-navy px-5 font-display text-xs font-black uppercase tracking-wider text-white transition hover:bg-white hover:text-navy"
          >
            <span>{lang === 'ES' ? 'Cotizar Obra' : 'Request Sitework Bid'}</span>
            {quoteItems.length > 0 && (
              <span className="bg-astro px-1.5 py-0.5 font-mono text-[10px] font-black text-white">
                {quoteItems.length}
              </span>
            )}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {effectiveActiveMenu && (
        <div className="absolute left-0 right-0 top-full hidden border-b-2 border-navy/25 bg-surface shadow-2xl lg:block">
          {effectiveActiveMenu === 'products' && (
            <ProductsMenu onClose={() => setActiveMenu(null)} />
          )}
          {effectiveActiveMenu === 'divisions' && (
            <DivisionsMenu onClose={() => setActiveMenu(null)} />
          )}
          {effectiveActiveMenu === 'engineering' && (
            <EngineeringMenu onClose={() => setActiveMenu(null)} />
          )}
          {effectiveActiveMenu === 'projects' && (
            <ProjectsMenu onClose={() => setActiveMenu(null)} />
          )}
        </div>
      )}

      <MobileMenu open={effectiveMobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
