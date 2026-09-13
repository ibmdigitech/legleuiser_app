import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Briefcase,
  Plus,
  Download,
  Upload,
  Filter,
  Search,
  List,
  LayoutGrid,
  Clock,
  Eye,
  FileBadge,
  CreditCard,
  ChevronDown
} from 'lucide-react';

// Custom mapped statuses for Jobs per the prompt
type JobStatus = 'Draft' | 'Confirmed' | 'Scheduled' | 'Assigned' | 'In Progress' | 'Pending Review' | 'Certified' | 'Delivered' | 'Cancelled';

const STATUS_COLORS: Record<JobStatus, string> = {
  Draft: 'bg-leg-slate-100 text-leg-slate-600 border-leg-slate-200',
  Confirmed: 'bg-leg-info/10 text-leg-info border-leg-info/20',
  Scheduled: 'bg-leg-teal/10 text-leg-teal border-leg-teal/20',
  Assigned: 'bg-indigo-50 text-indigo-600 border-indigo-200',
  'In Progress': 'bg-leg-warning/10 text-leg-warning border-leg-warning/20',
  'Pending Review': 'bg-amber-50 text-amber-600 border-amber-200',
  Certified: 'bg-leg-success/10 text-leg-success border-leg-success/20',
  Delivered: 'bg-emerald-50 text-emerald-600 border-emerald-200',
  Cancelled: 'bg-leg-danger/10 text-leg-danger border-leg-danger/20',
};

// Map WorkOrder status to JobStatus
const mapStatus = (status: string): JobStatus => {
  switch(status) {
    case 'open': return 'Draft';
    case 'assigned': return 'Assigned';
    case 'in_progress': return 'In Progress';
    case 'waiting_parts': return 'Pending Review';
    case 'verification': return 'Pending Review';
    case 'completed': return 'Certified';
    case 'closed': return 'Delivered';
    case 'cancelled': return 'Cancelled';
    default: return 'Draft';
  }
};

export const WorkOrdersView: React.FC = () => {
  const { workOrders } = useApp();
  const [viewMode, setViewMode] = useState<'table' | 'kanban' | 'timeline'>('table');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredJobs = useMemo(() => {
    return workOrders.filter(wo => 
      wo.jobId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      wo.parkName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      wo.rideName.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [workOrders, searchQuery]);

  return (
    <div className="space-y-6 animate-fade-in-up flex flex-col h-full">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shrink-0">
        <div>
          <h1 className="text-2xl font-bold text-leg-navy flex items-center gap-2">
            <Briefcase className="w-6 h-6 text-leg-teal" /> Jobs
          </h1>
          <p className="text-sm text-leg-slate-500 mt-1">Manage inspection and certification jobs.</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn btn-outline text-xs">
            <Filter className="w-3.5 h-3.5" /> Filter
          </button>
          <button className="btn btn-outline text-xs">
            <Upload className="w-3.5 h-3.5" /> Import Jobs
          </button>
          <button className="btn btn-outline text-xs">
            <Download className="w-3.5 h-3.5" /> Export
          </button>
          <button className="btn btn-primary text-xs">
            <Plus className="w-4 h-4" /> New Job
          </button>
        </div>
      </div>

      {/* Advanced Filters & View Toggle */}
      <div className="card glass-panel p-3 flex flex-col md:flex-row justify-between gap-4 shrink-0 border-leg-teal/20">
        <div className="flex-1 max-w-2xl relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-leg-slate-400" />
          <input 
            type="text" 
            placeholder="Search by Job ID, Client, or Equipment..."
            className="input pl-9 text-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 bg-leg-slate-100 p-1 rounded-lg">
          <button 
            onClick={() => setViewMode('table')}
            className={`p-1.5 rounded flex items-center gap-1.5 text-xs font-semibold transition-all ${viewMode === 'table' ? 'bg-white text-leg-navy shadow-sm' : 'text-leg-slate-500 hover:text-leg-navy'}`}
          >
            <List className="w-4 h-4" /> Table
          </button>
          <button 
            onClick={() => setViewMode('kanban')}
            className={`p-1.5 rounded flex items-center gap-1.5 text-xs font-semibold transition-all ${viewMode === 'kanban' ? 'bg-white text-leg-navy shadow-sm' : 'text-leg-slate-500 hover:text-leg-navy'}`}
          >
            <LayoutGrid className="w-4 h-4" /> Kanban
          </button>
          <button 
            onClick={() => setViewMode('timeline')}
            className={`p-1.5 rounded flex items-center gap-1.5 text-xs font-semibold transition-all ${viewMode === 'timeline' ? 'bg-white text-leg-navy shadow-sm' : 'text-leg-slate-500 hover:text-leg-navy'}`}
          >
            <Clock className="w-4 h-4" /> Timeline
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 min-h-0 card glass-panel overflow-hidden border-leg-slate-200 shadow-glass flex flex-col">
        {viewMode === 'table' && (
          <div className="flex-1 overflow-auto scrollbar-thin">
            <table className="w-full text-left whitespace-nowrap">
              <thead className="bg-leg-slate-50/80 sticky top-0 z-10 backdrop-blur-md">
                <tr>
                  <th className="px-4 py-3 text-xs font-bold text-leg-slate-500 uppercase tracking-wider border-b border-leg-slate-200">Job ID</th>
                  <th className="px-4 py-3 text-xs font-bold text-leg-slate-500 uppercase tracking-wider border-b border-leg-slate-200">Client / Location</th>
                  <th className="px-4 py-3 text-xs font-bold text-leg-slate-500 uppercase tracking-wider border-b border-leg-slate-200">Equipment</th>
                  <th className="px-4 py-3 text-xs font-bold text-leg-slate-500 uppercase tracking-wider border-b border-leg-slate-200">Quantity</th>
                  <th className="px-4 py-3 text-xs font-bold text-leg-slate-500 uppercase tracking-wider border-b border-leg-slate-200">Engineer</th>
                  <th className="px-4 py-3 text-xs font-bold text-leg-slate-500 uppercase tracking-wider border-b border-leg-slate-200">Scheduled Date</th>
                  <th className="px-4 py-3 text-xs font-bold text-leg-slate-500 uppercase tracking-wider border-b border-leg-slate-200">Status</th>
                  <th className="px-4 py-3 text-xs font-bold text-leg-slate-500 uppercase tracking-wider border-b border-leg-slate-200">Payment</th>
                  <th className="px-4 py-3 text-xs font-bold text-leg-slate-500 uppercase tracking-wider border-b border-leg-slate-200 text-center">Certificate</th>
                  <th className="px-4 py-3 text-xs font-bold text-leg-slate-500 uppercase tracking-wider border-b border-leg-slate-200 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-leg-slate-100">
                {filteredJobs.map(job => {
                  const jobStatus = mapStatus(job.status);
                  return (
                    <tr key={job.id} className="hover:bg-leg-slate-50 transition-colors group">
                      <td className="px-4 py-3">
                        <span className="font-bold text-leg-navy">{job.jobId}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-col">
                          <span className="font-semibold text-leg-slate-700">{job.parkName}</span>
                          <span className="text-[10px] text-leg-slate-500 uppercase tracking-wider">Main Site</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-leg-slate-600 font-medium">{job.rideName}</td>
                      <td className="px-4 py-3 text-sm text-leg-slate-600 text-center">1</td>
                      <td className="px-4 py-3 text-sm font-medium text-leg-slate-700">{job.assignedToName}</td>
                      <td className="px-4 py-3 text-sm text-leg-slate-600">{job.dueDate}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border ${STATUS_COLORS[jobStatus]}`}>
                          {jobStatus}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-leg-success">
                          <CreditCard className="w-3.5 h-3.5" /> Paid
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        {(jobStatus === 'Certified' || jobStatus === 'Delivered') ? (
                          <FileBadge className="w-4 h-4 text-leg-teal mx-auto" />
                        ) : (
                          <span className="text-leg-slate-300">-</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button className="p-1.5 text-leg-slate-400 hover:text-leg-teal hover:bg-leg-teal/10 rounded transition-colors opacity-0 group-hover:opacity-100">
                          <Eye className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {viewMode === 'kanban' && (
          <div className="flex-1 flex p-4 gap-4 overflow-x-auto bg-leg-slate-50/50 scrollbar-thin">
            {['Draft', 'Assigned', 'In Progress', 'Pending Review', 'Certified'].map(status => {
              const columnJobs = filteredJobs.filter(j => mapStatus(j.status) === status);
              return (
                <div key={status} className="flex flex-col shrink-0 w-80 bg-leg-slate-100/50 rounded-xl border border-leg-slate-200">
                  <div className="p-3 border-b border-leg-slate-200 bg-white/50 backdrop-blur-sm rounded-t-xl flex justify-between items-center">
                    <h3 className="font-bold text-leg-navy text-sm">{status}</h3>
                    <span className="bg-leg-slate-200 text-leg-slate-600 text-xs font-bold px-2 py-0.5 rounded-full">{columnJobs.length}</span>
                  </div>
                  <div className="flex-1 p-2 space-y-2 overflow-y-auto scrollbar-thin">
                    {columnJobs.map(job => (
                      <div key={job.id} className="bg-white p-3 rounded-lg border border-leg-slate-200 shadow-sm hover:shadow-md hover:border-leg-teal transition-all cursor-pointer">
                        <div className="flex justify-between items-start mb-2">
                          <span className="text-xs font-bold text-leg-navy">{job.jobId}</span>
                          <span className="text-[10px] text-leg-slate-400 font-medium">{job.dueDate}</span>
                        </div>
                        <p className="text-sm font-semibold text-leg-slate-700 mb-1 line-clamp-1">{job.rideName}</p>
                        <p className="text-xs text-leg-slate-500 mb-3">{job.parkName}</p>
                        <div className="flex items-center justify-between">
                          <div className="w-6 h-6 rounded-full bg-leg-teal/10 text-leg-teal flex items-center justify-center text-[10px] font-bold border border-leg-teal/20" title={job.assignedToName}>
                            {job.assignedToName.substring(0, 2).toUpperCase()}
                          </div>
                          <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider border ${STATUS_COLORS[mapStatus(job.status)]}`}>
                            {mapStatus(job.status)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {viewMode === 'timeline' && (
          <div className="flex-1 p-8 flex items-center justify-center text-leg-slate-400 text-sm">
            <div className="text-center">
              <Clock className="w-12 h-12 mx-auto mb-3 opacity-20" />
              <p>Timeline view is currently under development.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
