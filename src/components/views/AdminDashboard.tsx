import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { KpiCard } from '../common/KpiCard';
import {
  Briefcase,
  CalendarClock,
  ClipboardList,
  FileBadge,
  AlertCircle,
  Clock,
  ArrowRight
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LineChart,
  Line,
  AreaChart,
  Area
} from 'recharts';

const COLORS = ['#00A6A6', '#16A34A', '#F59E0B', '#DC2626', '#2563EB', '#64748B'];

export const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  
  // Mock data for Admin Dashboard matching the prompt requests
  const monthlyData = [
    { month: 'Jan', inspections: 142, certificates: 120 },
    { month: 'Feb', inspections: 165, certificates: 150 },
    { month: 'Mar', inspections: 180, certificates: 172 },
    { month: 'Apr', inspections: 195, certificates: 188 },
    { month: 'May', inspections: 210, certificates: 195 },
    { month: 'Jun', inspections: 240, certificates: 230 },
  ];

  const recentActivity = [
    { id: 1, action: 'Inspection completed', target: 'Tower Crane TC-204', user: 'Alex Carter', time: '2 min ago', status: 'success' },
    { id: 2, action: 'Critical finding flagged', target: 'Roller Coaster R-01', user: 'AI System', time: '15 min ago', status: 'danger' },
    { id: 3, action: 'Certificate generated', target: 'Scaffolding S-99', user: 'System', time: '1 hour ago', status: 'info' },
    { id: 4, action: 'Inspection assigned', target: 'Ferris Wheel FW-2', user: 'Marcus Vance', time: '3 hours ago', status: 'warning' },
  ];

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="space-y-8 animate-fade-in-up">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-leg-navy tracking-tight">{greeting()}, {user?.name || 'Admin'}</h1>
          <p className="text-leg-slate-500 mt-2 max-w-2xl text-sm leading-relaxed">
            Monitor inspection operations, certification workflow, engineer productivity and business performance.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <KpiCard title="Total Jobs" value="128" icon={Briefcase} trend={12} trendLabel="vs last month" />
        <KpiCard title="Scheduled Today" value="24" icon={CalendarClock} />
        <KpiCard title="Inspections In Progress" value="17" icon={ClipboardList} />
        <KpiCard title="Pending Certification" value="9" icon={Clock} trend={-4} trendLabel="bottleneck reduced" />
        <KpiCard title="Certificates Issued" value="86" icon={FileBadge} trend={8.2} trendLabel="vs last month" />
        <KpiCard title="Overdue" value="4" icon={AlertCircle} trend={-15} trendLabel="improvement" />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Chart */}
        <div className="lg:col-span-2 card p-6 glass-panel">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-leg-navy">Inspection & Certification Trends</h2>
            <select className="input !w-auto !py-1.5 text-sm cursor-pointer select-arrow">
              <option>Last 6 Months</option>
              <option>This Year</option>
            </select>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorInspections" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#003B73" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#003B73" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorCertificates" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00A6A6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#00A6A6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
                <Tooltip
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 8px 32px 0 rgba(0,0,0,0.1)' }}
                  itemStyle={{ fontSize: '13px', fontWeight: 600 }}
                  labelStyle={{ fontSize: '13px', color: '#64748B', marginBottom: '4px' }}
                />
                <Area type="monotone" dataKey="inspections" name="Inspections" stroke="#003B73" strokeWidth={3} fillOpacity={1} fill="url(#colorInspections)" />
                <Area type="monotone" dataKey="certificates" name="Certificates" stroke="#00A6A6" strokeWidth={3} fillOpacity={1} fill="url(#colorCertificates)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card p-6 glass-panel flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-leg-navy">Recent Activity</h2>
            <button className="text-sm font-semibold text-leg-teal hover:text-leg-navy transition-colors">View All</button>
          </div>
          
          <div className="flex-1 space-y-5 overflow-y-auto pr-2 scrollbar-thin">
            {recentActivity.map(activity => (
              <div key={activity.id} className="flex gap-4 group">
                <div className="relative mt-1">
                  <div className={`w-2.5 h-2.5 rounded-full z-10 relative bg-leg-${activity.status}`} />
                  <div className="absolute top-3 left-1/2 -translate-x-1/2 w-0.5 h-12 bg-leg-slate-200 group-last:hidden" />
                </div>
                <div className="flex-1 pb-1">
                  <p className="text-sm font-bold text-leg-navy">{activity.action}</p>
                  <p className="text-xs text-leg-slate-500 font-medium mt-0.5">{activity.target}</p>
                  <div className="flex items-center gap-2 mt-1.5 text-[10px] text-leg-slate-400 font-medium">
                    <span className="bg-leg-slate-100 px-1.5 py-0.5 rounded">{activity.user}</span>
                    <span>•</span>
                    <span>{activity.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <button className="w-full mt-4 btn btn-secondary text-xs">
            Download Audit Report <ArrowRight className="w-3 h-3 ml-1" />
          </button>
        </div>
      </div>
    </div>
  );
};
