import { ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import { HEALTH_PACKAGES } from '../data/mockData';
import { useInView } from '../hooks/useInView';
import type { HealthPackage } from '../types';

interface HealthPackagesProps {
  onViewPackage: (pkg: HealthPackage) => void;
  onBookPackage: (pkg: HealthPackage) => void;
}

export function HealthPackages({ onViewPackage, onBookPackage }: HealthPackagesProps) {
  const { ref, inView } = useInView();

  return (
    <section id="packages" className="py-16 sm:py-22 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 reveal ${
            inView ? 'in-view' : ''
          }`}
        >
          <div className="max-w-2xl">
            <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-teal-700">
              Preventive Care
            </p>
            <h2 className="mt-2 text-[30px] sm:text-[36px] font-extrabold tracking-[-0.025em] text-navy-900">
              Health Checkup Packages
            </h2>
            <p className="mt-2.5 text-[15.5px] text-slate-600 leading-relaxed">
              Thoughtfully grouped panels tailored for routine wellness, metabolic
              screening, and family care. Prices listed are illustrative demo figures.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 self-start md:self-auto rounded-full bg-navy-50 px-3.5 py-1.5 text-[12.5px] font-semibold text-navy-800">
            <Layers className="h-3.5 w-3.5 text-teal-600" />
            5 curated demo packages
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {HEALTH_PACKAGES.map((pkg, idx) => {
            const isFeatured = Boolean(pkg.featured);

            return (
              <article
                key={pkg.id}
                style={{ transitionDelay: `${(idx % 3) * 60}ms` }}
                className={`relative flex flex-col justify-between rounded-[22px] p-6 transition-all duration-300 reveal ${
                  inView ? 'in-view' : ''
                } ${
                  isFeatured
                    ? 'bg-navy-900 text-white shadow-[0_24px_55px_-20px_rgba(11,37,69,0.45)] ring-1 ring-navy-800'
                    : 'bg-white text-navy-900 border border-slate-200/90 shadow-[0_8px_30px_-14px_rgba(11,37,69,0.09)] hover:shadow-[0_20px_45px_-18px_rgba(11,37,69,0.16)] hover:border-teal-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-[11.5px] font-semibold ${
                        isFeatured
                          ? 'bg-teal-500/20 text-teal-300'
                          : 'bg-teal-50 text-teal-700'
                      }`}
                    >
                      Includes {pkg.testCount} tests
                    </span>
                    {isFeatured && (
                      <span className="text-[11px] font-bold uppercase tracking-wider text-teal-400">
                        Most Chosen
                      </span>
                    )}
                  </div>

                  <h3
                    className={`text-[21px] font-extrabold tracking-[-0.02em] ${
                      isFeatured ? 'text-white' : 'text-navy-900'
                    }`}
                  >
                    {pkg.name}
                  </h3>
                  <p
                    className={`mt-1 text-[13px] font-medium ${
                      isFeatured ? 'text-teal-300' : 'text-teal-700'
                    }`}
                  >
                    {pkg.tagline}
                  </p>

                  <p
                    className={`mt-3 text-[14px] leading-relaxed ${
                      isFeatured ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {pkg.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t pt-4 border-current/10">
                    {pkg.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[13.5px]">
                        <CheckCircle2
                          className={`h-4 w-4 mt-0.5 shrink-0 ${
                            isFeatured ? 'text-teal-400' : 'text-teal-600'
                          }`}
                        />
                        <span className={isFeatured ? 'text-slate-200' : 'text-slate-700'}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`mt-6 pt-5 border-t ${
                    isFeatured ? 'border-white/10' : 'border-slate-100'
                  }`}
                >
                  <div className="flex items-baseline justify-between mb-4">
                    <div>
                      <span
                        className={`text-[28px] font-extrabold tracking-tight ${
                          isFeatured ? 'text-white' : 'text-navy-900'
                        }`}
                      >
                        ₹{pkg.price.toLocaleString('en-IN')}
                      </span>
                      <span
                        className={`ml-1.5 text-[11.5px] font-medium ${
                          isFeatured ? 'text-slate-400' : 'text-slate-400'
                        }`}
                      >
                        illustrative price
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => onViewPackage(pkg)}
                      className={`rounded-xl px-3.5 py-2.5 text-[13.5px] font-semibold transition-colors ${
                        isFeatured
                          ? 'border border-white/20 text-white hover:bg-white/10'
                          : 'border border-slate-200 text-navy-900 hover:bg-slate-50'
                      }`}
                    >
                      View Details
                    </button>
                    <button
                      type="button"
                      onClick={() => onBookPackage(pkg)}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-[13.5px] font-semibold transition-colors ${
                        isFeatured
                          ? 'bg-teal-500 text-navy-950 hover:bg-teal-400'
                          : 'bg-navy-900 text-white hover:bg-teal-600'
                      }`}
                    >
                      Select
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
