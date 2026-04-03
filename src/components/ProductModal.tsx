import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, ShieldCheck, Scissors, Clock, ShoppingBag } from 'lucide-react';

export function ProductModal({ product, onClose, onAddToCart }: { product: any, onClose: () => void, onAddToCart: () => void }) {
  const [size, setSize] = useState('M');
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div 
        initial={{ opacity: 0, y: 100, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 100, scale: 0.95 }}
        className="relative bg-white w-full max-w-5xl max-h-[90vh] overflow-y-auto flex flex-col md:flex-row shadow-2xl"
      >
        <button onClick={onClose} className="absolute top-4 right-4 z-10 p-2 bg-white/50 backdrop-blur rounded-full hover:bg-white transition-colors">
          <X className="w-6 h-6" />
        </button>
        
        <div className="w-full md:w-1/2 bg-zinc-100">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover aspect-[4/5] md:aspect-auto" />
        </div>
        
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col">
          <div className="mb-4 inline-block px-3 py-1.5 bg-red-100 text-red-700 text-xs font-bold uppercase tracking-widest self-start">
            Selling Fast - Only 5 Left
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold uppercase tracking-tight mb-2">{product.name}</h2>
          <p className="text-2xl text-zinc-500 mb-8 font-medium">${product.price}</p>
          
          <div className="space-y-4 mb-10">
            <div className="flex items-center gap-3 text-zinc-700 font-medium">
              <ShieldCheck className="w-5 h-5 text-black" />
              <span>Premium heavyweight cotton (240gsm)</span>
            </div>
            <div className="flex items-center gap-3 text-zinc-700 font-medium">
              <Scissors className="w-5 h-5 text-black" />
              <span>Tailored fit, pre-shrunk</span>
            </div>
            <div className="flex items-center gap-3 text-zinc-700 font-medium">
              <Clock className="w-5 h-5 text-black" />
              <span>Free shipping & 30-day returns</span>
            </div>
          </div>
          
          <div className="mb-10">
            <div className="flex justify-between items-center mb-4">
              <span className="font-bold uppercase tracking-widest text-sm">Select Size</span>
              <button className="text-sm text-zinc-500 underline font-medium">Size Guide</button>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {['S', 'M', 'L', 'XL'].map(s => (
                <button 
                  key={s}
                  onClick={() => setSize(s)}
                  className={`py-3 border font-bold transition-colors ${size === s ? 'border-black bg-black text-white' : 'border-zinc-300 hover:border-black'}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          
          <div className="mt-auto">
            <button 
              onClick={onAddToCart}
              className="w-full py-5 bg-black text-white font-bold text-lg uppercase tracking-widest hover:bg-zinc-800 transition-colors flex items-center justify-center gap-3 shadow-xl"
            >
              <ShoppingBag className="w-5 h-5" /> Add To Cart - ${product.price}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
