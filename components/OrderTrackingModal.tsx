
import React from 'react';

interface OrderTrackingModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderId: string | null;
}

export const OrderTrackingModal: React.FC<OrderTrackingModalProps> = ({ isOpen, onClose, orderId }) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
    >
      <div 
        className="fixed inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      ></div>
      <div className="relative bg-white p-8 rounded-lg shadow-xl max-w-lg w-full">
        <h2 className="text-2xl font-bold mb-4">Track Order</h2>
        {orderId ? (
          <p>Tracking information for order #{orderId} would be displayed here.</p>
        ) : (
          <p>No order selected.</p>
        )}
        <button onClick={onClose} className="mt-6 bg-slate-200 px-4 py-2 rounded-lg">Close</button>
      </div>
    </div>
  );
};
