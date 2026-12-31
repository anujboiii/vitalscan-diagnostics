import { type FormEvent, useState } from 'react';
import {
  CheckCircle2,
  Globe,
  Mail,
  MapPin,
  Phone,
  Send,
  Share2,
} from 'lucide-react';
import { useInView } from '../hooks/useInView';

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function ContactSection() {
  const { ref, inView } = useInView();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General Demo Inquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid demo email address.');
      return;
    }
    if (!message.trim() || message.trim().length < 8) {
      setError('Please enter a short message (at least 8 characters).');
      return;
    }

    setSent(true);
  };

  return (
    <section id="contact" className="py-16 sm:py-22 bg-slate-50/80 border-t border-slate-200/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`grid lg:grid-cols-12 gap-10 items-start reveal ${
            inView ? 'in-view' : ''
          }`}
        >
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-teal-700">
                Contact Us
              </p>
              <h2 className="mt-2 text-[30px] sm:text-[36px] font-extrabold tracking-[-0.025em] text-navy-900">
                Get in Touch
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600">
                Questions about this fictional demonstration interface, test catalogue, or
                sample booking experience? Send a simulated message below.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3.5 rounded-2xl bg-white p-4 border border-slate-200/90">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-wide text-slate-500">
                    Email (Placeholder)
                  </p>
                  <p className="text-[14.5px] font-semibold text-navy-900 mt-0.5">
                    care@vitalscan-demo.example
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl bg-white p-4 border border-slate-200/90">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-900">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-wide text-slate-500">
                    Phone (Placeholder)
                  </p>
                  <p className="text-[14.5px] font-semibold text-navy-900 mt-0.5">
                    +91 755 010 2400 (Demo Helpline)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl bg-white p-4 border border-slate-200/90">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-wide text-slate-500">
                    Demo Office Address (Fictional)
                  </p>
                  <p className="text-[14px] leading-relaxed font-medium text-navy-900 mt-0.5">
                    VitalScan Tower, Plot 14, E-4 Arera Colony, Bhopal, Madhya Pradesh
                    462016, India (Fictional Demo Office)
                  </p>
                </div>
              </div>
            </div>

            <div>
              <p className="text-[12.5px] font-semibold text-slate-500 mb-3">
                Demo Social Channels
              </p>
              <div className="flex items-center gap-2.5">
                {[
                  { label: 'LinkedIn (Demo)', icon: LinkedInIcon },
                  { label: 'Instagram (Demo)', icon: InstagramIcon },
                  { label: 'Website (Demo)', icon: Globe },
                  { label: 'Share Demo', icon: Share2 },
                ].map(({ label, icon: Icon }) => (
                  <button
                    key={label}
                    type="button"
                    aria-label={label}
                    onClick={() =>
                      window.alert(`${label}: Social links are placeholders in this demo website.`)
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-navy-900 hover:border-teal-500 hover:text-teal-700 hover:bg-teal-50 transition-colors"
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[24px] bg-white p-6 sm:p-8 shadow-[0_20px_50px_-24px_rgba(11,37,69,0.14)] border border-slate-200/90">
              {sent ? (
                <div className="py-10 text-center space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="text-[22px] font-bold text-navy-900">
                    Simulated Message Sent
                  </h3>
                  <p className="text-[14.5px] text-slate-600 max-w-md mx-auto">
                    Thank you, <span className="font-semibold text-navy-900">{name}</span>.
                    In this demonstration website, contact submissions are simulated locally
                    and are not transmitted or stored.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="rounded-xl bg-navy-900 px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-teal-600 transition-colors"
                  >
                    Send Another Demo Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="mb-2">
                    <h3 className="text-[20px] font-bold text-navy-900">
                      Send Us a Message
                    </h3>
                    <p className="text-[13.5px] text-slate-500 mt-0.5">
                      Simulated contact form — please avoid submitting sensitive medical details.
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[13px] font-semibold text-slate-700 mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., Priya Nair"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-2.5 text-[14px] text-navy-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-3 focus:ring-teal-500/10"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[13px] font-semibold text-slate-700 mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-2.5 text-[14px] text-navy-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-3 focus:ring-teal-500/10"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-[13px] font-semibold text-slate-700 mb-1.5"
                    >
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-2.5 text-[14px] text-navy-900 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-3 focus:ring-teal-500/10"
                    >
                      <option>General Demo Inquiry</option>
                      <option>Tests & Health Packages</option>
                      <option>Home Sample Collection</option>
                      <option>Report Portal Preview</option>
                      <option>Partnership Placeholder</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[13px] font-semibold text-slate-700 mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your question here..."
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-2.5 text-[14px] text-navy-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-3 focus:ring-teal-500/10 resize-none"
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
                    id="contact-submit-btn"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-6 py-3 text-[14.5px] font-semibold text-white hover:bg-teal-600 transition-colors"
                  >
                    <Send className="h-4 w-4" />
                    Send Simulated Message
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
