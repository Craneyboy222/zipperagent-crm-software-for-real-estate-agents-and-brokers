import React from 'react';

type BadgeProps = {
  text: string;
  color?: string;
};

const Badge: React.FC<BadgeProps> = ({ text, color = 'blue' }) => {
  return (
    <span className={`px-2 py-1 text-xs font-semibold text-${color}-800 bg-${color}-100 rounded-full`}>{text}</span>
  );
};

export default Badge;