
import React from 'react';
import { Product } from '../types';
import { useCart } from '../hooks/useCart';
import { useApp } from '../context/AppContext';
import { Icon } from './Icon';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { onNavigate, showToast } = useApp();
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useCart();
  const inWishlist = isInWishlist(product.id);

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (inWishlist) {
      removeFromWishlist(product.id);
      showToast('Removed from Wishlist', 'info');
    } else {
      addToWishlist(product.id);
      showToast('Added to Wishlist!', 'success');
    }
  };

  const handleAddToCartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1);
    showToast('Added to Cart!', 'success');
  };

  return (
    <div 
      className="bg-white rounded-lg shadow-md overflow-hidden group cursor-pointer border border-slate-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col"
      onClick={() => onNavigate('productDetail', product)}
    >
      <div className="relative">
        <img src={product.imageUrl} alt={product.name} className="w-full h-48 object-cover" />
        <button
          onClick={handleWishlistClick}
          className="absolute top-3 right-3 bg-white/80 backdrop-blur-sm p-2 rounded-full text-slate-500 hover:text-red-500 transition-colors"
          aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Icon name="heart" className={`w-5 h-5 ${inWishlist ? 'text-red-500 fill-current' : ''}`} />
        </button>
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-slate-800 truncate group-hover:text-sky-600 transition-colors">{product.name}</h3>
        <p className="text-sm text-slate-500 mb-2">{product.brand}</p>
        <p className="text-sm text-slate-600 flex-grow">{product.description.substring(0, 60)}...</p>
        <div className="mt-4 flex justify-between items-center">
          <p className="text-xl font-bold text-slate-900">
            ₹{product.price.toLocaleString('en-IN')}
          </p>
          <button
            onClick={handleAddToCartClick}
            className="bg-sky-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-sky-600 transition-colors text-sm"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};
