import React from 'react';

export function OfferSection() {
  return (
    <section className="py-24 bg-black text-white text-center px-4">
      <div className="max-w-3xl mx-auto">
        <div className="inline-block px-4 py-1.5 bg-white/10 border border-white/20 text-xs font-bold tracking-widest uppercase mb-8">
          Limited Time Offer
        </div>
        <h2 className="font-heading text-5xl md:text-6xl font-bold uppercase tracking-tight mb-6">
          Build Your Rotation
        </h2>
        <p className="text-xl text-zinc-400 mb-10 font-medium">
          Buy any 3 shirts, get <span className="text-white font-bold">15% off</span> your entire order. Automatically applied at checkout.
        </p>
        <button className="px-10 py-5 bg-white text-black font-bold text-lg hover:bg-zinc-200 transition-colors uppercase tracking-widest">
          Unlock Discount
        </button>
      </div>
    </section>
  );
}
