import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, Cpu, AlertTriangle, CheckCircle2, RefreshCw, Wrench, ShieldCheck, Zap } from 'lucide-react';

export const AiStudioView: React.FC = () => {
  const { setNotification } = useApp();
  const [selectedPresetPhoto, setSelectedPresetPhoto] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);

  const presetPhotos = [
    {
      title: 'Hydraulic Restraint Hose Seepage',
      url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop&q=80',
      defect: 'High Pressure Fluid Seepage at Fitting',
      confidence: '94.2%',
      risk: 'High',
      recommendation: 'Replace primary O-Ring seal and retorque fitting to 210 PSI.',
      sparePart: 'Hydraulic Seal Kit #HYD-221',
    },
    {
      title: 'Optical Proximity Sensor Misalignment',
      url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=80',
      defect: 'Block Brake Optical Sensor Dirt Fouling',
      confidence: '89.7%',
      risk: 'Critical',
      recommendation: 'Clean lens face with alcohol wipe and re-align reflector bracket.',
      sparePart: 'Omron Optical Sensor #E3Z-R61',
    },
    {
      title: 'Coaster Wheel Poly-Urethane Tread Wear',
      url: 'https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?w=600&auto=format&fit=crop&q=80',
      defect: 'Mild Poly-Urethane Tread Flat-Spotting',
      confidence: '92.1%',
      risk: 'Medium',
      recommendation: 'Rotate wheel assembly Car 3 and inspect bearing play.',
      sparePart: 'Intamin Guide Wheel #IGW-904',
    },
  ];

  const currentPhoto = presetPhotos[selectedPresetPhoto];

  const handleRunModel = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setNotification(`AI Vision Model processed ${currentPhoto.title}! Defect identified with ${currentPhoto.confidence} confidence.`);
    }, 600);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* AI Studio Header */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4" /> LEG ParkVision AI Intelligence Studio
          </div>
          <h1 className="text-2xl font-extrabold text-white">AI Defect Detection & Predictive Maintenance</h1>
          <p className="text-xs text-slate-400 mt-1">
            Deep-learning computer vision models trained specifically on amusement ride components & ASTM F24 compliance data.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-900/90 px-3.5 py-2 rounded-xl border border-slate-800 text-xs text-slate-300">
          <Cpu className="w-4 h-4 text-teal-400 animate-pulse" />
          <span>Active Model: <strong className="text-white">ParkVision-v3.2-ResNet50</strong></span>
        </div>
      </div>

      {/* Main AI Sandbox Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Photo Vision Analysis Studio (2 Cols) */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl border border-slate-800 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-white flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" /> Defect Detection Sandbox
            </h3>

            <div className="flex gap-2">
              {presetPhotos.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedPresetPhoto(idx)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                    selectedPresetPhoto === idx
                      ? 'bg-amber-400 text-slate-950 font-bold'
                      : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
                  }`}
                >
                  Sample #{idx + 1}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Image Frame with AI Overlay */}
          <div className="relative h-72 rounded-2xl overflow-hidden border border-slate-800 bg-slate-950">
            <img src={currentPhoto.url} alt={currentPhoto.title} className="w-full h-full object-cover" />

            {/* AI Bounding Box */}
            <div className="absolute top-[20%] left-[25%] w-[45%] h-[45%] border-2 border-dashed border-amber-400 bg-amber-500/20 rounded-xl flex items-start p-2 shadow-2xl">
              <span className="bg-amber-500 text-slate-950 text-[10px] font-bold px-2 py-0.5 rounded shadow font-mono">
                {currentPhoto.defect} ({currentPhoto.confidence})
              </span>
            </div>

            {isProcessing && (
              <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex flex-col items-center justify-center text-teal-400 gap-2">
                <RefreshCw className="w-8 h-8 animate-spin" />
                <span className="text-xs font-bold tracking-wider">Analyzing Photo Tensors...</span>
              </div>
            )}
          </div>

          {/* AI Result Card */}
          <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-slate-400 font-bold uppercase text-[10px] block">Detected Defect</span>
                <span className="font-bold text-amber-400 text-sm">{currentPhoto.defect}</span>
              </div>
              <div>
                <span className="text-slate-400 font-bold uppercase text-[10px] block">Risk Classification</span>
                <span className="font-bold text-rose-400 text-sm">{currentPhoto.risk} Risk Level</span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800">
              <span className="text-slate-400 font-semibold block mb-1">AI Generated Maintenance Action:</span>
              <p className="text-slate-200 bg-slate-900 p-3 rounded-lg border border-slate-800 leading-relaxed">
                {currentPhoto.recommendation}
              </p>
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-slate-400 font-medium">Suggested Spare Part: <strong className="text-teal-300 font-mono">{currentPhoto.sparePart}</strong></span>
              <button
                onClick={handleRunModel}
                className="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-lg transition"
              >
                <Sparkles className="w-4 h-4" /> Re-run AI Vision Scan
              </button>
            </div>
          </div>
        </div>

        {/* Predictive Maintenance & Component Matrix */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-base font-extrabold text-white flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-teal-400" /> Component Failure Prediction
          </h3>

          <div className="space-y-3 text-xs">
            <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800 space-y-1">
              <div className="flex justify-between font-bold">
                <span className="text-white">HyperCoaster Main Lift Chain</span>
                <span className="text-amber-400">82% Wear Risk</span>
              </div>
              <p className="text-[11px] text-slate-400">Estimated remaining cycles: ~450 trips before required lube service.</p>
            </div>

            <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800 space-y-1">
              <div className="flex justify-between font-bold">
                <span className="text-white">Sky Titan Drop Braking Fins</span>
                <span className="text-emerald-400">12% Low Risk</span>
              </div>
              <p className="text-[11px] text-slate-400">Magnetic clearance optimal. Next inspection in 30 days.</p>
            </div>

            <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800 space-y-1">
              <div className="flex justify-between font-bold">
                <span className="text-white">Ferris Wheel Main Axle Bearing</span>
                <span className="text-teal-400">28% Low Risk</span>
              </div>
              <p className="text-[11px] text-slate-400">Acoustic vibration normal. Operating within zero-fault specs.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
