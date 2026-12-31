import { Mail, MapPin, Phone } from 'lucide-react';
import { VitalScanLogo } from './VitalScanLogo';

interface FooterProps {
  onOpenPolicy: (policy: 'privacy' | 'terms') => void;
  onOpenBooking: () => void;
}

export function Footer({ onOpenPolicy, onOpenBooking }: FooterProps) {
  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#home" aria-label="VitalScan Diagnostics Home">
              <VitalScanLogo variant="light" />
            </a>
            <p className="text-[13.5px] leading-relaxed text-slate-400 max-w-sm">
              A modern, fictional Indian diagnostic laboratory experience showcasing
              preventive health packages, home sample collection, and digital report
              access with clarity and care.
            </p>
            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex items-center rounded-xl bg-teal-500 px-4 py-2 text-[13px] font-bold text-navy-950 hover:bg-teal-400 transition-colors"
            >
              Book a Test (Demo)
            </button>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[13px] font-bold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-[13.5px]">
              {[
                { label: 'Home', href: '#home' },
                { label: 'About Us', href: '#about' },
                { label: 'Health Packages', href: '#packages' },
                { label: 'Our Laboratories', href: '#labs' },
                { label: 'Report Portal', href: '#reports' },
                { label: 'FAQs', href: '#faq' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-teal-300 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Test Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-[13px] font-bold uppercase tracking-wider text-white mb-4">
              Test Categories
            </h3>
            <ul className="space-y-2.5 text-[13.5px]">
              {[
                'Blood Tests & CBC',
                'Diabetes & HbA1c',
                'Thyroid Profile',
                'Liver & Kidney Function',
                'Vitamin D & B12',
                'Heart Health Screening',
              ].map((label) => (
                <li key={label}>
                  <a
                    href="#search"
                    className="text-slate-400 hover:text-teal-300 transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Support */}
          <div className="lg:col-span-3">
            <h3 className="text-[13px] font-bold uppercase tracking-wider text-white mb-4">
              Customer Support
            </h3>
            <ul className="space-y-3 text-[13.5px] text-slate-400">
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 shrink-0 mt-0.5 text-teal-400" />
                <span>+91 755 010 2400 (Demo)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 shrink-0 mt-0.5 text-teal-400" />
                <span>care@vitalscan-demo.example</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-teal-400" />
                <span>E-4 Arera Colony, Bhopal, MP 462016 (Fictional Demo)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-[12.5px]">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-5 gap-y-2 text-slate-400">
            <span>© 2026 VitalScan Diagnostics Demo. All rights reserved.</span>
            <button
              type="button"
              onClick={() => onOpenPolicy('privacy')}
              className="hover:text-teal-300 transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicy('terms')}
              className="hover:text-teal-300 transition-colors"
            >
              Terms and Conditions
            </button>
          </div>

          <p className="rounded-lg bg-white/5 border border-white/10 px-3 py-1.5 text-[12px] font-medium text-teal-200 text-center">
            Fictional demonstration website. Not an operating diagnostic laboratory.
          </p>
        </div>
      </div>
    </footer>
  );
}
