import {
  FileText,
  HeadphonesIcon,
  Home,
  Microscope,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useInView } from '../hooks/useInView';

const FEATURES = [
  {
    icon: Microscope,
    title: 'Advanced Laboratory Technology',
    description:
      'Designed around modern automated hematology and biochemistry workflows for consistent sample handling and clear digital output.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Control',
    description:
      'Demonstrates structured internal verification steps, barcoded sample tracking, and multi-stage review protocols across every panel.',
  },
  {
    icon: Users,
    title: 'Experienced Professionals',
    description:
      'Built to highlight the role of qualified pathologists, microbiologists, and trained phlebotomists working in coordination.',
  },
  {
    icon: Home,
    title: 'Convenient Home Collection',
    description:
      'Simple doorstep scheduling with morning fasting slots so routine testing fits comfortably into your household timetable.',
  },
  {
    icon: FileText,
    title: 'Digital Reports',
    description:
      'Well-organized online report summaries that make reference ranges and test categories easy to read and share with your doctor.',
  },
  {
    icon: HeadphonesIcon,
    title: 'Customer Support',
    description:
      'Dedicated help channels designed to guide patients through booking details, test preparation notes, and portal access.',
  },
];

export function WhyChooseUs() {
  const { ref, inView } = useInView();

  return (
    <section id="why-us" className="py-16 sm:py-22 bg-navy-900 text-white relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-6%] h-96 w-96 rounded-full bg-teal-500/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-[-6%] h-96 w-96 rounded-full bg-teal-400/8 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`max-w-2xl mb-12 reveal ${inView ? 'in-view' : ''}`}
        >
          <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-teal-400">
            Why Choose VitalScan
          </p>
          <h2 className="mt-2 text-[30px] sm:text-[36px] font-extrabold tracking-[-0.025em] text-white">
            Built for Clarity, Care & Convenience
          </h2>
          <p className="mt-2.5 text-[15.5px] leading-relaxed text-slate-300">
            Every touchpoint—from test discovery to sample collection and report
            review—is shaped to feel calm, transparent, and effortless.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                style={{ transitionDelay: `${(idx % 3) * 60}ms` }}
                className={`rounded-2xl bg-white/[0.05] border border-white/10 p-6 hover:bg-white/[0.08] hover:border-teal-400/40 transition-all duration-300 reveal ${
                  inView ? 'in-view' : ''
                }`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-500/15 text-teal-300">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-[18px] font-bold text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-slate-300">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
