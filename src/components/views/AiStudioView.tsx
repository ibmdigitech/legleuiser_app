import React, { useState, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Sparkles,
  Cpu,
  RefreshCw,
  ShieldCheck,
  Zap,
  Upload,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Target,
  TrendingUp,
  Brain,
  Camera,
} from 'lucide-react';

export const AiStudioView: React.FC = () => {
  const { setNotification } = useApp();
  const [selectedPresetPhoto, setSelectedPresetPhoto] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [scanLine, setScanLine] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const presetPhotos = [
    {
      title: 'Hydraulic Restraint Hose Seepage',
      url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop&q=80',
      defect: 'High Pressure Fluid Seepage at Fitting',
      confidence: 94,
      risk: 'High' as const,
      riskColor: 'text-amber-400 bg-amber-500/10 border-amber-500/40',
      riskBorder: 'border-amber-400',
      riskBg: 'bg-amber-500/20',
      recommendation: 'Replace primary O-Ring seal and retorque fitting to 210 PSI. Isolate hydraulic circuit and pressure-test to manufacturer spec before return to service.',
      sparePart: 'Hydraulic Seal Kit #HYD-221',
      bbox: { top: '20%', left: '20%', width: '50%', height: '45%' },
    },
    {
      title: 'Optical Proximity Sensor Misalignment',
      url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=80',
      defect: 'Block Brake Optical Sensor Dirt Fouling',
      confidence: 89,
      risk: 'Critical' as const,
      riskColor: 'text-rose-400 bg-rose-500/10 border-rose-500/40',
      riskBorder: 'border-rose-400',
      riskBg: 'bg-rose-500/20',
      recommendation: 'Immediate shutdown required. Clean lens face with ISO-grade alcohol wipe and re-align reflector bracket. Test beam continuity before restart.',
      sparePart: 'Omron Optical Sensor #E3Z-R61',
      bbox: { top: '15%', left: '35%', width: '40%', height: '35%' },
    },
    {
      title: 'Coaster Wheel Poly-Urethane Tread Wear',
      url: 'https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?w=600&auto=format&fit=crop&q=80',
      defect: 'Mild Poly-Urethane Tread Flat-Spotting',
      confidence: 92,
      risk: 'Medium' as const,
      riskColor: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/40',
      riskBorder: 'border-yellow-400',
      riskBg: 'bg-yellow-500/20',
      recommendation: 'Rotate wheel assembly Car 3, inspect bearing play, measure tread depth. Schedule replacement within 14-day maintenance window.',
      sparePart: 'Intamin Guide Wheel #IGW-904',
      bbox: { top: '30%', left: '15%', width: '55%', height: '40%' },
    },
  ];

  const componentRisks = [
    { name: 'HyperCoaster Main Lift Chain', risk: 82, status: 'High', color: 'bg-amber-500' },
    { name: 'Sky Titan Braking Fin Magnets', risk: 12, status: 'Low', color: 'bg-emerald-500' },
    { name: 'Ferris Wheel Main Axle Bearing', risk: 28, status: 'Low', color: 'bg-teal-500' },
    { name: 'Thunder Loop Restraint Solenoid', risk: 65, status: 'Medium', color: 'bg-yellow-500' },
    { name: 'Splash Zone Pump Seal Assembly', risk: 91, status: 'Critical', color: 'bg-rose-500' },
  ];

  const currentPhoto = uploadedImage
    ? { ...presetPhotos[0], url: uploadedImage, title: 'Uploaded Photo' }
    : presetPhotos[selectedPresetPhoto];

  const handleRunModel = () => {
    setIsProcessing(true);
    setScanLine(0);
    const interval = setInterval(() => {
      setScanLine(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 4;
      });
    }, 30);

    setTimeout(() => {
      setIsProcessing(false);
      setScanLine(0);
      clearInterval(interval);
      setNotification(
        `AI Vision Model processed ${currentPhoto.title}! Defect identified with ${currentPhoto.confidence}% confidence.`,
      );
    }, 850);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
        setNotification('Photo uploaded! Click "Run AI Vision Scan" to analyze.');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
        setNotification('Photo uploaded! Click "Run AI Vision Scan" to analyze.');
      };
      reader.readAsDataURL(file);
    }
  };

  const riskIcon = (risk: string) => {
    switch (risk) {
      case 'Critical': return <XCircle className="w-4 h-4 text-rose-400" />;
      case 'High': return <AlertTriangle className="w-4 h-4 text-amber-400" />;
      case 'Medium': return <AlertTriangle className="w-4 h-4 text-yellow-400" />;
      default: return <CheckCircle2 className="w-4 h-4 text-emerald-400" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4" /> LEG ParkVision AI Intelligence Studio
          </div>
          <h1 className="text-2xl font-extrabold text-white">AI Defect Detection & Predictive Maintenance</h1>
          <p className="text-xs text-slate-400 mt-1">
            Deep-learning computer vision models trained on amusement ride components & ASTM F24 compliance data.
          </p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <div className="flex items-center gap-2 bg-slate-900/90 px-3.5 py-2 rounded-xl border border-slate-800 text-xs text-slate-300">
            <Cpu className="w-4 h-4 text-teal-400 animate-pulse" />
            <span>Active Model: <strong className="text-white">ParkVision-v3.2-ResNet50</strong></span>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-500">
            <span className="flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> 99.1% Uptime</span>
            <span className="flex items-center gap-1"><Brain className="w-3.5 h-3.5 text-teal-400" /> 847 Models Trained</span>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Detection Sandbox — 2 cols */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl border border-slate-800 space-y-5">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-base font-extrabold text-white flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" /> Defect Detection Sandbox
            </h3>
            <div className="flex items-center gap-2 flex-wrap">
              {/* Upload button */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileInput}
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition"
              >
                <Upload className="w-3.5 h-3.5" /> Upload Photo
              </button>
              {/* Preset selectors */}
              {presetPhotos.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => { setSelectedPresetPhoto(idx); setUploadedImage(null); }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    selectedPresetPhoto === idx && !uploadedImage
                      ? 'bg-amber-400 text-slate-950 font-bold'
                      : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
                  }`}
                >
                  Sample #{idx + 1}
                </button>
              ))}
            </div>
          </div>

          {/* Image Frame */}
          <div
            onDragOver={e => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`relative h-72 rounded-2xl overflow-hidden border-2 transition-all ${
              isDragging ? 'border-teal-400 scale-[1.01]' : 'border-slate-800'
            } bg-slate-950`}
          >
            <img src={currentPhoto.url} alt={currentPhoto.title} className="w-full h-full object-cover" />

            {/* AI Bounding Box */}
            {!isProcessing && (
              <div
                className={`absolute border-2 border-dashed ${currentPhoto.riskBorder} ${currentPhoto.riskBg} rounded-xl flex items-start p-2 shadow-2xl`}
                style={currentPhoto.bbox}
              >
                <div className="flex items-center gap-1.5 flex-wrap">
                  <Target className="w-3.5 h-3.5 text-white shrink-0" />
                  <span className={`${currentPhoto.riskBorder.replace('border', 'bg').replace('/40', '')} text-slate-950 text-[10px] font-bold px-2 py-0.5 rounded shadow font-mono`}>
                    {currentPhoto.defect}
                  </span>
                  <span className="bg-slate-950/80 text-white text-[10px] font-bold px-1.5 py-0.5 rounded font-mono">
                    {currentPhoto.confidence}%
                  </span>
                </div>
              </div>
            )}

            {/* Scan line animation */}
            {isProcessing && (
              <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm">
                <div
                  className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-teal-400 to-transparent shadow-lg shadow-teal-400/50 transition-all duration-75"
                  style={{ top: `${scanLine}%` }}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-teal-400 gap-3">
                  <RefreshCw className="w-8 h-8 animate-spin" />
                  <div className="text-center">
                    <p className="text-sm font-bold tracking-wider text-white">Analyzing Photo Tensors...</p>
                    <p className="text-xs text-teal-400/70 mt-0.5">Running ResNet-50 inference pipeline</p>
                  </div>
                  <div className="flex gap-1 mt-2">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="w-1 bg-teal-400 rounded-full animate-pulse" style={{ height: `${12 + Math.random() * 16}px`, animationDelay: `${i * 0.1}s` }} />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Drag overlay */}
            {isDragging && (
              <div className="absolute inset-0 bg-teal-500/10 border-2 border-teal-400 rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <Camera className="w-10 h-10 text-teal-400 mx-auto mb-2" />
                  <p className="text-teal-300 font-bold text-sm">Drop photo to analyze</p>
                </div>
              </div>
            )}

            {/* Photo title tag */}
            <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-sm px-2.5 py-1 rounded-lg text-xs text-slate-300 font-medium border border-slate-700/60">
              {currentPhoto.title}
            </div>
          </div>

          {/* AI Result Card */}
          <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-4 text-xs">
            {/* Defect + Risk row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <span className="text-slate-400 font-bold uppercase text-[10px] block mb-1">Detected Defect</span>
                <span className="font-bold text-white text-sm leading-tight">{currentPhoto.defect}</span>
              </div>
              <div>
                <span className="text-slate-400 font-bold uppercase text-[10px] block mb-1">Risk Classification</span>
                <span className={`inline-flex items-center gap-1 font-bold text-sm px-2 py-0.5 rounded-lg border ${currentPhoto.riskColor}`}>
                  {riskIcon(currentPhoto.risk)} {currentPhoto.risk} Risk
                </span>
              </div>
              <div>
                <span className="text-slate-400 font-bold uppercase text-[10px] block mb-1">AI Confidence</span>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-slate-800 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-teal-500 to-teal-400 rounded-full transition-all duration-500"
                      style={{ width: `${currentPhoto.confidence}%` }}
                    />
                  </div>
                  <span className="font-bold text-teal-300">{currentPhoto.confidence}%</span>
                </div>
              </div>
              <div>
                <span className="text-slate-400 font-bold uppercase text-[10px] block mb-1">Spare Part</span>
                <span className="font-mono text-teal-300 font-semibold">{currentPhoto.sparePart}</span>
              </div>
            </div>

            {/* Recommendation */}
            <div className="pt-3 border-t border-slate-800">
              <span className="text-slate-400 font-semibold block mb-1.5 flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-amber-400" /> AI Generated Corrective Action Plan:
              </span>
              <p className="text-slate-200 bg-slate-900 p-3 rounded-lg border border-slate-800 leading-relaxed">
                {currentPhoto.recommendation}
              </p>
            </div>

            {/* Scan button */}
            <div className="flex justify-end pt-1">
              <button
                onClick={handleRunModel}
                disabled={isProcessing}
                className="px-5 py-2.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-2 shadow-lg shadow-amber-500/25 transition disabled:opacity-50"
              >
                <Sparkles className="w-4 h-4" />
                {isProcessing ? 'Scanning...' : 'Re-run AI Vision Scan'}
              </button>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-5">
          {/* Component Failure Prediction */}
          <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
            <h3 className="text-base font-extrabold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-teal-400" /> Component Failure Prediction
            </h3>

            <div className="space-y-3">
              {componentRisks.map((comp, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-300 font-medium truncate pr-2">{comp.name}</span>
                    <span className={`font-bold shrink-0 text-[11px] ${
                      comp.risk >= 80 ? 'text-rose-400' :
                      comp.risk >= 60 ? 'text-amber-400' :
                      comp.risk >= 30 ? 'text-yellow-400' : 'text-emerald-400'
                    }`}>
                      {comp.risk}%
                    </span>
                  </div>
                  <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${comp.color}`}
                      style={{ width: `${comp.risk}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-slate-500 font-medium">{comp.status} wear probability</p>
                </div>
              ))}
            </div>
          </div>

          {/* AI Model Stats */}
          <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
            <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
              <Brain className="w-4 h-4 text-purple-400" /> Model Performance Stats
            </h3>
            <div className="grid grid-cols-2 gap-3 text-xs">
              {[
                { label: 'Accuracy', val: '96.4%', color: 'text-emerald-400' },
                { label: 'Recall Rate', val: '94.8%', color: 'text-teal-400' },
                { label: 'False Positive', val: '1.2%', color: 'text-amber-400' },
                { label: 'Inferences/day', val: '1,847', color: 'text-purple-400' },
              ].map((s, i) => (
                <div key={i} className="bg-slate-900/80 rounded-xl p-3 border border-slate-800">
                  <p className="text-slate-500 text-[10px] uppercase font-bold mb-0.5">{s.label}</p>
                  <p className={`font-extrabold text-lg ${s.color}`}>{s.val}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

