import React from 'react';

export const KpiSkeleton = () => (
  <div className="glass-card rounded-2xl p-6 h-32 animate-pulse">
    <div className="flex justify-between">
      <div className="space-y-3 w-1/2">
        <div className="h-3 bg-slate-800 rounded w-full"></div>
        <div className="h-6 bg-slate-800 rounded w-3/4"></div>
      </div>
      <div className="w-10 h-10 bg-slate-800 rounded-xl"></div>
    </div>
  </div>
);

export const ChartSkeleton = () => (
  <div className="glass-card rounded-2xl p-6 h-80 animate-pulse">
    <div className="h-4 bg-slate-800 rounded w-1/3 mb-6"></div>
    <div className="w-full h-56 bg-slate-800/30 rounded-xl"></div>
  </div>
);

export const TableSkeleton = () => (
  <div className="glass-card rounded-2xl p-6 h-[500px] animate-pulse">
    <div className="flex justify-between mb-6">
      <div className="h-10 bg-slate-800 rounded w-1/4"></div>
      <div className="h-10 bg-slate-800 rounded w-1/4"></div>
    </div>
    <div className="space-y-4">
      {[...Array(8)].map((_, i) => (
        <div key={i} className="h-12 bg-slate-800/50 rounded-lg w-full"></div>
      ))}
    </div>
  </div>
);
