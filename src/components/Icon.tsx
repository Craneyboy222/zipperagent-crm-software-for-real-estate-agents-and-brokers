import React from 'react';
import { IconType } from 'react-icons';

interface IconProps {
  icon: IconType;
  size?: number;
  color?: string;
}

const Icon: React.FC<IconProps> = ({ icon: IconComponent, size = 24, color = 'currentColor' }) => {
  return <IconComponent size={size} color={color} />;
};

export default Icon;