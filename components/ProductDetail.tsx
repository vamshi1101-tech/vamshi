
import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Product } from '../types';
import { useCart } from '../hooks/useCart';
import { useApp } from '../context/AppContext';
import { Icon } from './Icon';

interface ProductDetailProps {
  product: Product;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ product }) => {
  const { onNavigate, showToast } = useApp();
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useCart();
  
  const [quantity, setQuantity] = useState(1);
  const [isSummaryLoading, setIsSummaryLoading] = useState(false);
  const [aiSummary, setAiSummary] = useState('');

  const inWishlist = isInWishlist(product.id);

  const handleWishlistClick = () => {
    if (inWishlist) {
      removeFromWishlist(product.id);
      showToast('Removed from Wishlist', 'info');
    } else {
      addToWishlist(product.id);
      showToast('Added to Wishlist!', 'success');
    }
  };
  
  const handleAddToCart = () => {
    addToCart(product, quantity);
    showToast(`${quantity} x ${product.name} added to cart!`, 'success');
  };
  
  const handleGenerateSummary = async () => {
    setIsSummaryLoading(true);
    setAiSummary('');
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
        const prompt = `Please summarize the key benefits of a product with these specifications for a non-technical person. Keep it under 50 words. Specs: ${JSON.stringify(product.specs)}`;
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        
        setAiSummary(response.text);
    } catch (error) {
        console.error("Error generating summary:", error);
        setAiSummary("Could not generate summary at this time.");
    } finally {
        setIsSummaryLoading(false);
    }
  };

  return (
    <div className="bg-white py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <button onClick={() => onNavigate('products')} className="mb-8 text-sm font-medium text-slate-600 hover:text-slate-900 flex items-center gap-1 transition-colors">
          &larr; Back to Products
        </button>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div>
            <img src={product.imageUrl} alt={product.name} className="w-full rounded-lg shadow-lg object-cover aspect-square" />
          </div>
          
          {/* Product Info */}
          <div>
            <span className="text-sm font-semibold text-sky-600 uppercase">{product.category}</span>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mt-2 mb-4">{product.name}</h1>
            <p className="text-slate-600 text-lg mb-6">{product.description}</p>
            <p className="text-4xl font-extrabold text-slate-900 mb-6">
              ₹{product.price.toLocaleString('en-IN')}
            </p>
            
            {/* Add to Cart */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center border rounded-lg">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-l-lg transition-colors">-</button>
                <span className="px-4 py-2 font-semibold">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-r-lg transition-colors">+</button>
              </div>
              <button 
                onClick={handleAddToCart}
                className="flex-grow bg-sky-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-sky-600 transition-colors"
              >
                Add to Cart
              </button>
              <button
                onClick={handleWishlistClick}
                className="p-3 border rounded-lg text-slate-500 hover:text-red-500 hover:border-red-500 transition-colors"
                aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <Icon name="heart" className={`w-6 h-6 ${inWishlist ? 'text-red-500 fill-current' : ''}`} />
              </button>
            </div>
            
            {/* Specifications */}
            <div className="border-t pt-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-slate-800">Specifications</h2>
                <button onClick={handleGenerateSummary} disabled={isSummaryLoading} className="text-sm flex items-center gap-1.5 text-sky-600 font-semibold hover:text-sky-800 disabled:opacity-50 disabled:cursor-wait">
                    <Icon name="sparkles" className="w-4 h-4" />
                    {isSummaryLoading ? "Summarizing..." : "AI Summary"}
                </button>
              </div>

              {aiSummary && (
                <div className="mb-4 p-4 bg-sky-50 border border-sky-200 text-sky-800 rounded-lg">
                    <p className="text-sm">{aiSummary}</p>
                </div>
              )}

              <ul className="space-y-2">
                {Object.entries(product.specs).map(([key, value]) => (
                  <li key={key} className="flex justify-between text-slate-700">
                    <span className="font-medium">{key}</span>
                    <span>{value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
