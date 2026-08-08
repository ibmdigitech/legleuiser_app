import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { Finding, RiskLevel } from '../../types';
import {
  Search,
  Plus,
  Eye,
  Filter,
  Calendar,
  MapPin,
  ChevronDown,
  Clock,
  AlertTriangle,
  ClipboardList,
  Sparkles,
  Camera,
} from 'lucide-react';

export const FindingsView: React.FC = () => {
  const { findings, parks, rides, setNotification, setAiModalPhoto } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [severityFilter, setSeverityFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [parkFilter, setParkFilter] = useState<string>('all');
  const [rideFilter, setRideFilter] = useState<string>('all');
  const [expandedFindingId, setExpandedFindingId] = useState<string | null>(null);
  const [cameraFindingId, setCameraFindingId] = useState<string | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const getSeverityBadge = (severity: RiskLevel) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'high':
        return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'medium':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'low':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      default:
        return 'bg-slate-100 text-slate-600 border-slate-200';
    }
  };

  const getFindingStatusBadge = (status: string) => {
    switch (status) {
      case 'open':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'in_progress':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'resolved':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'verified':
        return 'bg-teal-50 text-teal-700 border-teal-200';
      case 'closed':
        return 'bg-slate-100 text-slate-600 border-slate-200';
      default:
        return 'bg-slate-100 text-slate-600 border-slate-200';
    }
  };

  const getStatusLabel = (status: string) => {
    return status
      .replace(/_/g, ' ')
      .replace(/\b\w/g, l => l.toUpperCase());
  };

  const filteredFindings = useMemo(() => {
    return findings.filter(finding => {
      const matchesSearch =
        finding.findingNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        finding.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        finding.rideName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSeverity = severityFilter === 'all' || finding.severity === severityFilter;
      const matchesStatus = statusFilter === 'all' || finding.status === statusFilter;
      const matchesPark = parkFilter === 'all' || finding.parkId === parkFilter;
      const matchesRide = rideFilter === 'all' || finding.rideId === rideFilter;
      return matchesSearch && matchesSeverity && matchesStatus && matchesPark && matchesRide;
    });
  }, [findings, searchQuery, severityFilter, statusFilter, parkFilter, rideFilter]);

  const handleViewDetails = (finding: Finding) => {
    setExpandedFindingId(expandedFindingId === finding.id ? null : finding.id);
  };

  const handleAddFinding = () => {
    setNotification('New finding creation coming soon.');
  };

  const handleAiAnalyze = (finding: Finding) => {
    if (!finding.photoUrl) {
      setNotification('No photo available for AI analysis.');
      return;
    }
    setAiModalPhoto({ url: finding.photoUrl, rideName: finding.rideName });
  };

  const handleOpenCamera = (findingId: string) => {
    setCameraFindingId(findingId);
    setTimeout(() => fileInputRef.current?.click(), 0);
  };

  const handleCameraCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.value;
    if (!file || !cameraFindingId) return;

    const finding = findings.find(f => f.id === cameraFindingId);
    if (finding) {
      const reader = new FileReader();
      reader.onload = () => {
        setAiModalPhoto({ url: reader.result as string, rideName: finding.rideName });
      };
      reader.readAsDataURL(e.target.files?.[0] as Blob);
    }

    setCameraFindingId(null);
    e.target.value = '';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={handleCameraCapture}
      />
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Findings</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Track and manage inspection findings and corrective actions
          </p>
        </div>
        <button
          onClick={handleAddFinding}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary-800 hover:bg-primary-700 text-white font-semibold rounded-xl shadow-sm transition text-sm"
        >
          <Plus className="w-4 h-4" />
          Add Finding
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4">
        <div className="flex items-center gap-2 mb-3">
          <Filter className="w-4 h-4 text-slate-400" />
          <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">Filters</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search findings..."
              className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800"
            />
          </div>
          <div className="relative">
            <AlertTriangle className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <select
              value={severityFilter}
              onChange={e => setSeverityFilter(e.target.value)}
              className="w-full pl-9 pr-8 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800 appearance-none bg-white"
            >
              <option value="all">All Severities</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
          <div className="relative">
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="w-full pl-3 pr-8 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800 appearance-none bg-white"
            >
              <option value="all">All Statuses</option>
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="resolved">Resolved</option>
              <option value="verified">Verified</option>
              <option value="closed">Closed</option>
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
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
        </div>
      </div>

      {/* Findings Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Finding #</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Ride</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Park</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Category</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Severity</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Due Date</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredFindings.map(finding => (
                <React.Fragment key={finding.id}>
                  <tr className="hover:bg-slate-50 transition">
                    <td className="p-4">
                      <span className="font-mono text-xs font-bold text-primary-800">{finding.findingNumber}</span>
                    </td>
                    <td className="p-4 text-slate-700 font-medium">{finding.rideName}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        <span className="text-slate-600">{finding.parkName}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="text-slate-700">{finding.category}</span>
                    </td>
                    <td className="p-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold border ${getSeverityBadge(finding.severity)}`}>
                        {finding.severity}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold border ${getFindingStatusBadge(finding.status)}`}>
                        {getStatusLabel(finding.status)}
                      </span>
                    </td>
                    <td className="p-4 text-slate-600 text-xs">{finding.dueDate}</td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleViewDetails(finding)}
                          className="p-2 hover:bg-slate-100 rounded-lg transition"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4 text-slate-400 hover:text-primary-800" />
                        </button>
                        {finding.photoUrl ? (
                          <button
                            onClick={() => handleAiAnalyze(finding)}
                            className="p-2 hover:bg-amber-50 rounded-lg transition"
                            title="AI Analyze Photo"
                          >
                            <Sparkles className="w-4 h-4 text-amber-500 hover:text-amber-600" />
                          </button>
                        ) : (
                          <button
                            onClick={() => handleOpenCamera(finding.id)}
                            className="p-2 hover:bg-teal-50 rounded-lg transition"
                            title="Take Photo for AI Analysis"
                          >
                            <Camera className="w-4 h-4 text-teal-600 hover:text-teal-700" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                  {expandedFindingId === finding.id && (
                    <tr>
                      <td colSpan={8} className="p-0">
                        <div className="bg-slate-50 border-b border-slate-200 p-4">
                          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
                            <div className="flex items-start justify-between">
                              <div>
                                <span className="font-mono text-xs font-bold text-primary-800">{finding.findingNumber}</span>
                                <h3 className="text-base font-extrabold text-slate-900 mt-1">{finding.rideName} - {finding.category}</h3>
                                <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                                  <MapPin className="w-3 h-3" /> {finding.parkName}
                                </p>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold border ${getSeverityBadge(finding.severity)}`}>
                                  {finding.severity}
                                </span>
                                <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold border ${getFindingStatusBadge(finding.status)}`}>
                                  {getStatusLabel(finding.status)}
                                </span>
                              </div>
                            </div>
                            <div className="space-y-3">
                              <div>
                                <h4 className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">Description</h4>
                                <p className="text-sm text-slate-700">{finding.description}</p>
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                  <h4 className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">Recommended Action</h4>
                                  <p className="text-sm text-slate-700">{finding.recommendation}</p>
                                </div>
                                <div>
                                  <h4 className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">Corrective Action</h4>
                                  <p className="text-sm text-slate-700">{finding.correctiveAction}</p>
                                </div>
                              </div>
                              {finding.photoUrl ? (
                                <div>
                                  <h4 className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">Photo</h4>
                                  <div className="w-full h-40 rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                                    <img src={finding.photoUrl} alt={finding.findingNumber} className="w-full h-full object-cover" />
                                  </div>
                                  <button
                                    onClick={() => handleAiAnalyze(finding)}
                                    className="mt-2 inline-flex items-center gap-2 px-3 py-2 bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200 rounded-lg text-xs font-semibold transition"
                                  >
                                    <Sparkles className="w-3.5 h-3.5" />
                                    AI Analyze Photo
                                  </button>
                                </div>
                              ) : (
                                <div>
                                  <h4 className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">Photo</h4>
                                  <button
                                    onClick={() => handleOpenCamera(finding.id)}
                                    className="inline-flex items-center gap-2 px-3 py-2 bg-teal-50 hover:bg-teal-100 text-teal-700 border border-teal-200 rounded-lg text-xs font-semibold transition"
                                  >
                                    <Camera className="w-3.5 h-3.5" />
                                    Take Photo for AI Analysis
                                  </button>
                                </div>
                              )}
                              <div className="flex items-center gap-6 text-xs text-slate-500">
                                <span className="flex items-center gap-1">
                                  <Calendar className="w-3.5 h-3.5" />
                                  Due: {finding.dueDate}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Clock className="w-3.5 h-3.5" />
                                  Created: {finding.createdAt}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
        {filteredFindings.length === 0 && (
          <div className="text-center py-12">
            <ClipboardList className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500 font-medium">No findings found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};
