
import React from 'react';
import { useCart } from '../hooks/useCart';
import { useApp } from '../context/AppContext';
import { Icon } from './Icon';

interface CartProps {}

export const Cart: React.FC<CartProps> = () => {
  const { onNavigate } = useApp();
  const { cartItems, removeFromCart, updateQuantity, cartTotal, cartCount, clearCart } = useCart();

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-8">Your Shopping Cart</h1>
        {cartCount > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-sm border">
              <div className="flex justify-between items-center border-b pb-4 mb-4">
                <h2 className="text-xl font-semibold">Products ({cartCount})</h2>
                <button onClick={clearCart} className="text-sm text-red-500 hover:underline">Clear All</button>
              </div>
              <div className="space-y-6">
                {cartItems.map(item => (
                  <div key={item.id} className="flex items-center gap-4 border-b pb-4 last:border-b-0 last:pb-0">
                    <img src={item.imageUrl} alt={item.name} className="w-24 h-24 object-cover rounded-lg" />
                    <div className="flex-grow">
                      <h3 className="font-semibold text-slate-800">{item.name}</h3>
                      <p className="text-sm text-slate-500">{item.brand}</p>
                      <p className="text-lg font-bold text-slate-900 mt-1">₹{item.price.toLocaleString('en-IN')}</p>
                    </div>
                    <div className="flex items-center border rounded-lg">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-3 py-1 text-slate-600 hover:bg-slate-100 transition-colors">-</button>
                      <span className="px-3 py-1 font-semibold">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-3 py-1 text-slate-600 hover:bg-slate-100 transition-colors">+</button>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="text-slate-500 hover:text-red-500 p-2 transition-colors">
                      <Icon name="trash" className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-lg shadow-sm border sticky top-24">
                <h2 className="text-xl font-semibold border-b pb-4 mb-4">Order Summary</h2>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>Free</span>
                  </div>
                </div>
                <div className="flex justify-between font-bold text-lg border-t pt-4">
                  <span>Total</span>
                  <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                </div>
                <button 
                  onClick={() => onNavigate('checkout')}
                  className="w-full bg-sky-500 text-white font-bold py-3 rounded-lg mt-6 hover:bg-sky-600 transition-colors"
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-lg shadow-sm border">
            <h2 className="text-2xl font-semibold text-slate-800">Your cart is empty</h2>
            <p className="text-slate-600 mt-2 mb-6">Looks like you haven't added anything to your cart yet.</p>
            <button
              onClick={() => onNavigate('products')}
              className="bg-sky-500 text-white font-semibold py-3 px-6 rounded-lg hover:bg-sky-600 transition-colors"
            >
              Start Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
