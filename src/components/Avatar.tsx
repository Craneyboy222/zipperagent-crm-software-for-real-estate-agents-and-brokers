import React from 'react';

type AvatarProps = {
  src: string;
  alt: string;
  size?: number;
};

const Avatar: React.FC<AvatarProps> = ({ src, alt, size = 40 }) => {
  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      className="rounded-full"
      aria-label="User Avatar"
    />
  );
};

export default Avatar;