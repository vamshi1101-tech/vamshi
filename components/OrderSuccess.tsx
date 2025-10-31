
import React from 'react';
import { useApp } from '../context/AppContext';
import { Icon } from './Icon';

interface OrderSuccessProps {}

export const OrderSuccess: React.FC<OrderSuccessProps> = () => {
  const { onNavigate } = useApp();
  
  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-lg">
        <Icon name="check" className="w-20 h-20 text-green-500 mx-auto mb-4" />
        <h1 className="text-3xl font-bold text-slate-800 mb-4">Thank You For Your Order!</h1>
        <p className="text-slate-600 mb-6">Your order has been placed successfully. We will send you an email confirmation shortly.</p>
        <button 
          onClick={() => onNavigate('home')} 
          className="bg-sky-500 text-white font-semibold py-3 px-6 rounded-lg hover:bg-sky-600 transition-colors"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
};
