import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Company } from '../../types';
import {
  Search,
  Plus,
  Edit3,
  Trash2,
  Phone,
  Mail,
  MapPin,
  Building2,
  Filter,
  MoreVertical,
  ChevronDown,
  Users,
} from 'lucide-react';

const mockClients: Company[] = [
  {
    id: 'comp-1',
    name: 'Universal Thrills Enterprise',
    plan: 'enterprise',
    address: '123 Theme Park Blvd',
    city: 'Orlando',
    country: 'USA',
    contactPerson: 'David Miller',
    contactEmail: 'david.miller@universalthrills.com',
    contactPhone: '+1 (555) 111-2222',
    status: 'active',
    createdAt: '2023-01-15T00:00:00Z',
  },
  {
    id: 'comp-2',
    name: 'Galaxy FEC Group',
    plan: 'professional',
    address: '456 Fun Avenue',
    city: 'Singapore',
    country: 'Singapore',
    contactPerson: 'Rachel Tan',
    contactEmail: 'rachel.tan@galaxyfec.com',
    contactPhone: '+65 6789-1234',
    status: 'active',
    createdAt: '2023-06-20T00:00:00Z',
  },
  {
    id: 'comp-3',
    name: 'Aqua Adventures Ltd',
    plan: 'basic',
    address: '789 Water World Road',
    city: 'Dubai',
    country: 'UAE',
    contactPerson: 'Omar Hassan',
    contactEmail: 'omar@aquaadventures.ae',
    contactPhone: '+971 50 123 4567',
    status: 'active',
    createdAt: '2024-02-10T00:00:00Z',
  },
  {
    id: 'comp-4',
    name: 'Mountain Peak Parks',
    plan: 'professional',
    address: '321 Summit Way',
    city: 'Denver',
    country: 'USA',
    contactPerson: 'Lisa Johnson',
    contactEmail: 'lisa@mountainpeak.com',
    contactPhone: '+1 (555) 555-6666',
    status: 'inactive',
    createdAt: '2024-08-05T00:00:00Z',
  },
];

const planBadge = (plan: string) => {
  switch (plan) {
    case 'enterprise':
      return 'bg-primary-50 text-primary-700 border-primary-200';
    case 'professional':
      return 'bg-secondary-50 text-secondary-700 border-secondary-200';
    case 'basic':
      return 'bg-slate-100 text-slate-600 border-slate-200';
    default:
      return 'bg-slate-100 text-slate-600 border-slate-200';
  }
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

export const ClientsView: React.FC = () => {
  const { parks, setNotification } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [planFilter, setPlanFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newClient, setNewClient] = useState({
    name: '', contactPerson: '', email: '', phone: '', plan: 'basic' as Company['plan'],
  });

  const getParksCount = (companyId: string) => parks.filter(p => p.companyId === companyId).length;

  const filteredClients = mockClients.filter(client => {
    const matchesSearch = client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (client.contactPerson || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (client.contactEmail || '').toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPlan = planFilter === 'all' || client.plan === planFilter;
    const matchesStatus = statusFilter === 'all' || client.status === statusFilter;
    return matchesSearch && matchesPlan && matchesStatus;
  });

  const handleAddClient = () => {
    setNotification(`Client "${newClient.name}" added successfully.`);
    setNewClient({ name: '', contactPerson: '', email: '', phone: '', plan: 'basic' });
    setShowAddForm(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Client Management</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Manage client companies, contacts, and subscription plans
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary-800 hover:bg-primary-700 text-white font-semibold rounded-xl shadow-sm transition text-sm"
        >
          <Plus className="w-4 h-4" />
          Add Client
        </button>
      </div>

      {showAddForm && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4 animate-fade-in-up">
          <h3 className="text-lg font-bold text-slate-900">Add New Client</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Company Name</label>
              <input
                type="text"
                value={newClient.name}
                onChange={e => setNewClient({ ...newClient, name: e.target.value })}
                placeholder="Enter company name"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Contact Person</label>
              <input
                type="text"
                value={newClient.contactPerson}
                onChange={e => setNewClient({ ...newClient, contactPerson: e.target.value })}
                placeholder="Full name"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Email</label>
              <input
                type="email"
                value={newClient.email}
                onChange={e => setNewClient({ ...newClient, email: e.target.value })}
                placeholder="contact@company.com"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Phone</label>
              <input
                type="tel"
                value={newClient.phone}
                onChange={e => setNewClient({ ...newClient, phone: e.target.value })}
                placeholder="+1 (555) 000-0000"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800"
              />
            </div>
          </div>
          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={handleAddClient}
              className="px-4 py-2 bg-primary-800 hover:bg-primary-700 text-white font-semibold rounded-xl text-sm transition"
            >
              Save Client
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
              placeholder="Search clients by name, contact, or email..."
              className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800"
            />
          </div>
          <div className="relative">
            <Filter className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <select
              value={planFilter}
              onChange={e => setPlanFilter(e.target.value)}
              className="pl-9 pr-8 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800 appearance-none bg-white"
            >
              <option value="all">All Plans</option>
              <option value="basic">Basic</option>
              <option value="professional">Professional</option>
              <option value="enterprise">Enterprise</option>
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
        {filteredClients.map(client => (
          <div
            key={client.id}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition overflow-hidden group"
          >
            <div className="p-5 space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-800/10 flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-primary-800" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 group-hover:text-primary-800 transition">
                      {client.name}
                    </h3>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-lg text-[11px] font-semibold border ${planBadge(client.plan)}`}>
                      {client.plan}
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
                  <Users className="w-3.5 h-3.5 text-slate-400" />
                  {client.contactPerson || 'No contact assigned'}
                </div>
                {client.contactEmail && (
                  <div className="flex items-center gap-2 text-slate-600">
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    {client.contactEmail}
                  </div>
                )}
                {client.contactPhone && (
                  <div className="flex items-center gap-2 text-slate-600">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    {client.contactPhone}
                  </div>
                )}
                <div className="flex items-center gap-2 text-slate-600">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  {[client.city, client.country].filter(Boolean).join(', ') || 'No location'}
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <Building2 className="w-3 h-3" />
                    {getParksCount(client.id)} Parks
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold border ${statusBadge(client.status)}`}>
                    {client.status}
                  </span>
                  <button
                    className="p-2 hover:bg-slate-100 rounded-lg transition"
                    title="Edit Client"
                  >
                    <Edit3 className="w-4 h-4 text-slate-400 hover:text-primary-800" />
                  </button>
                  <button
                    onClick={() => setNotification(`Client "${client.name}" removed.`)}
                    className="p-2 hover:bg-red-50 rounded-lg transition"
                    title="Remove Client"
                  >
                    <Trash2 className="w-4 h-4 text-slate-400 hover:text-red-600" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredClients.length === 0 && (
        <div className="text-center py-12">
          <Building2 className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500 font-medium">No clients found matching your criteria</p>
        </div>
      )}
    </div>
  );
};
