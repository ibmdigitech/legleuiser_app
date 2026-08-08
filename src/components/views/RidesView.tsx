import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Ride } from '../../types';
import {
  Search,
  Plus,
  QrCode,
  ShieldCheck,
  Wrench,
  AlertTriangle,
  CheckCircle2,
  Clock,
  MoreVertical,
  ChevronDown,
  Filter,
  CalendarDays,
  Hash,
  Settings,
  Tag,
  FileText,
  FerrisWheel,
} from 'lucide-react';

export const RidesView: React.FC = () => {
  const { rides, setSelectedRide, setNotification } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [qrRide, setQrRide] = useState<Ride | null>(null);

  const categories = ['Coaster', 'Water Slide', 'Drop Tower', 'Ferris Wheel', 'Flat Ride', 'Kiddie Ride'];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'operational':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'maintenance_required':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'out_of_service':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'inspected_today':
        return 'bg-teal-50 text-teal-700 border-teal-200';
      default:
        return 'bg-slate-100 text-slate-600 border-slate-200';
    }
  };

  const getRiskBadge = (risk: string) => {
    switch (risk) {
      case 'critical':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'high':
        return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'medium':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'low':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'pass':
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

  const handleGenerateQR = (ride: Ride) => {
    setQrRide(ride);
  };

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
            Manage ride assets, QR codes, and inspection schedules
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
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4 animate-fade-in-up">
          <h3 className="text-lg font-bold text-slate-900">Add New Ride</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Ride Name</label>
              <input
                type="text"
                placeholder="e.g. HyperCoaster 3000"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Asset ID</label>
              <input
                type="text"
                placeholder="e.g. LEG-RIDE-101"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Category</label>
              <select className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800">
                {categories.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Manufacturer</label>
              <input
                type="text"
                placeholder="e.g. Intamin AG"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800"
              />
            </div>
          </div>
          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={handleAddRide}
              className="px-4 py-2 bg-primary-800 hover:bg-primary-700 text-white font-semibold rounded-xl text-sm transition"
            >
              Save Ride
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
              placeholder="Search by name, asset ID, or serial number..."
              className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800"
            />
          </div>
          <div className="relative">
            <Filter className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <select
              value={categoryFilter}
              onChange={e => setCategoryFilter(e.target.value)}
              className="pl-9 pr-8 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800 appearance-none bg-white"
            >
              <option value="all">All Categories</option>
              {categories.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
          <div className="relative">
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="pl-4 pr-8 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800 appearance-none bg-white"
            >
              <option value="all">All Status</option>
              <option value="operational">Operational</option>
              <option value="maintenance_required">Maintenance Required</option>
              <option value="out_of_service">Out of Service</option>
              <option value="inspected_today">Inspected Today</option>
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Rides Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Ride</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Asset ID</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">QR Code</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Manufacturer</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Serial Number</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Risk Level</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Last Inspection</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Next Inspection</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRides.map(ride => (
                <tr key={ride.id} className="hover:bg-slate-50 transition">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                        {ride.images?.[0] ? (
                          <img src={ride.images[0]} alt={ride.name} className="w-full h-full object-cover" />
                        ) : (
                          <FerrisWheel className="w-4 h-4 text-slate-400 m-auto mt-2" />
                        )}
                      </div>
                      <span className="font-semibold text-slate-900">{ride.name}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="font-mono text-xs text-slate-600 bg-slate-50 px-2 py-1 rounded border border-slate-200">
                      {ride.assetNumber}
                    </span>
                  </td>
                  <td className="p-4">
                    <button
                      onClick={() => handleGenerateQR(ride)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-800 hover:text-primary-700 transition"
                    >
                      <QrCode className="w-3.5 h-3.5" />
                      {ride.qrCodeId}
                    </button>
                  </td>
                  <td className="p-4 text-slate-600">{ride.manufacturer}</td>
                  <td className="p-4">
                    <span className="font-mono text-xs text-slate-600">{ride.serialNumber}</span>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold border ${getStatusBadge(ride.status)}`}>
                      {ride.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold border ${getRiskBadge(ride.riskLevel)}`}>
                      {ride.riskLevel}
                    </span>
                  </td>
                  <td className="p-4 text-slate-600 text-xs">{ride.lastInspection}</td>
                  <td className="p-4 text-slate-600 text-xs">{ride.nextInspection}</td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleGenerateQR(ride)}
                        className="p-2 hover:bg-slate-100 rounded-lg transition"
                        title="Generate QR Code"
                      >
                        <QrCode className="w-4 h-4 text-slate-400 hover:text-primary-800" />
                      </button>
                      <button
                        onClick={() => {
                          setSelectedRide(ride);
                        }}
                        className="p-2 hover:bg-slate-100 rounded-lg transition"
                        title="View Profile"
                      >
                        <ShieldCheck className="w-4 h-4 text-slate-400 hover:text-primary-800" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* QR Code Modal */}
      {qrRide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl p-6 max-w-sm w-full space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">QR Code Badge</h3>
              <button
                onClick={() => setQrRide(null)}
                className="p-1.5 hover:bg-slate-100 rounded-lg transition"
              >
                <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="w-48 h-48 bg-slate-50 rounded-xl border-2 border-dashed border-slate-200 flex items-center justify-center">
                <div className="text-center space-y-2">
                  <QrCode className="w-16 h-16 text-slate-300 mx-auto" />
                  <p className="text-xs text-slate-400 font-mono">{qrRide.qrCodeId}</p>
                </div>
              </div>
              <div className="text-center">
                <p className="font-bold text-slate-900">{qrRide.name}</p>
                <p className="text-xs text-slate-500">{qrRide.assetNumber}</p>
              </div>
            </div>
            <div className="flex gap-2 pt-2">
              <button className="flex-1 px-4 py-2 bg-primary-800 hover:bg-primary-700 text-white font-semibold rounded-xl text-sm transition">
                Download Badge
              </button>
              <button className="flex-1 px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold rounded-xl text-sm transition">
                Print
              </button>
            </div>
          </div>
        </div>
      )}

      {filteredRides.length === 0 && (
        <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 shadow-sm">
          <FerrisWheel className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500 font-medium">No rides found matching your criteria</p>
        </div>
      )}
    </div>
  );
};
