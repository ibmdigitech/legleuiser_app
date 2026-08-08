import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AmusementPark } from '../../types';
import {
  Search,
  Plus,
  Edit3,
  Trash2,
  MapPin,
  Building2,
  FerrisWheel,
  ClipboardList,
  AlertTriangle,
  MoreVertical,
  ChevronDown,
  Filter,
} from 'lucide-react';

export const ParksView: React.FC = () => {
  const { parks, companies, setSelectedPark, setActiveView, setNotification } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newPark, setNewPark] = useState({ name: '', location: '', companyId: '' });

  const getCompanyName = (companyId: string) => {
    const company = companies.find(c => c.id === companyId);
    return company?.name || 'Unknown';
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'inactive':
        return 'bg-slate-100 text-slate-600 border-slate-200';
      case 'maintenance':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      default:
        return 'bg-slate-100 text-slate-600 border-slate-200';
    }
  };

  const filteredParks = parks.filter(park => {
    const matchesSearch = park.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      park.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || park.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleAddPark = () => {
    setNotification(`Park "${newPark.name}" added successfully.`);
    setNewPark({ name: '', location: '', companyId: '' });
    setShowAddForm(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Park Management</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Manage amusement parks, locations, and operational status
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary-800 hover:bg-primary-700 text-white font-semibold rounded-xl shadow-sm transition text-sm"
        >
          <Plus className="w-4 h-4" />
          Add Park
        </button>
      </div>

      {/* Add Park Form */}
      {showAddForm && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4 animate-fade-in-up">
          <h3 className="text-lg font-bold text-slate-900">Add New Park</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Park Name</label>
              <input
                type="text"
                value={newPark.name}
                onChange={e => setNewPark({ ...newPark, name: e.target.value })}
                placeholder="Enter park name"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Location</label>
              <input
                type="text"
                value={newPark.location}
                onChange={e => setNewPark({ ...newPark, location: e.target.value })}
                placeholder="City, Country"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Company</label>
              <select
                value={newPark.companyId}
                onChange={e => setNewPark({ ...newPark, companyId: e.target.value })}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800"
              >
                <option value="">Select company</option>
                {companies.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={handleAddPark}
              className="px-4 py-2 bg-primary-800 hover:bg-primary-700 text-white font-semibold rounded-xl text-sm transition"
            >
              Save Park
            </button>
            <button
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold rounded-xl text-sm transition"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Search & Filter Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search parks by name or location..."
              className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800"
            />
          </div>
          <div className="relative">
            <Filter className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="pl-9 pr-8 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800 appearance-none bg-white"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="maintenance">Maintenance</option>
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Parks Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filteredParks.map(park => (
          <div
            key={park.id}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition overflow-hidden group"
          >
            <div className="p-5 space-y-4">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-800/10 flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-primary-800" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 group-hover:text-primary-800 transition">
                      {park.name}
                    </h3>
                    <div className="flex items-center gap-1 text-xs text-slate-500 mt-0.5">
                      <MapPin className="w-3 h-3" />
                      {park.location}
                    </div>
                  </div>
                </div>
                <div className="relative">
                  <button className="p-1.5 hover:bg-slate-100 rounded-lg transition">
                    <MoreVertical className="w-4 h-4 text-slate-400" />
                  </button>
                </div>
              </div>

              {/* Company */}
              <div className="flex items-center gap-2 text-xs">
                <span className="text-slate-500 font-medium">Company:</span>
                <span className="text-slate-700 font-semibold">{getCompanyName(park.companyId)}</span>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-slate-50 rounded-xl p-3 text-center">
                  <FerrisWheel className="w-4 h-4 text-secondary-500 mx-auto mb-1" />
                  <p className="text-lg font-bold text-slate-900">{park.totalRides}</p>
                  <p className="text-[10px] text-slate-500 uppercase font-semibold">Rides</p>
                </div>
                <div className="bg-slate-50 rounded-xl p-3 text-center">
                  <ClipboardList className="w-4 h-4 text-amber-500 mx-auto mb-1" />
                  <p className="text-lg font-bold text-slate-900">{park.pendingInspections}</p>
                  <p className="text-[10px] text-slate-500 uppercase font-semibold">Pending</p>
                </div>
                <div className="bg-slate-50 rounded-xl p-3 text-center">
                  <AlertTriangle className="w-4 h-4 text-red-500 mx-auto mb-1" />
                  <p className="text-lg font-bold text-slate-900">{park.criticalIssues}</p>
                  <p className="text-[10px] text-slate-500 uppercase font-semibold">Critical</p>
                </div>
              </div>

              {/* Status & Actions */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold border ${getStatusBadge(park.status || 'active')}`}>
                  {park.status || 'active'}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setSelectedPark(park);
                      setActiveView('parks');
                    }}
                    className="p-2 hover:bg-slate-100 rounded-lg transition"
                    title="Edit Park"
                  >
                    <Edit3 className="w-4 h-4 text-slate-400 hover:text-primary-800" />
                  </button>
                  <button
                    onClick={() => setNotification(`Park "${park.name}" deleted.`)}
                    className="p-2 hover:bg-red-50 rounded-lg transition"
                    title="Delete Park"
                  >
                    <Trash2 className="w-4 h-4 text-slate-400 hover:text-red-600" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredParks.length === 0 && (
        <div className="text-center py-12">
          <Building2 className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500 font-medium">No parks found matching your criteria</p>
        </div>
      )}
    </div>
  );
};
