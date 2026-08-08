import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MapPin, Navigation, ShieldAlert, CheckCircle2, QrCode, AlertTriangle, Layers, X } from 'lucide-react';

export const MapView: React.FC = () => {
  const { rides, selectedPark, setSelectedRide, setActiveView, setQrModalRide } = useApp();
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [activeRideCard, setActiveRideCard] = useState<any>(rides[0]);

  const parkRides = rides.filter(r => r.parkId === selectedPark?.id);
  const filteredRides = filterCategory === 'all' ? parkRides : parkRides.filter(r => r.category === filterCategory);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'operational':
        return <span className="bg-emerald-100 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full text-xs font-medium">Operational</span>;
      case 'maintenance_required':
        return <span className="bg-amber-100 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-full text-xs font-medium">Maintenance Due</span>;
      case 'out_of_service':
        return <span className="bg-red-100 text-red-700 border border-red-200 px-2 py-0.5 rounded-full text-xs font-medium">Critical Hold</span>;
      case 'inspected_today':
        return <span className="bg-teal-100 text-teal-700 border border-teal-200 px-2 py-0.5 rounded-full text-xs font-medium">Certified Today</span>;
      default:
        return <span className="bg-slate-100 text-slate-700 border border-slate-200 px-2 py-0.5 rounded-full text-xs font-medium">{status}</span>;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-primary-800 text-xs font-bold uppercase tracking-wider mb-1">
            <MapPin className="w-4 h-4" /> Live Asset GPS Mapping
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            {selectedPark?.name || 'Select Park'} — Interactive Ride Map
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            {selectedPark?.coordinates?.lat}° N, {selectedPark?.coordinates?.lng}° W • Real-time GPS ride tracking
          </p>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {['all', 'Coaster', 'Drop Tower', 'Ferris Wheel', 'Water Slide'].map(cat => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-colors ${
                filterCategory === cat
                  ? 'bg-primary-800 text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {cat === 'all' ? 'All Rides' : cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map Canvas */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-4 relative min-h-[480px]">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-xl text-xs text-slate-600">
              <Layers className="w-3.5 h-3.5 text-primary-800" />
              <span>Layer: Satellite GPS + Telemetry Hotspots</span>
            </div>
            <span className="text-xs text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-200">
              Live Weather: 28°C • Wind: 6 mph
            </span>
          </div>

          <div className="relative flex-1 rounded-xl overflow-hidden bg-slate-50 border border-slate-200 flex items-center justify-center min-h-[360px]">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#003B73_1px,transparent_1px)] [background-size:24px_24px]" />
            <div className="absolute inset-8 rounded-3xl border-2 border-dashed border-primary-200 bg-primary-50/30 pointer-events-none" />

            {filteredRides.map((ride: any, idx: number) => {
              const positions = [
                { top: '30%', left: '35%' },
                { top: '65%', left: '60%' },
                { top: '40%', left: '75%' },
                { top: '25%', left: '20%' },
              ];
              const pos = positions[idx % positions.length];
              const isSelected = activeRideCard?.id === ride.id;

              return (
                <div
                  key={ride.id}
                  style={pos}
                  onClick={() => setActiveRideCard(ride)}
                  className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 z-20"
                >
                  {(ride.status === 'out_of_service' || isSelected) && (
                    <div className="absolute -inset-3 rounded-full bg-primary-500/20 animate-ping" />
                  )}
                  <div
                    className={`p-2.5 rounded-2xl flex items-center gap-2 shadow-lg transition-all ${
                      isSelected
                        ? 'bg-primary-800 text-white ring-4 ring-primary-200 scale-110'
                        : 'bg-white border border-slate-200 text-slate-700 hover:border-primary-300'
                    }`}
                  >
                    <MapPin className={`w-5 h-5 ${
                      ride.status === 'out_of_service' ? 'text-red-500' :
                      ride.status === 'maintenance_required' ? 'text-amber-500' : 'text-primary-800'
                    }`} />
                    <div className="text-left pr-1 hidden sm:block">
                      <p className="text-xs font-bold whitespace-nowrap">{ride.name}</p>
                      <p className="text-[10px] text-slate-500">{ride.category}</p>
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="absolute bottom-3 left-3 right-3 bg-white/90 backdrop-blur-md border border-slate-200 p-3 rounded-xl flex flex-wrap items-center justify-between text-xs text-slate-600 gap-2">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Operational</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Maintenance Due</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-500" /> Out of Service</span>
              </div>
              <span className="text-[11px] text-primary-800">Click any pin to inspect telemetry</span>
            </div>
          </div>
        </div>

        {/* Selected Ride Card */}
        <div className="space-y-4">
          {activeRideCard ? (
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
              <div className="relative h-44">
                <img
                  src={activeRideCard.images?.[0] || activeRideCard.image}
                  alt={activeRideCard.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-extrabold text-white">{activeRideCard.name}</h3>
                    <p className="text-xs text-teal-200">{activeRideCard.category} • {activeRideCard.manufacturer}</p>
                  </div>
                  {getStatusBadge(activeRideCard.status)}
                </div>
              </div>

              <div className="p-4 space-y-3">
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <span className="text-slate-500 text-[10px] uppercase font-bold tracking-wider">Serial Number</span>
                    <p className="font-mono text-slate-800 font-semibold mt-0.5">{activeRideCard.serialNumber}</p>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <span className="text-slate-500 text-[10px] uppercase font-bold tracking-wider">Installed</span>
                    <p className="font-semibold text-slate-800 mt-0.5">{activeRideCard.installationDate}</p>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <span className="text-slate-500 text-[10px] uppercase font-bold tracking-wider">Last Inspected</span>
                    <p className="font-semibold text-slate-800 mt-0.5">{activeRideCard.lastInspection}</p>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <span className="text-slate-500 text-[10px] uppercase font-bold tracking-wider">Health Index</span>
                    <p className="font-bold text-primary-800 mt-0.5">{100 - (activeRideCard.riskScore || 0)}% Pass Score</p>
                  </div>
                </div>

                <div className="flex flex-col gap-2 pt-2">
                  <button
                    onClick={() => {
                      setSelectedRide(activeRideCard);
                      setActiveView('inspections');
                    }}
                    className="w-full py-2.5 bg-primary-800 hover:bg-primary-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-colors"
                  >
                    <Navigation className="w-4 h-4" /> Start Inspection
                  </button>
                  <button
                    onClick={() => setQrModalRide(activeRideCard)}
                    className="w-full py-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-semibold rounded-xl text-xs flex items-center justify-center gap-2 transition-colors"
                  >
                    <QrCode className="w-4 h-4 text-primary-800" /> View QR Badge
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-slate-500 text-sm">
              Select a ride pin on the map to inspect telemetry
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
