import React from 'react';
import { 
  Users, 
  Star, 
  IndianRupee, 
  Utensils, 
  ShoppingBag, 
  Vote, 
  Award, 
  MapPin 
} from 'lucide-react';
import HeroSection from '../components/HeroSection';
import KpiCard from '../components/KpiCard';
import { KpiSkeleton } from '../components/LoadingSkeleton';
import ErrorState from '../components/ErrorState';
import { useDashboardData } from '../hooks/useDashboardData';
import { formatNumber, formatCurrency, formatPercent } from '../utils/formatters';

const Overview = () => {
  const { data, loading, error } = useDashboardData();

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="h-64 glass-card rounded-3xl animate-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => <KpiSkeleton key={i} />)}
        </div>
      </div>
    );
  }

  if (error) {
    return <ErrorState message={error} onRetry={() => window.location.reload()} />;
  }

  const { stats } = data;

  const kpis = [
    { title: 'Total Restaurants', value: formatNumber(stats.total_restaurants), icon: Utensils, color: 'brand-orange', trend: 12 },
    { title: 'Average Rating', value: stats.avg_rating, icon: Star, color: 'brand-violet', trend: 5 },
    { title: 'Avg Cost (for 2)', value: formatCurrency(stats.avg_cost), icon: IndianRupee, color: 'emerald-400', trend: -2 },
    { title: 'Online Orders', value: formatPercent(stats.online_order_percentage), icon: ShoppingBag, color: 'brand-red', trend: 18 },
    { title: 'Total Votes', value: formatNumber(stats.total_votes), icon: Vote, color: 'blue-400', trend: 24 },
    { title: 'Popular Type', value: stats.popular_type, icon: Users, color: 'amber-400' },
    { title: 'Highest Rated', value: stats.highest_rated_restaurant, icon: Award, color: 'indigo-400' },
    { title: 'Top Location', value: stats.most_common_location, icon: MapPin, color: 'rose-400' },
  ];

  return (
    <div className="animate-fade-in space-y-8">
      <HeroSection stats={stats} />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, idx) => (
          <KpiCard key={idx} {...kpi} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card rounded-2xl p-6">
           <h3 className="text-xl font-bold text-white mb-6">Market Overview</h3>
           <p className="text-slate-400 leading-relaxed mb-6">
             Bangalore's culinary landscape is dominated by <strong>{stats.popular_type}</strong> establishments, 
             with <strong>{stats.most_common_location}</strong> emerging as the primary dining hub. 
             The high adoption of online ordering (<strong>{stats.online_order_percentage}%</strong>) reflects 
             a tech-savvy consumer base prioritized by convenience.
           </p>
           <div className="flex gap-4">
              <button className="px-4 py-2 rounded-lg bg-slate-800 text-white text-sm font-bold hover:bg-slate-700 transition-colors">
                Download PDF Report
              </button>
           </div>
        </div>
        <div className="glass-card rounded-2xl p-6 bg-linear-to-br from-brand-orange/20 to-transparent">
           <h3 className="text-xl font-bold text-white mb-4">Quick Tip</h3>
           <p className="text-slate-300 text-sm leading-relaxed">
             Did you know? Restaurants with an average rating above 4.0 see 2.5x more votes on average compared to those below 3.5. 
             Customer trust is the primary driver of engagement in the current market.
           </p>
        </div>
      </div>
    </div>
  );
};

export default Overview;
