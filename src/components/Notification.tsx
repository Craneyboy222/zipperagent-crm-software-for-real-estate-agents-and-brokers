import React from 'react';
import { CheckCircleIcon, ExclamationCircleIcon } from '@heroicons/react/solid';

interface NotificationProps {
  message: string;
  status: 'success' | 'error';
}

const Notification: React.FC<NotificationProps> = ({ message, status }) => {
  return (
    <div className={`flex items-center p-4 mb-4 text-sm rounded-lg ${status === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`} role="alert">
      {status === 'success' ? <CheckCircleIcon className="w-5 h-5 mr-2" /> : <ExclamationCircleIcon className="w-5 h-5 mr-2" />}
      <span>{message}</span>
    </div>
  );
};

export default Notification;