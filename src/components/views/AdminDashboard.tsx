import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Building2,
  FerrisWheel,
  ClipboardList,
  AlertTriangle,
  CheckCircle2,
  Users,
  Wrench,
  CalendarX,
  TrendingUp,
  Zap,
  ShieldCheck,
  Search,
  FileText,
  Download,
  BarChart3,
  PieChart,
  Activity,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
} from 'recharts';

const COLORS = ['#00A6A6', '#DC2626', '#F59E0B', '#16A34A', '#3B82F6', '#8B5CF6'];

export const AdminDashboard: React.FC = () => {
  const { parks, rides, findings, workOrders, maintenanceRecords, inspections, setNotification } = useApp();

  const [searchRide, setSearchRide] = useState('');

  const totalParks = parks.length;
  const totalRides = rides.length;
  const todayInspections = inspections.filter(i => i.scheduledDate === new Date().toISOString().slice(0, 10)).length;
  const pendingInspections = parks.reduce((sum, p) => sum + p.pendingInspections, 0);
  const openFindings = findings.filter(f => f.status === 'open' || f.status === 'in_progress').length;
  const criticalFindings = findings.filter(f => f.severity === 'critical').length;
  const openWorkOrders = workOrders.filter(w => w.status === 'open' || w.status === 'assigned' || w.status === 'in_progress').length;
  const overdueMaintenance = maintenanceRecords.filter(m => m.status === 'overdue').length;

  const filteredRides = rides.filter(r =>
    r.name.toLowerCase().includes(searchRide.toLowerCase()) ||
    r.category.toLowerCase().includes(searchRide.toLowerCase())
  );

  const severityData = [
    { name: 'Critical', value: findings.filter(f => f.severity === 'critical').length },
    { name: 'High', value: findings.filter(f => f.severity === 'high').length },
    { name: 'Medium', value: findings.filter(f => f.severity === 'medium').length },
    { name: 'Low', value: findings.filter(f => f.severity === 'low').length },
  ].filter(d => d.value > 0);

  const maintenanceData = [
    { name: 'Operational', value: rides.filter(r => r.status === 'operational').length },
    { name: 'Maintenance Required', value: rides.filter(r => r.status === 'maintenance_required').length },
    { name: 'Out of Service', value: rides.filter(r => r.status === 'out_of_service').length },
    { name: 'Inspected Today', value: rides.filter(r => r.status === 'inspected_today').length },
  ];

  const monthlyData = [
    { month: 'Jan', inspections: 142, findings: 8 },
    { month: 'Feb', inspections: 165, findings: 5 },
    { month: 'Mar', inspections: 180, findings: 12 },
    { month: 'Apr', inspections: 195, findings: 6 },
    { month: 'May', inspections: 210, findings: 9 },
    { month: 'Jun', inspections: 240, findings: 4 },
  ];

  const recentActivity = [
    { id: 1, action: 'Inspection completed', ride: 'Sky Titan Drop Tower', park: 'Alton Kingdom', user: 'Alex Carter', time: '2 min ago' },
    { id: 2, action: 'Critical finding flagged', ride: 'Cyber Coaster Express', park: 'Galaxy Indoor', user: 'AI System', time: '15 min ago' },
    { id: 3, action: 'Work order assigned', ride: 'HyperCoaster 3000', park: 'Alton Kingdom', user: 'Marcus Vance', time: '1 hour ago' },
    { id: 4, action: 'Certificate generated', ride: 'Mega Tornado Slide', park: 'Aqua Loop', user: 'Sarah Jenkins', time: '3 hours ago' },
    { id: 5, action: 'Maintenance scheduled', ride: 'Ferris Wheel Supreme', park: 'Alton Kingdom', user: 'System', time: '5 hours ago' },
  ];

  const quickActions = [
    { label: 'New Inspection', icon: ClipboardList, color: 'teal' },
    { label: 'Generate Report', icon: FileText, color: 'blue' },
    { label: 'QR Code Badge', icon: ShieldCheck, color: 'amber' },
    { label: 'Download PDF', icon: Download, color: 'emerald' },
  ];

  const handleQuickAction = (label: string) => {
    setNotification(`${label} action triggered.`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Executive KPI Stats Header */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
            <Building2 className="w-3.5 h-3.5 text-teal-400" /> Total Parks
          </span>
          <p className="text-2xl font-extrabold text-white">{totalParks}</p>
          <p className="text-[10px] text-slate-400 font-medium">Active locations</p>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
            <FerrisWheel className="w-3.5 h-3.5 text-blue-400" /> Total Rides
          </span>
          <p className="text-2xl font-extrabold text-white">{totalRides}</p>
          <p className="text-[10px] text-slate-400">100% QR Mapped</p>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
            <ClipboardList className="w-3.5 h-3.5 text-teal-400" /> Today's Inspections
          </span>
          <p className="text-2xl font-extrabold text-white">{todayInspections}</p>
          <p className="text-[10px] text-slate-400">Scheduled today</p>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
            <CalendarX className="w-3.5 h-3.5 text-amber-400" /> Pending Inspections
          </span>
          <p className="text-2xl font-extrabold text-amber-400">{pendingInspections}</p>
          <p className="text-[10px] text-amber-300">Awaiting action</p>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-400" /> Open Findings
          </span>
          <p className="text-2xl font-extrabold text-amber-400">{openFindings}</p>
          <p className="text-[10px] text-slate-400">Active defects</p>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
            <Zap className="w-3.5 h-3.5 text-rose-400" /> Critical Findings
          </span>
          <p className="text-2xl font-extrabold text-rose-400">{criticalFindings}</p>
          <p className="text-[10px] text-rose-300">Urgent attention</p>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
            <Wrench className="w-3.5 h-3.5 text-indigo-400" /> Open Work Orders
          </span>
          <p className="text-2xl font-extrabold text-indigo-400">{openWorkOrders}</p>
          <p className="text-[10px] text-slate-400">In progress</p>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
            <Activity className="w-3.5 h-3.5 text-rose-400" /> Overdue Maintenance
          </span>
          <p className="text-2xl font-extrabold text-rose-400">{overdueMaintenance}</p>
          <p className="text-[10px] text-rose-300">Past due date</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Inspection Completion Bar Chart */}
        <div className="lg:col-span-2 glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-teal-400" /> Inspection Completion Trends
              </h3>
              <p className="text-xs text-slate-400">Monthly inspections vs findings</p>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
                />
                <Bar dataKey="inspections" name="Inspections" fill="#00A6A6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="findings" name="Findings" fill="#DC2626" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Findings by Severity Donut */}
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
            <PieChart className="w-4 h-4 text-teal-400" /> Findings by Severity
          </h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPieChart>
                <Pie
                  data={severityData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={65}
                  innerRadius={40}
                >
                  {severityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
                />
              </RechartsPieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2">
            {severityData.map((item, index) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                  <span className="text-slate-300 font-medium">{item.name}</span>
                </div>
                <span className="text-slate-400 font-bold">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Maintenance Status Pie Chart & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Maintenance Status Pie Chart */}
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
            <Wrench className="w-4 h-4 text-teal-400" /> Maintenance Status
          </h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPieChart>
                <Pie
                  data={maintenanceData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={65}
                  innerRadius={40}
                >
                  {maintenanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
                />
              </RechartsPieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2">
            {maintenanceData.map((item, index) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                  <span className="text-slate-300 font-medium">{item.name}</span>
                </div>
                <span className="text-slate-400 font-bold">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions Grid */}
        <div className="lg:col-span-2 glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
            <Zap className="w-4 h-4 text-teal-400" /> Quick Actions
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {quickActions.map((action) => (
              <button
                key={action.label}
                onClick={() => handleQuickAction(action.label)}
                className={`p-4 rounded-2xl border border-slate-800 flex flex-col items-center gap-2 transition hover:border-${action.color}-500/40 hover:bg-${action.color}-500/10`}
              >
                <action.icon className={`w-6 h-6 text-${action.color}-400`} />
                <span className="text-xs font-bold text-slate-300">{action.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity Table */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-extrabold text-white flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-teal-400" /> Recent Activity
            </h3>
            <p className="text-xs text-slate-400">Latest actions across all parks</p>
          </div>
          <div className="relative">
            <input
              type="text"
              value={searchRide}
              onChange={e => setSearchRide(e.target.value)}
              placeholder="Search rides..."
              className="bg-slate-900 border border-slate-700/80 rounded-xl px-3 py-1.5 pl-8 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-500 w-48"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/90 text-slate-400 border-b border-slate-800 uppercase font-mono text-[10px]">
              <tr>
                <th className="p-3">Action</th>
                <th className="p-3">Ride</th>
                <th className="p-3">Park</th>
                <th className="p-3">User</th>
                <th className="p-3 text-right">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {recentActivity.map(activity => (
                <tr key={activity.id} className="hover:bg-slate-900/40 transition">
                  <td className="p-3 font-bold text-white">{activity.action}</td>
                  <td className="p-3 text-slate-300">{activity.ride}</td>
                  <td className="p-3 text-slate-400">{activity.park}</td>
                  <td className="p-3 text-slate-400">{activity.user}</td>
                  <td className="p-3 text-right text-slate-400">{activity.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
