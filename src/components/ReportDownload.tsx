import { type FormEvent, useState } from 'react';
import {
  CheckCircle2,
  Download,
  FileCheck2,
  Lock,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { DEMO_REPORT } from '../data/mockData';
import { useInView } from '../hooks/useInView';

export function ReportDownload() {
  const { ref, inView } = useInView();
  const [patientId, setPatientId] = useState('');
  const [mobile, setMobile] = useState('');
  const [error, setError] = useState('');
  const [showReport, setShowReport] = useState(false);
  const [downloadedNote, setDownloadedNote] = useState(false);

  const handleFillDemo = () => {
    setPatientId(DEMO_REPORT.patientId);
    setMobile('9876543210');
    setError('');
  };

  const handleVerify = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setDownloadedNote(false);

    if (!patientId.trim() || patientId.trim().length < 4) {
      setError('Please enter a fictional Patient ID (e.g., VSD-2026-1048).');
      return;
    }
    if (!/^\d{10}$/.test(mobile.trim())) {
      setError('Please enter a 10-digit demo mobile number (e.g., 9876543210).');
      return;
    }

    setShowReport(true);
  };

  const handleDownloadDemo = () => {
    const lines = [
      'VITALSCAN DIAGNOSTICS — FICTIONAL SAMPLE REPORT',
      'NOTE: This is completely fictional demonstration data.',
      '----------------------------------------------------',
      `Patient ID: ${patientId || DEMO_REPORT.patientId}`,
      `Patient Name: ${DEMO_REPORT.patientName}`,
      `Age / Gender: ${DEMO_REPORT.ageGender}`,
      `Panel: ${DEMO_REPORT.panelName}`,
      `Report Date: ${DEMO_REPORT.reportDate}`,
      '',
      'Parameter                          Result   Unit       Reference        Status',
      '-------------------------------------------------------------------------------',
      ...DEMO_REPORT.results.map(
        (r) =>
          `${r.parameter.padEnd(34)} ${r.result.padEnd(8)} ${r.unit.padEnd(10)} ${r.referenceRange.padEnd(16)} ${r.status}`
      ),
      '',
      'Disclaimer: Fictional demonstration website. Not an operating diagnostic laboratory.',
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `VitalScan-Demo-Report-${patientId || DEMO_REPORT.patientId}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setDownloadedNote(true);
  };

  return (
    <section id="reports" className="py-16 sm:py-22 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`grid lg:grid-cols-12 gap-8 lg:gap-10 items-start reveal ${
            inView ? 'in-view' : ''
          }`}
        >
          {/* Left: Verification form */}
          <div className="lg:col-span-5">
            <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-teal-700">
              Online Portal Preview
            </p>
            <h2 className="mt-2 text-[30px] sm:text-[34px] font-extrabold tracking-[-0.025em] text-navy-900">
              Access Your Demo Report
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600">
              Enter a fictional Patient ID and mobile number to preview the structured
              digital report screen. Do not enter real medical or personal details.
            </p>

            <div className="mt-6 rounded-[22px] bg-slate-50 border border-slate-200 p-6">
              <form onSubmit={handleVerify} className="space-y-4" noValidate>
                <div>
                  <label
                    htmlFor="report-patient-id"
                    className="block text-[13px] font-semibold text-slate-700 mb-1.5"
                  >
                    Patient ID (Fictional Demo)
                  </label>
                  <input
                    id="report-patient-id"
                    type="text"
                    value={patientId}
                    onChange={(e) => setPatientId(e.target.value)}
                    placeholder="e.g., VSD-2026-1048"
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-[14.5px] text-navy-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-3 focus:ring-teal-500/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="report-mobile"
                    className="block text-[13px] font-semibold text-slate-700 mb-1.5"
                  >
                    Registered Mobile Number (Demo)
                  </label>
                  <input
                    id="report-mobile"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                    placeholder="e.g., 9876543210"
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-[14.5px] text-navy-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-3 focus:ring-teal-500/10"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2 text-[13px] font-medium text-red-700"
                  >
                    {error}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                  <button
                    type="submit"
                    id="report-verify-btn"
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-[14.5px] font-semibold text-white hover:bg-teal-600 transition-colors"
                  >
                    <Lock className="h-4 w-4" />
                    Verify & View Report
                  </button>
                  <button
                    type="button"
                    onClick={handleFillDemo}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-teal-300 bg-teal-50 px-4 py-3 text-[13px] font-semibold text-teal-800 hover:bg-teal-100 transition-colors"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Use Demo ID
                  </button>
                </div>
              </form>

              <p className="mt-4 flex items-start gap-2 text-[12px] text-slate-500">
                <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5 text-amber-600" />
                <span>
                  Simulated portal only: inputs are checked locally in your browser and
                  never sent to any server or stored.
                </span>
              </p>
            </div>
          </div>

          {/* Right: Polished Demo Report Access Screen */}
          <div className="lg:col-span-7">
            <div className="rounded-[24px] border border-slate-200 bg-white shadow-[0_20px_50px_-24px_rgba(11,37,69,0.16)] overflow-hidden">
              {/* Portal header */}
              <div className="bg-navy-900 px-6 py-4 text-white flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/20 text-teal-300">
                    <FileCheck2 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-teal-300">
                      Sample Digital Report Preview
                    </p>
                    <p className="text-[15px] font-bold">
                      {showReport ? DEMO_REPORT.panelName : 'Patient Report Access Ready'}
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-white/10 px-3 py-1 text-[11.5px] font-semibold text-slate-200">
                  Fictional Sample Data
                </span>
              </div>

              {showReport ? (
                <div className="p-6 space-y-5">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 rounded-2xl bg-slate-50 p-4 border border-slate-100 text-[12.5px]">
                    <div>
                      <p className="text-slate-500">Patient Name</p>
                      <p className="font-bold text-navy-900 mt-0.5">
                        {DEMO_REPORT.patientName}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-500">Patient ID</p>
                      <p className="font-bold text-navy-900 mt-0.5">
                        {patientId || DEMO_REPORT.patientId}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-500">Age / Gender</p>
                      <p className="font-bold text-navy-900 mt-0.5">
                        {DEMO_REPORT.ageGender}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-500">Sample ID</p>
                      <p className="font-bold text-navy-900 mt-0.5">
                        {DEMO_REPORT.sampleId}
                      </p>
                    </div>
                  </div>

                  {/* Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-[13.5px]">
                      <thead>
                        <tr className="border-b border-slate-200 text-[12px] uppercase tracking-wider text-slate-500">
                          <th className="py-2.5 pr-4 font-semibold">Parameter</th>
                          <th className="py-2.5 px-3 font-semibold">Result</th>
                          <th className="py-2.5 px-3 font-semibold">Ref. Range</th>
                          <th className="py-2.5 pl-3 font-semibold text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {DEMO_REPORT.results.map((row) => (
                          <tr key={row.parameter} className="hover:bg-slate-50/70">
                            <td className="py-3 pr-4 font-semibold text-navy-900">
                              {row.parameter}
                            </td>
                            <td className="py-3 px-3 font-bold text-navy-900 whitespace-nowrap">
                              {row.result}{' '}
                              <span className="font-normal text-slate-500 text-[12px]">
                                {row.unit}
                              </span>
                            </td>
                            <td className="py-3 px-3 text-slate-600 whitespace-nowrap">
                              {row.referenceRange}
                            </td>
                            <td className="py-3 pl-3 text-right">
                              <span
                                className={`inline-flex rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold ${
                                  row.status === 'Normal'
                                    ? 'bg-teal-50 text-teal-700'
                                    : 'bg-amber-50 text-amber-700'
                                }`}
                              >
                                {row.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
                    <div className="text-[12px] text-slate-500">
                      <p>Report Date: {DEMO_REPORT.reportDate}</p>
                      <p>Illustrative sample values only — not medical advice.</p>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setShowReport(false)}
                        className="rounded-xl border border-slate-200 px-3.5 py-2 text-[13px] font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                      >
                        Close Preview
                      </button>
                      <button
                        type="button"
                        onClick={handleDownloadDemo}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-[13px] font-semibold text-white hover:bg-teal-700 transition-colors"
                      >
                        <Download className="h-4 w-4" />
                        Download Sample (.txt)
                      </button>
                    </div>
                  </div>

                  {downloadedNote && (
                    <p className="flex items-center gap-2 text-[12.5px] font-medium text-teal-700 bg-teal-50 px-3.5 py-2 rounded-xl">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      Fictional sample report file downloaded successfully.
                    </p>
                  )}
                </div>
              ) : (
                <div className="p-10 sm:p-14 text-center space-y-4">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-navy-800">
                    <FileCheck2 className="h-8 w-8 text-teal-600" />
                  </div>
                  <div className="max-w-md mx-auto">
                    <h3 className="text-[19px] font-bold text-navy-900">
                      Verify to Preview the Sample Report
                    </h3>
                    <p className="mt-1.5 text-[14px] text-slate-500 leading-relaxed">
                      Click <span className="font-semibold text-teal-700">&ldquo;Use Demo ID&rdquo;</span> and
                      then <span className="font-semibold text-navy-900">&ldquo;Verify & View Report&rdquo;</span> to
                      explore a realistic multi-parameter digital lab report using fictional data.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
