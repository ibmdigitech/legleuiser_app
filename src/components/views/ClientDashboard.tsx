import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { KpiCard } from '../common/KpiCard';
import {
  ClipboardList,
  CheckCircle2,
  FileBadge,
  AlertCircle,
  Search,
  Download,
  Eye,
  Share2
} from 'lucide-react';

export const ClientDashboard: React.FC = () => {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  
  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const certificates = [
    { id: 'CERT-2026-089', equipment: 'Tower Crane TC-204', date: 'Oct 12, 2026', status: 'Valid' },
    { id: 'CERT-2026-088', equipment: 'Roller Coaster R-01', date: 'Sep 24, 2026', status: 'Valid' },
    { id: 'CERT-2026-087', equipment: 'Scaffolding S-99', date: 'Aug 05, 2026', status: 'Expiring Soon' },
  ];

  return (
    <div className="space-y-8 animate-fade-in-up">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-leg-navy tracking-tight">{greeting()}, {user?.name || 'Client'}</h1>
          <p className="text-leg-slate-500 mt-2 max-w-2xl text-sm leading-relaxed">
            Welcome to your client portal. Access your inspection reports and manage your certificates.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard title="Active Inspections" value="3" icon={ClipboardList} />
        <KpiCard title="Completed" value="124" icon={CheckCircle2} />
        <KpiCard title="Certificates" value="118" icon={FileBadge} />
        <KpiCard title="Expiring Soon" value="2" icon={AlertCircle} trend={1} trendLabel="action needed" />
      </div>

      {/* Certificate Center */}
      <div className="card glass-panel overflow-hidden border-leg-teal/20">
        
        <div className="bg-leg-navy p-6 md:p-8 text-white relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-leg-teal/20 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
          
          <div className="relative z-10 max-w-3xl">
            <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
              <FileBadge className="w-6 h-6 text-leg-teal" /> Certificate Center
            </h2>
            <p className="text-leg-slate-300 text-sm mb-6">
              Search, verify, and download your compliance certificates instantly.
            </p>
            
            <div className="relative max-w-xl">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="w-5 h-5 text-leg-slate-400" />
              </div>
              <input
                type="text"
                placeholder="Search by certificate number or equipment..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-leg-teal focus:ring-1 focus:ring-leg-teal transition-all shadow-inner"
              />
            </div>
          </div>
        </div>

        <div className="p-0">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-leg-slate-50 border-b border-leg-slate-200">
              <tr>
                <th className="px-6 py-4 font-semibold text-leg-slate-500 uppercase tracking-wider text-xs">Certificate No.</th>
                <th className="px-6 py-4 font-semibold text-leg-slate-500 uppercase tracking-wider text-xs">Equipment</th>
                <th className="px-6 py-4 font-semibold text-leg-slate-500 uppercase tracking-wider text-xs">Expiry Date</th>
                <th className="px-6 py-4 font-semibold text-leg-slate-500 uppercase tracking-wider text-xs">Status</th>
                <th className="px-6 py-4 font-semibold text-leg-slate-500 uppercase tracking-wider text-xs text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-leg-slate-100">
              {certificates.map((cert) => (
                <tr key={cert.id} className="hover:bg-leg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4 font-medium text-leg-navy">{cert.id}</td>
                  <td className="px-6 py-4 text-leg-slate-600">{cert.equipment}</td>
                  <td className="px-6 py-4 text-leg-slate-600">{cert.date}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                      cert.status === 'Valid' ? 'bg-leg-success/10 text-leg-success' : 'bg-leg-warning/10 text-leg-warning'
                    }`}>
                      {cert.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 text-leg-slate-400 hover:text-leg-teal hover:bg-leg-teal/10 rounded transition-colors" title="View">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 text-leg-slate-400 hover:text-leg-navy hover:bg-leg-slate-100 rounded transition-colors" title="Download PDF">
                        <Download className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 text-leg-slate-400 hover:text-leg-navy hover:bg-leg-slate-100 rounded transition-colors" title="Share">
                        <Share2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          <div className="p-4 border-t border-leg-slate-100 text-center">
            <button className="text-sm font-semibold text-leg-teal hover:text-leg-navy transition-colors">
              View All Certificates
            </button>
          </div>
        </div>
        
      </div>
    </div>
  );
};
