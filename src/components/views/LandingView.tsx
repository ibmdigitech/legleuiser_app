import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { saasPlans } from '../../data/mockData';
import {
  ShieldCheck,
  Building2,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Target,
  Zap,
  Code,
  Smartphone,
  Copy,
  Check,
} from 'lucide-react';

export const LandingView: React.FC = () => {
  const { setActiveView, setRole } = useApp();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const masterPromptText = `Build a world-class SaaS platform called "LEG Inspect Pro" for amusement park inspection and maintenance management.

The application should support Admin, Supervisor, Engineer, and Client roles with secure authentication.

Core features:
- Multi-company support
- Multi-park management
- Ride inventory & QR codes
- Digital inspection checklists (24-point ASTM F24 standards)
- Offline mobile app mode with local sync
- AI-powered defect detection from photos & bounding box annotations
- GPS location capture & real-time asset mapping
- Dual digital signatures (Engineer & Customer)
- Work order & spare parts inventory management
- Supervisor approval queue & instant PDF report delivery
- Client compliance portal
- Enterprise dark mode and glassmorphism UI`;

  const copyPrompt = () => {
    navigator.clipboard.writeText(masterPromptText);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
      {/* Hero Section */}
      <div className="text-center space-y-4 max-w-3xl mx-auto py-12 px-4 rounded-3xl" style={{ background: 'linear-gradient(135deg, #F7FAFC 0%, #FFFFFF 55%, #EAF7F6 100%)' }}>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full hero-badge text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" /> Amusement Industry SaaS Platform
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold hero-title tracking-tight leading-tight">
          Digital Amusement Park Inspection & Compliance Platform
        </h1>
        <p className="text-base hero-subtitle leading-relaxed">
          Replace paper checklists with a real-time mobile app capturing inspections, photos, AI defect annotations, GPS telemetry, and digital signatures.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={() => {
              setRole('engineer');
              setActiveView('engineer');
            }}
            className="px-6 py-3.5 btn-primary font-extrabold rounded-2xl text-sm flex items-center gap-2 shadow-lg transition"
          >
            <Smartphone className="w-4 h-4" /> Try Mobile Engineer Inspection Demo
          </button>
          <button
            onClick={() => {
              setRole('admin');
              setActiveView('admin');
            }}
            className="px-6 py-3.5 btn-secondary font-bold rounded-2xl text-sm flex items-center gap-2 transition"
          >
            <Building2 className="w-4 h-4 text-primary-400" /> Executive Admin Dashboard
          </button>
        </div>
      </div>

      {/* Target Customer Matrix */}
      <div className="glass-panel p-8 rounded-3xl border border-slate-800 space-y-6">
        <div className="text-center space-y-1">
          <h2 className="text-2xl font-extrabold text-white flex items-center justify-center gap-2">
            <Target className="w-6 h-6 text-teal-400" /> Target Industry Verticals
          </h2>
          <p className="text-xs text-slate-400">Serving global entertainment facilities & ride manufacturers</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-xs">
          {[
            'Theme Parks',
            'Water Parks',
            'Family Entertainment (FEC)',
            'Shopping Mall Rides',
            'Indoor Play Areas',
            'Resorts & Hotels',
            'Government Parks',
            'Tourism Authorities',
            'Ride Manufacturers',
            'Carnival Operators',
          ].map(item => (
            <div
              key={item}
              className="p-3 bg-slate-900/80 rounded-xl border border-slate-800 font-semibold text-slate-200 flex items-center gap-2 hover:border-teal-500/40 transition"
            >
              <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Sales Pipeline Flow */}
      <div className="glass-panel p-8 rounded-3xl border border-slate-800 space-y-6">
        <div className="text-center space-y-1">
          <h2 className="text-2xl font-extrabold text-white flex items-center justify-center gap-2">
            <TrendingUp className="w-6 h-6 text-teal-400" /> Lead Generation & Sales Pipeline
          </h2>
          <p className="text-xs text-slate-400">Automated growth funnel converting cold leads into annual enterprise contracts</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
          {[
            'Website',
            'Google SEO',
            'Google Business',
            'LinkedIn',
            'Cold Outreach',
            'Free Demo',
            'Trial Account',
            'Subscription',
            'Annual Contract',
          ].map((step, idx, arr) => (
            <React.Fragment key={step}>
              <div className="px-3.5 py-2 bg-gradient-to-r from-navy-800 to-slate-900 border border-slate-700/80 rounded-xl text-teal-300 font-bold shadow-md">
                {step}
              </div>
              {idx < arr.length - 1 && <ArrowRight className="w-4 h-4 text-slate-600 shrink-0" />}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* SaaS Pricing Plans */}
      <div className="space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-extrabold text-white">SaaS Pricing Plans</h2>
          <p className="text-xs text-slate-400">Scalable subscription plans per park or engineer tier</p>

          {/* Billing Switch */}
          <div className="inline-flex items-center gap-2 bg-slate-900 p-1.5 rounded-xl border border-slate-800 text-xs">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-3 py-1 rounded-lg font-semibold transition ${
                billingCycle === 'monthly' ? 'bg-teal-500 text-slate-950' : 'text-slate-400'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-3 py-1 rounded-lg font-semibold transition ${
                billingCycle === 'annual' ? 'bg-teal-500 text-slate-950' : 'text-slate-400'
              }`}
            >
              Annual (Save 20%)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {saasPlans.map(plan => (
            <div
              key={plan.id}
              className={`glass-panel p-6 rounded-3xl border flex flex-col justify-between space-y-6 relative transition ${
                plan.recommended
                  ? 'border-teal-500/80 shadow-2xl shadow-teal-500/10 ring-2 ring-teal-500/30'
                  : 'border-slate-800'
              }`}
            >
              {plan.recommended && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-teal-500 text-slate-950 text-[10px] font-extrabold px-3 py-0.5 rounded-full uppercase tracking-wider shadow">
                  Most Popular
                </span>
              )}

              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-extrabold text-white">{plan.name}</h3>
                  <p className="text-xs text-teal-400 font-semibold mt-0.5">{plan.engineersLimit} • {plan.ridesLimit}</p>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold text-white">
                    ${billingCycle === 'annual' ? plan.priceAnnual : plan.priceMonthly}
                  </span>
                  <span className="text-xs text-slate-400">/ month</span>
                </div>

                <ul className="space-y-2 text-xs text-slate-300">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => {
                  setRole('engineer');
                  setActiveView('engineer');
                }}
                className={`w-full py-3 font-bold rounded-xl text-xs transition ${
                  plan.recommended
                    ? 'bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-400 hover:to-teal-500 text-slate-950 shadow-lg shadow-teal-500/20'
                    : 'bg-slate-800 hover:bg-slate-700 text-white'
                }`}
              >
                Start 14-Day Free Trial
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Master Prompt Viewer Card */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Code className="w-5 h-5 text-teal-400" />
            <h3 className="text-base font-extrabold text-white">Master Prompt for AI App Builder</h3>
          </div>
          <button
            onClick={copyPrompt}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-teal-300 font-bold text-xs rounded-xl flex items-center gap-1.5 border border-slate-700 transition"
          >
            {copiedPrompt ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedPrompt ? 'Copied!' : 'Copy Master Prompt'}
          </button>
        </div>

        <pre className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs font-mono text-slate-300 whitespace-pre-wrap max-h-48 overflow-y-auto">
          {masterPromptText}
        </pre>
      </div>
    </div>
  );
};
