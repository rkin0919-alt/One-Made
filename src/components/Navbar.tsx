import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu } from 'lucide-react';

export function Navbar({ onOpenCart }: { onOpenCart: () => void }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-40 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button className={`md:hidden ${scrolled ? 'text-black' : 'text-white'}`}>
            <Menu className="w-6 h-6" />
          </button>
          <div className={`hidden md:flex items-center gap-6 font-semibold text-sm uppercase tracking-wide ${scrolled ? 'text-black' : 'text-white'}`}>
            <a href="#" className="hover:opacity-70 transition-opacity">Shop</a>
            <a href="#" className="hover:opacity-70 transition-opacity">About</a>
            <a href="#" className="hover:opacity-70 transition-opacity">Fit Guide</a>
          </div>
        </div>
        
        <div className={`font-heading text-2xl md:text-3xl font-bold uppercase tracking-tighter ${scrolled ? 'text-black' : 'text-white'}`}>
          One Made
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={onOpenCart}
            className={`flex items-center gap-2 font-semibold text-sm uppercase tracking-wide ${scrolled ? 'text-black' : 'text-white'} hover:opacity-70 transition-opacity`}
          >
            <span className="hidden md:inline">Cart</span>
            <ShoppingBag className="w-5 h-5" />
            <span className="w-5 h-5 rounded-full bg-red-600 text-white text-xs flex items-center justify-center">1</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
