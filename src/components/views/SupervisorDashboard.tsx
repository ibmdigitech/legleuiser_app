import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ClipboardList,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ShieldCheck,
  UserCheck,
  Send,
  FileText,
  Clock,
  Star,
  Wrench,
} from 'lucide-react';

export const SupervisorDashboard: React.FC = () => {
  const { findings, workOrders, setNotification } = useApp();

  const [activeTab, setActiveTab] = useState<'inspections' | 'findings' | 'workorders'>('inspections');

  const _pendingFindings = findings.filter(f => f.status === 'open' || f.status === 'assigned');
  const _inProgressFindings = findings.filter(f => f.status === 'in_progress');
  const openWorkOrders = workOrders.filter(w => w.status === 'open' || w.status === 'assigned');
  const _inProgressWorkOrders = workOrders.filter(w => w.status === 'in_progress');

  const handleApprove = (id: string, label: string) => {
    setNotification(`${label} approved successfully.`);
  };

  const handleReject = (id: string, label: string) => {
    setNotification(`${label} rejected and sent back for review.`);
  };

  const handleDispatch = (workOrderId: string) => {
    setNotification(`Work Order ${workOrderId} dispatched to engineering team.`);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-rose-500/20 text-rose-400 border-rose-500/30';
      case 'high': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'medium': return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
      case 'low': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/30';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'assigned': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'in_progress': return 'bg-teal-500/20 text-teal-400 border-teal-500/30';
      case 'resolved': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'closed': return 'bg-slate-500/20 text-slate-400 border-slate-500/30';
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/30';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-rose-500/20 text-rose-400 border-rose-500/30';
      case 'high': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'medium': return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
      case 'low': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/30';
    }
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
            Review engineer findings, approve compliance certifications, and manage work order dispatch.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-amber-500/10 border border-amber-500/20 px-3 py-2 rounded-xl text-xs text-amber-300 font-bold flex items-center gap-2">
             <ClipboardList className="w-4 h-4 text-amber-400" /> {_pendingFindings.length} Pending Review
          </div>
          <div className="bg-emerald-500/10 border border-emerald-500/20 px-3 py-2 rounded-xl text-xs text-emerald-300 font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> {openWorkOrders.length} Open WO
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex items-center gap-2 bg-slate-900/60 p-1 rounded-2xl border border-slate-800 w-fit">
        {[
          { id: 'inspections', label: 'Findings Review', icon: ClipboardList },
          { id: 'findings', label: 'Approvals', icon: ShieldCheck },
          { id: 'workorders', label: 'Work Orders', icon: Wrench },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition ${
              activeTab === tab.id
                ? 'bg-teal-500 text-slate-950 shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <tab.icon className="w-3.5 h-3.5" /> {tab.label}
          </button>
        ))}
      </div>

      {/* Pending Findings Review */}
      {activeTab === 'inspections' && (
        <div className="space-y-4">
          <h3 className="text-base font-extrabold text-white flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400" /> Pending Findings Review ({_pendingFindings.length})
          </h3>

          {_pendingFindings.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {_pendingFindings.map(finding => (
                <div
                  key={finding.id}
                  className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4 hover:border-indigo-500/40 transition"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="font-mono text-[11px] text-teal-400 font-bold">{finding.findingNumber}</span>
                      <h4 className="text-base font-extrabold text-white">{finding.rideName}</h4>
                      <p className="text-xs text-slate-400">{finding.parkName} • {finding.category}</p>
                    </div>
                    <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${getSeverityColor(finding.severity)}`}>
                      {finding.severity.toUpperCase()}
                    </span>
                  </div>

                  <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 text-xs space-y-1">
                    <p className="text-slate-300">{finding.description}</p>
                    <p className="text-[11px] text-teal-300 font-medium">Recommended: {finding.recommendation || finding.correctiveAction}</p>
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-slate-400">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> Created: {finding.createdAt}</span>
                    <span className={`px-2 py-0.5 rounded-full border ${getStatusColor(finding.status)}`}>{finding.status.replace('_', ' ')}</span>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      onClick={() => handleApprove(finding.id, 'Finding')}
                      className="flex-1 py-2 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center gap-1 shadow-md transition"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" /> Approve
                    </button>
                    <button
                      onClick={() => handleReject(finding.id, 'Finding')}
                      className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-xl text-xs flex items-center justify-center gap-1 border border-slate-700 transition"
                    >
                      <XCircle className="w-3.5 h-3.5" /> Reject
                    </button>
                    <button
                      onClick={() => handleDispatch(`WO-${finding.id}`)}
                      className="px-3 py-2 bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 border border-indigo-500/40 font-semibold rounded-xl text-xs transition"
                    >
                      <Send className="w-3.5 h-3.5" /> Assign
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="glass-panel p-8 rounded-2xl text-center text-slate-400 text-xs">
              No pending findings in the review queue. All findings have been processed!
            </div>
          )}
        </div>
      )}

      {/* Approvals Queue */}
      {activeTab === 'findings' && (
        <div className="space-y-4">
          <h3 className="text-base font-extrabold text-white flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> Approved & Certified ({findings.filter(f => f.status === 'verified' || f.status === 'closed').length})
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {findings.filter(f => f.status === 'verified' || f.status === 'closed').length > 0 ? (
              findings.filter(f => f.status === 'verified' || f.status === 'closed').map(finding => (
                <div
                  key={finding.id}
                  className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-mono text-[11px] text-teal-400 font-bold">{finding.findingNumber}</span>
                      <h4 className="text-sm font-extrabold text-white">{finding.rideName}</h4>
                      <p className="text-xs text-slate-400">{finding.parkName}</p>
                    </div>
                    <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Verified
                    </span>
                  </div>
                  <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 text-xs">
                    <p className="text-slate-300">{finding.description}</p>
                  </div>
                  <button className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-teal-300 font-semibold rounded-xl text-xs flex items-center justify-center gap-1.5 border border-slate-700 transition">
                    <FileText className="w-3.5 h-3.5 text-teal-400" /> View Certificate
                  </button>
                </div>
              ))
            ) : (
              <div className="glass-panel p-8 rounded-2xl text-center text-slate-400 text-xs md:col-span-2">
                No verified findings yet. Approve findings from the review queue.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Work Orders Status */}
      {activeTab === 'workorders' && (
        <div className="space-y-4">
          <h3 className="text-base font-extrabold text-white flex items-center gap-2">
            <ClipboardList className="w-4 h-4 text-teal-400" /> Work Orders Status ({workOrders.length})
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {workOrders.map(wo => (
              <div
                key={wo.id}
                className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4 hover:border-indigo-500/40 transition"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="font-mono text-[11px] text-teal-400 font-bold">{wo.jobId}</span>
                    <h4 className="text-sm font-extrabold text-white">{wo.rideName}</h4>
                    <p className="text-xs text-slate-400">{wo.parkName}</p>
                  </div>
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${getPriorityColor(wo.priority)}`}>
                    {wo.priority.toUpperCase()}
                  </span>
                </div>

                <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 text-xs space-y-1">
                  <p className="text-slate-300">{wo.description}</p>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {wo.partsRequired.map((part, idx) => (
                      <span key={idx} className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-[10px]">
                        {part}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between text-[10px] text-slate-400">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> Est: {wo.estimatedHours}h</span>
                  <span>Target: {wo.targetDate}</span>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${getStatusColor(wo.status)}`}>
                    {wo.status.replace('_', ' ')}
                  </span>
                  <button
                    onClick={() => handleDispatch(wo.jobId)}
                    className="flex-1 py-1.5 bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 border border-indigo-500/40 font-semibold rounded-xl text-xs transition"
                  >
                    <Send className="w-3.5 h-3.5 inline mr-1" /> Dispatch
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Engineer Performance Metrics */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="text-base font-extrabold text-white flex items-center gap-2">
          <Star className="w-5 h-5 text-amber-400" /> Engineer Performance Metrics
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 text-center space-y-2">
            <div className="w-12 h-12 rounded-full bg-teal-500/20 border border-teal-500/30 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6 text-teal-400" />
            </div>
            <p className="text-2xl font-extrabold text-white">94%</p>
            <p className="text-xs text-slate-400">Completion Rate</p>
          </div>
          <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 text-center space-y-2">
            <div className="w-12 h-12 rounded-full bg-amber-500/20 border border-amber-500/30 flex items-center justify-center mx-auto">
              <Clock className="w-6 h-6 text-amber-400" />
            </div>
            <p className="text-2xl font-extrabold text-white">2.4h</p>
            <p className="text-xs text-slate-400">Avg Inspection Time</p>
          </div>
          <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 text-center space-y-2">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mx-auto">
              <ShieldCheck className="w-6 h-6 text-emerald-400" />
            </div>
            <p className="text-2xl font-extrabold text-white">0</p>
            <p className="text-xs text-slate-400">Safety Incidents</p>
          </div>
        </div>
      </div>
    </div>
  );
};
