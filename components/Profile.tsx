
import React from 'react';
import { Order } from '../types';
import { useApp } from '../context/AppContext';
import { Icon } from './Icon';
import { PRODUCTS } from '../constants';

interface ProfileProps {
  onOpenSupportChat: (order: Order) => void;
}

const mockOrders: Order[] = [
    {
        id: 'SOL-84321',
        date: '2024-06-15',
        total: 24999,
        status: 'Shipped',
        items: [{ ...PRODUCTS[0], quantity: 1 }]
    },
    {
        id: 'SOL-75984',
        date: '2024-05-28',
        total: 51998,
        status: 'Delivered',
        items: [{ ...PRODUCTS[3], quantity: 2 }, { ...PRODUCTS[6], quantity: 2 }]
    },
];

const statusColorMap = {
    'Shipped': 'text-blue-600 bg-blue-100',
    'Delivered': 'text-green-600 bg-green-100',
    'Processing': 'text-amber-600 bg-amber-100',
    'Cancelled': 'text-red-600 bg-red-100',
};

export const Profile: React.FC<ProfileProps> = ({ onOpenSupportChat }) => {
    const { onNavigate } = useApp();
  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <h1 className="text-3xl font-bold text-slate-800 mb-8">My Account</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left Panel */}
          <div className="md:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h2 className="text-xl font-semibold text-slate-700 mb-4">Profile Information</h2>
                <div className="space-y-2 text-sm">
                    <p><strong>Name:</strong> Alex Doe</p>
                    <p><strong>Email:</strong> alex.doe@example.com</p>
                </div>
            </div>
             <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h2 className="text-xl font-semibold text-slate-700 mb-2">Seller Tools</h2>
                <p className="text-slate-600 mb-4 text-sm">Manage your products and view sales data.</p>
                <button 
                    onClick={() => onNavigate('sellerDashboard')}
                    className="w-full text-sm inline-flex items-center justify-center gap-2 bg-sky-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-sky-600 transition-colors"
                >
                    Go to Seller Dashboard
                </button>
            </div>
          </div>

          {/* Right Panel - Order History */}
          <div className="md:col-span-2 bg-white p-6 rounded-lg shadow-sm border">
            <h2 className="text-xl font-semibold text-slate-700 mb-4">Order History</h2>
            <div className="space-y-6">
                {mockOrders.length > 0 ? mockOrders.map(order => (
                    <div key={order.id} className="border-b pb-4 last:border-0 last:pb-0">
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="font-bold text-slate-800">Order #{order.id}</h3>
                                <p className="text-sm text-slate-500">Date: {order.date}</p>
                            </div>
                            <span className={`text-xs font-bold px-2 py-1 rounded-full ${statusColorMap[order.status]}`}>{order.status}</span>
                        </div>
                        <div className="mt-2 text-sm">
                            {order.items.map(item => (
                                <div key={item.id} className="flex justify-between items-center text-slate-600">
                                    <span>{item.quantity} x {item.name}</span>
                                    <span>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                                </div>
                            ))}
                        </div>
                         <div className="flex justify-between items-center mt-2 pt-2 border-t">
                            <span className="font-bold text-slate-800">Total: ₹{order.total.toLocaleString('en-IN')}</span>
                             <button onClick={() => onOpenSupportChat(order)} className="text-sm text-sky-600 font-semibold hover:underline">
                                Get Help with this Order
                            </button>
                        </div>
                    </div>
                )) : (
                     <p className="text-slate-500">You have no recent orders.</p>
                )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
