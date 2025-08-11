import React from 'react';
import { Spinner } from 'react-loading-io';

const Loading: React.FC<{ message?: string }> = ({ message = 'Loading...' }) => {
  return (
    <div role="status" aria-live="polite" className="flex items-center justify-center p-4">
      <Spinner size={40} />
      <span className="ml-2 text-gray-500">{message}</span>
    </div>
  );
};

export default Loading;