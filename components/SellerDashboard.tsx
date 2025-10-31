
import React from 'react';
import { PRODUCTS } from '../constants';
import { useApp } from '../context/AppContext';
import { Icon } from './Icon';

interface SellerDashboardProps {}

export const SellerDashboard: React.FC<SellerDashboardProps> = () => {
  const { onNavigate } = useApp();
  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-slate-800">Seller Dashboard</h1>
          <button 
            onClick={() => onNavigate('addProduct')}
            className="flex items-center gap-2 bg-sky-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-sky-600 transition-colors"
          >
            <Icon name="plus-circle" className="w-5 h-5" />
            Add New Product
          </button>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-xl font-semibold text-slate-700 mb-4">Your Products</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b">
                  <th className="p-2">Name</th>
                  <th className="p-2">Category</th>
                  <th className="p-2">Price</th>
                  <th className="p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {PRODUCTS.map(product => (
                  <tr key={product.id} className="border-b hover:bg-slate-50">
                    <td className="p-2 font-medium">{product.name}</td>
                    <td className="p-2 text-slate-600">{product.category}</td>
                    <td className="p-2 text-slate-600">₹{product.price.toLocaleString('en-IN')}</td>
                    <td className="p-2">
                      <button className="text-slate-500 hover:text-red-500 transition-colors">
                        <Icon name="trash" className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
