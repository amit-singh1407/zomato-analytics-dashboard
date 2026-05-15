import React from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ZAxis } from 'recharts';

const VotesRatingScatter = ({ data }) => {
  return (
    <div className="h-[350px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <ScatterChart margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis type="number" dataKey="votes" name="Votes" />
          <YAxis type="number" dataKey="rate" name="Rating" domain={[0, 5]} />
          <ZAxis type="category" dataKey="name" name="Restaurant" />
          <Tooltip 
            cursor={{ strokeDasharray: '3 3' }}
            contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151', borderRadius: '8px' }}
            itemStyle={{ color: '#f1f5f9' }}
          />
          <Scatter name="Restaurants" data={data} fill="#06b6d4" />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
};

export default VotesRatingScatter;
