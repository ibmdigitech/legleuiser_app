import React, { useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import { useApp } from '../../context/AppContext';
import { QrCode, Printer, X, ShieldCheck, Download } from 'lucide-react';

export const QrCodeModal: React.FC = () => {
  const { qrModalRide, setQrModalRide, setSelectedRide, setActiveView } = useApp();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (qrModalRide && canvasRef.current) {
      QRCode.toCanvas(
        canvasRef.current,
        `https://leginspect.pro/scan?rideId=${qrModalRide.id}&qrCode=${qrModalRide.qrCodeId}`,
        {
          width: 220,
          margin: 2,
          color: {
            dark: '#003B73',
            light: '#FFFFFF',
          },
        },
        err => {
          if (err) console.error('QR code generation error:', err);
        }
      );
    }
  }, [qrModalRide]);

  if (!qrModalRide) return null;

  const handleStartInspectionFromQr = () => {
    setSelectedRide(qrModalRide);
    setQrModalRide(null);
    setActiveView('engineer');
  };

  const handlePrintBadge = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-sm glass-panel bg-slate-900/95 p-6 rounded-3xl border border-slate-800 shadow-2xl text-center space-y-5">
        <button
          onClick={() => setQrModalRide(null)}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-full bg-slate-800/80 transition"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex flex-col items-center gap-1">
          <div className="w-10 h-10 rounded-2xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400 mb-1">
            <QrCode className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-extrabold text-white">{qrModalRide.name}</h3>
          <p className="text-xs text-slate-400">{qrModalRide.parkName}</p>
        </div>

        {/* QR Code Canvas Frame */}
        <div className="p-4 bg-white rounded-2xl inline-block shadow-xl border-4 border-teal-500/20">
          <canvas ref={canvasRef} className="mx-auto" />
          <div className="mt-2 text-[10px] font-mono text-slate-700 font-bold tracking-wider">
            {qrModalRide.qrCodeId}
          </div>
        </div>

        <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 text-[11px] text-slate-300 flex items-center justify-center gap-2">
          <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0" />
          <span>Scan with Engineer Mobile App to initiate 24-point safety checklist immediately.</span>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-2 pt-2">
          <button
            onClick={handleStartInspectionFromQr}
            className="py-2.5 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-400 hover:to-teal-500 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition"
          >
            Start Inspection
          </button>
          <button
            onClick={handlePrintBadge}
            className="py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-xl text-xs flex items-center justify-center gap-1.5 transition border border-slate-700"
          >
            <Printer className="w-3.5 h-3.5" /> Print QR Badge
          </button>
        </div>
      </div>
    </div>
  );
};
