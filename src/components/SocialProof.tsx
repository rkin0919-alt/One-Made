import React from 'react';
import { Star } from 'lucide-react';

export function SocialProof() {
  return (
    <div className="bg-zinc-950 text-white py-5 overflow-hidden border-y border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex">
            {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />)}
          </div>
          <span className="text-sm font-bold tracking-widest uppercase">Trusted by 10,000+ customers</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-zinc-400 font-medium tracking-wide">
          <span>"Best fit I've ever worn." — Alex M.</span>
          <span className="w-1 h-1 bg-zinc-700 rounded-full" />
          <span>"Finally, a shirt that doesn't shrink." — David K.</span>
        </div>
      </div>
    </div>
  );
}
