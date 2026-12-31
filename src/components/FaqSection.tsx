import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/mockData';
import { useInView } from '../hooks/useInView';

export function FaqSection() {
  const { ref, inView } = useInView();
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section id="faq" className="py-16 sm:py-22 bg-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`text-center mb-10 reveal ${inView ? 'in-view' : ''}`}
        >
          <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-teal-700">
            Frequently Asked Questions
          </p>
          <h2 className="mt-2 text-[30px] sm:text-[36px] font-extrabold tracking-[-0.025em] text-navy-900">
            Helpful Answers Before You Book
          </h2>
          <p className="mt-2.5 text-[15px] text-slate-600 max-w-xl mx-auto">
            General guidance about using this diagnostic demonstration website. For
            individual medical advice, always consult a qualified physician.
          </p>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'border-teal-300 bg-teal-50/25 shadow-sm'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <button
                  type="button"
                  id={`${item.id}-btn`}
                  aria-expanded={isOpen}
                  aria-controls={`${item.id}-panel`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 sm:px-6 py-4.5 text-left"
                >
                  <span className="text-[15.5px] font-bold text-navy-900">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-teal-600 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  id={`${item.id}-panel`}
                  role="region"
                  aria-labelledby={`${item.id}-btn`}
                  className={`grid transition-all duration-250 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 sm:px-6 pb-5 text-[14.5px] leading-relaxed text-slate-600">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
