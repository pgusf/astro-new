import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Mail,
  PhoneCall,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { COMPANY_INFO, ENGINEERING_DESK_PILLARS } from '../../data/astroData';
import { useSite } from '../../context/SiteContext';

const DISCIPLINES = [
  'Catch Basins & Drainage',
  'Leaching Galleys (1\'–4\')',
  'Septic & Grease Interceptors',
  'Domes, Rings & Circular Slabs',
  'Custom Steel Formwork & Molds',
  'PE Submittals & Shop Drawings',
];

export default function EngineeringDeskSection() {
  const { openQuoteModal, addToQuote } = useSite();
  const [selectedDiscipline, setSelectedDiscipline] = useState(DISCIPLINES[0]);
  const [orgName, setOrgName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [notes, setNotes] = useState('');
  const [urgency, setUrgency] = useState('Standard Schedule (1–2 Weeks)');
  const [submitted, setSubmitted] = useState(false);

  const handleDispatch = (e) => {
    e.preventDefault();
    addToQuote({
      id: `rfq-${Date.now()}`,
      sku: 'PROJECT BID',
      name: `${selectedDiscipline}${orgName ? ` — ${orgName}` : ''}`,
    });
    setSubmitted(true);
  };

  return (
    <div className="w-full">
      {/* Part 1: Critical Path Architectural Split + Engineering Pillars */}
      <section className="w-full border-b-2 border-navy/15 bg-white py-12 text-navy">
        <div className="w-full space-y-8 px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
            {/* Dark Navy Critical Path Statement Card */}
            <div className="flex flex-col justify-between bg-navy-deep p-6 text-white lg:col-span-5 sm:p-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 border-l-2 border-sky bg-white/10 px-3 py-1 font-mono text-[10px] font-black uppercase tracking-[0.2em] text-sky-300">
                  <span>Deer Park Submittals &amp; Dispatch</span>
                </div>
                <h2 className="font-display text-3xl font-black uppercase leading-none tracking-tighter text-white sm:text-4xl">
                  From Shop Drawing <span className="text-sky-300">To Trench Placement.</span>
                </h2>
                <p className="border-l-2 border-astro pl-3.5 text-xs font-medium leading-relaxed text-sky-200/85 sm:text-sm">
                  Contractors and civil engineers get immediate catalog cut-sheets, verified HS20-44 load ratings, and direct crane-boom delivery scheduled straight out of Deer Park, NY.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-5">
                <Link
                  to="/catalogs"
                  className="inline-flex items-center gap-2 bg-white px-5 py-2.5 font-mono text-xs font-black uppercase tracking-wider text-navy transition hover:bg-astro hover:text-white"
                >
                  <span>Open 146-Pg Catalog</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <span className="font-mono text-[11px] font-bold uppercase text-sky-300">
                  No Email Gate
                </span>
              </div>
            </div>

            {/* 3 Engineering & Submittal Pillar Cards */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:col-span-7">
              {ENGINEERING_DESK_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.badge}
                  className="group relative flex flex-col justify-between overflow-hidden border border-navy/20 bg-canvas p-5 transition hover:border-astro hover:bg-white hover:shadow-md"
                >
                  <span className="absolute left-0 top-0 h-1 w-0 bg-astro transition-all duration-300 group-hover:w-full" />

                  <div>
                    <div className="flex items-center justify-between border-b border-navy/10 pb-2.5 font-mono text-[10px] font-black uppercase">
                      <span className="text-astro">{pillar.badge}</span>
                      <span className="text-navy/40">0{idx + 1}</span>
                    </div>
                    <h3 className="mt-3 font-display text-base font-black uppercase leading-snug text-navy group-hover:text-astro">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-navy/75">{pillar.desc}</p>
                    <ul className="mt-4 space-y-2">
                      {pillar.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2 font-mono text-[11px] font-semibold text-navy/85"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-astro" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to={pillar.href}
                    className="mt-5 inline-flex items-center justify-between border-t border-navy/10 pt-3 font-mono text-[11px] font-black uppercase tracking-wider text-navy transition group-hover:text-astro"
                  >
                    <span>{pillar.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Part 2: Proposal & Dispatch Terminal (Matching ContactTerminal Layout) */}
      <section
        id="contact"
        className="blueprint-grid relative w-full bg-canvas py-12 text-navy"
      >
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="mb-8 flex flex-col justify-between gap-4 border-b border-navy/15 pb-5 md:flex-row md:items-end">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 border-l-2 border-astro bg-white px-3 py-1 font-mono text-[11px] font-black uppercase tracking-[0.2em] text-astro">
                <span>Direct Estimating &amp; Dispatch Desk</span>
              </div>
              <h2 className="font-display text-3xl font-black uppercase leading-none tracking-tighter text-navy sm:text-4xl">
                Proposal &amp; <span className="text-astro">Quote Terminal.</span>
              </h2>
            </div>

            <div className="flex items-center gap-2 border border-astro/25 bg-white px-4 py-2 font-mono text-xs font-bold text-navy">
              <CheckCircle2 className="h-4 w-4 text-astro" />
              <span>Rapid Yard Dispatch · {COMPANY_INFO.hours}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Left 5 Cols: Guarantees & Direct Comms */}
            <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
              <div className="space-y-4">
                <div className="border-l-4 border-astro bg-white p-5 shadow-xs">
                  <div className="flex items-center gap-2 font-mono text-xs font-black uppercase text-navy">
                    <ShieldCheck className="h-4 w-4 text-astro" />
                    <span>Certified Precast &amp; County Spec</span>
                  </div>
                  <p className="mt-2 text-xs font-medium leading-relaxed text-navy/80">
                    All units cast to 4,000+ PSI concrete, ASTM A-615 Grade 60 reinforcement, and Suffolk/Nassau DPW and AASHTO HS20-44 traffic loading mandates.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="flex items-center gap-3 border border-navy/15 bg-white p-4 transition hover:border-astro"
                  >
                    <PhoneCall className="h-5 w-5 shrink-0 text-astro" />
                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] font-bold uppercase text-navy/60">
                        Direct Phone
                      </span>
                      <span className="block truncate font-mono text-xs font-black text-navy">
                        {COMPANY_INFO.phone}
                      </span>
                    </div>
                  </a>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="flex items-center gap-3 border border-navy/15 bg-white p-4 transition hover:border-astro"
                  >
                    <Mail className="h-5 w-5 shrink-0 text-astro" />
                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] font-bold uppercase text-navy/60">
                        Estimating Email
                      </span>
                      <span className="block truncate font-mono text-xs font-black text-navy">
                        {COMPANY_INFO.email}
                      </span>
                    </div>
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={() => openQuoteModal(selectedDiscipline)}
                className="inline-flex w-full items-center justify-between bg-navy-deep px-6 py-4 font-display text-xs font-black uppercase tracking-widest text-white transition hover:bg-astro"
              >
                <span>Open Full Bid Basket &amp; Spec Manager</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Right 7 Cols: Interactive Project Diagnostic Form */}
            <div className="relative border border-navy/25 bg-white p-6 shadow-lg lg:col-span-7 sm:p-8">
              <span className="absolute left-0 top-0 h-full w-1.5 bg-astro" />

              {submitted ? (
                <div className="flex h-full flex-col items-start justify-center space-y-4 pl-2">
                  <div className="inline-flex items-center gap-2 bg-astro px-3 py-1 font-mono text-xs font-black uppercase text-white">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Proposal Added to Active Bid Packet</span>
                  </div>
                  <h3 className="font-display text-2xl font-black uppercase text-navy">
                    Ready For Estimating Review
                  </h3>
                  <p className="text-xs leading-relaxed text-navy/80 sm:text-sm">
                    Your inquiry for <strong>{selectedDiscipline}</strong> ({urgency}) has been added to your session bid basket. Open the bid modal above or email plans directly to{' '}
                    <a href={`mailto:${COMPANY_INFO.email}`} className="font-bold text-astro underline">
                      {COMPANY_INFO.email}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="bg-navy px-5 py-2.5 font-mono text-xs font-black uppercase text-white transition hover:bg-astro"
                  >
                    Submit Another Discipline
                  </button>
                </div>
              ) : (
                <form onSubmit={handleDispatch} className="space-y-5 pl-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy/15 pb-3">
                    <div>
                      <h3 className="font-display text-base font-black uppercase text-navy">
                        Project Bid &amp; Take-Off Form
                      </h3>
                      <p className="font-mono text-[11px] text-navy/65">
                        Select precast discipline, site location, or custom mold requirements
                      </p>
                    </div>
                    <span className="border border-navy/15 bg-canvas px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-astro">
                      Direct Yard Routing
                    </span>
                  </div>

                  {/* Discipline Chips */}
                  <div>
                    <label className="mb-2 block font-mono text-[10px] font-black uppercase tracking-widest text-navy/70">
                      Select Product Discipline
                    </label>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {DISCIPLINES.map((disc) => (
                        <button
                          key={disc}
                          type="button"
                          onClick={() => setSelectedDiscipline(disc)}
                          className={`border px-3 py-2 text-left font-mono text-[11px] font-bold transition ${
                            selectedDiscipline === disc
                              ? 'border-astro bg-astro text-white'
                              : 'border-navy/20 bg-canvas text-navy hover:border-astro'
                          }`}
                        >
                          {disc}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block font-mono text-[10px] font-black uppercase tracking-widest text-navy/70">
                        Contractor / Firm Name
                      </label>
                      <input
                        type="text"
                        required
                        value={orgName}
                        onChange={(e) => setOrgName(e.target.value)}
                        placeholder="e.g. Tri-State Civil LLC"
                        className="w-full border border-navy/25 bg-canvas px-3 py-2.5 font-mono text-xs text-navy focus:border-astro focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block font-mono text-[10px] font-black uppercase tracking-widest text-navy/70">
                        Phone or Email
                      </label>
                      <input
                        type="text"
                        required
                        value={contactInfo}
                        onChange={(e) => setContactInfo(e.target.value)}
                        placeholder="(631) 000-0000 / email"
                        className="w-full border border-navy/25 bg-canvas px-3 py-2.5 font-mono text-xs text-navy focus:border-astro focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block font-mono text-[10px] font-black uppercase tracking-widest text-navy/70">
                        Delivery Timeline
                      </label>
                      <select
                        value={urgency}
                        onChange={(e) => setUrgency(e.target.value)}
                        className="w-full border border-navy/25 bg-canvas px-3 py-2.5 font-mono text-xs text-navy focus:border-astro focus:bg-white focus:outline-none"
                      >
                        <option>Immediate (&lt; 48 Hours)</option>
                        <option>Standard Schedule (1–2 Weeks)</option>
                        <option>Custom Formwork / Take-Off</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block font-mono text-[10px] font-black uppercase tracking-widest text-navy/70">
                        Jobsite / Notes
                      </label>
                      <input
                        type="text"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="County, SKU qty, knockout size..."
                        className="w-full border border-navy/25 bg-canvas px-3 py-2.5 font-mono text-xs text-navy focus:border-astro focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 bg-astro px-6 py-3.5 font-display text-xs font-black uppercase tracking-widest text-white transition hover:bg-navy-deep"
                  >
                    <Send className="h-4 w-4" />
                    <span>Stage Bid Request &amp; Dispatch</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
