
import React from 'react';
import { View } from '../types';
import { Icon } from './Icon';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: View) => void;
  isLoggedIn: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, onNavigate, isLoggedIn }) => {
  const navLinks: { view: View; label: string }[] = [
    { view: 'home', label: 'Home' },
    { view: 'products', label: 'Products' },
    { view: 'stores', label: 'Stores' },
    { view: 'wishlist', label: 'Wishlist' },
    { view: 'projectPlanner', label: 'Project Planner' },
  ];

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-[55] transition-opacity duration-300 ease-in-out md:hidden ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden="true"
      ></div>

      {/* Sidebar */}
      <div
        id="mobile-menu"
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-xl z-[60] transform transition-transform duration-300 ease-in-out md:hidden flex flex-col ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex justify-between items-center p-4 border-b">
          <span className="font-bold text-lg text-slate-700">Menu</span>
          <button onClick={onClose} className="p-2 text-slate-500 hover:text-slate-800">
            <span className="sr-only">Close menu</span>
            <Icon name="close" className="w-6 h-6" />
          </button>
        </div>
        <nav className="p-4 flex-grow">
          <ul className="space-y-2">
            {navLinks.map(({ view, label }) => (
              <li key={view}>
                <button
                  onClick={() => onNavigate(view)}
                  className="w-full text-left py-2 px-3 rounded-md text-slate-600 hover:bg-slate-100 hover:text-slate-900 font-medium transition-colors"
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <div className="p-4 border-t">
           <button
              onClick={() => onNavigate(isLoggedIn ? 'profile' : 'login')}
              className="w-full text-left py-2 px-3 rounded-md text-slate-600 hover:bg-slate-100 hover:text-slate-900 font-medium flex items-center gap-2 transition-colors"
            >
              <Icon name="user" className="w-5 h-5"/>
              <span>{isLoggedIn ? 'My Account' : 'Login / Sign Up'}</span>
            </button>
        </div>
      </div>
    </>
  );
};
