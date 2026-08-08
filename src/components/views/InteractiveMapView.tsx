import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Ride } from '../../types';
import { MapPin, Navigation, ShieldAlert, CheckCircle2, QrCode, AlertTriangle, Layers } from 'lucide-react';

export const InteractiveMapView: React.FC = () => {
  const { rides, selectedPark, setSelectedRide, setActiveView, setQrModalRide } = useApp();
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [activeRideCard, setActiveRideCard] = useState<Ride | null>(rides[0]);

  const parkRides = rides.filter(r => r.parkId === selectedPark.id);
  const filteredRides = filterCategory === 'all' ? parkRides : parkRides.filter(r => r.category === filterCategory);

  const getStatusBadge = (status: Ride['status']) => {
    switch (status) {
      case 'operational':
        return <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full text-xs font-medium flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> Operational</span>;
      case 'maintenance_required':
        return <span className="bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded-full text-xs font-medium flex items-center gap-1"><AlertTriangle className="w-3 h-3" /> Maintenance Due</span>;
      case 'out_of_service':
        return <span className="bg-rose-500/20 text-rose-400 border border-rose-500/30 px-2 py-0.5 rounded-full text-xs font-medium flex items-center gap-1"><ShieldAlert className="w-3 h-3" /> Critical Hold</span>;
      case 'inspected_today':
        return <span className="bg-teal-500/20 text-teal-300 border border-teal-500/30 px-2 py-0.5 rounded-full text-xs font-medium flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> Certified Today</span>;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 glass-panel p-6 rounded-2xl">
        <div>
          <div className="flex items-center gap-2 text-teal-400 text-xs font-bold uppercase tracking-wider mb-1">
            <MapPin className="w-4 h-4" /> Live Asset GPS Mapping
          </div>
          <h1 className="text-2xl font-extrabold text-white">
            {selectedPark.name} — Interactive Ride Map
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Coordinates: {selectedPark.coordinates.lat}° N, {selectedPark.coordinates.lng}° W • Real-time GPS ride tracking & inspection readiness
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {['all', 'Coaster', 'Drop Tower', 'Ferris Wheel', 'Water Slide'].map(cat => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition ${
                filterCategory === cat
                  ? 'bg-teal-500 text-slate-950 font-bold shadow-lg shadow-teal-500/20'
                  : 'bg-slate-900/80 text-slate-400 border border-slate-800 hover:text-white'
              }`}
            >
              {cat === 'all' ? 'All Rides' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Map + Ride Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Interactive Stylized Map Canvas View (2 cols) */}
        <div className="lg:col-span-2 glass-panel p-4 rounded-2xl border border-slate-800 flex flex-col relative min-h-[480px]">
          {/* Map Controls Header */}
          <div className="flex items-center justify-between mb-4 z-10">
            <div className="flex items-center gap-2 bg-slate-900/90 px-3 py-1.5 rounded-xl border border-slate-800 text-xs text-slate-300">
              <Layers className="w-3.5 h-3.5 text-teal-400" />
              <span>Layer: Satellite GPS + Telemetry Hotspots</span>
            </div>
            <span className="text-[11px] text-slate-400 bg-slate-900/80 px-2.5 py-1 rounded-lg border border-slate-800">
              Live Weather: 28°C • Wind: 6 mph (Ideal for Inspection)
            </span>
          </div>

          {/* Interactive Simulated Map Blueprint Canvas */}
          <div className="relative flex-1 rounded-xl overflow-hidden bg-slate-950 border border-slate-800/80 flex items-center justify-center group">
            {/* Background Grid Pattern */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#00a6a6_1px,transparent_1px)] [background-size:24px_24px]" />

            {/* Park Boundary Contour Graphic */}
            <div className="absolute inset-8 rounded-3xl border-2 border-dashed border-teal-500/30 bg-teal-950/10 pointer-events-none" />

            {/* Interactive Pins on Map */}
            {filteredRides.map((ride, idx) => {
              // Simulated map pin positioning based on index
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
                  className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 z-20 group/pin"
                >
                  {/* Glowing Radar Pulse for Critical or Selected */}
                  {(ride.status === 'out_of_service' || isSelected) && (
                    <div className="absolute -inset-3 rounded-full bg-teal-500/30 animate-ping" />
                  )}

                  <div
                    className={`p-2.5 rounded-2xl flex items-center gap-2 shadow-2xl transition duration-300 ${
                      isSelected
                        ? 'bg-gradient-to-r from-teal-500 to-navy-800 text-white ring-4 ring-teal-400/50 scale-110'
                        : 'bg-slate-900/90 border border-slate-700 text-slate-200 hover:scale-105'
                    }`}
                  >
                    <MapPin
                      className={`w-5 h-5 ${
                        ride.status === 'out_of_service'
                          ? 'text-rose-400'
                          : ride.status === 'maintenance_required'
                          ? 'text-amber-400'
                          : 'text-teal-400'
                      }`}
                    />
                    <div className="text-left pr-1 hidden sm:block">
                      <p className="text-xs font-bold whitespace-nowrap">{ride.name}</p>
                      <p className="text-[10px] text-slate-400">{ride.category}</p>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Map Legend Footer Overlay */}
            <div className="absolute bottom-3 left-3 right-3 bg-slate-900/90 backdrop-blur-md border border-slate-800 p-3 rounded-xl flex flex-wrap items-center justify-between text-xs text-slate-300 gap-2">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-400" /> Operational</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-400" /> Maintenance Due</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Out of Service</span>
              </div>
              <span className="text-[11px] text-teal-400">Click any pin to inspect telemetry</span>
            </div>
          </div>
        </div>

        {/* Selected Ride Detailed Telemetry Card */}
        <div className="space-y-4">
          {activeRideCard ? (
            <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4 animate-fade-in">
              <div className="relative h-44 rounded-xl overflow-hidden border border-slate-800">
                <img
                  src={activeRideCard.image}
                  alt={activeRideCard.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-extrabold text-white">{activeRideCard.name}</h3>
                    <p className="text-xs text-teal-300">{activeRideCard.category} • {activeRideCard.manufacturer}</p>
                  </div>
                  {getStatusBadge(activeRideCard.status)}
                </div>
              </div>

              {/* Ride Metrics Grid */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Serial Number</span>
                  <p className="font-mono text-slate-200 font-semibold mt-0.5">{activeRideCard.serialNumber}</p>
                </div>
                <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Installed</span>
                  <p className="font-semibold text-slate-200 mt-0.5">{activeRideCard.installationYear}</p>
                </div>
                <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Last Inspected</span>
                  <p className="font-semibold text-slate-200 mt-0.5">{activeRideCard.lastInspectedDate}</p>
                </div>
                <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Health Index</span>
                  <p className="font-bold text-teal-400 mt-0.5">{100 - activeRideCard.riskScore}% Pass Score</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-2 pt-2">
                <button
                  onClick={() => {
                    setSelectedRide(activeRideCard);
                    setActiveView('engineer');
                  }}
                  className="w-full py-2.5 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-400 hover:to-teal-500 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-teal-500/20 transition"
                >
                  <Navigation className="w-4 h-4" /> Start Inspection For This Ride
                </button>

                <button
                  onClick={() => setQrModalRide(activeRideCard)}
                  className="w-full py-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 font-semibold rounded-xl text-xs flex items-center justify-center gap-2 transition"
                >
                  <QrCode className="w-4 h-4 text-teal-400" /> Print / View QR Code Badge
                </button>
              </div>
            </div>
          ) : (
            <div className="glass-panel p-8 rounded-2xl text-center text-slate-400 text-xs">
              Select a ride pin on the GPS map to inspect telemetry & start checklist.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
