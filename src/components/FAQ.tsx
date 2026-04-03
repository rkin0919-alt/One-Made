import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  
  const faqs = [
    { q: 'How long does shipping take?', a: 'All orders ship within 24 hours. Standard shipping takes 3-5 business days. Express options are available at checkout.' },
    { q: 'What is your return policy?', a: 'We offer a 30-day perfect fit guarantee. If you don\'t love it, return it for a full refund or exchange, no questions asked.' },
    { q: 'How do the shirts fit?', a: 'Our shirts are true to size with a slightly tailored fit. If you prefer a looser fit, we recommend sizing up or choosing our Oversized cut.' },
    { q: 'Will the shirts shrink?', a: 'Our fabrics are pre-shrunk, but we recommend washing on cold and hang drying to maintain the perfect fit and extend the life of the garment.' },
  ];

  return (
    <section className="py-24 px-4 max-w-3xl mx-auto">
      <h2 className="font-heading text-4xl md:text-5xl font-bold uppercase tracking-tight text-center mb-16">Frequently Asked Questions</h2>
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="border border-zinc-200 bg-white">
            <button 
              className="w-full px-6 py-5 flex items-center justify-between font-bold text-left uppercase tracking-widest text-sm"
              onClick={() => setOpen(open === i ? null : i)}
            >
              {faq.q}
              {open === i ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
            </button>
            <AnimatePresence>
              {open === i && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-5 text-zinc-600 font-medium">
                    {faq.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}
