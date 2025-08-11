import React from 'react';

interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  className?: string;
}

const Divider: React.FC<DividerProps> = ({ orientation = 'horizontal', className }) => {
  return (
    <hr className={`border-t ${orientation === 'vertical' ? 'h-full block' : 'w-full'} ${className}`} />
  );
};

export default Divider;