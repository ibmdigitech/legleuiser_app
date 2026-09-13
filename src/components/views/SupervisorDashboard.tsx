import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { KpiCard } from '../common/KpiCard';
import {
  CalendarClock,
  UsersRound,
  ClipboardList,
  ShieldAlert,
  FileBadge,
  AlertCircle,
  MapPin,
  Clock
} from 'lucide-react';

export const SupervisorDashboard: React.FC = () => {
  const { user } = useAuth();
  
  const scheduleData = [
    { id: 1, time: '08:00 AM', engineer: 'Alex Carter', task: 'Tower Crane TC-204 Inspection', location: 'Zone A', status: 'On Site', statusColor: 'bg-leg-info' },
    { id: 2, time: '10:30 AM', engineer: 'Marcus Vance', task: 'Roller Coaster R-01 Inspection', location: 'Zone C', status: 'Inspection', statusColor: 'bg-leg-warning' },
    { id: 3, time: '13:00 PM', engineer: 'Sarah Jenkins', task: 'Scaffolding S-99 Inspection', location: 'Zone B', status: 'En Route', statusColor: 'bg-leg-slate-400' },
    { id: 4, time: '15:00 PM', engineer: 'John Engineer', task: 'Ferris Wheel FW-2 Maintenance', location: 'Zone D', status: 'Assigned', statusColor: 'bg-leg-slate-300' },
    { id: 5, time: '16:30 PM', engineer: 'Alex Carter', task: 'Review Drafts', location: 'Office', status: 'Completed', statusColor: 'bg-leg-success' },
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
          <h1 className="text-3xl font-bold text-leg-navy tracking-tight">{greeting()}, {user?.name || 'Supervisor'}</h1>
          <p className="text-leg-slate-500 mt-2 max-w-2xl text-sm leading-relaxed">
            Manage today's operations, monitor engineer schedules, and review pending certifications.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <KpiCard title="Today's Schedule" value="14" icon={CalendarClock} />
        <KpiCard title="Engineers Available" value="8/12" icon={UsersRound} />
        <KpiCard title="Inspections Pending" value="6" icon={ClipboardList} />
        <KpiCard title="Manager Review" value="3" icon={ShieldAlert} trend={1} trendLabel="urgent" />
        <KpiCard title="Certificate Queue" value="12" icon={FileBadge} />
        <KpiCard title="Overdue Work" value="2" icon={AlertCircle} trend={-1} trendLabel="vs yesterday" />
      </div>

      {/* Timeline Section */}
      <div className="card p-6 glass-panel">
        <div className="flex justify-between items-center mb-8 border-b border-leg-slate-200 pb-4">
          <div>
            <h2 className="text-lg font-bold text-leg-navy">Today's Engineer Schedule</h2>
            <p className="text-xs text-leg-slate-500 font-medium mt-1">Live tracking of operational deployments</p>
          </div>
          <button className="btn btn-secondary text-xs">Filter Schedule</button>
        </div>

        <div className="space-y-0 pl-4">
          {scheduleData.map((item, index) => (
            <div key={item.id} className="relative pl-8 pb-8 group">
              {/* Timeline Line */}
              {index !== scheduleData.length - 1 && (
                <div className="absolute top-2 left-[5px] bottom-[-8px] w-0.5 bg-leg-slate-200 group-hover:bg-leg-teal transition-colors" />
              )}
              
              {/* Timeline Dot */}
              <div className={`absolute top-1.5 left-0 w-3 h-3 rounded-full border-2 border-white ring-2 ring-leg-slate-100 ${item.statusColor} shadow-sm z-10`} />

              {/* Content Card */}
              <div className="bg-white border border-leg-slate-200 rounded-xl p-4 shadow-soft hover:shadow-md hover:border-leg-teal transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-leg-navy bg-leg-slate-50 px-2 py-1 rounded-md border border-leg-slate-100 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-leg-teal" />
                      {item.time}
                    </span>
                    <span className="font-semibold text-sm text-leg-slate-700">{item.engineer}</span>
                  </div>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full text-white ${item.statusColor}`}>
                    {item.status}
                  </span>
                </div>
                
                <h4 className="text-base font-bold text-leg-navy mt-2 mb-1">{item.task}</h4>
                
                <div className="flex items-center gap-1.5 text-xs text-leg-slate-500 font-medium">
                  <MapPin className="w-3.5 h-3.5 text-leg-slate-400" />
                  {item.location}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
