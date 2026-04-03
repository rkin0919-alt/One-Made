import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Info, X } from 'lucide-react';

export function CRONotesPanel() {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-blue-600 text-white p-4 rounded-full shadow-xl hover:bg-blue-700 transition-colors flex items-center gap-2 font-bold"
      >
        <Info className="w-6 h-6" />
        <span className="hidden md:inline">CRO Insights</span>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-24 right-6 z-50 w-full max-w-sm bg-white shadow-2xl border border-zinc-200 rounded-xl overflow-hidden flex flex-col max-h-[70vh]"
          >
            <div className="bg-blue-600 text-white p-4 flex items-center justify-between">
              <h3 className="font-bold flex items-center gap-2"><Info className="w-5 h-5"/> Conversion Optimization Notes</h3>
              <button onClick={() => setIsOpen(false)}><X className="w-5 h-5"/></button>
            </div>
            <div className="p-4 overflow-y-auto text-sm space-y-4 text-zinc-700">
              <div>
                <strong className="block text-black mb-1">1. Hero Section</strong>
                <p>High contrast CTA ("Shop The Drop"). Urgency indicator ("Only 42 pieces left") drives immediate action above the fold.</p>
              </div>
              <div>
                <strong className="block text-black mb-1">2. Social Proof Strip</strong>
                <p>Placed immediately after hero to build trust before users even see products. Specific number (10,000+) adds credibility.</p>
              </div>
              <div>
                <strong className="block text-black mb-1">3. Bestsellers</strong>
                <p>"Quick Add" hover state reduces friction. Badges ("Selling Fast", "New") create FOMO and guide choice.</p>
              </div>
              <div>
                <strong className="block text-black mb-1">4. Value Prop & Story</strong>
                <p>Addresses specific pain points (boxy cuts, cheap fabric) to justify premium pricing. Icons make it scannable.</p>
              </div>
              <div>
                <strong className="block text-black mb-1">5. Product Modal</strong>
                <p>Keeps users on the page. Clear benefit bullets near the "Add to Cart" button. Sticky CTA on mobile (simulated here via layout).</p>
              </div>
              <div>
                <strong className="block text-black mb-1">6. Overall Design</strong>
                <p>Minimalist UI directs all attention to the product and CTAs. Large touch targets for mobile-first experience.</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
