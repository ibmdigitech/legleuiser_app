import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Ride, Finding, WorkOrder, MaintenanceRecord, Certificate, Inspection, Document } from '../../types';
import {
  ShieldCheck,
  QrCode,
  FileText,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Wrench,
  Image as ImageIcon,
  Download,
  CalendarDays,
  Activity,
  TrendingUp,
  FileCheck,
  History,
  ClipboardList,
  Settings,
  ChevronRight,
  Printer,
  Share2,
  ArrowLeft,
} from 'lucide-react';

const MOCK_INSPECTIONS: Inspection[] = [
  {
    id: 'ins-1',
    inspectionNumber: 'INS-2026-001',
    reportNumber: 'REP-2026-001',
    companyId: 'comp-1',
    companyName: 'Universal Thrills Enterprise',
    parkId: 'park-1',
    parkName: 'Alton Kingdom Theme Park',
    rideId: 'ride-101',
    rideName: 'HyperCoaster 3000',
    templateId: 'tpl-coaster',
    templateVersion: 'v2.1',
    engineerId: 'eng-1',
    engineerName: 'Alex Carter',
    supervisorId: 'sup-1',
    supervisorName: 'Marcus Vance',
    status: 'approved',
    assignedDate: '2026-08-01',
    scheduledDate: '2026-08-05',
    overallStatus: 'passed_with_findings',
    riskLevel: 'medium',
    weather: 'Sunny',
    gps: { lat: 28.3775, lng: -81.5710 },
    findings: [],
    checklist: [],
    recommendedActions: [],
    photos: [],
    notes: 'Minor hydraulic weep noted on Car 2. O-ring replacement scheduled.',
    supervisorApproved: true,
    isOfflineSync: false,
    syncStatus: 'synced',
    createdAt: '2026-08-05',
    updatedAt: '2026-08-05',
  },
  {
    id: 'ins-2',
    inspectionNumber: 'INS-2026-002',
    reportNumber: 'REP-2026-002',
    companyId: 'comp-1',
    companyName: 'Universal Thrills Enterprise',
    parkId: 'park-1',
    parkName: 'Alton Kingdom Theme Park',
    rideId: 'ride-101',
    rideName: 'HyperCoaster 3000',
    templateId: 'tpl-coaster',
    templateVersion: 'v2.1',
    engineerId: 'eng-1',
    engineerName: 'Alex Carter',
    status: 'submitted',
    assignedDate: '2026-08-03',
    scheduledDate: '2026-08-06',
    overallStatus: 'passed',
    riskLevel: 'pass',
    weather: 'Sunny',
    gps: { lat: 28.3775, lng: -81.5710 },
    findings: [],
    checklist: [],
    recommendedActions: [],
    photos: [],
    notes: 'All safety systems operational.',
    supervisorApproved: false,
    isOfflineSync: false,
    syncStatus: 'synced',
    createdAt: '2026-08-06',
    updatedAt: '2026-08-06',
  },
];

const MOCK_FINDINGS: Finding[] = [
  {
    id: 'find-1',
    findingNumber: 'FND-2026-081',
    inspectionId: 'ins-1',
    companyId: 'comp-1',
    parkId: 'park-1',
    parkName: 'Alton Kingdom Theme Park',
    rideId: 'ride-101',
    rideName: 'HyperCoaster 3000',
    category: 'Hydraulic System',
    description: 'Minor hydraulic fluid weep detected near Car 2 secondary restraint cylinder fitting.',
    photoUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop&q=80',
    severity: 'high',
    status: 'in_progress',
    recommendation: 'Replace O-ring seal & high-pressure fitting hose assembly. Recalibrate restraint pressure.',
    correctiveAction: 'Work order WO-501 assigned for hydraulic hose replacement.',
    responsiblePersonName: 'Alex Carter',
    dueDate: '2026-08-07',
    createdAt: '2026-08-05 14:30',
    updatedAt: '2026-08-05 14:30',
  },
  {
    id: 'find-2',
    findingNumber: 'FND-2026-082',
    inspectionId: 'ins-2',
    companyId: 'comp-1',
    parkId: 'park-1',
    parkName: 'Alton Kingdom Theme Park',
    rideId: 'ride-101',
    rideName: 'HyperCoaster 3000',
    category: 'Brake System',
    description: 'Brake pad wear at 78% threshold. Recommend replacement within 30 days.',
    photoUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=80',
    severity: 'medium',
    status: 'open',
    recommendation: 'Schedule brake pad replacement during next maintenance window.',
    correctiveAction: '',
    responsiblePersonName: 'Marcus Vance',
    dueDate: '2026-09-05',
    createdAt: '2026-08-06 09:15',
    updatedAt: '2026-08-06 09:15',
  },
];

const MOCK_WORK_ORDERS: WorkOrder[] = [
  {
    id: 'wo-501',
    jobId: 'JOB-2026-8801',
    companyId: 'comp-1',
    parkId: 'park-1',
    parkName: 'Alton Kingdom Theme Park',
    rideId: 'ride-101',
    rideName: 'HyperCoaster 3000',
    description: 'Replace hydraulic O-ring seal and high-pressure fitting hose assembly.',
    priority: 'high',
    status: 'in_progress',
    assignedToId: 'eng-1',
    assignedToName: 'Alex Carter',
    partsRequired: ['O-Ring Hose Assembly #HYD-221', 'ISO VG 46 Hydraulic Fluid 5L'],
    estimatedHours: 3.5,
    actualHours: 2.0,
    startDate: '2026-08-06',
    dueDate: '2026-08-07',
    completionNotes: 'Hose replaced, system pressurized. Final check pending.',
    createdAt: '2026-08-05',
    updatedAt: '2026-08-06',
  },
  {
    id: 'wo-502',
    jobId: 'JOB-2026-8802',
    companyId: 'comp-1',
    parkId: 'park-1',
    parkName: 'Alton Kingdom Theme Park',
    rideId: 'ride-101',
    rideName: 'HyperCoaster 3000',
    description: 'Replace brake pads on primary fin brake assembly.',
    priority: 'medium',
    status: 'open',
    assignedToId: 'eng-1',
    assignedToName: 'Marcus Vance',
    partsRequired: ['Brake Pad Set #BP-402'],
    estimatedHours: 2.0,
    dueDate: '2026-09-05',
    createdAt: '2026-08-06',
    updatedAt: '2026-08-06',
  },
];

const MOCK_MAINTENANCE: MaintenanceRecord[] = [
  {
    id: 'maint-1',
    recordNumber: 'MNT-2026-001',
    companyId: 'comp-1',
    parkId: 'park-1',
    parkName: 'Alton Kingdom Theme Park',
    rideId: 'ride-101',
    rideName: 'HyperCoaster 3000',
    type: 'preventive',
    frequency: 'weekly',
    description: 'Weekly hydraulic system pressure check and lubrication.',
    performedById: 'eng-1',
    performedByName: 'Alex Carter',
    startDate: '2026-08-05',
    completionDate: '2026-08-05',
    nextDueDate: '2026-08-12',
    status: 'completed',
    partsUsed: ['Hydraulic Fluid 5L'],
    cost: 120,
    notes: 'All parameters within normal range.',
    photos: [],
    createdAt: '2026-08-05',
  },
  {
    id: 'maint-2',
    recordNumber: 'MNT-2026-002',
    companyId: 'comp-1',
    parkId: 'park-1',
    parkName: 'Alton Kingdom Theme Park',
    rideId: 'ride-101',
    rideName: 'HyperCoaster 3000',
    type: 'corrective',
    frequency: 'custom',
    description: 'Corrective maintenance for hydraulic leak on Car 2.',
    performedById: 'eng-1',
    performedByName: 'Alex Carter',
    startDate: '2026-08-06',
    nextDueDate: '2026-08-13',
    status: 'in_progress',
    partsUsed: [],
    notes: 'O-ring replacement in progress.',
    photos: [],
    createdAt: '2026-08-06',
  },
];

const MOCK_CERTIFICATES: Certificate[] = [
  {
    id: 'cert-1',
    certificateNumber: 'CERT-2026-089',
    companyId: 'comp-1',
    parkId: 'park-1',
    parkName: 'Alton Kingdom Theme Park',
    rideId: 'ride-101',
    rideName: 'HyperCoaster 3000',
    inspectionId: 'ins-1',
    inspectionNumber: 'INS-2026-001',
    issueDate: '2026-08-05',
    expiryDate: '2027-08-05',
    inspectorId: 'eng-1',
    inspectorName: 'Alex Carter',
    supervisorId: 'sup-1',
    supervisorName: 'Marcus Vance',
    status: 'active',
    verificationToken: 'VER-2026-089-XYZ',
    pdfUrl: '#',
    createdAt: '2026-08-05',
  },
];

const MOCK_DOCUMENTS: Document[] = [
  {
    id: 'doc-1',
    name: 'Technical Manual - Intamin HyperCoaster',
    type: 'Manual',
    url: '#',
    companyId: 'comp-1',
    uploadedById: 'user-admin',
    uploadedByName: 'Sarah Jenkins',
    size: 2450000,
    mimeType: 'application/pdf',
    createdAt: '2021-03-15',
  },
  {
    id: 'doc-2',
    name: 'Annual Inspection Checklist Template',
    type: 'Template',
    url: '#',
    companyId: 'comp-1',
    uploadedById: 'user-supervisor',
    uploadedByName: 'Marcus Vance',
    size: 156000,
    mimeType: 'application/pdf',
    createdAt: '2026-01-10',
  },
];

const MOCK_HISTORY = [
  { id: 1, date: '2026-08-06', action: 'Inspection Completed', user: 'Alex Carter', details: 'Passed with findings - hydraulic weep noted' },
  { id: 2, date: '2026-08-05', action: 'Work Order Created', user: 'Marcus Vance', details: 'WO-501 assigned for hydraulic hose replacement' },
  { id: 3, date: '2026-08-05', action: 'Finding Created', user: 'Alex Carter', details: 'FND-2026-081 - Hydraulic fluid weep' },
  { id: 4, date: '2026-08-05', action: 'Maintenance Completed', user: 'Alex Carter', details: 'Weekly hydraulic system check completed' },
  { id: 5, date: '2026-08-04', action: 'Certificate Issued', user: 'Marcus Vance', details: 'CERT-2026-088 - Previous inspection certificate' },
];

type TabId = 'overview' | 'inspections' | 'findings' | 'maintenance' | 'workorders' | 'documents' | 'photos' | 'certificates' | 'history';

interface RideProfileViewProps {
  ride?: Ride;
}

export const RideProfileView: React.FC<RideProfileViewProps> = ({ ride: propRide }) => {
  const { rides, selectedRide, setActiveView, setNotification } = useApp();
  const ride = propRide || selectedRide || rides[0];

  const [activeTab, setActiveTab] = useState<TabId>('overview');

  if (!ride) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <ShieldCheck className="w-12 h-12 text-slate-300 mx-auto mb-3" />
        <p className="text-slate-500">No ride selected</p>
      </div>
    );
  }

  const healthScore = 100 - (ride.riskScore || 0);
  const openFindings = MOCK_FINDINGS.filter(f => f.status === 'open' || f.status === 'in_progress').length;
  const complianceRate = Math.round((MOCK_INSPECTIONS.filter(i => i.status === 'approved').length / Math.max(1, MOCK_INSPECTIONS.length)) * 100);
  const overdueMaintenance = MOCK_MAINTENANCE.filter(m => m.status === 'overdue').length;

  const tabs: { id: TabId; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: 'Overview', icon: <Activity className="w-4 h-4" /> },
    { id: 'inspections', label: 'Inspections', icon: <ClipboardList className="w-4 h-4" /> },
    { id: 'findings', label: 'Findings', icon: <AlertTriangle className="w-4 h-4" /> },
    { id: 'maintenance', label: 'Maintenance', icon: <Settings className="w-4 h-4" /> },
    { id: 'workorders', label: 'Work Orders', icon: <Wrench className="w-4 h-4" /> },
    { id: 'documents', label: 'Documents', icon: <FileText className="w-4 h-4" /> },
    { id: 'photos', label: 'Photos', icon: <ImageIcon className="w-4 h-4" /> },
    { id: 'certificates', label: 'Certificates', icon: <FileCheck className="w-4 h-4" /> },
    { id: 'history', label: 'History', icon: <History className="w-4 h-4" /> },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-50 text-red-700 border-red-200';
      case 'high': return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'medium': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'low': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'pass': return 'bg-teal-50 text-teal-700 border-teal-200';
      default: return 'bg-slate-100 text-slate-600 border-slate-200';
    }
  };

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

  const getWorkOrderStatus = (status: string) => {
    switch (status) {
      case 'open': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'assigned': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'in_progress': return 'bg-teal-50 text-teal-700 border-teal-200';
      case 'waiting_parts': return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'completed': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'cancelled': return 'bg-slate-100 text-slate-600 border-slate-200';
      default: return 'bg-slate-100 text-slate-600 border-slate-200';
    }
  };

  const getCertStatus = (status: string) => {
    switch (status) {
      case 'active': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'expired': return 'bg-red-50 text-red-700 border-red-200';
      case 'pending': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'revoked': return 'bg-slate-100 text-slate-600 border-slate-200';
      default: return 'bg-slate-100 text-slate-600 border-slate-200';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Back Button */}
      <button
        onClick={() => setActiveView('rides')}
        className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-primary-800 transition font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Rides
      </button>

      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Ride Image */}
          <div className="w-full lg:w-64 h-48 rounded-2xl overflow-hidden bg-slate-100 shrink-0">
            {ride.images?.[0] ? (
              <img src={ride.images[0]} alt={ride.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <ShieldCheck className="w-12 h-12 text-slate-300" />
              </div>
            )}
          </div>

          {/* Ride Details */}
          <div className="flex-1 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl font-extrabold text-slate-900">{ride.name}</h1>
                <div className="flex flex-wrap items-center gap-3 mt-2">
                  <span className="font-mono text-xs text-slate-500 bg-slate-50 px-2 py-1 rounded border border-slate-200">
                    {ride.assetNumber}
                  </span>
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold border ${getStatusBadge(ride.status)}`}>
                    {ride.status.replace('_', ' ')}
                  </span>
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold border ${getSeverityColor(ride.riskLevel)}`}>
                    Risk: {ride.riskLevel}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="inline-flex items-center gap-2 px-3 py-2 border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold rounded-xl text-sm transition">
                  <Share2 className="w-4 h-4" />
                  Share
                </button>
                <button className="inline-flex items-center gap-2 px-3 py-2 border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold rounded-xl text-sm transition">
                  <Printer className="w-4 h-4" />
                  Print
                </button>
                <button
                  onClick={() => setNotification('QR code generated for download.')}
                  className="inline-flex items-center gap-2 px-3 py-2 bg-primary-800 hover:bg-primary-700 text-white font-semibold rounded-xl text-sm transition"
                >
                  <QrCode className="w-4 h-4" />
                  QR Code
                </button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                <p className="text-xs text-slate-500 font-medium">Manufacturer</p>
                <p className="text-sm font-bold text-slate-900 mt-0.5">{ride.manufacturer}</p>
              </div>
              <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                <p className="text-xs text-slate-500 font-medium">Category</p>
                <p className="text-sm font-bold text-slate-900 mt-0.5">{ride.category}</p>
              </div>
              <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                <p className="text-xs text-slate-500 font-medium">Serial Number</p>
                <p className="text-sm font-bold text-slate-900 mt-0.5 font-mono">{ride.serialNumber}</p>
              </div>
              <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                <p className="text-xs text-slate-500 font-medium">QR Code ID</p>
                <p className="text-sm font-bold text-slate-900 mt-0.5 font-mono">{ride.qrCodeId}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="border-b border-slate-200 overflow-x-auto">
          <div className="flex min-w-max">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold border-b-2 transition whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-primary-800 text-primary-800'
                    : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-200'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Health Score & Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Health Score Circle */}
                <div className="bg-slate-50 rounded-2xl border border-slate-100 p-6 flex flex-col items-center justify-center">
                  <div className="relative w-32 h-32">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="45" fill="none" stroke="#e2e8f0" strokeWidth="8" />
                      <circle
                        cx="50" cy="50" r="45"
                        fill="none"
                        stroke={healthScore > 70 ? '#16A34A' : healthScore > 40 ? '#F59E0B' : '#DC2626'}
                        strokeWidth="8"
                        strokeDasharray={`${healthScore * 2.83} 283`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-3xl font-extrabold text-slate-900">{healthScore}</span>
                      <span className="text-[10px] text-slate-500 uppercase font-semibold">Health Score</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 mt-3">
                    {healthScore > 70 ? 'Excellent condition' : healthScore > 40 ? 'Needs attention' : 'Critical issues detected'}
                  </p>
                </div>

                {/* Inspection Compliance */}
                <div className="bg-slate-50 rounded-2xl border border-slate-100 p-6 space-y-4">
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <ClipboardList className="w-4 h-4 text-primary-800" />
                    Inspection Compliance
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-500">Total Inspections</span>
                      <span className="text-sm font-bold text-slate-900">{MOCK_INSPECTIONS.length}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-500">Approved</span>
                      <span className="text-sm font-bold text-emerald-600">{MOCK_INSPECTIONS.filter(i => i.status === 'approved').length}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-500">Compliance Rate</span>
                      <span className="text-sm font-bold text-primary-800">{complianceRate}%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div
                        className="bg-primary-800 h-2 rounded-full transition-all"
                        style={{ width: `${complianceRate}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Open Findings & Maintenance */}
                <div className="bg-slate-50 rounded-2xl border border-slate-100 p-6 space-y-4">
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                    Risk Summary
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-500">Open Findings</span>
                      <span className="text-sm font-bold text-amber-600">{openFindings}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-500">Overdue Maintenance</span>
                      <span className="text-sm font-bold text-red-600">{overdueMaintenance}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-500">Active Work Orders</span>
                      <span className="text-sm font-bold text-slate-900">{MOCK_WORK_ORDERS.length}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-500">Next Inspection</span>
                      <span className="text-sm font-bold text-slate-900">{ride.nextInspection}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-slate-50 rounded-2xl border border-slate-100 p-6">
                <h3 className="text-sm font-bold text-slate-900 mb-4">Recent Activity</h3>
                <div className="space-y-3">
                  {MOCK_HISTORY.slice(0, 3).map(item => (
                    <div key={item.id} className="flex items-start gap-3 p-3 bg-white rounded-xl border border-slate-100">
                      <div className="w-8 h-8 rounded-lg bg-primary-800/10 flex items-center justify-center shrink-0 mt-0.5">
                        <Clock className="w-4 h-4 text-primary-800" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-slate-900">{item.action}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{item.details}</p>
                        <p className="text-[10px] text-slate-400 mt-1">{item.date} by {item.user}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Inspections Tab */}
          {activeTab === 'inspections' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900">Inspection History</h3>
                <button className="text-xs font-semibold text-primary-800 hover:text-primary-700">
                  View All
                </button>
              </div>
              <div className="space-y-3">
                {MOCK_INSPECTIONS.map(inspection => (
                  <div key={inspection.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary-800/10 flex items-center justify-center">
                        <ClipboardList className="w-5 h-5 text-primary-800" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">{inspection.inspectionNumber}</p>
                        <p className="text-xs text-slate-500">{inspection.engineerName} - {inspection.scheduledDate}</p>
                      </div>
                    </div>
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold border ${getStatusBadge(inspection.status === 'approved' ? 'operational' : inspection.status === 'submitted' ? 'maintenance_required' : 'out_of_service')}`}>
                      {inspection.overallStatus.replace('_', ' ')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Findings Tab */}
          {activeTab === 'findings' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900">Findings ({MOCK_FINDINGS.length})</h3>
                <span className="text-xs text-slate-500">
                  {openFindings} open / in progress
                </span>
              </div>
              <div className="space-y-3">
                {MOCK_FINDINGS.map(finding => (
                  <div key={finding.id} className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
                          <AlertTriangle className="w-5 h-5 text-amber-600" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900">{finding.findingNumber}</p>
                          <p className="text-xs text-slate-500">{finding.category} - {finding.createdAt}</p>
                        </div>
                      </div>
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold border ${getSeverityColor(finding.severity)}`}>
                        {finding.severity}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 pl-13">{finding.description}</p>
                    {finding.photoUrl && (
                      <div className="w-full h-32 rounded-xl overflow-hidden bg-slate-100">
                        <img src={finding.photoUrl} alt={finding.findingNumber} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                      <span className="text-xs text-slate-500">Due: {finding.dueDate}</span>
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold border ${getStatusBadge(finding.status === 'open' ? 'out_of_service' : finding.status === 'in_progress' ? 'maintenance_required' : 'operational')}`}>
                        {finding.status.replace('_', ' ')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Maintenance Tab */}
          {activeTab === 'maintenance' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900">Maintenance Records</h3>
                <button className="text-xs font-semibold text-primary-800 hover:text-primary-700">
                  Schedule Maintenance
                </button>
              </div>
              <div className="space-y-3">
                {MOCK_MAINTENANCE.map(record => (
                  <div key={record.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center">
                        <Settings className="w-5 h-5 text-teal-600" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">{record.recordNumber}</p>
                        <p className="text-xs text-slate-500">{record.type} - {record.frequency}</p>
                        <p className="text-xs text-slate-400 mt-0.5">{record.description}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold border ${record.status === 'completed' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : record.status === 'in_progress' ? 'bg-teal-50 text-teal-700 border-teal-200' : 'bg-amber-50 text-amber-700 border-amber-200'}`}>
                        {record.status.replace('_', ' ')}
                      </span>
                      <p className="text-[10px] text-slate-400 mt-1">{record.startDate}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Work Orders Tab */}
          {activeTab === 'workorders' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900">Work Orders</h3>
                <button className="text-xs font-semibold text-primary-800 hover:text-primary-700">
                  Create Work Order
                </button>
              </div>
              <div className="space-y-3">
                {MOCK_WORK_ORDERS.map(wo => (
                  <div key={wo.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                        <Wrench className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">{wo.jobId}</p>
                        <p className="text-xs text-slate-500">{wo.description}</p>
                        <p className="text-xs text-slate-400 mt-0.5">Assigned to {wo.assignedToName} - Due {wo.dueDate}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold border ${getWorkOrderStatus(wo.status)}`}>
                        {wo.status.replace('_', ' ')}
                      </span>
                      <p className="text-[10px] text-slate-400 mt-1">Priority: {wo.priority}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Documents Tab */}
          {activeTab === 'documents' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900">Documents</h3>
                <button className="text-xs font-semibold text-primary-800 hover:text-primary-700">
                  Upload Document
                </button>
              </div>
              <div className="space-y-3">
                {MOCK_DOCUMENTS.map(doc => (
                  <div key={doc.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
                        <FileText className="w-5 h-5 text-red-600" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">{doc.name}</p>
                        <p className="text-xs text-slate-500">{doc.type} - {(doc.size / 1024 / 1024).toFixed(2)} MB</p>
                        <p className="text-xs text-slate-400 mt-0.5">Uploaded by {doc.uploadedByName} on {doc.createdAt}</p>
                      </div>
                    </div>
                    <button className="p-2 hover:bg-slate-100 rounded-lg transition">
                      <Download className="w-4 h-4 text-slate-400 hover:text-primary-800" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Photos Tab */}
          {activeTab === 'photos' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900">Photos</h3>
                <button className="text-xs font-semibold text-primary-800 hover:text-primary-700">
                  Upload Photo
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {ride.images?.map((img, idx) => (
                  <div key={idx} className="aspect-square rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                    <img src={img} alt={`Ride photo ${idx + 1}`} className="w-full h-full object-cover" />
                  </div>
                )) || (
                  <div className="col-span-full text-center py-8">
                    <ImageIcon className="w-12 h-12 text-slate-300 mx-auto mb-2" />
                    <p className="text-sm text-slate-500">No photos available</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Certificates Tab */}
          {activeTab === 'certificates' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900">Certificates</h3>
                <button className="text-xs font-semibold text-primary-800 hover:text-primary-700">
                  Generate Certificate
                </button>
              </div>
              <div className="space-y-3">
                {MOCK_CERTIFICATES.map(cert => (
                  <div key={cert.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
                        <FileCheck className="w-5 h-5 text-emerald-600" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">{cert.certificateNumber}</p>
                        <p className="text-xs text-slate-500">Issued: {cert.issueDate} - Expires: {cert.expiryDate}</p>
                        <p className="text-xs text-slate-400 mt-0.5">Inspector: {cert.inspectorName}</p>
                      </div>
                    </div>
                    <div className="text-right flex items-center gap-2">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold border ${getCertStatus(cert.status)}`}>
                        {cert.status}
                      </span>
                      <button className="p-2 hover:bg-slate-100 rounded-lg transition">
                        <Download className="w-4 h-4 text-slate-400 hover:text-primary-800" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* History Tab */}
          {activeTab === 'history' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-900">Activity History</h3>
              <div className="space-y-3">
                {MOCK_HISTORY.map(item => (
                  <div key={item.id} className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="w-10 h-10 rounded-xl bg-primary-800/10 flex items-center justify-center shrink-0">
                      <History className="w-5 h-5 text-primary-800" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-bold text-slate-900">{item.action}</p>
                        <span className="text-[10px] text-slate-400 font-mono">{item.date}</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">{item.details}</p>
                      <p className="text-[10px] text-slate-400 mt-1">By {item.user}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
