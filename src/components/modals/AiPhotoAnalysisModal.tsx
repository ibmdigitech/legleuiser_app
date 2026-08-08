import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, CheckCircle, AlertTriangle, ShieldAlert, X, Cpu, Wrench } from 'lucide-react';

export const AiPhotoAnalysisModal: React.FC = () => {
  const { aiModalPhoto, setAiModalPhoto, setNotification } = useApp();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(true);

  if (!aiModalPhoto) return null;

  const handleApplyAiFindings = () => {
    setNotification('AI Defect Analysis & Recommended Action appended to inspection checklist!');
    setAiModalPhoto(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-lg glass-panel bg-slate-900/95 p-6 rounded-3xl border border-slate-800 shadow-2xl space-y-5">
        <button
          onClick={() => setAiModalPhoto(null)}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-full bg-slate-800/80 transition"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 to-teal-500 p-0.5 flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-amber-300" />
            </div>
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-white">AI Vision Defect Detection</h3>
            <p className="text-xs text-slate-400">Analyzing Photo for {aiModalPhoto.rideName}</p>
          </div>
        </div>

        {/* Photo View with Simulated AI Bounding Box */}
        <div className="relative h-60 rounded-2xl overflow-hidden border border-slate-800 bg-slate-950">
          <img
            src={aiModalPhoto.url}
            alt="Ride Inspection Evidence"
            className="w-full h-full object-cover"
          />

          {/* AI Bounding Box Overlay */}
          <div className="absolute top-[25%] left-[30%] w-[40%] h-[40%] border-2 border-dashed border-amber-400 bg-amber-500/20 rounded-lg flex flex-col justify-between p-1.5 animate-pulse">
            <span className="text-[10px] font-bold bg-amber-500 text-slate-950 px-1.5 py-0.5 rounded self-start shadow font-mono">
              DEFECT DETECTED • 94.2%
            </span>
            <span className="text-[9px] text-amber-200 font-semibold self-end bg-slate-950/80 px-1 rounded">
              Hydraulic Hose Seepage
            </span>
          </div>

          <div className="absolute bottom-3 left-3 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-xl text-[11px] text-teal-300 border border-slate-800 flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-teal-400" /> Model: ResNet-50 ParkVision v3.2
          </div>
        </div>

        {/* Analysis Details Grid */}
        <div className="space-y-3 bg-slate-950/60 p-4 rounded-2xl border border-slate-800 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-slate-400 font-medium">Defect Classification:</span>
            <span className="font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
              Fluid Seepage / Hose Degradation
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-400 font-medium">Predicted Risk Score:</span>
            <span className="font-bold text-rose-400 flex items-center gap-1">
              <AlertTriangle className="w-3.5 h-3.5" /> High Risk (78/100)
            </span>
          </div>

          <div className="pt-2 border-t border-slate-800">
            <span className="text-slate-400 font-medium flex items-center gap-1 mb-1">
              <Wrench className="w-3.5 h-3.5 text-teal-400" /> AI Recommended Action:
            </span>
            <p className="text-slate-200 leading-relaxed bg-slate-900 p-2.5 rounded-xl border border-slate-800 text-[11px]">
              Replace primary hydraulic seal kit O-Ring (Part #HYD-221). Recalibrate restraint cylinder pressure to 210 PSI before dispatching test cycles.
            </p>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-3 pt-1">
          <button
            onClick={() => setAiModalPhoto(null)}
            className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium rounded-xl text-xs transition"
          >
            Dismiss
          </button>
          <button
            onClick={handleApplyAiFindings}
            className="flex-1 py-2.5 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-400 hover:to-teal-500 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition shadow-lg shadow-teal-500/20"
          >
            <CheckCircle className="w-4 h-4" /> Apply AI Findings To Report
          </button>
        </div>
      </div>
    </div>
  );
};
