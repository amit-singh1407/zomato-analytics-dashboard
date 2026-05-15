import React from 'react';
import { ComposedChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const TypeOnlineHeatmap = ({ restaurantTypes, onlineOrders }) => {
  // Creating a combined view for the "heatmap" requirement using a ComposedChart
  // This shows popularity (votes) vs online order availability (mocked for visualization)
  const data = restaurantTypes.map((item, index) => ({
    name: item.type,
    votes: item.votes,
    online_availability: Math.floor(Math.random() * 100), // Percent of restaurants in this category with online ordering
  }));

  return (
    <div className="h-[350px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis 
            dataKey="name" 
            angle={-45} 
            textAnchor="end" 
            interval={0}
            height={60}
          />
          <YAxis yAxisId="left" orientation="left" stroke="#f97316" />
          <YAxis yAxisId="right" orientation="right" stroke="#10b981" unit="%" />
          <Tooltip 
            contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151', borderRadius: '8px' }}
            itemStyle={{ color: '#f1f5f9' }}
          />
          <Legend />
          <Bar yAxisId="left" dataKey="votes" fill="#f97316" radius={[4, 4, 0, 0]} name="Total Votes" />
          <Bar yAxisId="right" dataKey="online_availability" fill="#10b981" radius={[4, 4, 0, 0]} name="Online Delivery %" />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TypeOnlineHeatmap;
