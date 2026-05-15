import React from 'react';

const HeroSection = ({ stats }) => {
  return (
    <div className="relative mb-8 p-8 rounded-3xl overflow-hidden glass-card">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-linear-to-l from-brand-orange/10 to-transparent pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-brand-violet/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-3xl">
        {/* Status badges removed as requested */}

        <h1 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
          Zomato <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-orange to-brand-red">Data Analytics</span> Dashboard
        </h1>

        <p className="text-slate-400 text-lg mb-8 leading-relaxed">
          Transforming raw restaurant data into actionable business intelligence. 
          Analyze market trends, customer behavior, and pricing strategies across Bangalore's dining ecosystem.
        </p>

        {/* GitHub link removed as requested */}
      </div>
    </div>
  );
};

export default HeroSection;
