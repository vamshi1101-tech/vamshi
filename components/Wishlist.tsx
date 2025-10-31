
import React from 'react';
import { useCart } from '../hooks/useCart';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../constants';
import { ProductCard } from './ProductCard';

interface WishlistProps {}

export const Wishlist: React.FC<WishlistProps> = () => {
  const { onNavigate } = useApp();
  const { wishlist } = useCart();
  const wishlistedProducts = PRODUCTS.filter(p => wishlist.includes(p.id));

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-8">Your Wishlist</h1>
        {wishlistedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {wishlistedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-lg shadow-sm border">
            <h2 className="text-2xl font-semibold text-slate-800">Your wishlist is empty</h2>
            <p className="text-slate-600 mt-2 mb-6">Add your favorite products to your wishlist to see them here.</p>
            <button
              onClick={() => onNavigate('products')}
              className="bg-sky-500 text-white font-semibold py-3 px-6 rounded-lg hover:bg-sky-600 transition-colors"
            >
              Discover Products
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
