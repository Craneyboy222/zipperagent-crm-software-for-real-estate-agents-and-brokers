import React, { useState } from 'react';

type RatingProps = {
  maxRating: number;
  onRate: (rating: number) => void;
};

const Rating: React.FC<RatingProps> = ({ maxRating, onRate }) => {
  const [currentRating, setCurrentRating] = useState(0);

  const handleRating = (rating: number) => {
    setCurrentRating(rating);
    onRate(rating);
  };

  return (
    <div className="flex">
      {[...Array(maxRating)].map((_, index) => (
        <button 
          key={index} 
          className={`text-2xl ${index < currentRating ? 'text-yellow-500' : 'text-gray-400'}`} 
          onClick={() => handleRating(index + 1)} 
          aria-label={`Rate ${index + 1} star`}
        >
          ★
        </button>
      ))}
    </div>
  );
};

export default Rating;
