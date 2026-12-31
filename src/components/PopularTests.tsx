import { Clock, Droplets, Eye, Plus } from 'lucide-react';
import { DIAGNOSTIC_TESTS } from '../data/mockData';
import { useInView } from '../hooks/useInView';
import type { DiagnosticTest } from '../types';

interface PopularTestsProps {
  onViewTest: (test: DiagnosticTest) => void;
  onBookTest: (test: DiagnosticTest) => void;
}

export function PopularTests({ onViewTest, onBookTest }: PopularTestsProps) {
  const { ref, inView } = useInView();
  const popularTests = DIAGNOSTIC_TESTS.filter((t) => t.popular);

  return (
    <section id="tests" className="py-16 sm:py-22 bg-slate-50/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 reveal ${
            inView ? 'in-view' : ''
          }`}
        >
          <div className="max-w-2xl">
            <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-teal-700">
              Diagnostic Catalogue
            </p>
            <h2 className="mt-2 text-[30px] sm:text-[36px] font-extrabold tracking-[-0.025em] text-navy-900">
              Popular Diagnostic Tests
            </h2>
            <p className="mt-2.5 text-[15.5px] text-slate-600 leading-relaxed">
              Essential laboratory screenings designed for everyday health monitoring. All
              prices shown are illustrative demo amounts in INR, not clinical pricing.
            </p>
          </div>
          <p className="text-[12.5px] font-medium text-slate-500 bg-white border border-slate-200 rounded-full px-3.5 py-1.5 self-start md:self-auto">
            Illustrative demo pricing (INR)
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {popularTests.map((test, idx) => (
            <article
              key={test.id}
              style={{ transitionDelay: `${(idx % 4) * 55}ms` }}
              className={`group flex flex-col justify-between rounded-2xl bg-white p-5 border border-slate-200/90 shadow-[0_6px_24px_-12px_rgba(11,37,69,0.08)] hover:shadow-[0_18px_40px_-18px_rgba(11,37,69,0.18)] hover:border-teal-300/80 transition-all duration-300 reveal ${
                inView ? 'in-view' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center rounded-lg bg-teal-50 px-2.5 py-1 text-[11.5px] font-semibold text-teal-700">
                    {test.category}
                  </span>
                  <span className="text-[11px] font-medium text-slate-400">
                    {test.parametersCount} {test.parametersCount === 1 ? 'param' : 'params'}
                  </span>
                </div>

                <h3 className="text-[17px] font-bold leading-snug text-navy-900 group-hover:text-teal-700 transition-colors">
                  {test.name}
                </h3>

                <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">
                  {test.description}
                </p>

                <div className="mt-4 space-y-2 border-t border-slate-100 pt-3.5 text-[12.5px] text-slate-600">
                  <div className="flex items-center gap-2">
                    <Droplets className="h-3.5 w-3.5 shrink-0 text-teal-600" />
                    <span>
                      <span className="font-medium text-slate-800">Sample:</span>{' '}
                      {test.sampleType}
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Clock className="h-3.5 w-3.5 mt-0.5 shrink-0 text-navy-700" />
                    <span>
                      <span className="font-medium text-slate-800">Prep:</span>{' '}
                      {test.preparation}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100">
                <div className="flex items-baseline justify-between mb-3.5">
                  <div>
                    <span className="text-[22px] font-extrabold tracking-tight text-navy-900">
                      ₹{test.price.toLocaleString('en-IN')}
                    </span>
                    <span className="ml-1.5 text-[11px] font-medium text-slate-400">
                      demo price
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onViewTest(test)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[13px] font-semibold text-navy-900 hover:bg-slate-50 hover:border-slate-300 transition-colors"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    View Details
                  </button>
                  <button
                    type="button"
                    onClick={() => onBookTest(test)}
                    className="inline-flex items-center justify-center gap-1 rounded-xl bg-navy-900 px-3 py-2 text-[13px] font-semibold text-white hover:bg-teal-600 transition-colors"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Book Now
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
