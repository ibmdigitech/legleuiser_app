import React from 'react';
import { useApp } from '../../context/AppContext';
import { ClipboardList, CheckCircle2, XCircle, FileText, Send, AlertTriangle, ShieldCheck, UserCheck } from 'lucide-react';

export const SupervisorView: React.FC = () => {
  const { inspections, approveReport, setPdfModalReport, setNotification } = useApp();

  const pendingReports = inspections.filter(i => !i.supervisorApproved);
  const approvedReports = inspections.filter(i => i.supervisorApproved);

  const handleApprove = (reportId: string) => {
    approveReport(reportId);
  };

  const handleDispatchWorkOrder = (rideName: string) => {
    setNotification(`Work Order dispatched to maintenance team for ${rideName}!`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
            <UserCheck className="w-4 h-4" /> Supervisor Technical Review Queue
          </div>
          <h1 className="text-2xl font-extrabold text-white">Inspection Approvals & Work Orders</h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Verify engineer checklist findings, approve compliance certifications, and deliver PDF reports to clients.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-amber-500/10 border border-amber-500/20 px-3 py-2 rounded-xl text-xs text-amber-300 font-bold flex items-center gap-2">
            <ClipboardList className="w-4 h-4 text-amber-400" /> {pendingReports.length} Pending Review
          </div>
          <div className="bg-emerald-500/10 border border-emerald-500/20 px-3 py-2 rounded-xl text-xs text-emerald-300 font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> {approvedReports.length} Approved Reports
          </div>
        </div>
      </div>

      {/* Pending Inspection Approval Queue Section */}
      <div className="space-y-4">
        <h3 className="text-base font-extrabold text-white flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-400" /> Awaiting Supervisor Sign-off ({pendingReports.length})
        </h3>

        {pendingReports.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pendingReports.map(rep => (
              <div
                key={rep.id}
                className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4 hover:border-indigo-500/40 transition"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="font-mono text-[11px] text-teal-400 font-bold">{rep.reportNumber}</span>
                    <h4 className="text-base font-extrabold text-white">{rep.rideName}</h4>
                    <p className="text-xs text-slate-400">{rep.parkName} • Engineer: {rep.engineerName}</p>
                  </div>
                  <span className="bg-amber-500/20 text-amber-400 border border-amber-500/30 text-[11px] font-bold px-2.5 py-1 rounded-full">
                    Needs Approval
                  </span>
                </div>

                {/* Report Details Grid */}
                <div className="grid grid-cols-2 gap-2 text-xs bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                  <div>
                    <span className="text-slate-400 text-[10px] uppercase font-bold">Weather</span>
                    <p className="text-slate-200">{rep.weather}</p>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] uppercase font-bold">Date & Time</span>
                    <p className="text-slate-200">{rep.inspectionDate || rep.scheduledDate}</p>
                  </div>
                </div>

                {/* Findings Count */}
                {rep.findings && rep.findings.length > 0 ? (
                  <div className="bg-rose-500/10 border border-rose-500/20 p-3 rounded-xl text-xs space-y-1">
                    <span className="font-bold text-rose-400 flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5" /> Defect Finding Recorded:
                    </span>
                    <p className="text-rose-200">{rep.findings[0].description}</p>
                    <p className="text-[11px] text-teal-300 font-medium">Recommended: {rep.findings[0].recommendation || rep.findings[0].recommendedAction}</p>
                  </div>
                ) : (
                  <div className="bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-xl text-xs text-emerald-300 font-semibold">
                    ✓ All 24 checklist items passed clean. Zero defect findings.
                  </div>
                )}

                {/* Supervisor Actions */}
                <div className="flex items-center gap-2 pt-1">
                  <button
                    onClick={() => setPdfModalReport(rep)}
                    className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-xl text-xs flex items-center justify-center gap-1.5 border border-slate-700 transition"
                  >
                    <FileText className="w-3.5 h-3.5 text-teal-400" /> Preview PDF
                  </button>

                  {rep.findings && rep.findings.length > 0 && (
                    <button
                      onClick={() => handleDispatchWorkOrder(rep.rideName)}
                      className="px-3 py-2 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 font-semibold rounded-xl text-xs transition"
                    >
                      Dispatch Work Order
                    </button>
                  )}

                  <button
                    onClick={() => handleApprove(rep.id)}
                    className="flex-1 py-2 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center gap-1 shadow-md transition"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" /> Approve & Deliver
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="glass-panel p-8 rounded-2xl text-center text-slate-400 text-xs">
            No pending inspection approvals in the supervisor queue. All reports up to date!
          </div>
        )}
      </div>

      {/* Approved Reports History Section */}
      <div className="space-y-4">
        <h3 className="text-base font-extrabold text-white flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" /> Approved Compliance Certificates ({approvedReports.length})
        </h3>

        <div className="glass-panel p-4 rounded-2xl border border-slate-800 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/90 text-slate-400 border-b border-slate-800 uppercase font-mono text-[10px]">
              <tr>
                <th className="p-3">Report Number</th>
                <th className="p-3">Ride Name</th>
                <th className="p-3">Park</th>
                <th className="p-3">Inspector</th>
                <th className="p-3">Date</th>
                <th className="p-3">Compliance Status</th>
                <th className="p-3 text-right">PDF Certificate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {approvedReports.map(rep => (
                <tr key={rep.id} className="hover:bg-slate-900/40 transition">
                  <td className="p-3 font-mono font-bold text-teal-300">{rep.reportNumber}</td>
                  <td className="p-3 font-bold text-white">{rep.rideName}</td>
                  <td className="p-3 text-slate-300">{rep.parkName}</td>
                  <td className="p-3 text-slate-400">{rep.engineerName}</td>
                  <td className="p-3 text-slate-400">{rep.inspectionDate}</td>
                  <td className="p-3">
                    <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full">
                      Certified & Sealed
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => setPdfModalReport(rep)}
                      className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-teal-300 font-semibold rounded-lg border border-slate-700 text-xs inline-flex items-center gap-1 transition"
                    >
                      <FileText className="w-3.5 h-3.5 text-teal-400" /> View PDF
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
