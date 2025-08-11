import { useState } from 'react';

interface NotificationOptions {
  title: string;
  body?: string;
  icon?: string;
}

export const useNotification = () => {
  const [permission, setPermission] = useState(Notification.permission);

  const askPermission = () => {
    if (permission !== 'granted') {
      Notification.requestPermission().then((result) => {
        setPermission(result);
      });
    }
  };

  const notify = ({ title, body, icon }: NotificationOptions) => {
    if (permission === 'granted') {
      new Notification(title, { body, icon });
    } else {
      console.warn('Notification permission not granted');
    }
  };

  return { permission, askPermission, notify };
};