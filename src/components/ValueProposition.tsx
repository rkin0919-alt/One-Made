import React from 'react';
import { ShieldCheck, Scissors, Check, Clock } from 'lucide-react';

export function ValueProposition() {
  const values = [
    { icon: ShieldCheck, title: 'Premium Fabric', desc: 'Custom-milled heavyweight cotton that gets better with every wash.' },
    { icon: Scissors, title: 'Tailored Fit', desc: 'Engineered to drape perfectly. No boxy cuts, no awkward lengths.' },
    { icon: Check, title: 'Minimalist Design', desc: 'Timeless aesthetics. No loud logos, just quiet confidence.' },
    { icon: Clock, title: 'Limited Runs', desc: 'We produce in small batches to eliminate waste and ensure exclusivity.' },
  ];

  return (
    <section className="py-24 bg-zinc-950 text-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold uppercase tracking-tight">Why One Made?</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {values.map((v, i) => (
            <div key={i} className="text-center flex flex-col items-center">
              <div className="w-16 h-16 bg-zinc-900 border border-zinc-800 rounded-full flex items-center justify-center mb-6">
                <v.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-xl mb-3 uppercase tracking-widest">{v.title}</h3>
              <p className="text-zinc-400 leading-relaxed font-medium">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
