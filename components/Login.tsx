
import React from 'react';
import { View } from '../types';

interface LoginProps {
  onLogin: () => void;
}

const inputClass = "mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-sky-500 focus:ring-sky-500 sm:text-sm transition-colors";
const labelClass = "block text-sm font-medium text-slate-700";

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="bg-slate-50 min-h-screen flex items-center justify-center py-12">
      <div className="max-w-md w-full mx-auto bg-white p-8 rounded-lg shadow-lg border">
        <h1 className="text-3xl font-bold text-slate-800 text-center mb-6">Login or Sign Up</h1>
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label htmlFor="email" className={labelClass}>Email Address</label>
            <input type="email" id="email" className={inputClass} required defaultValue="alex.doe@example.com" />
          </div>
          <div>
            <label htmlFor="password" className={labelClass}>Password</label>
            <input type="password" id="password" className={inputClass} required defaultValue="password" />
          </div>
          <button 
            type="submit"
            className="w-full bg-sky-500 text-white font-semibold py-3 px-6 rounded-lg hover:bg-sky-600 transition-colors"
          >
            Log In
          </button>
        </form>
      </div>
    </div>
  );
};
