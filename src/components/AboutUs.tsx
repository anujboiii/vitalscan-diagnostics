import { CheckCircle2, HeartPulse, Microscope, ShieldCheck } from 'lucide-react';
import { useInView } from '../hooks/useInView';

export function AboutUs() {
  const { ref, inView } = useInView();

  return (
    <section id="about" className="py-16 sm:py-22 bg-slate-50/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`grid lg:grid-cols-12 gap-10 lg:gap-12 items-center reveal ${
            inView ? 'in-view' : ''
          }`}
        >
          {/* Left Photography Collage */}
          <div className="lg:col-span-6 space-y-4">
            <div className="overflow-hidden rounded-[22px] shadow-[0_20px_50px_-22px_rgba(11,37,69,0.2)] ring-1 ring-slate-200/80 aspect-[16/9] bg-slate-100">
              <img
                src="./images/about-lab.jpg"
                alt="Spacious modern diagnostic laboratory interior with automated analyzers and technologists reviewing digital data"
                className="h-full w-full object-cover"
                loading="eager"
              />
            </div>

            <div className="grid sm:grid-cols-5 gap-4 items-center">
              <div className="sm:col-span-3 overflow-hidden rounded-[18px] shadow-md ring-1 ring-slate-200/80 aspect-[4/3] bg-slate-100">
                <img
                  src="./images/health-consultation.jpg"
                  alt="Doctor reviewing digital test reports on a tablet with a smiling patient"
                  className="h-full w-full object-cover object-top"
                  loading="eager"
                />
              </div>
              <div className="sm:col-span-2 rounded-[18px] bg-navy-900 p-5 text-white h-full flex flex-col justify-center">
                <p className="text-[11px] font-bold uppercase tracking-wider text-teal-300">
                  Demo Brand Focus
                </p>
                <p className="mt-2 text-[22px] font-extrabold leading-tight">
                  Clarity First
                </p>
                <p className="mt-2 text-[13px] text-slate-300 leading-relaxed">
                  Human-centered diagnostic experiences built around clear communication.
                </p>
              </div>
            </div>
          </div>

          {/* Right Narrative */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-teal-700">
                About VitalScan Diagnostics
              </p>
              <h2 className="mt-2 text-[30px] sm:text-[36px] font-extrabold tracking-[-0.025em] text-navy-900">
                Making Diagnostic Care Simpler, Clearer & More Accessible
              </h2>
            </div>

            <p className="text-[15.5px] leading-relaxed text-slate-600">
              VitalScan Diagnostics is a fictional Indian diagnostic brand created to
              demonstrate how modern preventive healthcare and clinical laboratory services
              can feel calm, organized, and easy to navigate.
            </p>

            <p className="text-[15.5px] leading-relaxed text-slate-600">
              Our demo mission centres on three everyday priorities: bringing transparent
              test information to patients and families, supporting convenient home sample
              collection, and presenting structured digital reports that help clinicians
              hold more informed conversations.
            </p>

            <div className="grid sm:grid-cols-2 gap-3.5 pt-2">
              {[
                {
                  icon: Microscope,
                  title: 'Preventive & Routine Panels',
                  text: 'Hematology, thyroid, diabetes, vitamin, liver, and kidney screening.',
                },
                {
                  icon: HeartPulse,
                  title: 'Patient-Friendly Design',
                  text: 'Plain-language preparation guides and clear test breakdowns.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Responsible Demo Data',
                  text: 'Illustrative prices and fictional sample records throughout.',
                },
                {
                  icon: CheckCircle2,
                  title: 'Convenient Digital Flow',
                  text: 'Search, schedule, and review sample reports in minutes.',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-white p-4 border border-slate-200/80"
                  >
                    <Icon className="h-5 w-5 text-teal-600" />
                    <h3 className="mt-2.5 text-[14.5px] font-bold text-navy-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-slate-500">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
