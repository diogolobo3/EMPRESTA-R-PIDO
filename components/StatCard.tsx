
import React from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  subtitle?: string;
  icon: React.ReactNode;
  valueColor?: string;
  onClick?: () => void;
}

export const StatCard: React.FC<StatCardProps> = ({ 
  label, value, subtitle, icon, valueColor = 'text-slate-100', onClick 
}) => {
  return (
    <div 
      onClick={onClick}
      className={`
        bg-[#1e293b] border border-slate-700 p-5 rounded-2xl shadow-sm
        transition-all duration-200 group
        ${onClick ? 'cursor-pointer hover:bg-slate-800 hover:border-slate-600 active:scale-[0.98]' : ''}
      `}
    >
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 bg-slate-800 rounded-lg border border-slate-700 group-hover:bg-slate-700 transition-colors">
          {icon}
        </div>
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{label}</span>
      </div>
      <div className="mt-1">
        <p className={`text-2xl font-bold tracking-tight ${valueColor}`}>{value}</p>
        {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
      </div>
    </div>
  );
};
