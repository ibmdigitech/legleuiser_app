import React from 'react';
import { useApp } from '../../context/AppContext';
import { mockReports, mockFindings, mockWorkOrders } from '../../data/mockData';
import {
  Award,
  ShieldCheck,
  Download,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  Calendar,
  Clock,
  Star,
} from 'lucide-react';

export const ClientDashboard: React.FC = () => {
  const { selectedPark, setNotification } = useApp();

  if (!selectedPark) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-6">
        <p className="text-sm text-slate-500">Loading park data...</p>
      </div>
    );
  }

  const clientReports = mockReports.filter(r => r.parkId === selectedPark.id);
  const clientFindings = mockFindings.filter(f => f.parkId === selectedPark.id);
  const clientWorkOrders = mockWorkOrders.filter(w => w.parkId === selectedPark.id);

  const activeCertificates = clientReports.filter(r => r.supervisorApproved);
  const pendingWorkOrders = clientWorkOrders.filter(w => w.status === 'open' || w.status === 'assigned');

  const handleDownload = (reportNumber?: string) => {
    setNotification(`Downloading report ${reportNumber || 'N/A'}...`);
  };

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
            Official inspection certificates, downloadable PDF reports & maintenance approvals.
          </p>
        </div>

        {/* Safety Score Badge */}
        <div className="bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 p-4 rounded-2xl flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-500 text-slate-950 flex items-center justify-center font-extrabold text-2xl shadow-lg">
            98%
          </div>
          <div>
            <span className="text-xs font-bold text-emerald-400 block uppercase">Overall Safety Score</span>
            <span className="text-[11px] text-slate-300 font-medium">ASTM F24 Compliant • Valid thru 2027</span>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-teal-400" /> Active Certificates
          </span>
          <p className="text-2xl font-extrabold text-white">{activeCertificates.length}</p>
          <p className="text-[10px] text-slate-400">Certified rides</p>
        </div>
        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 text-amber-400" /> Pending Work Orders
          </span>
          <p className="text-2xl font-extrabold text-amber-400">{pendingWorkOrders.length}</p>
          <p className="text-[10px] text-amber-300">Awaiting approval</p>
        </div>
        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
            <AlertTriangle className="w-3.5 h-3.5 text-rose-400" /> Open Findings
          </span>
          <p className="text-2xl font-extrabold text-rose-400">{clientFindings.length}</p>
          <p className="text-[10px] text-rose-300">Require attention</p>
        </div>
        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
            <Star className="w-3.5 h-3.5 text-amber-400" /> Compliance Score
          </span>
          <p className="text-2xl font-extrabold text-amber-400">A+</p>
          <p className="text-[10px] text-slate-400">ISO 9001 Certified</p>
        </div>
      </div>

      {/* Active Certificates Grid */}
      <div className="space-y-4">
        <h3 className="text-base font-extrabold text-white flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-teal-400" /> Active Operating Safety Certificates
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {activeCertificates.length > 0 ? (
            activeCertificates.map(rep => (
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
                    <span className="font-semibold text-slate-100">{rep.inspectionDate}</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Supervisor Seal:</span>
                    <span className="font-semibold text-teal-300">{rep.supervisorName || 'Marcus Vance'}</span>
                  </div>
                </div>

                <button
                  onClick={() => handleDownload(rep.reportNumber)}
                  className="w-full py-2.5 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-400 hover:to-teal-500 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-teal-500/20 transition"
                >
                  <Download className="w-4 h-4" /> Download Official PDF Report
                </button>
              </div>
            ))
          ) : (
            <div className="glass-panel p-8 rounded-2xl text-center text-slate-400 text-xs md:col-span-3">
              No active certificates yet. Inspections must be completed and approved first.
            </div>
          )}
        </div>
      </div>

      {/* Pending Work Orders */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="text-base font-extrabold text-white flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-amber-400" /> Pending Work Order Approvals
        </h3>

        {pendingWorkOrders.length > 0 ? (
          <div className="space-y-3">
            {pendingWorkOrders.map(wo => (
              <div
                key={wo.id}
                className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <span className="font-bold text-white text-sm">{wo.jobId} — {wo.rideName}</span>
                  <p className="text-xs text-slate-400">{wo.parkName} • {wo.description}</p>
                  <div className="flex items-center gap-4 text-[10px] text-slate-400">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> Est: {wo.estimatedHours}h</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Target: {wo.targetDate}</span>
                    <span className={`px-2 py-0.5 rounded-full border ${wo.priority === 'critical' || wo.priority === 'high' ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' : 'bg-slate-700 text-slate-300 border-slate-600'}`}>
                      {wo.priority.toUpperCase()}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => handleApproveWorkOrder(wo.jobId)}
                  className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-1 shadow-md transition whitespace-nowrap"
                >
                  <CheckCircle2 className="w-4 h-4" /> Approve & Budget
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center text-slate-400 text-xs py-4">
            No pending work orders requiring your approval at this time.
          </div>
        )}
      </div>

      {/* Maintenance History */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="text-base font-extrabold text-white flex items-center gap-2">
          <Clock className="w-5 h-5 text-teal-400" /> Maintenance History
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/90 text-slate-400 border-b border-slate-800 uppercase font-mono text-[10px]">
              <tr>
                <th className="p-3">Date</th>
                <th className="p-3">Ride</th>
                <th className="p-3">Type</th>
                <th className="p-3">Engineer</th>
                <th className="p-3 text-right">Report</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {clientReports.length > 0 ? (
                clientReports.map(rep => (
                  <tr key={rep.id} className="hover:bg-slate-900/40 transition">
                    <td className="p-3 text-slate-300">{rep.inspectionDate}</td>
                    <td className="p-3 font-bold text-white">{rep.rideName}</td>
                    <td className="p-3 text-slate-400">Inspection</td>
                    <td className="p-3 text-slate-400">{rep.engineerName}</td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => handleDownload(rep.reportNumber)}
                        className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-teal-300 font-semibold rounded-lg border border-slate-700 text-xs inline-flex items-center gap-1 transition"
                      >
                        <Download className="w-3.5 h-3.5 text-teal-400" /> PDF
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="p-6 text-center text-slate-400 text-xs">
                    No maintenance history available yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
