
import React from 'react';
import { View } from '../types';
import { useApp } from '../context/AppContext';
import { useCart } from '../hooks/useCart';
import { Icon } from './Icon';

interface BottomNavProps {
  currentView: View;
  isLoggedIn: boolean;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentView, isLoggedIn }) => {
  const { onNavigate } = useApp();
  const { cartCount } = useCart();

  const navItems = [
    { view: 'home' as View, label: 'Home', icon: 'home-modern' },
    { view: 'products' as View, label: 'Search', icon: 'search' },
    { view: 'cart' as View, label: 'Cart', icon: 'cart', badge: cartCount > 0 ? cartCount : undefined },
    { view: 'wishlist' as View, label: 'Wishlist', icon: 'heart' },
    { view: 'profile' as View, label: 'Profile', icon: 'user', needsLogin: true },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 shadow-[0_-1px_3px_rgba(0,0,0,0.1)] z-40">
      <div className="flex justify-around items-center h-16">
        {navItems.map(item => {
          const isActive = currentView === item.view;
          const targetView = item.needsLogin && !isLoggedIn ? 'login' as View : item.view;

          return (
            <button
              key={item.view}
              onClick={() => onNavigate(targetView)}
              className={`flex flex-col items-center justify-center w-full pt-1 transition-colors duration-200 ${
                isActive ? 'text-sky-500' : 'text-slate-500 hover:text-sky-500'
              }`}
            >
              <div className="relative">
                <Icon name={item.icon} className="w-6 h-6" />
                {item.badge && (
                  <span className="absolute -top-1 -right-2.5 bg-sky-500 text-white text-xs font-semibold rounded-full w-4 h-4 flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className={`text-xs mt-1 ${isActive ? 'font-semibold' : 'font-normal'}`}>{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
