import React from 'react';
import classNames from 'classnames';
import { ExclamationCircleIcon } from '@heroicons/react/solid';

interface AlertProps {
  message: string;
  type?: 'success' | 'error' | 'warning' | 'info';
  className?: string;
}

const Alert: React.FC<AlertProps> = ({ message, type = 'info', className }) => {
  const alertClass = classNames(
    'p-4 mb-4 text-sm rounded-lg',
    {
      'bg-blue-100 text-blue-700': type === 'info',
      'bg-green-100 text-green-700': type === 'success',
      'bg-yellow-100 text-yellow-700': type === 'warning',
      'bg-red-100 text-red-700': type === 'error'
    },
    className
  );

  return (
    <div className={alertClass} role="alert">
      <ExclamationCircleIcon className="w-5 h-5 inline mr-2" />
      {message}
    </div>
  );
};

export default Alert;