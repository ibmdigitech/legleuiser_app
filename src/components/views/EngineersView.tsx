import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { User, UserRole } from '../../types';
import {
  Search,
  Plus,
  Edit3,
  Trash2,
  Phone,
  Mail,
  MapPin,
  UserCog,
  Filter,
  MoreVertical,
  ShieldCheck,
  Wrench,
  ChevronDown,
  X,
} from 'lucide-react';

const mockEngineers: User[] = [
  {
    id: 'eng-1',
    email: 'alex.carter@leginspect.com',
    name: 'Alex Carter',
    role: 'engineer',
    companyId: 'comp-1',
    companyName: 'Universal Thrills Enterprise',
    assignedParkIds: ['park-1', 'park-2'],
    specialization: 'Mechanical & Hydraulic Systems',
    certifications: ['ASTM F24 Level 3', 'NDT Inspector', 'Hydraulic Specialist'],
    phone: '+1 (555) 123-4567',
    status: 'active',
    lastLogin: '2026-08-08T06:30:00Z',
    createdAt: '2024-01-15T00:00:00Z',
  },
  {
    id: 'eng-2',
    email: 'sarah.jenkins@leginspect.com',
    name: 'Sarah Jenkins',
    role: 'engineer',
    companyId: 'comp-1',
    companyName: 'Universal Thrills Enterprise',
    assignedParkIds: ['park-1'],
    specialization: 'Electrical & PLC Controls',
    certifications: ['ASTM F24 Level 2', 'PLC Certified', 'Electrical Safety'],
    phone: '+1 (555) 234-5678',
    status: 'active',
    lastLogin: '2026-08-07T14:20:00Z',
    createdAt: '2024-02-01T00:00:00Z',
  },
  {
    id: 'eng-3',
    email: 'marcus.vance@universalthrills.com',
    name: 'Marcus Vance',
    role: 'supervisor',
    companyId: 'comp-1',
    companyName: 'Universal Thrills Enterprise',
    assignedParkIds: ['park-1', 'park-2', 'park-3'],
    specialization: 'Structural Engineering',
    certifications: ['PE License', 'ASTM F24 Level 4', 'Structural Auditor'],
    phone: '+1 (555) 345-6789',
    status: 'active',
    lastLogin: '2026-08-08T07:00:00Z',
    createdAt: '2023-11-10T00:00:00Z',
  },
  {
    id: 'eng-4',
    email: 'emma.wilson@leginspect.com',
    name: 'Emma Wilson',
    role: 'engineer',
    companyId: 'comp-2',
    companyName: 'Galaxy FEC Group',
    assignedParkIds: ['park-3'],
    specialization: 'Ride Safety & Compliance',
    certifications: ['ASTM F24 Level 2', 'Risk Assessor'],
    phone: '+65 9123-4567',
    status: 'inactive',
    lastLogin: '2026-07-20T09:15:00Z',
    createdAt: '2025-03-05T00:00:00Z',
  },
  {
    id: 'eng-5',
    email: 'james.chen@leginspect.com',
    name: 'James Chen',
    role: 'engineer',
    companyId: 'comp-1',
    companyName: 'Universal Thrills Enterprise',
    assignedParkIds: ['park-2'],
    specialization: 'Water Ride Systems',
    certifications: ['ASTM F24 Level 3', 'Water Safety', 'Pump Systems'],
    phone: '+1 (555) 456-7890',
    status: 'active',
    lastLogin: '2026-08-06T16:45:00Z',
    createdAt: '2024-06-20T00:00:00Z',
  },
];

const roleColors: Record<UserRole, string> = {
  admin: 'bg-purple-50 text-purple-700 border-purple-200',
  supervisor: 'bg-blue-50 text-blue-700 border-blue-200',
  engineer: 'bg-teal-50 text-teal-700 border-teal-200',
  client: 'bg-amber-50 text-amber-700 border-amber-200',
};

const statusBadge = (status: string) => {
  switch (status) {
    case 'active':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    case 'inactive':
      return 'bg-slate-100 text-slate-600 border-slate-200';
    case 'suspended':
      return 'bg-red-50 text-red-700 border-red-200';
    default:
      return 'bg-slate-100 text-slate-600 border-slate-200';
  }
};

export const EngineersView: React.FC = () => {
  const { setNotification, companies, parks } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newEngineer, setNewEngineer] = useState({
    name: '', email: '', phone: '', specialization: '', role: 'engineer' as UserRole,
  });

  const getCompanyName = (companyId: string) => {
    const company = companies.find(c => c.id === companyId);
    return company?.name || 'Unknown';
  };

  const getParksCount = (parkIds: string[]) => parkIds.length;

  const filteredEngineers = mockEngineers.filter(eng => {
    const matchesSearch = eng.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      eng.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (eng.specialization || '').toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === 'all' || eng.role === roleFilter;
    const matchesStatus = statusFilter === 'all' || eng.status === statusFilter;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const handleAddEngineer = () => {
    setNotification(`Engineer "${newEngineer.name}" added successfully.`);
    setNewEngineer({ name: '', email: '', phone: '', specialization: '', role: 'engineer' });
    setShowAddForm(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Engineer Management</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Manage inspection engineers, specializations, and park assignments
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary-800 hover:bg-primary-700 text-white font-semibold rounded-xl shadow-sm transition text-sm"
        >
          <Plus className="w-4 h-4" />
          Add Engineer
        </button>
      </div>

      {showAddForm && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4 animate-fade-in-up">
          <h3 className="text-lg font-bold text-slate-900">Add New Engineer</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Full Name</label>
              <input
                type="text"
                value={newEngineer.name}
                onChange={e => setNewEngineer({ ...newEngineer, name: e.target.value })}
                placeholder="Enter full name"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Email</label>
              <input
                type="email"
                value={newEngineer.email}
                onChange={e => setNewEngineer({ ...newEngineer, email: e.target.value })}
                placeholder="email@company.com"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Phone</label>
              <input
                type="tel"
                value={newEngineer.phone}
                onChange={e => setNewEngineer({ ...newEngineer, phone: e.target.value })}
                placeholder="+1 (555) 000-0000"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Specialization</label>
              <input
                type="text"
                value={newEngineer.specialization}
                onChange={e => setNewEngineer({ ...newEngineer, specialization: e.target.value })}
                placeholder="e.g. Mechanical Systems"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800"
              />
            </div>
          </div>
          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={handleAddEngineer}
              className="px-4 py-2 bg-primary-800 hover:bg-primary-700 text-white font-semibold rounded-xl text-sm transition"
            >
              Save Engineer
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

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search engineers by name, email, or specialization..."
              className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800"
            />
          </div>
          <div className="relative">
            <Filter className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <select
              value={roleFilter}
              onChange={e => setRoleFilter(e.target.value)}
              className="pl-9 pr-8 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800 appearance-none bg-white"
            >
              <option value="all">All Roles</option>
              <option value="engineer">Engineer</option>
              <option value="supervisor">Supervisor</option>
              <option value="admin">Admin</option>
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
          <div className="relative">
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="pl-3 pr-8 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800 appearance-none bg-white"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="suspended">Suspended</option>
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filteredEngineers.map(engineer => (
          <div
            key={engineer.id}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition overflow-hidden group"
          >
            <div className="p-5 space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-800/10 flex items-center justify-center">
                    <UserCog className="w-5 h-5 text-primary-800" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 group-hover:text-primary-800 transition">
                      {engineer.name}
                    </h3>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-lg text-[11px] font-semibold border ${roleColors[engineer.role]}`}>
                      {engineer.role}
                    </span>
                  </div>
                </div>
                <div className="relative">
                  <button className="p-1.5 hover:bg-slate-100 rounded-lg transition">
                    <MoreVertical className="w-4 h-4 text-slate-400" />
                  </button>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center gap-2 text-slate-600">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  {engineer.email}
                </div>
                {engineer.phone && (
                  <div className="flex items-center gap-2 text-slate-600">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    {engineer.phone}
                  </div>
                )}
                {engineer.specialization && (
                  <div className="flex items-center gap-2 text-slate-600">
                    <Wrench className="w-3.5 h-3.5 text-slate-400" />
                    {engineer.specialization}
                  </div>
                )}
                <div className="flex items-center gap-2 text-slate-600">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  {getCompanyName(engineer.companyId)}
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(engineer.certifications || []).slice(0, 2).map((cert, idx) => (
                  <span key={idx} className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-50 border border-slate-200 text-[10px] font-semibold text-slate-600">
                    <ShieldCheck className="w-3 h-3 text-teal-500" />
                    {cert}
                  </span>
                ))}
                {(engineer.certifications || []).length > 2 && (
                  <span className="px-2 py-1 rounded-lg bg-slate-50 border border-slate-200 text-[10px] font-semibold text-slate-500">
                    +{(engineer.certifications || []).length - 2} more
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {getParksCount(engineer.assignedParkIds)} Parks
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold border ${statusBadge(engineer.status)}`}>
                    {engineer.status}
                  </span>
                  <button
                    className="p-2 hover:bg-slate-100 rounded-lg transition"
                    title="Edit Engineer"
                  >
                    <Edit3 className="w-4 h-4 text-slate-400 hover:text-primary-800" />
                  </button>
                  <button
                    onClick={() => setNotification(`Engineer "${engineer.name}" removed.`)}
                    className="p-2 hover:bg-red-50 rounded-lg transition"
                    title="Remove Engineer"
                  >
                    <Trash2 className="w-4 h-4 text-slate-400 hover:text-red-600" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredEngineers.length === 0 && (
        <div className="text-center py-12">
          <UserCog className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500 font-medium">No engineers found matching your criteria</p>
        </div>
      )}
    </div>
  );
};
