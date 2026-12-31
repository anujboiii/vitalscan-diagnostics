import { useEffect, useState } from 'react';
import { CalendarCheck, Menu, User, X } from 'lucide-react';
import { VitalScanLogo } from './VitalScanLogo';

interface NavbarProps {
  cartCount: number;
  onOpenBooking: () => void;
  onOpenLogin: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Tests & Packages', href: '#tests' },
  { label: 'Health Checkups', href: '#packages' },
  { label: 'Our Laboratories', href: '#labs' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ cartCount, onOpenBooking, onOpenLogin }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_2px_20px_-6px_rgba(11,37,69,0.12)] border-b border-slate-200/80'
          : 'bg-white border-b border-slate-100'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[74px] items-center justify-between gap-4">
          {/* Logo */}
          <a
            href="#home"
            className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-lg"
            aria-label="VitalScan Diagnostics Home"
          >
            <VitalScanLogo />
          </a>

          {/* Desktop nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-[14px] font-medium text-slate-700 hover:text-navy-900 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop actions */}
          <div className="hidden xl:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              id="nav-login-btn"
              onClick={onOpenLogin}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[14px] font-medium text-navy-900 hover:bg-navy-50 rounded-lg transition-colors"
            >
              <User className="h-4 w-4 text-teal-600" />
              Login
            </button>

            <button
              type="button"
              id="nav-book-btn"
              onClick={onOpenBooking}
              className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-4.5 py-2.5 text-[14px] font-semibold text-white shadow-sm hover:bg-navy-800 active:scale-[0.99] transition-all"
            >
              <CalendarCheck className="h-4 w-4 text-teal-400" />
              <span>Book a Test</span>
              {cartCount > 0 && (
                <span className="ml-0.5 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-teal-500 px-1.5 text-[11px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile/Tablet controls */}
          <div className="flex xl:hidden items-center gap-2">
            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex items-center gap-1.5 rounded-xl bg-navy-900 px-3.5 py-2 text-[13px] font-semibold text-white hover:bg-navy-800 transition-colors"
            >
              <span className="hidden sm:inline">Book a Test</span>
              <span className="sm:hidden">Book</span>
              {cartCount > 0 && (
                <span className="inline-flex h-4.5 min-w-[18px] items-center justify-center rounded-full bg-teal-500 px-1 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              id="mobile-menu-toggle"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-navy-900 hover:bg-slate-50 transition-colors"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`xl:hidden overflow-hidden transition-all duration-300 ease-out border-t ${
          mobileOpen
            ? 'max-h-[480px] opacity-100 border-slate-200 bg-white'
            : 'max-h-0 opacity-0 border-transparent pointer-events-none'
        }`}
      >
        <nav aria-label="Mobile navigation" className="px-4 py-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium text-slate-700 hover:bg-navy-50 hover:text-navy-900 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 mt-2 border-t border-slate-100 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenLogin();
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-[14px] font-semibold text-navy-900 hover:bg-slate-50 transition-colors"
            >
              <User className="h-4 w-4 text-teal-600" />
              Login
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-[14px] font-semibold text-white hover:bg-teal-700 transition-colors"
            >
              <CalendarCheck className="h-4 w-4" />
              Book a Test
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
