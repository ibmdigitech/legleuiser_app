import React from 'react';
import { useApp } from '../../context/AppContext';
import { Bell, CheckCircle2, AlertTriangle, Wrench, ClipboardList, BarChart3, Settings, Filter, Search, X, Check } from 'lucide-react';

export const NotificationsView: React.FC = () => {
  const { notifications, markNotificationRead } = useApp();
  const [filter, setFilter] = React.useState<string>('all');

  const filtered = filter === 'all' ? notifications : notifications.filter(n => n.type === filter);

  const getIcon = (type: string) => {
    switch (type) {
      case 'inspection_assigned': return <ClipboardList className="w-4 h-4 text-blue-500" />;
      case 'critical_finding': return <AlertTriangle className="w-4 h-4 text-red-500" />;
      case 'work_order_assigned': return <Wrench className="w-4 h-4 text-amber-500" />;
      case 'maintenance_due': return <Settings className="w-4 h-4 text-purple-500" />;
      case 'report_approved': return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
      default: return <Bell className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Notifications</h1>
          <p className="text-sm text-slate-500 mt-1">Stay updated with inspection alerts, findings, and work orders</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search notifications..."
              className="pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary-800"
            />
          </div>
          <button className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600">
            <Filter className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {['all', 'inspection_assigned', 'critical_finding', 'work_order_assigned', 'maintenance_due', 'report_approved'].map(type => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
              filter === type
                ? 'bg-primary-800 text-white'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {type === 'all' ? 'All' : type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <Bell className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 mb-2">No notifications</h3>
            <p className="text-sm text-slate-500">You're all caught up! Check back later for updates.</p>
          </div>
        ) : (
          filtered.map(notification => (
            <div
              key={notification.id}
              className={`bg-white rounded-2xl border p-4 transition-colors ${
                notification.read ? 'border-slate-200' : 'border-primary-200 bg-primary-50/30'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
                  {getIcon(notification.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-semibold text-slate-900 truncate">{notification.title}</h4>
                    {!notification.read && (
                      <button
                        onClick={() => markNotificationRead(notification.id)}
                        className="text-xs text-primary-800 hover:text-primary-700 font-medium whitespace-nowrap"
                      >
                        Mark read
                      </button>
                    )}
                  </div>
                  <p className="text-sm text-slate-600 mt-1">{notification.message}</p>
                  <p className="text-xs text-slate-400 mt-2">
                    {new Date(notification.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
