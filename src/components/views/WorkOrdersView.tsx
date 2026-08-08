import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { WorkOrder, WorkOrderStatus, RiskLevel } from '../../types';
import {
  Plus,
  XCircle,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Wrench,
  User,
  Calendar,
  MapPin,
  ClipboardList,
  ArrowRight,
  Timer,
  Package,
  ChevronDown,
  Search,
  SlidersHorizontal,
  MoreHorizontal,
  Eye,
  Filter,
  SortDesc,
  Users,
} from 'lucide-react';

const STATUS_CYCLE: WorkOrderStatus[] = ['open', 'assigned', 'in_progress', 'waiting_parts', 'completed'];

const STATUS_LABELS: Record<WorkOrderStatus, string> = {
  open: 'Open',
  assigned: 'Assigned',
  in_progress: 'In Progress',
  waiting_parts: 'Waiting Parts',
  completed: 'Completed',
  cancelled: 'Cancelled',
};

const STATUS_ICONS: Record<WorkOrderStatus, React.ReactNode> = {
  open: <ClipboardList className="w-4 h-4" />,
  assigned: <User className="w-4 h-4" />,
  in_progress: <Wrench className="w-4 h-4" />,
  waiting_parts: <Package className="w-4 h-4" />,
  completed: <CheckCircle2 className="w-4 h-4" />,
  cancelled: <XCircle className="w-4 h-4" />,
};

const STATUS_ACCENT_COLORS: Record<WorkOrderStatus, string> = {
  open: '#60A5FA',
  assigned: '#818CF8',
  in_progress: '#2DD4BF',
  waiting_parts: '#FBBF24',
  completed: '#34D399',
  cancelled: '#94A3B8',
};

const STATUS_BADGE_COLORS: Record<WorkOrderStatus, { bg: string; text: string; border: string }> = {
  open: { bg: 'bg-slate-100', text: 'text-slate-700', border: 'border-slate-200' },
  assigned: { bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200' },
  in_progress: { bg: 'bg-teal-50', text: 'text-teal-700', border: 'border-teal-200' },
  waiting_parts: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
  completed: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  cancelled: { bg: 'bg-slate-100', text: 'text-slate-600', border: 'border-slate-200' },
};

const PRIORITY_COLORS: Record<RiskLevel, { left: string; badge: string }> = {
  critical: { left: 'bg-red-500', badge: 'bg-red-50 text-red-700 border-red-200' },
  high: { left: 'bg-orange-500', badge: 'bg-red-50 text-red-600 border-red-200' },
  medium: { left: 'bg-indigo-500', badge: 'bg-amber-50 text-amber-600 border-amber-200' },
  low: { left: 'bg-emerald-500', badge: 'bg-emerald-50 text-emerald-600 border-emerald-200' },
  pass: { left: 'bg-emerald-500', badge: 'bg-emerald-50 text-emerald-600 border-emerald-200' },
};

const getNextStatus = (current: WorkOrderStatus): WorkOrderStatus | null => {
  const idx = STATUS_CYCLE.indexOf(current);
  if (idx >= 0 && idx < STATUS_CYCLE.length - 1) {
    return STATUS_CYCLE[idx + 1];
  }
  return null;
};

const formatDate = (dateStr: string) => {
  if (!dateStr) return 'N/A';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

const isOverdue = (dueDate: string) => {
  return new Date(dueDate) < new Date(new Date().toISOString().slice(0, 10));
};

const isToday = (dueDate: string) => {
  return dueDate === new Date().toISOString().slice(0, 10);
};

export const WorkOrdersView: React.FC = () => {
  const { workOrders, parks, updateWorkOrder, setNotification, selectedPark, showCreateWorkOrderModal, setShowCreateWorkOrderModal } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [parkFilter, setParkFilter] = useState<string>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const columnRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const filteredWorkOrders = useMemo(() => {
    return workOrders.filter(wo => {
      const matchesSearch =
        wo.jobId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        wo.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        wo.rideName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        wo.assignedToName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPriority = priorityFilter === 'all' || wo.priority === priorityFilter;
      const matchesStatus = statusFilter === 'all' || wo.status === statusFilter;
      const matchesPark = parkFilter === 'all' || wo.parkId === parkFilter;
      return matchesSearch && matchesPriority && matchesStatus && matchesPark;
    });
  }, [workOrders, searchQuery, priorityFilter, statusFilter, parkFilter]);

  const columns: { status: WorkOrderStatus; label: string }[] = [
    { status: 'open', label: 'Open' },
    { status: 'assigned', label: 'Assigned' },
    { status: 'in_progress', label: 'In Progress' },
    { status: 'waiting_parts', label: 'Waiting Parts' },
    { status: 'completed', label: 'Completed' },
  ];

  const scrollToColumn = (status: WorkOrderStatus) => {
    const el = columnRefs.current[status];
    const board = boardRef.current;
    if (!el || !board) return;
    const boardRect = board.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    const scrollLeft = board.scrollLeft + (elRect.left - boardRect.left) - 12;
    board.scrollTo({ left: scrollLeft, behavior: 'smooth' });
  };

  const handleMoveStatus = (wo: WorkOrder) => {
    const next = getNextStatus(wo.status);
    if (next) {
      updateWorkOrder(wo.id, { status: next });
      setNotification(`Work order ${wo.jobId} moved to ${STATUS_LABELS[next]}`);
    }
  };

  const clearFilters = () => {
    setSearchQuery('');
    setPriorityFilter('all');
    setStatusFilter('all');
    setParkFilter('all');
  };

  const hasActiveFilters = searchQuery || priorityFilter !== 'all' || statusFilter !== 'all' || parkFilter !== 'all';

  return (
    <div className="work-orders-page h-full flex flex-col min-h-0 overflow-hidden">
      {/* Page Header */}
      <header className="work-orders-header flex-shrink-0">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h1 className="text-[22px] text-slate-900 tracking-tight">Work Orders</h1>
            <p className="text-sm text-slate-500 mt-1">Manage inspections, maintenance tasks and operational work.</p>
            <p className="text-xs text-slate-400 mt-1.5 flex items-center gap-1.5">
              <span className="text-slate-700">{selectedPark?.name || 'N/A'}</span>
              <span className="text-slate-300">|</span>
              <span>Active Park</span>
            </p>
          </div>
          <button
            onClick={() => setShowCreateWorkOrderModal(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-[10px] transition-colors shadow-sm text-sm shrink-0 h-11"
          >
            <Plus className="w-4 h-4" />
            Create Work Order
          </button>
        </div>
      </header>

      {/* Filters */}
      <div className="work-order-filters flex-shrink-0 mt-3">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[220px] max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by Job ID, ride, assignee..."
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-[10px] text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
            />
          </div>

          <div className="flex items-center gap-2">
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="select-arrow bg-white border border-slate-200 rounded-[10px] px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
            >
              <option value="all">All Priorities</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="select-arrow bg-white border border-slate-200 rounded-[10px] px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
            >
              <option value="all">All Statuses</option>
              <option value="open">Open</option>
              <option value="assigned">Assigned</option>
              <option value="in_progress">In Progress</option>
              <option value="waiting_parts">Waiting Parts</option>
              <option value="completed">Completed</option>
            </select>

            <select
              value={parkFilter}
              onChange={(e) => setParkFilter(e.target.value)}
              className="select-arrow bg-white border border-slate-200 rounded-[10px] px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
            >
              <option value="all">All Parks</option>
              {parks.map(park => (
                <option key={park.id} value={park.id}>{park.name}</option>
              ))}
            </select>

            <select
              value={''}
              onChange={() => {}}
              className="select-arrow bg-white border border-slate-200 rounded-[10px] px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
            >
              <option value="">All Engineers</option>
            </select>
          </div>
        </div>
      </div>

      {/* Column Quick Nav */}
      <div className="flex-shrink-0 mt-2">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {columns.map(column => {
            const count = filteredWorkOrders.filter(wo => wo.status === column.status).length;
            const accent = STATUS_ACCENT_COLORS[column.status];
            return (
              <button
                key={column.status}
                onClick={() => scrollToColumn(column.status)}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:border-slate-300 transition-colors shrink-0"
              >
                <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: accent }}></span>
                <span className="text-xs text-slate-700">{column.label}</span>
                <span className="text-[11px] text-slate-400">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Kanban Board */}
      <div className="kanban-wrapper flex-1 min-h-0 min-w-0">
        <div ref={boardRef} className="kanban-board bg-slate-50 border border-slate-200 rounded-[16px] p-3 h-full">
          {columns.map(column => {
            const columnOrders = filteredWorkOrders.filter(wo => wo.status === column.status);
            const accentColor = STATUS_ACCENT_COLORS[column.status];
            const badgeColors = STATUS_BADGE_COLORS[column.status];

            return (
              <div
                key={column.status}
                ref={el => { columnRefs.current[column.status] = el; }}
                className="kanban-column bg-slate-100 border border-slate-200 rounded-[14px]"
                style={{ borderTop: `3px solid ${accentColor}` }}
              >
                {/* Column Header */}
                <div className="kanban-column-header h-16 px-4 flex items-center justify-between shrink-0">
                  <div className="flex items-center gap-2.5">
                    <span className="text-slate-500">{STATUS_ICONS[column.status]}</span>
                    <h3 className="text-sm text-slate-800">{column.label}</h3>
                  </div>
                  <span className={`inline-flex items-center justify-center min-w-[28px] h-7 rounded-full text-xs px-2 bg-white border border-slate-200 text-slate-700`}>
                    {columnOrders.length}
                  </span>
                </div>

                {/* Cards Container */}
                <div className="kanban-cards p-2 flex flex-col gap-2.5">
                  {columnOrders.map(wo => {
                    const priorityStyle = PRIORITY_COLORS[wo.priority];
                    const nextStatus = getNextStatus(wo.status);
                    const overdue = isOverdue(wo.dueDate);
                    const today = isToday(wo.dueDate);

                    return (
                      <div
                        key={wo.id}
                        className="bg-white rounded-[12px] border border-slate-200 p-3.5 shadow-sm hover:shadow-md transition-all cursor-pointer group"
                        onClick={() => setExpandedId(expandedId === wo.id ? null : wo.id)}
                      >
                        {/* Card Header */}
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs text-slate-900">{wo.jobId}</span>
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] border ${priorityStyle.badge}`}>
                            {wo.priority.toUpperCase()}
                          </span>
                        </div>

                        {/* Card Title */}
                        <h4 className="text-[13px] text-slate-800 leading-snug mb-3 line-clamp-3">
                          {wo.description}
                        </h4>

                        {/* Park & Ride */}
                        <div className="space-y-1 mb-3">
                          <div className="flex items-center gap-1.5 text-xs text-slate-600">
                            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span className="truncate">{wo.parkName}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-slate-500">
                            <Wrench className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span className="truncate">{wo.rideName}</span>
                          </div>
                        </div>

                        {/* Assignee */}
                        <div className="flex items-center gap-2 mb-3">
                          <div className="w-7 h-7 rounded-full bg-teal-50 text-teal-700 flex items-center justify-center text-[10px] shrink-0">
                            {wo.assignedToName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                          </div>
                          <span className="text-xs text-slate-700 truncate">{wo.assignedToName}</span>
                        </div>

                        {/* Due Date & Time */}
                        <div className="space-y-1 mb-3">
                          <div className="flex items-center gap-1.5 text-xs text-slate-500">
                            <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span className={overdue ? 'text-red-600' : today ? 'text-amber-600' : ''}>
                              {overdue ? 'Overdue' : today ? 'Due Today' : `Due: ${formatDate(wo.dueDate)}`}
                            </span>
                          </div>
                          {wo.estimatedHours && (
                            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                              <Timer className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                              <span>{wo.estimatedHours} hrs estimated</span>
                            </div>
                          )}
                        </div>

                        {/* Card Footer */}
                        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] border ${badgeColors.bg} ${badgeColors.text} ${badgeColors.border}`}>
                            {STATUS_LABELS[wo.status]}
                          </span>
                          <div className="flex gap-1">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setExpandedId(wo.id);
                              }}
                              className="w-7 h-7 rounded bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors flex items-center justify-center"
                              title="Quick View"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                            {nextStatus && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleMoveStatus(wo);
                                }}
                                className="w-7 h-7 rounded bg-slate-900 text-white hover:bg-teal-600 transition-colors flex items-center justify-center shadow-sm"
                                title={`Move to ${STATUS_LABELS[nextStatus]}`}
                              >
                                <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {/* Empty State */}
                  {columnOrders.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-full min-h-[140px] text-center">
                      <ClipboardList className="w-8 h-8 text-slate-300 mb-2" />
                      <p className="text-xs text-slate-500">No work orders</p>
                      <p className="text-[11px] text-slate-400 mt-1">Work orders will appear here when created.</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Expanded Detail Panel */}
      {expandedId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
            {(() => {
              const wo = workOrders.find(w => w.id === expandedId);
              if (!wo) return null;
              return (
                <div className="p-6 space-y-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-sm text-slate-900">{wo.jobId}</span>
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] border ${PRIORITY_COLORS[wo.priority].badge}`}>
                          {wo.priority.toUpperCase()}
                        </span>
                      </div>
                      <h2 className="text-xl text-slate-900 mt-1 leading-tight">{wo.description}</h2>
                      <p className="text-sm text-slate-500 flex items-center gap-1.5 mt-2">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        {wo.parkName} - {wo.rideName}
                      </p>
                    </div>
                    <button
                      onClick={() => setExpandedId(null)}
                      className="p-2 hover:bg-slate-100 rounded-lg transition ml-4"
                    >
                      <XCircle className="w-5 h-5 text-slate-400" />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`inline-flex items-center px-3 py-1 rounded-lg text-xs border ${STATUS_BADGE_COLORS[wo.status].bg} ${STATUS_BADGE_COLORS[wo.status].text} ${STATUS_BADGE_COLORS[wo.status].border}`}>
                      {STATUS_LABELS[wo.status]}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                      <h4 className="text-xs text-slate-500 uppercase tracking-wider mb-2">Priority</h4>
                      <div className="flex items-center gap-1.5 text-slate-700 text-sm">
                        {wo.priority.toUpperCase()}
                      </div>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                      <h4 className="text-xs text-slate-500 uppercase tracking-wider mb-2">Due Date</h4>
                      <div className="flex items-center gap-1.5 text-slate-700 text-sm">
                        <Calendar className="w-4 h-4 text-slate-400" />
                        {formatDate(wo.dueDate)}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h4 className="text-sm text-slate-700 mb-2">Location</h4>
                      <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-lg border border-slate-200">
                        <div className="w-10 h-10 rounded bg-teal-50 flex items-center justify-center text-teal-700">
                          <MapPin className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-sm text-slate-700">{wo.parkName}</div>
                          <div className="text-xs text-slate-500">{wo.rideName}</div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm text-slate-700 mb-2">Assignee</h4>
                      <div className="flex items-center justify-between bg-slate-50 p-3 rounded-lg border border-slate-200">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center text-white text-xs">
                            {wo.assignedToName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                          </div>
                          <div>
                            <div className="text-sm text-slate-700">{wo.assignedToName}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {getNextStatus(wo.status) && (
                    <div className="flex gap-3 pt-4 border-t border-slate-200">
                      <button className="flex-1 bg-slate-100 text-slate-700 text-sm py-2 rounded-lg hover:bg-slate-200 transition-colors">
                        Add Note
                      </button>
                      <button
                        onClick={() => {
                          handleMoveStatus(wo);
                          setExpandedId(null);
                        }}
                        className="flex-1 bg-slate-900 text-white text-sm py-2 rounded-lg hover:bg-teal-600 transition-colors shadow-sm"
                      >
                        Move to {STATUS_LABELS[getNextStatus(wo.status)!]}
                      </button>
                    </div>
                  )}
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* Create Work Order Modal */}
      {showCreateWorkOrderModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-lg mx-4">
            <div className="p-6 border-b border-slate-200">
              <h2 className="text-lg text-slate-900">Create Work Order</h2>
              <p className="text-sm text-slate-400 mt-0.5">This is a mock form. Data will not be persisted.</p>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs text-slate-500 uppercase tracking-wider mb-1">Job ID</label>
                <input
                  type="text"
                  defaultValue={`WO-${Date.now().toString().slice(-6)}`}
                  disabled
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm bg-slate-50 text-slate-400"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-500 uppercase tracking-wider mb-1">Description</label>
                <textarea
                  rows={3}
                  placeholder="Describe the work required..."
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 bg-white text-slate-900 placeholder:text-slate-400"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-500 uppercase tracking-wider mb-1">Priority</label>
                  <select className="select-arrow w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 bg-white text-slate-900">
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-slate-500 uppercase tracking-wider mb-1">Due Date</label>
                  <input
                    type="date"
                    className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 bg-white text-slate-900"
                  />
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-slate-200 flex justify-end gap-3">
              <button
                onClick={() => setShowCreateWorkOrderModal(false)}
                className="px-4 py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-sm transition"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowCreateWorkOrderModal(false);
                  setNotification('Work order created successfully (mock).');
                }}
                className="px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl shadow-sm transition text-sm"
              >
                Create Work Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
