import React, { useState } from 'react';

const Carousel: React.FC<{ images: string[] }> = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
  };

  return (
    <div className="relative w-full overflow-hidden">
      <button 
        className="absolute left-0 p-2 bg-gray-800 text-white" 
        onClick={goToPrevious} 
        aria-label="Previous Image"
      >
        &lt;
      </button>
      <img src={images[currentIndex]} alt={`Carousel Image ${currentIndex + 1}`} className="w-full" />
      <button 
        className="absolute right-0 p-2 bg-gray-800 text-white" 
        onClick={goToNext} 
        aria-label="Next Image"
      >
        &gt;
      </button>
    </div>
  );
};

export default Carousel;
