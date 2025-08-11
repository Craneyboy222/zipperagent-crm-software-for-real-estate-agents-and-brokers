import React from 'react';
import { StarIcon } from '@heroicons/react/solid';

interface ReviewProps {
  rating: number;
  maxRating?: number;
  reviewText: string;
}

const Review: React.FC<ReviewProps> = ({ rating, maxRating = 5, reviewText }) => {
  return (
    <div className="flex flex-col items-start">
      <div className="flex items-center">
        {[...Array(maxRating)].map((_, i) => (
          <StarIcon key={i} className={`w-5 h-5 ${i < rating ? 'text-yellow-500' : 'text-gray-300'}`} />
        ))}
      </div>
      <p className="mt-2 text-sm text-gray-700">{reviewText}</p>
    </div>
  );
};

export default Review;