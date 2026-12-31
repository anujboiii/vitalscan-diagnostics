import { type FormEvent, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Info,
  MapPin,
  Phone,
  User,
} from 'lucide-react';
import { TIME_SLOTS } from '../data/mockData';
import { useInView } from '../hooks/useInView';

const STEPS = [
  {
    number: '01',
    title: 'Request a Slot',
    desc: 'Enter a demo address, pick a convenient date, and select your preferred collection window.',
  },
  {
    number: '02',
    title: 'Doorstep Sample Pickup',
    desc: 'In a live service, a trained phlebotomist arrives with sealed single-use collection supplies.',
  },
  {
    number: '03',
    title: 'Online Digital Report',
    desc: 'Completed reports are structured clearly and made ready to access from your patient portal.',
  },
];

export function HomeCollection() {
  const { ref, inView } = useInView();
  const today = new Date().toISOString().split('T')[0];

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [pinCode, setPinCode] = useState('462016');
  const [date, setDate] = useState(today);
  const [slot, setSlot] = useState(TIME_SLOTS[0]);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!fullName.trim() || fullName.trim().length < 2) {
      setError('Please enter a demo name (at least 2 characters).');
      return;
    }
    if (!/^\d{10}$/.test(phone.trim())) {
      setError('Please enter a valid 10-digit demo mobile number (no real number needed).');
      return;
    }
    if (!address.trim() || address.trim().length < 8) {
      setError('Please enter a sample street address or locality.');
      return;
    }
    if (!/^\d{6}$/.test(pinCode.trim())) {
      setError('Please enter a 6-digit PIN code.');
      return;
    }
    if (!date) {
      setError('Please select a preferred date.');
      return;
    }

    const demoId = `VSD-HC-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(demoId);
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setFullName('');
    setPhone('');
    setAddress('');
    setNotes('');
    setError('');
  };

  return (
    <section
      id="home-collection"
      className="py-16 sm:py-22 bg-gradient-to-b from-slate-50 to-white overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`grid lg:grid-cols-12 gap-10 lg:gap-12 items-start reveal ${
            inView ? 'in-view' : ''
          }`}
        >
          {/* Left column: Imagery + 3 steps */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-teal-700">
                Home Sample Collection
              </p>
              <h2 className="mt-2 text-[30px] sm:text-[36px] font-extrabold tracking-[-0.025em] text-navy-900">
                Diagnostic Testing, Comfortably at Home
              </h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-slate-600">
                Skip morning queues with scheduled doorstep sample collection designed
                around your routine. Ideal for fasting panels, seniors, and busy families.
              </p>
            </div>

            <div className="overflow-hidden rounded-[22px] shadow-[0_20px_50px_-20px_rgba(11,37,69,0.2)] ring-1 ring-slate-200/80 aspect-[4/3] bg-slate-100">
              <img
                src="./images/home-collection.jpg"
                alt="Trained phlebotomist wearing uniform and gloves holding a sealed medical sample collection kit with a patient at home"
                className="h-full w-full object-cover object-top"
                loading="eager"
              />
            </div>

            {/* 3 steps */}
            <div className="grid sm:grid-cols-3 gap-4">
              {STEPS.map((step) => (
                <div
                  key={step.number}
                  className="rounded-2xl bg-white p-4 border border-slate-200/90 shadow-xs"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-teal-50 text-[13px] font-extrabold text-teal-700">
                    {step.number}
                  </span>
                  <h3 className="mt-3 text-[14.5px] font-bold text-navy-900">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-slate-500">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right column: Booking request form */}
          <div className="lg:col-span-6">
            <div className="rounded-[24px] bg-white p-6 sm:p-8 shadow-[0_24px_60px_-24px_rgba(11,37,69,0.16)] border border-slate-200/90">
              <div className="flex items-start justify-between gap-3 mb-5">
                <div>
                  <h3 className="text-[22px] font-bold tracking-[-0.02em] text-navy-900">
                    Request Home Sample Collection
                  </h3>
                  <p className="text-[13.5px] text-slate-500 mt-1">
                    Preview the doorstep booking workflow below.
                  </p>
                </div>
              </div>

              <div className="mb-5 flex items-start gap-2.5 rounded-xl bg-teal-50/80 border border-teal-200/70 px-3.5 py-2.5 text-[12.5px] text-teal-900">
                <Info className="h-4 w-4 shrink-0 mt-0.5 text-teal-700" />
                <span>
                  <strong>Simulated demo form:</strong> Bookings in this demo are simulated.
                  No real appointments are created and no data is transmitted or saved.
                </span>
              </div>

              {submittedRef ? (
                <div className="py-6 text-center space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <div>
                    <h4 className="text-[20px] font-bold text-navy-900">
                      Simulated Request Confirmed
                    </h4>
                    <p className="mt-1.5 text-[14px] text-slate-600 max-w-md mx-auto">
                      Your demo home collection preview has been generated for{' '}
                      <span className="font-semibold text-navy-900">{fullName}</span>.
                    </p>
                  </div>

                  <div className="mx-auto max-w-md rounded-2xl bg-slate-50 border border-slate-200 p-4 text-left text-[13.5px] space-y-2">
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-500">Demo Reference</span>
                      <span className="font-bold text-navy-900">{submittedRef}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-500">Date & Slot</span>
                      <span className="font-semibold text-navy-900">
                        {date} · {slot}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-500">PIN Code</span>
                      <span className="font-semibold text-navy-900">{pinCode}</span>
                    </div>
                  </div>

                  <p className="text-[12px] text-slate-500">
                    Reminder: This is a fictional demonstration. No technician has been dispatched.
                  </p>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="inline-flex items-center justify-center rounded-xl bg-navy-900 px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-navy-800 transition-colors"
                  >
                    Try Another Demo Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="hc-name"
                        className="block text-[13px] font-semibold text-slate-700 mb-1.5"
                      >
                        Full Name (Demo)
                      </label>
                      <div className="relative">
                        <User className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <input
                          id="hc-name"
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g., Rohan Verma"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-2.5 pl-10 pr-3.5 text-[14px] text-navy-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-3 focus:ring-teal-500/10"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="hc-phone"
                        className="block text-[13px] font-semibold text-slate-700 mb-1.5"
                      >
                        Mobile Number (10-digit demo)
                      </label>
                      <div className="relative">
                        <Phone className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <input
                          id="hc-phone"
                          type="tel"
                          inputMode="numeric"
                          maxLength={10}
                          value={phone}
                          onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                          placeholder="e.g., 9876543210"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-2.5 pl-10 pr-3.5 text-[14px] text-navy-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-3 focus:ring-teal-500/10"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="hc-address"
                      className="block text-[13px] font-semibold text-slate-700 mb-1.5"
                    >
                      Collection Address
                    </label>
                    <div className="relative">
                      <MapPin className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                      <textarea
                        id="hc-address"
                        rows={2}
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="House/Flat No., Street, Locality (e.g., E-4 Arera Colony, Bhopal)"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-2.5 pl-10 pr-3.5 text-[14px] text-navy-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-3 focus:ring-teal-500/10 resize-none"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="hc-pincode"
                        className="block text-[13px] font-semibold text-slate-700 mb-1.5"
                      >
                        PIN Code
                      </label>
                      <input
                        id="hc-pincode"
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        value={pinCode}
                        onChange={(e) => setPinCode(e.target.value.replace(/\D/g, ''))}
                        placeholder="462016"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-2.5 px-3.5 text-[14px] text-navy-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-3 focus:ring-teal-500/10"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="hc-date"
                        className="block text-[13px] font-semibold text-slate-700 mb-1.5"
                      >
                        Preferred Date
                      </label>
                      <div className="relative">
                        <Calendar className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <input
                          id="hc-date"
                          type="date"
                          min={today}
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-2.5 pl-10 pr-3.5 text-[14px] text-navy-900 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-3 focus:ring-teal-500/10"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="hc-slot"
                      className="block text-[13px] font-semibold text-slate-700 mb-1.5"
                    >
                      Preferred Time Slot
                    </label>
                    <div className="relative">
                      <Clock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <select
                        id="hc-slot"
                        value={slot}
                        onChange={(e) => setSlot(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-2.5 pl-10 pr-8 text-[14px] text-navy-900 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-3 focus:ring-teal-500/10"
                      >
                        {TIME_SLOTS.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="hc-notes"
                      className="block text-[13px] font-semibold text-slate-700 mb-1.5"
                    >
                      Optional Test Note
                    </label>
                    <input
                      id="hc-notes"
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g., Complete Health Checkup, fasting sample"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-2.5 px-3.5 text-[14px] text-navy-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-3 focus:ring-teal-500/10"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-[13px] font-medium text-red-700"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    id="hc-submit-btn"
                    className="w-full rounded-xl bg-navy-900 py-3.5 text-[15px] font-semibold text-white shadow-sm hover:bg-teal-600 active:scale-[0.995] transition-all"
                  >
                    Submit Simulated Booking Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
