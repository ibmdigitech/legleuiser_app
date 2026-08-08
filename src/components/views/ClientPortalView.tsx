import React from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { Inspection } from '../../types';
import { ShieldCheck, FileText, Download, Award, CheckCircle2, Calendar, AlertCircle } from 'lucide-react';

export const ClientPortalView: React.FC = () => {
  const { selectedPark, setPdfModalReport, setNotification } = useApp();
  const { user } = useAuth();

  const clientReports = (useApp().inspections as Inspection[]).filter(r => r.parkId === selectedPark.id && r.supervisorApproved);

  const handleApproveWorkOrder = (jobId: string) => {
    setNotification(`Work Order ${jobId} approved by Client! Scheduled for maintenance.`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Client Welcome Banner */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1">
            <Award className="w-4 h-4" /> Client Compliance Portal
          </div>
          <h1 className="text-2xl font-extrabold text-white">
            {selectedPark.name} — Safety & Compliance
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Official ISO 9001 certified inspection certificates, downloadable PDF reports & maintenance approvals.
          </p>
        </div>

        {/* Safety Score Badge */}
        <div className="bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 p-4 rounded-2xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-slate-950 flex items-center justify-center font-extrabold text-xl shadow-lg">
            98%
          </div>
          <div>
            <span className="text-xs font-bold text-emerald-400 block uppercase">Overall Safety Score</span>
            <span className="text-[11px] text-slate-300 font-medium">ASTM F24 Compliant • Valid thru 2027</span>
          </div>
        </div>
      </div>

      {/* Ride Safety Compliance Certificates Grid */}
      <div className="space-y-4">
        <h3 className="text-base font-extrabold text-white flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-teal-400" /> Active Operating Safety Certificates
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {clientReports.map(rep => (
            <div
              key={rep.id}
              className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4 hover:border-emerald-500/40 transition"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-teal-400 font-bold bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/20">
                  {rep.reportNumber}
                </span>
                <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Certified
                </span>
              </div>

              <div>
                <h4 className="text-base font-extrabold text-white">{rep.rideName}</h4>
                <p className="text-xs text-slate-400 mt-0.5">Inspected by {rep.engineerName}</p>
              </div>

              <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 text-xs space-y-1">
                <div className="flex justify-between text-slate-300">
                  <span>Inspection Date:</span>
                  <span className="font-semibold text-slate-100">{rep.inspectionDate || rep.scheduledDate}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Supervisor Seal:</span>
                  <span className="font-semibold text-teal-300">{rep.supervisorName || 'Marcus Vance (VP Ops)'}</span>
                </div>
              </div>

              <button
                onClick={() => setPdfModalReport(rep)}
                className="w-full py-2.5 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-400 hover:to-teal-500 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-teal-500/20 transition"
              >
                <FileText className="w-4 h-4" /> Download Official PDF Report
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Maintenance Job Approvals */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="text-base font-extrabold text-white flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-amber-400" /> Pending Work Order Cost Approvals
        </h3>

        <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
          <div className="space-y-1">
            <span className="font-bold text-white text-sm">HyperCoaster 3000 — Hydraulic Seal Kit Replacement</span>
            <p className="text-slate-400">Target Date: 2026-08-07 • Estimated Labor: 3.5 Hours • Parts: $340.00</p>
          </div>
          <button
            onClick={() => handleApproveWorkOrder('WO-2026-501')}
            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-1 shadow-md transition"
          >
            <CheckCircle2 className="w-4 h-4" /> Approve Job & Budget
          </button>
        </div>
      </div>
    </div>
  );
};
