import React from 'react';
import { Icon } from './Icon';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-800 text-slate-300">
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          
          {/* Logo & Copyright */}
          <div>
            <div className="flex justify-center md:justify-start items-center gap-2 text-lg font-bold text-white mb-2">
              <Icon name="sun" className="w-7 h-7 text-amber-400" />
              <span>Solarize</span>
            </div>
            <p className="text-sm text-slate-400">&copy; {new Date().getFullYear()} Solarize Inc. All rights reserved.</p>
          </div>
          
          {/* Quick Links */}
          <div className="flex flex-col space-y-2 text-sm">
            <h4 className="font-semibold text-white mb-2 uppercase tracking-wider">Quick Links</h4>
            <a href="#" className="text-slate-400 hover:text-white transition-colors">About Us</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors">Contact</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors">Terms of Service</a>
          </div>
          
          {/* Social Media */}
          <div>
            <h4 className="font-semibold text-white mb-2 uppercase tracking-wider">Follow Us</h4>
            <div className="flex justify-center md:justify-start space-x-4 mt-4">
              <a href="#" className="text-slate-400 hover:text-white transition-colors" aria-label="Facebook">
                <Icon name="facebook" className="w-6 h-6" />
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors" aria-label="Twitter">
                <Icon name="twitter" className="w-6 h-6" />
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors" aria-label="Instagram">
                <Icon name="instagram" className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
