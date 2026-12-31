import { type FormEvent, useEffect, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Droplets,
  FlaskConical,
  Info,
  Lock,
  MapPin,
  Navigation,
  Trash2,
  X,
} from 'lucide-react';
import { TIME_SLOTS } from '../data/mockData';
import type {
  BookingItem,
  DiagnosticTest,
  HealthPackage,
  LabLocation,
} from '../types';

/* Accessible backdrop shell */
function ModalShell({
  onClose,
  title,
  children,
  maxWidth = 'max-w-xl',
}: {
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  maxWidth?: string;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-navy-950/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className={`animate-modal-in relative w-full ${maxWidth} max-h-[90vh] overflow-y-auto rounded-[24px] bg-white shadow-2xl border border-slate-200`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-slate-100 bg-white/95 backdrop-blur-md px-6 py-4">
          <h2 className="text-[19px] font-bold text-navy-900">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-navy-900 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

/* 1. Test Detail Modal */
export function TestDetailModal({
  test,
  onClose,
  onBook,
}: {
  test: DiagnosticTest;
  onClose: () => void;
  onBook: (test: DiagnosticTest) => void;
}) {
  return (
    <ModalShell title={test.name} onClose={onClose}>
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-teal-50 px-2.5 py-1 text-[12px] font-semibold text-teal-700">
              {test.category}
            </span>
            <span className="text-[12px] font-medium text-slate-400">
              Code: {test.shortCode}
            </span>
          </div>
          <div className="text-right">
            <span className="text-[24px] font-extrabold text-navy-900">
              ₹{test.price.toLocaleString('en-IN')}
            </span>
            <span className="ml-1.5 text-[11.5px] text-slate-400">demo price</span>
          </div>
        </div>

        <p className="text-[14.5px] leading-relaxed text-slate-600">
          {test.detailedOverview}
        </p>

        <div className="grid sm:grid-cols-3 gap-3 rounded-2xl bg-slate-50 p-4 border border-slate-100 text-[13px]">
          <div className="flex items-start gap-2">
            <Droplets className="h-4 w-4 shrink-0 mt-0.5 text-teal-600" />
            <div>
              <p className="font-semibold text-navy-900">Sample Type</p>
              <p className="text-slate-600">{test.sampleType}</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <Clock className="h-4 w-4 shrink-0 mt-0.5 text-navy-700" />
            <div>
              <p className="font-semibold text-navy-900">Preparation</p>
              <p className="text-slate-600">{test.preparation}</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <FlaskConical className="h-4 w-4 shrink-0 mt-0.5 text-teal-600" />
            <div>
              <p className="font-semibold text-navy-900">Turnaround</p>
              <p className="text-slate-600">{test.reportTime}</p>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-[14px] font-bold text-navy-900 mb-2.5">
            Sample Parameters Covered ({test.parametersCount} total)
          </h3>
          <ul className="grid sm:grid-cols-2 gap-2">
            {test.parameters.map((param) => (
              <li
                key={param}
                className="flex items-center gap-2 rounded-xl border border-slate-100 bg-white px-3 py-2 text-[13px] text-slate-700"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-600" />
                {param}
              </li>
            ))}
          </ul>
        </div>

        <p className="text-[12px] text-slate-500">
          Note: Information and pricing are illustrative for this fictional demo. Always
          follow preparation guidance from your healthcare provider.
        </p>

        <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-4 py-2.5 text-[14px] font-semibold text-slate-700 hover:bg-slate-50"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onBook(test);
              onClose();
            }}
            className="rounded-xl bg-navy-900 px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-teal-600 transition-colors"
          >
            Book This Test (Demo)
          </button>
        </div>
      </div>
    </ModalShell>
  );
}

/* 2. Package Detail Modal */
export function PackageDetailModal({
  pkg,
  onClose,
  onBook,
}: {
  pkg: HealthPackage;
  onClose: () => void;
  onBook: (pkg: HealthPackage) => void;
}) {
  return (
    <ModalShell title={pkg.name} onClose={onClose}>
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full bg-teal-50 px-3 py-1 text-[12px] font-semibold text-teal-700">
            Includes {pkg.testCount} tests · {pkg.recommendedFor}
          </span>
          <div className="text-right">
            <span className="text-[26px] font-extrabold text-navy-900">
              ₹{pkg.price.toLocaleString('en-IN')}
            </span>
            <span className="ml-1.5 text-[11.5px] text-slate-400">illustrative</span>
          </div>
        </div>

        <p className="text-[14.5px] leading-relaxed text-slate-600">
          {pkg.description}
        </p>

        <div className="grid sm:grid-cols-2 gap-3 rounded-2xl bg-slate-50 p-4 border border-slate-100 text-[13px]">
          <div>
            <p className="font-semibold text-navy-900">Recommended Preparation</p>
            <p className="text-slate-600 mt-0.5">{pkg.preparation}</p>
          </div>
          <div>
            <p className="font-semibold text-navy-900">Estimated Demo Report Time</p>
            <p className="text-slate-600 mt-0.5">{pkg.reportTime}</p>
          </div>
        </div>

        <div>
          <h3 className="text-[14px] font-bold text-navy-900 mb-2.5">
            Included Profiles
          </h3>
          <ul className="grid sm:grid-cols-2 gap-2">
            {pkg.includedProfiles.map((profile) => (
              <li
                key={profile}
                className="flex items-center gap-2 rounded-xl border border-slate-100 bg-white px-3 py-2 text-[13px] text-slate-700"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-600" />
                {profile}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-4 py-2.5 text-[14px] font-semibold text-slate-700 hover:bg-slate-50"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onBook(pkg);
              onClose();
            }}
            className="rounded-xl bg-navy-900 px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-teal-600 transition-colors"
          >
            Select Package (Demo)
          </button>
        </div>
      </div>
    </ModalShell>
  );
}

/* 3. Booking Drawer / Checkout Modal */
export function BookingModal({
  items,
  onRemove,
  onClear,
  onClose,
}: {
  items: BookingItem[];
  onRemove: (id: string) => void;
  onClear: () => void;
  onClose: () => void;
}) {
  const today = new Date().toISOString().split('T')[0];
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(today);
  const [slot, setSlot] = useState(TIME_SLOTS[0]);
  const [collectionType, setCollectionType] = useState<'home' | 'centre'>('home');
  const [error, setError] = useState('');
  const [confirmedId, setConfirmedId] = useState<string | null>(null);

  const subtotal = items.reduce((sum, i) => sum + i.price, 0);

  const handleConfirm = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim()) {
      setError('Please enter a demo name.');
      return;
    }
    if (!/^\d{10}$/.test(phone.trim())) {
      setError('Please enter a 10-digit demo mobile number.');
      return;
    }
    setConfirmedId(`VSD-BK-${Math.floor(100000 + Math.random() * 900000)}`);
  };

  return (
    <ModalShell title="Book a Diagnostic Test (Demo)" onClose={onClose} maxWidth="max-w-xl">
      {confirmedId ? (
        <div className="py-6 text-center space-y-4">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-teal-600">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <div>
            <h3 className="text-[22px] font-bold text-navy-900">
              Simulated Booking Confirmed
            </h3>
            <p className="text-[14px] text-slate-600 mt-1">
              Demo Reference: <span className="font-bold text-navy-900">{confirmedId}</span>
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-left text-[13.5px] space-y-1.5">
            <p>
              <span className="text-slate-500">Name:</span>{' '}
              <strong className="text-navy-900">{name}</strong>
            </p>
            <p>
              <span className="text-slate-500">Mode:</span>{' '}
              <strong className="text-navy-900">
                {collectionType === 'home' ? 'Home Sample Collection' : 'Demo Centre Visit'}
              </strong>
            </p>
            <p>
              <span className="text-slate-500">Preferred Slot:</span>{' '}
              <strong className="text-navy-900">
                {date} · {slot}
              </strong>
            </p>
            <p>
              <span className="text-slate-500">Illustrative Total:</span>{' '}
              <strong className="text-navy-900">
                ₹{subtotal.toLocaleString('en-IN')}
              </strong>
            </p>
          </div>
          <p className="text-[12px] text-slate-500">
            All bookings in this demo are simulated. No payment is taken and no real
            appointment is created.
          </p>
          <button
            type="button"
            onClick={() => {
              onClear();
              onClose();
            }}
            className="rounded-xl bg-navy-900 px-6 py-2.5 text-[14px] font-semibold text-white hover:bg-teal-600 transition-colors"
          >
            Done
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex items-start gap-2.5 rounded-xl bg-teal-50/80 border border-teal-200/70 px-3.5 py-2.5 text-[12.5px] text-teal-900">
            <Info className="h-4 w-4 shrink-0 mt-0.5 text-teal-700" />
            <span>
              Simulated checkout only. No real bookings, payments, or data storage occur.
            </span>
          </div>

          {/* Selected items */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-[14px] font-bold text-navy-900">
                Selected Tests / Packages ({items.length})
              </h3>
              {items.length > 0 && (
                <button
                  type="button"
                  onClick={onClear}
                  className="text-[12px] font-semibold text-slate-500 hover:text-red-600"
                >
                  Clear all
                </button>
              )}
            </div>

            {items.length === 0 ? (
              <div className="rounded-2xl bg-slate-50 border border-dashed border-slate-300 p-5 text-center text-[13.5px] text-slate-500">
                No specific test selected yet — you can still submit a general demo
                booking request below, or add tests from the catalogue.
              </div>
            ) : (
              <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5"
                  >
                    <div className="min-w-0">
                      <p className="text-[14px] font-semibold text-navy-900 truncate">
                        {item.name}
                      </p>
                      <p className="text-[11.5px] text-slate-500 truncate">
                        {item.type === 'package' ? 'Health Package' : 'Diagnostic Test'} ·{' '}
                        {item.preparation}
                      </p>
                    </div>
                    <div className="flex items-center gap-2.5 shrink-0">
                      <span className="text-[14px] font-bold text-navy-900">
                        ₹{item.price.toLocaleString('en-IN')}
                      </span>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {items.length > 0 && (
              <div className="mt-3 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-2.5 text-[14px]">
                <span className="font-medium text-slate-600">
                  Illustrative Demo Total
                </span>
                <span className="text-[18px] font-extrabold text-navy-900">
                  ₹{subtotal.toLocaleString('en-IN')}
                </span>
              </div>
            )}
          </div>

          <form onSubmit={handleConfirm} className="space-y-4" noValidate>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setCollectionType('home')}
                className={`rounded-xl border px-3.5 py-2.5 text-[13.5px] font-semibold transition-all ${
                  collectionType === 'home'
                    ? 'border-teal-600 bg-teal-50 text-teal-800'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                Home Collection
              </button>
              <button
                type="button"
                onClick={() => setCollectionType('centre')}
                className={`rounded-xl border px-3.5 py-2.5 text-[13.5px] font-semibold transition-all ${
                  collectionType === 'centre'
                    ? 'border-teal-600 bg-teal-50 text-teal-800'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                Centre Visit
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-3.5">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name (Demo)"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-[14px] focus:border-teal-600 focus:bg-white focus:outline-none"
              />
              <input
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                placeholder="10-digit Mobile (Demo)"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-[14px] focus:border-teal-600 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-3.5">
              <div className="relative">
                <Calendar className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="date"
                  min={today}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-9 pr-3 text-[14px] focus:border-teal-600 focus:bg-white focus:outline-none"
                />
              </div>
              <select
                value={slot}
                onChange={(e) => setSlot(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-[14px] focus:border-teal-600 focus:bg-white focus:outline-none"
              >
                {TIME_SLOTS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {error && (
              <p className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2 text-[13px] font-medium text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-navy-900 py-3 text-[15px] font-semibold text-white hover:bg-teal-600 transition-colors"
            >
              Confirm Simulated Booking
            </button>
          </form>
        </div>
      )}
    </ModalShell>
  );
}

/* 4. Login Modal */
export function LoginModal({ onClose }: { onClose: () => void }) {
  const [identifier, setIdentifier] = useState('');
  const [signedIn, setSignedIn] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!identifier.trim()) return;
    setSignedIn(true);
  };

  return (
    <ModalShell title="Patient Login (Demo)" onClose={onClose} maxWidth="max-w-md">
      {signedIn ? (
        <div className="py-4 text-center space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-teal-50 text-teal-600">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <h3 className="text-[19px] font-bold text-navy-900">
            Demo Session Active
          </h3>
          <p className="text-[13.5px] text-slate-600">
            Signed in locally as <strong className="text-navy-900">{identifier}</strong>.
            No real account authentication was performed.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-xl bg-navy-900 py-2.5 text-[14px] font-semibold text-white hover:bg-teal-600 transition-colors"
          >
            Continue Browsing
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <p className="text-[13.5px] text-slate-600">
            Enter a fictional mobile number or Patient ID to preview the patient sign-in
            flow. No real credentials are collected or transmitted.
          </p>
          <div>
            <label
              htmlFor="login-identifier"
              className="block text-[13px] font-semibold text-slate-700 mb-1.5"
            >
              Mobile Number or Patient ID (Demo)
            </label>
            <input
              id="login-identifier"
              type="text"
              required
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="e.g., VSD-2026-1048"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-2.5 text-[14px] focus:border-teal-600 focus:bg-white focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 py-3 text-[14.5px] font-semibold text-white hover:bg-teal-600 transition-colors"
          >
            <Lock className="h-4 w-4" />
            Simulate Login
          </button>
          <button
            type="button"
            onClick={() => setIdentifier('VSD-2026-1048')}
            className="w-full text-[13px] font-semibold text-teal-700 hover:text-navy-900"
          >
            Fill Demo Patient ID
          </button>
        </form>
      )}
    </ModalShell>
  );
}

/* 5. Directions Modal */
export function DirectionsModal({
  location,
  onClose,
}: {
  location: LabLocation;
  onClose: () => void;
}) {
  return (
    <ModalShell title="Demo Directions Preview" onClose={onClose} maxWidth="max-w-md">
      <div className="space-y-4">
        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2">
          <span className="inline-flex rounded-md bg-teal-50 px-2 py-0.5 text-[11px] font-semibold text-teal-700">
            Fictional Sample Centre
          </span>
          <h3 className="text-[17px] font-bold text-navy-900">{location.name}</h3>
          <p className="flex items-start gap-2 text-[13.5px] text-slate-600">
            <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-teal-600" />
            {location.address}
          </p>
          <p className="flex items-center gap-2 text-[13px] text-slate-600">
            <Clock className="h-4 w-4 shrink-0 text-navy-700" />
            {location.hours}
          </p>
        </div>

        <p className="text-[13px] leading-relaxed text-slate-600">
          Because this is a fictional demonstration website, this location does not exist
          as an operating laboratory. In a live application, this button would open turn-by-turn
          navigation in Google Maps or Apple Maps.
        </p>

        <button
          type="button"
          onClick={onClose}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 py-2.5 text-[14px] font-semibold text-white hover:bg-teal-600 transition-colors"
        >
          <Navigation className="h-4 w-4" />
          Got It
        </button>
      </div>
    </ModalShell>
  );
}

/* 6. Policy Modal */
export function PolicyModal({
  policy,
  onClose,
}: {
  policy: 'privacy' | 'terms';
  onClose: () => void;
}) {
  const isPrivacy = policy === 'privacy';
  return (
    <ModalShell
      title={isPrivacy ? 'Privacy Policy (Demo)' : 'Terms and Conditions (Demo)'}
      onClose={onClose}
      maxWidth="max-w-lg"
    >
      <div className="space-y-3.5 text-[14px] leading-relaxed text-slate-600">
        {isPrivacy ? (
          <>
            <p>
              <strong>Fictional Demo Notice:</strong> VitalScan Diagnostics is a fictional
              demonstration website created solely to showcase user interface and workflow
              concepts.
            </p>
            <p>
              No personal information, medical records, contact submissions, or booking
              details entered on this page are transmitted to any server, database, or
              third party. All interactive states reset when you refresh your browser.
            </p>
            <p>
              Please do not enter real patient identifiers, medical reports, or sensitive
              health information anywhere on this demo page.
            </p>
          </>
        ) : (
          <>
            <p>
              <strong>Demonstration Use Only:</strong> All diagnostic tests, packages,
              prices (in INR), laboratory addresses, opening hours, and sample report
              values shown on this website are entirely illustrative and fictional.
            </p>
            <p>
              VitalScan Diagnostics does not operate physical laboratories, perform
              clinical testing, accept payments, or provide medical advice. Always consult
              a licensed healthcare professional for clinical guidance and testing.
            </p>
          </>
        )}
        <div className="pt-3 border-t border-slate-100 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-navy-900 px-5 py-2 text-[13.5px] font-semibold text-white hover:bg-teal-600 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </ModalShell>
  );
}
