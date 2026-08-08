import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Report } from '../../types';
import {
  Search,
  Plus,
  Download,
  FileText,
  FileSpreadsheet,
  FileType,
  Filter,
  MoreVertical,
  ChevronDown,
  Calendar,
  User,
  Building2,
  MapPin,
  X,
} from 'lucide-react';

const mockReports: Report[] = [
  {
    id: 'rep-1',
    reportNumber: 'REP-2026-0806-01',
    companyId: 'comp-1',
    companyName: 'Universal Thrills Enterprise',
    parkId: 'park-1',
    parkName: 'Alton Kingdom Theme Park',
    rideId: 'ride-102',
    rideName: 'Sky Titan Drop Tower',
    inspectionId: 'insp-001',
    type: 'inspection',
    format: 'pdf',
    generatedById: 'eng-1',
    generatedByName: 'Alex Carter',
    generatedAt: '2026-08-06T10:30:00Z',
    url: '#',
    filters: {},
  },
  {
    id: 'rep-2',
    reportNumber: 'REP-2026-0805-02',
    companyId: 'comp-1',
    companyName: 'Universal Thrills Enterprise',
    parkId: 'park-1',
    parkName: 'Alton Kingdom Theme Park',
    rideId: 'ride-101',
    rideName: 'HyperCoaster 3000',
    inspectionId: 'insp-002',
    type: 'finding',
    format: 'pdf',
    generatedById: 'eng-1',
    generatedByName: 'Alex Carter',
    generatedAt: '2026-08-05T14:15:00Z',
    url: '#',
    filters: {},
  },
  {
    id: 'rep-3',
    reportNumber: 'REP-2026-0801-03',
    companyId: 'comp-1',
    companyName: 'Universal Thrills Enterprise',
    parkId: 'park-1',
    parkName: 'Alton Kingdom Theme Park',
    rideId: 'ride-103',
    rideName: 'Ferris Wheel Supreme',
    inspectionId: 'insp-003',
    type: 'maintenance',
    format: 'excel',
    generatedById: 'eng-2',
    generatedByName: 'Sarah Jenkins',
    generatedAt: '2026-08-01T09:00:00Z',
    url: '#',
    filters: {},
  },
  {
    id: 'rep-4',
    reportNumber: 'REP-2026-0728-04',
    companyId: 'comp-1',
    companyName: 'Universal Thrills Enterprise',
    parkId: 'park-1',
    parkName: 'Alton Kingdom Theme Park',
    rideId: 'ride-102',
    rideName: 'Sky Titan Drop Tower',
    inspectionId: 'insp-004',
    type: 'certificate',
    format: 'pdf',
    generatedById: 'eng-1',
    generatedByName: 'Alex Carter',
    generatedAt: '2026-07-28T11:45:00Z',
    url: '#',
    filters: {},
  },
  {
    id: 'rep-5',
    reportNumber: 'REP-2026-0731-05',
    companyId: 'comp-1',
    companyName: 'Universal Thrills Enterprise',
    parkId: 'park-2',
    parkName: 'Aqua Loop Water Park',
    rideId: 'ride-201',
    rideName: 'Tsunami Blaster',
    inspectionId: 'insp-005',
    type: 'monthly_summary',
    format: 'csv',
    generatedById: 'eng-3',
    generatedByName: 'Marcus Vance',
    generatedAt: '2026-07-31T08:20:00Z',
    url: '#',
    filters: {},
  },
  {
    id: 'rep-6',
    reportNumber: 'REP-2026-0730-06',
    companyId: 'comp-2',
    companyName: 'Galaxy FEC Group',
    parkId: 'park-3',
    parkName: 'Galaxy Indoor Mall Rides',
    rideId: 'ride-301',
    rideName: 'Cyber Coaster Express',
    inspectionId: 'insp-006',
    type: 'client_summary',
    format: 'pdf',
    generatedById: 'eng-4',
    generatedByName: 'Emma Wilson',
    generatedAt: '2026-07-30T16:00:00Z',
    url: '#',
    filters: {},
  },
];

const typeBadge = (type: string) => {
  switch (type) {
    case 'inspection':
      return 'bg-teal-50 text-teal-700 border-teal-200';
    case 'finding':
      return 'bg-rose-50 text-rose-700 border-rose-200';
    case 'maintenance':
      return 'bg-amber-50 text-amber-700 border-amber-200';
    case 'certificate':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    case 'monthly_summary':
      return 'bg-blue-50 text-blue-700 border-blue-200';
    case 'client_summary':
      return 'bg-purple-50 text-purple-700 border-purple-200';
    default:
      return 'bg-slate-100 text-slate-600 border-slate-200';
  }
};

const formatIcon = (format: string) => {
  switch (format) {
    case 'pdf':
      return FileType;
    case 'excel':
      return FileSpreadsheet;
    case 'csv':
      return FileText;
    default:
      return FileText;
  }
};

export const ReportsView: React.FC = () => {
  const { setNotification, companies, parks } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [showGenerateForm, setShowGenerateForm] = useState(false);
  const [exportFormat, setExportFormat] = useState<'pdf' | 'excel' | 'csv'>('pdf');

  const [newReport, setNewReport] = useState({
    type: 'inspection' as Report['type'],
    parkId: '',
    rideId: '',
  });

  const filteredReports = mockReports.filter(report => {
    const matchesSearch = report.reportNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.rideName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.generatedByName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === 'all' || report.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const handleGenerateReport = () => {
    setNotification(`Report generated successfully as ${exportFormat.toUpperCase()}.`);
    setNewReport({ type: 'inspection', parkId: '', rideId: '' });
    setShowGenerateForm(false);
  };

  const handleDownload = (report: Report) => {
    setNotification(`Downloading ${report.reportNumber} (${report.format.toUpperCase()})...`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Reports Management</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Generate, manage, and export inspection and compliance reports
          </p>
        </div>
        <button
          onClick={() => setShowGenerateForm(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary-800 hover:bg-primary-700 text-white font-semibold rounded-xl shadow-sm transition text-sm"
        >
          <Plus className="w-4 h-4" />
          Generate Report
        </button>
      </div>

      {showGenerateForm && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4 animate-fade-in-up">
          <h3 className="text-lg font-bold text-slate-900">Generate New Report</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Report Type</label>
              <select
                value={newReport.type}
                onChange={e => setNewReport({ ...newReport, type: e.target.value as Report['type'] })}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800"
              >
                <option value="inspection">Inspection Report</option>
                <option value="finding">Finding Report</option>
                <option value="maintenance">Maintenance Report</option>
                <option value="certificate">Certificate</option>
                <option value="monthly_summary">Monthly Summary</option>
                <option value="client_summary">Client Summary</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Park</label>
              <select
                value={newReport.parkId}
                onChange={e => setNewReport({ ...newReport, parkId: e.target.value })}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800"
              >
                <option value="">Select park</option>
                {parks.map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Export Format</label>
              <select
                value={exportFormat}
                onChange={e => setExportFormat(e.target.value as 'pdf' | 'excel' | 'csv')}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800"
              >
                <option value="pdf">PDF</option>
                <option value="excel">Excel</option>
                <option value="csv">CSV</option>
              </select>
            </div>
          </div>
          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={handleGenerateReport}
              className="px-4 py-2 bg-primary-800 hover:bg-primary-700 text-white font-semibold rounded-xl text-sm transition"
            >
              Generate Report
            </button>
            <button
              onClick={() => setShowGenerateForm(false)}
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
              placeholder="Search reports by number, ride, or engineer..."
              className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800"
            />
          </div>
          <div className="relative">
            <Filter className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <select
              value={typeFilter}
              onChange={e => setTypeFilter(e.target.value)}
              className="pl-9 pr-8 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800 appearance-none bg-white"
            >
              <option value="all">All Types</option>
              <option value="inspection">Inspection</option>
              <option value="finding">Finding</option>
              <option value="maintenance">Maintenance</option>
              <option value="certificate">Certificate</option>
              <option value="monthly_summary">Monthly Summary</option>
              <option value="client_summary">Client Summary</option>
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-semibold">
              <tr>
                <th className="p-4">Report Number</th>
                <th className="p-4">Type</th>
                <th className="p-4">Park</th>
                <th className="p-4">Ride</th>
                <th className="p-4">Generated Date</th>
                <th className="p-4">Generated By</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredReports.map(report => {
                const FormatIcon = formatIcon(report.format);
                return (
                  <tr key={report.id} className="hover:bg-slate-50/60 transition">
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-primary-800" />
                        <span className="font-mono font-bold text-slate-900">{report.reportNumber}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${typeBadge(report.type)}`}>
                        {report.type.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="p-4 text-slate-600">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        {report.parkName}
                      </div>
                    </td>
                    <td className="p-4 font-semibold text-slate-900">{report.rideName}</td>
                    <td className="p-4 text-slate-500">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        {new Date(report.generatedAt).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="p-4 text-slate-600">
                      <div className="flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-slate-400" />
                        {report.generatedByName}
                      </div>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => handleDownload(report)}
                          className="inline-flex items-center gap-1.5 px-3 py-2 bg-primary-800 hover:bg-primary-700 text-white font-semibold rounded-lg text-xs transition"
                          title={`Download ${report.format.toUpperCase()}`}
                        >
                          <Download className="w-3.5 h-3.5" />
                          {report.format.toUpperCase()}
                        </button>
                        <button
                          className="p-2 hover:bg-slate-100 rounded-lg transition"
                          title="More options"
                        >
                          <MoreVertical className="w-4 h-4 text-slate-400" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filteredReports.length === 0 && (
          <div className="text-center py-12">
            <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500 font-medium">No reports found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};
