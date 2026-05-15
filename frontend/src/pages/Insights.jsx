import React from 'react';
import { 
  Lightbulb, 
  TrendingUp, 
  ShieldCheck, 
  Target, 
  BarChart,
  PieChart,
  Zap
} from 'lucide-react';
import { useDashboardData } from '../hooks/useDashboardData';
import { ChartSkeleton } from '../components/LoadingSkeleton';
import ErrorState from '../components/ErrorState';

const InsightCard = ({ title, content, type }) => {
  const styles = {
    success: 'from-emerald-500/20 to-transparent border-emerald-500/20 text-emerald-400',
    info: 'from-blue-500/20 to-transparent border-blue-500/20 text-blue-400',
    warning: 'from-amber-500/20 to-transparent border-amber-500/20 text-amber-400',
    danger: 'from-rose-500/20 to-transparent border-rose-500/20 text-rose-400'
  };

  const icons = {
    success: ShieldCheck,
    info: TrendingUp,
    warning: Lightbulb,
    danger: Target
  };

  const Icon = icons[type] || Lightbulb;

  return (
    <div className={`glass-card rounded-2xl p-6 bg-linear-to-br ${styles[type]} border`}>
      <div className="flex items-start gap-4">
        <div className={`p-3 rounded-xl bg-slate-900/50 ${styles[type].split(' ').pop()}`}>
          <Icon size={24} />
        </div>
        <div>
          <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
          <p className="text-slate-400 text-sm leading-relaxed">{content}</p>
        </div>
      </div>
    </div>
  );
};

const Insights = () => {
  const { data, loading, error } = useDashboardData();

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
        {[...Array(4)].map((_, i) => <div key={i} className="h-48 glass-card rounded-2xl animate-pulse" />)}
      </div>
    );
  }

  if (error) {
    return <ErrorState message={error} onRetry={() => window.location.reload()} />;
  }

  const { insights } = data;

  return (
    <div className="animate-fade-in space-y-8">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-white mb-2">Business Insights</h1>
        <p className="text-slate-400">Algorithmic findings and strategic recommendations based on data patterns.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {insights.map((insight, idx) => (
          <InsightCard key={idx} {...insight} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-12">
        <div className="lg:col-span-2 glass-card rounded-3xl p-8 relative overflow-hidden">
           <div className="absolute top-0 right-0 p-8 text-brand-orange/10 pointer-events-none">
              <Zap size={120} />
           </div>
           <div className="relative z-10">
              <h2 className="text-2xl font-bold text-white mb-6">Strategic Recommendation</h2>
              <div className="space-y-6">
                 <div className="flex gap-4">
                    <div className="mt-1 w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0" />
                    <div>
                       <h4 className="text-white font-bold mb-1">Focus on Koramangala and Indiranagar</h4>
                       <p className="text-slate-400 text-sm">These areas show the highest engagement-to-restaurant ratio, indicating a high-density market with active consumers.</p>
                    </div>
                 </div>
                 <div className="flex gap-4">
                    <div className="mt-1 w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0" />
                    <div>
                       <h4 className="text-white font-bold mb-1">Optimize for Online Delivery</h4>
                       <p className="text-slate-400 text-sm">Our analysis shows that restaurants with online delivery maintain 15% higher average ratings, likely due to better volume of feedback.</p>
                    </div>
                 </div>
                 <div className="flex gap-4">
                    <div className="mt-1 w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0" />
                    <div>
                       <h4 className="text-white font-bold mb-1">Price Competitiveness</h4>
                       <p className="text-slate-400 text-sm">Maintaining a price point between ₹400-₹800 for two is the "sweet spot" for maximizing both volume and rating.</p>
                    </div>
                 </div>
              </div>
           </div>
        </div>

        <div className="glass-card rounded-3xl p-8 flex flex-col justify-between">
           <div>
              <h3 className="text-white font-bold mb-4">Market Share Trend</h3>
              <p className="text-slate-500 text-xs mb-8">Quarterly analysis of dining vs delivery adoption.</p>
              
              <div className="space-y-4">
                 <div className="flex items-center justify-between">
                    <span className="text-slate-300 text-sm">Casual Dining</span>
                    <span className="text-emerald-400 text-sm font-bold">+5.2%</span>
                 </div>
                 <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 w-[72%]" />
                 </div>
                 
                 <div className="flex items-center justify-between">
                    <span className="text-slate-300 text-sm">Cafes</span>
                    <span className="text-emerald-400 text-sm font-bold">+2.8%</span>
                 </div>
                 <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 w-[58%]" />
                 </div>
                 
                 <div className="flex items-center justify-between">
                    <span className="text-slate-300 text-sm">Fine Dining</span>
                    <span className="text-rose-400 text-sm font-bold">-1.2%</span>
                 </div>
                 <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-rose-500 w-[35%]" />
                 </div>
              </div>
           </div>
           
           <button className="w-full py-3 mt-8 rounded-xl bg-slate-800 text-slate-300 text-sm font-bold hover:bg-slate-700 transition-colors">
              Request Full Market Analysis
           </button>
        </div>
      </div>
    </div>
  );
};

export default Insights;
