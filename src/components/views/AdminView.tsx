import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Building2,
  FerrisWheel,
  AlertTriangle,
  ClipboardList,
  CheckCircle2,
  Users,
  TrendingUp,
  QrCode,
  Plus,
  Search,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

export const AdminView: React.FC = () => {
  const { parks, rides, findings, setQrModalRide, setSelectedRide, setActiveView } = useApp();
  const [searchRide, setSearchRide] = useState('');

  const filteredRides = rides.filter(r =>
    r.name.toLowerCase().includes(searchRide.toLowerCase()) ||
    r.category.toLowerCase().includes(searchRide.toLowerCase())
  );

  // Chart data
  const monthlyData = [
    { month: 'Jan', passed: 142, defects: 8 },
    { month: 'Feb', passed: 165, defects: 5 },
    { month: 'Mar', passed: 180, defects: 12 },
    { month: 'Apr', passed: 195, defects: 6 },
    { month: 'May', passed: 210, defects: 9 },
    { month: 'Jun', passed: 240, defects: 4 },
  ];

  const categoryPieData = [
    { name: 'Coasters', value: 12, color: '#00A6A6' },
    { name: 'Water Slides', value: 8, color: '#3B82F6' },
    { name: 'Drop Towers', value: 4, color: '#F59E0B' },
    { name: 'Ferris Wheels', value: 4, color: '#10B981' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Executive KPI Stats Header */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
            <Building2 className="w-3.5 h-3.5 text-teal-400" /> Total Parks
          </span>
          <p className="text-2xl font-extrabold text-white">{parks.length}</p>
          <p className="text-[10px] text-teal-400 font-medium">Across 3 Countries</p>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
            <FerrisWheel className="w-3.5 h-3.5 text-blue-400" /> Total Rides
          </span>
          <p className="text-2xl font-extrabold text-white">{rides.length}</p>
          <p className="text-[10px] text-slate-400">100% QR Code Mapped</p>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
            <ClipboardList className="w-3.5 h-3.5 text-amber-400" /> Pending Queue
          </span>
          <p className="text-2xl font-extrabold text-amber-400">3</p>
          <p className="text-[10px] text-amber-300">Awaiting Supervisor</p>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
            <AlertTriangle className="w-3.5 h-3.5 text-rose-400" /> Critical Defects
          </span>
          <p className="text-2xl font-extrabold text-rose-400">{findings.length}</p>
          <p className="text-[10px] text-rose-300">AI Tagged & Assigned</p>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Pass Rate
          </span>
          <p className="text-2xl font-extrabold text-emerald-400">96.4%</p>
          <p className="text-[10px] text-emerald-300">+2.1% this month</p>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
            <Users className="w-3.5 h-3.5 text-teal-300" /> Active Engineers
          </span>
          <p className="text-2xl font-extrabold text-white">13</p>
          <p className="text-[10px] text-teal-400">100% Attendance</p>
        </div>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Inspection History Bar Chart */}
        <div className="lg:col-span-2 glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-teal-400" /> Monthly Inspection & Defect Trends
              </h3>
              <p className="text-xs text-slate-400">Audit volume vs detected findings</p>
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
                <Bar dataKey="passed" name="Inspections Passed" fill="#00A6A6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="defects" name="Defects Flagged" fill="#EF4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Ride Category Breakdown */}
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
            <Zap className="w-4 h-4 text-teal-400" /> Ride Inventory Breakdown
          </h3>

          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryPieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={65} innerRadius={40}>
                  {categoryPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            {categoryPieData.map(item => (
              <div key={item.name} className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-slate-300 font-medium">{item.name} ({item.value})</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Ride Inventory & QR Management Table */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-extrabold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-teal-400" /> Amusement Ride Master Inventory
            </h3>
            <p className="text-xs text-slate-400">All registered rides, serial numbers & instant QR codes</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <input
                type="text"
                value={searchRide}
                onChange={e => setSearchRide(e.target.value)}
                placeholder="Search ride name or serial..."
                className="bg-slate-900 border border-slate-700/80 rounded-xl px-3 py-1.5 pl-8 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            </div>

            <button className="px-3 py-1.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-1 transition">
              <Plus className="w-3.5 h-3.5" /> Add New Ride
            </button>
          </div>
        </div>

        {/* Inventory Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/90 text-slate-400 border-b border-slate-800 uppercase font-mono text-[10px]">
              <tr>
                <th className="p-3">Ride Name</th>
                <th className="p-3">Category</th>
                <th className="p-3">Manufacturer</th>
                <th className="p-3">Serial No</th>
                <th className="p-3">Last Inspected</th>
                <th className="p-3">Health Score</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredRides.map(ride => (
                <tr key={ride.id} className="hover:bg-slate-900/40 transition">
                  <td className="p-3 font-bold text-white flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg overflow-hidden shrink-0 border border-slate-700">
                      <img src={ride.image} alt={ride.name} className="w-full h-full object-cover" />
                    </div>
                    {ride.name}
                  </td>
                  <td className="p-3 text-slate-300">{ride.category}</td>
                  <td className="p-3 text-slate-400">{ride.manufacturer}</td>
                  <td className="p-3 font-mono text-teal-300">{ride.serialNumber}</td>
                  <td className="p-3 text-slate-300">{ride.lastInspectedDate}</td>
                  <td className="p-3">
                    <span className="font-bold text-teal-400 bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/20">
                      {100 - ride.riskScore}%
                    </span>
                  </td>
                  <td className="p-3 text-right space-x-2">
                    <button
                      onClick={() => setQrModalRide(ride)}
                      className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-teal-300 font-semibold rounded-lg border border-slate-700 transition inline-flex items-center gap-1"
                    >
                      <QrCode className="w-3 h-3 text-teal-400" /> QR Badge
                    </button>
                    <button
                      onClick={() => {
                        setSelectedRide(ride);
                        setActiveView('engineer');
                      }}
                      className="px-2.5 py-1 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold rounded-lg transition inline-flex items-center gap-1"
                    >
                      Inspect
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
