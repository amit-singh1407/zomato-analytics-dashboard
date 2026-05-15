import React from 'react';
import { Search } from 'lucide-react';

const EmptyState = ({ title, message }) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center glass-card rounded-3xl bg-slate-900/20 border-dashed border-slate-800">
      <div className="p-4 rounded-full bg-slate-800 text-slate-500 mb-6">
        <Search size={48} />
      </div>
      <h2 className="text-xl font-bold text-white mb-2">{title || "No results found"}</h2>
      <p className="text-slate-500 max-w-xs">
        {message || "Try adjusting your filters or search terms to find what you're looking for."}
      </p>
    </div>
  );
};

export default EmptyState;
