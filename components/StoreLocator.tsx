
import React from 'react';
import { STORES } from '../constants';

export const StoreLocator: React.FC = () => {
  return (
    <div className="bg-white py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-800">Our Store Locations</h1>
          <p className="mt-4 text-lg text-slate-600">Find a Solarize store near you.</p>
        </div>
        
        {/* In a real app, this would be an interactive map like Google Maps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {STORES.map(store => (
            <div key={store.id} className="bg-slate-50 border border-slate-200 rounded-lg p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900">{store.name}</h2>
              <p className="text-slate-600 mt-2">{store.address}</p>
              <p className="text-slate-600">{store.city}</p>
              <a 
                href={`https://www.google.com/maps?q=${store.lat},${store.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-sky-600 font-semibold hover:underline"
              >
                Get Directions &rarr;
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
