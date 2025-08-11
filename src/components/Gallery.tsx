import React from 'react';

type GalleryProps = {
  images: string[];
};

const Gallery: React.FC<GalleryProps> = ({ images }) => {
  return (
    <div className="grid grid-cols-3 gap-4">
      {images.map((image, index) => (
        <img 
          key={index} 
          src={image} 
          alt={`Gallery Image ${index + 1}`} 
          className="w-full h-auto rounded-md"
          aria-label={`Gallery Image ${index + 1}`}
        />
      ))}
    </div>
  );
};

export default Gallery;
