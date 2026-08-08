import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Search,
  Plus,
  QrCode,
} from 'lucide-react';

export const RidesView: React.FC = () => {
  const { rides, setNotification } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showAddForm, setShowAddForm] = useState(false);

  const categories = ['Coaster', 'Water Slide', 'Drop Tower', 'Ferris Wheel', 'Flat Ride', 'Kiddie Ride'];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'OPERATIONAL':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'MAINTENANCE_REQUIRED':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'OUT_OF_SERVICE':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'INSPECTED_TODAY':
        return 'bg-teal-50 text-teal-700 border-teal-200';
      default:
        return 'bg-slate-100 text-slate-600 border-slate-200';
    }
  };

  const getRiskBadge = (risk: string) => {
    switch (risk) {
      case 'CRITICAL':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'HIGH':
        return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'MEDIUM':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'LOW':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'PASS':
        return 'bg-teal-50 text-teal-700 border-teal-200';
      default:
        return 'bg-slate-100 text-slate-600 border-slate-200';
    }
  };

  const filteredRides = rides.filter(ride => {
    const matchesSearch = ride.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ride.assetNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ride.serialNumber.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || ride.category === categoryFilter;
    const matchesStatus = statusFilter === 'all' || ride.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const handleAddRide = () => {
    setNotification('New ride added successfully.');
    setShowAddForm(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Ride Inventory</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Manage rides, assets, and maintenance schedules
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary-800 hover:bg-primary-700 text-white font-semibold rounded-xl shadow-sm transition text-sm"
        >
          <Plus className="w-4 h-4" />
          Add Ride
        </button>
      </div>

      {/* Add Ride Form */}
      {showAddForm && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
          <h3 className="text-lg font-bold text-slate-900">Add New Ride</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="label">Ride Name</label>
              <input type="text" className="input" placeholder="Enter ride name" />
            </div>
            <div>
              <label className="label">Category</label>
              <select className="input">
                <option>Coaster</option>
                <option>Water Slide</option>
                <option>Drop Tower</option>
                <option>Ferris Wheel</option>
                <option>Flat Ride</option>
                <option>Kiddie Ride</option>
              </select>
            </div>
            <div>
              <label className="label">Manufacturer</label>
              <input type="text" className="input" placeholder="Manufacturer name" />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button onClick={() => setShowAddForm(false)} className="px-4 py-2 border border-slate-200 rounded-xl text-sm font-medium hover:bg-slate-50">
              Cancel
            </button>
            <button onClick={handleAddRide} className="px-4 py-2 bg-primary-800 text-white rounded-xl text-sm font-medium hover:bg-primary-700">
              Save Ride
            </button>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search rides..."
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary-800"
            />
          </div>
          <select
            value={categoryFilter}
            onChange={e => setCategoryFilter(e.target.value)}
            className="px-4 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary-800"
          >
            <option value="all">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="px-4 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary-800"
          >
            <option value="all">All Statuses</option>
            <option value="OPERATIONAL">Operational</option>
            <option value="MAINTENANCE_REQUIRED">Maintenance Required</option>
            <option value="OUT_OF_SERVICE">Out of Service</option>
            <option value="INSPECTED_TODAY">Inspected Today</option>
          </select>
        </div>
      </div>

      {/* Rides Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Ride</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Category</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Risk</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Last Inspection</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRides.map(ride => (
                <tr key={ride.id} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <div>
                      <p className="font-medium text-slate-900">{ride.name}</p>
                      <p className="text-xs text-slate-500">{ride.assetNumber}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-600">{ride.category}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-lg text-xs font-medium border ${getStatusBadge(ride.status)}`}>
                      {ride.status.replace(/_/g, ' ')}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-lg text-xs font-medium border ${getRiskBadge(ride.riskLevel)}`}>
                      {ride.riskLevel}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-600">
                    {ride.lastInspection ? new Date(ride.lastInspection).toLocaleDateString() : 'N/A'}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                      <QrCode className="w-4 h-4 text-slate-600" />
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
