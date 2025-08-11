import React from 'react';

interface TooltipProps {
  text: string;
  children: React.ReactNode;
}

const Tooltip: React.FC<TooltipProps> = ({ text, children }) => {
  return (
    <div className="relative flex items-center">
      {children}
      <div className="absolute z-10 hidden w-32 p-2 text-sm text-white bg-black rounded-md shadow-lg group-hover:block">
        {text}
      </div>
    </div>
  );
};

export default Tooltip;