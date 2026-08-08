import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ChecklistItem, Finding, RiskLevel, Inspection } from '../../types';
import { standardChecklistItems } from '../../data/mockData';
import { SignatureCanvas } from '../common/SignatureCanvas';
import {
  Smartphone,
  QrCode,
  CheckCircle2,
  XCircle,
  Camera,
  Sparkles,
  AlertTriangle,
  Send,
  CloudOff,
  Wifi,
  ChevronRight,
  ShieldCheck,
  FileCheck,
  Zap,
} from 'lucide-react';

export const EngineerMobileView: React.FC = () => {
  const {
    selectedPark,
    selectedRide,
    setSelectedRide,
    rides,
    workOrders,
    addInspectionReport,
    isMobileFrame,
    isOfflineMode,
    setPdfModalReport,
    setAiModalPhoto,
    setQrModalRide,
  } = useApp();

  const [selectionMode, setSelectionMode] = useState<'qr' | 'job_allocation'>('qr');
  const [selectedJobId, setSelectedJobId] = useState<string>('JOB-2026-8801');
  const [activeStep, setActiveStep] = useState<number>(1);
  const [checklist, setChecklist] = useState<ChecklistItem[]>(standardChecklistItems);
  const [weather, setWeather] = useState('Sunny, 28°C, Wind 8 km/h');
  const [engineerSignature, setEngineerSignature] = useState('');
  const [customerSignature, setCustomerSignature] = useState('');
  const [customerName, setCustomerName] = useState('David Miller');

  // Defect Finding State
  const [findingDesc, setFindingDesc] = useState('');
  const [findingSeverity, setFindingSeverity] = useState<RiskLevel>('medium');
  const [findingAction, setFindingAction] = useState('');
  const [photoUrl, setPhotoUrl] = useState('https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop&q=80');

  const parkRides = rides.filter(r => r.parkId === selectedPark.id);

  const handleChecklistStatus = (itemId: string, status: 'pass' | 'fail' | 'na') => {
    setChecklist(prev =>
      prev.map(item => (item.id === itemId ? { ...item, status } : item))
    );
  };

  const handleRunAiAnalysis = () => {
    if (selectedRide) {
      setAiModalPhoto({ url: photoUrl, rideName: selectedRide.name });
    }
  };

  const handleSubmitInspection = () => {
    if (!selectedRide) return;

    const failedItems = checklist.filter(c => c.status === 'fail');
    const overallStatus = failedItems.length > 0 ? 'passed_with_findings' : 'passed';

    const findings: Finding[] = failedItems.map((item, idx) => ({
      id: `find-${Date.now()}-${idx}`,
      findingNumber: `FND-2026-${Math.floor(100 + Math.random() * 900)}`,
      inspectionId: `insp-${Date.now()}`,
      companyId: selectedPark.companyId,
      parkId: selectedPark.id,
      parkName: selectedPark.name,
      rideId: selectedRide.id,
      rideName: selectedRide.name,
      checklistItemId: item.id,
      category: item.category || 'General',
      description: item.notes || item.description,
      photoUrl,
      aiDefectTag: 'AI Verified Seepage / Wear',
      aiConfidence: 0.94,
      severity: findingSeverity,
      status: 'open',
      recommendation: findingAction || 'Schedule maintenance replace fitting within 24h',
      recommendedAction: findingAction || 'Schedule maintenance replace fitting within 24h',
      correctiveAction: findingAction || 'Schedule maintenance replace fitting within 24h',
      responsiblePersonId: 'eng-1',
      responsiblePersonName: 'Alex Carter',
      dueDate: '2026-08-07',
      targetDate: '2026-08-07',
      createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      updatedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
    }));

    const newReport: Inspection = {
      id: `rep-${Date.now()}`,
      inspectionNumber: `REP-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      reportNumber: `REP-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      companyId: selectedPark.companyId,
      companyName: 'Universal Thrills Enterprise',
      parkId: selectedPark.id,
      parkName: selectedPark.name,
      rideId: selectedRide.id,
      rideName: selectedRide.name,
      templateId: 'tpl-001',
      templateVersion: '1.0',
      engineerId: 'eng-1',
      engineerName: 'Alex Carter',
      status: 'submitted',
      assignedDate: new Date().toISOString().slice(0, 10),
      scheduledDate: new Date().toISOString().slice(0, 10),
      weather,
      inspectionDate: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      gps: { lat: selectedRide.coordinates?.lat || 0, lng: selectedRide.coordinates?.lng || 0 },
      checklist,
      findings: findings as Finding[],
      overallStatus,
      riskLevel: failedItems.length > 0 ? findingSeverity : 'pass',
      recommendedActions: [findingAction || 'Routine daily inspection completed.'],
      engineerSignature: engineerSignature || 'Alex Carter',
      customerSignature: customerSignature || 'David Miller',
      customerName,
      photos: [],
      notes: '',
      supervisorApproved: false,
      isOfflineSync: isOfflineMode,
      syncStatus: 'synced',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    addInspectionReport(newReport);
    setPdfModalReport(newReport);
    setActiveStep(1);
  };

  const renderContent = () => (
    <div className="space-y-5">
      {/* Mobile Top App Bar */}
      <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-1.5 text-teal-400 text-xs font-bold uppercase tracking-wider">
            <Smartphone className="w-4 h-4" /> Mobile Field App
          </div>
          <h2 className="text-base font-extrabold text-white">Digital Inspection Workflow</h2>
        </div>
        <div className="flex items-center gap-2">
          {isOfflineMode ? (
            <span className="bg-amber-500/20 text-amber-400 text-[10px] font-bold px-2 py-0.5 rounded-full border border-amber-500/30 flex items-center gap-1">
              <CloudOff className="w-3 h-3" /> Offline Mode
            </span>
          ) : (
            <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-500/30 flex items-center gap-1">
              <Wifi className="w-3 h-3" /> Cloud Sync Active
            </span>
          )}
        </div>
      </div>

      {/* Progress Steps Indicator Bar */}
      <div className="flex items-center justify-between bg-slate-900/60 p-2 rounded-2xl border border-slate-800 text-xs">
        {[
          { num: 1, label: 'Select Ride' },
          { num: 2, label: '24-Point Checklist' },
          { num: 3, label: 'AI Camera' },
          { num: 4, label: 'Findings' },
          { num: 5, label: 'Signatures' },
        ].map(step => (
          <button
            key={step.num}
            onClick={() => setActiveStep(step.num)}
            className={`flex flex-col items-center gap-0.5 flex-1 py-1 rounded-xl transition ${
              activeStep === step.num
                ? 'bg-teal-500 text-slate-950 font-bold shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <span className="text-[11px] font-mono">{step.num}</span>
            <span className="text-[10px] hidden sm:inline">{step.label}</span>
          </button>
        ))}
      </div>

      {/* STEP 1: Ride Selection / QR Code Scan / Job Allocation */}
      {activeStep === 1 && (
        <div className="space-y-4 animate-fade-in">
          <div className="glass-panel p-5 rounded-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-teal-400" /> Start Inspection
              </h3>

              {/* Mode Toggle Pills: QR Code vs Job Allocation */}
              <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-[11px]">
                <button
                  onClick={() => setSelectionMode('qr')}
                  className={`px-2.5 py-1 rounded-lg font-semibold transition ${
                    selectionMode === 'qr'
                      ? 'bg-teal-500 text-slate-950 font-bold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  QR Code
                </button>
                <button
                  onClick={() => setSelectionMode('job_allocation')}
                  className={`px-2.5 py-1 rounded-lg font-semibold transition ${
                    selectionMode === 'job_allocation'
                      ? 'bg-teal-500 text-slate-950 font-bold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Job Number Allocation
                </button>
              </div>
            </div>

            {selectionMode === 'qr' ? (
              <>
                {/* QR Scan Button */}
                <button
                  onClick={() => setQrModalRide(selectedRide || parkRides[0])}
                  className="w-full py-3 bg-gradient-to-r from-teal-500 to-navy-800 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 border border-teal-500/30 shadow-lg hover:brightness-110 transition"
                >
                  <QrCode className="w-4 h-4 text-teal-300" /> Scan Ride QR Code Badge
                </button>

                <div className="relative text-center text-xs text-slate-500">
                  <span className="bg-slate-900 px-2 relative z-10 font-bold">OR SELECT RIDE MANUALLY</span>
                  <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-800" /></div>
                </div>

                {/* Rides List */}
                <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                  {parkRides.map(ride => (
                    <div
                      key={ride.id}
                      onClick={() => setSelectedRide(ride)}
                      className={`p-3 rounded-xl border transition cursor-pointer flex items-center justify-between ${
                        selectedRide?.id === ride.id
                          ? 'bg-teal-500/10 border-teal-500 text-white'
                          : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div>
                        <h4 className="text-xs font-bold">{ride.name}</h4>
                        <p className="text-[10px] text-slate-400">{ride.category} • QR: {ride.qrCodeId}</p>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 font-mono text-teal-300">
                        Serial: {ride.serialNumber}
                      </span>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <>
                {/* Job Allocation Number Search & Dispatch Mode */}
                <div className="space-y-3">
                  <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-xs text-amber-300 font-medium">
                    Select an allocated Job Number assigned by your Supervisor to initiate the inspection.
                  </div>

                  <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                    {workOrders.map(wo => {
                      const matchedRide = rides.find(r => r.id === wo.rideId);
                      const isSelected = selectedJobId === wo.jobId;

                      return (
                        <div
                          key={wo.id}
                          onClick={() => {
                            setSelectedJobId(wo.jobId);
                            if (matchedRide) setSelectedRide(matchedRide);
                          }}
                          className={`p-3 rounded-xl border transition cursor-pointer space-y-1.5 ${
                            isSelected
                              ? 'bg-teal-500/10 border-teal-500 ring-2 ring-teal-500/30 text-white'
                              : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-xs font-extrabold text-teal-400">
                              {wo.jobId}
                            </span>
                            <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-slate-800 text-amber-300">
                              Priority: {wo.priority}
                            </span>
                          </div>

                          <div>
                            <h4 className="text-xs font-bold text-slate-100">{wo.rideName}</h4>
                            <p className="text-[11px] text-slate-400 mt-0.5">{wo.description}</p>
                          </div>

                          <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-800/80">
                            <span>Est. Time: {wo.estimatedHours}h</span>
                            <span>Target: {wo.targetDate}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </div>

          <button
            onClick={() => setActiveStep(2)}
            disabled={!selectedRide}
            className="w-full py-3 bg-teal-500 hover:bg-teal-400 disabled:opacity-50 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg transition"
          >
            Proceed to 24-Point Checklist <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* STEP 2: 24-Point Categorized Safety Checklist */}
      {activeStep === 2 && (
        <div className="space-y-4 animate-fade-in">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-teal-400" /> 24-Point Safety Checklist Audit
            </h3>
            <span className="text-xs text-slate-400">
              {checklist.filter(c => c.status).length}/{checklist.length} Completed
            </span>
          </div>

          <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
            {checklist.map((item, idx) => (
              <div
                key={item.id}
                className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold text-teal-400 uppercase tracking-wider">
                      {idx + 1}. {item.category}
                    </span>
                    <h4 className="text-xs font-bold text-slate-100">{item.title}</h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">{item.description}</p>
                  </div>
                </div>

                {/* Pass / Fail / NA Action Controls */}
                <div className="flex items-center gap-2 pt-1">
                  <button
                    onClick={() => handleChecklistStatus(item.id, 'pass')}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1 transition ${
                      item.status === 'pass'
                        ? 'bg-emerald-500 text-slate-950 shadow-md'
                        : 'bg-slate-800 text-slate-400 hover:text-emerald-400'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" /> PASS
                  </button>

                  <button
                    onClick={() => handleChecklistStatus(item.id, 'fail')}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1 transition ${
                      item.status === 'fail'
                        ? 'bg-rose-500 text-white shadow-md animate-pulse'
                        : 'bg-slate-800 text-slate-400 hover:text-rose-400'
                    }`}
                  >
                    <XCircle className="w-3.5 h-3.5" /> FAIL
                  </button>

                  <button
                    onClick={() => handleChecklistStatus(item.id, 'na')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                      item.status === 'na'
                        ? 'bg-slate-700 text-white'
                        : 'bg-slate-800 text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    N/A
                  </button>
                </div>

                {/* Checkpoint Photo Proof Attachment Section */}
                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-2">
                  {item.photoUrl ? (
                    <div className="flex items-center gap-2.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800 flex-1">
                      <img src={item.photoUrl} alt="Checkpoint proof" className="w-9 h-9 rounded-lg object-cover border border-slate-700" />
                      <div className="flex-1 truncate">
                        <span className="text-[10px] font-bold text-teal-400 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-teal-400" /> Photo Evidence Attached
                        </span>
                        <span className="text-[9px] text-slate-400 block truncate">Verification timestamped</span>
                      </div>
                      <button
                        onClick={() => {
                          setAiModalPhoto({ url: item.photoUrl!, rideName: `${selectedRide?.name || 'Ride'} (${item.title})` });
                        }}
                        className="px-2 py-1 bg-amber-400/20 hover:bg-amber-400/30 text-amber-300 border border-amber-400/30 rounded-lg text-[10px] font-bold flex items-center gap-1 transition"
                      >
                        <Sparkles className="w-3 h-3 text-amber-400" /> AI Scan
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        const samplePhotos = [
                          'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop&q=80',
                          'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=80',
                          'https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?w=600&auto=format&fit=crop&q=80',
                        ];
                        const picked = samplePhotos[idx % samplePhotos.length];
                        setChecklist(prev =>
                          prev.map(c => (c.id === item.id ? { ...c, photoUrl: picked } : c))
                        );
                      }}
                      className="w-full py-1.5 bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-teal-300 border border-dashed border-slate-700 rounded-xl text-[11px] font-semibold flex items-center justify-center gap-1.5 transition"
                    >
                      <Camera className="w-3.5 h-3.5 text-teal-400" /> Attach Checkpoint Photo Proof
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setActiveStep(1)}
              className="py-3 px-4 bg-slate-800 text-slate-300 font-medium rounded-xl text-xs"
            >
              Back
            </button>
            <button
              onClick={() => setActiveStep(3)}
              className="flex-1 py-3 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg transition"
            >
              Camera & AI Vision <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Camera & AI Photo Defect Detection */}
      {activeStep === 3 && (
        <div className="space-y-4 animate-fade-in">
          <div className="glass-panel p-5 rounded-2xl space-y-4">
            <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
              <Camera className="w-4 h-4 text-teal-400" /> Photo Evidence & AI Vision Analysis
            </h3>

            {/* Photo Preview & Camera Trigger */}
            <div className="relative h-48 rounded-xl overflow-hidden border border-slate-800 bg-slate-950 group">
              <img src={photoUrl} alt="Inspection evidence" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-slate-950/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <span className="text-xs text-white bg-slate-900/90 px-3 py-1.5 rounded-xl border border-slate-700 font-bold">
                  Tap to retake photo
                </span>
              </div>
            </div>

            {/* AI Vision Scan Button */}
            <button
              onClick={handleRunAiAnalysis}
              className="w-full py-3 bg-gradient-to-r from-amber-400 to-teal-500 hover:from-amber-300 hover:to-teal-400 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-amber-400/20 transition"
            >
              <Sparkles className="w-4 h-4 text-slate-950" /> Run AI Defect Detection Model
            </button>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setActiveStep(2)}
              className="py-3 px-4 bg-slate-800 text-slate-300 font-medium rounded-xl text-xs"
            >
              Back
            </button>
            <button
              onClick={() => setActiveStep(4)}
              className="flex-1 py-3 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg transition"
            >
              Findings & Actions <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: Findings & Recommended Actions */}
      {activeStep === 4 && (
        <div className="space-y-4 animate-fade-in">
          <div className="glass-panel p-5 rounded-2xl space-y-4">
            <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" /> Defect Findings & Corrective Action
            </h3>

            {/* Risk Severity Rating */}
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-2">Select Risk Level Rating</label>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { id: 'critical', label: 'Critical', color: 'bg-rose-500/20 text-rose-400 border-rose-500/40' },
                  { id: 'high', label: 'High', color: 'bg-amber-500/20 text-amber-400 border-amber-500/40' },
                  { id: 'medium', label: 'Medium', color: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40' },
                  { id: 'low', label: 'Low', color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40' },
                ].map(r => (
                  <button
                    key={r.id}
                    onClick={() => setFindingSeverity(r.id as RiskLevel)}
                    className={`py-2 rounded-xl text-xs font-bold border transition ${r.color} ${
                      findingSeverity === r.id ? 'ring-2 ring-teal-400 scale-105' : 'opacity-70'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Finding Description</label>
              <textarea
                value={findingDesc}
                onChange={e => setFindingDesc(e.target.value)}
                placeholder="e.g. Hydraulic line seepage at secondary restraint arm."
                rows={2}
                className="w-full bg-slate-900 border border-slate-700/80 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-teal-500"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Recommended Action & Spare Parts</label>
              <input
                type="text"
                value={findingAction}
                onChange={e => setFindingAction(e.target.value)}
                placeholder="e.g. Replace O-ring fitting kit #HYD-221"
                className="w-full bg-slate-900 border border-slate-700/80 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-teal-500"
              />
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setActiveStep(3)}
              className="py-3 px-4 bg-slate-800 text-slate-300 font-medium rounded-xl text-xs"
            >
              Back
            </button>
            <button
              onClick={() => setActiveStep(5)}
              className="flex-1 py-3 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg transition"
            >
              Digital Signatures <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 5: Dual Digital Signatures */}
      {activeStep === 5 && (
        <div className="space-y-4 animate-fade-in">
          <div className="glass-panel p-5 rounded-2xl space-y-4">
            <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
              <FileCheck className="w-4 h-4 text-teal-400" /> Digital Signatures & Sign-off
            </h3>

            {/* Engineer Signature */}
            <SignatureCanvas
              label="Lead Inspector Signature (Alex Carter)"
              onSaveSignature={setEngineerSignature}
            />

            {/* Customer Signature */}
            <div className="pt-2">
              <label className="text-xs font-semibold text-slate-300 block mb-1">Park Customer / Representative Name</label>
              <input
                type="text"
                value={customerName}
                onChange={e => setCustomerName(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700/80 rounded-xl p-2.5 text-xs text-white mb-2"
              />
              <SignatureCanvas
                label="Customer / Operations Signature"
                onSaveSignature={setCustomerSignature}
              />
            </div>
          </div>

          {/* Submit Final Button */}
          <button
            onClick={handleSubmitInspection}
            className="w-full py-4 bg-gradient-to-r from-teal-500 via-teal-400 to-navy-800 hover:brightness-110 text-slate-950 font-extrabold rounded-2xl text-sm flex items-center justify-center gap-2 shadow-xl shadow-teal-500/25 transition animate-pulse-slow"
          >
            <Send className="w-4 h-4" /> Submit Report & Generate PDF Certificate
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {isMobileFrame ? (
        <div className="flex justify-center py-4">
          <div className="phone-frame bg-slate-950 text-slate-100 flex flex-col">
            <div className="phone-notch" />
            <div className="flex-1 overflow-y-auto p-4 pt-8">{renderContent()}</div>
          </div>
        </div>
      ) : (
        renderContent()
      )}
    </div>
  );
};
