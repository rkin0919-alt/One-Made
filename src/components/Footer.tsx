import React from 'react';

export function Footer() {
  return (
    <footer className="bg-black text-white pt-24 pb-10 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <h3 className="font-heading text-3xl font-bold uppercase tracking-tight mb-6">One Made</h3>
          <p className="text-zinc-400 max-w-sm mb-8 font-medium">
            Premium minimalist streetwear. Engineered for the perfect fit. Not mass-made. Made for one.
          </p>
          <div className="flex gap-4 mb-8">
            <div className="w-10 h-10 bg-zinc-900 border border-zinc-800 rounded-full flex items-center justify-center hover:bg-zinc-800 cursor-pointer transition-colors font-bold text-xs">IG</div>
            <div className="w-10 h-10 bg-zinc-900 border border-zinc-800 rounded-full flex items-center justify-center hover:bg-zinc-800 cursor-pointer transition-colors font-bold text-xs">TT</div>
            <div className="w-10 h-10 bg-zinc-900 border border-zinc-800 rounded-full flex items-center justify-center hover:bg-zinc-800 cursor-pointer transition-colors font-bold text-xs">TW</div>
          </div>
          <div className="max-w-sm">
            <h4 className="font-bold uppercase tracking-widest text-sm mb-4">Get early access to drops</h4>
            <div className="flex">
              <input type="email" placeholder="Enter your email" className="bg-zinc-900 border border-zinc-800 text-white px-4 py-3 w-full focus:outline-none focus:border-zinc-600 transition-colors" />
              <button className="bg-white text-black font-bold uppercase tracking-widest px-6 py-3 hover:bg-zinc-200 transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>
        
        <div>
          <h4 className="font-bold uppercase tracking-widest text-sm mb-6">Shop</h4>
          <ul className="space-y-4 text-zinc-400 font-medium">
            <li><a href="#" className="hover:text-white transition-colors">All Products</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Best Sellers</a></li>
            <li><a href="#" className="hover:text-white transition-colors">New Arrivals</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Fit Guide</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold uppercase tracking-widest text-sm mb-6">Support</h4>
          <ul className="space-y-4 text-zinc-400 font-medium">
            <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Shipping & Returns</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Track Order</a></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto border-t border-zinc-900 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-zinc-600 font-medium">
        <p>&copy; 2026 One Made. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-zinc-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-zinc-400 transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
