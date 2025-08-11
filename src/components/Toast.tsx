import React, { useEffect } from 'react';
import { XIcon } from '@heroicons/react/solid';

interface ToastProps {
  message: string;
  onClose: () => void;
  duration?: number;
}

const Toast: React.FC<ToastProps> = ({ message, onClose, duration = 5000 }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  return (
    <div className="fixed bottom-5 right-5 bg-gray-800 text-white p-4 rounded-lg shadow-md">
      <div className="flex items-center justify-between">
        <span>{message}</span>
        <button onClick={onClose} aria-label="Close" className="ml-2">
          <XIcon className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default Toast;