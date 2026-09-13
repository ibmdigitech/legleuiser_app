import React, { useRef, useState, useEffect, useCallback } from 'react';
import { PenLine, Trash2, Check, X, Download, ShieldCheck } from 'lucide-react';

interface SignatureModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (engineerSignature: string, customerSignature: string) => void;
  inspectionNumber?: string;
  rideName?: string;
}

interface CanvasPadProps {
  label: string;
  role: string;
  color: string;
  onSign: (dataUrl: string) => void;
  onClear: () => void;
  isSigned: boolean;
}

const CanvasPad: React.FC<CanvasPadProps> = ({ label, role, color, onSign, onClear, isSigned }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const [hasDrawn, setHasDrawn] = useState(false);

  const getPos = (e: MouseEvent | TouchEvent, canvas: HTMLCanvasElement) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    if ('touches' in e && e.touches.length > 0) {
      return {
        x: (e.touches[0].clientX - rect.left) * scaleX,
        y: (e.touches[0].clientY - rect.top) * scaleY,
      };
    }
    if ('clientX' in e) {
      return {
        x: (e.clientX - rect.left) * scaleX,
        y: (e.clientY - rect.top) * scaleY,
      };
    }
    return null;
  };

  const startDrawing = useCallback((e: MouseEvent | TouchEvent) => {
    e.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;
    isDrawingRef.current = true;
    const pos = getPos(e, canvas);
    lastPosRef.current = pos;
  }, []);

  const draw = useCallback(
    (e: MouseEvent | TouchEvent) => {
      e.preventDefault();
      if (!isDrawingRef.current) return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const pos = getPos(e, canvas);
      if (!pos || !lastPosRef.current) return;

      ctx.beginPath();
      ctx.moveTo(lastPosRef.current.x, lastPosRef.current.y);
      ctx.lineTo(pos.x, pos.y);
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.5;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();
      lastPosRef.current = pos;
      setHasDrawn(true);
    },
    [color],
  );

  const stopDrawing = useCallback(() => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPosRef.current = null;
    const canvas = canvasRef.current;
    if (canvas) {
      onSign(canvas.toDataURL());
    }
  }, [onSign]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseleave', stopDrawing);
    canvas.addEventListener('touchstart', startDrawing, { passive: false });
    canvas.addEventListener('touchmove', draw, { passive: false });
    canvas.addEventListener('touchend', stopDrawing);

    return () => {
      canvas.removeEventListener('mousedown', startDrawing);
      canvas.removeEventListener('mousemove', draw);
      canvas.removeEventListener('mouseup', stopDrawing);
      canvas.removeEventListener('mouseleave', stopDrawing);
      canvas.removeEventListener('touchstart', startDrawing);
      canvas.removeEventListener('touchmove', draw);
      canvas.removeEventListener('touchend', stopDrawing);
    };
  }, [startDrawing, draw, stopDrawing]);

  const handleClear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
    onClear();
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">{label}</p>
          <p className="text-[11px] text-slate-500 font-medium">{role}</p>
        </div>
        <div className="flex items-center gap-2">
          {isSigned && (
            <span className="flex items-center gap-1 text-emerald-400 text-xs font-bold">
              <Check className="w-3.5 h-3.5" /> Signed
            </span>
          )}
          <button
            onClick={handleClear}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 transition"
            title="Clear Signature"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div
        className={`relative rounded-xl border-2 transition-all overflow-hidden ${
          isSigned
            ? 'border-emerald-500/60 shadow-lg shadow-emerald-500/10'
            : hasDrawn
              ? 'border-teal-500/40'
              : 'border-dashed border-slate-600 hover:border-teal-500/60'
        } bg-slate-950`}
      >
        <canvas
          ref={canvasRef}
          width={500}
          height={140}
          className="w-full h-32 cursor-crosshair touch-none block"
        />
        {!hasDrawn && (
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none gap-1">
            <PenLine className="w-6 h-6 text-slate-600" />
            <p className="text-xs text-slate-600 font-medium">Sign here</p>
          </div>
        )}
        {/* Baseline */}
        <div className="absolute bottom-8 left-6 right-6 border-b border-dashed border-slate-700 pointer-events-none" />
      </div>
    </div>
  );
};

export const SignatureModal: React.FC<SignatureModalProps> = ({
  isOpen,
  onClose,
  onSave,
  inspectionNumber = 'INSP-2026-001',
  rideName = 'Sky Titan Drop Tower',
}) => {
  const [engineerSig, setEngineerSig] = useState('');
  const [customerSig, setCustomerSig] = useState('');

  if (!isOpen) return null;

  const handleSave = () => {
    onSave(engineerSig, customerSig);
    onClose();
  };

  const bothSigned = !!engineerSig && !!customerSig;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-lg animate-fade-in">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-950 to-slate-900 border-b border-slate-800 px-6 py-5 flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-teal-400" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-white">Digital Signature Capture</h2>
              <p className="text-xs text-slate-400 mt-0.5 font-medium">
                {inspectionNumber} — {rideName}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Notice */}
        <div className="mx-6 mt-5 p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-start gap-2 text-xs">
          <PenLine className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
          <p className="text-amber-200/80">
            Both signatures are required to finalize and certify this inspection report. Sign using
            your mouse or touch screen on the pads below.
          </p>
        </div>

        {/* Signature Pads */}
        <div className="px-6 py-5 space-y-5">
          <CanvasPad
            label="Engineer / Inspector Signature"
            role="Certified Lead Inspector — LEG Inspect Pro"
            color="#00A6A6"
            isSigned={!!engineerSig}
            onSign={setEngineerSig}
            onClear={() => setEngineerSig('')}
          />

          <div className="border-t border-slate-800 pt-5">
            <CanvasPad
              label="Customer / Operations Manager Signoff"
              role="Authorized Operator Representative"
              color="#F59E0B"
              isSigned={!!customerSig}
              onSign={setCustomerSig}
              onClear={() => setCustomerSig('')}
            />
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 pb-5 flex items-center justify-between gap-3">
          <div className="text-xs text-slate-500">
            {bothSigned ? (
              <span className="text-emerald-400 font-semibold">
                ✓ Both parties have signed. Ready to certify.
              </span>
            ) : (
              <span>
                {!engineerSig ? 'Awaiting engineer signature...' : 'Awaiting customer signature...'}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-slate-700 hover:bg-slate-800 text-slate-400 hover:text-white font-semibold rounded-xl text-sm transition"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={!bothSigned}
              className={`px-5 py-2 font-bold rounded-xl text-sm flex items-center gap-2 transition shadow-lg ${
                bothSigned
                  ? 'bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-400 hover:to-teal-500 text-slate-950 shadow-teal-500/25'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              <Download className="w-4 h-4" />
              Certify &amp; Save Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
