
import React from 'react';
import { useCart } from '../hooks/useCart';
import { useApp } from '../context/AppContext';

interface CheckoutProps {}

const inputClass = "mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-sky-500 focus:ring-sky-500 sm:text-sm transition-colors";
const labelClass = "block text-sm font-medium text-slate-700";

export const Checkout: React.FC<CheckoutProps> = () => {
  const { onNavigate } = useApp();
  const { cartTotal, cartItems, clearCart } = useCart();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would process the payment here.
    clearCart();
    onNavigate('orderSuccess');
  };

  if (cartItems.length === 0) {
    return (
        <div className="bg-slate-50 min-h-screen flex items-center justify-center">
             <div className="text-center py-20 bg-white rounded-lg shadow-sm border max-w-md w-full">
                <h2 className="text-2xl font-semibold text-slate-800">Your cart is empty</h2>
                <p className="text-slate-600 mt-2 mb-6">Please add items to your cart before checking out.</p>
                <button
                onClick={() => onNavigate('products')}
                className="bg-sky-500 text-white font-semibold py-3 px-6 rounded-lg hover:bg-sky-600 transition-colors"
                >
                Start Shopping
                </button>
            </div>
        </div>
    )
  }

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <h1 className="text-3xl font-bold text-slate-800 mb-8">Checkout</h1>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Shipping and Payment Forms */}
          <div className="lg:col-span-2 space-y-8">
            {/* Shipping Information */}
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <h2 className="text-xl font-semibold text-slate-700 border-b pb-4 mb-6">Shipping Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className={labelClass}>First Name</label>
                  <input type="text" id="firstName" className={inputClass} required />
                </div>
                <div>
                  <label htmlFor="lastName" className={labelClass}>Last Name</label>
                  <input type="text" id="lastName" className={inputClass} required />
                </div>
                <div className="md:col-span-2">
                  <label htmlFor="address" className={labelClass}>Address</label>
                  <input type="text" id="address" className={inputClass} required />
                </div>
                <div>
                  <label htmlFor="city" className={labelClass}>City</label>
                  <input type="text" id="city" className={inputClass} required />
                </div>
                 <div>
                  <label htmlFor="zip" className={labelClass}>ZIP Code</label>
                  <input type="text" id="zip" className={inputClass} required />
                </div>
              </div>
            </div>

            {/* Payment Details */}
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <h2 className="text-xl font-semibold text-slate-700 border-b pb-4 mb-6">Payment Details</h2>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label htmlFor="cardNumber" className={labelClass}>Card Number</label>
                  <input type="text" id="cardNumber" placeholder="xxxx xxxx xxxx xxxx" className={inputClass} required />
                </div>
                <div>
                  <label htmlFor="expiry" className={labelClass}>Expiry Date</label>
                  <input type="text" id="expiry" placeholder="MM / YY" className={inputClass} required />
                </div>
                <div>
                  <label htmlFor="cvc" className={labelClass}>CVC</label>
                  <input type="text" id="cvc" placeholder="123" className={inputClass} required />
                </div>
              </div>
            </div>
          </div>
          
          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow-sm border sticky top-24">
              <h2 className="text-xl font-semibold border-b pb-4 mb-4">Order Summary</h2>
              <div className="space-y-4 max-h-64 overflow-y-auto pr-2">
                {cartItems.map(item => (
                  <div key={item.id} className="flex justify-between items-start gap-2 text-sm">
                    <span className="font-medium">{item.name} x {item.quantity}</span>
                    <span className="text-slate-600">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between font-bold text-lg border-t pt-4 mt-4">
                <span>Total</span>
                <span>₹{cartTotal.toLocaleString('en-IN')}</span>
              </div>
              <button 
                type="submit"
                className="w-full bg-sky-500 text-white font-bold py-3 rounded-lg mt-6 hover:bg-sky-600 transition-colors"
              >
                Place Order
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
