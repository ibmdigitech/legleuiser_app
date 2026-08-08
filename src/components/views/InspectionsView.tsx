import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { Inspection, InspectionStatus } from '../../types';
import {
  Search,
  Plus,
  Eye,
  Play,
  Filter,
  Calendar,
  MapPin,
  User,
  MoreVertical,
  ChevronDown,
  CheckCircle2,
  XCircle,
  Clock,
  AlertTriangle,
  ClipboardList,
} from 'lucide-react';

export const InspectionsView: React.FC = () => {
  const { inspections, parks, rides, setSelectedInspection, setActiveView, setNotification } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [parkFilter, setParkFilter] = useState<string>('all');
  const [rideFilter, setRideFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [engineerFilter, setEngineerFilter] = useState<string>('all');
  const [dateFrom, setDateFrom] = useState<string>('');
  const [dateTo, setDateTo] = useState<string>('');

  const getStatusBadge = (status: InspectionStatus) => {
    switch (status) {
      case 'assigned':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'started':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'in_progress':
        return 'bg-teal-50 text-teal-700 border-teal-200';
      case 'submitted':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'review':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'approved':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'rejected':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'closed':
        return 'bg-slate-100 text-slate-600 border-slate-200';
      default:
        return 'bg-slate-100 text-slate-600 border-slate-200';
    }
  };

  const getOverallResultBadge = (result: string) => {
    switch (result) {
      case 'passed':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'passed_with_findings':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'failed':
        return 'bg-red-50 text-red-700 border-red-200';
      default:
        return 'bg-slate-100 text-slate-600 border-slate-200';
    }
  };

  const getOverallResultLabel = (result: string) => {
    switch (result) {
      case 'passed':
        return 'Passed';
      case 'passed_with_findings':
        return 'Passed w/ Findings';
      case 'failed':
        return 'Failed';
      default:
        return result;
    }
  };

  const getStatusLabel = (status: InspectionStatus) => {
    return status
      .replace(/_/g, ' ')
      .replace(/\b\w/g, l => l.toUpperCase());
  };

  const uniqueEngineers = useMemo(() => {
    const engineers = new Set(inspections.map(i => i.engineerName));
    return Array.from(engineers);
  }, [inspections]);

  const filteredInspections = useMemo(() => {
    return inspections.filter(inspection => {
      const matchesSearch =
        inspection.inspectionNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        inspection.parkName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        inspection.rideName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPark = parkFilter === 'all' || inspection.parkId === parkFilter;
      const matchesRide = rideFilter === 'all' || inspection.rideId === rideFilter;
      const matchesStatus = statusFilter === 'all' || inspection.status === statusFilter;
      const matchesEngineer = engineerFilter === 'all' || inspection.engineerName === engineerFilter;
      const matchesDateFrom = !dateFrom || inspection.scheduledDate >= dateFrom;
      const matchesDateTo = !dateTo || inspection.scheduledDate <= dateTo;
      return (
        matchesSearch &&
        matchesPark &&
        matchesRide &&
        matchesStatus &&
        matchesEngineer &&
        matchesDateFrom &&
        matchesDateTo
      );
    });
  }, [inspections, searchQuery, parkFilter, rideFilter, statusFilter, engineerFilter, dateFrom, dateTo]);

  const handleViewDetails = (inspection: Inspection) => {
    setSelectedInspection(inspection);
    setActiveView('inspections');
    setNotification(`Viewing inspection ${inspection.inspectionNumber}`);
  };

  const handleStartInspection = () => {
    setNotification('New inspection started. Select a ride to begin.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Inspections</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Manage and track ride safety inspections
          </p>
        </div>
        <button
          onClick={handleStartInspection}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary-800 hover:bg-primary-700 text-white font-semibold rounded-xl shadow-sm transition text-sm"
        >
          <Plus className="w-4 h-4" />
          Start New Inspection
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4">
        <div className="flex items-center gap-2 mb-3">
          <Filter className="w-4 h-4 text-slate-400" />
          <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">Filters</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search inspections..."
              className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800"
            />
          </div>
          <div className="relative">
            <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <select
              value={parkFilter}
              onChange={e => setParkFilter(e.target.value)}
              className="w-full pl-9 pr-8 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800 appearance-none bg-white"
            >
              <option value="all">All Parks</option>
              {parks.map(park => (
                <option key={park.id} value={park.id}>{park.name}</option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
          <div className="relative">
            <select
              value={rideFilter}
              onChange={e => setRideFilter(e.target.value)}
              className="w-full pl-3 pr-8 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800 appearance-none bg-white"
            >
              <option value="all">All Rides</option>
              {rides.map(ride => (
                <option key={ride.id} value={ride.id}>{ride.name}</option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
          <div className="relative">
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="w-full pl-3 pr-8 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800 appearance-none bg-white"
            >
              <option value="all">All Status</option>
              {(['assigned', 'started', 'in_progress', 'submitted', 'review', 'approved', 'rejected', 'closed'] as InspectionStatus[]).map(status => (
                <option key={status} value={status}>{getStatusLabel(status)}</option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-3">
          <div className="relative">
            <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <select
              value={engineerFilter}
              onChange={e => setEngineerFilter(e.target.value)}
              className="w-full pl-9 pr-8 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800 appearance-none bg-white"
            >
              <option value="all">All Engineers</option>
              {uniqueEngineers.map(eng => (
                <option key={eng} value={eng}>{eng}</option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
          <div className="relative">
            <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="date"
              value={dateFrom}
              onChange={e => setDateFrom(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800"
            />
          </div>
          <div className="relative">
            <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="date"
              value={dateTo}
              onChange={e => setDateTo(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800"
            />
          </div>
          <div className="flex items-center">
            <button
              onClick={() => {
                setSearchQuery('');
                setParkFilter('all');
                setRideFilter('all');
                setStatusFilter('all');
                setEngineerFilter('all');
                setDateFrom('');
                setDateTo('');
              }}
              className="px-4 py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold rounded-xl text-sm transition"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Inspections Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Inspection #</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Park</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Ride</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Engineer</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Date</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Overall Result</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredInspections.map(inspection => (
                <tr key={inspection.id} className="hover:bg-slate-50 transition">
                  <td className="p-4">
                    <span className="font-mono text-xs font-bold text-primary-800">{inspection.inspectionNumber}</span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span className="text-slate-700 font-medium">{inspection.parkName}</span>
                    </div>
                  </td>
                  <td className="p-4 text-slate-700 font-medium">{inspection.rideName}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-slate-400" />
                      <span className="text-slate-700">{inspection.engineerName}</span>
                    </div>
                  </td>
                  <td className="p-4 text-slate-600 text-xs">{inspection.scheduledDate}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold border ${getStatusBadge(inspection.status)}`}>
                      {getStatusLabel(inspection.status)}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold border ${getOverallResultBadge(inspection.overallStatus)}`}>
                      {getOverallResultLabel(inspection.overallStatus)}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleViewDetails(inspection)}
                        className="p-2 hover:bg-slate-100 rounded-lg transition"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4 text-slate-400 hover:text-primary-800" />
                      </button>
                      <button
                        onClick={() => setNotification(`Starting inspection for ${inspection.rideName}...`)}
                        className="p-2 hover:bg-slate-100 rounded-lg transition"
                        title="Start Inspection"
                      >
                        <Play className="w-4 h-4 text-slate-400 hover:text-secondary-500" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredInspections.length === 0 && (
          <div className="text-center py-12">
            <ClipboardList className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500 font-medium">No inspections found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};
