import { useMemo, useState } from 'react';
import { Clock, MapPin, Navigation, Phone, Search } from 'lucide-react';
import { LAB_LOCATIONS } from '../data/mockData';
import { useInView } from '../hooks/useInView';
import type { LabLocation } from '../types';

interface LabLocatorProps {
  onDirections: (location: LabLocation) => void;
}

export function LabLocator({ onDirections }: LabLocatorProps) {
  const { ref, inView } = useInView();
  const [search, setSearch] = useState('');
  const [activeId, setActiveId] = useState<string>(LAB_LOCATIONS[0].id);

  const filteredLabs = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return LAB_LOCATIONS;
    return LAB_LOCATIONS.filter(
      (lab) =>
        lab.city.toLowerCase().includes(q) ||
        lab.area.toLowerCase().includes(q) ||
        lab.pinCode.includes(q) ||
        lab.name.toLowerCase().includes(q) ||
        lab.address.toLowerCase().includes(q)
    );
  }, [search]);

  const activeLab =
    filteredLabs.find((l) => l.id === activeId) ?? filteredLabs[0] ?? LAB_LOCATIONS[0];

  return (
    <section id="labs" className="py-16 sm:py-22 bg-slate-50/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 reveal ${
            inView ? 'in-view' : ''
          }`}
        >
          <div className="max-w-2xl">
            <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-teal-700">
              Our Laboratories
            </p>
            <h2 className="mt-2 text-[30px] sm:text-[36px] font-extrabold tracking-[-0.025em] text-navy-900">
              Sample Diagnostic Centres — Bhopal
            </h2>
            <p className="mt-2 text-[15px] text-slate-600 leading-relaxed">
              Explore fictional sample locations and demo opening hours across Bhopal.
              None of the listed addresses are real operating diagnostic laboratories.
            </p>
          </div>
          <span className="inline-flex items-center self-start md:self-auto rounded-full bg-amber-50 border border-amber-200 px-3.5 py-1.5 text-[12px] font-semibold text-amber-800">
            Fictional demo locations only
          </span>
        </div>

        {/* Search bar */}
        <div className="mb-6 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 max-w-xl">
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
            <input
              id="lab-search-input"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by city, locality, or PIN code (e.g., Bhopal, Arera, 462016)..."
              className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-[14.5px] text-navy-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-3 focus:ring-teal-500/10"
            />
          </div>
          <div className="flex flex-wrap gap-2 items-center">
            {['All', '462016', '462011', '462042'].map((pin) => (
              <button
                key={pin}
                type="button"
                onClick={() => setSearch(pin === 'All' ? '' : pin)}
                className={`rounded-lg px-3 py-2 text-[13px] font-medium transition-colors ${
                  (pin === 'All' && search === '') || search === pin
                    ? 'bg-navy-900 text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:border-teal-400'
                }`}
              >
                {pin === 'All' ? 'All Centres' : pin}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Address cards */}
          <div className="lg:col-span-6 space-y-3.5 max-h-[500px] overflow-y-auto pr-1">
            {filteredLabs.length === 0 ? (
              <div className="rounded-2xl bg-white border border-slate-200 p-8 text-center">
                <p className="font-semibold text-navy-900">
                  No demo centres match &ldquo;{search}&rdquo;
                </p>
                <p className="text-[13.5px] text-slate-500 mt-1">
                  Try searching for &ldquo;Bhopal&rdquo;, &ldquo;Arera Colony&rdquo;, &ldquo;MP Nagar&rdquo;, or PIN 462016.
                </p>
              </div>
            ) : (
              filteredLabs.map((lab) => {
                const selected = lab.id === activeLab.id;
                return (
                  <div
                    key={lab.id}
                    onClick={() => setActiveId(lab.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveId(lab.id);
                      }
                    }}
                    className={`rounded-2xl p-5 transition-all text-left border cursor-pointer ${
                      selected
                        ? 'bg-white border-teal-500 shadow-[0_12px_30px_-14px_rgba(13,148,136,0.28)]'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span
                          className={`inline-flex rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                            lab.type === 'Reference Lab'
                              ? 'bg-navy-900 text-white'
                              : 'bg-teal-50 text-teal-700'
                          }`}
                        >
                          {lab.type}
                        </span>
                        <h3 className="mt-2 text-[16px] font-bold text-navy-900">
                          {lab.name}
                        </h3>
                      </div>
                      <span className="shrink-0 rounded-lg bg-slate-100 px-2.5 py-1 text-[12px] font-semibold text-slate-600">
                        {lab.pinCode}
                      </span>
                    </div>

                    <div className="mt-3 space-y-1.5 text-[13px] text-slate-600">
                      <p className="flex items-start gap-2">
                        <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-teal-600" />
                        <span>{lab.address}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock className="h-4 w-4 shrink-0 text-navy-700" />
                        <span>{lab.hours}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Phone className="h-4 w-4 shrink-0 text-slate-400" />
                        <span>{lab.phone}</span>
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100">
                      <div className="flex flex-wrap gap-1.5">
                        {lab.services.map((svc) => (
                          <span
                            key={svc}
                            className="rounded-md bg-slate-50 border border-slate-200/80 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                          >
                            {svc}
                          </span>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDirections(lab);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3 py-1.5 text-[12.5px] font-semibold text-white hover:bg-teal-600 transition-colors"
                      >
                        <Navigation className="h-3.5 w-3.5" />
                        Directions
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Interactive Schematic Map of Bhopal Demo Centres */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[380px] rounded-[24px] overflow-hidden bg-[#EEF4F8] border border-slate-200 shadow-[0_14px_40px_-20px_rgba(11,37,69,0.12)] flex flex-col">
              <div className="flex items-center justify-between px-5 py-3.5 bg-white border-b border-slate-200">
                <div>
                  <p className="text-[13.5px] font-bold text-navy-900">
                    Bhopal Schematic Demo Map
                  </p>
                  <p className="text-[11.5px] text-slate-500">
                    Click a marker to inspect sample centre details
                  </p>
                </div>
                <span className="rounded-full bg-teal-50 px-2.5 py-1 text-[11px] font-semibold text-teal-700">
                  Interactive Preview
                </span>
              </div>

              <div className="relative flex-1 min-h-[320px]">
                {/* Abstract clean city-map SVG */}
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="xMidYMid slice"
                  className="absolute inset-0 h-full w-full"
                  aria-label="Schematic map showing fictional Bhopal demo laboratory locations"
                >
                  {/* Soft terrain & Upper Lake shape */}
                  <rect width="100" height="100" fill="#EFF5F9" />
                  <path
                    d="M 10 42 Q 22 36 33 44 Q 44 50 38 60 Q 25 65 14 57 Q 5 50 10 42 Z"
                    fill="#CBE4EC"
                    opacity="0.85"
                  />
                  <text
                    x="16"
                    y="52"
                    fontSize="2.7"
                    fill="#2D6A7D"
                    fontWeight="600"
                    opacity="0.75"
                  >
                    Bhojtal Lake (ref.)
                  </text>

                  {/* Arterial road curves */}
                  <g stroke="#FFFFFF" strokeWidth="1.6" fill="none" strokeLinecap="round">
                    <path d="M 8 22 Q 40 28 56 40 T 92 66" />
                    <path d="M 18 82 Q 40 62 56 40 T 86 18" />
                    <path d="M 35 74 Q 54 64 64 58 T 94 46" />
                    <path d="M 64 58 Q 68 70 74 72 T 86 90" />
                    <path d="M 24 26 Q 48 16 76 24" />
                  </g>
                  <g stroke="#D7E3EC" strokeWidth="0.4" fill="none" strokeDasharray="1.5 1.5">
                    <path d="M 5 50 L 95 50" />
                    <path d="M 50 5 L 50 95" />
                  </g>
                </svg>

                {/* Interactive marker pins */}
                {LAB_LOCATIONS.map((lab) => {
                  const selected = lab.id === activeLab.id;
                  const visible = filteredLabs.some((f) => f.id === lab.id);
                  return (
                    <button
                      key={lab.id}
                      type="button"
                      onClick={() => setActiveId(lab.id)}
                      style={{
                        left: `${lab.mapPosition.x}%`,
                        top: `${lab.mapPosition.y}%`,
                        opacity: visible ? 1 : 0.3,
                      }}
                      aria-label={`Select ${lab.area} demo centre`}
                      className="absolute -translate-x-1/2 -translate-y-1/2 group focus:outline-none z-10 transition-all"
                    >
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-full shadow-lg transition-transform ${
                          selected
                            ? 'bg-teal-600 text-white scale-115 ring-4 ring-teal-500/25'
                            : 'bg-navy-900 text-white hover:scale-110'
                        }`}
                      >
                        <MapPin className="h-4.5 w-4.5" />
                      </span>
                      <span
                        className={`mt-1 block whitespace-nowrap rounded-md px-2 py-0.5 text-[11px] font-semibold shadow-sm ${
                          selected
                            ? 'bg-navy-900 text-white'
                            : 'bg-white/95 text-navy-900'
                        }`}
                      >
                        {lab.area}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Selected lab panel docked cleanly below map so no marker overlaps */}
              <div className="border-t border-slate-200 bg-white px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                    Selected Demo Centre
                  </p>
                  <p className="text-[14.5px] font-bold text-navy-900 truncate">
                    {activeLab.name}
                  </p>
                  <p className="text-[12.5px] text-slate-500 truncate">
                    {activeLab.hours}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onDirections(activeLab)}
                  className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-[13px] font-semibold text-white hover:bg-teal-700 transition-colors"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  Directions
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
