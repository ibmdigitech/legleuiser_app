import React from 'react';
import { LucideIcon, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface KpiCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: number;
  trendLabel?: string;
  className?: string;
  onClick?: () => void;
}

export const KpiCard: React.FC<KpiCardProps> = ({
  title,
  value,
  icon: Icon,
  trend,
  trendLabel,
  className = '',
  onClick,
}) => {
  const isPositive = trend && trend > 0;
  const isNegative = trend && trend < 0;
  const isNeutral = trend === 0;

  return (
    <div
      onClick={onClick}
      className={`card card-hover p-5 glass-panel relative overflow-hidden group ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
    >
      <div className="flex justify-between items-start mb-4 relative z-10">
        <h3 className="text-sm font-semibold text-leg-slate-500 uppercase tracking-wider">{title}</h3>
        <div className="w-10 h-10 rounded-xl bg-leg-teal/10 flex items-center justify-center text-leg-teal group-hover:scale-110 transition-transform duration-300">
          <Icon className="w-5 h-5" />
        </div>
      </div>
      
      <div className="relative z-10">
        <p className="text-3xl font-bold text-leg-navy tracking-tight">{value}</p>
        
        {trend !== undefined && (
          <div className="flex items-center gap-2 mt-3">
            <div className={`flex items-center text-xs font-bold px-2 py-0.5 rounded-full ${
              isPositive ? 'text-leg-success bg-leg-success/10' :
              isNegative ? 'text-leg-danger bg-leg-danger/10' :
              'text-leg-slate-500 bg-leg-slate-100'
            }`}>
              {isPositive && <TrendingUp className="w-3 h-3 mr-1" />}
              {isNegative && <TrendingDown className="w-3 h-3 mr-1" />}
              {isNeutral && <Minus className="w-3 h-3 mr-1" />}
              <span>{Math.abs(trend)}%</span>
            </div>
            {trendLabel && (
              <span className="text-xs text-leg-slate-400 font-medium">{trendLabel}</span>
            )}
          </div>
        )}
      </div>

      {/* Decorative gradient orb */}
      <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-leg-teal/5 rounded-full blur-2xl group-hover:bg-leg-teal/10 transition-colors duration-500" />
    </div>
  );
};
