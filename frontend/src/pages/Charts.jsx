import React from 'react';
import RestaurantTypeBarChart from '../charts/RestaurantTypeBarChart';
import OnlineOrderPieChart from '../charts/OnlineOrderPieChart';
import RatingsLineChart from '../charts/RatingsLineChart';
import CostAreaChart from '../charts/CostAreaChart';
import VotesRatingScatter from '../charts/VotesRatingScatter';
import TypeOnlineHeatmap from '../charts/TypeOnlineHeatmap';
import { ChartSkeleton } from '../components/LoadingSkeleton';
import ErrorState from '../components/ErrorState';
import { useDashboardData } from '../hooks/useDashboardData';

const ChartCard = ({ title, description, children }) => (
  <div className="glass-card rounded-2xl p-6 flex flex-col h-full">
    <div className="mb-6">
      <h3 className="text-lg font-bold text-white">{title}</h3>
      <p className="text-slate-500 text-sm">{description}</p>
    </div>
    <div className="flex-1 min-h-[350px]">
      {children}
    </div>
  </div>
);

const Charts = () => {
  const { data, loading, error } = useDashboardData();

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
        {[...Array(6)].map((_, i) => <ChartSkeleton key={i} />)}
      </div>
    );
  }

  if (error) {
    return <ErrorState message={error} onRetry={() => window.location.reload()} />;
  }

  const { restaurantTypes, onlineOrders, ratingsAnalysis, votesAnalysis, costAnalysis } = data;

  return (
    <div className="animate-fade-in space-y-8">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-white mb-2">Visual Analytics</h1>
        <p className="text-slate-400">Deep dive into restaurant trends, pricing, and customer engagement.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard 
          title="Restaurant Type vs Votes" 
          description="Analyzing which dining categories receive the most customer engagement."
        >
          <RestaurantTypeBarChart data={restaurantTypes} />
        </ChartCard>

        <ChartCard 
          title="Online Order Distribution" 
          description="Comparison between restaurants offering delivery vs dine-in only."
        >
          <OnlineOrderPieChart data={onlineOrders} />
        </ChartCard>

        <ChartCard 
          title="Ratings Distribution Trend" 
          description="Frequency analysis of restaurant ratings across the platform."
        >
          <RatingsLineChart data={ratingsAnalysis} />
        </ChartCard>

        <ChartCard 
          title="Cost Distribution Analysis" 
          description="Analyzing the number of restaurants across different price points."
        >
          <CostAreaChart data={costAnalysis} />
        </ChartCard>

        <ChartCard 
          title="Votes vs Ratings" 
          description="Scatter analysis showing the correlation between popularity and quality."
        >
          <VotesRatingScatter data={votesAnalysis} />
        </ChartCard>

        <ChartCard 
          title="Type vs Online Availability" 
          description="Analysis of online ordering adoption across different restaurant types."
        >
          <TypeOnlineHeatmap restaurantTypes={restaurantTypes} onlineOrders={onlineOrders} />
        </ChartCard>
      </div>
    </div>
  );
};

export default Charts;
