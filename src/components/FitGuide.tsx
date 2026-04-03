import React from 'react';

export function FitGuide() {
  return (
    <section className="py-24 bg-zinc-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold uppercase tracking-tight">Find Your Fit</h2>
          <p className="text-zinc-500 mt-4 text-lg font-medium">Designed for every body type.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: 'Slim', desc: 'Tapered through the chest and waist for a sharp, tailored look.', img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=600' },
            { name: 'Relaxed', desc: 'Our signature fit. Room to breathe without looking sloppy.', img: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=600' },
            { name: 'Oversized', desc: 'Dropped shoulders and a boxier cut for a modern streetwear aesthetic.', img: 'https://images.unsplash.com/photo-1618517351616-38fb9c5210c6?auto=format&fit=crop&q=80&w=600' }
          ].map((fit, i) => (
            <div key={i} className="bg-white p-6 shadow-sm border border-zinc-200 group">
              <div className="aspect-[3/4] mb-6 bg-zinc-100 overflow-hidden">
                <img src={fit.img} alt={fit.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <h3 className="font-bold text-xl uppercase tracking-widest mb-3">{fit.name}</h3>
              <p className="text-zinc-600 font-medium">{fit.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
