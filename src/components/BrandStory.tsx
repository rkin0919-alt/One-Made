import React from 'react';

export function BrandStory() {
  return (
    <section className="py-24 px-4 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 lg:gap-20">
      <div className="flex-1 w-full">
        <img 
          src="https://images.unsplash.com/photo-1618517351616-38fb9c5210c6?auto=format&fit=crop&q=80&w=1000" 
          alt="Brand Story" 
          className="w-full aspect-square object-cover"
        />
      </div>
      <div className="flex-1">
        <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight mb-8 leading-tight">
          The End of<br/>Compromise.
        </h2>
        <div className="space-y-6 text-lg text-zinc-600 font-medium">
          <p>
            We got tired of choosing between cheap, ill-fitting shirts that fall apart after two washes, and overpriced designer labels that charge for a logo.
          </p>
          <p className="text-black font-bold text-xl">
            So we built One Made.
          </p>
          <p>
            Every stitch, every seam, every measurement has been obsessed over. We don't do seasonal collections. We do permanent essentials, perfected over time.
          </p>
        </div>
        <button className="mt-10 pb-1 border-b-2 border-black font-bold uppercase tracking-widest hover:text-zinc-600 hover:border-zinc-600 transition-colors">
          Read Our Story
        </button>
      </div>
    </section>
  );
}
