
import React, { useEffect } from 'react';
import { ToastNotification, ToastType } from '../types';
import { Icon } from './Icon';

interface ToastProps {
  toast: ToastNotification;
  onDismiss: (id: number) => void;
}

const toastConfig: { [key in ToastType]: { icon: string; bg: string; iconColor: string } } = {
  success: { icon: 'check', bg: 'bg-green-500', iconColor: 'text-green-500' },
  error: { icon: 'close', bg: 'bg-red-500', iconColor: 'text-red-500' },
  info: { icon: 'sparkles', bg: 'bg-sky-500', iconColor: 'text-sky-500' },
};

export const Toast: React.FC<ToastProps> = ({ toast, onDismiss }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss(toast.id);
    }, 3000); // Dismiss after 3 seconds

    return () => {
      clearTimeout(timer);
    };
  }, [toast, onDismiss]);

  const config = toastConfig[toast.type];

  return (
    <div className="bg-white shadow-lg rounded-lg pointer-events-auto ring-1 ring-black ring-opacity-5 overflow-hidden flex items-center p-2 space-x-2">
      <div className={`p-1.5 rounded-full ${config.bg}/10`}>
        <Icon name={config.icon} className={`w-5 h-5 ${config.iconColor}`} />
      </div>
      <p className="text-sm font-medium text-slate-800">{toast.message}</p>
      <button onClick={() => onDismiss(toast.id)} className="p-1 rounded-full hover:bg-slate-100">
        <Icon name="close" className="w-4 h-4 text-slate-500" />
      </button>
    </div>
  );
};

interface ToastContainerProps {
  toasts: ToastNotification[];
  onDismiss: (id: number) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onDismiss }) => {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] w-full max-w-sm flex flex-col items-center space-y-2">
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>
  );
};
