import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { mockWorkOrders, mockFindings } from '../../data/mockData';
import {
  Smartphone,
  ClipboardList,
  AlertTriangle,
  CheckCircle2,
  Clock,
  MapPin,
  Play,
  Zap,
} from 'lucide-react';

export const EngineerDashboard: React.FC = () => {
  const { user: _authUser } = useAuth();
  const { setActiveView, setSelectedRide, setNotification } = useApp();

  const [activeFilter, setActiveFilter] = useState<'all' | 'critical' | 'today'>('all');

  const engineerWorkOrders = mockWorkOrders.filter(wo => wo.engineerId === 'eng-1');
  const criticalFindings = mockFindings.filter(f => f.severity === 'critical');
  const today = new Date().toISOString().slice(0, 10);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-rose-500/20 text-rose-400 border-rose-500/30';
      case 'high': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'medium': return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
      case 'low': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/30';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'assigned': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'in_progress': return 'bg-teal-500/20 text-teal-400 border-teal-500/30';
      case 'open': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'completed': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/30';
    }
  };

  const handleStartInspection = (rideId: string) => {
    const ride = mockWorkOrders.find(w => w.rideId === rideId);
    if (ride) {
      setSelectedRide({ id: ride.rideId, parkId: '', parkName: ride.parkName, name: ride.rideName } as any);
      setActiveView('engineer');
      setNotification(`Starting inspection for ${ride.rideName}...`);
    }
  };

  const filteredJobs = engineerWorkOrders.filter(wo => {
    if (activeFilter === 'critical') return wo.priority === 'critical' || wo.priority === 'high';
    if (activeFilter === 'today') return wo.targetDate === today;
    return true;
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      {/* Greeting Header */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-500 to-primary-800 flex items-center justify-center text-white font-extrabold text-lg shadow-lg">
            AC
          </div>
          <div>
            <div className="flex items-center gap-2 text-teal-400 text-xs font-bold uppercase tracking-wider">
              <Smartphone className="w-4 h-4" /> Mobile Field App
            </div>
            <h1 className="text-xl font-extrabold text-white">Good Morning, Alex</h1>
            <p className="text-xs text-slate-400">You have {engineerWorkOrders.length} inspections scheduled today</p>
          </div>
        </div>

        <button
          onClick={() => setActiveView('engineer')}
          className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-teal-500 to-primary-800 hover:brightness-110 text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2 shadow-lg transition"
        >
          <Play className="w-4 h-4" /> Start Inspection
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="glass-panel p-4 rounded-2xl border border-slate-800 text-center space-y-1">
          <Clock className="w-5 h-5 text-teal-400 mx-auto" />
          <p className="text-xl font-extrabold text-white">{engineerWorkOrders.filter(w => w.status === 'assigned').length}</p>
          <p className="text-[10px] text-slate-400 uppercase font-bold">Assigned</p>
        </div>
        <div className="glass-panel p-4 rounded-2xl border border-slate-800 text-center space-y-1">
          <AlertTriangle className="w-5 h-5 text-amber-400 mx-auto" />
          <p className="text-xl font-extrabold text-amber-400">{criticalFindings.length}</p>
          <p className="text-[10px] text-slate-400 uppercase font-bold">Critical</p>
        </div>
        <div className="glass-panel p-4 rounded-2xl border border-slate-800 text-center space-y-1">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 mx-auto" />
          <p className="text-xl font-extrabold text-emerald-400">{engineerWorkOrders.filter(w => w.status === 'completed').length}</p>
          <p className="text-[10px] text-slate-400 uppercase font-bold">Completed</p>
        </div>
      </div>

      {/* Critical Findings Alerts */}
      {criticalFindings.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
            <Zap className="w-4 h-4 text-rose-400" /> Critical Findings Alerts ({criticalFindings.length})
          </h3>
          {criticalFindings.map(finding => (
            <div
              key={finding.id}
              className="glass-panel p-4 rounded-2xl border border-rose-500/30 bg-rose-500/5 space-y-2 animate-pulse-slow"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="font-mono text-[11px] text-rose-400 font-bold">{finding.findingNumber}</span>
                  <h4 className="text-sm font-extrabold text-white">{finding.rideName}</h4>
                </div>
                <span className="bg-rose-500/20 text-rose-400 border border-rose-500/30 text-[10px] font-bold px-2.5 py-1 rounded-full">
                  CRITICAL
                </span>
              </div>
              <p className="text-xs text-slate-300">{finding.description}</p>
              <div className="flex items-center justify-between text-[10px] text-slate-400">
                <span>Target: {finding.targetDate}</span>
                <button
                  onClick={() => setActiveView('engineer')}
                  className="px-3 py-1.5 bg-rose-500 hover:bg-rose-400 text-white font-bold rounded-lg text-xs transition"
                >
                  Take Action
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 bg-slate-900/60 p-1 rounded-2xl border border-slate-800 w-fit">
        {[
          { id: 'all', label: 'All Jobs' },
          { id: 'critical', label: 'High Priority' },
          { id: 'today', label: 'Today' },
        ].map(filter => (
          <button
            key={filter.id}
            onClick={() => setActiveFilter(filter.id as typeof activeFilter)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              activeFilter === filter.id
                ? 'bg-teal-500 text-slate-950 shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Today's Schedule Cards */}
      <div className="space-y-4">
        <h3 className="text-base font-extrabold text-white flex items-center gap-2">
          <ClipboardList className="w-4 h-4 text-teal-400" /> Today's Schedule
        </h3>

        {filteredJobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredJobs.map(job => (
              <div
                key={job.id}
                className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4 hover:border-teal-500/40 transition"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="font-mono text-[11px] text-teal-400 font-bold">{job.jobId}</span>
                    <h4 className="text-base font-extrabold text-white">{job.rideName}</h4>
                    <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3" /> {job.parkName}
                    </p>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${getPriorityColor(job.priority)}`}>
                      {job.priority.toUpperCase()}
                    </span>
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${getStatusColor(job.status)}`}>
                      {job.status.replace('_', ' ')}
                    </span>
                  </div>
                </div>

                <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 text-xs space-y-2">
                  <div className="flex items-center justify-between text-slate-300">
                    <span className="text-slate-400">Inspection Type:</span>
                    <span className="font-semibold text-slate-100">Safety Checklist Audit</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-300">
                    <span className="text-slate-400">Scheduled Time:</span>
                    <span className="font-semibold text-slate-100">08:30 AM</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-300">
                    <span className="text-slate-400">Est. Duration:</span>
                    <span className="font-semibold text-slate-100">{job.estimatedHours}h</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-300">
                    <span className="text-slate-400">Target Date:</span>
                    <span className="font-semibold text-slate-100">{job.targetDate}</span>
                  </div>
                </div>

                {job.partsRequired.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {job.partsRequired.map((part, idx) => (
                      <span key={idx} className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-[10px] border border-slate-700">
                        {part}
                      </span>
                    ))}
                  </div>
                )}

                <button
                  onClick={() => handleStartInspection(job.rideId)}
                  className="w-full py-2.5 bg-gradient-to-r from-teal-500 to-primary-800 hover:brightness-110 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg transition"
                >
                  <Play className="w-3.5 h-3.5" /> Start Inspection
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="glass-panel p-8 rounded-2xl text-center text-slate-400 text-xs">
            No jobs match the current filter.
          </div>
        )}
      </div>
    </div>
  );
};
