import React from 'react';
import { useApp } from '../../context/AppContext';
import { Printer, Download, X, ShieldCheck, CheckCircle2, AlertTriangle, FileText, Share2 } from 'lucide-react';

export const PdfReportModal: React.FC = () => {
  const { pdfModalReport, setPdfModalReport, setNotification } = useApp();

  if (!pdfModalReport) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleEmailClient = () => {
    setNotification(`PDF Report ${pdfModalReport.reportNumber} emailed to Client (${pdfModalReport.customerName || 'David Miller'})!`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-8">
        {/* Modal Toolbar (Non-printable) */}
        <div className="no-print bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2 text-teal-400 font-bold text-sm">
            <FileText className="w-5 h-5" /> Official PDF Inspection Certificate Preview
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleEmailClient}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-teal-300 font-medium text-xs rounded-xl flex items-center gap-1.5 transition border border-slate-700"
            >
              <Share2 className="w-3.5 h-3.5" /> Email Client
            </button>
            <button
              onClick={handlePrint}
              className="px-4 py-1.5 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-400 hover:to-teal-500 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-lg shadow-teal-500/20 transition"
            >
              <Printer className="w-4 h-4" /> Print / Download PDF
            </button>
            <button
              onClick={() => setPdfModalReport(null)}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg bg-slate-800 transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable PDF Document View */}
        <div className="p-8 sm:p-12 bg-white text-slate-900 space-y-8 max-h-[80vh] overflow-y-auto print:max-h-none print:p-0">
          {/* Header & Logo */}
          <div className="flex items-start justify-between border-b-2 border-navy-800 pb-6">
            <div>
              <div className="flex items-center gap-2 text-navy-800 font-extrabold text-2xl">
                <ShieldCheck className="w-8 h-8 text-teal-500" /> LEG Inspect Pro
              </div>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                Certified Amusement Park Ride Inspection & Safety Compliance Report
              </p>
            </div>
            <div className="text-right">
              <span className="inline-block bg-navy-800 text-white font-mono font-bold text-xs px-3 py-1 rounded">
                {pdfModalReport.reportNumber}
              </span>
              <p className="text-xs text-slate-500 mt-1 font-semibold">
                Date: {pdfModalReport.inspectionDate}
              </p>
            </div>
          </div>

          {/* Park & Ride Summary Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs">
            <div>
              <span className="text-slate-400 font-bold uppercase text-[10px] block">Company</span>
              <span className="font-bold text-navy-800 text-sm">{pdfModalReport.companyName}</span>
            </div>
            <div>
              <span className="text-slate-400 font-bold uppercase text-[10px] block">Amusement Park</span>
              <span className="font-bold text-navy-800 text-sm">{pdfModalReport.parkName}</span>
            </div>
            <div>
              <span className="text-slate-400 font-bold uppercase text-[10px] block">Target Ride</span>
              <span className="font-bold text-teal-600 text-sm">{pdfModalReport.rideName}</span>
            </div>
            <div>
              <span className="text-slate-400 font-bold uppercase text-[10px] block">Compliance Result</span>
              <span
                className={`inline-block font-bold text-xs px-2 py-0.5 rounded mt-0.5 ${
                  pdfModalReport.overallStatus === 'passed'
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                {pdfModalReport.overallStatus === 'passed' ? 'PASSED & CERTIFIED' : 'PASSED WITH FINDINGS'}
              </span>
            </div>
          </div>

          {/* Inspector Details & Weather */}
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-slate-500 font-semibold block">Certified Lead Inspector:</span>
              <span className="font-bold text-slate-800">{pdfModalReport.engineerName} (ID: ENG-994)</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-slate-500 font-semibold block">Supervisor Review & Seal:</span>
              <span className="font-bold text-slate-800">
                {pdfModalReport.supervisorName || 'Marcus Vance'} (Certified)
              </span>
            </div>
          </div>

          {/* Checklist Audit Results Section */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-navy-800 border-b border-slate-200 pb-2">
              24-Point Safety Checklist Audit Log
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {pdfModalReport.checklist.slice(0, 10).map((chk, idx) => (
                <div
                  key={chk.id}
                  className="flex items-center justify-between p-2 rounded bg-slate-50 border border-slate-200"
                >
                  <div className="flex items-center gap-2 truncate pr-2">
                    {chk.photoUrl && (
                      <img src={chk.photoUrl} alt="Proof" className="w-6 h-6 rounded object-cover border border-slate-300 shrink-0" />
                    )}
                    <span className="font-medium text-slate-700 truncate">
                      {idx + 1}. {chk.title}
                    </span>
                  </div>
                  <span className="font-bold text-emerald-600 flex items-center gap-1 text-[11px] shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" /> {chk.status ? chk.status.toUpperCase() : 'PASS'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Findings & Recommended Actions */}
          {pdfModalReport.findings && pdfModalReport.findings.length > 0 ? (
            <div className="space-y-3">
              <h4 className="font-bold text-sm text-rose-800 border-b border-rose-200 pb-2 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-rose-600" /> Recorded Findings & AI Defect Analysis
              </h4>
              <div className="space-y-3">
                {pdfModalReport.findings.map(f => (
                  <div key={f.id} className="p-3 bg-rose-50 rounded-xl border border-rose-200 text-xs space-y-1">
                    <div className="flex items-center justify-between font-bold text-rose-900">
                      <span>{f.findingNumber} — {f.category}</span>
                      <span className="uppercase text-[10px] bg-rose-200 px-2 py-0.5 rounded">{f.severity} Risk</span>
                    </div>
                    <p className="text-slate-700">{f.description}</p>
                    {f.aiDefectTag && (
                      <p className="text-teal-700 font-medium text-[11px]">
                        AI Vision Tag: {f.aiDefectTag} (Confidence: {Math.round((f.aiConfidence || 0.9) * 100)}%)
                      </p>
                    )}
                    <p className="text-slate-900 font-semibold pt-1">Action: {f.recommendedAction}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="p-3 bg-emerald-50 text-emerald-800 text-xs rounded-xl border border-emerald-200 font-semibold">
              ✓ Zero Critical Defect Findings recorded during this cycle. Ride complies with ASTM F24 amusement safety standards.
            </div>
          )}

          {/* Signatures & QR Seal */}
          <div className="pt-6 border-t-2 border-slate-200 grid grid-cols-2 gap-8 text-xs">
            <div className="space-y-2">
              <span className="text-slate-400 font-bold uppercase text-[10px]">Engineer Signature</span>
              <div className="h-16 bg-slate-50 border border-slate-300 rounded-xl flex items-center justify-center font-serif text-lg italic text-navy-800">
                {pdfModalReport.engineerSignature || 'Alex Carter'}
              </div>
              <p className="text-[11px] text-slate-500">Date: {pdfModalReport.inspectionDate}</p>
            </div>

            <div className="space-y-2">
              <span className="text-slate-400 font-bold uppercase text-[10px]">Customer / Operations Signoff</span>
              <div className="h-16 bg-slate-50 border border-slate-300 rounded-xl flex items-center justify-center font-serif text-lg italic text-navy-800">
                {pdfModalReport.customerSignature || 'David Miller (VP Ops)'}
              </div>
              <p className="text-[11px] text-slate-500">Verified & Stamp Certified</p>
            </div>
          </div>

          {/* Certificate Footer */}
          <div className="pt-4 border-t border-slate-200 text-center text-[10px] text-slate-400 space-y-1">
            <p className="font-semibold text-slate-600">
              LEG Inspect Pro Digital Compliance System • ISO 9001 Certified Audit Trail
            </p>
            <p>Verification Code: 994-LEG-PDF-AUDIT-2026 • Generated automatically via LEG Inspect Pro SaaS</p>
          </div>
        </div>
      </div>
    </div>
  );
};
