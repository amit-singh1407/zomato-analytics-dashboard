import React from 'react';

const KpiCard = ({ title, value, icon: Icon, color, trend }) => {
  return (
    <div className="glass-card rounded-2xl p-6 relative overflow-hidden group">
      {/* Decorative gradient background */}
      <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full blur-3xl opacity-20 bg-${color}`} />
      
      <div className="flex items-start justify-between relative z-10">
        <div>
          <p className="text-slate-400 text-sm font-medium mb-1">{title}</p>
          <h3 className="text-2xl font-bold text-white tracking-tight">{value}</h3>
          
          {trend && (
            <div className="mt-2 flex items-center gap-1">
              <span className={`text-xs font-medium ${trend > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
              </span>
              <span className="text-slate-500 text-[10px]">vs last month</span>
            </div>
          )}
        </div>
        
        <div className={`p-3 rounded-xl bg-slate-800/50 text-brand-orange group-hover:scale-110 transition-transform`}>
          <Icon size={20} />
        </div>
      </div>
    </div>
  );
};

export default KpiCard;
