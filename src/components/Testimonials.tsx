import React from 'react';
import { Star } from 'lucide-react';

export function Testimonials() {
  const reviews = [
    { name: 'Marcus T.', text: "I've replaced my entire wardrobe with these. The heavyweight cotton feels incredibly premium.", img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200' },
    { name: 'James L.', text: "Finally, a shirt that fits my shoulders but doesn't billow at the waist. Perfect cut.", img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200' },
    { name: 'Sarah W.', text: "Bought these for my boyfriend. He looks amazing in them and says they're the most comfortable shirts he owns.", img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200' },
  ];

  return (
    <section className="py-24 px-4 max-w-7xl mx-auto">
      <h2 className="font-heading text-4xl md:text-5xl font-bold uppercase tracking-tight text-center mb-16">Don't Just Take<br/>Our Word For It</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {reviews.map((r, i) => (
          <div key={i} className="bg-zinc-50 p-8 border border-zinc-200 relative">
            <div className="flex text-black mb-6">
              {[1,2,3,4,5].map(star => <Star key={star} className="w-4 h-4 fill-current" />)}
            </div>
            <p className="text-lg font-medium mb-8 text-zinc-800">"{r.text}"</p>
            <div className="flex items-center gap-4">
              <img src={r.img} alt={r.name} className="w-12 h-12 rounded-full object-cover grayscale" />
              <span className="font-bold uppercase tracking-widest text-sm">{r.name}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
