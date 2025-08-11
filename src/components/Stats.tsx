import React from 'react';

interface StatsProps {
  items: Array<{ label: string; value: string | number }>;
}

const Stats: React.FC<StatsProps> = ({ items }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {items.map((item, index) => (
        <div key={index} className="p-4 bg-white shadow rounded-lg">
          <div className="text-sm font-medium text-gray-500">{item.label}</div>
          <div className="mt-1 text-2xl font-semibold text-gray-900">{item.value}</div>
        </div>
      ))}
    </div>
  );
};

export default Stats;