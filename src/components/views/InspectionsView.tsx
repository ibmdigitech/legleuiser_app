import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SignatureModal } from '../modals/SignatureModal';
import {
  CheckCircle2,
  XCircle,
  AlertCircle,
  Camera,
  Mic,
  MessageSquare,
  Save,
  Send,
  Wrench,
  Zap,
  Activity,
  Droplets,
  ShieldAlert,
  Server,
  PenLine,
} from 'lucide-react';

const CATEGORIES = [
  { id: 'mechanical', name: 'Mechanical Systems', icon: Wrench, count: 6 },
  { id: 'electrical', name: 'Electrical & Power', icon: Zap, count: 5 },
  { id: 'structural', name: 'Structural Integrity', icon: Activity, count: 4 },
  { id: 'hydraulic', name: 'Hydraulics & Pneumatics', icon: Droplets, count: 3 },
  { id: 'sensors', name: 'Sensors & Limits', icon: Activity, count: 3 },
  { id: 'plc', name: 'PLC & Control Systems', icon: Server, count: 2 },
  { id: 'safety', name: 'Emergency & Restraints', icon: ShieldAlert, count: 4 },
];

export const InspectionsView: React.FC = () => {
  const { setNotification } = useApp();
  const [activeCategory, setActiveCategory] = useState('mechanical');
  const [showSignatureModal, setShowSignatureModal] = useState(false);
  const [isSigned, setIsSigned] = useState(false);

  const handleSignSave = (_eng: string, _cust: string) => {
    setIsSigned(true);
    setNotification('Inspection certified! Digital signatures captured and report finalized.');
  };
  
  const checklistItems = [
    { id: 'M-1', cat: 'mechanical', title: 'Main Drive Motor Assembly', type: 'boolean', required: true },
    { id: 'M-2', cat: 'mechanical', title: 'Gearbox Oil Levels & Seals', type: 'measurement', expected: '85-95%', unit: '%' },
    { id: 'M-3', cat: 'mechanical', title: 'Primary Bearing Vibration', type: 'measurement', expected: '< 4.5 mm/s', unit: 'mm/s' },
    { id: 'M-4', cat: 'mechanical', title: 'Brake Pad Thickness', type: 'measurement', expected: '> 12mm', unit: 'mm' },
    { id: 'E-1', cat: 'electrical', title: 'Main Busbar Connections', type: 'boolean', required: true },
    { id: 'E-2', cat: 'electrical', title: 'Emergency Stop Circuit Continuity', type: 'boolean', required: true },
  ];

  return (
    <div className="flex flex-col h-full overflow-hidden animate-fade-in-up">
      {/* Header */}
      <div className="shrink-0 bg-white border-b border-leg-slate-200 p-4 lg:px-6 flex flex-col md:flex-row justify-between md:items-center gap-4 z-20 shadow-sm">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <span className="bg-leg-teal/10 text-leg-teal px-2 py-1 rounded text-xs font-bold tracking-wider">INS-2026-00452</span>
            <span className="bg-leg-warning/10 text-leg-warning px-2 py-1 rounded text-xs font-bold tracking-wider">IN PROGRESS</span>
          </div>
          <h1 className="text-xl font-bold text-leg-navy">Tower Crane TC-204 Inspection</h1>
          <p className="text-xs text-leg-slate-500 font-medium mt-0.5">Alton Kingdom • Engineer: Alex Carter</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="btn btn-secondary text-sm">
            <Save className="w-4 h-4" /> Save Draft
          </button>
          {isSigned ? (
            <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400 text-sm font-bold">
              <CheckCircle2 className="w-4 h-4" /> Certified & Signed
            </div>
          ) : (
            <button
              onClick={() => setShowSignatureModal(true)}
              className="btn btn-primary text-sm bg-leg-success hover:bg-leg-success/90 shadow-leg-success/20 border-leg-success"
            >
              <Send className="w-4 h-4" /> Submit & Sign
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 min-h-0 flex overflow-hidden bg-leg-slate-50">
        
        {/* LEFT: Navigation */}
        <div className="w-64 shrink-0 bg-white border-r border-leg-slate-200 overflow-y-auto scrollbar-thin flex flex-col z-10 hidden md:flex">
          <div className="p-4 border-b border-leg-slate-100">
            <h3 className="text-xs font-bold text-leg-slate-500 uppercase tracking-wider">Checklist Categories</h3>
          </div>
          <div className="flex-1 p-2 space-y-1">
            {CATEGORIES.map(cat => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors text-left ${
                    isActive ? 'bg-leg-teal/10 text-leg-teal' : 'hover:bg-leg-slate-50 text-leg-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-leg-teal' : 'text-leg-slate-400'}`} />
                    <span className="text-sm font-semibold">{cat.name}</span>
                  </div>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                    isActive ? 'bg-leg-teal/20' : 'bg-leg-slate-100 text-leg-slate-500'
                  }`}>
                    0/{cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* CENTER: Checklist Forms */}
        <div className="flex-1 overflow-y-auto scrollbar-thin p-4 lg:p-8 bg-leg-slate-50/50">
          <div className="max-w-4xl mx-auto space-y-6">
            
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-white border border-leg-slate-200 shadow-sm flex items-center justify-center">
                <Wrench className="w-5 h-5 text-leg-navy" />
              </div>
              <h2 className="text-2xl font-bold text-leg-navy">Mechanical Systems</h2>
            </div>

            {checklistItems.filter(i => i.cat === activeCategory).map(item => (
              <div key={item.id} className="card glass-panel p-5 border-l-4 border-l-leg-slate-300 hover:border-l-leg-teal transition-all">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-base font-bold text-leg-navy flex items-center gap-2">
                      <span className="text-xs text-leg-slate-400 bg-leg-slate-100 px-1.5 py-0.5 rounded">{item.id}</span>
                      {item.title}
                      {item.required && <span className="text-leg-danger">*</span>}
                    </h3>
                    <p className="text-xs text-leg-slate-500 mt-1">Verify condition and operational integrity.</p>
                  </div>
                  
                  {/* Status Pills */}
                  <div className="flex items-center gap-2 bg-leg-slate-50 p-1 rounded-lg border border-leg-slate-200">
                    <button className="px-3 py-1.5 rounded text-xs font-bold text-leg-slate-500 hover:bg-leg-success hover:text-white transition-colors flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Pass
                    </button>
                    <button className="px-3 py-1.5 rounded text-xs font-bold text-leg-slate-500 hover:bg-leg-danger hover:text-white transition-colors flex items-center gap-1">
                      <XCircle className="w-3.5 h-3.5" /> Fail
                    </button>
                    <button className="px-3 py-1.5 rounded text-xs font-bold text-leg-slate-500 hover:bg-leg-warning hover:text-white transition-colors flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> Obs
                    </button>
                    <button className="px-3 py-1.5 rounded text-xs font-bold text-leg-slate-500 hover:bg-leg-slate-200 transition-colors">
                      N/A
                    </button>
                  </div>
                </div>

                {item.type === 'measurement' && (
                  <div className="flex items-center gap-4 mb-4 bg-white p-3 rounded-xl border border-leg-slate-100 shadow-inner">
                    <div className="flex-1">
                      <label className="text-[10px] font-bold text-leg-slate-400 uppercase tracking-wider block mb-1">Expected</label>
                      <div className="text-sm font-semibold text-leg-slate-700">{item.expected}</div>
                    </div>
                    <div className="flex-1">
                      <label className="text-[10px] font-bold text-leg-slate-400 uppercase tracking-wider block mb-1">Actual Measurement</label>
                      <div className="relative">
                        <input type="text" className="input py-1.5 pr-8 text-sm w-full" placeholder="Enter value..." />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-leg-slate-400">{item.unit}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Evidence & Notes */}
                <div className="flex items-center justify-between border-t border-leg-slate-100 pt-3 mt-2">
                  <div className="flex items-center gap-2">
                    <button className="p-2 text-leg-slate-400 hover:text-leg-teal hover:bg-leg-teal/10 rounded-lg transition-colors flex items-center gap-1.5 text-xs font-semibold">
                      <Camera className="w-4 h-4" /> Photo
                    </button>
                    <button className="p-2 text-leg-slate-400 hover:text-leg-teal hover:bg-leg-teal/10 rounded-lg transition-colors flex items-center gap-1.5 text-xs font-semibold">
                      <Mic className="w-4 h-4" /> Audio Note
                    </button>
                  </div>
                  <button className="p-2 text-leg-slate-400 hover:text-leg-navy hover:bg-leg-slate-100 rounded-lg transition-colors flex items-center gap-1.5 text-xs font-semibold">
                    <MessageSquare className="w-4 h-4" /> Add Note
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: Summary / Progress */}
        <div className="w-80 shrink-0 bg-white border-l border-leg-slate-200 overflow-y-auto scrollbar-thin p-5 flex flex-col z-10 hidden lg:flex">
          <h3 className="text-sm font-bold text-leg-navy mb-4">Inspection Progress</h3>
          
          <div className="mb-6">
            <div className="flex justify-between items-end mb-2">
              <span className="text-3xl font-extrabold text-leg-teal">0%</span>
              <span className="text-xs font-bold text-leg-slate-500 mb-1">0 of 27 Items</span>
            </div>
            <div className="w-full h-2 bg-leg-slate-100 rounded-full overflow-hidden">
              <div className="w-0 h-full bg-leg-teal rounded-full" />
            </div>
          </div>

          <div className="space-y-3">
            <div className="bg-leg-slate-50 p-3 rounded-xl border border-leg-slate-200">
              <span className="text-xs font-bold text-leg-slate-500 uppercase tracking-wider block mb-1">Findings Summary</span>
              <div className="flex justify-between items-center text-sm">
                <span className="text-leg-danger font-semibold">0 Critical</span>
                <span className="text-leg-warning font-semibold">0 Obs</span>
              </div>
            </div>
          </div>

          <div className="mt-8 flex-1">
            <h4 className="text-xs font-bold text-leg-slate-500 uppercase tracking-wider mb-3">Required Actions</h4>
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl flex gap-3 text-amber-700">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <p className="text-xs font-medium">Please complete all 27 required checklist items before submitting.</p>
            </div>
          </div>

          {/* Sign & Certify CTA */}
          <div className="mt-5">
            {isSigned ? (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-2 text-emerald-700">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <div>
                  <p className="text-xs font-bold">Report Certified</p>
                  <p className="text-[11px]">Both signatures captured.</p>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setShowSignatureModal(true)}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-leg-navy text-white font-bold rounded-xl text-sm hover:bg-leg-navy/90 transition shadow-sm"
              >
                <PenLine className="w-4 h-4" /> Digital Signatures
              </button>
            )}
          </div>

        </div>
      </div>

      {/* Signature Modal */}
      <SignatureModal
        isOpen={showSignatureModal}
        onClose={() => setShowSignatureModal(false)}
        onSave={handleSignSave}
        inspectionNumber="INS-2026-00452"
        rideName="Tower Crane TC-204"
      />
    </div>
  );
};
