import React from 'react';

interface MetricProps {
  label: string;
  value: string | number;
  change: string;
  changeType: 'increase' | 'decrease';
}

const Metric: React.FC<MetricProps> = ({ label, value, change, changeType }) => {
  return (
    <div className="p-4 bg-white shadow rounded-lg">
      <div className="text-sm font-medium text-gray-500">{label}</div>
      <div className="mt-1 text-2xl font-semibold text-gray-900">{value}</div>
      <div className={`mt-1 text-sm font-medium ${changeType === 'increase' ? 'text-green-500' : 'text-red-500'}`}>{change}</div>
    </div>
  );
};

export default Metric;