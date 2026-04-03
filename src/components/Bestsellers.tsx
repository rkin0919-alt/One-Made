import React from 'react';
import { ArrowRight } from 'lucide-react';

export const PRODUCTS = [
  {
    id: 'p1',
    name: 'The Essential Heavyweight',
    price: 45,
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=800',
    badge: 'Best Seller'
  },
  {
    id: 'p2',
    name: 'The Classic White',
    price: 40,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800',
    badge: 'Almost Gone'
  },
  {
    id: 'p3',
    name: 'The Midnight Black',
    price: 40,
    image: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'p4',
    name: 'The Oversized Drop',
    price: 50,
    image: 'https://images.unsplash.com/photo-1618517351616-38fb9c5210c6?auto=format&fit=crop&q=80&w=800',
    badge: 'New'
  }
];

export function Bestsellers({ onSelectProduct }: { onSelectProduct: (p: any) => void }) {
  return (
    <section className="py-24 px-4 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-4">
        <div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold uppercase tracking-tight">The Core Collection</h2>
          <p className="text-zinc-500 mt-2 text-lg">Everything you need. Nothing you don't.</p>
        </div>
        <button className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:text-zinc-600 transition-colors pb-1 border-b-2 border-black hover:border-zinc-600">
          View All <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        {PRODUCTS.map(product => (
          <div key={product.id} className="group cursor-pointer" onClick={() => onSelectProduct(product)}>
            <div className="relative aspect-[4/5] bg-zinc-100 mb-4 overflow-hidden">
              {product.badge && (
                <div className="absolute top-3 left-3 z-10 bg-black text-white text-xs font-bold uppercase tracking-widest px-3 py-1.5">
                  {product.badge}
                </div>
              )}
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 bg-gradient-to-t from-black/60 to-transparent">
                <button 
                  className="w-full bg-white text-black font-bold py-3.5 uppercase tracking-widest text-sm hover:bg-zinc-200 transition-colors shadow-lg"
                  onClick={(e) => { e.stopPropagation(); onSelectProduct(product); }}
                >
                  Quick Add
                </button>
              </div>
            </div>
            <h3 className="font-bold text-lg uppercase tracking-wide">{product.name}</h3>
            <p className="text-zinc-500 font-medium">${product.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
