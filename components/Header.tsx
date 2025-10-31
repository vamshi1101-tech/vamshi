
import React, { useState } from 'react';
import { View } from '../types';
import { useCart } from '../hooks/useCart';
import { useApp } from '../context/AppContext';
import { Icon } from './Icon';
import { Sidebar } from './Sidebar';

interface HeaderProps {
  isLoggedIn?: boolean;
  onOpenVisualSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({ isLoggedIn = false, onOpenVisualSearch }) => {
  const { onNavigate } = useApp();
  const { cartCount } = useCart();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navLinks: { view: View; label: string }[] = [
    { view: 'products', label: 'Products' },
    { view: 'stores', label: 'Stores' },
    { view: 'projectPlanner', label: 'Project Planner' },
  ];

  const handleSidebarNavigate = (view: View) => {
    onNavigate(view);
    setIsSidebarOpen(false);
  };

  return (
    <>
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <button onClick={() => onNavigate('home')} className="flex items-center gap-2 text-xl font-bold text-slate-800">
                <Icon name="sun" className="w-7 h-7 text-amber-400" />
                <span>Solarize</span>
              </button>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex md:space-x-8">
              {navLinks.map(link => (
                <button 
                  key={link.view}
                  onClick={() => onNavigate(link.view)} 
                  className="text-slate-600 hover:text-sky-500 font-medium transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* Icons */}
            <div className="flex items-center space-x-4">
               <button 
                onClick={onOpenVisualSearch}
                className="relative text-slate-500 hover:text-slate-800 transition-colors"
                aria-label="Visual Search"
              >
                <Icon name="camera" className="w-6 h-6" />
              </button>
              <button 
                onClick={() => onNavigate('wishlist')} 
                className="relative hidden md:block text-slate-500 hover:text-slate-800 transition-colors"
                aria-label="Wishlist"
              >
                <Icon name="heart" className="w-6 h-6" />
              </button>
              <button 
                onClick={() => onNavigate('cart')}
                className="relative hidden md:block text-slate-500 hover:text-slate-800 transition-colors"
                aria-label="Shopping Cart"
              >
                <Icon name="cart" className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-sky-500 text-white text-xs font-semibold rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
              <button 
                onClick={() => onNavigate(isLoggedIn ? 'profile' : 'login')}
                className="hidden md:block text-slate-500 hover:text-slate-800 transition-colors"
                aria-label="My Account"
              >
                <Icon name="user" className="w-6 h-6" />
              </button>
              {/* Mobile Menu Button */}
              <button 
                className="md:hidden text-slate-500 hover:text-slate-800 transition-colors"
                onClick={() => setIsSidebarOpen(true)}
                aria-label="Open menu"
              >
                <Icon name="menu" className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
        onNavigate={handleSidebarNavigate}
        isLoggedIn={isLoggedIn}
      />
    </>
  );
};
